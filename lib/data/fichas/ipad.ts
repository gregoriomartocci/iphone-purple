import type { FichaModelo } from "./tipos";

/*
 * El catálogo no dice si la unidad es Wi-Fi o Wi-Fi + Cellular, así que lo
 * celular se escribe siempre aclarando que es solo de los modelos Wi-Fi +
 * Cellular, y el peso de las dos versiones va junto.
 */

/** Fichas de iPad. */
export const FICHAS_IPAD: FichaModelo[] = [
  {
    modelo: "iPad de 11 pulgadas (A16)",
    slugs: ["ipad-a16", "ipad-a16-11", "ipad-11-generacion"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "11 pulgadas (10,86 pulgadas medida en diagonal como rectángulo)"],
          ["Resolución", "2360 × 1640 píxeles a 264 ppi"],
          ["Brillo", "500 nits"],
          ["Tecnologías", "True Tone y recubrimiento oleofóbico antihuellas"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "A16"],
          ["CPU", "5 núcleos"],
          ["GPU", "4 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Capacidades", "128 GB, 256 GB o 512 GB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          ["Trasera", "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x"],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "12 MP horizontal con Encuadre centrado, ƒ/2.4"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Estéreo en horizontal"],
          ["Micrófonos", "Dos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puerto", "USB-C: carga, DisplayPort y USB 2 (hasta 480 Mb/s)"],
          ["Pantalla externa", "Una, de hasta 4K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 6 (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Celular", "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz), solo eSIM"],
          ["Smart Connector", "Sí, en el costado"],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Touch ID en el botón superior"],
          [
            "Apple Pencil",
            "Apple Pencil (USB-C) y Apple Pencil (1.ª generación) con el adaptador USB-C",
          ],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "28,93 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "248,6 × 179,5 × 7 mm (alto × ancho × espesor)"],
          ["Peso", "477 g (Wi-Fi) · 481 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Plata, azul, rosa y amarillo"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/ipad-11/specs/"],
  },
  {
    modelo: "iPad Air de 11 pulgadas (M4)",
    slugs: ["ipad-air-11-m4"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "11 pulgadas (10,86 pulgadas medida en diagonal como rectángulo)"],
          ["Resolución", "2360 × 1640 píxeles a 264 ppi"],
          ["Brillo", "500 nits"],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4"],
          ["CPU", "8 núcleos (3 de rendimiento y 5 de eficiencia)"],
          ["GPU", "9 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Memoria unificada", "12 GB"],
          ["Capacidades", "128 GB, 256 GB, 512 GB o 1 TB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          ["Trasera", "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x"],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "12 MP horizontal con Encuadre centrado, ƒ/2.0"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Estéreo en horizontal"],
          ["Micrófonos", "Dos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puerto", "USB-C: carga, DisplayPort y USB 3 (hasta 10 Gb/s)"],
          ["Pantalla externa", "Una, de hasta 6K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 7 (802.11be), con chip Apple N1"],
          ["Bluetooth", "6"],
          [
            "Celular",
            "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz) con módem Apple C1X, solo eSIM",
          ],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Touch ID en el botón superior"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "28,93 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "247,6 × 178,5 × 6,1 mm (alto × ancho × espesor)"],
          ["Peso", "464 g (Wi-Fi) · 465 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Azul, púrpura, blanco estelar y gris espacial"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/ipad-air/specs/"],
  },
  {
    modelo: "iPad Air de 13 pulgadas (M4)",
    slugs: ["ipad-air-13-m4"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "13 pulgadas (12,9 pulgadas medida en diagonal como rectángulo)"],
          ["Resolución", "2732 × 2048 píxeles a 264 ppi"],
          ["Brillo", "600 nits"],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M4"],
          ["CPU", "8 núcleos (3 de rendimiento y 5 de eficiencia)"],
          ["GPU", "9 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Memoria unificada", "12 GB"],
          ["Capacidades", "128 GB, 256 GB, 512 GB o 1 TB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          ["Trasera", "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x"],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "12 MP horizontal con Encuadre centrado, ƒ/2.0"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Estéreo en horizontal"],
          ["Micrófonos", "Dos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puerto", "USB-C: carga, DisplayPort y USB 3 (hasta 10 Gb/s)"],
          ["Pantalla externa", "Una, de hasta 6K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 7 (802.11be), con chip Apple N1"],
          ["Bluetooth", "6"],
          [
            "Celular",
            "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz) con módem Apple C1X, solo eSIM",
          ],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Touch ID en el botón superior"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "36,59 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "280,6 × 214,9 × 6,1 mm (alto × ancho × espesor)"],
          ["Peso", "616 g (Wi-Fi) · 617 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Azul, púrpura, blanco estelar y gris espacial"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/ipad-air/specs/"],
  },
  {
    modelo: "iPad mini (A20 Pro)",
    slugs: ["ipad-mini-a20-pro"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Super Retina XDR, OLED"],
          ["Tamaño", "8,5 pulgadas"],
          ["Resolución", "2316 × 1512 píxeles a 326 ppi"],
          [
            "Brillo",
            "600 nits (SDR); 1200 nits de pico en contenido HDR; mínimo de 1 nit",
          ],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "A20 Pro"],
          ["GPU", "7 núcleos, con trazado de rayos por hardware"],
          ["Capacidades", "128 GB, 256 GB o 512 GB"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          [
            "Agua y polvo",
            "IP67 (hasta 1 metro de profundidad durante 30 minutos, norma IEC 60529)",
          ],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          ["Trasera", "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x"],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "12 MP horizontal con Encuadre centrado, ƒ/2.0"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Estéreo, con Acoustic Display"],
          ["Micrófonos", "Dos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puerto", "USB-C: carga, DisplayPort y USB 3 (hasta 10 Gb/s)"],
          ["Pantalla externa", "Una, de hasta 4K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 7 (802.11be), con chip Apple N1"],
          ["Bluetooth", "6"],
          [
            "Celular",
            "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz) con módem Apple C2, solo eSIM",
          ],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Touch ID en el botón superior"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "18,9 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
          [
            "Carga rápida",
            "Hasta 50 % en unos 30 minutos con un cargador USB-C de 35 W o más (se vende aparte)",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "195,3 × 132,6 × 5,4 mm (alto × ancho × espesor)"],
          ["Peso", "255 g (Wi-Fi) · 263 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Medianoche y blanco estelar"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "128 GB",
        datos: [
          ["CPU", "5 núcleos (2 súper núcleos y 3 de eficiencia)"],
          ["Neural Engine", "16 núcleos"],
        ],
      },
      {
        nombre: "256 GB",
        datos: [
          ["CPU", "5 núcleos (2 súper núcleos y 3 de eficiencia)"],
          ["Neural Engine", "16 núcleos"],
          ["Vidrio nano-texture", "Disponible como opción"],
        ],
      },
    ],
    notas: [
      "La versión de 512 GB lleva CPU de 6 núcleos y Neural Engine doble de 16 núcleos.",
      "El vidrio nano-texture es una opción a pedido: confirmá con el número de modelo si la unidad lo tiene.",
    ],
    fuentes: ["https://www.apple.com/ipad-mini/specs/"],
  },
  {
    modelo: "iPad mini (A17 Pro)",
    slugs: ["ipad-mini-a17-pro", "ipad-mini-a17-pro-83"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "8,3 pulgadas"],
          ["Resolución", "2266 × 1488 píxeles a 326 ppi"],
          ["Brillo", "500 nits"],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "A17 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Capacidades", "128 GB, 256 GB o 512 GB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          ["Trasera", "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x"],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "12 MP con Encuadre centrado, ƒ/2.4"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Estéreo en horizontal"],
          ["Micrófonos", "Dos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puerto", "USB-C: carga, DisplayPort y USB 3 (hasta 10 Gb/s)"],
          ["Pantalla externa", "Una, de hasta 4K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 6E (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Celular", "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz), solo eSIM"],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Touch ID en el botón superior"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "19,3 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "195,4 × 134,8 × 6,3 mm (alto × ancho × espesor)"],
          ["Peso", "293 g (Wi-Fi) · 297 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Azul, púrpura, blanco estelar y gris espacial"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/121456"],
  },
  {
    modelo: "iPad Air de 13 pulgadas (M3)",
    slugs: ["ipad-air-13-m3"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "13 pulgadas (12,9 pulgadas medida en diagonal como rectángulo)"],
          ["Resolución", "2732 × 2048 píxeles a 264 ppi"],
          ["Brillo", "600 nits"],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M3"],
          ["CPU", "8 núcleos (4 de rendimiento y 4 de eficiencia)"],
          ["GPU", "9 núcleos, con trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Memoria RAM", "8 GB"],
          ["Capacidades", "128 GB, 256 GB, 512 GB o 1 TB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          ["Trasera", "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x"],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "12 MP horizontal con Encuadre centrado, ƒ/2.0"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Estéreo en horizontal"],
          ["Micrófonos", "Dos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["Puerto", "USB-C: carga, DisplayPort y USB 3 (hasta 10 Gb/s)"],
          ["Pantalla externa", "Una, de hasta 6K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 6E (802.11ax)"],
          ["Bluetooth", "5.3"],
          ["Celular", "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz), solo eSIM"],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Touch ID en el botón superior"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "36,59 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "280,6 × 214,9 × 6,1 mm (alto × ancho × espesor)"],
          ["Peso", "616 g (Wi-Fi) · 617 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Azul, púrpura, blanco estelar y gris espacial"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/122242"],
  },
  {
    modelo: "iPad Pro de 11 pulgadas (M5)",
    slugs: ["ipad-pro-11-m5"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Ultra Retina XDR, OLED en tándem"],
          ["Tamaño", "11 pulgadas"],
          ["Resolución", "2420 × 1668 píxeles a 264 ppi"],
          ["Frecuencia", "ProMotion, adaptable de 10 Hz a 120 Hz"],
          [
            "Brillo",
            "1000 nits (SDR y XDR en pantalla completa); 1600 nits de pico en contenido HDR; mínimo de 1 nit",
          ],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5"],
          ["GPU", "10 núcleos, con Neural Accelerators y trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "153 GB/s"],
          ["Capacidades", "256 GB, 512 GB, 1 TB o 2 TB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          [
            "Trasera",
            "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x, flash True Tone adaptable",
          ],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "TrueDepth de 12 MP horizontal con Encuadre centrado, ƒ/2.0"],
          ["Sensores", "Escáner LiDAR"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Cuatro"],
          ["Micrófonos", "Cuatro, calidad de estudio"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          [
            "Puerto",
            "Thunderbolt / USB 4: carga, DisplayPort, Thunderbolt 3 y USB 4 (hasta 40 Gb/s)",
          ],
          ["Pantalla externa", "Una, de hasta 6K a 60 Hz o 5K a 120 Hz"],
          ["Wi-Fi", "Wi-Fi 7 (802.11be), con chip Apple N1"],
          ["Bluetooth", "6"],
          [
            "Celular",
            "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz) con módem Apple C1X, solo eSIM",
          ],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "31,29 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
          [
            "Carga rápida",
            "Hasta 50 % en unos 30 minutos con un cargador USB-C de 60 W o más (se vende aparte)",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "249,7 × 177,5 × 5,3 mm (alto × ancho × espesor)"],
          ["Peso", "444 g (Wi-Fi) · 446 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Plata y negro espacial"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "256 GB",
        datos: [
          ["CPU", "9 núcleos (3 súper núcleos y 6 de eficiencia)"],
          ["Memoria unificada", "12 GB"],
          ["Video ProRes", "Hasta 1080p a 30 cps"],
        ],
      },
      {
        nombre: "512 GB",
        datos: [
          ["CPU", "9 núcleos (3 súper núcleos y 6 de eficiencia)"],
          ["Memoria unificada", "12 GB"],
          ["Video ProRes", "Hasta 4K a 30 cps"],
        ],
      },
    ],
    notas: [
      "Las versiones de 1 TB y 2 TB llevan CPU de 10 núcleos, 16 GB de memoria unificada y opción de vidrio nano-texture.",
    ],
    fuentes: ["https://www.apple.com/ipad-pro/specs/"],
  },
  {
    modelo: "iPad Pro de 13 pulgadas (M5)",
    slugs: ["ipad-pro-13-m5"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Ultra Retina XDR, OLED en tándem"],
          ["Tamaño", "13 pulgadas"],
          ["Resolución", "2752 × 2064 píxeles a 264 ppi"],
          ["Frecuencia", "ProMotion, adaptable de 10 Hz a 120 Hz"],
          [
            "Brillo",
            "1000 nits (SDR y XDR en pantalla completa); 1600 nits de pico en contenido HDR; mínimo de 1 nit",
          ],
          [
            "Tecnologías",
            "Amplia gama de colores (P3), True Tone, totalmente laminada y con capa antirreflejo",
          ],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5"],
          ["GPU", "10 núcleos, con Neural Accelerators y trazado de rayos por hardware"],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "153 GB/s"],
          ["Capacidades", "256 GB, 512 GB, 1 TB o 2 TB"],
        ],
      },
      {
        titulo: "Cámaras",
        datos: [
          [
            "Trasera",
            "Gran angular de 12 MP, ƒ/1.8, zoom digital de hasta 5x, flash True Tone adaptable",
          ],
          ["Video", "4K a 24, 25, 30 o 60 cps"],
          ["Frontal", "TrueDepth de 12 MP horizontal con Encuadre centrado, ƒ/2.0"],
          ["Sensores", "Escáner LiDAR"],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Parlantes", "Cuatro"],
          ["Micrófonos", "Cuatro, calidad de estudio"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          [
            "Puerto",
            "Thunderbolt / USB 4: carga, DisplayPort, Thunderbolt 3 y USB 4 (hasta 40 Gb/s)",
          ],
          ["Pantalla externa", "Una, de hasta 6K a 60 Hz o 5K a 120 Hz"],
          ["Wi-Fi", "Wi-Fi 7 (802.11be), con chip Apple N1"],
          ["Bluetooth", "6"],
          [
            "Celular",
            "Solo modelos Wi-Fi + Cellular: 5G (sub-6 GHz) con módem Apple C1X, solo eSIM",
          ],
        ],
      },
      {
        titulo: "Seguridad y accesorios",
        datos: [
          ["Desbloqueo", "Face ID"],
          ["Apple Pencil", "Apple Pencil Pro y Apple Pencil (USB-C)"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Batería", "38,99 Wh, de polímero de litio"],
          ["Autonomía", "Hasta 10 horas navegando por Wi-Fi o mirando video"],
          ["Con datos móviles", "Hasta 9 horas navegando (modelos Wi-Fi + Cellular)"],
          [
            "Carga rápida",
            "Hasta 50 % en unos 30 minutos con un cargador USB-C de 60 W o más (se vende aparte)",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Medidas", "281,6 × 215,5 × 5,1 mm (alto × ancho × espesor)"],
          ["Peso", "579 g (Wi-Fi) · 582 g (Wi-Fi + Cellular)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "iPadOS"],
          ["Colores", "Plata y negro espacial"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "256 GB",
        datos: [
          ["CPU", "9 núcleos (3 súper núcleos y 6 de eficiencia)"],
          ["Memoria unificada", "12 GB"],
          ["Video ProRes", "Hasta 1080p a 30 cps"],
        ],
      },
      {
        nombre: "512 GB",
        datos: [
          ["CPU", "9 núcleos (3 súper núcleos y 6 de eficiencia)"],
          ["Memoria unificada", "12 GB"],
          ["Video ProRes", "Hasta 4K a 30 cps"],
        ],
      },
      {
        nombre: "1 TB",
        datos: [
          ["CPU", "10 núcleos (4 súper núcleos y 6 de eficiencia)"],
          ["Memoria unificada", "16 GB"],
          ["Video ProRes", "Hasta 4K a 30 cps"],
          ["Vidrio nano-texture", "Disponible como opción"],
        ],
      },
      {
        nombre: "2 TB",
        datos: [
          ["CPU", "10 núcleos (4 súper núcleos y 6 de eficiencia)"],
          ["Memoria unificada", "16 GB"],
          ["Video ProRes", "Hasta 4K a 30 cps"],
          ["Vidrio nano-texture", "Disponible como opción"],
        ],
      },
    ],
    notas: [
      "El vidrio nano-texture es una opción a pedido: confirmá con el número de modelo si la unidad lo tiene.",
    ],
    fuentes: ["https://www.apple.com/ipad-pro/specs/"],
  },
];
