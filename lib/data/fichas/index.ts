import type { FichaModelo } from "./tipos";
import { FICHAS_MAC_PORTATILES } from "./mac-portatiles";
import { FICHAS_MAC_PRO } from "./mac-pro";
import { FICHAS_IPHONE } from "./iphone";
import { FICHAS_IPAD } from "./ipad";
import { FICHAS_WATCH } from "./watch";
import { FICHAS_AIRPODS } from "./airpods";
import { FICHAS_ACCESORIOS_APPLE } from "./accesorios";

export type { Configuracion, Dato, FichaModelo, SeccionFicha } from "./tipos";

/** Todas las fichas escritas modelo por modelo. */
export const FICHAS: FichaModelo[] = [
  ...FICHAS_MAC_PORTATILES,
  ...FICHAS_MAC_PRO,
  ...FICHAS_IPHONE,
  ...FICHAS_IPAD,
  ...FICHAS_WATCH,
  ...FICHAS_AIRPODS,
  ...FICHAS_ACCESORIOS_APPLE,
];

const porSlug = new Map<string, FichaModelo>();
for (const ficha of FICHAS) for (const slug of ficha.slugs) porSlug.set(slug, ficha);

/** La ficha escrita de un producto, si la tiene. */
export function fichaDeModelo(slug: string): FichaModelo | undefined {
  return porSlug.get(slug);
}
