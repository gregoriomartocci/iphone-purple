import type { FichaModelo } from "./tipos";

const NOTA_PESO_ALUMINIO =
  "Medidas de la caja de aluminio; pesos de la caja de aluminio, salvo que se indique otro material.";

/** Fichas de Apple Watch. */
export const FICHAS_WATCH: FichaModelo[] = [
  {
    modelo: "Apple Watch Series 12",
    slugs: [
      "apple-watch-series-12",
      "apple-watch-series-12-42-mm",
      "apple-watch-series-12-46-mm",
      "apple-watch-series-12-42mm-gps",
      "apple-watch-series-12-46mm-gps",
      "apple-watch-series-12-gps-42-mm",
      "apple-watch-series-12-gps-46-mm",
      "apple-watch-series-12-46mm",
      "apple-watch-series-12-46mm-gps-cellular",
    ],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED de gran angular y LTPO3"],
          ["Brillo", "Hasta 2000 nits; mínimo 1 nit"],
          ["Densidad", "326 píxeles por pulgada"],
          [
            "Frente",
            "Ceramic Shield 2 en cajas de aluminio; cristal de zafiro en cajas de titanio y cerámica",
          ],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S11 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor eléctrico de frecuencia cardíaca de segunda generación, sensor óptico siempre activo, oxígeno en sangre y temperatura",
          ],
          ["Agua", "Profundímetro hasta 6 m y sensor de temperatura del agua"],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 24 horas"],
          ["Modo de bajo consumo", "Hasta 38 horas"],
          ["Entrenamiento", "Hasta 10 horas de registro de entrenamiento"],
          ["Carga rápida", "Hasta 80 % en unos 30 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          [
            "Agua",
            "50 m (ISO 22810:2010): apto para pileta, mar y snorkel; no para buceo",
          ],
          ["Polvo", "IP6X"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Wi-Fi", "Wi-Fi 4 (802.11n), 2,4 y 5 GHz"],
          ["Bluetooth", "5.3"],
          ["Ubicación", "GPS L1 de precisión (GPS, GLONASS, Galileo, QZSS y BeiDou)"],
          [
            "Ultra Wideband",
            "Chip de segunda generación (disponibilidad según la región)",
          ],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "Compatibilidad y caja",
        datos: [
          [
            "Requiere",
            "iPhone 11 o posterior (incluido iPhone SE de 2.ª generación o posterior) con iOS 27 o posterior",
          ],
          [
            "En la caja",
            "Apple Watch Series 12, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "42 mm · GPS",
        datos: [
          ["Caja", "42 × 37 × 9,7 mm"],
          ["Pantalla", "374 × 446 píxeles, 970 mm²"],
          ["Peso", "32,2 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "42 mm · GPS + Cellular",
        datos: [
          ["Caja", "42 × 37 × 9,7 mm"],
          ["Pantalla", "374 × 446 píxeles, 970 mm²"],
          ["Peso", "31,5 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "5G (RedCap) y LTE"],
        ],
      },
      {
        nombre: "46 mm · GPS",
        datos: [
          ["Caja", "46 × 40 × 9,7 mm"],
          ["Pantalla", "416 × 496 píxeles, 1196 mm²"],
          ["Peso", "39,5 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "46 mm · GPS + Cellular",
        datos: [
          ["Caja", "46 × 40 × 9,7 mm"],
          ["Pantalla", "416 × 496 píxeles, 1196 mm²"],
          ["Peso", "38,6 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "5G (RedCap) y LTE"],
        ],
      },
    ],
    notas: [
      NOTA_PESO_ALUMINIO,
      "Caja de titanio: 36,5 g (42 mm) y 44,9 g (46 mm). Caja de cerámica: 43 × 37 × 9,85 mm (42 mm) y 47 × 41 × 9,85 mm (46 mm).",
    ],
    fuentes: ["https://www.apple.com/apple-watch-series-12/specs/"],
  },
  {
    modelo: "Apple Watch Ultra 4",
    slugs: [
      "apple-watch-ultra-4",
      "apple-watch-ultra-4-49-mm",
      "apple-watch-ultra-4-49mm",
      "apple-watch-ultra-4-49mm-gps",
      "apple-watch-ultra-4-gps-49-mm",
    ],
    secciones: [
      {
        titulo: "Caja",
        datos: [
          ["Material", "Titanio grado 5"],
          ["Medidas", "49 × 44 × 12 mm"],
          ["Peso", "63,0 g (natural); 63,1 g (negro)"],
          ["Muñecas", "De 130 a 210 mm"],
          ["Botones", "Botón de Acción personalizable, Digital Crown y botón lateral"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED de gran angular y LTPO3"],
          ["Resolución", "422 × 514 píxeles, 1245 mm², 326 píxeles por pulgada"],
          ["Frente", "Cristal de zafiro plano"],
          ["Brillo", "Hasta 3000 nits; mínimo 1 nit"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S11 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor eléctrico de frecuencia cardíaca de segunda generación, sensor óptico siempre activo, oxígeno en sangre y temperatura",
          ],
          ["Agua", "Profundímetro y sensor de temperatura del agua"],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Micrófonos", "Tres, con formación de haces y reducción del ruido del viento"],
          ["Parlantes", "Dos"],
          ["Sirena", "Sí"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 50 horas"],
          ["Modo de bajo consumo", "Hasta 84 horas"],
          [
            "Entrenamiento",
            "Hasta 18 horas; hasta 25 horas en Entrenamiento extendido y hasta 45 horas en Entrenamiento extendido máximo",
          ],
          ["Carga rápida", "Hasta 80 % en unos 45 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          [
            "Agua",
            "100 m (ISO 22810:2010): natación, snorkel, buceo y deportes acuáticos de alta velocidad",
          ],
          ["Buceo", "Buceo recreativo hasta 40 m (EN13319)"],
          ["Polvo", "IP6X (IEC 60529)"],
          ["Norma militar", "Probado según MIL-STD 810H"],
          ["Temperatura en la muñeca", "De -20 °C a 55 °C"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red celular", "5G (RedCap) y LTE"],
          ["Satélite", "Emergencia SOS, Mensajes y Encontrar"],
          ["Wi-Fi", "Wi-Fi 4 (802.11n), 2,4 y 5 GHz"],
          ["Bluetooth", "5.3"],
          [
            "Ubicación",
            "GPS de doble frecuencia de precisión (GPS, Galileo, QZSS y BeiDou)",
          ],
          [
            "Ultra Wideband",
            "Chip de segunda generación (disponibilidad según la región)",
          ],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "Compatibilidad y caja",
        datos: [
          [
            "Requiere",
            "iPhone 11 o posterior (incluido iPhone SE de 2.ª generación o posterior) con iOS 27 o posterior",
          ],
          [
            "En la caja",
            "Apple Watch Ultra 4, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    notas: [
      "Apple publica un solo modelo de Ultra 4 (A3579), con GPS y red celular.",
      "La conexión satelital no está disponible en todos los países; confirmá si funciona en Argentina antes de prometerla.",
    ],
    fuentes: ["https://www.apple.com/apple-watch-ultra-4/specs/"],
  },
  {
    modelo: "Apple Watch SE 3",
    slugs: [
      "apple-watch-se-3",
      "apple-watch-se-3-40mm-gps",
      "apple-watch-se-3-generacion-gps-40-mm",
      "apple-watch-se-3rd-generation-40mm-gps",
    ],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED y LTPO"],
          ["Frente", "Vidrio Ion-X, 4 veces más resistente a las grietas"],
          ["Brillo", "Hasta 1000 nits; mínimo 2 nits"],
          ["Densidad", "326 píxeles por pulgada"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S10 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor óptico de frecuencia cardíaca de segunda generación y sensor de temperatura",
          ],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 18 horas"],
          ["Modo de bajo consumo", "Hasta 32 horas"],
          ["Entrenamiento", "Hasta 7 horas de registro de entrenamiento"],
          ["Carga rápida", "Hasta 80 % en unos 45 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [["Agua", "50 m (ISO 22810:2010): apto para pileta y mar; no para buceo"]],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Wi-Fi", "Wi-Fi 4 (802.11n), 2,4 GHz"],
          ["Bluetooth", "5.3"],
          ["Ubicación", "GPS L1 (GLONASS, Galileo, QZSS y BeiDou)"],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "Compatibilidad y caja",
        datos: [
          [
            "Requiere",
            "iPhone 11 o posterior (incluido iPhone SE de 2.ª generación o posterior) con iOS 27 o posterior",
          ],
          [
            "En la caja",
            "Apple Watch SE 3, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "40 mm · GPS",
        datos: [
          ["Caja", "40 × 34 × 10,7 mm"],
          ["Pantalla", "324 × 394 píxeles, 759 mm²"],
          ["Peso", "26,3 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "40 mm · GPS + Cellular",
        datos: [
          ["Caja", "40 × 34 × 10,7 mm"],
          ["Pantalla", "324 × 394 píxeles, 759 mm²"],
          ["Peso", "26,4 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "5G (RedCap) y LTE"],
        ],
      },
      {
        nombre: "44 mm · GPS",
        datos: [
          ["Caja", "44 × 38 × 10,7 mm"],
          ["Pantalla", "368 × 448 píxeles, 977 mm²"],
          ["Peso", "32,9 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "44 mm · GPS + Cellular",
        datos: [
          ["Caja", "44 × 38 × 10,7 mm"],
          ["Pantalla", "368 × 448 píxeles, 977 mm²"],
          ["Peso", "33,0 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "5G (RedCap) y LTE"],
        ],
      },
    ],
    fuentes: [
      "https://www.apple.com/apple-watch-se-3/specs/",
      "https://support.apple.com/en-us/125094",
    ],
  },
  {
    modelo: "Apple Watch Series 11",
    slugs: ["apple-watch-series-11", "apple-watch-series-11-46mm"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED de gran angular y LTPO3"],
          ["Brillo", "Hasta 2000 nits; mínimo 1 nit"],
          ["Densidad", "326 píxeles por pulgada"],
          [
            "Frente",
            "Vidrio Ion-X con el doble de resistencia a los rayones en cajas de aluminio; cristal de zafiro en cajas de titanio",
          ],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S10 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor eléctrico de frecuencia cardíaca, sensor óptico de tercera generación, oxígeno en sangre y temperatura",
          ],
          ["Agua", "Profundímetro hasta 6 m y sensor de temperatura del agua"],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 24 horas"],
          ["Modo de bajo consumo", "Hasta 38 horas"],
          ["Carga rápida", "Hasta 80 % en unos 30 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          ["Agua", "50 m (ISO 22810:2010): apto para pileta y mar; no para buceo"],
          ["Polvo", "IP6X"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Wi-Fi", "Wi-Fi 4 (802.11n), 2,4 y 5 GHz"],
          ["Bluetooth", "5.3"],
          ["Ubicación", "GPS L1, GLONASS, Galileo, QZSS y BeiDou"],
          [
            "Ultra Wideband",
            "Chip de segunda generación (disponibilidad según la región)",
          ],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "Apple Watch Series 11, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "42 mm · GPS",
        datos: [
          ["Caja", "42 × 36 × 9,7 mm"],
          ["Pantalla", "374 × 446 píxeles, 970 mm²"],
          ["Peso", "30,3 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "42 mm · GPS + Cellular",
        datos: [
          ["Caja", "42 × 36 × 9,7 mm"],
          ["Pantalla", "374 × 446 píxeles, 970 mm²"],
          ["Peso", "29,7 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "5G (RedCap) y LTE"],
        ],
      },
      {
        nombre: "46 mm · GPS",
        datos: [
          ["Caja", "46 × 39 × 9,7 mm"],
          ["Pantalla", "416 × 496 píxeles, 1196 mm²"],
          ["Peso", "37,8 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "46 mm · GPS + Cellular",
        datos: [
          ["Caja", "46 × 39 × 9,7 mm"],
          ["Pantalla", "416 × 496 píxeles, 1196 mm²"],
          ["Peso", "36,9 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "5G (RedCap) y LTE"],
        ],
      },
    ],
    notas: [NOTA_PESO_ALUMINIO, "Caja de titanio: 34,6 g (42 mm) y 43,1 g (46 mm)."],
    fuentes: ["https://support.apple.com/en-us/125093"],
  },
  {
    modelo: "Apple Watch Ultra 3",
    slugs: ["apple-watch-ultra-3"],
    secciones: [
      {
        titulo: "Caja",
        datos: [
          ["Material", "Titanio grado 5"],
          ["Medidas", "49 × 44 × 12 mm"],
          ["Peso", "61,6 g (natural); 61,8 g (negro)"],
          ["Muñecas", "De 130 a 210 mm"],
          ["Botones", "Botón de Acción personalizable, Digital Crown y botón lateral"],
        ],
      },
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED de gran angular y LTPO3"],
          ["Resolución", "422 × 514 píxeles, 1245 mm², 326 píxeles por pulgada"],
          ["Frente", "Cristal de zafiro plano"],
          ["Brillo", "Hasta 3000 nits; mínimo 1 nit"],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S10 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor eléctrico de frecuencia cardíaca, sensor óptico de tercera generación, oxígeno en sangre y temperatura",
          ],
          ["Agua", "Profundímetro y sensor de temperatura del agua"],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Audio",
        datos: [
          ["Micrófonos", "Tres, con formación de haces y reducción del ruido del viento"],
          ["Parlantes", "Dos"],
          ["Sirena", "Sí"],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 42 horas"],
          ["Modo de bajo consumo", "Hasta 72 horas"],
          ["Carga rápida", "Hasta 80 % en unos 45 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          [
            "Agua",
            "100 m (ISO 22810:2010): natación, snorkel, buceo y deportes acuáticos de alta velocidad",
          ],
          ["Buceo", "Buceo recreativo hasta 40 m (EN13319)"],
          ["Polvo", "IP6X (IEC 60529)"],
          ["Norma militar", "Probado según MIL-STD 810H"],
          ["Temperatura en la muñeca", "De -20 °C a 55 °C"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Red celular", "5G (RedCap) y LTE"],
          ["Satélite", "Emergencia SOS, Mensajes y Encontrar"],
          ["Wi-Fi", "Wi-Fi 4 (802.11n), 2,4 y 5 GHz"],
          ["Bluetooth", "5.3"],
          [
            "Ubicación",
            "GPS de doble frecuencia L1 y L5 (GPS, GLONASS, Galileo, QZSS y BeiDou)",
          ],
          [
            "Ultra Wideband",
            "Chip de segunda generación (disponibilidad según la región)",
          ],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "Apple Watch Ultra 3, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    notas: [
      "Apple publica un solo modelo de Ultra 3 (A3281), con GPS y red celular.",
      "La conexión satelital no está disponible en todos los países; confirmá si funciona en Argentina antes de prometerla.",
    ],
    fuentes: ["https://support.apple.com/en-us/125095"],
  },
  {
    modelo: "Apple Watch Series 10",
    slugs: ["apple-watch-series-10"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED de gran angular y LTPO3"],
          ["Brillo", "Hasta 2000 nits; mínimo 1 nit"],
          ["Densidad", "326 píxeles por pulgada"],
          [
            "Frente",
            "Vidrio Ion-X en cajas de aluminio; cristal de zafiro en cajas de titanio",
          ],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S10 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor eléctrico de frecuencia cardíaca, sensor óptico de tercera generación, oxígeno en sangre y temperatura",
          ],
          ["Agua", "Profundímetro y sensor de temperatura del agua"],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 18 horas"],
          ["Modo de bajo consumo", "Hasta 36 horas"],
          ["Carga rápida", "Hasta 80 % en unos 30 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          [
            "Agua",
            "50 m (ISO 22810:2010): apto para pileta, mar y snorkel; no para buceo",
          ],
          ["Polvo", "IP6X"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Wi-Fi", "Wi-Fi 4 (802.11n)"],
          ["Bluetooth", "5.3"],
          ["Ubicación", "GPS L1, GLONASS, Galileo, QZSS y BeiDou"],
          [
            "Ultra Wideband",
            "Chip de segunda generación (disponibilidad según la región)",
          ],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "Apple Watch Series 10, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "42 mm · GPS",
        datos: [
          ["Caja", "42 × 36 × 9,7 mm"],
          ["Pantalla", "374 × 446 píxeles, 970 mm²"],
          ["Peso", "30 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "42 mm · GPS + Cellular",
        datos: [
          ["Caja", "42 × 36 × 9,7 mm"],
          ["Pantalla", "374 × 446 píxeles, 970 mm²"],
          ["Peso", "29,3 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "LTE y UMTS"],
        ],
      },
      {
        nombre: "46 mm · GPS",
        datos: [
          ["Caja", "46 × 39 × 9,7 mm"],
          ["Pantalla", "416 × 496 píxeles, 1196 mm²"],
          ["Peso", "36,4 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "46 mm · GPS + Cellular",
        datos: [
          ["Caja", "46 × 39 × 9,7 mm"],
          ["Pantalla", "416 × 496 píxeles, 1196 mm²"],
          ["Peso", "35,3 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "LTE y UMTS"],
        ],
      },
    ],
    notas: [NOTA_PESO_ALUMINIO, "Caja de titanio: 34,4 g (42 mm) y 41,7 g (46 mm)."],
    fuentes: ["https://support.apple.com/en-us/121202"],
  },
  {
    modelo: "Apple Watch Series 9",
    slugs: ["apple-watch-series-9"],
    secciones: [
      {
        titulo: "Pantalla",
        datos: [
          ["Tipo", "Retina siempre activa, OLED y LTPO"],
          ["Brillo", "Hasta 2000 nits; mínimo 1 nit"],
          ["Densidad", "326 píxeles por pulgada"],
          [
            "Frente",
            "Vidrio Ion-X en cajas de aluminio; cristal de zafiro en cajas de acero inoxidable",
          ],
        ],
      },
      {
        titulo: "Chip",
        datos: [
          ["Chip", "S9 con procesador de doble núcleo de 64 bits"],
          ["Neural Engine", "4 núcleos"],
          ["Almacenamiento", "64 GB"],
        ],
      },
      {
        titulo: "Sensores",
        datos: [
          [
            "Salud",
            "Sensor eléctrico de frecuencia cardíaca, sensor óptico de tercera generación y sensor de temperatura",
          ],
          [
            "Otros",
            "Brújula, altímetro siempre activo, acelerómetro de alta fuerza g, giroscopio de alto rango dinámico y sensor de luz ambiental",
          ],
        ],
      },
      {
        titulo: "Batería y carga",
        datos: [
          ["Uso normal", "Hasta 18 horas"],
          ["Modo de bajo consumo", "Hasta 36 horas"],
          ["Carga rápida", "Hasta 80 % en unos 45 minutos"],
        ],
      },
      {
        titulo: "Resistencia",
        datos: [
          ["Agua", "50 m (ISO 22810:2010): apto para pileta y mar; no para buceo"],
          ["Polvo", "IP6X"],
        ],
      },
      {
        titulo: "Conectividad",
        datos: [
          ["Wi-Fi", "Wi-Fi 4 (802.11n)"],
          ["Bluetooth", "5.3"],
          ["Ubicación", "GPS L1, GNSS, Galileo y BeiDou"],
          [
            "Ultra Wideband",
            "Chip de segunda generación (disponibilidad según la región)",
          ],
          ["Pagos", "Apple Pay"],
        ],
      },
      {
        titulo: "En la caja",
        datos: [
          [
            "Incluye",
            "Apple Watch Series 9, malla y cable de carga rápida magnética a USB-C (1 m)",
          ],
        ],
      },
    ],
    configuraciones: [
      {
        nombre: "41 mm · GPS",
        datos: [
          ["Caja", "41 × 35 × 10,7 mm"],
          ["Pantalla", "352 × 430 píxeles, 904 mm²"],
          ["Peso", "31,9 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "41 mm · GPS + Cellular",
        datos: [
          ["Caja", "41 × 35 × 10,7 mm"],
          ["Pantalla", "352 × 430 píxeles, 904 mm²"],
          ["Peso", "32,1 g"],
          ["Muñecas", "De 130 a 200 mm"],
          ["Red celular", "LTE y UMTS"],
        ],
      },
      {
        nombre: "45 mm · GPS",
        datos: [
          ["Caja", "45 × 38 × 10,7 mm"],
          ["Pantalla", "396 × 484 píxeles, 1143 mm²"],
          ["Peso", "38,7 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "No"],
        ],
      },
      {
        nombre: "45 mm · GPS + Cellular",
        datos: [
          ["Caja", "45 × 38 × 10,7 mm"],
          ["Pantalla", "396 × 484 píxeles, 1143 mm²"],
          ["Peso", "39,0 g"],
          ["Muñecas", "De 140 a 245 mm"],
          ["Red celular", "LTE y UMTS"],
        ],
      },
    ],
    notas: [
      NOTA_PESO_ALUMINIO,
      "Caja de acero inoxidable: 42,3 g (41 mm) y 51,5 g (45 mm).",
    ],
    fuentes: ["https://support.apple.com/en-us/111833"],
  },
];
