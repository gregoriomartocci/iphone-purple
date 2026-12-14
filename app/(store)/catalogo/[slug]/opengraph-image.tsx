import { ImageResponse } from "next/og";
import { getProduct } from "@/lib/data";
import { descriptorVisible, leadVariant } from "@/lib/catalog";
import { GRADE_LABELS } from "@/types";
import { fotoDe } from "@/lib/data/fotos";

/**
 * La vista previa de una ficha cuando se pega el enlace en WhatsApp.
 *
 * Muestra el equipo, no el logo del sitio: quien recibe el enlace tiene que
 * ver qué le mandaron sin abrirlo. Lleva nombre, capacidad y condición, y a
 * propósito **no lleva precio**: WhatsApp guarda la vista previa de cada
 * enlace y la sigue mostrando días después, cuando el precio ya cambió.
 *
 * La foto se pide por su dirección pública y no se lee del disco, porque
 * public/ no viaja dentro de las funciones del servidor (ver next.config.ts).
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Equipo en venta en iPhone Purple, La Plata";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://iphonepurple.com.ar";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  const nombre = product?.name ?? "iPhone Purple";
  const lead = product ? leadVariant(product) : undefined;
  const detalle = [descriptorVisible(lead?.storage), lead && GRADE_LABELS[lead.grade]]
    .filter(Boolean)
    .join(" · ");
  const foto = product?.images.find((i) => !/\.(mp4|webm)$/i.test(i.url))?.url;
  // El recuadro toma el fondo medido de la foto: así no se nota dónde termina.
  const fondo = (foto && fotoDe(foto)?.fondo) || "#f5f5f7";
  const fotoUrl = foto ? await comoDataUrl(new URL(foto, SITE_URL).toString()) : null;
  // "Garmin" arriba de "Garmin Lily 2" sobra.
  const marca =
    product?.brand && !nombre.toLowerCase().startsWith(product.brand.toLowerCase())
      ? product.brand
      : null;
  const tamanoNombre = nombre.length > 42 ? 50 : nombre.length > 26 ? 60 : 72;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: 40,
        gap: 48,
        background: "#0c0c10",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: 550,
          height: 550,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 36,
          background: fondo,
        }}
      >
        {fotoUrl ? (
          <img
            src={fotoUrl}
            alt=""
            width={470}
            height={470}
            style={{ objectFit: "contain" }}
          />
        ) : (
          <div style={{ display: "flex", fontSize: 40, color: "#8a8a93" }}>
            iPhone Purple
          </div>
        )}
      </div>

      <div
        style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 24 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#5e16eb",
              display: "flex",
            }}
          />
          <div style={{ fontSize: 22, letterSpacing: 5, opacity: 0.7 }}>
            IPHONE PURPLE
          </div>
        </div>

        {marca && (
          <div style={{ display: "flex", fontSize: 26, opacity: 0.6, marginTop: 44 }}>
            {marca}
          </div>
        )}
        <div
          style={{
            display: "flex",
            fontSize: tamanoNombre,
            fontWeight: 600,
            lineHeight: 1.08,
            marginTop: marca ? 10 : 44,
          }}
        >
          {nombre}
        </div>
        {detalle && (
          <div style={{ display: "flex", fontSize: 30, opacity: 0.75, marginTop: 22 }}>
            {detalle}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, marginTop: 44 }}>
          {["Garantía escrita", "La Plata"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 22,
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.22)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>,
    size
  );
}

/**
 * La foto, bajada antes y pasada como data URL. Si tarda o falla, la vista
 * previa sale sin foto en vez de romperse: un enlace sin imagen se comparte
 * igual, uno que da error no muestra nada.
 */
async function comoDataUrl(url: string): Promise<string | null> {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!r.ok) return null;
    const tipo = r.headers.get("content-type") ?? "image/jpeg";
    if (!tipo.startsWith("image/")) return null;
    const datos = Buffer.from(await r.arrayBuffer()).toString("base64");
    return `data:${tipo};base64,${datos}`;
  } catch {
    return null;
  }
}
