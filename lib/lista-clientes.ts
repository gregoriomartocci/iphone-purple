import { descriptorVisible, gb } from "@/lib/catalog";
import { CATEGORIES, CATEGORY_LABELS, etiquetaCategoria } from "@/types";
import type { Category, Grade, Product, Variant } from "@/types";

/**
 * Lista de precios para mandarle a clientes por WhatsApp.
 *
 * Sale de los mismos datos que el catálogo: cada variante ya tiene el precio
 * del proveedor más barato con el margen aplicado, así que la lista nunca
 * dice algo distinto de lo que dice la web. Solo dólares, a propósito: el
 * precio en pesos cambia con la cotización y una lista reenviada dura días.
 */

export type EstadoLista = "todos" | "sellados" | "seminuevos";

export interface OpcionesLista {
  /** Vacío: todas las marcas. */
  marcas: string[];
  /** Vacío: todas las categorías. */
  categorias: Category[];
  estado: EstadoLista;
  /** Ya formateada ("5/12"): el reloj se lee en el servidor, no al dibujar. */
  fecha: string;
}

const EMOJI: Record<Category, string> = {
  celular: "📱",
  tablet: "📲",
  notebook: "💻",
  reloj: "⌚",
  audio: "🎧",
  consola: "🎮",
  hogar: "🏠",
  accesorio: "🔌",
};

const GRADO_CORTO: Record<Grade, string> = {
  sellado: "Sellado",
  "a-plus": "A+",
  a: "A",
  "a-minus": "A−",
};

interface Linea {
  producto: Product;
  variante: Variant;
}

const esApple = (marca: string) => marca.trim().toLowerCase() === "apple";

/** Lo que entra en la lista con estos filtros: originales con stock. */
export function lineasDeLista(
  productos: Product[],
  o: Omit<OpcionesLista, "fecha">
): Linea[] {
  const marcas = new Set(o.marcas.map((m) => m.toLowerCase()));
  const categorias = new Set(o.categorias);
  return productos.flatMap((producto) => {
    if (marcas.size && !marcas.has(producto.brand.toLowerCase())) return [];
    if (categorias.size && !categorias.has(producto.category)) return [];
    return producto.variants
      .filter(
        (v) =>
          v.stock > 0 &&
          v.priceUsd > 0 &&
          v.authenticity === "original" &&
          (o.estado === "todos" ||
            (o.estado === "sellados" ? v.grade === "sellado" : v.grade !== "sellado"))
      )
      .map((variante) => ({ producto, variante }));
  });
}

export function precioLista(usd: number): string {
  return `USD ${Math.round(usd).toLocaleString("es-AR")}`;
}

function colores(v: Variant): string | null {
  const nombres = (v.colores?.length ? v.colores.map((c) => c.nombre) : [v.color]).filter(
    Boolean
  );
  return nombres.length ? nombres.join(" / ") : null;
}

function capacidad(v: Variant): string[] {
  const partes: string[] = [];
  const almacenamiento = descriptorVisible(v.storage);
  if (almacenamiento) partes.push(almacenamiento);
  if (v.memoria) partes.push(`${v.memoria} RAM`);
  return partes;
}

/** Apple primero —es lo que más se vende—, después alfabético. */
function ordenMarca(a: string, b: string): number {
  if (esApple(a) !== esApple(b)) return esApple(a) ? -1 : 1;
  return a.localeCompare(b, "es");
}

function titulo(marca: string, categoria: Category): string {
  return esApple(marca)
    ? etiquetaCategoria(categoria, marca)
    : `${CATEGORY_LABELS[categoria]} ${marca}`;
}

/**
 * Lo más nuevo arriba. Al 16e y al 17e no se les cargó generación: en los
 * celulares se toma el número del nombre para que no caigan al final.
 */
function generacion(p: Product): number {
  if (p.generation != null) return p.generation;
  if (p.category !== "celular") return 0;
  return Number(p.name.match(/\d+/)?.[0] ?? 0);
}

