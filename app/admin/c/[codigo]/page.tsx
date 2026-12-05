import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, Search } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/server";
import { codigoDe, normalizarCodigo, numeroParaWhatsapp } from "@/lib/codigo-consulta";
import { getContactosProveedores } from "@/lib/data/admin";
import { coloresOficiales } from "@/lib/colores";
import { descriptorVisible } from "@/lib/catalog";
import { GRADE_LABELS, type Grade } from "@/types";
import { formatARS, formatUSD } from "@/utils/format";

export const metadata: Metadata = { title: "Consulta" };
export const dynamic = "force-dynamic";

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
  is_active: boolean | null;
  products: { name: string; slug: string; model: string | null } | null;
  suppliers: { id: string; name: string; phone: string | null } | null;
};

/** Días enteros desde una fecha hasta hoy. */
function diasDesde(fecha: string): number {
  return Math.floor((Date.now() - Date.parse(fecha)) / 86_400_000);
}

/**
 * Qué equipo pidió un cliente y a quién hay que pedírselo.
 *
 * El mensaje de WhatsApp del sitio termina con "(código A3F9C1)". Con ese
 * código esta página dice la variante exacta, de qué proveedor salió, cuándo
 * mandó su última lista y deja el mensaje para el proveedor listo para mandar.
 */
export default async function ConsultaPage({
  params,
}: {
  params: Promise<{ codigo: string }>;
}) {
  const codigo = normalizarCodigo((await params).codigo);
  if (codigo.length < 4) notFound();

  const supabase = createAdminClient();
  const { data } = await supabase
    .from("product_variants")
    .select(
      "id, storage, memoria, color, grade, stock, price_ars, price_usd, cost_usd, supplier_id, is_active, products(name, slug, model), suppliers(id, name, phone)"
    );
  const coinciden = ((data ?? []) as unknown as Fila[]).filter((v) =>
    codigoDe(v.id).startsWith(codigo)
  );

  const contactos = await getContactosProveedores();
  const ultimas = new Map<string, string>();
  const ids = [
    ...new Set(coinciden.map((v) => v.supplier_id).filter(Boolean)),
  ] as string[];
  if (ids.length) {
    const { data: imps } = await supabase
      .from("supplier_imports")
      .select("supplier_id, created_at")
      .eq("status", "approved")
      .in("supplier_id", ids)
      .order("created_at", { ascending: false });
    for (const i of imps ?? [])
      if (!ultimas.has(i.supplier_id as string))
        ultimas.set(i.supplier_id as string, i.created_at as string);
  }

  return (
    <div className="max-w-2xl">
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-sm">Código {codigo}</p>
          <h1 className="text-2xl font-semibold">Consulta de un cliente</h1>
        </div>
        <Link
          href="/admin/c"
          className="border-line inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-sm"
        >
          <Search className="size-4" /> Otro código
        </Link>
      </header>

      {coinciden.length === 0 && (
        <p className="border-line bg-surface rounded-2xl border p-6">
          No hay ningún equipo con ese código. Revisá que esté bien copiado: son seis
          letras y números, al final del mensaje del cliente.
        </p>
      )}

      <div className="space-y-4">
        {coinciden.map((v) => {
          const p = v.products;
          const s = v.suppliers;
          const colores = coloresOficiales(p?.model ?? p?.name ?? "", v.color).map(
            (c) => c.nombre
          );
          const grado = GRADE_LABELS[v.grade as Grade] ?? v.grade;
          const equipoSinColor = [
            p?.name,
            v.memoria && `${v.memoria} RAM`,
            descriptorVisible(v.storage),
          ]
            .filter(Boolean)
            .join(" · ");
          const equipo = [equipoSinColor, colores.join(" / "), grado]
            .filter(Boolean)
            .join(" · ");
          const telefono = numeroParaWhatsapp((s?.id && contactos[s.id]) || s?.phone);
          /* Un mensaje por color: el que pidió el cliente está en su mensaje. */
          const pedidos = (colores.length ? colores : [""]).map((color) => ({
            color,
            href: telefono
              ? `https://wa.me/${telefono}?text=${encodeURIComponent(
                  `¡Hola! ¿Tenés ${[equipoSinColor, color, grado].filter(Boolean).join(" · ")}? ¿Precio por unidad?`
                )}`
              : null,
          }));
          const margen =
            v.cost_usd && v.cost_usd > 0
              ? Math.round((v.price_usd / v.cost_usd - 1) * 1000) / 10
              : null;
          const ultima = v.supplier_id ? ultimas.get(v.supplier_id) : undefined;
          const dias = ultima ? diasDesde(ultima) : null;

          return (
            <section
              key={v.id}
              className="border-line bg-surface rounded-2xl border p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold">{equipo}</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                {v.is_active === false
                  ? "Variante desactivada"
                  : (v.stock ?? 0) > 0
                    ? `Stock informado: ${v.stock}`
                    : "Sin stock en la última lista"}
                {p?.slug && (
                  <>
                    {" · "}
                    <Link
                      href={`/catalogo/${p.slug}`}
                      className="underline"
                      target="_blank"
                    >
                      ver en el sitio
                    </Link>
                  </>
                )}
              </p>

              <div className="bg-elevated mt-5 rounded-xl p-4">
                <p className="text-muted-foreground text-xs font-medium uppercase">
                  Pedíselo a
                </p>
                <p className="mt-1 text-xl font-semibold">{s?.name ?? "Sin proveedor"}</p>
                <p className="text-muted-foreground mt-1 text-sm">
                  {ultima
                    ? `Última lista publicada: ${new Date(ultima).toLocaleDateString("es-AR")}${dias !== null && dias > 2 ? ` (hace ${dias} días: confirmá precio y stock)` : ""}`
                    : "No hay listas publicadas de este proveedor"}
                </p>
                {telefono ? (
                  <div className="mt-4 space-y-2">
                    {pedidos.length > 1 && (
                      <p className="text-sm">
                        ¿Qué color pidió el cliente? Está en su mensaje.
                      </p>
                    )}
                    {pedidos.map((pedido) => (
                      <a
                        key={pedido.color || "unico"}
                        href={pedido.href!}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 font-medium text-white"
                      >
                        <MessageCircle className="size-5" />
                        {pedidos.length > 1
                          ? `Pedir en ${pedido.color}`
                          : "Escribirle por WhatsApp"}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm">
                    Falta su número para pedidos: escribile por su grupo y cargalo en{" "}
                    <Link href="/admin/proveedores" className="underline">
                      Proveedores
                    </Link>
                    .
                  </p>
                )}
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Costo</dt>
                  <dd className="font-medium">
                    {v.cost_usd ? formatUSD(v.cost_usd) : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Nuestro precio</dt>
                  <dd className="font-medium">
                    {formatARS(v.price_ars)}
                    <span className="text-muted-foreground block text-xs">
                      {formatUSD(v.price_usd)}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Margen</dt>
                  <dd className="font-medium">{margen !== null ? `${margen} %` : "—"}</dd>
                </div>
              </dl>
            </section>
          );
        })}
      </div>
    </div>
  );
}
