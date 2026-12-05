/**
 * La cotización del dólar, que es de lo que cuelga todo precio en pesos. Es el
 * USDT más barato que se consigue en el día: lo que cuesta reponer los dólares
 * con que se paga al proveedor. Se compara entre todos los exchanges y Binance
 * P2P, y gana el menor, así el precio en pesos es el mejor posible para quien
 * compra.
 *
 * Los proveedores cotizan en dólares y el catálogo publica en pesos, así que
 * este número multiplica a todo. Equivocarlo no rompe nada visiblemente: deja
 * el catálogo entero mal y parece normal.
 */

/** Cuánto puede moverse en un día antes de que convenga que lo mire alguien. */
const SALTO_SOSPECHOSO = 0.15;

/** Fuera de esto no es una cotización: es un cero, un null o un dato de otra cosa. */
const MINIMO = 100;
const MAXIMO = 100_000;

/** Más vieja que esto, no sirve para publicar precios de hoy. */
const DIAS_MAXIMOS = 7;

export interface Cotizacion {
  venta: number;
  fecha: string;
  fuente: string;
}

/**
 * El precio en pesos a partir del precio en dólares.
 *
 * Vive acá y no dentro de `sellPrice` porque hay dos caminos que lo necesitan:
 * publicar una lista nueva y recalcular el catálogo cuando cambia la
 * cotización. Con dos copias, un cambio de redondeo en una deja la otra
 * publicando números distintos para el mismo equipo.
 *
 * Se redondea hacia arriba a la decena de miles para que queden cifras
 * presentables: $1.250.000 y no $1.247.318.
 */
export function precioArsDesdeUsd(precioUsd: number, cotizacion: number): number {
  return Math.ceil((precioUsd * cotizacion) / 10_000) * 10_000;
}

export type RevisionCotizacion =
  | { ok: true }
  | { ok: false; motivo: "fuera-de-rango" | "vieja" | "salto-grande"; detalle: string };

/**
 * Si una cotización recién traída se puede aplicar sin que la mire nadie.
 *
 * El salto grande es el control que importa. Una API que devuelve 15.650 en
 * vez de 1.565 —un cero de más, el error más común de todos— pasa cualquier
 * chequeo de "¿es un número positivo?" y multiplica por diez el catálogo
 * entero. Un movimiento real del blue de más del 15% en un día existe, pero es
 * raro; que lo confirme una persona cuesta un minuto y la alternativa cuesta
 * el catálogo.
 */
export function revisarCotizacion(
  nueva: Cotizacion,
  actual: number | null
): RevisionCotizacion {
  if (!Number.isFinite(nueva.venta) || nueva.venta < MINIMO || nueva.venta > MAXIMO) {
    return {
      ok: false,
      motivo: "fuera-de-rango",
      detalle: `${nueva.venta} no parece una cotización: se esperaba entre ${MINIMO} y ${MAXIMO}.`,
    };
  }

  const dias = (Date.now() - Date.parse(nueva.fecha)) / 86_400_000;
  if (!Number.isFinite(dias) || dias > DIAS_MAXIMOS) {
    return {
      ok: false,
      motivo: "vieja",
      detalle: `La cotización es del ${nueva.fecha}, demasiado vieja para publicar precios de hoy.`,
    };
  }

  if (actual && actual > 0) {
    const salto = Math.abs(nueva.venta - actual) / actual;
    if (salto > SALTO_SOSPECHOSO) {
      return {
        ok: false,
        motivo: "salto-grande",
        detalle: `Salta de ${actual} a ${nueva.venta}, un ${Math.round(salto * 100)}%. Confirmalo a mano antes de aplicarlo.`,
      };
    }
  }

  return { ok: true };
}

/** Lo que hace falta de un aviso de compra de Binance P2P. */
export interface AvisoP2P {
  adv: { price: string; surplusAmount: string };
  advertiser: { monthOrderCount: number; monthFinishRate: number };
}

/** Por debajo de esto, un vendedor no tiene historial suficiente para confiar. */
const ORDENES_MINIMAS = 50;
const CUMPLIMIENTO_MINIMO = 0.95;
/** Tiene que alcanzar para pagar al menos un equipo caro. */
const USDT_DISPONIBLES_MINIMOS = 1_000;

/**
 * El precio más bajo al que de verdad se puede comprar USDT.
 *
 * Son avisos de compra porque ese es el costo de reponer dólares para pagarle
 * al proveedor. El más barato a secas suele tener poco saldo o poco historial,
 * y usarlo publicaría un precio que después no se consigue.
 */
export function mejorOfertaP2P(avisos: AvisoP2P[]): number | null {
  const precios = avisos
    .filter(
      (a) =>
        a.advertiser.monthOrderCount >= ORDENES_MINIMAS &&
        a.advertiser.monthFinishRate >= CUMPLIMIENTO_MINIMO &&
        Number(a.adv.surplusAmount) >= USDT_DISPONIBLES_MINIMOS
    )
    .map((a) => Number(a.adv.price))
    .filter((precio) => Number.isFinite(precio) && precio > 0);
  return precios.length > 0 ? Math.min(...precios) : null;
}

