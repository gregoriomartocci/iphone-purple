"use client";

import { useMemo, useState } from "react";
import { configuracionDe } from "@/lib/data/fichas/configuracion";
import type { Configuracion } from "@/lib/data/fichas/tipos";
import {
  BadgeCheck,
  BatteryMedium,
  Check,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { Compartir } from "./Compartir";
import { ConsultarDisponibilidad } from "./ConsultarDisponibilidad";
import { Galeria } from "./Galeria";
import { Precio } from "./Precio";
import { coloresDe } from "@/lib/colores";
import { codigoDe } from "@/lib/codigo-consulta";
import { antiguedadCotizacion } from "@/lib/moneda";
import { descriptorVisible, galeriaDelColor, gb, savingsVsNew } from "@/lib/catalog";
import { fotoDe } from "@/lib/data/fotos";
import { IMITADOS } from "@/lib/data/replicas";
import { formatARS } from "@/utils/format";
import {
  AUTHENTICITY_LABELS,
  GRADE_LABELS,
  GRADE_SPECS,
  type Grade,
  type Product,
  type Variant,
} from "@/types";
import { cn, esClaro } from "@/lib/utils";

const GRADE_STYLES: Record<Grade, string> = {
  sellado: "bg-ink text-white",
  "a-plus": "bg-emerald-600 text-white",
  a: "bg-sky-600 text-white",
  "a-minus": "bg-amber-500 text-ink",
};

/**
 * Qué respalda al equipo. La primera línea depende de qué es.
 *
 * Solo los originales que tienen una réplica a la venta —ver
 * lib/data/replicas.ts— dicen "original" con todas las letras: ahí es donde
 * alguien duda, y ahí importa la diferencia concreta, que en Apple sellado
 * es la garantía oficial de Apple de un año. En el resto del catálogo nadie
 * pregunta si el iPhone es original, y decirlo lo volvía sospechoso. Una
 * réplica no recibe la línea —el aviso ámbar de arriba ya lo dijo— y se queda
 * con lo que el local sí respalda.
 */
function garantiasDe(variant: Variant | undefined, brand: string, imitado: boolean) {
  const original = imitado && variant?.authenticity === "original";
  const selladoApple = original && brand === "Apple" && variant?.grade === "sellado";
  return [
    selladoApple && {
      icon: BadgeCheck,
      text: `Producto original Apple, sellado, con 1 año de garantía oficial de Apple.`,
    },
    original &&
      !selladoApple && { icon: BadgeCheck, text: `Producto original ${brand}.` },
    { icon: ShieldCheck, text: "Garantía escrita de 6 meses, con factura." },
    {
      icon: BatteryMedium,
      text: "Batería, piezas originales y bloqueo de iCloud verificados.",
    },
    { icon: Wrench, text: "Servicio técnico propio si algo falla." },
    { icon: Truck, text: "Envío a todo el país o retiro en el local." },
  ].filter((g): g is { icon: typeof ShieldCheck; text: string } => Boolean(g));
}

/**
 * Ficha de producto con selector de variante.
 *
 * Acá va todo el detalle que la tarjeta del catálogo deliberadamente no
 * muestra: grado con su definición, batería exacta, colores, comparación
 * contra el sellado y especificaciones.
 *
 * Es cliente porque elegir capacidad o color cambia el precio y, sobre todo,
 * el mensaje de WhatsApp: el vendedor tiene que recibir exactamente qué equipo
 * miró la persona, no solo el modelo.
 */
export function ProductDetail({
  product,
  whatsappNumber,
  dollarRate,
  dollarRateUpdatedAt,
  configuraciones,
}: {
  product: Product;
  whatsappNumber: string;
  dollarRate: number;
  dollarRateUpdatedAt: string;
  /** Lo que cambia según la configuración, de la ficha escrita del modelo. */
  configuraciones?: Configuracion[];
}) {
  const cotizacion = antiguedadCotizacion(dollarRateUpdatedAt);
  /** Si el local vende una réplica de este producto. */
  const imitado = IMITADOS.has(product.slug);
  // Arrancamos en la variante que la tarjeta mostró: la más barata con stock.
  const initial = useMemo(() => {
    const withStock = product.variants.filter((v) => v.stock > 0);
    const pool = withStock.length > 0 ? withStock : product.variants;
    return [...pool].sort((a, b) => a.priceArs - b.priceArs)[0];
  }, [product.variants]);

  const [selected, setSelected] = useState<Variant | undefined>(initial);
  /** Una variante puede venir en varios colores al mismo precio: se elige aparte. */
  const [colorElegido, setColorElegido] = useState<string | null>(null);
  const configElegida = selected ? configuracionDe(configuraciones, selected) : null;
  const coloresDelElegido = selected ? coloresDe(selected) : [];
  const colorActual =
    coloresDelElegido.find((c) => c.nombre === colorElegido) ?? coloresDelElegido[0];

  /**
   * Batería de ESTA unidad. Un seminuevo es un teléfono concreto, y el blanco
   * de 256 puede estar al 97 % y el negro al 84 %: el número acompaña a la
   * variante elegida y cambia con ella. Un sellado no la informa: es nueva.
   */
  const bateria =
    selected && selected.grade !== "sellado" && selected.batteryHealth !== null
      ? selected.batteryHealth
      : null;

  /* De menor a mayor (128GB, 256GB, 1TB, 2TB), sin el "—" de una variante
     cargada sin capacidad cuando hay capacidades de verdad. */
  const enGb = (s: string) => {
    const m = s.match(/(\d+(?:[.,]\d+)?)\s*(TB|GB)/i);
    if (!m) return Number.POSITIVE_INFINITY;
    return parseFloat(m[1].replace(",", ".")) * (m[2].toUpperCase() === "TB" ? 1024 : 1);
  };
  const todasLasCapacidades = [...new Set(product.variants.map((v) => v.storage))];
  const storages = (
    todasLasCapacidades.some((s) => enGb(s) !== Number.POSITIVE_INFINITY)
      ? todasLasCapacidades.filter((s) => enGb(s) !== Number.POSITIVE_INFINITY)
      : todasLasCapacidades
  ).sort((a, b) => enGb(a) - enGb(b));

  /**
   * Memorias en que se ofrece el equipo, de menor a mayor. En una computadora
   * es lo primero que se pregunta, así que se muestra siempre que se sepa,
   * aunque haya una sola: elegida y a la vista. Las que no tienen stock se ven
   * pero no se pueden elegir.
   */
  const memorias = [
    ...new Set(product.variants.map((v) => v.memoria).filter((m): m is string => !!m)),
  ].sort((a, b) => gb(a) - gb(b));
  const conStock = (m: string) =>
    product.variants.some((v) => v.memoria === m && v.stock > 0);

  /** Elegir una memoria es elegir la variante más parecida a la que ya estaba. */
  function elegirMemoria(memoria: string) {
    const de = product.variants.filter((v) => v.memoria === memoria);
    const next =
      de.find(
        (v) =>
          v.storage === selected?.storage && v.grade === selected?.grade && v.stock > 0
      ) ??
      de.find((v) => v.storage === selected?.storage && v.stock > 0) ??
      de.find((v) => v.stock > 0) ??
      de[0];
    if (next) setSelected(next);
  }

  /**
   * Colores en que se vende el equipo, con la muestra de la primera variante
   * que lo tiene. Es lo que va arriba de todo: antes de capacidad y estado,
   * porque es lo primero que alguien decide y lo que cambia lo que ve.
   */
  const colores = useMemo(() => {
    const vistos = new Map<string, string>();
    // Sin color conocido no hay muestra: un gris de "sin especificar" parece un color.
    for (const v of product.variants)
      for (const c of coloresDe(v))
        if (!vistos.has(c.nombre)) vistos.set(c.nombre, c.hex);
    return [...vistos].map(([color, hex]) => ({ color, hex }));
  }, [product.variants]);

  /**
   * Elegir un color es elegir una variante de ese color, la más parecida a la
   * que ya estaba: misma capacidad y grado si existe, si no misma capacidad,
   * si no cualquiera con stock, y si no la que haya. Así el precio y el
   * botón de comprar siguen apuntando a algo real.
   */
  function elegirColor(color: string) {
    const del = product.variants.filter((v) =>
      coloresDe(v).some((c) => c.nombre === color)
    );
    setColorElegido(color);
    const next =
      del.find(
        (v) =>
          v.storage === selected?.storage && v.grade === selected?.grade && v.stock > 0
      ) ??
      del.find((v) => v.storage === selected?.storage && v.stock > 0) ??
      del.find((v) => v.stock > 0) ??
      del[0];
    if (next) setSelected(next);
  }

  /**
   * Fotos del producto real, con su autoría. Cuando existen se muestra el
   * crédito; cuando no, lo que hay es una foto ambiental de la familia y no
   * corresponde acreditar a nadie.
   */
  const propias = product.images.map((img) => fotoDe(img.url));
  // Solo se acredita lo que tiene autor. Una foto propia, comprada o bajada
  // de la sala de prensa del fabricante no tiene a quién acreditar, y la
  // línea de crédito vacía quedaba colgada abajo de la galería.
  const credito = propias.find(
    (f): f is NonNullable<typeof f> & { autor: string; origen: string } =>
      !!f?.autor && !!f.origen
  );

  /**
   * Piezas de la galería.
   *
   * El video va último a propósito: primero se quiere ver el equipo quieto y
   * desde todos los ángulos, y recién después cómo se ve andando.
   */
  const { piezas, delColor } = galeriaDelColor(
    product.images.map((img, i) => ({
      url: img.url,
      alt: img.alt,
      render: propias[i]?.recorte === "render",
      fondo: propias[i]?.fondo ?? null,
      video: propias[i]?.video ?? false,
      colores: img.colores,
    })),
    colorActual?.nombre
  );
  /**
   * Avisa cuando se sabe que las fotos son de otro color. Con todas sin
   * etiquetar no se sabe: podrían ser del color elegido, y un aviso en cada
   * ficha no diría nada.
   */
  const sinFotoDelColor =
    colorActual !== undefined && !delColor && piezas.some((p) => p.colores?.length);

  /** Variantes de la capacidad elegida: definen los grados y colores ofrecidos. */
  const sameStorage = product.variants.filter(
    (v) =>
      v.storage === selected?.storage &&
      (v.memoria ?? null) === (selected?.memoria ?? null)
  );

  const savings = selected ? savingsVsNew(product, selected) : null;
  const fullPrice = savings !== null && selected ? selected.priceArs + savings : null;

  const variantLabel = selected
    ? [
        selected.memoria && `${selected.memoria.replace(/GB$/i, " GB")} RAM`,
        descriptorVisible(selected.storage),
        colorActual?.nombre,
        GRADE_LABELS[selected.grade],
      ]
        .filter(Boolean)
        .join(" · ")
    : undefined;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-14">
      {/* min-w-0: sin esto, una galería con muchas miniaturas estiraba la
          columna al ancho de toda la tira y la ficha se salía de la pantalla. */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="relative">
          {/* La `key` remonta la galería al cambiar de color: vuelve a la
              primera foto, que ahora es la del color elegido. */}
          <Galeria
            key={colorActual?.nombre ?? ""}
            piezas={piezas}
            nombre={product.name}
          />

          {selected && (
            <div className="pointer-events-none absolute top-5 left-5 z-10 flex items-center gap-2">
              <span
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase",
                  GRADE_STYLES[selected.grade]
                )}
              >
                {GRADE_LABELS[selected.grade]}
              </span>
              {/* La batería al lado del grado: en un usado son las dos cosas
                  que se miran primero, y van juntas sobre la foto. */}
              {bateria !== null && (
                <span className="border-line text-foreground tnum inline-flex items-center gap-1.5 rounded-full border bg-white/90 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
                  <BatteryMedium className="size-3.5" aria-hidden />
                  {bateria}%
                </span>
              )}
            </div>
          )}
        </div>

        {sinFotoDelColor && (
          <p className="text-muted-foreground mt-3 text-sm">
            Todavía no tenemos foto en {colorActual.nombre}: la imagen puede mostrar otro
            color.
          </p>
        )}

        {credito && (
          // Las licencias Creative Commons obligan a dar crédito. Va discreto
          // pero visible, y se cae solo cuando la foto es propia del local.
          <p className="text-muted-foreground mt-3 text-xs">
            Foto:{" "}
            <a
              href={credito.origen}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground underline underline-offset-2"
            >
              {credito.autor}
            </a>{" "}
            · {credito.licencia}
          </p>
        )}
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="eyebrow text-muted-foreground">{product.brand}</p>
          {/* La autenticidad al lado de la marca, antes que el nombre, y solo
              donde hay una réplica a la venta del mismo producto: es lo que
              quien sabe que acá también hay réplicas quiere confirmar primero. */}
          {selected && (selected.authenticity === "replica" || imitado) && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
                selected.authenticity === "replica"
                  ? "bg-amber-500 text-white"
                  : "border-line text-foreground border bg-white"
              )}
            >
              {selected.authenticity === "original" && (
                <BadgeCheck className="size-3.5" aria-hidden />
              )}
              {AUTHENTICITY_LABELS[selected.authenticity]}
            </span>
          )}
        </div>
        <div className="mt-2 flex items-start justify-between gap-4">
          <h1 className="text-3xl leading-tight font-semibold sm:text-4xl">
            {product.name}
          </h1>
          <Compartir nombre={product.name} slug={product.slug} />
        </div>

        {selected?.authenticity === "replica" && (
          <p className="mt-4 rounded-xl border border-amber-500/50 bg-amber-500/10 p-3.5 text-sm leading-relaxed text-amber-900">
            <strong className="font-semibold">Esto es una réplica.</strong> No es un
            producto original de la marca ni cuenta con su garantía oficial.
          </p>
        )}

        {/* Bloque de precio: lo primero que se busca al entrar. */}
        <div className="border-line bg-surface mt-6 rounded-2xl border p-6 shadow-sm">
          <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
            <Precio
              ars={selected?.priceArs ?? 0}
              usd={selected?.priceUsd ?? 0}
              fuerte="2.25rem"
              suave="1rem"
            />
            {fullPrice !== null && (
              <span className="tnum text-muted-foreground pb-1 text-lg line-through">
                {formatARS(fullPrice)}
              </span>
            )}
          </div>

          {savings !== null && (
            <p className="mt-1.5 text-sm font-medium text-emerald-700">
              Ahorrás {formatARS(savings)} contra el sellado
            </p>
          )}

          {/*
            La cotización, dicha en voz alta.

            Es la pregunta que aparece igual en cada consulta por WhatsApp —"¿a
            cuánto lo tomás?"— y contestarla antes de que la hagan es lo que
            hace que el precio en dólares se lea como un ancla y no como un
            número de adorno. Va con la antigüedad al lado: si la cotización
            quedó vieja, que se vea.
          */}
          {cotizacion && (
            <p className="text-muted-foreground mt-3 text-xs">
              Tomamos el dólar a{" "}
              <span className="tnum text-foreground">{formatARS(dollarRate)}</span> ·{" "}
              {cotizacion}
            </p>
          )}

          <p className="mt-4 flex items-center gap-2 text-sm">
            {(selected?.stock ?? 0) > 0 ? (
              <>
                <span className="inline-block size-2 rounded-full bg-emerald-500" />
                <span className="text-foreground">
                  Lo conseguimos: consultá disponibilidad
                </span>
              </>
            ) : (
              <span className="text-muted-foreground">Sin stock por ahora</span>
            )}
          </p>

          <div className="mt-5">
            <ConsultarDisponibilidad
              whatsappNumber={whatsappNumber}
              equipo={variantLabel ? `${product.name} (${variantLabel})` : product.name}
              codigo={selected ? codigoDe(selected.id) : undefined}
              hayStock={(selected?.stock ?? 0) > 0}
            />
          </div>
        </div>

        {colores.length === 1 && (
          <div className="mt-8">
            <h2 className="text-foreground text-sm font-medium">Color disponible</h2>
            <p className="text-foreground mt-3 flex items-center gap-2.5 text-sm">
              <span
                className="size-6 shrink-0 rounded-full border border-black/15"
                style={{ background: colores[0].hex }}
                aria-hidden
              />
              {colores[0].color}
            </p>
          </div>
        )}

        {colores.length > 1 && (
          <div className="mt-8">
            <h2 className="text-foreground text-sm font-medium">
              Color
              {colorActual && (
                <span className="text-muted-foreground ml-2 font-normal">
                  {colorActual.nombre}
                </span>
              )}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {colores.map(({ color, hex }) => {
                const active = colorActual?.nombre === color;
                const hayStock = product.variants.some(
                  (v) => v.stock > 0 && coloresDe(v).some((c) => c.nombre === color)
                );
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => elegirColor(color)}
                    aria-label={hayStock ? color : `${color}, sin stock`}
                    aria-pressed={active}
                    title={color}
                    className={cn(
                      "relative size-10 rounded-full border transition-all duration-200 hover:scale-110",
                      active
                        ? "border-foreground ring-foreground/20 ring-2"
                        : "border-black/15 hover:border-black/35",
                      !hayStock && "opacity-45"
                    )}
                    style={{ background: hex }}
                  >
                    {active && (
                      <Check
                        className="absolute inset-0 m-auto size-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
                        style={{ color: esClaro(hex) ? "#16161a" : "#ffffff" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {memorias.length > 0 && (
          <div className="mt-8">
            <h2 className="text-foreground text-sm font-medium">Memoria RAM</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {memorias.map((memoria) => {
                const active = selected?.memoria === memoria;
                const disponible = conStock(memoria);
                return (
                  <button
                    key={memoria}
                    type="button"
                    onClick={() => elegirMemoria(memoria)}
                    disabled={!disponible && !active}
                    aria-pressed={active}
                    title={disponible ? undefined : "Sin stock en este momento"}
                    className={cn(
                      "h-11 rounded-xl border px-5 text-sm font-medium transition-all duration-200",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-line bg-surface hover:border-foreground/40",
                      !disponible && "cursor-not-allowed line-through opacity-45"
                    )}
                  >
                    {memoria.replace(/GB$/i, " GB")}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {storages.length > 1 && (
          <div className="mt-8">
            <h2 className="text-foreground text-sm font-medium">Capacidad</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {storages.map((storage) => {
                const active = selected?.storage === storage;
                /* La capacidad sin stock se sigue mostrando —el equipo existe
                   así y puede volver a entrar—, pero tachada y sin poder
                   elegirse, igual que la memoria. */
                const disponible = product.variants.some(
                  (v) => v.storage === storage && v.stock > 0
                );
                return (
                  <button
                    key={storage}
                    type="button"
                    disabled={!disponible && !active}
                    aria-pressed={active}
                    title={disponible ? undefined : "Sin stock en este momento"}
                    onClick={() => {
                      // Al cambiar capacidad saltamos a la más barata de esa
                      // capacidad con stock, con la misma memoria si la hay.
                      const deEsa = product.variants
                        .filter((v) => v.storage === storage)
                        .sort(
                          (a, b) =>
                            Number(b.stock > 0) - Number(a.stock > 0) ||
                            a.priceArs - b.priceArs
                        );
                      setSelected(
                        deEsa.find(
                          (v) => v.memoria === selected?.memoria && v.stock > 0
                        ) ?? deEsa[0]
                      );
                    }}
                    className={cn(
                      "h-11 rounded-xl border px-5 text-sm font-medium transition-all duration-200",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-line bg-surface hover:border-foreground/40",
                      !disponible && "cursor-not-allowed line-through opacity-45"
                    )}
                  >
                    {storage}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {sameStorage.length > 1 && (
          <div className="mt-6">
            <h2 className="text-foreground text-sm font-medium">Estado y color</h2>
            <div className="mt-3 space-y-2">
              {sameStorage.map((variant) => {
                const active = selected?.id === variant.id;
                const propios = coloresDe(variant);
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelected(variant)}
                    disabled={variant.stock === 0}
                    className={cn(
                      "bg-surface flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-200",
                      active
                        ? "border-foreground shadow-sm"
                        : "border-line hover:border-foreground/30",
                      variant.stock === 0 && "cursor-not-allowed opacity-45"
                    )}
                  >
                    {propios.length === 1 && (
                      <span
                        className="size-7 shrink-0 rounded-full border border-black/10"
                        style={{ background: propios[0].hex }}
                        aria-hidden
                      />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="text-foreground block truncate text-sm font-medium">
                        {[
                          propios.map((c) => c.nombre).join(" / "),
                          GRADE_LABELS[variant.grade],
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                      <span className="text-muted-foreground block text-xs">
                        {/*
                          La aclaración sale del grado, no de si hay batería:
                          una consola o un accesorio seminuevo no reporta
                          batería, y guiarse por eso los describía como
                          "sellado, sin uso" aunque fueran usados.
                        */}
                        {variant.grade === "sellado"
                          ? "Sellado, sin uso"
                          : variant.batteryHealth !== null
                            ? `Batería ${variant.batteryHealth}%`
                            : GRADE_SPECS[variant.grade].cosmetic}
                        {variant.stock === 0 && " · sin stock"}
                      </span>
                    </span>
                    <span className="tnum text-foreground shrink-0 text-sm font-semibold">
                      {formatARS(variant.priceArs)}
                    </span>
                    {active && <Check className="text-foreground size-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/*
          Lo que cambia según la configuración, al lado de lo elegido: es la
          pregunta que se hace quien compara una Mac de 16 GB con una de 24
          GB ("¿la GPU es de 8 o de 10 núcleos?"). Si la variante no
          coincide con una sola configuración del fabricante, no se afirma
          nada y queda la tabla completa en la ficha técnica.
        */}
        {configElegida && (
          <div className="border-line bg-surface mt-8 rounded-2xl border p-5">
            <p className="text-foreground text-sm font-medium">
              Esta configuración ({configElegida.nombre})
            </p>
            <dl className="mt-2 space-y-1 text-sm">
              {configElegida.datos.map(([campo, valor]) => (
                <div key={campo} className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="text-muted-foreground">{campo}</dt>
                  <dd className="text-foreground">{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {selected && (
          <div className="border-line bg-elevated mt-8 rounded-2xl border p-5">
            <p className="text-foreground text-sm font-medium">
              Qué significa &laquo;{GRADE_LABELS[selected.grade]}&raquo;
            </p>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              {GRADE_SPECS[selected.grade].cosmetic} {GRADE_SPECS[selected.grade].battery}
            </p>
          </div>
        )}

        <ul className="mt-8 space-y-3">
          {garantiasDe(selected, product.brand, imitado).map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="text-muted-foreground flex items-start gap-3 text-sm"
            >
              <Icon className="text-foreground mt-0.5 size-4 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
