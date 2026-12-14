/**
 * Carga en la base las fotos que están en public/productos/ y la tienda todavía
 * no muestra.
 *
 * La tienda arma la galería de cada producto con la tabla product_images, no
 * con la carpeta. Una foto que se suma a public/productos/<slug>/ e indexa con
 * `npm run fotos:indexar` queda en el sitio pero no aparece en la ficha hasta
 * que tiene su fila. Este script crea esas filas.
 *
 * Solo completa productos con menos de 3 fotos en la base. Los que ya tienen
 * galería no se tocan: hay fichas que a propósito muestran menos fotos de las
 * que tiene su carpeta (el iPhone 16 muestra 11 de 24, elegidas por color).
 * Nunca borra ni reordena: agrega las que faltan detrás de las que ya están.
 *
 *   npm run fotos:base             muestra qué cargaría, sin escribir
 *   npm run fotos:base -- --aplicar
 */
import { readFileSync } from "node:fs";
import { FOTOS_PRODUCTO } from "../lib/data/fotos.generado";

const MINIMO = 3;
const aplicar = process.argv.includes("--aplicar");

for (const linea of readFileSync(".env.local", "utf8").split("\n")) {
  const m = linea.match(/^([A-Z_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
}

const { createClient } = await import("@supabase/supabase-js");
const base = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

type Fila = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  images: { url: string; sort_order: number | null }[];
};

const { data, error } = await base
  .from("products")
  .select("id, slug, name, brand, images:product_images(url, sort_order)")
  .eq("status", "active");
if (error) throw new Error(error.message);

const sinQuery = (url: string) => url.split("?")[0];
const nuevas: { product_id: string; url: string; alt: string; sort_order: number }[] = [];
const completados: string[] = [];
const sinCarpeta: string[] = [];

for (const p of (data ?? []) as Fila[]) {
  if (p.images.length >= MINIMO) continue;
  const carpeta = (FOTOS_PRODUCTO[p.slug] ?? []).filter((f) => !f.video);
  if (carpeta.length === 0) {
    sinCarpeta.push(p.name);
    continue;
  }
  const yaEstan = new Set(p.images.map((i) => sinQuery(i.url)));
  let orden = Math.max(-1, ...p.images.map((i) => i.sort_order ?? 0)) + 1;
  const alt = `${p.name} ${p.brand} en venta en La Plata`;
  let sumadas = 0;
  for (const foto of carpeta) {
    const url = sinQuery(foto.url);
    if (yaEstan.has(url)) continue;
    nuevas.push({ product_id: p.id, url, alt, sort_order: orden++ });
    sumadas++;
  }
  if (sumadas)
    completados.push(`${p.name}: ${p.images.length} → ${p.images.length + sumadas}`);
}

console.log(`Productos que se completan: ${completados.length} (${nuevas.length} fotos)`);
for (const c of completados) console.log(`  ${c}`);
console.log(`\nSiguen con menos de ${MINIMO} fotos y sin carpeta: ${sinCarpeta.length}`);
for (const n of sinCarpeta) console.log(`  ${n}`);

if (!aplicar) {
  console.log("\nNo se escribió nada. Para cargarlas: npm run fotos:base -- --aplicar");
} else if (nuevas.length) {
  for (let i = 0; i < nuevas.length; i += 200) {
    const { error: e } = await base
      .from("product_images")
      .insert(nuevas.slice(i, i + 200));
    if (e) throw new Error(e.message);
  }
  console.log(
    `\nListo: ${nuevas.length} fotos cargadas. La tienda las muestra en 10 minutos.`
  );
}
