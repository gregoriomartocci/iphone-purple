/**
 * Respaldo completo de la base: cada tabla a un archivo JSON.
 *
 * Es la copia "en tu poder" de todo lo que vive en Supabase —productos,
 * variantes con costos, fotos, proveedores, ventas, importaciones— para poder
 * mudarse de base o recuperarse sin depender de nadie. Las fotos ya están en
 * el repositorio (public/productos).
 *
 * Uso: npm run base:respaldar   →   respaldos/base-AAAA-MM-DD/<tabla>.json
 * El destino se cambia con RESPALDO_DIR.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const RAIZ = path.resolve(import.meta.dirname, "..");
const envLocal = path.join(RAIZ, ".env.local");
for (const linea of (existsSync(envLocal) ? readFileSync(envLocal, "utf8") : "").split(
  "\n"
)) {
  const m = linea.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
}

const TABLAS = [
  "products",
  "product_variants",
  "product_images",
  "suppliers",
  "supplier_imports",
  "sales",
  "trade_in_prices",
  "trade_ins",
  "repair_services",
  "posts",
  "store_settings",
  "profiles",
];

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);
const destino = path.join(
  process.env.RESPALDO_DIR ?? path.join(RAIZ, "..", "respaldos"),
  `base-${new Date().toISOString().slice(0, 10)}`
);
mkdirSync(destino, { recursive: true });

async function main() {
  for (const tabla of TABLAS) {
    const filas: unknown[] = [];
    for (let desde = 0; ; desde += 1000) {
      const { data, error } = await supabase
        .from(tabla)
        .select("*")
        .range(desde, desde + 999);
      if (error) throw new Error(`${tabla}: ${error.message}`);
      filas.push(...(data ?? []));
      if (!data || data.length < 1000) break;
    }
    writeFileSync(path.join(destino, `${tabla}.json`), JSON.stringify(filas, null, 1));
    console.log(`${tabla}: ${filas.length}`);
  }
  console.log(`Respaldo en ${destino}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
