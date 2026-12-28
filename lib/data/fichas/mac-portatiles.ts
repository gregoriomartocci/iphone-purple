import type { Dato, FichaModelo, SeccionFicha } from "./tipos";

/*
 * MacBook Air M5 (13 y 15 pulgadas). Fuente: apple.com/macbook-air/specs/.
 * Lo único que cambia entre las configuraciones estándar es la GPU del modelo
 * de 13 pulgadas: 8 núcleos en la de 16 GB · 512 GB y 10 en las otras dos.
 * La de 15 pulgadas trae GPU de 10 núcleos en todas. El adaptador incluido es
 * el mismo en las seis, y se repite en cada configuración para que quede claro
 * en la unidad que se está mirando.
 */
const CPU_M5 = "10 núcleos (4 súper núcleos y 6 de eficiencia)";
const ADAPTADOR_AIR_M5 =
  "Dinámico de 40 W (hasta 60 W), con cable USB-C a MagSafe 3 de 2 m";

const configAirM5 = (gpu: string): Dato[] => [
  ["CPU", CPU_M5],
  ["GPU", gpu],
  ["Adaptador de corriente incluido", ADAPTADOR_AIR_M5],
];

const chipAirM5 = (gpu: string): SeccionFicha => ({
  titulo: "Chip y rendimiento",
  datos: [
    ["Chip", "Apple M5"],
    ["CPU", CPU_M5],
    ["GPU", gpu],
    ["Neural Engine", "16 núcleos"],
    ["Ancho de banda de memoria", "153 GB/s"],
    ["Gráficos", "Neural Accelerators y trazado de rayos por hardware"],
    ["Media Engine", "H.264, HEVC, ProRes y ProRes RAW por hardware; decodificación AV1"],
  ],
});

const bateriaAirM5 = (wh: string): SeccionFicha => ({
  titulo: "Batería y energía",
  datos: [
    ["Batería", `${wh} de polímero de litio`],
    ["Video", "Hasta 18 horas de streaming de video"],
    ["Navegación web", "Hasta 15 horas de navegación web inalámbrica"],
    ["Adaptador de corriente incluido", "Dinámico de 40 W (hasta 60 W)"],
    ["Cable incluido", "USB-C a MagSafe 3 (2 m)"],
    ["Carga rápida", "Con un cargador USB PD de 70 W o más"],
  ],
});

const PUERTOS_AIR_M5: SeccionFicha = {
  titulo: "Puertos y conexiones",
  datos: [
    ["Carga", "MagSafe 3"],
    [
      "Thunderbolt",
      "Dos Thunderbolt 4 (USB-C): carga, DisplayPort, Thunderbolt 4 y USB 4 de hasta 40 Gb/s",
    ],
    ["Auriculares", "Jack de 3,5 mm con soporte para auriculares de alta impedancia"],
    [
      "Pantallas externas",
      "Hasta dos: dos de hasta 6K a 60 Hz o 4K a 144 Hz, o una de hasta 8K a 60 Hz, 5K a 120 Hz o 4K a 240 Hz",
    ],
    ["Chip inalámbrico", "Apple N1"],
    ["Wi-Fi", "Wi-Fi 7 (802.11be), donde esté disponible"],
    ["Bluetooth", "Bluetooth 6"],
    ["Thread", "Sí"],
  ],
};

const camaraYAudioAirM5 = (parlantes: string): SeccionFicha => ({
  titulo: "Cámara y audio",
  datos: [
    ["Cámara", "12 MP Center Stage, con Vista de Escritorio"],
    ["Video", "Grabación en 1080p HD"],
    ["Parlantes", parlantes],
    ["Audio espacial", "Con Dolby Atmos en los parlantes integrados"],
    ["Micrófonos", "Tres micrófonos con beamforming direccional"],
  ],
});

const TECLADO_AIR_M5: SeccionFicha = {
  titulo: "Teclado y trackpad",
  datos: [
    ["Teclado", "Magic Keyboard retroiluminado con Touch ID y 12 teclas de función"],
    ["Trackpad", "Force Touch"],
  ],
};

