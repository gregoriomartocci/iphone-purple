import { formatARS, formatUSD } from "@/utils/format";

/** Todo lo que hace falta para atender la consulta de un código. */
export interface Consulta {
  codigo: string;
  variantId?: string;
  proveedorId?: string | null;
  equipo: string;
  colores: string[];
  slug: string | null;
  proveedor: string | null;
  telefono: string | null;
  ultimaLista: string | null;
  diasDesdeLista: number | null;
  costoUsd: number | null;
  precioUsd: number;
  precioArs: number;
  gananciaUsd: number | null;
  margenPct: number | null;
  stock: number;
}

/** Lo que el lector sabe de quien consulta. Todo opcional: depende de WhatsApp. */
export interface ClienteConsulta {
  nombre?: string | null;
  agenda?: string | null;
  empresa?: string | null;
  telefono?: string | null;
  mensajesPrevios?: number;
  desde?: string | null;
  /** Otros equipos que consultó antes desde la web, ya con su nombre. */
  consultasPrevias?: string[];
  fecha?: string | null;
}

/** "5492215551234" → "+54 9 221 555-1234". Lo que no parece argentino, tal cual. */
export function telefonoLegible(numero: string): string {
  const d = numero.replace(/\D/g, "");
  const m = d.match(/^549(\d{10})$/);
  if (!m) return `+${d}`;
  // Buenos Aires usa característica de 2 dígitos (11); el resto, casi siempre 3.
  const largo = m[1].startsWith("11") ? 2 : 3;
  const area = m[1].slice(0, largo);
  const local = m[1].slice(largo);
  return `+54 9 ${area} ${local.slice(0, -4)}-${local.slice(-4)}`;
}

const fechaCorta = (iso: string) =>
  new Date(iso).toLocaleString("es-AR", {
    weekday: "short",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Argentina/Buenos_Aires",
  });

const dia = (iso: string) =>
  new Date(iso).toLocaleDateString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
  });

/**
 * El aviso que el lector se manda a sí mismo cuando un cliente consulta.
 * `pedido` es el mensaje del cliente: de ahí sale el color que eligió.
 */
export function textoDelAviso(
  c: Consulta,
  {
    cliente,
    pedido,
    sitio,
  }: { cliente?: ClienteConsulta | string; pedido?: string; sitio: string }
): string {
  const quien: ClienteConsulta =
    typeof cliente === "string" ? { nombre: cliente } : (cliente ?? {});
  const color =
    c.colores.find((col) => pedido?.toLowerCase().includes(col.toLowerCase())) ??
    (c.colores.length === 1 ? c.colores[0] : null);
  const equipo = color ? c.equipo.replace(/ · ([^·]+)$/, ` · ${color} · $1`) : c.equipo;

  const nombre =
    quien.agenda ?? quien.nombre ?? quien.empresa ?? "Sin nombre en WhatsApp";
  const alias =
    quien.agenda && quien.nombre && quien.agenda !== quien.nombre
      ? ` (en WhatsApp: ${quien.nombre})`
      : "";
  const historia =
    quien.mensajesPrevios && quien.mensajesPrevios > 0
      ? `🔁 Ya escribió ${quien.mensajesPrevios} ${quien.mensajesPrevios === 1 ? "mensaje" : "mensajes"}${quien.desde ? ` desde el ${dia(quien.desde)}` : ""}`
      : "🆕 Primera vez que escribe";

  const vieja = (c.diasDesdeLista ?? 0) > 2;
  const lineas: (string | null)[] = [
    "🛎️ *NUEVA CONSULTA DESDE LA WEB*",
    `Código ${c.codigo}${quien.fecha ? ` · ${fechaCorta(quien.fecha)}` : ""}`,
    "",
    "👤 *Cliente*",
    `${nombre}${alias}`,
    quien.empresa && quien.empresa !== nombre ? `🏢 ${quien.empresa}` : null,
    quien.telefono
      ? `📱 ${telefonoLegible(quien.telefono)} · wa.me/${quien.telefono.replace(/\D/g, "")}`
      : "📱 Número oculto por WhatsApp: respondele desde su chat",
    historia,
    quien.consultasPrevias?.length
      ? `🔎 Antes consultó: ${quien.consultasPrevias.join(" · ")}`
      : null,
    "",
    "📦 *Equipo*",
    equipo,
    c.stock > 0 ? null : "⚠️ Sin stock en la última lista del proveedor",
    "",
    `🏷️ *Pedíselo a ${c.proveedor ?? "— sin proveedor —"}*`,
    c.ultimaLista
      ? `${vieja ? "⚠️" : "✅"} Última lista: ${dia(c.ultimaLista)}${vieja ? ` (hace ${c.diasDesdeLista} días: confirmá precio y stock)` : ""}`
      : "⚠️ No hay listas publicadas de este proveedor",
    c.telefono
      ? `✉️ Escribile: https://wa.me/${c.telefono}?text=${encodeURIComponent(`¡Hola! ¿Tenés ${equipo}? ¿Precio por unidad?`)}`
      : "✉️ Falta su número para pedidos: cargalo en Proveedores",
    "",
    "💵 *Números*",
    `Costo ${c.costoUsd !== null ? formatUSD(c.costoUsd) : "—"} → Precio ${formatUSD(c.precioUsd)} (${formatARS(c.precioArs)})`,
    c.gananciaUsd !== null
      ? `💰 Ganancia ${formatUSD(c.gananciaUsd)} · margen ${String(c.margenPct).replace(".", ",")} %`
      : null,
    "",
    `🔗 ${sitio}/admin/c/${c.codigo}`,
  ];
  return lineas.filter((l) => l !== null).join("\n");
}
