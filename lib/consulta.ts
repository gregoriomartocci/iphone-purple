import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import { codigoDe, numeroParaWhatsapp } from "@/lib/codigo-consulta";
import { coloresOficiales } from "@/lib/colores";
import { descriptorVisible } from "@/lib/catalog";
import { getContactosProveedores } from "@/lib/data/admin";
import { GRADE_LABELS, type Grade } from "@/types";
import type { ClienteConsulta, Consulta } from "@/lib/aviso-consulta";

type Fila = {
  id: string;
  storage: string | null;
  memoria: string | null;
  color: string | null;
  grade: string;
  stock: number | null;
  price_ars: number;
  price_usd: number;
  cost_usd: number | null;
  supplier_id: string | null;
  products: { name: string; slug: string; model: string | null } | null;
  suppliers: { id: string; name: string; phone: string | null } | null;
};

/** Las variantes cuyo código empieza así. Casi siempre una. */
export type { ClienteConsulta, Consulta };
export { textoDelAviso } from "@/lib/aviso-consulta";

export async function buscarConsulta(codigo: string): Promise<Consulta[]> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("product_variants")
    .select(
      "id, storage, memoria, color, grade, stock, price_ars, price_usd, cost_usd, supplier_id, products(name, slug, model), suppliers(id, name, phone)"
    );
  const filas = ((data ?? []) as unknown as Fila[]).filter((v) =>
    codigoDe(v.id).startsWith(codigo)
  );
  if (filas.length === 0) return [];

  const contactos = await getContactosProveedores();
  const ids = [...new Set(filas.map((v) => v.supplier_id).filter(Boolean))] as string[];
  const ultimas = new Map<string, string>();
  const { data: imps } = await supabase
    .from("supplier_imports")
    .select("supplier_id, created_at")
    .eq("status", "approved")
    .in("supplier_id", ids)
    .order("created_at", { ascending: false });
  for (const i of imps ?? [])
    if (!ultimas.has(i.supplier_id as string))
      ultimas.set(i.supplier_id as string, i.created_at as string);

  return filas.map((v) => {
    const p = v.products;
    const s = v.suppliers;
    const colores = coloresOficiales(p?.model ?? p?.name ?? "", v.color).map(
      (c) => c.nombre
    );
    const equipo = [
      p?.name,
      v.memoria && `${v.memoria} RAM`,
      descriptorVisible(v.storage),
      GRADE_LABELS[v.grade as Grade] ?? v.grade,
    ]
      .filter(Boolean)
      .join(" · ");
    const ultima = v.supplier_id ? (ultimas.get(v.supplier_id) ?? null) : null;
    const costo = v.cost_usd ? Number(v.cost_usd) : null;
    const precioUsd = Number(v.price_usd);
    return {
      codigo: codigoDe(v.id),
      variantId: v.id,
      proveedorId: v.supplier_id,
      equipo,
      colores,
      slug: p?.slug ?? null,
      proveedor: s?.name ?? null,
      telefono: numeroParaWhatsapp((s?.id && contactos[s.id]) || s?.phone),
      ultimaLista: ultima,
      diasDesdeLista: ultima
        ? Math.floor((Date.now() - Date.parse(ultima)) / 86_400_000)
        : null,
      costoUsd: costo,
      precioUsd,
      precioArs: Number(v.price_ars),
      gananciaUsd: costo ? Math.round((precioUsd - costo) * 100) / 100 : null,
      margenPct: costo ? Math.round((precioUsd / costo - 1) * 1000) / 10 : null,
      stock: v.stock ?? 0,
    };
  });
}

/** El nombre del equipo de cada código, para contar qué más consultó un cliente. */
export async function equiposDeCodigos(codigos: string[]): Promise<string[]> {
  if (codigos.length === 0) return [];
  const { data } = await createAdminClient()
    .from("product_variants")
    .select("id, storage, memoria, grade, products(name)");
  const filas = (data ?? []) as unknown as {
    id: string;
    storage: string | null;
    memoria: string | null;
    grade: string;
    products: { name: string } | null;
  }[];
  return codigos
    .map((codigo) => filas.find((v) => codigoDe(v.id).startsWith(codigo)))
    .filter((v): v is (typeof filas)[number] => Boolean(v))
    .map((v) =>
      [v.products?.name, v.memoria && `${v.memoria} RAM`, descriptorVisible(v.storage)]
        .filter(Boolean)
        .join(" ")
    );
}

