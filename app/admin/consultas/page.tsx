import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Search, Store } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/server";
import { getContactosProveedores } from "@/lib/data/admin";
import { numeroParaWhatsapp } from "@/lib/codigo-consulta";
import { telefonoLegible } from "@/lib/aviso-consulta";
import { EstadoConsulta } from "@/components/admin/EstadoConsulta";
import { formatARS, formatUSD } from "@/utils/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Consultas" };
export const dynamic = "force-dynamic";

type Fila = {
  id: string;
  created_at: string;
  codigo: string;
  equipo: string | null;
  color: string | null;
  proveedor_id: string | null;
  proveedor: string | null;
  cliente_nombre: string | null;
  cliente_agenda: string | null;
  cliente_telefono: string | null;
  mensajes_previos: number | null;
  mensaje: string | null;
  costo_usd: number | null;
  precio_usd: number | null;
  precio_ars: number | null;
  estado: string;
};

const FILTROS = [
  { valor: "", etiqueta: "Todas" },
  { valor: "nueva", etiqueta: "Nuevas" },
  { valor: "consultada", etiqueta: "Pedidas al proveedor" },
  { valor: "vendida", etiqueta: "Vendidas" },
  { valor: "perdida", etiqueta: "Perdidas" },
];

const COLOR_ESTADO: Record<string, string> = {
  nueva: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  consultada: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  vendida: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  perdida: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-400",
};

const ETIQUETA_ESTADO: Record<string, string> = {
  nueva: "Nueva",
  consultada: "Pedida al proveedor",
  vendida: "Vendida",
  perdida: "Perdida",
};

function cuando(iso: string): string {
  return new Date(iso).toLocaleString("es-AR", {
    weekday: "short",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Argentina/Buenos_Aires",
  });
}

/** Desde cuándo contar "hoy" y "esta semana", en hora de Argentina. */
function desdeHace(dias: number): string {
  return new Date(Date.now() - dias * 86_400_000).toISOString();
}

/**
 * Las consultas que hicieron los clientes desde la web.
 *
 * Cada una llega sola: el cliente toca "Consultar disponibilidad", manda el
 * mensaje con el código, el lector de WhatsApp lo detecta y queda acá con el
 * equipo, a quién pedírselo y cuánto se gana. Los números son los del momento
 * de la consulta, para poder ver después si el margen convenía.
 */
