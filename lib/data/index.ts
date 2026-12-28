import { coloresDe, nombresDeColores } from "@/lib/colores";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { CATEGORIES, GRADES, LINES, STATES, stateOf } from "@/types";
import type {
  CatalogFilters,
  Post,
  Product,
  RepairService,
  StoreSettings,
  TradeInPrice,
} from "@/types";
import * as seed from "./seed";
import { MAS_VENDIDOS } from "./destacados";
import * as db from "./supabase";
import {
  capacityInGb,
  isCapacity,
  matchesVariant,
  priceFrom,
  totalStock,
} from "@/lib/catalog";

// Los helpers puros viven en lib/catalog para que el cliente los use sin
// arrastrar este módulo (y con él, el acceso a Supabase) al bundle.
export {
  leadVariant,
  matchesVariant,
  priceFrom,
  totalStock,
  hasReplica,
  savingsVsNew,
  GRADE_MULTIPLIER,
  quoteTradeIn,
} from "@/lib/catalog";
import { PLAN_CANJE_ACTIVO } from "@/lib/funciones";

/**
 * Puerta única a los datos del sitio.
 *
 * Si Supabase está configurado, lee de ahí; si no, sirve la semilla de `seed.ts`.
 * Las páginas nunca saben cuál de los dos está activo — por eso conectar la base
 * más adelante no obliga a tocar ninguna vista.
 */

/** Ya se avisó por consola de una clave secreta mal puesta: no hace falta repetirlo. */
let avisadoDeClaveSecreta = false;

/**
 * Si hay credenciales de Supabase de verdad, o hay que servir la semilla.
 *
 * La versión anterior medía el largo de la clave: una anon key es un JWT largo y
 * un placeholder es corto, así que el contraste alcanzaba. Ese supuesto se
 * venció. Supabase emite ahora claves `sb_publishable_…`, que son **cortas a
 * propósito** y no son JWT. Con el chequeo viejo, cargar una clave nueva y
 * correcta daba `false`: el sitio volvía a la semilla y apagaba el cartel de
 * demostración —que da por hecho que hay base—, o sea datos falsos sin aviso.
 *
 * Así que se mira la forma y no el tamaño, y se aceptan las dos que Supabase
 * emite hoy: la nueva por su prefijo, y la legacy por el `eyJ` de todo JWT.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

  if (!url.startsWith("https://") || !url.includes(".supabase.co")) return false;

  /*
   * Una clave secreta en la variable pública la manda al navegador en cada
   * visita, y saltea RLS: es la llave maestra de la base repartida a cualquiera.
   * Devolver `false` la deja sin usar, pero en silencio parece "falta
   * configurar", así que además se avisa. Una vez, porque esto se llama en cada
   * consulta de cada página.
   */
  if (key.startsWith("sb_secret_") || key.startsWith("service_role")) {
    if (!avisadoDeClaveSecreta) {
      avisadoDeClaveSecreta = true;
      console.error(
        "[supabase] NEXT_PUBLIC_SUPABASE_ANON_KEY tiene una clave SECRETA. " +
          "Esa variable viaja al navegador: poné la publishable y rotá la secreta ya."
      );
    }
    return false;
  }

  // La nueva: corta, con prefijo. El resto es el identificador, de largo variable.
  if (/^sb_publishable_[A-Za-z0-9_-]{10,}$/.test(key)) return true;

  // La legacy: un JWT. Sigue valiendo hasta que Supabase las retire.
  return key.startsWith("eyJ") && key.length > 40;
}

/**
 * Si se ocultan del catálogo los productos que todavía no tienen foto.
 *
 * Está en `false`, y la razón importa: con `true` el catálogo bajaba de 71
 * productos a 18, todos iPhone. Sin MacBook, sin iPad, sin notebooks, sin
 * consolas. Y como quedaba una sola marca y una sola categoría, los filtros de
 * marca y categoría desaparecían —no tenían nada que ofrecer—, así que el
 * catálogo parecía roto.
 *
 * Una ficha sin foto vende menos; una tienda sin tres cuartos de su stock no
 * vende nada. Mientras tanto, el producto sin foto lo dice con todas las
 * letras en vez de disimularlo con una imagen que no es suya.
 */