/** Lo que se guarda de cada consulta, para la sección Consultas del panel. */
export interface RegistroConsulta {
  mensajeId: string | null;
  jid: string | null;
  pedido: string | null;
  color: string | null;
  cliente: ClienteConsulta;
}

/**
 * Guarda la consulta. Si el mismo mensaje llega dos veces (el lector se
 * reconectó, WhatsApp lo reentregó), no se duplica: `mensaje_id` es único.
 * Si la tabla todavía no existe, no frena el aviso: se informa y sigue.
 */
export async function registrarConsulta(c: Consulta, r: RegistroConsulta): Promise<void> {
  const supabase = createAdminClient();
  const datos = {
    mensaje_id: r.mensajeId,
    codigo: c.codigo,
    variant_id: c.variantId ?? null,
    equipo: c.equipo,
    color: r.color,
    proveedor_id: c.proveedorId ?? null,
    proveedor: c.proveedor,
    cliente_nombre: r.cliente.nombre ?? null,
    cliente_agenda: r.cliente.agenda ?? null,
    cliente_telefono: r.cliente.telefono ?? null,
    cliente_jid: r.jid,
    mensajes_previos: r.cliente.mensajesPrevios ?? null,
    mensaje: r.pedido,
    costo_usd: c.costoUsd,
    precio_usd: c.precioUsd,
    precio_ars: c.precioArs,
  };

  /*
   * Si el cliente tocó "Consultar disponibilidad" hace poco, la consulta ya
   * existe —se guardó al tocar— pero sin saber quién era. El mensaje de
   * WhatsApp la completa en vez de crear otra.
   */
  const { data: previa } = await supabase
    .from("consultas")
    .select("id")
    .eq("codigo", c.codigo)
    .is("cliente_jid", null)
    .gte("created_at", new Date(Date.now() - 30 * 60_000).toISOString())
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = previa
    ? await supabase.from("consultas").update(datos).eq("id", previa.id)
    : await supabase
        .from("consultas")
        .upsert(datos, { onConflict: "mensaje_id", ignoreDuplicates: true });
  if (error) console.error("[consultas] no se pudo guardar:", error.message);
}

/**
 * La consulta en el momento en que el cliente toca el botón, antes de que
 * escriba: queda el equipo, el color y la hora aunque el mensaje de WhatsApp
 * nunca llegue o el lector esté apagado. Toques repetidos del mismo equipo en
 * el mismo minuto cuentan como uno.
 */
export async function registrarToqueWeb(
  c: Consulta,
  { color, texto }: { color: string | null; texto: string | null }
): Promise<void> {
  const supabase = createAdminClient();
  const { data: reciente } = await supabase
    .from("consultas")
    .select("id")
    .eq("codigo", c.codigo)
    .is("cliente_jid", null)
    .gte("created_at", new Date(Date.now() - 60_000).toISOString())
    .limit(1)
    .maybeSingle();
  if (reciente) return;
  const { error } = await supabase.from("consultas").insert({
    codigo: c.codigo,
    variant_id: c.variantId ?? null,
    equipo: c.equipo,
    color,
    proveedor_id: c.proveedorId ?? null,
    proveedor: c.proveedor,
    mensaje: texto,
    costo_usd: c.costoUsd,
    precio_usd: c.precioUsd,
    precio_ars: c.precioArs,
  });
  if (error) console.error("[consultas] no se pudo guardar el toque:", error.message);
}

/** El color que eligió el cliente, sacado de su mensaje. */
export function colorDelPedido(c: Consulta, pedido?: string | null): string | null {
  return (
    c.colores.find((col) => pedido?.toLowerCase().includes(col.toLowerCase())) ??
    (c.colores.length === 1 ? c.colores[0] : null)
  );
}
