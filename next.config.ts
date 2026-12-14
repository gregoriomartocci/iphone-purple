import type { NextConfig } from "next";

/**
 * Cabeceras de seguridad.
 *
 * La CSP es la que más trabajo hace: aunque algo lograra inyectar markup, el
 * navegador no ejecutaría scripts de otro origen. Next necesita 'unsafe-inline'
 * para sus scripts de hidratación, y en desarrollo además 'unsafe-eval' para el
 * refresh en caliente — por eso la política se endurece en producción.
 */
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // Fotos de producto: Supabase Storage y las de demostración.
  "img-src 'self' data: blob: https://*.supabase.co https://images.unsplash.com https://lh3.googleusercontent.com",
  "font-src 'self' data:",
  // Supabase (REST y realtime) y la API de Anthropic para el importador.
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.anthropic.com",
  // La reseña en video de la ficha: YouTube sin cookies de seguimiento.
  "frame-src https://www.youtube-nocookie.com",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Nadie nos mete en un iframe: cierra el clickjacking sobre el panel.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  /*
   * Las fotos de public/ las sirve la CDN como archivos estáticos; dentro de
   * una función del servidor no hacen falta y la inflan hasta pasar el límite
   * de Vercel. Pasó con 183 MB de fotos: el deploy falló al subir.
   */
  outputFileTracingExcludes: {
    "*": ["public/**", "fotos-proveedor/**", "informes-actualizacion/**"],
  },
  /*
   * Para el servidor propio (deploy/): un build "standalone" trae solo los
   * archivos que el sitio necesita y arranca con `node server.js`, sin
   * node_modules completo. Se activa con NEXT_OUTPUT=standalone para no
   * cambiar nada en Vercel, que construye a su manera.
   */
  ...(process.env.NEXT_OUTPUT === "standalone" ? { output: "standalone" as const } : {}),
  images: {
    /*
     * Las fotos se sirven tal cual, sin el optimizador de Vercel.
     *
     * El plan Hobby tiene un tope mensual de imágenes optimizadas, y al
     * pasarlo cada tamaño nuevo que pedía un teléfono respondía 402: la foto
     * se veía en la tarjeta (ese tamaño ya estaba en caché) y en la ficha
     * aparecía rota. Nuestras fotos ya salen preparadas para la web —JPEG de
     * 1600 px como máximo, unos 100 KB la mitad de ellas—, así que el
     * optimizador ahorraba poco y fallaba justo donde más importa.
     */
    unoptimized: true,
    /*
     * Las fotos del catálogo llevan ?v=<hash> del contenido, para que un
     * reemplazo bajo el mismo nombre no quede cacheado en el navegador ni en
     * el CDN. next/image rechaza un src local con query salvo que se lo
     * permita acá; y al declarar localPatterns, todo lo demás queda cerrado,
     * así que el segundo patrón deja el resto de /public como estaba: sin
     * query.
     */
    /*
     * Rutas locales que next/image puede optimizar.
     *
     * Las que llevan ?v=<hash> del contenido —para que reemplazar una foto no
     * deje a nadie viendo la anterior— tienen que estar listadas SIN `search`,
     * que es como se permite cualquier query. El último patrón deja pasar el
     * resto de public/ pero solo sin query: omitir `search` en un comodín
     * habilitaría a cualquiera a pedir optimizaciones de URLs arbitrarias.
     *
     * Si se versiona un archivo nuevo hay que sumarlo acá. Que eso no se
     * olvide lo cuida tests/assets.test.ts: compara lo que produce
     * lib/assets.ts contra esta lista y falla si algo no matchea.
     */
    localPatterns: [
      { pathname: "/productos/**" },
      { pathname: "/hero/**" },
      { pathname: "/bandas/**" },
      { pathname: "/plan-canje.jpg" },
      { pathname: "/**", search: "" },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      // Fotos de la semilla de demostración; se van cuando cargues las tuyas.
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },

  // No anunciamos la versión del framework: es información gratis para un atacante.
  poweredByHeader: false,

  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
