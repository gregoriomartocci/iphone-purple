/**
 * El código corto que viaja en el mensaje de "Consultar disponibilidad".
 *
 * Identifica la variante exacta que miró el cliente —modelo, capacidad,
 * memoria, estado— sin revelarle nada: son los primeros seis caracteres del id
 * de la variante. Con ciento y pico de variantes, dos que empiecen igual es
 * prácticamente imposible, y si pasara la página del código las muestra a
 * todas en vez de elegir una.
 */
export function codigoDe(variantId: string): string {
  return variantId.replace(/-/g, "").slice(0, 6).toUpperCase();
}

/**
 * Lo que pegó la persona, limpio: "#a3f9c1 " o "(código A3F9C1)" → "A3F9C1".
 * Busca primero una palabra de seis caracteres hexadecimales, así pegar la
 * frase entera del mensaje también funciona.
 */
export function normalizarCodigo(texto: string): string {
  const palabra = texto.match(/(?:^|[^0-9a-z])([0-9a-f]{6})(?![0-9a-z])/i);
  if (palabra) return palabra[1].toUpperCase();
  return texto
    .replace(/[^0-9a-f]/gi, "")
    .slice(0, 6)
    .toUpperCase();
}

/** Si un teléfono es un número argentino al que se le puede escribir por wa.me. */
export function numeroParaWhatsapp(valor: string | null | undefined): string | null {
  const d = (valor ?? "").replace(/\D/g, "");
  if (/^549\d{10}$/.test(d)) return d;
  if (/^54\d{10}$/.test(d)) return `549${d.slice(2)}`;
  if (/^\d{10}$/.test(d)) return `549${d}`;
  return null;
}
