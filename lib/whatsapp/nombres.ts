import type { ParsedRow } from "@/types";

/**
 * Un mismo equipo escrito de dos maneras se toma como dos productos: no se
 * compara y sale dos veces en el catálogo, cada una con su precio.
 *
 * Solo se unifica lo que se sabe que es lo mismo. Lo que puede ser otro equipo
 * queda como está: el Galaxy A17 tiene versión 4G y 5G, así que ese "5G" no se
 * saca. Una fila de más se ve y se corrige; dos equipos distintos unidos
 * venderían uno por otro.
 */
const REGLAS: [RegExp, string][] = [
  // Apple las vende como 13", 15", 14" y 16"; la medida exacta es de la pantalla.
  [
    /^mac\s*book air 13(?:[.,]6)?(?:"|”|''|\s*pulgadas|\s*pulg)?(?=\s|$)/i,
    'MacBook Air 13"',
  ],
  [
    /^mac\s*book air 15(?:[.,]3)?(?:"|”|''|\s*pulgadas|\s*pulg)?(?=\s|$)/i,
    'MacBook Air 15"',
  ],
  [
    /^mac\s*book pro 14(?:[.,]2)?(?:"|”|''|\s*pulgadas|\s*pulg)?(?=\s|$)/i,
    'MacBook Pro 14"',
  ],
  [
    /^mac\s*book pro 16(?:[.,]2)?(?:"|”|''|\s*pulgadas|\s*pulg)?(?=\s|$)/i,
    'MacBook Pro 16"',
  ],
  [/^(?:samsung\s+)?galaxy\s+/i, "Samsung Galaxy "],
  [/^(Samsung Galaxy .*?)\s+(?:dual\s*sim|ds)$/i, "$1"],
  // Estos solo existen en 5G.
  [/^(Samsung Galaxy (?:A37|A56|A57|S\d+(?: \S+)?|Z \S+(?: \d+)?))\s+5G$/i, "$1"],
  [
    /^(?:cargador|adaptador)(?: de corriente)?(?: apple)? usb-?c(?: de)? 20\s?w$/i,
    "Cargador Apple USB-C 20W",
  ],
];

export function modeloCanonico(modelo: string): string {
  return REGLAS.reduce(
    (nombre, [patron, reemplazo]) => nombre.replace(patron, reemplazo),
    modelo.trim().replace(/\s+/g, " ")
  );
}

export function canonizarFila<T extends ParsedRow>(fila: T): T {
  return { ...fila, model: modeloCanonico(fila.model) };
}

/* ------------------------------------------------------------------------- */
/*  El mismo producto escrito distinto                                        */
/* ------------------------------------------------------------------------- */

/**
 * Palabras que no cambian de qué equipo se habla. "Adaptador de corriente
 * USB-C de 96W para MacBook" y "Adaptador de corriente USB-C de 96 W" son el
 * mismo adaptador. No entran acá las que sí distinguen equipos: pro, max,
 * plus, ultra, mini, fe, 5g, lite.
 */
const RELLENO = new Set([
  "de",
  "del",
  "para",
  "con",
  "la",
  "el",
  "y",
  "pulgadas",
  "pulg",
  "gps",
  "a",
  "-",
  // "Dual SIM" no cambia el modelo: es el mismo teléfono.
  "dual",
  "sim",
  "joystick",
  "fisica",
]);

/** Las letras y números que identifican al equipo, sin el orden ni el relleno. */
export function huellaDelModelo(modelo: string): string {
  const limpio = modelo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/["”“'′″]/g, " ")
    .replace(/(\d)\s+(w|mm|gb|tb)\b/g, "$1$2")
    .replace(/\bpara mac\s*book\b/g, " ")
    .replace(/\bplay\s*station\s*5\b/g, "ps5")
    .replace(/[()[\],/+.:;|]/g, " ");
  return [...new Set(limpio.split(/\s+/).filter((t) => t && !RELLENO.has(t)))]
    .sort()
    .join(" ");
}

/**
 * Los números de modelo del fabricante: AG15-72P-97RC, E1504FA-WS51,
 * LCD15250-5434BLK-PUS. Un código así nombra un equipo exacto, así que dos
 * nombres que lo comparten son el mismo producto aunque el resto difiera.
 */
export function codigosDelModelo(modelo: string): string[] {
  return modelo
    .toLowerCase()
    .split(/[\s()[\],/]+/)
    .filter(
      (t) =>
        t.length >= 7 &&
        /[a-z]/.test(t) &&
        /\d/.test(t) &&
        /^[a-z0-9]+(-[a-z0-9]+)+$/.test(t)
    );
}

export interface ProductoConocido {
  nombre: string;
  categoria: string;
}

/**
 * Le pone a cada fila el nombre del producto que ya está en el catálogo, si es
 * el mismo equipo escrito distinto.
 *
 * Sin esto, cuando el intérprete escribe "Acer AG15-72P-97RC" donde ayer
 * escribió "Acer Aspire AG15-72P-97RC", se crea un producto nuevo sin fotos ni
 * descripción, y el viejo queda en stock cero.
 *
 * Une solo lo seguro: el mismo número de modelo, o las mismas palabras una vez
 * sacado el relleno, siempre dentro de la misma categoría y con un único
 * candidato. Lo que se parece sin ser seguro se deja como está y se devuelve en
 * `parecidos`, para que una persona lo mire.
 */
export function reconocerProductos(catalogo: ProductoConocido[]) {
  const exactos = new Set(catalogo.map((p) => p.nombre.trim().toLowerCase()));
  const porHuella = new Map<string, Set<string>>();
  const porCodigo = new Map<string, Set<string>>();
  const agregar = (mapa: Map<string, Set<string>>, clave: string, nombre: string) => {
    if (!mapa.has(clave)) mapa.set(clave, new Set());
    mapa.get(clave)!.add(nombre);
  };
  for (const p of catalogo) {
    agregar(porHuella, `${p.categoria}|${huellaDelModelo(p.nombre)}`, p.nombre);
    for (const c of codigosDelModelo(p.nombre))
      agregar(porCodigo, `${p.categoria}|${c}`, p.nombre);
  }
  const unico = (s?: Set<string>) => (s && s.size === 1 ? [...s][0] : null);

  return function reconocer<T extends ParsedRow>(
    fila: T
  ): { fila: T; unidoA: string | null; parecido: string | null } {
    const modelo = fila.model.trim();
    if (exactos.has(modelo.toLowerCase())) return { fila, unidoA: null, parecido: null };

    const porCod = codigosDelModelo(modelo)
      .map((c) => unico(porCodigo.get(`${fila.category}|${c}`)))
      .find(Boolean);
    const destino =
      porCod ?? unico(porHuella.get(`${fila.category}|${huellaDelModelo(modelo)}`));
    if (destino)
      return { fila: { ...fila, model: destino }, unidoA: destino, parecido: null };

    // Parecido sin ser seguro: comparten casi todas las palabras.
    const mias = new Set(huellaDelModelo(modelo).split(" "));
    let parecido: string | null = null;
    let mejor = 0;
    for (const p of catalogo) {
      if (p.categoria !== fila.category) continue;
      const suyas = huellaDelModelo(p.nombre).split(" ");
      const comunes = suyas.filter((t) => mias.has(t)).length;
      const parecidoA = comunes / Math.max(mias.size, suyas.length);
      if (parecidoA >= 0.5 && parecidoA > mejor) {
        mejor = parecidoA;
        parecido = p.nombre;
      }
    }
    return { fila, unidoA: null, parecido };
  };
}