const OCULTAR_SIN_FOTO = false;

/** Lo que reciben las páginas públicas termina en su HTML: el costo no puede viajar. */
function sinCostos(products: Product[]): Product[] {
  return products.map((p) => ({
    ...p,
    variants: p.variants.map((v) => ({ ...v, costUsd: null })),
  }));
}

/**
 * Una sola consulta por pedido. Los contadores del filtro llaman a esto una vez
 * por opción —cada marca, cada categoría, cada capacidad—, y sin memoria eran
 * unas sesenta consultas a la base por cada clic en un filtro.
 */
/** Etiqueta del catálogo guardado: `revalidateTag(CATALOGO_TAG)` lo renueva al instante. */
export const CATALOGO_TAG = "catalogo";

/**
 * El catálogo, guardado entre pedidos durante un minuto.
 *
 * Sin esto, cada letra que alguien escribía en el buscador volvía a traer de
 * la base los casi 600 productos con sus variantes y fotos: en producción eso
 * solo eran entre medio segundo y uno. Un minuto alcanza para que buscar sea
 * instantáneo y es mucho menos que lo que tarda una lista de proveedor en
 * llegar al catálogo. El panel, al publicar, lo renueva al momento.
 *
 * Solo se guarda lo que vino bien de la base: si falla, la semilla de abajo
 * no queda guardada en lugar del catálogo real.
 */
const catalogoGuardado = unstable_cache(() => db.fetchProducts(), ["catalogo-publico"], {
  revalidate: 60,
  tags: [CATALOGO_TAG],
});

const allProducts = cache(async (): Promise<Product[]> => {
  if (!isSupabaseConfigured()) return sinCostos(seed.PRODUCTS);
  try {
    return await catalogoGuardado();
  } catch (err) {
    console.error("[data] Supabase falló, uso la semilla:", err);
    return sinCostos(seed.PRODUCTS);
  }
});

/**
 * El texto de búsqueda de cada producto, armado una sola vez por pedido.
 *
 * Los contadores del filtro llaman a `getProducts` una vez por opción —cada
 * marca, cada modelo, cada capacidad: varios cientos—, y con una búsqueda
 * escrita cada una volvía a armar y normalizar el texto de los 600 productos.
 * Eran cientos de miles de normalizaciones por letra tipeada.
 */
const textosDeBusqueda = new WeakMap<Product, { text: string; junto: string }>();

function textoDeBusqueda(product: Product): { text: string; junto: string } {
  let t = textosDeBusqueda.get(product);
  if (!t) {
    const text = haystack(product);
    t = { text, junto: text.replace(/[^a-z0-9]/g, "") };
    textosDeBusqueda.set(product, t);
  }
  return t;
}

