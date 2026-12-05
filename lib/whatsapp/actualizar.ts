import { canonizarFila } from "@/lib/whatsapp/nombres";
import { createAdminClient } from "@/lib/supabase/server";
import { getSettings } from "@/lib/data";
import { getSuppliers } from "@/lib/data/admin";
import { pedirMensajes } from "@/lib/whatsapp/servidor";
import { parseSupplierList } from "@/lib/whatsapp/parser";
import {
  coincidenciaEnCatalogo,
  listasParaImportar,
  planificarPublicacion,
  listasAceptadas,
  sumarListasVigentes,
  type Coincidencia,
  type ListaInterpretada,
} from "@/lib/whatsapp/plan";
import { publicarFilas } from "@/lib/admin/escritura";
import { skuDe, skuDesdeClave, ultimaPorEquipo } from "@/lib/whatsapp/sincronizar";
import { slugify } from "@/utils/format";
import type { ParsedRow } from "@/types";

/**
 * El camino de WhatsApp al catálogo, sin pantalla: lo usan el panel y la
 * actualización automática diaria (`scripts/actualizar-catalogo.ts`).
 *
 * Son dos pasos a propósito. `armarPlan` lee, interpreta y decide, pero no
 * escribe nada; `publicarPlan` escribe. En el panel una persona mira el plan
 * entre los dos. En la corrida automática lo que se publica es solo lo que
 * pasó los controles: las listas frenadas no entran en ningún lote.
 */

type Resultado<T> = { ok: true; data: T } | { ok: false; error: string };

/** Un proveedor con sus filas listas para publicar, ya con su margen. */
export interface LoteProveedor {
  proveedorId: string;
  proveedorNombre: string;
  marginPct: number;
  /** El mensaje original. Va a `supplier_imports` para poder auditar después. */
  rawText: string;
  filas: ParsedRow[];
  /** Toda la lista, también lo que perdió contra otro proveedor. */
  listaCompleta: ParsedRow[];
  /** Para cada fila, en el mismo orden: su precio final y qué hace en el catálogo. */
  previa: { precioArs: number; coincidencia: Coincidencia }[];
}

export interface PlanParaRevisar {
  lotes: LoteProveedor[];
  /** Listas que no se publican solas: alguien tiene que mirarlas. */
  frenadas: { proveedor: string; revisiones: { motivo: string; detalle: string }[] }[];
  /** Lo que un proveedor dejó de ofrecer. Se pone en cero, nunca se borra. */
  sinStock: string[];
  dollarRate: number;
  /** Líneas que el intérprete no pudo leer, por proveedor. */
  avisos: { proveedor: string; textos: string[] }[];
  /** Cuántos mensajes se mandaron a interpretar. Es lo que se gastó. */
  listasInterpretadas: number;
}