/** Agrupa por marca y categoría, en el orden en que se lee la lista. */
function grupos(lineas: Linea[]): { titulo: string; emoji: string; lineas: Linea[] }[] {
  const mapa = new Map<string, Linea[]>();
  for (const l of lineas) {
    const clave = `${l.producto.brand}|${l.producto.category}`;
    mapa.set(clave, [...(mapa.get(clave) ?? []), l]);
  }
  return [...mapa.entries()]
    .map(([clave, ls]) => {
      const [marca, categoria] = clave.split("|") as [string, Category];
      return { marca, categoria, ls };
    })
    .sort(
      (a, b) =>
        ordenMarca(a.marca, b.marca) ||
        CATEGORIES.indexOf(a.categoria) - CATEGORIES.indexOf(b.categoria)
    )
    .map(({ marca, categoria, ls }) => ({
      titulo: titulo(marca, categoria),
      emoji: EMOJI[categoria],
      lineas: ls.sort(
        (a, b) =>
          generacion(b.producto) - generacion(a.producto) ||
          a.producto.name.localeCompare(b.producto.name, "es") ||
          gb(a.variante.storage) - gb(b.variante.storage) ||
          a.variante.priceUsd - b.variante.priceUsd
      ),
    }));
}

function bloqueSellados(lineas: Linea[]): string[] {
  const salida: string[] = [];
  for (const g of grupos(lineas)) {
    salida.push("", `${g.emoji} *${g.titulo.toUpperCase()}*`);
    let anterior = "";
    for (const { producto, variante } of g.lineas) {
      if (producto.id !== anterior) {
        // Un renglón en blanco entre modelos: en el celular la lista se lee
        // de corrido y sin aire los modelos se pegan.
        if (anterior) salida.push("");
        salida.push(`*${producto.name}*`);
        anterior = producto.id;
      }
      const detalle = [...capacidad(variante), colores(variante)]
        .filter(Boolean)
        .join(" · ");
      salida.push(`▫️ ${detalle || "Único"} — *${precioLista(variante.priceUsd)}*`);
    }
  }
  return salida;
}

/**
 * Seminuevos agrupados por modelo, como los sellados. Cada equipo en una
 * línea corta —capacidad, grado, batería y precio— y los colores abajo: todo
 * en un renglón medía el doble del ancho del celular y se cortaba en
 * cualquier lado.
 */
function bloqueSeminuevos(lineas: Linea[]): string[] {
  const salida: string[] = [];
  for (const g of grupos(lineas)) {
    salida.push("", `${g.emoji} *${g.titulo.toUpperCase()}*`);
    let anterior = "";
    for (const { producto, variante } of g.lineas) {
      if (producto.id !== anterior) {
        if (anterior) salida.push("");
        salida.push(`*${producto.name}*`);
        anterior = producto.id;
      }
      const detalle = [
        ...capacidad(variante),
        GRADO_CORTO[variante.grade],
        variante.batteryHealth != null ? `🔋${variante.batteryHealth}%` : null,
      ]
        .filter(Boolean)
        .join(" · ");
      salida.push(`▫️ ${detalle} — *${precioLista(variante.priceUsd)}*`);
      const tonos = colores(variante);
      if (tonos) salida.push(`      _${tonos}_`);
    }
  }
  return salida;
}

/** El texto completo, listo para pegar en WhatsApp. "" si no entra nada. */
export function armarListaClientes(productos: Product[], o: OpcionesLista): string {
  const lineas = lineasDeLista(productos, o);
  if (!lineas.length) return "";

  const sellados = lineas.filter((l) => l.variante.grade === "sellado");
  const seminuevos = lineas.filter((l) => l.variante.grade !== "sellado");
  const appleSellado = sellados.some((l) => esApple(l.producto.brand));

  const texto: string[] = [
    "💜 *IPHONE PURPLE* 💜",
    `📋 Lista de precios · ${o.fecha}`,
    "_Precios en dólares, sujetos a disponibilidad_",
  ];

  if (sellados.length) {
    texto.push(
      "",
      "━━━━━━━━━━━━━━━",
      "📦 *SELLADOS* · Nuevos en caja cerrada",
      ...(appleSellado ? ["🍏 Garantía oficial Apple de 1 año"] : []),
      "━━━━━━━━━━━━━━━",
      ...bloqueSellados(sellados)
    );
  }

  if (seminuevos.length) {
    texto.push(
      "",
      "━━━━━━━━━━━━━━━",
      "♻️ *SEMINUEVOS* · Revisados uno por uno",
      "🛡️ Garantía de 3 meses con iPhone Purple",
      "━━━━━━━━━━━━━━━",
      ...bloqueSeminuevos(seminuevos)
    );
  }

  texto.push(
    "",
    "━━━━━━━━━━━━━━━",
    "💳 *MEDIOS DE PAGO*",
    "💵 Efectivo en dólares o en pesos",
    "🏦 Transferencia en dólares o en pesos",
    "🪙 USDT",
    "",
    "🌐 iphonepurple.com.ar",
    "📲 Escribinos para reservar el tuyo"
  );

  return texto.join("\n");
}