/** Texto plano sobre el que corre la búsqueda libre. */
function haystack(product: Product): string {
  const variantText = product.variants
    .map((v) => `${v.storage} ${nombresDeColores(v)} ${v.grade} ${v.authenticity}`)
    .join(" ");
  return `${product.name} ${product.brand} ${product.model} ${product.category} ${variantText}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

// ---------------------------------------------------------------- catálogo

export async function getProducts(filters: CatalogFilters = {}): Promise<Product[]> {
  let items = await allProducts();

  // Antes que cualquier filtro: lo que no tiene foto no llega al catálogo.
  if (OCULTAR_SIN_FOTO && !filters.incluirSinFoto) {
    items = items.filter((p) => p.images.length > 0);
  }

  if (filters.q) {
    /**
     * Búsqueda libre, generosa a propósito.
     *
     * Cada palabra tiene que aparecer —"15 pro" no debe traer todos los
     * "pro"—, pero se busca en dos textos: el normal y el mismo sin espacios
     * ni guiones. Así "m5air" e "iphone15pro" encuentran lo mismo que "m5
     * air" e "iphone 15 pro", que es como escribe la gente apurada.
     */
    const consulta = normalize(filters.q);
    const pegado = (t: string) => t.replace(/[^a-z0-9]/g, "");

    /**
     * Parte la consulta también donde cambia de letras a números.
     *
     * "m5air" se vuelve ["m5", "air"] e "iphone15pro" se vuelve
     * ["iphone", "15", "pro"], así encuentran lo mismo que si se hubieran
     * escrito separados. Sin esto, escribir de corrido no devolvía nada.
     */
    const terms = consulta
      .split(/\s+/)
      .flatMap((t) => t.split(/(?<=\d)(?=[a-z])|(?<=[a-z])(?=\d)/))
      .map(pegado)
      .filter(Boolean);

    items = items.filter((p) => {
      const { text, junto } = textoDeBusqueda(p);
      if (terms.every((term) => text.includes(term))) return true;
      // Segunda pasada, todo junto: cubre lo que quedó pegado en el catálogo.
      return terms.every((term) => junto.includes(term));
    });
  }

  if (filters.brand) {
    items = items.filter((p) => normalize(p.brand) === normalize(filters.brand!));
  }

  if (filters.category) {
    items = items.filter((p) => p.category === filters.category);
  }

  if (filters.model) {
    items = items.filter((p) => normalize(p.model) === normalize(filters.model!));
  }

  /**
   * Autenticidad: si no se pide explícitamente, se muestran SOLO originales.
   * Las réplicas existen y son buscables, pero nunca aparecen mezcladas con los
   * originales sin que la persona las haya pedido.
   */
  const authenticity = filters.authenticity ?? "original";

  // El resto de los criterios se evalúan sobre las variantes: alcanza con que
  // UNA cumpla para que el producto entre al listado.
  if (filters.generation !== undefined) {
    items = items.filter((p) => p.generation === filters.generation);
  }

  if (filters.line) {
    items = items.filter((p) => p.line === filters.line);
  }

  /**
   * El resto se evalúa a nivel variante y tiene que cumplirse en LA MISMA: si
   * se pidiera por separado, un producto con un sellado agotado y una usada con
   * stock entraría al filtro "sellado", y la tarjeta anunciaría algo que no se
   * puede vender.
   */
  items = items.filter((p) =>
    p.variants.some((v) =>
      matchesVariant(v, {
        authenticity,
        state: filters.state,
        grade: filters.grade,
        storage: filters.storage,
        color: filters.color,
        minBattery: filters.minBattery,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        includeOutOfStock: filters.includeOutOfStock,
      })
    )
  );

  switch (filters.sort) {
    case "precio-asc":
      items = [...items].sort((a, b) => priceFrom(a) - priceFrom(b));
      break;
    case "precio-desc":
      items = [...items].sort((a, b) => priceFrom(b) - priceFrom(a));
      break;
    case "nuevo":
      items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    default: {
      /**
       * Relevancia: lo comprable, después lo sellado, después lo destacado.
       *
       * El corte por sellado es lo que ordena visualmente la grilla. Un equipo
       * a estrenar se muestra con foto de estudio sobre blanco y uno usado con
       * la foto real del que se entrega —sobre una mesa, en la mano—, y las dos
       * cosas mezcladas hacen que la grilla se vea desprolija aunque cada foto
       * esté bien. Agrupadas, primero se ve una tira pareja de fotos de
       * catálogo y después las reales.
       *
       * Se mira sólo entre las variantes que pasan los filtros activos: si
       * alguien está filtrando por seminuevo, que un iPhone 17 también tenga
       * stock sellado no lo tiene que adelantar, porque ese sellado no es lo
       * que se está mostrando.
       */
      const visibles = {
        authenticity,
        state: filters.state,
        grade: filters.grade,
        storage: filters.storage,
        color: filters.color,
        minBattery: filters.minBattery,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        includeOutOfStock: filters.includeOutOfStock,
      };
      const seVendeSellado = (p: Product) =>
        p.variants.some((v) => v.grade === "sellado" && matchesVariant(v, visibles));

      items = [...items].sort((a, b) => {
        const stockDiff = Number(totalStock(b) > 0) - Number(totalStock(a) > 0);
        if (stockDiff !== 0) return stockDiff;
        const selladoDiff = Number(seVendeSellado(b)) - Number(seVendeSellado(a));
        if (selladoDiff !== 0) return selladoDiff;
        return Number(b.isFeatured) - Number(a.isFeatured);
      });
      break;
    }
  }

  return items;
}

export async function getProduct(slug: string): Promise<Product | null> {
  const items = await allProducts();
  return items.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const items = await allProducts();
  return items.filter((p) => p.isFeatured && totalStock(p) > 0).slice(0, limit);
}

/**
 * Resuelve una lista curada de slugs a productos, respetando ese orden.
 *
 * Los que no existen o quedaron sin stock se descartan: la portada no puede
 * ofrecer algo que no se puede vender, y una lista desactualizada tiene que
 * degradar mostrando menos, nunca rompiendo.
 */
async function porSlugs(slugs: readonly string[], limit: number): Promise<Product[]> {
  const items = await allProducts();
  const porSlug = new Map(items.map((p) => [p.slug, p]));
  return slugs
    .map((slug) => porSlug.get(slug))
    .filter((p): p is Product => p !== undefined && totalStock(p) > 0)
    .slice(0, limit);
}

/** Los que más salen, en el orden en que los ordenó el local. */
export async function getBestsellers(limit = 6): Promise<Product[]> {
  return porSlugs(MAS_VENDIDOS, limit);
}

/** Lo último que entró y se puede llevar hoy. */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  const items = await allProducts();
  return items
    .filter((p) => totalStock(p) > 0)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4
): Promise<Product[]> {
  const items = await allProducts();
  return items
    .filter((p) => p.id !== product.id && p.category === product.category)
    .sort(
      (a, b) =>
        Math.abs(priceFrom(a) - priceFrom(product)) -
        Math.abs(priceFrom(b) - priceFrom(product))
    )
    .slice(0, limit);
}

/** Una opción de filtro con cuántos equipos la cumplen. */
export type Facet = {
  value: string;
  count: number;
  /** Color de muestra, solo en la faceta de color. */
  hex?: string;
};

export type CatalogFacets = {
  brands: Facet[];
  categories: Facet[];
  generations: Facet[];
  lines: Facet[];
  models: Facet[];
  storages: Facet[];
  colors: Facet[];
  states: Facet[];
  /** Solo tiene sentido con estado "seminuevo" ya elegido. */
  grades: Facet[];
  batteryTiers: Facet[];
  replicaCount: number;
  priceRange: { min: number; max: number };
};

/**
 * Opciones de filtro con su cantidad de resultados.
 *
 * Los contadores se calculan sobre el catálogo YA filtrado por el resto de los
 * criterios, menos el propio: así "128GB (4)" significa "si además tildás esto,
 * te quedan 4", que es lo único que le sirve a quien filtra. Contarlos sobre el
 * catálogo entero mostraría números que no se cumplen al hacer clic.
 */
export async function getCatalogFacets(
  filters: CatalogFilters = {}
): Promise<CatalogFacets> {
  const all = await allProducts();
  const authenticity = filters.authenticity ?? "original";

  /**
   * Cuenta cuántos productos quedarían aplicando los filtros actuales más uno.
   *
   * `drop` saca los filtros que están POR DEBAJO del eje que se cuenta. Si no,
   * al elegir "iPhone" el contador de la marca Sony daría cero —no hay iPhones
   * Sony—, la opción se descartaría y la persona se quedaría sin poder cambiar
   * de marca. Un eje nunca puede quedar bloqueado por lo que se eligió después.
   */
  const countWith = async (
    extra: Partial<CatalogFilters>,
    drop: (keyof CatalogFilters)[] = []
  ) => {
    const base = { ...filters };
    for (const key of drop) delete base[key];
    return (await getProducts({ ...base, ...extra })).length;
  };

  // El universo de opciones sale de lo que existe con esta autenticidad.
  const visible = all.filter((p) =>
    p.variants.some((v) => v.authenticity === authenticity)
  );
  const visibleVariants = visible.flatMap((p) => p.variants);

  // Una marca vacía no se puede elegir: filtrar por "" es no filtrar.
  const brands = [...new Set(visible.map((p) => p.brand.trim()).filter(Boolean))].sort(
    (a, b) =>
      // Apple primero: es la especialidad del negocio.
      a === "Apple" ? -1 : b === "Apple" ? 1 : a.localeCompare(b)
  );
  const categories = CATEGORIES.filter((c) => visible.some((p) => p.category === c));
  // De la generación más nueva a la más vieja, que es como se busca.
  const generations = [
    ...new Set(visible.map((p) => p.generation).filter((g): g is number => g !== null)),
  ].sort((a, b) => b - a);
  const lines = LINES.filter((l) => visible.some((p) => p.line === l));
  /**
   * Modelos de la generación más nueva a la más vieja, y dentro de cada una
   * de la línea base a la Pro Max. Alfabético pondría "iPhone 11" antes que
   * "iPhone 9", que no es como nadie busca un teléfono.
   */
  const models = [...new Set(visible.map((p) => p.model))].sort((a, b) => {
    const pa = visible.find((p) => p.model === a)!;
    const pb = visible.find((p) => p.model === b)!;
    if (pa.generation !== pb.generation) {
      return (pb.generation ?? -1) - (pa.generation ?? -1);
    }
    return LINES.indexOf(pa.line ?? "base") - LINES.indexOf(pb.line ?? "base");
  });
  // Solo capacidades reales: el campo también guarda tamaños de caja de Watch
  // y conectores de AirPods, que no son almacenamiento.
  const storages = [...new Set(visibleVariants.map((v) => v.storage))]
    .filter(isCapacity)
    .sort((a, b) => capacityInGb(a) - capacityInGb(b));
  /**
   * Tramos de batería que existen de verdad.
   *
   * Antes eran cuatro fijos —95, 90, 85 y 80— y eso tenía dos problemas: si
   * había un equipo al 100 % no se podía pedir, porque el tramo más alto era
   * "95 % o más"; y si no había nada por debajo de 90, el sitio igual ofrecía
   * tramos que no correspondían a nada.
   *
   * Ahora salen de los valores reales en stock, redondeados hacia abajo al
   * múltiplo de 5. Con equipos al 100, 97, 91 y 84 quedan los tramos 100, 95,
   * 90 y 80, y cada uno se lee como "de ahí para arriba".
   */
  const tramosBateria = [
    ...new Set(
      visibleVariants
        .map((v) => v.batteryHealth)
        .filter((b): b is number => b !== null && b > 0)
        .map((b) => Math.floor(b / 5) * 5)
    ),
  ].sort((a, b) => b - a);

  const muestras = visibleVariants.flatMap((v) => coloresDe(v));
  const colors = [...new Set(muestras.map((c) => c.nombre))].filter(Boolean).sort();
  // El hex de cada color, para poder mostrarlo como muestra en el filtro.
  const colorHex = new Map(muestras.map((c) => [c.nombre, c.hex]));
  const states = STATES.filter((st) =>
    visibleVariants.some((v) => stateOf(v.grade) === st)
  );
  // El grado afina dentro de seminuevo; el sellado no tiene grados.
  const grades = GRADES.filter(
    (g) => g !== "sellado" && visibleVariants.some((v) => v.grade === g)
  );

  const prices = visibleVariants.map((v) => v.priceArs).filter((n) => n > 0);

  const count = async <T extends string | number>(
    values: T[],
    toFilter: (v: T) => Partial<CatalogFilters>,
    drop: (keyof CatalogFilters)[] = []
  ): Promise<Facet[]> =>
    Promise.all(
      values.map(async (v) => ({
        value: String(v),
        count: await countWith(toFilter(v), drop),
      }))
    );

  // Los ejes van de lo general a lo específico; cada uno ignora los de abajo.
  const bajoMarca: (keyof CatalogFilters)[] = ["category", "model"];
  const bajoCategoria: (keyof CatalogFilters)[] = ["model"];

  const [
    brandCounts,
    categoryCounts,
    generationCounts,
    lineCounts,
    modelCounts,
    storageCounts,
    colorCounts,
    stateCounts,
    gradeCounts,
    batteryCounts,
    replicas,
  ] = await Promise.all([
    count(brands, (b) => ({ brand: b }), bajoMarca),
    count(categories, (c) => ({ category: c }), bajoCategoria),
    count(generations, (g) => ({ generation: g })),
    count(lines, (l) => ({ line: l })),
    count(models, (m) => ({ model: m })),
    count(storages, (s) => ({ storage: s })),
    count(colors, (c) => ({ color: c })),
    count(states, (st) => ({ state: st })),
    count(grades, (g) => ({ grade: g })),
    count(tramosBateria, (t) => ({ minBattery: t })),
    getProducts({ ...filters, authenticity: "replica" }),
  ]);

  // Una opción con cero resultados solo estorba.
  const used = (list: Facet[]) => list.filter((f) => f.count > 0);

  return {
    brands: used(brandCounts),
    categories: used(categoryCounts),
    generations: used(generationCounts),
    lines: used(lineCounts),
    models: used(modelCounts),
    storages: used(storageCounts),
    colors: used(colorCounts).map((f) => ({ ...f, hex: colorHex.get(f.value) })),
    states: used(stateCounts),
    grades: used(gradeCounts),
    batteryTiers: used(batteryCounts),
    replicaCount: replicas.length,
    priceRange: {
      min: prices.length ? Math.min(...prices) : 0,
      max: prices.length ? Math.max(...prices) : 0,
    },
  };
}

/**
 * A qué familia pertenece un producto: marca, categoría, línea y el nombre del
 * modelo sin el número de generación. "iPhone 18 Pro" y "iPhone 17 Pro" son la
 * misma familia; "DJI Osmo Action 6" y "Joystick PlayStation 5" no, aunque los
 * dos sean accesorios con un número en el nombre. Comparar solo por categoría
 * y número los ponía lado a lado.
 */
function familiaDe(p: Product): string {
  const modelo = p.model
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b\d{1,2}\b/, "#")
    .replace(/\s+/g, " ")
    .trim();
  return [p.brand, p.category, p.line, modelo].join("|");
}

/**
 * El mismo modelo en la generación anterior y en la siguiente.
 *
 * Sirve para responder la pregunta que todo el mundo se hace antes de
 * comprar un usado: "¿cuánto mejor es el que sigue, y cuánto me ahorro con
 * el anterior?". Se compara dentro de la misma línea —un 15 Pro contra un
 * 14 Pro y un 16 Pro— porque comparar un Pro Max contra un base no dice nada.
 */
export async function getGenerationComparison(product: Product): Promise<Product[]> {
  if (product.generation === null) return [];
  const items = await allProducts();
  const suya = familiaDe(product);

  const enLinea = (generation: number) =>
    items.find((p) => p.generation === generation && familiaDe(p) === suya);

  return [
    enLinea(product.generation - 1),
    product,
    enLinea(product.generation + 1),
  ].filter((p): p is Product => p !== undefined);
}

// ---------------------------------------------------------------- contenido

export async function getRepairServices(): Promise<RepairService[]> {
  if (!isSupabaseConfigured()) return seed.REPAIR_SERVICES.filter((s) => s.isActive);
  try {
    return await db.fetchRepairServices();
  } catch (err) {
    console.error("[data] Supabase falló, uso la semilla:", err);
    return seed.REPAIR_SERVICES.filter((s) => s.isActive);
  }
}

export async function getPosts(): Promise<Post[]> {
  return sinNotasDeCanje(await todosLosPosts());
}

async function todosLosPosts(): Promise<Post[]> {
  if (!isSupabaseConfigured()) return seed.POSTS;
  try {
    return await db.fetchPosts();
  } catch (err) {
    console.error("[data] Supabase falló, uso la semilla:", err);
    return seed.POSTS;
  }
}

/** Con el Plan Canje apagado, la nota que lo explica tampoco se publica. */
function sinNotasDeCanje(posts: Post[]): Post[] {
  if (PLAN_CANJE_ACTIVO) return posts;
  return posts.filter((p) => !p.slug.includes("plan-canje"));
}

export async function getPost(slug: string): Promise<Post | null> {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

// ---------------------------------------------------------------- canje

export async function getTradeInPrices(): Promise<TradeInPrice[]> {
  if (!isSupabaseConfigured()) return seed.TRADE_IN_PRICES;
  try {
    return await db.fetchTradeInPrices();
  } catch (err) {
    console.error("[data] Supabase falló, uso la semilla:", err);
    return seed.TRADE_IN_PRICES;
  }
}

// ---------------------------------------------------------------- ajustes

export async function getSettings(): Promise<StoreSettings> {
  if (!isSupabaseConfigured()) return seed.SETTINGS;
  try {
    return await db.fetchSettings();
  } catch (err) {
    console.error("[data] Supabase falló, uso la semilla:", err);
    return seed.SETTINGS;
  }
}
