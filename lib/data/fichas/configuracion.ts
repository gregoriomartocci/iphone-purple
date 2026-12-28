import type { Configuracion } from "./tipos";

/** "16 GB", "16GB" y "16 gb" son lo mismo; también "1 TB" y "1TB". */
function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "");
}

/**
 * La configuración del fabricante que corresponde a una variante del catálogo.
 *
 * El nombre de cada configuración se escribe con las palabras del catálogo
 * ("16 GB · 512 GB"), y cada parte tiene que coincidir con la memoria, la
 * capacidad o aparecer en el texto de configuración de la variante.
 *
 * Devuelve `null` si no coincide ninguna o si coincide más de una: en ese caso
 * la página no afirma nada sobre la unidad y la tabla completa de la ficha
 * muestra todas las opciones. Elegir una al azar es justo el error que esto
 * vino a evitar.
 */
export function configuracionDe(
  configuraciones: Configuracion[] | undefined,
  variante: {
    memoria?: string | null;
    storage?: string | null;
    configuracion?: string | null;
  }
): Configuracion | null {
  if (!configuraciones?.length) return null;
  const exactos = [variante.memoria, variante.storage]
    .filter((v): v is string => Boolean(v))
    .map(normalizar);
  const texto = normalizar(variante.configuracion ?? "");

  const partes = (c: Configuracion) =>
    c.nombre.split("·").map(normalizar).filter(Boolean);
  const coinciden = configuraciones.filter((c) =>
    partes(c).every(
      (parte) => exactos.includes(parte) || (texto !== "" && texto.includes(parte))
    )
  );
  if (coinciden.length <= 1) return coinciden[0] ?? null;

  /*
   * Si coinciden varias, gana la que abarca a todas las demás: "46 mm · GPS +
   * Cellular" abarca a "46 mm · GPS", porque cada parte de la segunda está
   * dentro de una de la primera. Si ninguna abarca al resto —"512 GB" y
   * "16 GB"—, no hay forma honesta de elegir.
   */
  const abarca = (a: Configuracion, b: Configuracion) =>
    partes(b).every((pb) => partes(a).some((pa) => pa.includes(pb)));
  const ganadoras = coinciden.filter((a) => coinciden.every((b) => abarca(a, b)));
  return ganadoras.length === 1 ? ganadoras[0] : null;
}
