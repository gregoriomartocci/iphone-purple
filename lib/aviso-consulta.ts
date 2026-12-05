import { formatARS, formatUSD } from "@/utils/format";

/** Todo lo que hace falta para atender la consulta de un código. */
export interface Consulta {
  codigo: string;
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

/**
 * El aviso que el lector se manda a sí mismo cuando un cliente consulta.
 * `pedido` es el mensaje del cliente: de ahí sale el color que eligió.
 */
export function textoDelAviso(
  c: Consulta,
  { cliente, pedido, sitio }: { cliente?: string; pedido?: string; sitio: string }
): string {
  const color =
    c.colores.find((col) => pedido?.toLowerCase().includes(col.toLowerCase())) ??
    (c.colores.length === 1 ? c.colores[0] : null);
  const equipo = color ? c.equipo.replace(/ · ([^·]+)$/, ` · ${color} · $1`) : c.equipo;
  const lineas = [
    `🛎️ *Consulta desde la web* · código ${c.codigo}`,
    cliente ? `Cliente: ${cliente}` : null,
    `Equipo: ${equipo}`,
    "",
    `👉 Pedíselo a *${c.proveedor ?? "sin proveedor"}*`,
    c.ultimaLista
      ? `Última lista: ${new Date(c.ultimaLista).toLocaleDateString("es-AR")}${(c.diasDesdeLista ?? 0) > 2 ? ` (hace ${c.diasDesdeLista} días: confirmá precio y stock)` : ""}`
      : null,
    c.telefono
      ? `Escribile: https://wa.me/${c.telefono}?text=${encodeURIComponent(`¡Hola! ¿Tenés ${equipo}? ¿Precio por unidad?`)}`
      : "Falta su número para pedidos: cargalo en Proveedores.",
    "",
    `Costo ${c.costoUsd !== null ? formatUSD(c.costoUsd) : "—"} · Precio ${formatUSD(c.precioUsd)} (${formatARS(c.precioArs)})`,
    c.gananciaUsd !== null
      ? `💰 Ganancia ${formatUSD(c.gananciaUsd)} · margen ${String(c.margenPct).replace(".", ",")} %`
      : null,
    "",
    `Ficha: ${sitio}/admin/c/${c.codigo}`,
  ];
  return lineas.filter((l) => l !== null).join("\n");
}
