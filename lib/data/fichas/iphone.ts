import type { FichaModelo } from "./tipos";

/*
 * Fichas de iPhone, una por modelo.
 *
 * Fuente: la página "Especificaciones técnicas" de support.apple.com en
 * español de Latinoamérica (es-lamr), una por modelo. La compatibilidad con
 * Apple Intelligence sale de la nota de soporte que lista los modelos.
 *
 * Lo que a propósito no se escribe:
 * - Tipo de SIM (física + eSIM o solo eSIM): depende del país donde se compró
 *   el equipo, no del modelo, y la página es la de Latinoamérica.
 * - Funciones vía satélite: dependen del país.
 * - Tasa de refresco de los modelos sin ProMotion, muesca y parlantes estéreo
 *   cuando la página oficial no lo dice.
 * - mAh y RAM: Apple no los publica.
 */

const APPLE_INTELLIGENCE = "https://support.apple.com/es-lamr/121115";

const IP68_6M = "IP68 (hasta 30 minutos a 6 metros de profundidad, norma IEC 60529)";

/** El 13 Pro y el 14 Pro (y sus Max) graban ProRes en 4K salvo el de 128 GB. */
const PRORES_SEGUN_CAPACIDAD = [
  { nombre: "128 GB", datos: [["Video ProRes", "Hasta 1080p a 30 cps"]] },
  { nombre: "256 GB", datos: [["Video ProRes", "Hasta 4K a 30 cps"]] },
  { nombre: "512 GB", datos: [["Video ProRes", "Hasta 4K a 30 cps"]] },
  { nombre: "1 TB", datos: [["Video ProRes", "Hasta 4K a 30 cps"]] },
] satisfies FichaModelo["configuraciones"];

