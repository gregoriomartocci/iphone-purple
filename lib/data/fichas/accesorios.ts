import type { FichaModelo } from "./tipos";

/** Fichas de accesorios de Apple. */
export const FICHAS_ACCESORIOS_APPLE: FichaModelo[] = [
  {
    modelo: "Apple Pencil Pro",
    slugs: ["apple-pencil-pro"],
    secciones: [
      {
        titulo: "Funciones",
        datos: [
          ["Precisión", "Al píxel, con baja latencia"],
          ["Sensibilidad", "A la inclinación y a la presión"],
          ["Gestos", "Apretar (squeeze), giro del lápiz (barrel roll) y doble toque"],
          ["Respuesta háptica", "Sí"],
          ["Vista previa al acercarlo (hover)", "Sí, en iPad compatibles"],
          ["Encontrar", "Sí, con la app Encontrar"],
        ],
      },
      {
        titulo: "Conexión y carga",
        datos: [
          ["Conexión", "Bluetooth"],
          ["Vinculación y carga", "Magnética, en el costado del iPad"],
          ["Requisitos", "iPadOS 17.5 o posterior"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          ["iPad Pro", "13 y 11 pulgadas (M4 y M5)"],
          ["iPad Air", "13 y 11 pulgadas (M2, M3 y M4)"],
          ["iPad mini", "A17 Pro y A20 Pro"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Largo", "166 mm"],
          ["Diámetro", "8,9 mm"],
          ["Peso", "19,15 g"],
        ],
      },
    ],
    fuentes: [
      "https://support.apple.com/en-us/120123",
      "https://www.apple.com/apple-pencil/",
    ],
  },
  {
    modelo: "Apple Pencil (USB-C)",
    slugs: ["apple-pencil-usb-c"],
    secciones: [
      {
        titulo: "Funciones",
        datos: [
          ["Precisión", "Al píxel, con baja latencia"],
          ["Sensibilidad", "A la inclinación (no a la presión)"],
          ["Vista previa al acercarlo (hover)", "Sí, en iPad Pro y iPad Air compatibles"],
        ],
      },
      {
        titulo: "Conexión y carga",
        datos: [
          ["Conexión", "Bluetooth"],
          ["Vinculación y carga", "Con cable USB-C"],
          ["Fijación", "Magnética, en el costado del iPad (para guardarlo)"],
          ["Requisitos", "iPadOS 17.1.1 o posterior"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          [
            "iPad Pro",
            "13 y 11 pulgadas (M4 y M5), 12,9 pulgadas (3.ª a 6.ª gen.) y 11 pulgadas (1.ª a 4.ª gen.)",
          ],
          ["iPad Air", "13 y 11 pulgadas (M2, M3 y M4), 4.ª y 5.ª generación"],
          ["iPad", "A16 y 10.ª generación"],
          ["iPad mini", "A17 Pro, A20 Pro y 6.ª generación"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Largo", "155 mm"],
          ["Diámetro", "8,9 mm"],
          ["Peso", "20,5 g"],
        ],
      },
    ],
    fuentes: [
      "https://support.apple.com/en-us/121318",
      "https://www.apple.com/apple-pencil/",
    ],
  },
  {
    modelo: "Adaptador de corriente USB-C de 20 W",
    slugs: [
      "cargador-apple-usb-c-20w",
      "cargador-20w-usb-c",
      "cargador-apple-20w",
      "adaptador-de-corriente-usb-c-de-20w-pata-recta",
    ],
    secciones: [
      {
        titulo: "Carga",
        datos: [
          ["Potencia", "20 W"],
          ["Puerto", "1 USB-C"],
          ["Carga rápida", "En iPhone 8 o posterior"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          ["Incluye", "Adaptador de corriente USB-C de 20 W"],
          ["Cable", "Se vende por separado"],
        ],
      },
    ],
    notas: ["El tipo de ficha (patas) depende del país de origen de la unidad."],
    fuentes: ["https://www.apple.com/shop/product/MWVV3AM/A/20W-USB-C-Power-Adapter"],
  },
  {
    modelo: "Adaptador de corriente dinámico de 40 W (hasta 60 W)",
    slugs: ["adaptador-de-corriente-dinamico-de-40-w"],
    secciones: [
      {
        titulo: "Carga",
        datos: [
          ["Potencia", "40 W, con entrega dinámica de hasta 60 W"],
          ["Puerto", "1 USB-C"],
          ["Ajuste de voltaje", "Adjustable Voltage Supply (AVS)"],
          [
            "Carga rápida",
            "En iPhone 17, iPhone 17 Pro, iPhone 17 Pro Max, iPhone Air y iPad Pro de 13 pulgadas, entre otros",
          ],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          ["Incluye", "Adaptador de corriente dinámico de 40 W"],
          ["Cable", "Se vende por separado"],
        ],
      },
    ],
    fuentes: [
      "https://www.apple.com/shop/product/MGKN4AM/A/40w-dynamic-power-adapter-with-60w-max",
    ],
  },
  {
    modelo: "Adaptador de corriente USB-C de 96 W",
    slugs: [
      "adaptador-de-corriente-usb-c-de-96-w",
      "adaptador-de-corriente-usb-c-de-96w",
      "adaptador-de-corriente-usb-c-de-96w-para-macbook",
    ],
    secciones: [
      {
        titulo: "Carga",
        datos: [
          ["Potencia", "96 W"],
          ["Puerto", "1 USB-C"],
          [
            "Carga rápida",
            "En MacBook Pro de 14 pulgadas (2021 o posterior), con cable USB-C a MagSafe 3 o USB-C",
          ],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          ["Incluye", "Adaptador de corriente de 96 W"],
          ["Cable", "Se vende por separado"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/shop/product/MW2L3AM/A/96w-usb-c-power-adapter"],
  },
  {
    modelo: "Adaptador de corriente USB-C de 140 W",
    slugs: [
      "adaptador-de-corriente-usb-c-de-140-w",
      "adaptador-de-corriente-usb-c-de-140w",
      "adaptador-de-corriente-usb-c-de-140w-para-macbook",
    ],
    secciones: [
      {
        titulo: "Carga",
        datos: [
          ["Potencia", "140 W"],
          ["Puerto", "1 USB-C"],
          [
            "Carga rápida",
            "Apple lo recomienda para MacBook Pro de 16 pulgadas, con cable USB-C a MagSafe 3 o USB-C",
          ],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          ["Incluye", "Adaptador de corriente de 140 W"],
          ["Cable", "Se vende por separado"],
        ],
      },
    ],
    notas: [
      "Apple renovó este adaptador en 2026; los accesorios de enchufe compatibles pueden variar según la versión. Confirmá con el número de modelo.",
    ],
    fuentes: ["https://www.apple.com/shop/product/MKFQ4AM/A"],
  },
  {
    modelo: "Cable de USB-C a Lightning",
    slugs: ["cable-de-usb-c-a-lightning", "cable-usb-c-a-lightning"],
    secciones: [
      {
        titulo: "Conexiones",
        datos: [
          ["Conectores", "USB-C y Lightning"],
          ["Uso", "Carga y sincronización"],
          [
            "Carga rápida",
            "En iPhone y iPad seleccionados, con un adaptador USB-C de Apple",
          ],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          ["Equipos", "iPhone y iPad con conector Lightning (iPhone 5 a iPhone 14)"],
        ],
      },
    ],
    notas: ["Apple lo vende en 1 m y en 2 m; confirmá el largo de la unidad."],
    fuentes: [
      "https://www.apple.com/shop/product/MUQ93AM/A",
      "https://www.apple.com/shop/product/MW2R3AM/A",
    ],
  },
  {
    modelo: "Cable de carga USB-C de 60 W (1 m)",
    slugs: ["cable-de-usb-c-a-usb-c-de-60-w"],
    secciones: [
      {
        titulo: "Conexiones",
        datos: [
          ["Conectores", "USB-C en ambos extremos"],
          ["Carga", "Hasta 60 W"],
          ["Transferencia de datos", "Velocidad USB 2"],
        ],
      },
      {
        titulo: "Diseño",
        datos: [
          ["Largo", "1 m"],
          ["Material", "Trenzado"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          ["Incluye", "Cable de carga USB-C de 60 W (1 m)"],
          ["Adaptador de corriente", "Se vende por separado"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/shop/product/MW493AM/A"],
  },
  {
    modelo: "Cable de carga USB-C de 240 W (2 m)",
    slugs: ["cable-de-carga-usb-c-de-240-w-2-m", "cable-de-carga-usb-c-de-240w-2-m"],
    secciones: [
      {
        titulo: "Conexiones",
        datos: [
          ["Conectores", "USB-C en ambos extremos"],
          ["Carga", "Hasta 240 W"],
          ["Transferencia de datos", "Velocidad USB 2"],
        ],
      },
      {
        titulo: "Diseño",
        datos: [
          ["Largo", "2 m"],
          ["Material", "Trenzado"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          ["Incluye", "Cable de carga USB-C de 240 W (2 m)"],
          ["Adaptador de corriente", "Se vende por separado"],
        ],
      },
    ],
    fuentes: ["https://www.apple.com/shop/product/MYQT3AM/A"],
  },
  {
    modelo: "Magic Mouse (USB-C)",
    slugs: ["magic-mouse-usb-c"],
    secciones: [
      {
        titulo: "Conexiones y batería",
        datos: [
          ["Conexión", "Bluetooth"],
          ["Carga", "Puerto USB-C"],
          ["Batería", "Recargable; alrededor de un mes o más entre cargas"],
        ],
      },
      {
        titulo: "Requisitos",
        datos: [
          ["Mac", "macOS 15.1 o posterior"],
          ["iPad", "iPadOS 18.1 o posterior"],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Alto", "2,16 cm"],
          ["Ancho", "5,71 cm"],
          ["Profundidad", "11,35 cm"],
          ["Peso", "99 g"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [["Incluye", "Magic Mouse y cable de carga USB-C"]],
      },
    ],
    notas: ["Se fabrica con superficie Multi-Touch blanca o negra."],
    fuentes: ["https://support.apple.com/en-us/121931"],
  },
  {
    modelo: "Magic Keyboard Folio para iPad (A16)",
    slugs: ["magic-keyboard-folio-para-ipad-a16"],
    secciones: [
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclas", "Mecanismo de tijera con 1 mm de recorrido"],
          ["Fila de funciones", "14 teclas"],
          ["Trackpad", "Grande, se puede hacer clic en cualquier parte"],
        ],
      },
      {
        titulo: "Diseño",
        datos: [
          ["Partes", "Teclado desmontable y panel trasero de protección"],
          ["Fijación", "Magnética al iPad"],
          ["Soporte", "Ajustable, con distintos ángulos de visión"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          ["iPad", "iPad (A16) y iPad (10.ª generación)"],
          ["Requisitos", "iPadOS 18.3 o posterior"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/111845"],
  },
  {
    modelo: "Magic Keyboard para iPad Pro de 13 pulgadas (M4 y M5)",
    slugs: [
      "magic-keyboard-para-ipad-pro-13-m4m5",
      "magic-keyboard-para-ipad-pro-13-m4-m5",
      "magic-keyboard-para-ipad-pro-de-13-m4m5",
      "magic-keyboard-para-ipad-pro-de-13-m4-m5",
    ],
    secciones: [
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclas", "Retroiluminadas, mecanismo de tijera con 1 mm de recorrido"],
          ["Fila de funciones", "14 teclas"],
          ["Trackpad", "De vidrio, más grande, con respuesta háptica"],
        ],
      },
      {
        titulo: "Diseño y conexiones",
        datos: [
          ["Materiales", "Reposamuñecas y bisagra de aluminio"],
          ["Bisagra", "Flotante en voladizo, con ángulos ajustables"],
          ["Puerto", "USB-C para carga de paso"],
          ["Colores", "Blanco y negro"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          ["iPad", "iPad Pro de 13 pulgadas (M4) y (M5)"],
          ["Requisitos", "iPadOS 17.4 o posterior"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/120136"],
  },
  {
    modelo: "Magic Keyboard para iPad Pro de 11 pulgadas (M4 y M5)",
    slugs: [
      "magic-keyboard-para-ipad-pro-11-m4m5",
      "magic-keyboard-para-ipad-pro-11-m4-m5",
      "magic-keyboard-para-ipad-pro-de-11-m4m5",
      "magic-keyboard-para-ipad-pro-de-11-m4-m5",
    ],
    secciones: [
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclas", "Retroiluminadas, mecanismo de tijera con 1 mm de recorrido"],
          ["Fila de funciones", "14 teclas"],
          ["Trackpad", "De vidrio, más grande, con respuesta háptica"],
        ],
      },
      {
        titulo: "Diseño y conexiones",
        datos: [
          ["Materiales", "Reposamuñecas y bisagra de aluminio"],
          ["Puerto", "USB-C para carga de paso"],
          ["Colores", "Blanco y negro"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          ["iPad", "iPad Pro de 11 pulgadas (M4) y (M5)"],
          ["Requisitos", "iPadOS 17.4 o posterior"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/120125"],
  },
  {
    modelo: "Magic Keyboard para iPad Air de 13 pulgadas",
    slugs: [
      "magic-keyboard-para-ipad-air-13-m3m4",
      "magic-keyboard-para-ipad-air-13-m3-m4",
      "magic-keyboard-para-ipad-air-de-13-m3m4",
      "magic-keyboard-para-ipad-air-de-13-m3-m4",
    ],
    secciones: [
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclas", "Mecanismo de tijera con 1 mm de recorrido"],
          ["Fila de funciones", "14 teclas"],
          ["Trackpad", "De vidrio, grande"],
        ],
      },
      {
        titulo: "Diseño y conexiones",
        datos: [
          ["Puerto", "USB-C para cargar el iPad Air"],
          ["Colores", "Blanco y negro"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          ["iPad", "iPad Air de 13 pulgadas (M2), (M3) y (M4)"],
          ["Requisitos", "iPadOS 18.3 o posterior"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/122273"],
  },
  {
    modelo: "Magic Keyboard para iPad Air de 11 pulgadas",
    slugs: [
      "magic-keyboard-para-ipad-air-11-m3m4",
      "magic-keyboard-para-ipad-air-11-m3-m4",
      "magic-keyboard-para-ipad-air-de-11-m3m4",
      "magic-keyboard-para-ipad-air-de-11-m3-m4",
    ],
    secciones: [
      {
        titulo: "Teclado y trackpad",
        datos: [
          ["Teclas", "Mecanismo de tijera con 1 mm de recorrido"],
          ["Fila de funciones", "14 teclas"],
          ["Trackpad", "De vidrio, grande"],
        ],
      },
      {
        titulo: "Diseño y conexiones",
        datos: [
          ["Puerto", "USB-C para cargar el iPad Air, con carga de paso"],
          ["Bisagra", "Flotante en voladizo, con ángulos ajustables"],
          ["Colores", "Blanco y negro"],
        ],
      },
      {
        titulo: "Compatibilidad",
        datos: [
          [
            "iPad",
            "iPad Air de 11 pulgadas (M2), (M3) y (M4); iPad Air (4.ª y 5.ª generación)",
          ],
          ["Requisitos", "iPadOS 18.3 o posterior"],
        ],
      },
    ],
    fuentes: ["https://support.apple.com/en-us/122272"],
  },
  {
    modelo: "AirTag (2.ª generación)",
    slugs: ["airtag-2-generacion", "airtag-2-generacion-pack-de-4"],
    secciones: [
      {
        titulo: "Conectividad",
        datos: [
          ["Bluetooth", "Para encontrarlo cuando está cerca"],
          [
            "Ultra Wideband",
            "Chip de 2.ª generación, con Búsqueda de precisión ampliada",
          ],
          ["NFC", "Para el modo Perdido"],
          ["Parlante", "Integrado"],
          ["Sensores", "Acelerómetro"],
        ],
      },
      {
        titulo: "Batería y resistencia",
        datos: [
          ["Batería", "Pila CR2032 reemplazable por el usuario"],
          ["Agua y polvo", "IP67 (hasta 1 metro durante 30 minutos)"],
          ["Temperatura de uso", "De −20 °C a 60 °C"],
        ],
      },
      {
        titulo: "Requisitos",
        datos: [
          ["iPhone", "iOS 26.0 o posterior"],
          ["iPad", "iPadOS 26.0 o posterior"],
          ["Cuenta", "Cuenta de Apple"],
          [
            "Búsqueda de precisión ampliada",
            "iPhone Air o iPhone 15 o posterior (salvo iPhone 16e y iPhone 17e)",
          ],
        ],
      },
      {
        titulo: "Tamaño y peso",
        datos: [
          ["Diámetro", "31,9 mm"],
          ["Alto", "8,0 mm"],
          ["Peso", "11,8 g"],
        ],
      },
    ],
    notas: [
      "El pack de 4 trae cuatro AirTag iguales, cada uno con su pila CR2032 instalada.",
    ],
    fuentes: ["https://support.apple.com/en-us/126203"],
  },
  {
    modelo: "Studio Display",
    slugs: ["studio-display"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tamaño", "27 pulgadas (diagonal), Retina 5K"],
          ["Resolución", "5120 × 2880 a 218 píxeles por pulgada"],
          ["Brillo", "600 nits"],
          ["Color", "1.000 millones de colores, gama amplia (P3) y True Tone"],
          ["Vidrio", "Estándar; nanotextura como opción a pedido"],
        ],
      },
      {
        titulo: "Cámara y audio",
        datos: [
          ["Cámara", "12 MP con Encuadre centrado"],
          ["Parlantes", "Seis, con woofers de cancelación de fuerza"],
          ["Audio espacial", "Con música y video en Dolby Atmos"],
          ["Micrófonos", "Tres, con beamforming direccional"],
        ],
      },
      {
        titulo: "Soporte",
        datos: [
          ["Soporte estándar", "Inclinación de −5° a +25°"],
          ["Peso con soporte estándar", "6,3 kg"],
        ],
      },
    ],
    notas: [
      "Hay dos generaciones. La de 2022 tiene un puerto Thunderbolt 3 hacia la computadora (con 96 W de carga) y tres puertos USB-C. La de 2026 tiene dos puertos Thunderbolt 5 (uno hacia la computadora, con 96 W de carga) y dos USB-C, e incluye la cámara con Vista de escritorio. Confirmá cuál es la unidad.",
      "El soporte con altura regulable y el adaptador VESA son configuraciones a pedido; cambian el tamaño y el peso.",
    ],
    fuentes: [
      "https://support.apple.com/en-us/126324",
      "https://support.apple.com/en-us/111890",
      "https://www.apple.com/studio-display/specs/",
    ],
  },
];