/** Lee los mensajes del lector, interpreta las listas nuevas y arma el plan. No escribe. */
export async function armarPlan(dias = 3): Promise<Resultado<PlanParaRevisar>> {
  const mensajes = await pedirMensajes(dias);
  if (!mensajes.ok) return { ok: false, error: mensajes.detalle };

  try {
    const supabase = createAdminClient();
    const [proveedores, settings] = await Promise.all([getSuppliers(), getSettings()]);

    /*
     * La última importación de cada proveedor sirve para dos cosas distintas:
     * saltear mensajes ya procesados, y comparar la lista nueva contra la
     * anterior para detectar que se encogió de golpe. Se trae una sola vez,
     * ordenada, y se queda con la primera de cada proveedor.
     */
    const { data: importaciones } = await supabase
      .from("supplier_imports")
      .select("supplier_id, created_at, parsed_json")
      /* Un borrador se ve en Mercado, pero todavía no lo aprobó nadie: no cuenta
         como importado ni compite con lo que se publica. */
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    const ultima = new Map<string, { fecha: string; filas: ParsedRow[] }>();
    for (const fila of importaciones ?? []) {
      const id = fila.supplier_id as string | null;
      if (!id || ultima.has(id)) continue;
      ultima.set(id, {
        fecha: fila.created_at as string,
        filas: ((fila.parsed_json ?? []) as ParsedRow[]).map(canonizarFila),
      });
    }

    const listas = listasParaImportar(
      mensajes.datos.chats,
      proveedores,
      (id) => ultima.get(id)?.fecha ?? null
    );

    if (listas.length === 0) {
      return {
        ok: false,
        error:
          "No hay listas nuevas para interpretar. O ningún proveedor mandó nada, o ya se importó todo lo que mandaron.",
      };
    }

    const interpretadas: ListaInterpretada[] = [];
    const avisos: PlanParaRevisar["avisos"] = [];
    const textoDe = new Map<string, string>();

    for (const lista of listas) {
      // Si falla un proveedor, los demás siguen: ya se pagó por interpretarlos.
      let leidas: ParsedRow[];
      let warnings: string[];
      try {
        ({ rows: leidas, warnings } = await parseSupplierList(lista.mensaje.texto));
      } catch (err) {
        avisos.push({
          proveedor: lista.proveedor.name,
          textos: [
            `No se pudo interpretar su lista: ${err instanceof Error ? err.message : String(err)}`,
          ],
        });
        continue;
      }
      const rows = ultimaPorEquipo(leidas);
      if (rows.length === 0) {
        avisos.push({
          proveedor: lista.proveedor.name,
          textos: ["No se encontró ningún equipo en el mensaje."],
        });
        continue;
      }

      interpretadas.push({
        proveedor: lista.proveedor,
        filas: rows,
        filasAnteriores: ultima.get(lista.proveedor.id)?.filas ?? [],
      });
      textoDe.set(lista.proveedor.id, lista.mensaje.texto);
      if (warnings.length > 0) {
        avisos.push({ proveedor: lista.proveedor.name, textos: warnings });
      }
    }

    const plan = planificarPublicacion(
      sumarListasVigentes(interpretadas, proveedores, (id) => ultima.get(id)?.filas),
      settings.dollarRate
    );

    /*
     * El plan viene por equipo y la escritura va por proveedor —cada uno con su
     * margen y su texto original—, así que se agrupa acá y no en la pantalla:
     * que el cliente arme los lotes sería darle a la UI la decisión de qué
     * margen se aplica a qué fila.
     */
    const [{ data: productos }, { data: variantes }] = await Promise.all([
      supabase
        .from("products")
        .select("slug")
        .in("slug", [...new Set(plan.publicar.map((p) => slugify(p.fila.model.trim())))]),
      supabase
        .from("product_variants")
        .select("sku, price_ars")
        .in(
          "sku",
          plan.publicar.map((p) => skuDe(p.fila))
        ),
    ]);
    const slugs = new Set((productos ?? []).map((p) => p.slug as string));
    const preciosActuales = new Map(
      (variantes ?? []).map((v) => [v.sku as string, Number(v.price_ars)])
    );

    /*
     * Un lote por cada lista aceptada, aunque no haya ganado en ningún equipo:
     * lo que ofrece igual tiene que quedar guardado para compararlo y para verlo
     * en Mercado.
     */
    const porProveedor = new Map<string, LoteProveedor>();
    for (const { proveedor, filas } of listasAceptadas(interpretadas, plan.frenadas)) {
      porProveedor.set(proveedor.id, {
        proveedorId: proveedor.id,
        proveedorNombre: proveedor.name,
        marginPct: proveedor.defaultMarginPct,
        rawText: textoDe.get(proveedor.id) ?? "",
        filas: [],
        listaCompleta: filas,
        previa: [],
      });
    }
    for (const { fila, proveedor, precioArs } of plan.publicar) {
      // Lo que ganó una lista anterior ya está publicado: no se reescribe.
      const lote = porProveedor.get(proveedor.id);
      if (!lote) continue;
      lote.filas.push(fila);
      lote.previa.push({
        precioArs,
        coincidencia: coincidenciaEnCatalogo(fila, slugs, preciosActuales),
      });
    }

    return {
      ok: true,
      data: {
        lotes: [...porProveedor.values()],
        frenadas: plan.frenadas.map((f) => ({
          proveedor: f.proveedor.name,
          revisiones: f.revisiones.map((r) => ({ motivo: r.motivo, detalle: r.detalle })),
        })),
        sinStock: plan.sinStock,
        dollarRate: settings.dollarRate,
        avisos,
        listasInterpretadas: textoDe.size,
      },
    };
  } catch (err) {
    console.error("[whatsapp] planificar:", err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "No se pudo armar el plan.",
    };
  }
}

/** Lo mínimo que hace falta para publicar un plan. */
export interface PlanAPublicar {
  lotes: {
    proveedorId: string;
    marginPct: number;
    rawText: string;
    filas: ParsedRow[];
    listaCompleta: ParsedRow[];
  }[];
  sinStock: string[];
  dollarRate: number;
}

/** Escribe un plan: precios de lo que ganó y stock cero de lo que dejó de ofrecerse. */
export async function publicarPlan({
  lotes,
  sinStock,
  dollarRate,
}: PlanAPublicar): Promise<{ publicados: number; enCero: number }> {
  const supabase = createAdminClient();
  let publicados = 0;

  for (const lote of lotes) {
    publicados += await publicarFilas({
      supabase,
      supplierId: lote.proveedorId,
      marginPct: lote.marginPct,
      dollarRate,
      rows: lote.filas as ParsedRow[],
      rawText: lote.rawText,
      listaCompleta: lote.listaCompleta as ParsedRow[],
    });
  }

  /*
   * Lo que dejó de ofrecerse va a stock cero, no se borra. Borrarlo perdería
   * el historial de precios y rompería cualquier venta que lo referencie; y
   * si el proveedor lo vuelve a ofrecer mañana, la variante ya está con su
   * SKU y su historia.
   */
  let enCero = 0;
  if (sinStock.length > 0) {
    const skus = sinStock.map(skuDesdeClave);
    const { data, error } = await supabase
      .from("product_variants")
      .update({ stock: 0 })
      .in("sku", skus)
      .select("id");
    if (error) throw new Error(error.message);
    enCero = data?.length ?? 0;
  }

  return { publicados, enCero };
}