/** Fichas de iPhone. */
export const FICHAS_IPHONE: FichaModelo[] = [
  // ───────────────────────── 2026 ─────────────────────────
  {
    modelo: "iPhone 18 Pro",
    slugs: ["iphone-18-pro"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, plata, glaciar y borgoña"],
          ["Estructura", "Unibody de aluminio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Ceramic Shield"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,9 mm"],
          ["Alto", "150 mm"],
          ["Grosor", "8,75 mm"],
          ["Peso", "211 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,3 pulgadas"],
          ["Resolución", "2622 × 1206 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A20 Pro"],
          ["CPU", "6 núcleos (2 supernúcleos y 4 de eficiencia)"],
          ["GPU", "7 núcleos con Neural Accelerators"],
          ["Neural Engine", "Dos de 16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          [
            "Sistema",
            "Pro Fusion de 48 MP: principal, ultra gran angular y teleobjetivo",
          ],
          ["Principal", "Fusion de 48 MP, apertura variable (ƒ/1.48 a ƒ/4.0)"],
          ["Ultra gran angular", "Fusion de 48 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "Fusion de 48 MP, 4x (100 mm), ƒ/2.8"],
          ["Zoom", "Hasta 8x de calidad óptica; digital hasta 40x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 60 cps"],
          ["ProRes", "Hasta 4K a 120 cps con grabación externa; ProRes RAW"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 18 MP, ƒ/1.9"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 24 horas"],
          ["Reproducción de video", "Hasta 36 horas"],
          ["Video en streaming", "Hasta 33 horas"],
          [
            "Carga rápida",
            "50% en unos 15 minutos con adaptador de 60 W o más por cable USB‑C; 50% en 30 minutos con MagSafe y adaptador de 35 W o más",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Módem", "Apple C2"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/148590", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 18 Pro Max",
    slugs: ["iphone-18-pro-max"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, plata, glaciar y borgoña"],
          ["Estructura", "Unibody de aluminio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Ceramic Shield"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "78 mm"],
          ["Alto", "163,4 mm"],
          ["Grosor", "8,75 mm"],
          ["Peso", "249 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,9 pulgadas"],
          ["Resolución", "2868 × 1320 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A20 Pro"],
          ["CPU", "6 núcleos (2 supernúcleos y 4 de eficiencia)"],
          ["GPU", "7 núcleos con Neural Accelerators"],
          ["Neural Engine", "Dos de 16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          [
            "Sistema",
            "Pro Fusion de 48 MP: principal, ultra gran angular y teleobjetivo",
          ],
          ["Principal", "Fusion de 48 MP, apertura variable (ƒ/1.48 a ƒ/4.0)"],
          ["Ultra gran angular", "Fusion de 48 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "Fusion de 48 MP, 4x (100 mm), ƒ/2.8"],
          ["Zoom", "Hasta 8x de calidad óptica; digital hasta 40x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 60 cps"],
          ["ProRes", "Hasta 4K a 120 cps con grabación externa; ProRes RAW"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 18 MP, ƒ/1.9"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 30 horas"],
          ["Reproducción de video", "Hasta 45 horas"],
          ["Video en streaming", "Hasta 40 horas"],
          [
            "Carga rápida",
            "50% en unos 15 minutos con adaptador de 60 W o más por cable USB‑C; 50% en 30 minutos con MagSafe y adaptador de 35 W o más",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Módem", "Apple C2"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/148591", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone Duo",
    slugs: ["iphone-duo", "iphone-18-duo"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Cielo nocturno y blanco estrella"],
          ["Estructura", "Plegable, de titanio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Ceramic Shield"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Abierto", "164,6 × 117,8 × 5,2 mm (ancho × alto × grosor)"],
          ["Cerrado", "84,1 × 117,8 × 11,3 mm (ancho × alto × grosor)"],
          ["Peso", "254 g"],
        ],
      },
      {
        titulo: "Pantallas",
        datos: [
          [
            "Interior",
            "OLED plegable Super Retina XDR de 7,6 pulgadas, 1878 × 2670 a 430 ppi",
          ],
          ["Exterior", "OLED Super Retina XDR de 5,4 pulgadas, 1398 × 2034 a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz (ambas)"],
          ["Funciones", "Dynamic Island y pantalla siempre activa (ambas)"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
          ["Apple Pencil", "Compatible con Apple Pencil (USB‑C)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A20 Pro"],
          ["CPU", "6 núcleos (2 supernúcleos y 4 de eficiencia)"],
          ["GPU", "7 núcleos con Neural Accelerators"],
          ["Neural Engine", "Dos de 16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Dos cámaras Fusion de 48 MP: principal y ultra gran angular"],
          ["Principal", "Fusion de 48 MP, ƒ/1.6"],
          ["Ultra gran angular", "Fusion de 48 MP, ƒ/2.2, 120°"],
          ["Zoom", "2x de calidad óptica; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 60 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
          ["Cámara FaceTime", "Debajo de la pantalla"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 24 horas"],
          [
            "Reproducción de video",
            "Hasta 44 horas con la pantalla exterior; 31 con la interior",
          ],
          [
            "Video en streaming",
            "Hasta 37 horas con la pantalla exterior; 26 con la interior",
          ],
          ["Batería", "Dos baterías de iones de litio integradas"],
          [
            "Carga rápida",
            "50% en unos 20 minutos con adaptador de 60 W o más por cable USB‑C; 50% en unos 30 minutos con MagSafe y adaptador de 35 W o más",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Módem", "Apple C2"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Control de la Cámara, botón lateral y control de volumen"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Touch ID en el botón lateral"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/148588", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 17e",
    slugs: ["iphone-17e"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, blanco y rosa pálido"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Vidrio"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "146,7 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "169 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2532 × 1170 píxeles a 460 ppi"],
          ["Brillo", "800 nits (normal), 1200 nits (HDR)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A19"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "4 núcleos con Neural Accelerators"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámara trasera",
        datos: [
          ["Sistema", "Una cámara Fusion de 48 MP"],
          ["Principal", "Fusion de 48 MP, ƒ/1.6, con estabilización óptica"],
          ["Zoom", "Permite teleobjetivo 2x de 12 MP; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 26 horas"],
          ["Video en streaming", "Hasta 21 horas"],
          [
            "Carga rápida",
            "50% en 30 minutos con adaptador de 20 W o más por cable USB‑C",
          ],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Módem", "Apple C1X"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s)"],
          ["Botones", "Botón de Acción"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/126470", APPLE_INTELLIGENCE],
  },
  // ───────────────────────── 2025 ─────────────────────────
  {
    modelo: "iPhone 17 Pro",
    slugs: ["iphone-17-pro"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Plata, naranja cósmico y azul profundo"],
          ["Estructura", "Unibody de aluminio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Ceramic Shield"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,9 mm"],
          ["Alto", "150 mm"],
          ["Grosor", "8,75 mm"],
          ["Peso", "206 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,3 pulgadas"],
          ["Resolución", "2622 × 1206 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A19 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "6 núcleos con aceleradores neurales"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          [
            "Sistema",
            "Pro Fusion de 48 MP: principal, ultra gran angular y teleobjetivo",
          ],
          ["Principal", "Fusion de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "Fusion de 48 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "Fusion de 48 MP, 4x (100 mm), ƒ/2.8"],
          ["Zoom", "Hasta 8x de calidad óptica; digital hasta 40x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
          ["ProRes", "Hasta 4K a 120 cps con grabación externa"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 18 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 33 horas"],
          ["Video en streaming", "Hasta 30 horas"],
          [
            "Carga rápida",
            "50% en 20 minutos con adaptador de 40 W o más por cable USB‑C; 50% en 30 minutos con MagSafe y adaptador de 30 W o más",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/125090", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 17 Pro Max",
    slugs: ["iphone-17-pro-max"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Plata, naranja cósmico y azul profundo"],
          ["Estructura", "Unibody de aluminio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Ceramic Shield"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "78 mm"],
          ["Alto", "163,4 mm"],
          ["Grosor", "8,75 mm"],
          ["Peso", "233 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,9 pulgadas"],
          ["Resolución", "2868 × 1320 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A19 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "6 núcleos con aceleradores neurales"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          [
            "Sistema",
            "Pro Fusion de 48 MP: principal, ultra gran angular y teleobjetivo",
          ],
          ["Principal", "Fusion de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "Fusion de 48 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "Fusion de 48 MP, 4x (100 mm), ƒ/2.8"],
          ["Zoom", "Hasta 8x de calidad óptica; digital hasta 40x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
          ["ProRes", "Hasta 4K a 120 cps con grabación externa"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 18 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 39 horas"],
          ["Video en streaming", "Hasta 35 horas"],
          [
            "Carga rápida",
            "50% en 20 minutos con adaptador de 40 W o más por cable USB‑C; 50% en 30 minutos con MagSafe y adaptador de 30 W o más",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/125091", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone Air",
    slugs: ["iphone-air", "iphone-17-air"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro espacial, blanco nube, oro claro y azul cielo"],
          ["Estructura", "Titanio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Ceramic Shield"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "74,7 mm"],
          ["Alto", "156,2 mm"],
          ["Grosor", "5,64 mm"],
          ["Peso", "165 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,5 pulgadas"],
          ["Resolución", "2736 × 1260 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A19 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos con Neural Accelerators"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámara trasera",
        datos: [
          ["Sistema", "Una cámara Fusion de 48 MP"],
          [
            "Principal",
            "Fusion de 48 MP, ƒ/1.6, con estabilización óptica por desplazamiento de sensor",
          ],
          ["Zoom", "Teleobjetivo 2x de 12 MP de calidad óptica; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 18 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          [
            "Reproducción de video",
            "Hasta 27 horas (hasta 40 con la batería MagSafe del iPhone Air)",
          ],
          [
            "Video en streaming",
            "Hasta 22 horas (hasta 35 con la batería MagSafe del iPhone Air)",
          ],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C, o de 30 W o más con MagSafe",
          ],
          ["Carga inalámbrica", "Hasta 20 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Módem", "Apple C1X"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s)"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/125092", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 17",
    slugs: ["iphone-17"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, blanco, azul neblina, salvia y lavanda"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield 2"],
          ["Dorso", "Vidrio con infusión de color"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "149,6 mm"],
          ["Grosor", "7,95 mm"],
          ["Peso", "177 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,3 pulgadas"],
          ["Resolución", "2622 × 1206 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 3000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A19"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos con aceleradores neurales"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Dos cámaras Fusion de 48 MP: principal y ultra gran angular"],
          ["Principal", "Fusion de 48 MP, ƒ/1.6"],
          ["Ultra gran angular", "Fusion de 48 MP, ƒ/2.2, 120°"],
          ["Zoom", "Óptico 2x para acercar y 2x para alejar; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "Center Stage de 18 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 30 horas"],
          ["Video en streaming", "Hasta 27 horas"],
          [
            "Carga rápida",
            "50% en 20 minutos con adaptador de 40 W o más por cable USB‑C; 50% en 30 minutos con MagSafe y adaptador de 30 W o más",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be), chip Apple N1"],
          ["Bluetooth", "6"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/125089", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 16e",
    slugs: ["iphone-16e"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro y blanco"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "146,7 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "167 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2532 × 1170 píxeles a 460 ppi"],
          ["Brillo", "800 nits (normal), 1200 nits (HDR)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A18"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "4 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámara trasera",
        datos: [
          ["Sistema", "Una cámara Fusion de 48 MP"],
          ["Principal", "Fusion de 48 MP, ƒ/1.6, con estabilización óptica"],
          ["Zoom", "Permite teleobjetivo 2x de 12 MP; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 26 horas"],
          ["Video en streaming", "Hasta 21 horas"],
          ["Reproducción de audio", "Hasta 90 horas"],
          [
            "Carga rápida",
            "50% en 30 minutos con adaptador de 20 W o más por cable USB‑C",
          ],
          ["Carga inalámbrica", "Con cargadores Qi (no trae MagSafe)"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Módem", "Apple C1"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s)"],
          ["Botones", "Botón de Acción"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/122208", APPLE_INTELLIGENCE],
  },
  // ───────────────────────── 2024 ─────────────────────────
  {
    modelo: "iPhone 16 Pro",
    slugs: ["iphone-16-pro"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          [
            "Colores",
            "Titanio negro, titanio blanco, titanio natural y titanio del desierto",
          ],
          ["Estructura", "Titanio"],
          ["Frente", "Ceramic Shield de última generación"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "149,6 mm"],
          ["Grosor", "8,25 mm"],
          ["Peso", "199 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,3 pulgadas"],
          ["Resolución", "2622 × 1206 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A18 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "6 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple: Fusion, ultra gran angular y teleobjetivo"],
          ["Principal", "Fusion de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "48 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "12 MP, 5x (120 mm), ƒ/2.8"],
          ["Zoom", "Óptico 5x para acercar y 2x para alejar; digital hasta 25x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
          ["ProRes", "Hasta 4K a 120 cps con grabación externa"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 27 horas"],
          ["Video en streaming", "Hasta 22 horas"],
          ["Reproducción de audio", "Hasta 85 horas"],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C, o de 30 W o más con MagSafe",
          ],
          [
            "Carga inalámbrica",
            "Hasta 25 W con MagSafe (adaptador de 30 W o más), 15 W con Qi2 y 7,5 W con Qi",
          ],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/121031", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 16 Pro Max",
    slugs: ["iphone-16-pro-max"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          [
            "Colores",
            "Titanio negro, titanio blanco, titanio natural y titanio del desierto",
          ],
          ["Estructura", "Titanio"],
          ["Frente", "Ceramic Shield de última generación"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "77,6 mm"],
          ["Alto", "163 mm"],
          ["Grosor", "8,25 mm"],
          ["Peso", "227 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,9 pulgadas"],
          ["Resolución", "2868 × 1320 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A18 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "6 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple: Fusion, ultra gran angular y teleobjetivo"],
          ["Principal", "Fusion de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "48 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "12 MP, 5x (120 mm), ƒ/2.8"],
          ["Zoom", "Óptico 5x para acercar y 2x para alejar; digital hasta 25x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 120 cps"],
          ["Cámara lenta", "1080p hasta 240 cps; 4K Dolby Vision hasta 120 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
          ["ProRes", "Hasta 4K a 120 cps con grabación externa"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 33 horas"],
          ["Video en streaming", "Hasta 29 horas"],
          ["Reproducción de audio", "Hasta 105 horas"],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C, o de 30 W o más con MagSafe",
          ],
          [
            "Carga inalámbrica",
            "Hasta 25 W con MagSafe (adaptador de 30 W o más), 15 W con Qi2 y 7,5 W con Qi",
          ],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/121032", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 16",
    slugs: ["iphone-16"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, blanco, rosa, verde azulado y ultramarino"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio con infusión de color"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,6 mm"],
          ["Alto", "147,6 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "170 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2556 × 1179 píxeles a 460 ppi"],
          ["Funciones", "Dynamic Island"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A18"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble: Fusion y ultra gran angular"],
          ["Principal", "Fusion de 48 MP, ƒ/1.6"],
          ["Ultra gran angular", "12 MP, ƒ/2.2, 120°"],
          ["Zoom", "Óptico 2x para acercar y 2x para alejar; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 22 horas"],
          ["Video en streaming", "Hasta 18 horas"],
          ["Reproducción de audio", "Hasta 80 horas"],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C, o de 30 W o más con MagSafe",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/121029", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 16 Plus",
    slugs: ["iphone-16-plus"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, blanco, rosa, verde azulado y ultramarino"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio con infusión de color"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "77,8 mm"],
          ["Alto", "160,9 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "199 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,7 pulgadas"],
          ["Resolución", "2796 × 1290 píxeles a 460 ppi"],
          ["Funciones", "Dynamic Island"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A18"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble: Fusion y ultra gran angular"],
          ["Principal", "Fusion de 48 MP, ƒ/1.6"],
          ["Ultra gran angular", "12 MP, ƒ/2.2, 120°"],
          ["Zoom", "Óptico 2x para acercar y 2x para alejar; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K Dolby Vision a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 27 horas"],
          ["Video en streaming", "Hasta 24 horas"],
          ["Reproducción de audio", "Hasta 100 horas"],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C, o de 30 W o más con MagSafe",
          ],
          ["Carga inalámbrica", "Hasta 25 W con MagSafe o Qi2"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 7 (802.11be)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s) y DisplayPort"],
          ["Botones", "Botón de Acción y Control de la Cámara"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/121030", APPLE_INTELLIGENCE],
  },
  // ───────────────────────── 2023 ─────────────────────────
  {
    modelo: "iPhone 15 Pro",
    slugs: ["iphone-15-pro"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Titanio negro, titanio blanco, titanio azul y titanio natural"],
          ["Estructura", "Titanio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "70,6 mm"],
          ["Alto", "146,6 mm"],
          ["Grosor", "8,25 mm"],
          ["Peso", "187 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2556 × 1179 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A17 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "6 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple: gran angular, ultra gran angular y teleobjetivo"],
          ["Principal", "Gran angular de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "12 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "12 MP, 3x (77 mm), ƒ/2.8"],
          ["Zoom", "Óptico 3x para acercar y 2x para alejar; digital hasta 15x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
          ["ProRes", "Hasta 4K a 60 cps con grabación externa"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 23 horas"],
          ["Video en streaming", "Hasta 20 horas"],
          ["Reproducción de audio", "Hasta 75 horas"],
          ["Carga rápida", "50% en unos 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe o Qi2; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6E (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111829", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 15 Pro Max",
    slugs: ["iphone-15-pro-max"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Titanio negro, titanio blanco, titanio azul y titanio natural"],
          ["Estructura", "Titanio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "76,7 mm"],
          ["Alto", "159,9 mm"],
          ["Grosor", "8,25 mm"],
          ["Peso", "221 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,7 pulgadas"],
          ["Resolución", "2796 × 1290 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A17 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "6 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "Compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple: gran angular, ultra gran angular y teleobjetivo"],
          ["Principal", "Gran angular de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "12 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "12 MP, 5x (120 mm), ƒ/2.8, diseño de tetraprisma"],
          ["Zoom", "Óptico 5x para acercar y 2x para alejar; digital hasta 25x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
          ["ProRes", "Hasta 4K a 60 cps con grabación externa"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 29 horas"],
          ["Video en streaming", "Hasta 25 horas"],
          ["Reproducción de audio", "Hasta 95 horas"],
          ["Carga rápida", "50% en unos 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe o Qi2; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6E (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto y botones",
        datos: [
          ["Puerto", "USB‑C con USB 3 (hasta 10 Gb/s) y DisplayPort"],
          ["Botones", "Botón de Acción"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111828", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 15",
    slugs: ["iphone-15"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, azul, verde, amarillo y rosa"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio con infusión de color"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,6 mm"],
          ["Alto", "147,6 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "171 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2556 × 1179 píxeles a 460 ppi"],
          ["Funciones", "Dynamic Island"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A16 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble: gran angular y ultra gran angular"],
          ["Principal", "Gran angular de 48 MP, ƒ/1.6"],
          ["Ultra gran angular", "12 MP, ƒ/2.4, 120°"],
          ["Zoom", "Óptico 2x para acercar y 2x para alejar; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 20 horas"],
          ["Video en streaming", "Hasta 16 horas"],
          ["Reproducción de audio", "Hasta 80 horas"],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C",
          ],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe o Qi2; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s) y DisplayPort"]],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111831", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 15 Plus",
    slugs: ["iphone-15-plus"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, azul, verde, amarillo y rosa"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio con infusión de color"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "77,8 mm"],
          ["Alto", "160,9 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "201 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,7 pulgadas"],
          ["Resolución", "2796 × 1290 píxeles a 460 ppi"],
          ["Funciones", "Dynamic Island"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A16 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble: gran angular y ultra gran angular"],
          ["Principal", "Gran angular de 48 MP, ƒ/1.6"],
          ["Ultra gran angular", "12 MP, ƒ/2.4, 120°"],
          ["Zoom", "Óptico 2x para acercar y 2x para alejar; digital hasta 10x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 26 horas"],
          ["Video en streaming", "Hasta 20 horas"],
          ["Reproducción de audio", "Hasta 100 horas"],
          [
            "Carga rápida",
            "50% en unos 30 minutos con adaptador de 20 W o más por cable USB‑C",
          ],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe o Qi2; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Chip de segunda generación"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "USB‑C con USB 2 (hasta 480 Mb/s) y DisplayPort"]],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111830", APPLE_INTELLIGENCE],
  },
  // ───────────────────────── 2022 ─────────────────────────
  {
    modelo: "iPhone 14 Pro",
    slugs: ["iphone-14-pro"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro espacial, plata, oro y morado oscuro"],
          ["Estructura", "Acero inoxidable"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "147,5 mm"],
          ["Grosor", "7,85 mm"],
          ["Peso", "206 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2556 × 1179 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A16 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple: gran angular, ultra gran angular y teleobjetivo"],
          ["Principal", "Gran angular de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "12 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "12 MP, 3x (77 mm), ƒ/2.8"],
          ["Zoom", "Óptico 3x para acercar y 2x para alejar; digital hasta 15x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 23 horas"],
          ["Video en streaming", "Hasta 20 horas"],
          ["Reproducción de audio", "Hasta 75 horas"],
          ["Carga rápida", "50% en unos 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Sí"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "Lightning"]],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    configuraciones: PRORES_SEGUN_CAPACIDAD,
    fuentes: ["https://support.apple.com/es-lamr/111849", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 14 Pro Max",
    slugs: ["iphone-14-pro-max"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro espacial, plata, oro y morado oscuro"],
          ["Estructura", "Acero inoxidable"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "77,6 mm"],
          ["Alto", "160,7 mm"],
          ["Grosor", "7,85 mm"],
          ["Peso", "240 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,7 pulgadas"],
          ["Resolución", "2796 × 1290 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Funciones", "Dynamic Island y pantalla siempre activa"],
          ["Brillo", "1000 nits (normal), 1600 nits (HDR), 2000 nits (exteriores)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A16 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple: gran angular, ultra gran angular y teleobjetivo"],
          ["Principal", "Gran angular de 48 MP, ƒ/1.78"],
          ["Ultra gran angular", "12 MP, ƒ/2.2, 120°"],
          ["Teleobjetivo", "12 MP, 3x (77 mm), ƒ/2.8"],
          ["Zoom", "Óptico 3x para acercar y 2x para alejar; digital hasta 15x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 29 horas"],
          ["Video en streaming", "Hasta 25 horas"],
          ["Reproducción de audio", "Hasta 95 horas"],
          ["Carga rápida", "50% en 35 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Sí"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "Lightning"]],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    configuraciones: PRORES_SEGUN_CAPACIDAD,
    fuentes: ["https://support.apple.com/es-lamr/111846", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 14",
    slugs: ["iphone-14"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          [
            "Colores",
            "Medianoche, morado, blanco estelar, (PRODUCT)RED, azul y amarillo",
          ],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "146,7 mm"],
          ["Grosor", "7,8 mm"],
          ["Peso", "172 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2532 × 1170 píxeles a 460 ppi"],
          ["Brillo", "800 nits (normal), 1200 nits (HDR)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A15 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble: gran angular y ultra gran angular"],
          ["Principal", "Gran angular de 12 MP, ƒ/1.5"],
          ["Ultra gran angular", "12 MP, ƒ/2.4, 120°"],
          ["Zoom", "Óptico 2x para alejar; digital hasta 5x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K Dolby Vision hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "Hasta 4K HDR a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K Dolby Vision hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 20 horas"],
          ["Video en streaming", "Hasta 16 horas"],
          ["Reproducción de audio", "Hasta 80 horas"],
          ["Carga rápida", "50% en unos 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Banda ultraancha", "Sí"],
          ["NFC", "Sí, con modo de lectura"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "Lightning"]],
      },
      {
        titulo: "Seguridad",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Detección de Choques", "Sí"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111850", APPLE_INTELLIGENCE],
  },
  // ───────────────────────── 2021 ─────────────────────────
  {
    modelo: "iPhone 13 Pro",
    slugs: ["iphone-13-pro"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Grafito, oro, plata, azul Sierra y verde alpino"],
          ["Estructura", "Acero inoxidable"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "146,7 mm"],
          ["Grosor", "7,65 mm"],
          ["Peso", "203 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED) con ProMotion"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2532 × 1170 píxeles a 460 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Brillo", "1000 nits (normal), 1200 nits (HDR)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A15 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple de 12 MP: gran angular, ultra gran angular y teleobjetivo"],
          ["Principal", "Gran angular de 12 MP, ƒ/1.5"],
          ["Ultra gran angular", "12 MP, ƒ/1.8, 120°"],
          ["Teleobjetivo", "12 MP, 3x, ƒ/2.8"],
          ["Zoom", "Óptico 3x para acercar y 2x para alejar; digital hasta 15x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "1080p a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 22 horas"],
          ["Video en streaming", "Hasta 20 horas"],
          ["Reproducción de audio", "Hasta 75 horas"],
          ["Carga rápida", "50% en unos 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.0"],
          ["Banda ultraancha", "Sí"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "Lightning"]],
      },
      {
        titulo: "Seguridad",
        datos: [["Desbloqueo", "Face ID"]],
      },
    ],
    configuraciones: PRORES_SEGUN_CAPACIDAD,
    fuentes: ["https://support.apple.com/es-lamr/111871", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 13 Pro Max",
    slugs: ["iphone-13-pro-max"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Grafito, oro, plata, azul Sierra y verde alpino"],
          ["Estructura", "Acero inoxidable"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio mate texturizado"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "78,1 mm"],
          ["Alto", "160,8 mm"],
          ["Grosor", "7,65 mm"],
          ["Peso", "238 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED) con ProMotion"],
          ["Tamaño", "6,7 pulgadas"],
          ["Resolución", "2778 × 1284 píxeles a 458 ppi"],
          ["Frecuencia", "ProMotion, adaptativa hasta 120 Hz"],
          ["Brillo", "1000 nits (normal), 1200 nits (HDR)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A15 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Triple de 12 MP: gran angular, ultra gran angular y teleobjetivo"],
          ["Principal", "Gran angular de 12 MP, ƒ/1.5"],
          ["Ultra gran angular", "12 MP, ƒ/1.8, 120°"],
          ["Teleobjetivo", "12 MP, 3x, ƒ/2.8"],
          ["Zoom", "Óptico 3x para acercar y 2x para alejar; digital hasta 15x"],
          ["Escáner LiDAR", "Sí"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "1080p a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 28 horas"],
          ["Video en streaming", "Hasta 25 horas"],
          ["Reproducción de audio", "Hasta 95 horas"],
          ["Carga rápida", "50% en unos 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.0"],
          ["Banda ultraancha", "Sí"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "Lightning"]],
      },
      {
        titulo: "Seguridad",
        datos: [["Desbloqueo", "Face ID"]],
      },
    ],
    configuraciones: PRORES_SEGUN_CAPACIDAD,
    fuentes: ["https://support.apple.com/es-lamr/111870", APPLE_INTELLIGENCE],
  },
  {
    modelo: "iPhone 13",
    slugs: ["iphone-13"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "(PRODUCT)RED, blanco estelar, medianoche, azul, rosa y verde"],
          ["Estructura", "Aluminio"],
          ["Frente", "Ceramic Shield"],
          ["Dorso", "Vidrio"],
          ["Resistencia al agua y al polvo", IP68_6M],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "71,5 mm"],
          ["Alto", "146,7 mm"],
          ["Grosor", "7,65 mm"],
          ["Peso", "173 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR (OLED)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "2532 × 1170 píxeles a 460 ppi"],
          ["Brillo", "800 nits (normal), 1200 nits (HDR)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A15 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "4 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble de 12 MP: gran angular y ultra gran angular"],
          ["Principal", "Gran angular de 12 MP, ƒ/1.6"],
          ["Ultra gran angular", "12 MP, ƒ/2.4, 120°"],
          ["Zoom", "Óptico 2x para alejar; digital hasta 5x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
          ["Modo Cine", "1080p a 30 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 19 horas"],
          ["Video en streaming", "Hasta 15 horas"],
          ["Reproducción de audio", "Hasta 75 horas"],
          ["Carga rápida", "50% en 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Hasta 15 W con MagSafe; 7,5 W con Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "5G (sub‑6 GHz) con MIMO 4x4"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.0"],
          ["Banda ultraancha", "Sí"],
        ],
      },
      {
        titulo: "Puerto",
        datos: [["Puerto", "Lightning"]],
      },
      {
        titulo: "Seguridad",
        datos: [["Desbloqueo", "Face ID"]],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111872", APPLE_INTELLIGENCE],
  },
  // ───────────────────────── 2019 ─────────────────────────
  {
    modelo: "iPhone 11",
    slugs: ["iphone-11"],
    secciones: [
      {
        titulo: "Diseño",
        datos: [
          ["Colores", "Negro, verde, amarillo, morado, (PRODUCT)RED y blanco"],
          [
            "Resistencia al agua y al polvo",
            "IP68 (hasta 30 minutos a 2 metros de profundidad, norma IEC 60529)",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Ancho", "75,7 mm"],
          ["Alto", "150,9 mm"],
          ["Grosor", "8,3 mm"],
          ["Peso", "194 g"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina HD (LCD IPS)"],
          ["Tamaño", "6,1 pulgadas"],
          ["Resolución", "1792 × 828 píxeles a 326 ppi"],
          ["Brillo", "625 nits (normal)"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "A13 Bionic"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "4 núcleos"],
          ["Neural Engine", "8 núcleos"],
          ["Apple Intelligence", "No compatible"],
        ],
      },
      {
        titulo: "Cámaras traseras",
        datos: [
          ["Sistema", "Doble de 12 MP: gran angular y ultra gran angular"],
          ["Principal", "Gran angular de 12 MP, ƒ/1.8"],
          ["Ultra gran angular", "12 MP, ƒ/2.4, 120°"],
          ["Zoom", "Óptico 2x para alejar; digital hasta 5x"],
        ],
      },
      {
        titulo: "Video",
        datos: [
          ["Grabación", "4K hasta 60 cps"],
          ["Cámara lenta", "1080p a 120 o 240 cps"],
        ],
      },
      {
        titulo: "Cámara frontal",
        datos: [
          ["Cámara", "TrueDepth de 12 MP"],
          ["Video", "4K hasta 60 cps"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Reproducción de video", "Hasta 17 horas"],
          ["Reproducción de audio", "Hasta 65 horas"],
          ["Carga rápida", "50% en 30 minutos con adaptador de 20 W o más"],
          ["Carga inalámbrica", "Con cargadores Qi"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red", "4G LTE (Gigabit-class LTE con MIMO 2x2)"],
          ["Wi‑Fi", "Wi‑Fi 6 (802.11ax)"],
          ["Bluetooth", "5.0"],
          ["Banda ultraancha", "Sí"],
        ],
      },
      {
        titulo: "Puerto y audio",
        datos: [
          ["Puerto", "Lightning"],
          ["Audio", "Parlante estéreo integrado"],
        ],
      },
      {
        titulo: "Seguridad",
        datos: [["Desbloqueo", "Face ID"]],
      },
    ],
    fuentes: ["https://support.apple.com/es-lamr/111865", APPLE_INTELLIGENCE],
  },
];
