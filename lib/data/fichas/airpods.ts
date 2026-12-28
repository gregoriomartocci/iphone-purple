import type { FichaModelo } from "./tipos";

/**
 * Fichas de AirPods.
 *
 * Fuente: las fichas técnicas de support.apple.com (una por modelo) y las
 * páginas de especificaciones de apple.com. Las funciones que dependen del
 * idioma o del país (Traducción en vivo, funciones de salud auditiva, Siri)
 * quedan afuera a propósito: no se puede afirmar que anden en la Argentina.
 */
export const FICHAS_AIRPODS: FichaModelo[] = [
  {
    modelo: "AirPods 5",
    slugs: [
      "airpods-5",
      "airpods-5-generacion",
      "airpods-5-con-cancelacion-activa-de-ruido",
    ],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver Apple de alta excursión"],
          ["Cancelación Activa de Ruido", "Sí"],
          ["Modos", "Audio Adaptativo, Transparencia y Detección de Conversación"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H2"],
          ["Micrófonos", "Dos micrófonos con tecnología beamforming y uno interno"],
          ["Sensores", "Sensor óptico de oído, acelerómetro de movimiento y de voz"],
          ["Controles", "Sensor de presión"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [["Polvo, sudor y agua", "IP57"]],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Cada auricular", "30,2 × 18,3 × 18,1 mm · 4,3 g"],
          ["Estuche", "46,2 × 50,1 × 21,2 mm"],
        ],
      },
      {
        titulo: "Batería",
        datos: [["Carga rápida", "5 minutos en el estuche dan alrededor de 1 hora"]],
      },
      {
        titulo: "Conexión",
        datos: [
          ["Bluetooth", "5.3"],
          ["Año de lanzamiento", "2026"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "Con estuche de carga USB-C",
        datos: [
          ["Carga del estuche", "Por USB-C"],
          ["Peso del estuche", "32,3 g"],
          ["Volumen deslizando el dedo", "No"],
          ["Batería con cancelación de ruido", "Hasta 4 horas (20 horas con el estuche)"],
          ["Batería sin control de ruido", "Hasta 6 horas"],
        ],
      },
      {
        nombre: "Con estuche de carga inalámbrica",
        datos: [
          ["Carga del estuche", "USB-C, cargador del Apple Watch o cargadores Qi"],
          ["Parlante en el estuche", "Sí, para encontrarlo con Encontrar"],
          ["Peso del estuche", "34,7 g"],
          ["Volumen deslizando el dedo", "Sí, hacia arriba o hacia abajo"],
          ["Batería con cancelación de ruido", "Hasta 5 horas (22 horas con el estuche)"],
          ["Batería sin control de ruido", "Hasta 7 horas"],
        ],
      },
    ],
    notas: [
      "Todos los AirPods 5 tienen Cancelación Activa de Ruido. Lo que cambia es el estuche: con carga USB-C o con carga inalámbrica. Confirmá cuál es antes de comprar.",
    ],
    fuentes: [
      "https://support.apple.com/en-us/148759",
      "https://support.apple.com/en-us/148760",
      "https://www.apple.com/airpods-5/specs/",
    ],
  },
  {
    modelo: "AirPods Pro 3",
    slugs: ["airpods-pro-3"],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver Apple de alta excursión"],
          ["Cancelación Activa de Ruido", "Sí"],
          ["Modos", "Audio Adaptativo, Transparencia y Detección de Conversación"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
          ["Reducción de sonidos fuertes", "Sí"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H2"],
          ["Estuche", "Chip Ultra Wideband de segunda generación"],
          ["Micrófonos", "Dos micrófonos con tecnología beamforming y uno interno"],
          ["Sensores", "Detección de piel, acelerómetro de movimiento y de voz"],
          ["Frecuencia cardíaca", "Sensor para entrenamientos"],
          ["Controles", "Control táctil: presionar y deslizar para el volumen"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [["Polvo, sudor y agua", "IP57 (auriculares y estuche)"]],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Cada auricular", "30,9 × 19,2 × 27,0 mm · 5,55 g"],
          ["Estuche", "47,2 × 62,2 × 21,8 mm · 43,99 g"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Con cancelación de ruido", "Hasta 8 horas por carga"],
          ["Con estuche", "Hasta 24 horas con cancelación de ruido"],
          ["Midiendo frecuencia cardíaca", "Hasta 6,5 horas por carga"],
          ["Carga rápida", "5 minutos en el estuche dan alrededor de 1 hora"],
        ],
      },
      {
        titulo: "Estuche y conexión",
        datos: [
          ["Estuche", "MagSafe (USB-C), con parlante y enganche para cordón"],
          [
            "Carga del estuche",
            "MagSafe, cargador del Apple Watch, cargadores Qi o USB-C",
          ],
          ["Bluetooth", "5.3"],
          ["En la caja", "Almohadillas de silicona en cinco tamaños (XXS, XS, S, M y L)"],
          ["Año de lanzamiento", "2025"],
        ],
      },
    ],
    notas: ["El cable USB-C no viene incluido."],
    fuentes: [
      "https://support.apple.com/en-us/125135",
      "https://www.apple.com/airpods-pro/specs/",
    ],
  },
  {
    modelo: "AirPods 4 con Cancelación Activa de Ruido",
    slugs: [
      "airpods-4-con-cancelacion-activa-de-ruido",
      "airpods-4-with-active-noise-cancellation",
    ],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver Apple de alta excursión"],
          ["Cancelación Activa de Ruido", "Sí"],
          ["Modos", "Audio Adaptativo, Transparencia y Detección de Conversación"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H2"],
          ["Micrófonos", "Dos micrófonos con tecnología beamforming y uno interno"],
          ["Sensores", "Sensor óptico de oído, acelerómetro de movimiento y de voz"],
          ["Controles", "Sensor de presión"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [["Polvo, sudor y agua", "IP54 (auriculares y estuche)"]],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Cada auricular", "30,2 × 18,3 × 18,1 mm · 4,3 g"],
          ["Estuche", "46,2 × 50,1 × 21,2 mm · 34,7 g"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          [
            "Con cancelación de ruido",
            "Hasta 4 horas por carga (20 horas con el estuche)",
          ],
          ["Sin control de ruido", "Hasta 5 horas por carga (30 horas con el estuche)"],
          ["Carga rápida", "5 minutos en el estuche dan alrededor de 1 hora"],
        ],
      },
      {
        titulo: "Estuche y conexión",
        datos: [
          ["Carga del estuche", "USB-C, cargador del Apple Watch o cargadores Qi"],
          ["Parlante en el estuche", "Sí, para encontrarlo con Encontrar"],
          ["Bluetooth", "5.3"],
          ["Año de lanzamiento", "2024"],
        ],
      },
    ],
    notas: ["El cable USB-C no viene incluido."],
    fuentes: ["https://support.apple.com/en-us/121204"],
  },
  {
    modelo: "AirPods 4",
    slugs: ["airpods-4"],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver Apple de alta excursión"],
          ["Cancelación Activa de Ruido", "No"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H2"],
          ["Micrófonos", "Dos micrófonos con tecnología beamforming y uno interno"],
          ["Sensores", "Sensor óptico de oído, acelerómetro de movimiento y de voz"],
          ["Controles", "Sensor de presión"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [["Polvo, sudor y agua", "IP54 (auriculares y estuche)"]],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Cada auricular", "30,2 × 18,3 × 18,1 mm · 4,3 g"],
          ["Estuche", "46,2 × 50,1 × 21,2 mm · 32,3 g"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Por carga", "Hasta 5 horas"],
          ["Con estuche", "Hasta 30 horas"],
          ["Carga rápida", "5 minutos en el estuche dan alrededor de 1 hora"],
        ],
      },
      {
        titulo: "Estuche y conexión",
        datos: [
          ["Carga del estuche", "Por USB-C (sin carga inalámbrica)"],
          ["Bluetooth", "5.3"],
          ["Año de lanzamiento", "2024"],
        ],
      },
    ],
    notas: ["El cable USB-C no viene incluido."],
    fuentes: ["https://support.apple.com/en-us/121203"],
  },
  {
    modelo: "AirPods (3.ª generación)",
    slugs: ["airpods-3-generacion", "airpods-3ra-generacion"],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver Apple de alta excursión"],
          ["Cancelación Activa de Ruido", "No"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H1"],
          ["Micrófonos", "Dos micrófonos con tecnología beamforming y uno interno"],
          ["Sensores", "Detección de piel, acelerómetro de movimiento y de voz"],
          ["Controles", "Sensor de presión"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [["Sudor y agua", "IPX4 (auriculares y estuche)"]],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Cada auricular", "30,79 × 18,26 × 19,21 mm · 4,28 g"],
          ["Estuche", "46,40 × 54,40 × 21,38 mm · 37,91 g"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Por carga", "Hasta 6 horas (5 horas con Audio Espacial)"],
          ["Con estuche", "Hasta 30 horas"],
          ["Carga rápida", "5 minutos en el estuche dan alrededor de 1 hora"],
        ],
      },
      {
        titulo: "Conexión",
        datos: [
          ["Bluetooth", "5.0"],
          ["En la caja", "Cable de Lightning a USB-C"],
          ["Año de lanzamiento", "2021"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "Con estuche de carga Lightning",
        datos: [["Carga del estuche", "Por Lightning"]],
      },
      {
        nombre: "Con estuche de carga MagSafe",
        datos: [["Carga del estuche", "MagSafe, cargadores Qi o Lightning"]],
      },
    ],
    notas: [
      "Se vendieron con dos estuches: de carga Lightning o de carga MagSafe. Confirmá cuál es antes de comprar.",
    ],
    fuentes: ["https://support.apple.com/en-us/111863"],
  },
  {
    modelo: "AirPods Max 2",
    slugs: ["airpods-max-2-usb-c", "airpods-max-2-generacion"],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver dinámico diseñado por Apple"],
          ["Cancelación Activa de Ruido", "Sí"],
          ["Modos", "Audio Adaptativo, Transparencia y Detección de Conversación"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
          ["Audio sin pérdida", "Lossless y de latencia ultrabaja, por cable USB-C"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H2 (en cada auricular)"],
          ["Micrófonos", "9 en total: 8 para cancelación de ruido y 3 para la voz"],
          [
            "Sensores",
            "Óptico, de posición, de estuche y acelerómetro en cada auricular",
          ],
          ["Giroscopio", "En el auricular izquierdo"],
          ["Controles", "Digital Crown y botón de modos de sonido"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          [
            "Medidas con almohadillas",
            "187,3 mm de alto · 168,6 mm de ancho · 83,4 mm de profundidad",
          ],
          ["Peso con almohadillas", "386,2 g"],
          ["Peso del Smart Case", "134,5 g"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Con cancelación de ruido", "Hasta 20 horas de reproducción"],
          ["Carga rápida", "5 minutos de carga dan alrededor de 1,5 horas"],
          ["Carga", "Por USB-C"],
        ],
      },
      {
        titulo: "Conexión",
        datos: [
          ["Bluetooth", "5.3"],
          ["En la caja", "Smart Case y cable USB-C"],
          ["Año de lanzamiento", "2026"],
        ],
      },
    ],
    fuentes: [
      "https://support.apple.com/en-us/126620",
      "https://www.apple.com/airpods-max/specs/",
    ],
  },
  {
    modelo: "AirPods Max (USB-C)",
    slugs: ["airpods-max-usb-c"],
    secciones: [
      {
        titulo: "Audio",
        datos: [
          ["Parlante", "Driver dinámico diseñado por Apple"],
          ["Cancelación Activa de Ruido", "Sí"],
          ["Modos", "Transparencia"],
          ["Audio Espacial", "Personalizado, con seguimiento dinámico de la cabeza"],
          ["Ecualización", "Ecualización adaptativa"],
          ["Audio sin pérdida", "Lossless, por cable USB-C"],
        ],
      },
      {
        titulo: "Chip y sensores",
        datos: [
          ["Chip", "Apple H1 (en cada auricular)"],
          ["Micrófonos", "9 en total: 8 para cancelación de ruido y 3 para la voz"],
          [
            "Sensores",
            "Óptico, de posición, de estuche y acelerómetro en cada auricular",
          ],
          ["Giroscopio", "En el auricular izquierdo"],
          ["Controles", "Digital Crown y botón de modos de sonido"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          [
            "Medidas con almohadillas",
            "187,3 mm de alto · 168,6 mm de ancho · 83,4 mm de profundidad",
          ],
          ["Peso con almohadillas", "386,2 g"],
          ["Peso del Smart Case", "134,5 g"],
        ],
      },
      {
        titulo: "Batería",
        datos: [
          ["Con cancelación de ruido", "Hasta 20 horas de reproducción"],
          ["Carga rápida", "5 minutos de carga dan alrededor de 1,5 horas"],
          ["Carga", "Por USB-C"],
        ],
      },
      {
        titulo: "Conexión",
        datos: [
          ["Bluetooth", "5.0"],
          ["En la caja", "Smart Case y cable USB-C"],
          ["Año de lanzamiento", "2024"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/121205"],
  },
];
