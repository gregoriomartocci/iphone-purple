import type { FichaModelo } from "./tipos";

const A_PEDIDO =
  "Las configuraciones a pedido pueden variar; confirmá con el número de modelo.";

/** Fichas de MacBook Pro, Mac mini, Mac Studio e iMac. */
export const FICHAS_MAC_PRO: FichaModelo[] = [
  // ───────────────────────── MacBook Pro actuales ─────────────────────────
  {
    modelo: "MacBook Pro de 14 pulgadas (M6)",
    slugs: ["macbook-pro-14-m6"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M6"],
          ["CPU", "12 núcleos (2 súper núcleos, 4 de rendimiento y 6 de eficiencia)"],
          ["GPU", "12 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "Doble, de 16 núcleos"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 24 horas de video en streaming; hasta 16 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
          ["Adaptador incluido", "70 W USB-C"],
          ["Carga rápida", "Con fuente USB PD de 96 W o más"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 4 (USB-C), hasta 40 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta dos"],
          ["Inalámbrico", "Wi-Fi 7 y Bluetooth 6 (chip Apple N1)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,55 kg"],
        ],
      },
      {
        titulo: "Teclado",
        datos: [["Teclado", "Magic Keyboard retroiluminado con Touch ID"]],
      },
    ],
    configuraciones: [
      { nombre: "16 GB", datos: [["Ancho de banda de memoria", "153 GB/s"]] },
      { nombre: "24 GB", datos: [["Ancho de banda de memoria", "170 GB/s"]] },
      { nombre: "32 GB", datos: [["Ancho de banda de memoria", "170 GB/s"]] },
    ],
    fuentes: ["https://www.apple.com/macbook-pro/specs/"],
  },
  {
    modelo: "MacBook Pro de 14 pulgadas (M5 Pro)",
    slugs: ["macbook-pro-14-m5-pro", "macbook-pro-m5-pro-14"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Pro"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "307 GB/s"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 22 horas de video en streaming; hasta 14 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
          ["Carga rápida", "Con fuente USB PD de 96 W o más"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta tres"],
          ["Inalámbrico", "Wi-Fi 7 y Bluetooth 6 (chip Apple N1)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,60 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 15 núcleos",
        datos: [
          ["CPU", "15 núcleos (5 súper núcleos y 10 de rendimiento)"],
          ["GPU", "16 núcleos"],
          ["Adaptador incluido", "70 W USB-C"],
        ],
      },
      {
        nombre: "CPU de 18 núcleos",
        datos: [
          ["CPU", "18 núcleos (6 súper núcleos y 12 de rendimiento)"],
          ["GPU", "20 núcleos"],
          ["Adaptador incluido", "96 W USB-C"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://www.apple.com/macbook-pro/specs/"],
  },
  {
    modelo: "MacBook Pro de 14 pulgadas (M5 Max)",
    slugs: ["macbook-pro-14-m5-max"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Max"],
          ["CPU", "18 núcleos (6 súper núcleos y 12 de rendimiento)"],
          ["Neural Engine", "16 núcleos"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 20 horas de video en streaming; hasta 13 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
          ["Adaptador incluido", "96 W USB-C"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta cuatro"],
          ["Inalámbrico", "Wi-Fi 7 y Bluetooth 6 (chip Apple N1)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,62 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "36 GB",
        datos: [
          ["GPU", "32 núcleos"],
          ["Ancho de banda de memoria", "460 GB/s"],
        ],
      },
      {
        nombre: "48 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
      {
        nombre: "64 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
      {
        nombre: "128 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
    ],
    notas: [
      "Con 36 GB el M5 Max lleva GPU de 32 núcleos; con 48, 64 o 128 GB, de 40 núcleos.",
    ],
    fuentes: ["https://www.apple.com/macbook-pro/specs/"],
  },
  {
    modelo: "MacBook Pro de 16 pulgadas (M5 Pro)",
    slugs: ["macbook-pro-16-m5-pro"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 16,2 pulgadas"],
          ["Resolución", "3456 x 2234 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Pro"],
          ["CPU", "18 núcleos (6 súper núcleos y 12 de rendimiento)"],
          ["GPU", "20 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "307 GB/s"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 24 horas de video en streaming; hasta 17 horas de navegación web",
          ],
          ["Batería", "100 Wh de polímero de litio"],
          ["Adaptador incluido", "140 W USB-C"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta tres"],
          ["Inalámbrico", "Wi-Fi 7 y Bluetooth 6 (chip Apple N1)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "35,57 x 24,81 x 1,68 cm"],
          ["Peso", "2,14 kg"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/macbook-pro/specs/"],
  },
  {
    modelo: "MacBook Pro de 16 pulgadas (M5 Max)",
    slugs: ["macbook-pro-16-m5-max"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 16,2 pulgadas"],
          ["Resolución", "3456 x 2234 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Max"],
          ["CPU", "18 núcleos (6 súper núcleos y 12 de rendimiento)"],
          ["Neural Engine", "16 núcleos"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 22 horas de video en streaming; hasta 16 horas de navegación web",
          ],
          ["Batería", "100 Wh de polímero de litio"],
          ["Adaptador incluido", "140 W USB-C"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta cuatro"],
          ["Inalámbrico", "Wi-Fi 7 y Bluetooth 6 (chip Apple N1)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "35,57 x 24,81 x 1,68 cm"],
          ["Peso", "2,15 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "36 GB",
        datos: [
          ["GPU", "32 núcleos"],
          ["Ancho de banda de memoria", "460 GB/s"],
        ],
      },
      {
        nombre: "48 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
      {
        nombre: "64 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
      {
        nombre: "128 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
    ],
    notas: [
      "Con 36 GB el M5 Max lleva GPU de 32 núcleos; con 48, 64 o 128 GB, de 40 núcleos.",
    ],
    fuentes: ["https://www.apple.com/macbook-pro/specs/"],
  },

  // ─────────────────────── MacBook Pro anteriores ───────────────────────
  {
    modelo: "MacBook Pro de 14 pulgadas (M5, 2025)",
    slugs: ["macbook-pro-14-m5", "macbook-pro-de-14-pulgadas-m5", "macbook-pro-m5-14"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5"],
          ["CPU", "10 núcleos (4 súper núcleos y 6 de eficiencia)"],
          ["GPU", "10 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "153 GB/s"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 24 horas de video en streaming; hasta 16 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
          ["Adaptador incluido", "70 W USB-C (96 W como opción a pedido)"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 4 (USB-C), hasta 40 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta dos"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,55 kg"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/125405"],
  },
  {
    modelo: "MacBook Pro de 14 pulgadas (M4, 2024)",
    slugs: ["macbook-pro-m4-14"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4"],
          ["CPU", "10 núcleos (4 de rendimiento y 6 de eficiencia)"],
          ["GPU", "10 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "120 GB/s"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 24 horas de video en streaming; hasta 16 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
          ["Adaptador incluido", "70 W USB-C (96 W como opción a pedido)"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 4 (USB-C), hasta 40 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta dos"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,55 kg"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/121552"],
  },
  {
    modelo: "MacBook Pro de 14 pulgadas (M4 Pro, 2024)",
    slugs: ["macbook-pro-m4-pro-14"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4 Pro"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "273 GB/s"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 22 horas de video en streaming; hasta 14 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta dos"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,60 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 12 núcleos",
        datos: [
          ["CPU", "12 núcleos (8 de rendimiento y 4 de eficiencia)"],
          ["GPU", "16 núcleos"],
          ["Adaptador incluido", "70 W USB-C"],
        ],
      },
      {
        nombre: "CPU de 14 núcleos",
        datos: [
          ["CPU", "14 núcleos (10 de rendimiento y 4 de eficiencia)"],
          ["GPU", "20 núcleos"],
          ["Adaptador incluido", "96 W USB-C"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://support.apple.com/en-us/121553"],
  },
  {
    modelo: "MacBook Pro de 14 pulgadas (M4 Max, 2024)",
    slugs: ["macbook-pro-m4-max-14"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4 Max"],
          ["Neural Engine", "16 núcleos"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 18 horas de video en streaming; hasta 13 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
          ["Adaptador incluido", "96 W USB-C"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta cuatro"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,62 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "36 GB",
        datos: [
          ["CPU", "14 núcleos (10 de rendimiento y 4 de eficiencia)"],
          ["GPU", "32 núcleos"],
          ["Ancho de banda de memoria", "410 GB/s"],
        ],
      },
      {
        nombre: "48 GB",
        datos: [
          ["CPU", "16 núcleos (12 de rendimiento y 4 de eficiencia)"],
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "546 GB/s"],
        ],
      },
      {
        nombre: "64 GB",
        datos: [
          ["CPU", "16 núcleos (12 de rendimiento y 4 de eficiencia)"],
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "546 GB/s"],
        ],
      },
      {
        nombre: "128 GB",
        datos: [
          ["CPU", "16 núcleos (12 de rendimiento y 4 de eficiencia)"],
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "546 GB/s"],
        ],
      },
    ],
    notas: [
      "Con 36 GB el M4 Max lleva CPU de 14 núcleos y GPU de 32; con 48, 64 o 128 GB, CPU de 16 y GPU de 40.",
    ],
    fuentes: ["https://support.apple.com/en-us/121553"],
  },
  {
    modelo: "MacBook Pro de 16 pulgadas (M4 Max, 2024)",
    slugs: ["macbook-pro-m4-max-16"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 16,2 pulgadas"],
          ["Resolución", "3456 x 2234 a 254 píxeles por pulgada"],
          [
            "Brillo",
            "1000 nits sostenido, 1600 nits pico (HDR); hasta 1000 nits SDR al aire libre",
          ],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4 Max"],
          ["Neural Engine", "16 núcleos"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 21 horas de video en streaming; hasta 14 horas de navegación web",
          ],
          ["Batería", "100 Wh de polímero de litio"],
          ["Adaptador incluido", "140 W USB-C"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 5 (USB-C), hasta 120 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta cuatro"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "35,57 x 24,81 x 1,68 cm"],
          ["Peso", "2,15 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "36 GB",
        datos: [
          ["CPU", "14 núcleos (10 de rendimiento y 4 de eficiencia)"],
          ["GPU", "32 núcleos"],
          ["Ancho de banda de memoria", "410 GB/s"],
        ],
      },
      {
        nombre: "48 GB",
        datos: [
          ["CPU", "16 núcleos (12 de rendimiento y 4 de eficiencia)"],
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "546 GB/s"],
        ],
      },
      {
        nombre: "64 GB",
        datos: [
          ["CPU", "16 núcleos (12 de rendimiento y 4 de eficiencia)"],
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "546 GB/s"],
        ],
      },
      {
        nombre: "128 GB",
        datos: [
          ["CPU", "16 núcleos (12 de rendimiento y 4 de eficiencia)"],
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "546 GB/s"],
        ],
      },
    ],
    notas: [
      "Con 36 GB el M4 Max lleva CPU de 14 núcleos y GPU de 32; con 48, 64 o 128 GB, CPU de 16 y GPU de 40.",
    ],
    fuentes: ["https://support.apple.com/en-us/121554"],
  },
  {
    modelo: "MacBook Pro de 14 pulgadas (M3 Pro, noviembre de 2023)",
    slugs: ["macbook-pro-m3-pro-14"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina XDR de 14,2 pulgadas"],
          ["Resolución", "3024 x 1964 a 254 píxeles por pulgada"],
          ["Brillo", "1000 nits sostenido, 1600 nits pico (HDR); 600 nits SDR"],
          ["Frecuencia", "ProMotion, hasta 120 Hz"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M3 Pro"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "150 GB/s"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 18 horas de reproducción de películas en la app Apple TV; hasta 12 horas de navegación web",
          ],
          ["Batería", "72,4 Wh de polímero de litio"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Thunderbolt", "Tres Thunderbolt 4 (USB-C), hasta 40 Gb/s"],
          ["Otros puertos", "HDMI, ranura SDXC, MagSafe 3 y jack de 3,5 mm"],
          ["Pantallas externas", "Hasta dos"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "FaceTime HD 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "31,26 x 22,12 x 1,55 cm"],
          ["Peso", "1,61 kg"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 11 núcleos",
        datos: [
          ["CPU", "11 núcleos (5 de rendimiento y 6 de eficiencia)"],
          ["GPU", "14 núcleos"],
          ["Adaptador incluido", "70 W USB-C"],
        ],
      },
      {
        nombre: "CPU de 12 núcleos",
        datos: [
          ["CPU", "12 núcleos (6 de rendimiento y 6 de eficiencia)"],
          ["GPU", "18 núcleos"],
          ["Adaptador incluido", "96 W USB-C"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://support.apple.com/en-us/117736"],
  },

  // ─────────────────────────────── Mac mini ───────────────────────────────
  {
    modelo: "Mac mini (M6)",
    slugs: ["mac-mini-m6"],
    secciones: [
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M6"],
          ["CPU", "12 núcleos (2 súper núcleos, 4 de rendimiento y 6 de eficiencia)"],
          ["GPU", "12 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "Doble, de 16 núcleos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Adelante", "Dos USB-C (USB 3, hasta 10 Gb/s) y jack de 3,5 mm"],
          ["Atrás", "Tres Thunderbolt 4 (USB-C), HDMI y Ethernet de 2,5 Gb"],
          ["Pantallas externas", "Hasta tres"],
          ["Inalámbrico", "Wi-Fi 7, Bluetooth 6 y Thread (chip Apple N1)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "12,7 x 12,7 x 5,0 cm"],
          ["Peso", "0,67 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Mac mini y cable de alimentación (1,8 m)"]],
      },
    ],
    configuraciones: [
      { nombre: "16 GB", datos: [["Ancho de banda de memoria", "153 GB/s"]] },
      { nombre: "24 GB", datos: [["Ancho de banda de memoria", "170 GB/s"]] },
      { nombre: "32 GB", datos: [["Ancho de banda de memoria", "170 GB/s"]] },
    ],
    fuentes: ["https://www.apple.com/mac-mini/specs/"],
  },
  {
    modelo: "Mac mini (M5 Pro)",
    slugs: ["mac-mini-m5-pro"],
    secciones: [
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Pro"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "307 GB/s"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Adelante", "Dos USB-C (USB 3, hasta 10 Gb/s) y jack de 3,5 mm"],
          ["Atrás", "Tres Thunderbolt 5 (USB-C), HDMI y Ethernet de 2,5 Gb"],
          ["Pantallas externas", "Hasta tres"],
          ["Inalámbrico", "Wi-Fi 7, Bluetooth 6 y Thread (chip Apple N1)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "12,7 x 12,7 x 5,0 cm"],
          ["Peso", "0,73 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Mac mini y cable de alimentación (1,8 m)"]],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 15 núcleos",
        datos: [
          ["CPU", "15 núcleos (5 súper núcleos y 10 de rendimiento)"],
          ["GPU", "16 núcleos"],
        ],
      },
      {
        nombre: "CPU de 18 núcleos",
        datos: [
          ["CPU", "18 núcleos (6 súper núcleos y 12 de rendimiento)"],
          ["GPU", "20 núcleos"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://www.apple.com/mac-mini/specs/"],
  },
  {
    modelo: "Mac mini (M4, 2024)",
    slugs: ["mac-mini-m4"],
    secciones: [
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4"],
          ["CPU", "10 núcleos (4 de rendimiento y 6 de eficiencia)"],
          ["GPU", "10 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "120 GB/s"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Adelante", "Dos USB-C (USB 3, hasta 10 Gb/s) y jack de 3,5 mm"],
          ["Atrás", "Tres Thunderbolt 4 (USB-C), HDMI y Gigabit Ethernet"],
          ["Pantallas externas", "Hasta tres"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "12,7 x 12,7 x 5,0 cm"],
          ["Peso", "0,67 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Mac mini y cable de alimentación (1,8 m)"]],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/121555"],
  },
  {
    modelo: "Mac mini (M4 Pro, 2024)",
    slugs: ["mac-mini-m4-pro"],
    secciones: [
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4 Pro"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "273 GB/s"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Adelante", "Dos USB-C (USB 3, hasta 10 Gb/s) y jack de 3,5 mm"],
          ["Atrás", "Tres Thunderbolt 5 (USB-C), HDMI y Gigabit Ethernet"],
          ["Pantallas externas", "Hasta tres"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "12,7 x 12,7 x 5,0 cm"],
          ["Peso", "0,73 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Mac mini y cable de alimentación (1,8 m)"]],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 12 núcleos",
        datos: [
          ["CPU", "12 núcleos (8 de rendimiento y 4 de eficiencia)"],
          ["GPU", "16 núcleos"],
        ],
      },
      {
        nombre: "CPU de 14 núcleos",
        datos: [
          ["CPU", "14 núcleos (10 de rendimiento y 4 de eficiencia)"],
          ["GPU", "20 núcleos"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://support.apple.com/en-us/121555"],
  },

  // ────────────────────────────── Mac Studio ──────────────────────────────
  {
    modelo: "Mac Studio (M5 Max)",
    slugs: ["mac-studio-m5-max"],
    secciones: [
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Max"],
          ["CPU", "18 núcleos (6 súper núcleos y 12 de rendimiento)"],
          ["Neural Engine", "16 núcleos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Adelante", "Dos USB-C (hasta 10 Gb/s) y ranura SDXC (UHS-II)"],
          [
            "Atrás",
            "Cuatro Thunderbolt 5, dos USB-A, HDMI 2.1, Ethernet de 10 Gb y jack de 3,5 mm",
          ],
          ["Pantallas externas", "Hasta cinco"],
          ["Inalámbrico", "Wi-Fi 7, Bluetooth 6 y Thread (chip Apple N1)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "19,7 x 19,7 x 9,5 cm"],
          ["Peso", "2,7 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Mac Studio y cable de alimentación"]],
      },
    ],
    configuraciones: [
      {
        nombre: "36 GB",
        datos: [
          ["GPU", "32 núcleos"],
          ["Ancho de banda de memoria", "460 GB/s"],
        ],
      },
      {
        nombre: "48 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
      {
        nombre: "64 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
      {
        nombre: "128 GB",
        datos: [
          ["GPU", "40 núcleos"],
          ["Ancho de banda de memoria", "614 GB/s"],
        ],
      },
    ],
    notas: [
      "Con 36 GB el M5 Max lleva GPU de 32 núcleos; con 48, 64 o 128 GB, de 40 núcleos.",
    ],
    fuentes: ["https://www.apple.com/mac-studio/specs/"],
  },
  {
    modelo: "Mac Studio (M5 Ultra)",
    slugs: ["mac-studio-m5-ultra"],
    secciones: [
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5 Ultra"],
          ["Neural Engine", "32 núcleos"],
          ["Ancho de banda de memoria", "1,2 TB/s"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Adelante", "Dos Thunderbolt 5 (hasta 120 Gb/s) y ranura SDXC (UHS-II)"],
          [
            "Atrás",
            "Cuatro Thunderbolt 5, dos USB-A, HDMI 2.1, Ethernet de 10 Gb y jack de 3,5 mm",
          ],
          ["Pantallas externas", "Hasta ocho"],
          ["Inalámbrico", "Wi-Fi 7, Bluetooth 6 y Thread (chip Apple N1)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "19,7 x 19,7 x 9,5 cm"],
          ["Peso", "3,6 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Mac Studio y cable de alimentación"]],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 30 núcleos",
        datos: [
          ["CPU", "30 núcleos (10 súper núcleos y 20 de rendimiento)"],
          ["GPU", "64 núcleos"],
        ],
      },
      {
        nombre: "CPU de 36 núcleos",
        datos: [
          ["CPU", "36 núcleos"],
          ["GPU", "80 núcleos"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://www.apple.com/mac-studio/specs/"],
  },

  // ───────────────────────────────── iMac ─────────────────────────────────
  {
    modelo: "iMac de 24 pulgadas (M6)",
    slugs: ["imac-24-m6"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina 4.5K de 24 pulgadas (23,5 pulgadas de diagonal real)"],
          ["Resolución", "4480 x 2520 a 218 píxeles por pulgada"],
          ["Brillo", "500 nits"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M6"],
          ["Neural Engine", "Doble, de 16 núcleos"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Conexiones",
        datos: [["Inalámbrico", "Wi-Fi 7, Bluetooth 6 y Thread (chip Apple N1)"]],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "iMac, Magic Mouse, adaptador de corriente de 143 W, cable de alimentación (2 m) y cable de carga USB-C",
          ],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "CPU de 10 núcleos",
        datos: [
          ["CPU", "10 núcleos (2 súper núcleos, 3 de rendimiento y 5 de eficiencia)"],
          ["GPU", "10 núcleos"],
          ["Puertos", "Dos Thunderbolt 4 / USB 4 y jack de 3,5 mm"],
          ["Ethernet", "Opcional a pedido (2,5 Gb)"],
          ["Pantallas externas", "Una"],
          ["Teclado incluido", "Magic Keyboard"],
          ["Peso", "4,42 kg"],
        ],
      },
      {
        nombre: "CPU de 12 núcleos",
        datos: [
          ["CPU", "12 núcleos (2 súper núcleos, 4 de rendimiento y 6 de eficiencia)"],
          ["GPU", "12 núcleos"],
          ["Puertos", "Cuatro Thunderbolt 4 y jack de 3,5 mm"],
          ["Ethernet", "2,5 Gb"],
          ["Pantallas externas", "Hasta dos"],
          ["Teclado incluido", "Magic Keyboard con Touch ID"],
          ["Peso", "4,44 kg"],
        ],
      },
    ],
    notas: [A_PEDIDO],
    fuentes: ["https://www.apple.com/imac/specs/"],
  },
  {
    modelo: "iMac de 24 pulgadas (M3, 2023, dos puertos)",
    slugs: ["imac-m3-24"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina 4.5K de 24 pulgadas (23,5 pulgadas de diagonal real)"],
          ["Resolución", "4480 x 2520 a 218 píxeles por pulgada"],
          ["Brillo", "500 nits"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M3"],
          ["CPU", "8 núcleos (4 de rendimiento y 4 de eficiencia)"],
          ["GPU", "8 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "100 GB/s"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puertos", "Dos Thunderbolt / USB 4 y jack de 3,5 mm"],
          ["Ethernet", "Opcional a pedido (Gigabit)"],
          ["Pantallas externas", "Una, hasta 6K a 60 Hz"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "FaceTime HD 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "54,7 cm de ancho x 46,1 cm de alto"],
          ["Peso", "4,43 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "iMac, Magic Keyboard, Magic Mouse, adaptador de corriente de 143 W, cable de alimentación (2 m) y cable USB-C a Lightning",
          ],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/117733"],
  },
  {
    modelo: "iMac de 24 pulgadas (M4, 2024, cuatro puertos)",
    slugs: ["imac-m4-24"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina 4.5K de 24 pulgadas (23,5 pulgadas de diagonal real)"],
          ["Resolución", "4480 x 2520 a 218 píxeles por pulgada"],
          ["Brillo", "500 nits"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4"],
          ["CPU", "10 núcleos (4 de rendimiento y 6 de eficiencia)"],
          ["GPU", "10 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "120 GB/s"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puertos", "Cuatro Thunderbolt 4 y jack de 3,5 mm"],
          ["Ethernet", "Gigabit"],
          ["Pantallas externas", "Hasta dos de 6K a 60 Hz, o una de 8K a 60 Hz"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 5.3"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP Center Stage, video 1080p"],
          [
            "Audio",
            "Seis parlantes con woofers de cancelación de fuerza; tres micrófonos",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "54,7 cm de ancho x 46,1 cm de alto"],
          ["Peso", "4,44 kg"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "iMac, Magic Keyboard con Touch ID, Magic Mouse, adaptador de corriente de 143 W, cable de alimentación (2 m) y cable de carga USB-C",
          ],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/121557"],
  },

  // ──────────────────────────── MacBook Neo ────────────────────────────
  {
    modelo: "MacBook Neo (A18 Pro)",
    slugs: ["macbook-neo-a18-pro", "macbook-neo-13-a18-pro"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina de 13 pulgadas"],
          ["Resolución", "2408 x 1506 a 219 píxeles por pulgada"],
          ["Brillo", "500 nits"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple A18 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Memoria", "8 GB unificada"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          [
            "Autonomía",
            "Hasta 16 horas de video en streaming; hasta 11 horas de navegación web",
          ],
          ["Batería", "36,5 Wh de iones de litio"],
          ["Adaptador incluido", "20 W USB-C"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          [
            "Puertos",
            "Un USB-C (USB 3, hasta 10 Gb/s), un USB-C (USB 2) y jack de 3,5 mm",
          ],
          ["Pantallas externas", "Una, hasta 4K a 60 Hz"],
          ["Inalámbrico", "Wi-Fi 6E y Bluetooth 6"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "FaceTime HD 1080p"],
          ["Audio", "Dos parlantes; dos micrófonos"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "29,75 x 20,64 x 1,27 cm"],
          ["Peso", "1,23 kg"],
        ],
      },
    ],
    configuraciones: [
      { nombre: "256 GB", datos: [["Teclado", "Magic Keyboard sin Touch ID"]] },
      { nombre: "512 GB", datos: [["Teclado", "Magic Keyboard con Touch ID"]] },
    ],
    fuentes: ["https://www.apple.com/macbook-neo/specs/"],
  },
];