/** Lo que devuelve CriptoYa por exchange: el costo final de comprar USDT. */
export interface CotizacionExchange {
  /** Pesos por USDT, con las comisiones del exchange incluidas. */
  totalAsk?: number;
  /** Segundos Unix de cuándo se tomó el precio. */
  time?: number;
}

/** Un precio de más de una hora ya no es el de hoy: CriptoYa guarda algunos de días. */
const ANTIGUEDAD_MAXIMA_SEGUNDOS = 3_600;

/**
 * El exchange donde comprar USDT sale más barato, con comisiones incluidas.
 *
 * Se descartan los precios viejos: un exchange que no actualiza hace días
 * queda primero con un número que ya no se consigue.
 */
export function mejorExchange(
  datos: Record<string, unknown>,
  ahoraSegundos = Date.now() / 1000
): { exchange: string; venta: number } | null {
  let mejor: { exchange: string; venta: number } | null = null;
  for (const [exchange, valor] of Object.entries(datos)) {
    const c = valor as CotizacionExchange | null;
    if (!c || typeof c !== "object") continue;
    const venta = Number(c.totalAsk);
    const edad = ahoraSegundos - Number(c.time);
    if (
      !Number.isFinite(venta) ||
      venta <= 0 ||
      !(edad >= 0 && edad <= ANTIGUEDAD_MAXIMA_SEGUNDOS)
    )
      continue;
    if (!mejor || venta < mejor.venta) mejor = { exchange, venta };
  }
  return mejor;
}

/** Por debajo de este cambio no vale la pena reescribir los precios del catálogo. */
export const CAMBIO_MINIMO = 0.005;

export function cambioMenor(nueva: number, actual: number | null): boolean {
  return Boolean(
    actual && actual > 0 && Math.abs(nueva - actual) / actual < CAMBIO_MINIMO
  );
}

/**
 * El USDT más barato del día: compara todos los exchanges (CriptoYa, con
 * comisiones) y Binance P2P (con sus filtros de confianza), y se queda con el
 * menor. Si ninguna de las dos responde, cae en los respaldos de siempre.
 */
export async function traerCotizacion(): Promise<Cotizacion> {
  const ahora = new Date().toISOString();
  const pedir = async (url: string, init?: RequestInit) => {
    const res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Record<string, unknown>;
  };

  const [exchanges, binance] = await Promise.allSettled([
    pedir("https://criptoya.com/api/usdt/ars/1000").then(mejorExchange),
    pedir("https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        asset: "USDT",
        fiat: "ARS",
        tradeType: "BUY",
        page: 1,
        rows: 20,
        payTypes: [],
        publisherType: null,
        transAmount: 1_000_000,
      }),
    }).then((d) => mejorOfertaP2P((d.data ?? []) as AvisoP2P[])),
  ]);

  const candidatas: Cotizacion[] = [];
  if (exchanges.status === "fulfilled" && exchanges.value)
    candidatas.push({
      venta: exchanges.value.venta,
      fecha: ahora,
      fuente: `usdt-${exchanges.value.exchange}`,
    });
  if (binance.status === "fulfilled" && binance.value)
    candidatas.push({ venta: binance.value, fecha: ahora, fuente: "binance-p2p" });
  if (candidatas.length > 0) return candidatas.sort((a, b) => a.venta - b.venta)[0];

  return traerRespaldo(ahora);
}

/** Los respaldos de siempre, por si las dos fuentes principales no responden. */
async function traerRespaldo(ahora: string): Promise<Cotizacion> {
  const fuentes: {
    nombre: string;
    url: string;
    init?: RequestInit;
    leer: (d: Record<string, unknown>) => Cotizacion | null;
  }[] = [
    {
      nombre: "criptoya",
      url: "https://criptoya.com/api/binancep2p/usdt/ars/1000",
      leer: (d) =>
        typeof d.ask === "number"
          ? { venta: d.ask, fecha: ahora, fuente: "criptoya" }
          : null,
    },
    {
      nombre: "dolarapi-cripto",
      url: "https://dolarapi.com/v1/dolares/cripto",
      leer: (d) =>
        typeof d.venta === "number"
          ? {
              venta: d.venta,
              fecha: String(d.fechaActualizacion ?? ahora),
              fuente: "dolarapi-cripto",
            }
          : null,
    },
  ];

  const fallas: string[] = [];

  for (const fuente of fuentes) {
    try {
      const res = await fetch(fuente.url, {
        ...fuente.init,
        signal: AbortSignal.timeout(10_000),
        cache: "no-store",
      });
      if (!res.ok) {
        fallas.push(`${fuente.nombre}: HTTP ${res.status}`);
        continue;
      }
      const leida = fuente.leer(await res.json());
      if (leida) return leida;
      fallas.push(`${fuente.nombre}: la respuesta no traía un precio utilizable`);
    } catch (err) {
      fallas.push(
        `${fuente.nombre}: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  throw new Error(`No se pudo traer la cotización. ${fallas.join(" · ")}`);
}
