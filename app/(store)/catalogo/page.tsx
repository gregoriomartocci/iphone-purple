import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, SearchX } from "lucide-react";
import { CatalogSidebar } from "@/components/site/CatalogSidebar";
import { CatalogToolbar } from "@/components/site/CatalogToolbar";
import { PageHero, PAGE_PHOTOS } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { getCatalogFacets, getProducts } from "@/lib/data";
import {
  CATEGORIES,
  GRADES,
  LINES,
  STATES,
  type CatalogFilters,
  type Category,
  type Grade,
  type Line,
  type State,
} from "@/types";

export const metadata: Metadata = {
  title: "Catálogo de iPhone y celulares",
  description:
    "Todos los equipos disponibles hoy en La Plata: iPhone del 11 al 17, iPad, Mac, Apple Watch y celulares Xiaomi y Motorola. Precio, condición y stock real, actualizado a diario.",
  alternates: { canonical: "/catalogo" },
};

type SearchParams = Record<string, string | string[] | undefined>;

/** Cuántos equipos se muestran por vez. */
const POR_TANDA = 36;

/** Un `searchParams` puede traer arrays si el parámetro viene repetido en la URL. */
function first(value: string | string[] | undefined): string | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  return v && v.trim() ? v.trim() : undefined;
}

function parseFilters(params: SearchParams): CatalogFilters {
  const grade = first(params.grade);
  const category = first(params.category);
  const state = first(params.estado);
  const line = first(params.linea);
  const sort = first(params.sort);
  const battery = Number(first(params.bateria));
  const generation = Number(first(params.gen));

  // Precio en pesos. Se aceptan solo enteros positivos: un texto o un número
  // negativo en la URL se ignora en vez de romper el filtro.
  const precio = (v: string | string[] | undefined) => {
    const n = Number(first(v));
    return Number.isInteger(n) && n > 0 ? n : undefined;
  };
  let minPrice = precio(params.precio_min);
  let maxPrice = precio(params.precio_max);
  // Si vienen al revés, se dan vuelta: nadie quiere una lista vacía por eso.
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  const brand = first(params.marca);
  // Solo aceptamos valores conocidos: una URL manipulada no debe romper el filtro.
  const categoria = CATEGORIES.includes(category as Category)
    ? (category as Category)
    : undefined;

  return {
    q: first(params.q),
    brand,
    model: first(params.model),
    storage: first(params.storage),
    category: categoria,
    generation: Number.isInteger(generation) && generation > 0 ? generation : undefined,
    line: LINES.includes(line as Line) ? (line as Line) : undefined,
    // El color se elige dentro de una marca y una categoría; sin ellas el panel
    // no lo ofrece, así que tampoco se aplica desde la URL: filtraría sin que
    // se vea qué está filtrando.
    color: brand && categoria ? first(params.color) : undefined,
    state: STATES.includes(state as State) ? (state as State) : undefined,
    grade: GRADES.includes(grade as Grade) ? (grade as Grade) : undefined,
    // Sin este parámetro, la capa de datos sirve solo originales.
    authenticity: first(params.tipo) === "replica" ? "replica" : undefined,
    // Los tramos ya no son una lista fija: salen de lo que hay en stock. Acá
    // alcanza con validar que sea un porcentaje verosímil; si no existe nada
    // con esa batería, el filtro simplemente no devuelve resultados.
    minBattery:
      Number.isInteger(battery) && battery >= 50 && battery <= 100 ? battery : undefined,
    minPrice,
    maxPrice,
    sort: (["precio-asc", "precio-desc", "nuevo"] as const).includes(
      sort as "precio-asc" | "precio-desc" | "nuevo"
    )
      ? (sort as CatalogFilters["sort"])
      : "relevancia",
  };
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters = parseFilters(params);

  const [products, facets, all] = await Promise.all([
    getProducts(filters),
    getCatalogFacets(filters),
    getProducts(),
  ]);

  /*
   * De a tandas. Con todo el catálogo de una vez (casi 300 equipos y 800
   * fotos) el navegador de WhatsApp en iPhone se quedaba sin memoria y
   * mostraba "Ocurrió un problema varias veces". Se arma en el servidor y
   * "Mostrar más" es un enlace: la página pesa poco y funciona sin JavaScript.
   */
  const pedidos = Number(first(params.ver));
  const visibles = Math.min(
    products.length,
    Number.isInteger(pedidos) && pedidos > POR_TANDA ? pedidos : POR_TANDA
  );
  const masParams = new URLSearchParams();
  for (const [clave, valor] of Object.entries(params)) {
    const v = first(valor);
    if (v && clave !== "ver") masParams.set(clave, v);
  }
  masParams.set("ver", String(visibles + POR_TANDA));

  return (
    <>
      <PageHero
        title="Catálogo"
        subtitle="Todo lo que tenemos hoy. Los precios y el stock se actualizan a medida que entran y salen equipos."
        {...PAGE_PHOTOS.catalogo}
      />

      <div className="shell-wide py-8 sm:py-12">
        <nav
          aria-label="Migas de pan"
          className="text-muted-foreground flex items-center gap-1.5 text-sm"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            Inicio
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">Catálogo</span>
        </nav>

        <div className="mt-8 grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div className="md:sticky md:top-24 md:self-start">
            <CatalogSidebar filters={filters} facets={facets} />
          </div>

          <div className="min-w-0">
            <CatalogToolbar
              filters={filters}
              resultCount={products.length}
              totalCount={all.length}
            />

            {products.length > 0 ? (
              // Una sola por fila en teléfono: con dos quedaban de 165 px de
              // ancho, el equipo se veía diminuto y el precio apretado. A
              // ancho completo la foto respira y se lee todo de un vistazo.
              // Cuatro por fila como techo: con cinco vuelven a angostarse.
              <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {products.slice(0, visibles).map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    filters={filters}
                    index={i}
                    deslizable
                  />
                ))}
              </div>
            ) : null}

            {products.length > visibles && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-muted-foreground text-sm">
                  Viendo {visibles} de {products.length} equipos
                </p>
                <Link
                  href={`/catalogo?${masParams.toString()}`}
                  scroll={false}
                  className="bg-ink hover:bg-ink/85 inline-flex h-12 items-center justify-center rounded-full px-8 text-[15px] font-medium text-white transition-colors"
                >
                  Mostrar más equipos
                </Link>
              </div>
            )}

            {products.length === 0 && (
              <div className="border-line bg-surface mt-8 overflow-hidden rounded-2xl border shadow-sm">
                <div className="bg-elevated flex flex-col items-center px-6 py-14 text-center">
                  <span className="border-line text-foreground flex size-14 items-center justify-center rounded-2xl border bg-white">
                    <SearchX className="size-7" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold">
                    No encontramos equipos con esos filtros
                  </h2>
                  <p className="text-muted-foreground mt-2 max-w-md leading-relaxed">
                    Puede que se haya vendido lo que buscabas. Probá sacando algún filtro,
                    o decinos qué necesitás y te avisamos apenas entre.
                  </p>
                </div>

                <div className="flex flex-col gap-3 p-6 sm:flex-row sm:justify-center">
                  <Link
                    href="/catalogo"
                    className="bg-ink hover:bg-ink/85 inline-flex h-12 items-center justify-center rounded-full px-7 text-[15px] font-medium text-white transition-colors"
                  >
                    Ver todo el catálogo
                  </Link>
                  <Link
                    href="/contacto"
                    className="border-line text-foreground hover:border-foreground/35 inline-flex h-12 items-center justify-center rounded-full border px-7 text-[15px] font-medium transition-colors"
                  >
                    Pedir un equipo
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
