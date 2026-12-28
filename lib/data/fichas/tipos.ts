/**
 * Ficha técnica escrita modelo por modelo.
 *
 * Existe porque la ficha armada por fórmula no alcanza: en una Mac la GPU, en
 * un Watch la caja, en un iPad la conexión celular cambian según la
 * configuración, y una ficha única por modelo termina afirmando algo que no es
 * cierto para la unidad que se está mirando. Pasó con la MacBook Air M5: la de
 * 16 GB / 512 GB lleva GPU de 8 núcleos y la de 24 GB / 1 TB, de 10.
 *
 * Reglas:
 * - Solo datos de la página oficial del fabricante (Especificaciones técnicas
 *   de apple.com o support.apple.com). Cada ficha guarda sus fuentes.
 * - Lo que cambia según la configuración va en `configuraciones`, nunca en
 *   `secciones` como si valiera para todas.
 * - Si un dato no se pudo confirmar, no se escribe.
 */
export type Dato = [campo: string, valor: string];

export type SeccionFicha = { titulo: string; datos: Dato[] };

/** Una configuración estándar del fabricante y lo que la distingue. */
export type Configuracion = {
  /** Cómo se la reconoce, con las palabras del catálogo: "16 GB · 512 GB". */
  nombre: string;
  /** Lo que cambia en esta configuración: [["GPU", "8 núcleos"], …]. */
  datos: Dato[];
};

export type FichaModelo = {
  /** Nombre oficial del modelo, para leer la ficha sin abrir el catálogo. */
  modelo: string;
  /** Todos los slugs del catálogo que son este mismo modelo. */
  slugs: string[];
  /** Lo que vale para todas las configuraciones del modelo. */
  secciones: SeccionFicha[];
  /** Lo que depende de la configuración. Vacío si nada cambia. */
  configuraciones?: Configuracion[];
  /** Aclaraciones que van debajo de la tabla de configuraciones. */
  notas?: string[];
  /** Páginas oficiales de donde sale cada dato. */
  fuentes: string[];
};