const SISTEMA_AIR_M5: SeccionFicha = {
  titulo: "Sistema",
  datos: [
    ["Sistema operativo", "macOS, con Apple Intelligence"],
    ["Colores", "Azul cielo, plata, blanco estelar y medianoche"],
  ],
};

const NOTAS_AIR_M5 = [
  "Son las configuraciones estándar de Apple. Las configuraciones a pedido pueden variar (por ejemplo 24 GB · 512 GB o 32 GB · 1 TB, la GPU elegida o el adaptador de 35 W de dos puertos o de 70 W): confirmá con el número de modelo.",
];

/** Fichas de MacBook Air, MacBook Neo y MacBook Air Intel. */
export const FICHAS_MAC_PORTATILES: FichaModelo[] = [
  {
    modelo: "MacBook Air de 13 pulgadas (M5)",
    slugs: [
      "macbook-air-13-m5",
      "macbook-air-m5-13",
      "macbook-air-de-13-pulgadas-m5",
      "macbook-air-13-pulgadas-m5",
    ],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "13,6 pulgadas (diagonal)"],
          ["Resolución", "2560 × 1664 a 224 píxeles por pulgada"],
          ["Brillo", "500 nits"],
          ["Color", "1.000 millones de colores, gama amplia (P3) y True Tone"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple M5"],
          ["CPU", CPU_M5],
          ["Neural Engine", "16 núcleos"],
          ["Ancho de banda de memoria", "153 GB/s"],
          ["Gráficos", "Neural Accelerators y trazado de rayos por hardware"],
          [
            "Media Engine",
            "H.264, HEVC, ProRes y ProRes RAW por hardware; decodificación AV1",
          ],
        ],
      },
      bateriaAirM5("53,8 Wh"),
      camaraYAudioAirM5("Sistema de cuatro parlantes"),
      PUERTOS_AIR_M5,
      TECLADO_AIR_M5,
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Alto", "1,13 cm"],
          ["Ancho", "30,41 cm"],
          ["Profundidad", "21,5 cm"],
          ["Peso", "1,23 kg (varía según la configuración)"],
        ],
      },
      SISTEMA_AIR_M5,
    ],
    configuraciones: [
      { nombre: "16 GB · 512 GB", datos: configAirM5("8 núcleos") },
      { nombre: "16 GB · 1 TB", datos: configAirM5("10 núcleos") },
      { nombre: "24 GB · 1 TB", datos: configAirM5("10 núcleos") },
    ],
    notas: [
      "La de 16 GB · 512 GB trae GPU de 8 núcleos; Apple también la ofrece a pedido con GPU de 10 núcleos.",
      ...NOTAS_AIR_M5,
    ],
    fuentes: ["https://www.apple.com/macbook-air/specs/"],
  },
  {
    modelo: "MacBook Air de 15 pulgadas (M5)",
    slugs: [
      "macbook-air-15-m5",
      "macbook-air-m5-15",
      "macbook-air-de-15-pulgadas-m5",
      "macbook-air-15-pulgadas-m5",
    ],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "15,3 pulgadas (diagonal)"],
          ["Resolución", "2880 × 1864 a 224 píxeles por pulgada"],
          ["Brillo", "500 nits"],
          ["Color", "1.000 millones de colores, gama amplia (P3) y True Tone"],
        ],
      },
      chipAirM5("10 núcleos"),
      bateriaAirM5("66,5 Wh"),
      camaraYAudioAirM5("Sistema de seis parlantes con woofers de cancelación de fuerza"),
      PUERTOS_AIR_M5,
      TECLADO_AIR_M5,
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Alto", "1,15 cm"],
          ["Ancho", "34,04 cm"],
          ["Profundidad", "23,76 cm"],
          ["Peso", "1,51 kg (varía según la configuración)"],
        ],
      },
      SISTEMA_AIR_M5,
    ],
    configuraciones: [
      { nombre: "16 GB · 512 GB", datos: configAirM5("10 núcleos") },
      { nombre: "16 GB · 1 TB", datos: configAirM5("10 núcleos") },
      { nombre: "24 GB · 1 TB", datos: configAirM5("10 núcleos") },
    ],
    notas: NOTAS_AIR_M5,
    fuentes: ["https://www.apple.com/macbook-air/specs/"],
  },
  {
    modelo: "MacBook Neo",
    slugs: [
      "macbook-neo",
      "macbook-neo-13",
      "macbook-neo-a18",
      "mac-neo-a18",
      "macbook-neo-a18-pro",
      "macbook-neo-13-a18-pro",
    ],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Liquid Retina, LED con tecnología IPS"],
          ["Tamaño", "13 pulgadas (diagonal)"],
          ["Resolución", "2408 × 1506 a 219 píxeles por pulgada"],
          ["Brillo", "500 nits"],
          ["Color", "1.000 millones de colores, sRGB"],
        ],
      },
      {
        titulo: "Chip y rendimiento",
        datos: [
          ["Chip", "Apple A18 Pro"],
          ["CPU", "6 núcleos (2 de rendimiento y 4 de eficiencia)"],
          ["GPU", "5 núcleos"],
          ["Neural Engine", "16 núcleos"],
          ["Memoria unificada", "8 GB"],
          ["Ancho de banda de memoria", "60 GB/s"],
          ["Gráficos", "Trazado de rayos por hardware"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          ["Batería", "36,5 Wh de ion de litio"],
          ["Video", "Hasta 16 horas de streaming de video"],
          ["Navegación web", "Hasta 11 horas de navegación web inalámbrica"],
          ["Adaptador de corriente incluido", "USB-C de 20 W"],
          ["Cable incluido", "Cable de carga USB-C (1,5 m)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "FaceTime HD 1080p"],
          ["Parlantes", "Sistema de dos parlantes"],
          ["Audio espacial", "Con Dolby Atmos en los parlantes integrados"],
          ["Micrófonos", "Dos micrófonos con beamforming direccional"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          ["USB 3", "Un USB-C de hasta 10 Gb/s, con carga y DisplayPort"],
          ["USB 2", "Un USB-C de hasta 480 Mb/s, con carga"],
          ["Auriculares", "Jack de 3,5 mm"],
          ["Pantallas externas", "Una, de hasta 4K a 60 Hz"],
          ["Wi-Fi", "Wi-Fi 6E (802.11ax), donde esté disponible"],
          ["Bluetooth", "Bluetooth 6"],
        ],
      },
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclado", "Magic Keyboard con 12 teclas de función"],
          ["Trackpad", "Multi-Touch"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Alto", "1,27 cm"],
          ["Ancho", "29,75 cm"],
          ["Profundidad", "20,64 cm"],
          ["Peso", "1,23 kg (varía según la configuración)"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [
          ["Sistema operativo", "macOS, con Apple Intelligence"],
          ["Colores", "Silver, Blush, Citrus e Indigo"],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "256 GB",
        datos: [
          ["CPU", "6 núcleos"],
          ["GPU", "5 núcleos"],
          ["Touch ID", "No"],
          ["Adaptador de corriente incluido", "USB-C de 20 W"],
        ],
      },
      {
        nombre: "512 GB",
        datos: [
          ["CPU", "6 núcleos"],
          ["GPU", "5 núcleos"],
          ["Touch ID", "Sí (Magic Keyboard con Touch ID)"],
          ["Adaptador de corriente incluido", "USB-C de 20 W"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/macbook-neo/specs/"],
  },
  {
    modelo: "MacBook Air (Retina, 13 pulgadas, 2018)",
    slugs: ["macbook-air-13-pulgadas-2018", "macbook-air-13-2018"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina, LED con tecnología IPS"],
          ["Tamaño", "13,3 pulgadas (diagonal)"],
          ["Resolución", "2560 × 1600 a 227 píxeles por pulgada"],
          ["Color", "Millones de colores"],
        ],
      },
      {
        titulo: "Procesador y gráficos",
        datos: [
          [
            "Procesador",
            "Intel Core i5 de dos núcleos a 1,6 GHz (Turbo Boost hasta 3,6 GHz), 4 MB de caché L3",
          ],
          ["Memoria", "8 GB LPDDR3 de 2133 MHz (16 GB a pedido)"],
          ["Gráficos", "Intel UHD Graphics 617"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          ["Batería", "50,3 Wh de polímero de litio"],
          ["Navegación web", "Hasta 12 horas de navegación web inalámbrica"],
          ["Video", "Hasta 13 horas de reproducción de películas en iTunes"],
          ["Adaptador de corriente incluido", "USB-C de 30 W"],
          ["Cable incluido", "Cable de carga USB-C (2 m)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "FaceTime HD 720p"],
          ["Parlantes", "Estéreo"],
          ["Micrófonos", "Tres micrófonos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          [
            "Thunderbolt",
            "Dos Thunderbolt 3 (USB-C): carga, DisplayPort, Thunderbolt de hasta 40 Gb/s y USB-C 3.1 Gen 2 de hasta 10 Gb/s",
          ],
          ["Auriculares", "Jack de 3,5 mm"],
          [
            "Pantallas externas",
            "Una de hasta 5120 × 2880 a 60 Hz, o hasta dos de 4096 × 2304 a 60 Hz",
          ],
          ["Wi-Fi", "802.11ac"],
          ["Bluetooth", "Bluetooth 4.2"],
        ],
      },
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclado", "Retroiluminado, con 12 teclas de función"],
          ["Touch ID", "Sí"],
          ["Trackpad", "Force Touch"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Alto", "0,41 a 1,56 cm"],
          ["Ancho", "30,41 cm"],
          ["Profundidad", "21,24 cm"],
          ["Peso", "1,25 kg"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [["Colores", "Oro, plata y gris espacial"]],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/111933"],
  },
  {
    modelo: "MacBook Air (Retina, 13 pulgadas, 2019)",
    slugs: ["macbook-air-13-pulgadas-2019", "macbook-air-13-2019"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina, LED con tecnología IPS"],
          ["Tamaño", "13,3 pulgadas (diagonal)"],
          ["Resolución", "2560 × 1600 a 227 píxeles por pulgada"],
          ["Color", "Millones de colores y True Tone"],
        ],
      },
      {
        titulo: "Procesador y gráficos",
        datos: [
          [
            "Procesador",
            "Intel Core i5 de dos núcleos a 1,6 GHz (Turbo Boost hasta 3,6 GHz), 4 MB de caché L3",
          ],
          ["Memoria", "8 GB LPDDR3 de 2133 MHz (16 GB a pedido)"],
          ["Gráficos", "Intel UHD Graphics 617"],
        ],
      },
      {
        titulo: "Batería y energía",
        datos: [
          ["Batería", "49,9 Wh de polímero de litio"],
          ["Navegación web", "Hasta 12 horas de navegación web inalámbrica"],
          ["Video", "Hasta 13 horas de reproducción de video en la app Apple TV"],
          ["Adaptador de corriente incluido", "USB-C de 30 W"],
          ["Cable incluido", "Cable de carga USB-C (2 m)"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "FaceTime HD 720p"],
          ["Parlantes", "Estéreo"],
          ["Micrófonos", "Tres micrófonos"],
        ],
      },
      {
        titulo: "Puertos y conexiones",
        datos: [
          [
            "Thunderbolt",
            "Dos Thunderbolt 3 (USB-C): carga, DisplayPort, Thunderbolt de hasta 40 Gb/s y USB-C 3.1 Gen 2 de hasta 10 Gb/s",
          ],
          ["Auriculares", "Jack de 3,5 mm"],
          [
            "Pantallas externas",
            "Una de hasta 5120 × 2880 a 60 Hz, o hasta dos de 4096 × 2304 a 60 Hz",
          ],
          ["Wi-Fi", "802.11ac"],
          ["Bluetooth", "Bluetooth 4.2"],
        ],
      },
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclado", "Retroiluminado, con 12 teclas de función"],
          ["Touch ID", "Sí"],
          ["Trackpad", "Force Touch"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Alto", "0,41 a 1,56 cm"],
          ["Ancho", "30,41 cm"],
          ["Profundidad", "21,24 cm"],
          ["Peso", "1,25 kg"],
        ],
      },
      {
        titulo: "Sistema",
        datos: [["Colores", "Oro, plata y gris espacial"]],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/111948"],
  },
];