export default async function ConsultasPage({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string }>;
}) {
  const { estado = "" } = await searchParams;
  const supabase = createAdminClient();
  let consulta = supabase
    .from("consultas")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(150);
  if (estado) consulta = consulta.eq("estado", estado);
  const [{ data, error }, contactos, { data: todas }] = await Promise.all([
    consulta,
    getContactosProveedores(),
    supabase
      .from("consultas")
      .select("estado, created_at")
      .gte("created_at", desdeHace(30)),
  ]);
  const filas = (data ?? []) as Fila[];
  const ultimas = (todas ?? []) as { estado: string; created_at: string }[];
  const hoy = ultimas.filter((c) => c.created_at >= desdeHace(1)).length;
  const semana = ultimas.filter((c) => c.created_at >= desdeHace(7)).length;
  const vendidas = ultimas.filter((c) => c.estado === "vendida").length;

  const { data: proveedores } = await supabase.from("suppliers").select("id, phone");
  const telefonoProveedor = new Map(
    (proveedores ?? []).map((p) => [
      p.id as string,
      numeroParaWhatsapp(contactos[p.id as string] || (p.phone as string | null)),
    ])
  );

  return (
    <div className="max-w-3xl">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Consultas</h1>
        <p className="text-muted-foreground mt-1.5">
          Lo que preguntan los clientes desde la web, con a quién pedírselo y cuánto
          ganamos. Llegan solas cuando escriben al WhatsApp del negocio.
        </p>
      </header>

      <div className="mb-5 grid grid-cols-3 gap-3">
        {[
          ["Últimas 24 h", hoy],
          ["Últimos 7 días", semana],
          ["Vendidas (30 días)", vendidas],
        ].map(([etiqueta, valor]) => (
          <div key={etiqueta} className="border-line bg-surface rounded-2xl border p-4">
            <p className="text-muted-foreground text-xs">{etiqueta}</p>
            <p className="mt-1 text-2xl font-semibold">{valor}</p>
          </div>
        ))}
      </div>

      <form action="/admin/c" className="mb-4 flex gap-2">
        <label className="relative flex-1">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <input
            name="codigo"
            placeholder="Buscar por código (A3F9C1)"
            autoComplete="off"
            className="border-line bg-surface h-10 w-full rounded-xl border pr-3 pl-9 text-sm"
          />
        </label>
      </form>

      <nav className="scrollbar-hide mb-5 flex gap-2 overflow-x-auto">
        {FILTROS.map((f) => (
          <Link
            key={f.valor}
            href={f.valor ? `/admin/consultas?estado=${f.valor}` : "/admin/consultas"}
            className={cn(
              "h-9 shrink-0 rounded-full border px-4 text-sm leading-9",
              estado === f.valor
                ? "border-foreground bg-foreground text-background"
                : "border-line"
            )}
          >
            {f.etiqueta}
          </Link>
        ))}
      </nav>

      {error && (
        <p className="border-line bg-surface rounded-2xl border p-5 text-sm">
          Todavía no está creada la tabla de consultas en la base. Corré el SQL que te
          pasé y vuelven a aparecer.
        </p>
      )}
      {!error && filas.length === 0 && (
        <p className="border-line bg-surface rounded-2xl border p-5 text-sm">
          Todavía no hay consultas{estado ? " en este estado" : ""}. Aparecen apenas un
          cliente toca «Consultar disponibilidad» y manda el mensaje.
        </p>
      )}

      <ul className="space-y-4">
        {filas.map((c) => {
          const sinCliente =
            !c.cliente_nombre && !c.cliente_agenda && !c.cliente_telefono;
          const nombre =
            c.cliente_agenda ??
            c.cliente_nombre ??
            (sinCliente ? "Cliente sin identificar todavía" : "Sin nombre en WhatsApp");
          const tel = c.cliente_telefono?.replace(/\D/g, "") ?? "";
          const telProv = c.proveedor_id ? telefonoProveedor.get(c.proveedor_id) : null;
          const equipo = [c.equipo, c.color].filter(Boolean).join(" · ");
          const ganancia =
            c.costo_usd && c.precio_usd
              ? Number(c.precio_usd) - Number(c.costo_usd)
              : null;
          const margen =
            c.costo_usd && c.precio_usd
              ? Math.round((Number(c.precio_usd) / Number(c.costo_usd) - 1) * 1000) / 10
              : null;
          return (
            <li
              key={c.id}
              className="border-line bg-surface rounded-2xl border p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {nombre}
                    {c.cliente_agenda &&
                      c.cliente_nombre &&
                      c.cliente_agenda !== c.cliente_nombre && (
                        <span className="text-muted-foreground font-normal">
                          {" "}
                          · {c.cliente_nombre}
                        </span>
                      )}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-xs">
                    {cuando(c.created_at)} ·{" "}
                    {sinCliente
                      ? "tocó «Consultar disponibilidad» en la web; se completa cuando llega su mensaje"
                      : c.mensajes_previos
                        ? `ya escribió ${c.mensajes_previos} mensajes`
                        : "primera vez que escribe"}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
                    COLOR_ESTADO[c.estado]
                  )}
                >
                  {ETIQUETA_ESTADO[c.estado] ?? c.estado}
                </span>
              </div>

              <p className="mt-3 text-[15px] font-medium">
                {equipo || `Código ${c.codigo}`}
              </p>
              <p className="text-muted-foreground mt-0.5 text-sm">
                Pedíselo a{" "}
                <span className="text-foreground font-medium">{c.proveedor ?? "—"}</span>
                {ganancia !== null && (
                  <>
                    {" · "}costo {formatUSD(Number(c.costo_usd))} →{" "}
                    {formatUSD(Number(c.precio_usd))}
                    {c.precio_ars ? ` (${formatARS(Number(c.precio_ars))})` : ""} ·{" "}
                    <span className="text-foreground font-medium">
                      ganamos {formatUSD(ganancia)} ({String(margen).replace(".", ",")} %)
                    </span>
                  </>
                )}
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {tel ? (
                  <a
                    href={`https://wa.me/${tel}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-medium text-white"
                  >
                    <MessageCircle className="size-4" /> Responder al cliente (
                    {telefonoLegible(tel)})
                  </a>
                ) : (
                  <p className="text-muted-foreground border-line flex h-10 items-center justify-center rounded-full border px-4 text-center text-xs">
                    {sinCliente
                      ? "Buscá su mensaje en el WhatsApp del negocio"
                      : "Número oculto: respondé desde su chat"}
                  </p>
                )}
                {telProv ? (
                  <a
                    href={`https://wa.me/${telProv}?text=${encodeURIComponent(`¡Hola! ¿Tenés ${equipo}? ¿Precio por unidad?`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="border-line inline-flex h-10 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium"
                  >
                    <Store className="size-4" /> Pedírselo a {c.proveedor}
                  </a>
                ) : (
                  <Link
                    href="/admin/proveedores"
                    className="text-muted-foreground border-line flex h-10 items-center justify-center rounded-full border px-4 text-center text-xs"
                  >
                    Falta el número de {c.proveedor ?? "el proveedor"}: cargalo
                  </Link>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <EstadoConsulta id={c.id} estado={c.estado} />
                <Link
                  href={`/admin/c/${c.codigo}`}
                  className="text-muted-foreground text-xs underline"
                >
                  Ver ficha · {c.codigo}
                </Link>
              </div>

              {c.mensaje && (
                <details className="mt-3">
                  <summary className="text-muted-foreground cursor-pointer text-xs">
                    Mensaje del cliente
                  </summary>
                  <p className="bg-elevated mt-2 rounded-xl p-3 text-sm whitespace-pre-wrap">
                    {c.mensaje}
                  </p>
                </details>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
