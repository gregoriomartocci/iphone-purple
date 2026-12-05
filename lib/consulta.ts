import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import { codigoDe, numeroParaWhatsapp } from "@/lib/codigo-consulta";
import { coloresOficiales } from "@/lib/colores";
import { descriptorVisible } from "@/lib/catalog";
import { getContactosProveedores } from "@/lib/data/admin";
import { GRADE_LABELS, type Grade } from "@/types";
import type { Consulta } from "@/lib/aviso-consulta";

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
export type { Consulta };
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
