/**
 * ICEICRAFT - Matriz Curricular 7.º Grado (AP 2026 + PCI 3.º Ciclo)
 * Estructura modular escalable por grado y área curricular.
 */

export const GRADES = [
  {
    id: '7mo',
    name: '7.º Grado',
    cycle: '3.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa'
  },
  {
    id: '6to',
    name: '6.º Grado',
    cycle: '2.º Ciclo · Primaria',
    active: false,
    note: 'Estructura preparada para próxima expansión'
  },
  {
    id: '5to',
    name: '5.º Grado',
    cycle: '2.º Ciclo · Primaria',
    active: false,
    note: 'Estructura preparada para próxima expansión'
  },
  {
    id: '4to',
    name: '4.º Grado',
    cycle: '2.º Ciclo · Primaria',
    active: false,
    note: 'Estructura preparada para próxima expansión'
  }
];

export const WORLDS = [
  {
    id: 'matematica',
    gradeId: '7mo',
    name: 'Matemática',
    worldTitle: 'Valle de los Números y la Medida',
    subtitle: 'Número, Geometría SIMELA, Estadística y Proporcionalidad',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0x8ecae6,
      fogColor: 0x8ecae6,
      groundTop: '#4e9f50',
      groundSide: '#7c5c3e',
      rock: '#7a848d',
      accentBlock: '#f59e0b',
      water: '#1d84b5',
      treeLeaf: '#3b873e',
      treeTrunk: '#6b4423',
      seed: 107
    },
    toolCatalog: {
      decodificador: {
        id: 'decodificador',
        name: 'Decodificador Numérico',
        icon: 'calculator',
        recipe: { factor_cristal: 2, lingote_decimal: 1 },
        description: 'Calibra múltiplos, divisores, potencias y rectas numéricas.'
      },
      escuadra_simela: {
        id: 'escuadra_simela',
        name: 'Escuadra Láser SIMELA',
        icon: 'ruler',
        recipe: { bloque_medida: 2, cristal_angulo: 1 },
        description: 'Mide áreas, volúmenes y verifica construcciones en bloques.'
      },
      analizador_datos: {
        id: 'analizador_datos',
        name: 'Analizador Estadístico',
        icon: 'chart',
        recipe: { registro_campo: 3 },
        description: 'Procesa muestras del terreno, media, moda y probabilidad.'
      },
      regulador_prop: {
        id: 'regulador_prop',
        name: 'Regulador Proporcional',
        icon: 'sliders',
        recipe: { palanca_razon: 2, cristal_flujo: 1 },
        description: 'Sincroniza máquinas con proporcionalidad directa e inversa.'
      }
    },
    missions: [
      {
        id: 'mat_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Número y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 7.º · Naturales, potencias, raíces, racionales y MCM/DCM',
        title: 'La Bóveda de los Factores',
        narrative: 'Las compuertas del Cañón Numérico están selladas. Recoge cristales de factores en los cofres de exploración, fabrica el Decodificador Numérico en la mesa de crafteo y alinea la cerradura matemática.',
        requiredTool: 'decodificador',
        resourceDrops: [
          { itemId: 'factor_cristal', label: 'Cristal de Factores', qty: 1 },
          { itemId: 'factor_cristal', label: 'Cristal de Factores', qty: 1 },
          { itemId: 'lingote_decimal', label: 'Lingote Decimal', qty: 1 }
        ],
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'factor_cristal', label: 'Cristal de Factores', clue: 'Pista 1: Para sincronizar dos ciclos de 12 y 18 ticks, recuerda buscar el menor múltiplo común mayor que cero.' },
          { x: 3, z: 9, itemId: 'factor_cristal', label: 'Cristal de Factores', clue: 'Pista 2: El DCM de 24 y 36 es el mayor divisor compartido por ambos números.' },
          { x: -8, z: -8, itemId: 'lingote_decimal', label: 'Lingote Decimal', clue: 'Pista 3: 3/4 equivale a 0,75 y 5/8 equivale a 0,625 en la recta numérica.' }
        ],
        challengeType: 'number_mechanism',
        hints: [
          'Descompón 12 = 2² × 3 y 18 = 2 × 3². Para el MCM se toman todos los factores con su mayor exponente.',
          'Para el DCM(24, 36): los divisores comunes son 1, 2, 3, 4, 6 y 12. ¿Cuál es el mayor? Y recuerda que √144 = 12 porque 12 × 12 = 144.',
          'Verifica: MCM(12,18) = 36, DCM(24,36) = 12, √144 = 12, 3³ = 27 y 3/4 = 0,75.'
        ],
        data: {
          dials: [
            { id: 'mcm', label: 'MCM(12, 18)', min: 6, max: 72, step: 1, initial: 18, answer: 36, unit: '' },
            { id: 'dcm', label: 'DCM(24, 36)', min: 2, max: 24, step: 1, initial: 6, answer: 12, unit: '' },
            { id: 'raiz', label: 'Raíz cuadrada exacta √144', min: 4, max: 20, step: 1, initial: 8, answer: 12, unit: '' },
            { id: 'cubo', label: 'Cubo de 3 (3³)', min: 9, max: 45, step: 1, initial: 9, answer: 27, unit: '' }
          ],
          numberLine: {
            prompt: 'Ubica en la recta numérica la posición equivalente a la fracción 3/4:',
            min: 0,
            max: 1,
            step: 0.05,
            answer: 0.75,
            tolerance: 0.03
          },
          scientificPick: {
            prompt: '¿Qué número representa 4,5 × 10⁶ en escritura natural?',
            options: ['450.000', '4.500.000', '45.000.000', '4.500.000.000'],
            answerIndex: 1
          }
        },
        rewardXp: 150,
        unlockMessage: 'Bóveda Numérica desbloqueada. Obtuviste acceso a la Cantera SIMELA.'
      },
      {
        id: 'mat_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 7.º · Polígonos, cuerpos 3D, equivalencias SIMELA, área y volumen',
        title: 'El Puente del Cañón SIMELA',
        narrative: 'El puente hacia el Observatorio está incompleto. Coloca los bloques faltantes en la estructura guía del mundo 3D, fabrica la Escuadra Láser SIMELA y calcula las medidas exactas del depósito de agua.',
        requiredTool: 'escuadra_simela',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        resourceDrops: [
          { itemId: 'bloque_medida', label: 'Bloque de Medida', qty: 2 },
          { itemId: 'cristal_angulo', label: 'Cristal de Ángulo', qty: 1 }
        ],
        beaconPos: { x: -10, z: 4 },
        chestPositions: [
          { x: -12, z: -2, itemId: 'bloque_medida', label: 'Bloque de Medida', clue: 'Pista SIMELA: 1 metro = 100 centímetros. Para pasar de cm a m, divide por 100.' },
          { x: -5, z: 12, itemId: 'bloque_medida', label: 'Bloque de Medida', clue: 'Pista Volumen: En un prisma rectangular, Volumen = largo × ancho × alto, y 1 m³ = 1.000 litros.' },
          { x: 11, z: 6, itemId: 'cristal_angulo', label: 'Cristal de Ángulo', clue: 'Pista Ángulos: En todo triángulo, la suma de los ángulos interiores es 180°.' }
        ],
        challengeType: 'geometry_simela',
        hints: [
          'Primero convierte la altura: 200 cm ÷ 100 = 2 m. Ahora todas las medidas están en metros.',
          'Área de la base = largo × ancho = 4 m × 2,5 m = 10 m². Volumen = 10 m² × 2 m = 20 m³.',
          'Recuerda construir también los 6 bloques azules en la plataforma guía del puente en el mundo 3D.'
        ],
        data: {
          tank: {
            lengthM: 4,
            widthM: 2.5,
            heightCm: 200
          },
          questions: [
            { id: 'alturaM', label: 'Altura del depósito en metros (200 cm → m)', answer: 2, unit: 'm' },
            { id: 'areaBase', label: 'Área de la base (4 m × 2,5 m)', answer: 10, unit: 'm²' },
            { id: 'volumenM3', label: 'Volumen total del prisma', answer: 20, unit: 'm³' },
            { id: 'trianguloAng', label: 'Si un triángulo tiene ángulos de 65° y 55°, el tercero mide', answer: 60, unit: '°' }
          ],
          solidClassify: {
            prompt: '¿Qué cuerpo tridimensional tiene dos bases circulares paralelas y una cara lateral curva?',
            options: ['Pirámide cuadrangular', 'Cilindro', 'Cono', 'Prisma triangular'],
            answerIndex: 1
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente SIMELA completado y depósito calibrado con precisión.'
      },
      {
        id: 'mat_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP 8–9',
        pci: 'PCI 7.º · Tablas, gráficos, media, moda y sucesos posibles/probables/imposibles',
        title: 'El Observatorio de Datos',
        narrative: 'Tres estaciones climáticas registraron caudales del río en bloques por hora. Recolecta los 3 registros de campo, construye el Analizador Estadístico y decide la ruta segura interpretando gráficos y probabilidades.',
        requiredTool: 'analizador_datos',
        resourceDrops: [
          { itemId: 'registro_campo', label: 'Registro de Campo', qty: 3 }
        ],
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 6, z: -12, itemId: 'registro_campo', label: 'Registro de Campo', clue: 'Muestra Norte: Valores medidos en las estaciones: [4, 6, 6, 8, 6, 10, 9].' },
          { x: -6, z: -13, itemId: 'registro_campo', label: 'Registro de Campo', clue: 'Definición: La MODA es el dato que más se repite; la MEDIA se obtiene sumando todos los datos y dividiendo por la cantidad total.' },
          { x: 12, z: -3, itemId: 'registro_campo', label: 'Registro de Campo', clue: 'Azar y evidencia: Si un dado común tiene caras del 1 al 6, sacar un 8 es un suceso IMPOSIBLE.' }
        ],
        challengeType: 'stats_lab',
        hints: [
          'Cuenta cuántas veces aparece cada número en [4, 6, 6, 8, 6, 10, 9]: el 6 aparece 3 veces.',
          'Suma todos los valores: 4 + 6 + 6 + 8 + 6 + 10 + 9 = 49. Como hay 7 mediciones, la media es 49 ÷ 7 = 7.',
          'Para los sucesos: un evento con probabilidad 0 es Imposible; con probabilidad 1 es Seguro.'
        ],
        data: {
          dataset: [
            { label: 'Est. A', value: 4 },
            { label: 'Est. B', value: 6 },
            { label: 'Est. C', value: 6 },
            { label: 'Est. D', value: 8 },
            { label: 'Est. E', value: 6 },
            { label: 'Est. F', value: 10 },
            { label: 'Est. G', value: 9 }
          ],
          modaAnswer: 6,
          mediaAnswer: 7,
          events: [
            { id: 'ev1', text: 'Obtener un número menor que 7 al lanzar un dado común de 6 caras', answer: 'Seguro' },
            { id: 'ev2', text: 'Obtener el número 9 al lanzar un dado común de 6 caras', answer: 'Imposible' },
            { id: 'ev3', text: 'Extraer una ficha azul de una bolsa con 7 fichas azules y 1 roja', answer: 'Muy probable' }
          ],
          categories: ['Seguro', 'Muy probable', 'Imposible']
        },
        rewardXp: 170,
        unlockMessage: 'Observatorio calibrado. Has interpretado los datos sin depender del azar.'
      },
      {
        id: 'mat_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Álgebra y funciones',
        ap: 'AP 10',
        pci: 'PCI 7.º · Proporcionalidad directa e inversa, constantes y relaciones no proporcionales',
        title: 'Los Engranajes de la Proporción',
        narrative: 'El acueducto central necesita regular turbinas directas e inversas y detectar una trampa no proporcional. Reúne palancas de razón, fabrica el Regulador Proporcional y equilibra la tabla de flujo.',
        requiredTool: 'regulador_prop',
        resourceDrops: [
          { itemId: 'palanca_razon', label: 'Palanca de Razón', qty: 2 },
          { itemId: 'cristal_flujo', label: 'Cristal de Flujo', qty: 1 }
        ],
        beaconPos: { x: 12, z: 2 },
        chestPositions: [
          { x: 10, z: 10, itemId: 'palanca_razon', label: 'Palanca de Razón', clue: 'Proporcionalidad directa: si duplicas X, se duplica Y (el cociente Y ÷ X es constante).' },
          { x: 13, z: -7, itemId: 'palanca_razon', label: 'Palanca de Razón', clue: 'Proporcionalidad inversa: al multiplicar X por un número, Y se divide por ese mismo número (X × Y es constante).' },
          { x: 4, z: -1, itemId: 'cristal_flujo', label: 'Cristal de Flujo', clue: 'Alerta: Si una tarifa cobra un monto fijo inicial más un valor por hora, NO es proporcional.' }
        ],
        challengeType: 'proportion_table',
        hints: [
          'En la Turbina Directa, 2 paneles generan 8 L/s → constante = 4 L/s por panel. Entonces 5 paneles → 5 × 4 = 20.',
          'En la Turbina Inversa, 2 operarios tardan 12 horas → producto constante = 24. Con 6 operarios: 24 ÷ 6 = 4 horas.',
          'La regla que cobra "$500 fijos + $200 por hora" no pasa por (0,0) y su razón cambia: NO es proporcional.'
        ],
        data: {
          directTable: {
            title: 'Turbina A · Proporcionalidad Directa (Constante k = 4)',
            rows: [
              { x: 2, y: 8, editable: false },
              { x: 5, y: null, answer: 20, editable: true },
              { x: 9, y: null, answer: 36, editable: true }
            ],
            xLabel: 'Paneles',
            yLabel: 'Caudal (L/s)'
          },
          inverseTable: {
            title: 'Turbina B · Proporcionalidad Inversa (Producto k = 24)',
            rows: [
              { x: 2, y: 12, editable: false },
              { x: 4, y: null, answer: 6, editable: true },
              { x: 6, y: null, answer: 4, editable: true }
            ],
            xLabel: 'Compuertas',
            yLabel: 'Horas de llenado'
          },
          nonProportionalPick: {
            prompt: '¿Cuál de estas reglas de máquina NO corresponde a una relación de proporcionalidad?',
            options: [
              'Cada bloque pesa 3 kg (Peso = 3 × bloques)',
              'Cargo fijo de energía de 10 puntos + 2 puntos por cada bloque',
              'Para llenar 36 litros, caudal × tiempo = 36'
            ],
            answerIndex: 1
          }
        },
        rewardXp: 200,
        unlockMessage: '¡Acueducto maestro activado! Completaste los 4 bloques de Matemática de 7.º grado.'
      }
    ]
  },
  {
    id: 'lengua',
    gradeId: '7mo',
    name: 'Lengua',
    worldTitle: 'Archivo de las Palabras Vivas',
    subtitle: 'Comprensión lectora, reflexión gramatical y producción escrita',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xa8dadc,
      fogColor: 0xa8dadc,
      groundTop: '#8ab17d',
      groundSide: '#b07d62',
      rock: '#9c8978',
      accentBlock: '#2563eb',
      water: '#2b6cb0',
      treeLeaf: '#52796f',
      treeTrunk: '#6c584c',
      seed: 207
    },
    toolCatalog: {
      pluma_filologica: {
        id: 'pluma_filologica',
        name: 'Pluma Filológica',
        icon: 'feather',
        recipe: { pergamino_claro: 2, tinta_zafiro: 1 },
        description: 'Permite citar evidencias textuales y analizar estructuras sintácticas.'
      }
    },
    missions: [
      {
        id: 'len_m1',
        order: 1,
        areaId: 'lengua',
        eje: 'Lectura y comprensión',
        ap: 'AP Lengua 3–8',
        pci: 'PCI 7.º · Idea principal, preguntas literales e inferenciales con evidencia',
        title: 'Crónica del Mapa Perdido',
        narrative: 'Los manuscritos de la expedición se dispersaron por el archivo. Reúne los pergaminos y tinta de los cofres, fabrica la Pluma Filológica y resuelve el enigma citando evidencia textual exacta.',
        requiredTool: 'pluma_filologica',
        resourceDrops: [
          { itemId: 'pergamino_claro', label: 'Pergamino Claro', qty: 2 },
          { itemId: 'tinta_zafiro', label: 'Tinta Zafiro', qty: 1 }
        ],
        beaconPos: { x: 7, z: -7 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Fragmento A: "Al cruzar el paso cordillerano en otoño, los arrieros protegían las semillas en cajas de cedro."'},
          { x: 4, z: 8, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Fragmento B: "Aunque la nevada bloqueó el sendero norte, el diario registra que llegaron al valle gracias a la brújula solar."'},
          { x: -8, z: -5, itemId: 'tinta_zafiro', label: 'Tinta Zafiro', clue: 'Acuerdo lector: Una respuesta inferencial se justifica citando la pista concreta del texto.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Lee el Fragmento B con atención: ¿qué instrumento permitió orientarse cuando el sendero se bloqueó?',
          'La idea principal combina el propósito del viaje (proteger y llevar semillas) y cómo superaron el obstáculo climático.'
        ],
        data: {
          passage: '“Al cruzar el paso cordillerano en otoño, los arrieros protegían las semillas en cajas de cedro para evitar la humedad. Aunque una nevada temprana bloqueó el sendero norte, el diario registra que lograron descender al valle oriental gracias a su brújula solar y al mapa trazado por la comunidad.”',
          literalPrompt: 'Selecciona la cita textual que demuestra qué evitó que se perdieran en la nevada:',
          evidenceOptions: [
            '“protegían las semillas en cajas de cedro para evitar la humedad”',
            '“lograron descender al valle oriental gracias a su brújula solar y al mapa”',
            '“Al cruzar el paso cordillerano en otoño”'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es el tema central del fragmento?',
          inferentialOptions: [
            'La fabricación artesanal de muebles de cedro en el otoño.',
            'El éxito de una travesía cordillerana orientada por saberes e instrumentos frente al clima adverso.',
            'Una competencia deportiva entre viajeros del valle oriental.'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Archivo de Comprensión restaurado con evidencias textuales.'
      },
      {
        id: 'len_m2',
        order: 2,
        areaId: 'lengua',
        eje: 'Reflexión sobre la lengua',
        ap: 'AP Lengua 11–13',
        pci: 'PCI 7.º · Clases de palabras, adverbios, conectores y análisis sintáctico',
        title: 'El Cifrado Sintáctico',
        narrative: 'Clasifica las piezas léxicas del mensaje antiguo en sus categorías gramaticales correctas para abrir la sala de redacción.',
        requiredTool: 'pluma_filologica',
        resourceDrops: [
          { itemId: 'pergamino_claro', label: 'Pergamino Claro', qty: 1 }
        ],
        beaconPos: { x: -9, z: 3 },
        chestPositions: [
          { x: -4, z: -9, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Pista Gramatical: Los adverbios modifican verbos, adjetivos u otros adverbios (ej. "rápidamente", "ayer").' },
          { x: 9, z: 4, itemId: 'tinta_zafiro', label: 'Tinta Zafiro', clue: 'Pista Conectores: "Sin embargo" introduce una oposición o contraste entre ideas.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          '"Brújula" nombra un objeto (Sustantivo); "luminous / antigua" describe (Adjetivo).',
          '"Orientaron" indica acción en pasado (Verbo); "cuidadosamente" indica modo (Adverbio); "aunque" une con contraste (Conector).'
        ],
        data: {
          instruction: 'Asigna cada palabra extraída del códice a su categoría gramatical:',
          categories: ['Sustantivo', 'Adjetivo', 'Verbo', 'Adverbio / Conector'],
          items: [
            { id: 'w1', text: 'cordillera', answer: 'Sustantivo' },
            { id: 'w2', text: 'antigua', answer: 'Adjetivo' },
            { id: 'w3', text: 'descubrieron', answer: 'Verbo' },
            { id: 'w4', text: 'sin embargo', answer: 'Adverbio / Conector' },
            { id: 'w5', text: 'cuidadosamente', answer: 'Adverbio / Conector' },
            { id: 'w6', text: 'luminoso', answer: 'Adjetivo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Códice sintáctico descifrado.'
      }
    ]
  },
  {
    id: 'naturales',
    gradeId: '7mo',
    name: 'Ciencias Naturales',
    worldTitle: 'Biódomo Andino y Laboratorio',
    subtitle: 'Célula, nutrición integrada, energía y sustentabilidad',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0x99e2b4,
      fogColor: 0xa7e8bd,
      groundTop: '#2d936c',
      groundSide: '#5c4d3c',
      rock: '#6c757d',
      accentBlock: '#10b981',
      water: '#028090',
      treeLeaf: '#1b7f5a',
      treeTrunk: '#583e26',
      seed: 307
    },
    toolCatalog: {
      escaner_bio: {
        id: 'escaner_bio',
        name: 'Escáner Bio-Ambiental',
        icon: 'microscope',
        recipe: { muestra_celular: 2, filtro_aire: 1 },
        description: 'Analiza circuitos de nutrición y evalúa impacto ambiental.'
      }
    },
    missions: [
      {
        id: 'cn_m1',
        order: 1,
        areaId: 'naturales',
        eje: 'Seres vivos: célula y nutrición',
        ap: 'AP CN 1–2',
        pci: 'PCI 7.º · Célula y sistemas digestivo, respiratorio, circulatorio y excretor',
        title: 'Circuito de Nutrición Integrada',
        narrative: 'El modelo biológico del Biódomo perdió sus conexiones. Recoge muestras celulares, fabrica el Escáner Bio-Ambiental y vincula cada función con el sistema que la ejecuta.',
        requiredTool: 'escaner_bio',
        resourceDrops: [
          { itemId: 'muestra_celular', label: 'Muestra Celular', qty: 2 },
          { itemId: 'filtro_aire', label: 'Filtro de Aire', qty: 1 }
        ],
        beaconPos: { x: 6, z: -8 },
        chestPositions: [
          { x: -7, z: 7, itemId: 'muestra_celular', label: 'Muestra Celular', clue: 'Pista Celular: La célula intercambia materia y energía con su entorno a través de la membrana plasmática.' },
          { x: 8, z: 5, itemId: 'muestra_celular', label: 'Muestra Celular', clue: 'Pista Integración: El sistema circulatorio transporta nutrientes y oxígeno a todas las células.' },
          { x: -5, z: -9, itemId: 'filtro_aire', label: 'Filtro de Aire', clue: 'Pista Excreción: El sistema excretor elimina desechos metabólicos manteniendo el equilibrio interno.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'La transformación mecánica y química de alimentos ocurre en el Sistema Digestivo.',
          'El intercambio de oxígeno y dióxido de carbono pertenece al Sistema Respiratorio; el transporte por sangre, al Circulatorio.'
        ],
        data: {
          instruction: 'Conecta cada proceso vital con el sistema integrado correspondiente:',
          categories: ['S. Digestivo', 'S. Respiratorio', 'S. Circulatorio', 'S. Excretor'],
          items: [
            { id: 'cn1', text: 'Absorbe nutrientes simples en el intestino delgado', answer: 'S. Digestivo' },
            { id: 'cn2', text: 'Realiza intercambio de O₂ y CO₂ en los alvéolos', answer: 'S. Respiratorio' },
            { id: 'cn3', text: 'Distribuye nutrientes y oxígeno hacia cada célula', answer: 'S. Circulatorio' },
            { id: 'cn4', text: 'Filtra desechos de la sangre mediante los riñones', answer: 'S. Excretor' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Circuito celular y de nutrición humana restablecido.'
      },
      {
        id: 'cn_m2',
        order: 2,
        areaId: 'naturales',
        eje: 'Tierra, ambiente y recursos',
        ap: 'AP CN 4–5',
        pci: 'PCI 7.º · Materiales, efecto invernadero, contaminación y reutilización',
        title: 'Rescate del Ecosistema',
        narrative: 'Evalúa alternativas energéticas y de materiales para reducir contaminantes atmosféricos y proteger la salud de la comunidad.',
        requiredTool: 'escaner_bio',
        resourceDrops: [],
        beaconPos: { x: -8, z: -5 },
        chestPositions: [
          { x: 2, z: 10, itemId: 'filtro_aire', label: 'Filtro de Aire', clue: 'Pista Ambiental: Priorizar energías renovables y reutilización reduce emisiones de gases de efecto invernadero.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Compara el ciclo de vida del material: reutilizar y usar energía solar disminuye residuos y contaminación del aire.'
        ],
        data: {
          passage: 'En el sector norte del Biódomo se acumulan envases plásticos descartables y generadores a carbón que elevan el material particulado en el aire y recalientan el invernadero.',
          literalPrompt: 'Selecciona la medida sustentable de mayor impacto directo para aire y recursos:',
          evidenceOptions: [
            'Quemar los envases plásticos al aire libre lejos del poblado.',
            'Reemplazar generadores fósiles por paneles solares y usar envases retornables reutilizables.',
            'Enterrar los plásticos sin clasificar junto a la acequia.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué el exceso de gases de efecto invernadero afecta al ecosistema regional?',
          inferentialOptions: [
            'Porque retiene más calor en la atmósfera, altera precipitaciones y afecta disponibilidad de agua y salud.',
            'Porque elimina por completo el oxígeno del agua subterránea en un día.',
            'Porque detiene la fotosíntesis de las plantas de forma inmediata.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 170,
        unlockMessage: 'Ecosistema estabilizado con soluciones sustentables.'
      }
    ]
  },
  {
    id: 'sociales',
    gradeId: '7mo',
    name: 'Ciencias Sociales',
    worldTitle: 'Cordillera y Tiempo',
    subtitle: 'Integración regional, historia antigua y vida ciudadana',
    accent: '#B45309',
    accentSoft: 'rgba(180, 83, 9, 0.14)',
    biome: {
      skyColor: 0x90dbf4,
      fogColor: 0xa3d5e8,
      groundTop: '#c2956e',
      groundSide: '#7f4f24',
      rock: '#8d6e63',
      accentBlock: '#d97706',
      water: '#3b82f6',
      treeLeaf: '#606c38',
      treeTrunk: '#5c3a21',
      seed: 407
    },
    toolCatalog: {
      brujula_historica: {
        id: 'brujula_historica',
        name: 'Brújula Histórica',
        icon: 'compass',
        recipe: { mapa_cordillera: 1, vestigio_litico: 2 },
        description: 'Lee mapas de integración regional y ordena secuencias históricas.'
      }
    },
    missions: [
      {
        id: 'cs_m1',
        order: 1,
        areaId: 'sociales',
        eje: 'Sociedades en el tiempo',
        ap: 'AP CS 2, 5–6',
        pci: 'PCI 7.º · Prehistoria, Neolítico, Edad de los Metales y Estados antiguos',
        title: 'Excavación de las Edades',
        narrative: 'Las terrazas arqueológicas guardan restos de distintas etapas humanas. Recoge los vestigios, fabrica la Brújula Histórica y ordena cronológicamente los procesos de complejización social.',
        requiredTool: 'brujula_historica',
        resourceDrops: [
          { itemId: 'mapa_cordillera', label: 'Mapa Cordillerano', qty: 1 },
          { itemId: 'vestigio_litico', label: 'Vestigio Lítico', qty: 2 }
        ],
        beaconPos: { x: 8, z: -5 },
        chestPositions: [
          { x: -6, z: 7, itemId: 'vestigio_litico', label: 'Vestigio Lítico', clue: 'Pista Paleolítico: Grupos cazadores-recolectores nómades que tallaban piedra.' },
          { x: 5, z: 9, itemId: 'vestigio_litico', label: 'Vestigio Lítico', clue: 'Pista Neolítico: Aparición de la agricultura, domesticación y aldeas sedentarias.' },
          { x: -9, z: -6, itemId: 'mapa_cordillera', label: 'Mapa Cordillerano', clue: 'Pista Integración: Mendoza articula pasos bioceánicos con Chile y el Mercosur.' }
        ],
        challengeType: 'sequence_order',
        hints: [
          'Comienza por la etapa nómade de piedra tallada (Paleolítico) y continúa con la revolución agrícola (Neolítico).',
          'Luego llegan la metalurgia (Edad de los Metales) y finalmente las ciudades y Estados antiguos con escritura y leyes.'
        ],
        data: {
          instruction: 'Ordena cronológicamente las etapas desde la más antigua (1) hasta la más compleja (4):',
          steps: [
            { id: 's1', text: 'Paleolítico · Bandas cazadoras-recolectoras nómades y herramientas de piedra tallada', correctOrder: 1 },
            { id: 's2', text: 'Neolítico · Agricultura, ganadería, cerámica y aldeas sedentarias', correctOrder: 2 },
            { id: 's3', text: 'Edad de los Metales · Metalurgia de cobre, bronce y hierro; especialización del trabajo', correctOrder: 3 },
            { id: 's4', text: 'Estados Antiguos · Ciudades, autoridad centralizada, escritura y estratificación social', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Línea temporal arqueológica reconstruida.'
      },
      {
        id: 'cs_m2',
        order: 2,
        areaId: 'sociales',
        eje: 'Sociedades en el espacio geográfico',
        ap: 'AP CS 1, 3–4',
        pci: 'PCI 7.º · Integración física Mendoza–Chile, Mercosur y crisis ambientales',
        title: 'Ruta de Integración Andina',
        narrative: 'Analiza la conectividad regional entre Mendoza, los países limítrofes y los bloques de integración manteniendo criterios de cuidado ambiental.',
        requiredTool: 'brujula_historica',
        resourceDrops: [],
        beaconPos: { x: -7, z: -9 },
        chestPositions: [
          { x: 10, z: 2, itemId: 'mapa_cordillera', label: 'Mapa Cordillerano', clue: 'Dato regional: El Corredor Bioceánico conecta el Atlántico con el Pacífico atravesando Mendoza hacia Chile.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'El Mercosur es un bloque regional sudamericano; Mendoza cumple un rol estratégico por su conexión cordillerana hacia puertos del Pacífico.'
        ],
        data: {
          passage: 'En un proyecto escolar de geografía regional, dos equipos diseñan un corredor comercial entre Mendoza y el Pacífico en el marco del Mercosur y la integración con Chile.',
          literalPrompt: '¿Qué combinación refleja correctamente la integración física y política regional?',
          evidenceOptions: [
            'Cerrar los pasos fronterizos todo el año y reemplazar el comercio por transporte aéreo individual.',
            'Coordinar pasos cordilleranos seguros, acuerdos aduaneros del Mercosur y tecnologías de bajo impacto ambiental.',
            'Construir autopistas sobre glaciares protegidos sin evaluación de impacto.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es importante analizar las problemáticas ambientales al planificar rutas de integración?',
          inferentialOptions: [
            'Porque los ecosistemas de alta montaña y las cuencas hídricas son compartidos y vulnerables al cambio climático.',
            'Porque los mapas no incluyen referencias sobre relieve ni ríos.',
            'Porque las leyes internacionales prohíben cruzar cordilleras en invierno.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Corredor de integración sostenible planificado.'
      }
    ]
  },
  {
    id: 'etica',
    gradeId: '7mo',
    name: 'Formación Ética y Ciudadana',
    worldTitle: 'Ágora de la Convivencia',
    subtitle: 'Dilemas éticos, identidad, derechos y ciudadanía digital',
    accent: '#0F766E',
    accentSoft: 'rgba(15, 118, 110, 0.14)',
    biome: {
      skyColor: 0xb8e0d2,
      fogColor: 0xc2e5d9,
      groundTop: '#76c893',
      groundSide: '#8d7b68',
      rock: '#94a3b8',
      accentBlock: '#0d9488',
      water: '#0891b2',
      treeLeaf: '#34a0a4',
      treeTrunk: '#6f4e37',
      seed: 507
    },
    toolCatalog: {
      lente_ciudadano: {
        id: 'lente_ciudadano',
        name: 'Lente Ciudadano',
        icon: 'shield',
        recipe: { carta_derechos: 2, sello_dialogo: 1 },
        description: 'Identifica perspectivas, normas garantes de derechos y resguardo de datos.'
      }
    },
    missions: [
      {
        id: 'fec_m1',
        order: 1,
        areaId: 'etica',
        eje: 'Reflexión ética y Construcción de identidades',
        ap: 'AP FEC 1–3 · Ejes ESI transversales',
        pci: 'PCI 7.º · Conflictos, respeto a la diversidad, equidad y no discriminación',
        title: 'Voces en el Consejo Escolar',
        narrative: 'En una comunidad ficticia surgió un conflicto por reglas de participación en un torneo escolar. Explora los testimonios, fabrica el Lente Ciudadano y construye una decisión fundamentada en derechos.',
        requiredTool: 'lente_ciudadano',
        resourceDrops: [
          { itemId: 'carta_derechos', label: 'Carta de Derechos', qty: 2 },
          { itemId: 'sello_dialogo', label: 'Sello de Diálogo', qty: 1 }
        ],
        beaconPos: { x: 7, z: -6 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'carta_derechos', label: 'Carta de Derechos', clue: 'Testimonio A: "Las normas deben garantizar la igualdad de trato sin excluir por estereotipos."'},
          { x: 5, z: 8, itemId: 'carta_derechos', label: 'Carta de Derechos', clue: 'Testimonio B: "Escuchar todas las perspectivas permite revisar acuerdos comunitarios de forma justa."'},
          { x: -7, z: -7, itemId: 'sello_dialogo', label: 'Sello de Diálogo', clue: 'Criterio Ético: Argumentar es dar razones basadas en dignidad, equidad y bienestar común.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Recuerda que los acuerdos democráticos evitan estereotipos y garantizan la participación equitativa de todos los grupos.',
          'Una buena fundamentación ética reconoce las distintas voces y propone una regla justa para toda la comunidad.'
        ],
        data: {
          passage: 'En el consejo estudiantil ficticio del Valle Verde, un grupo propuso impedir que estudiantes recién llegados de otra provincia integren la mesa de radio escolar argumentando que “no conocen nuestras costumbres”. Otros estudiantes piden revisar la norma.',
          literalPrompt: '¿Qué principio ético y de derechos fundamenta revisar esa restricción?',
          evidenceOptions: [
            'Mantener la exclusión porque la costumbre previa vale más que el derecho a participar.',
            'Garantizar la equidad, la no discriminación y el respeto a la diversidad de identidades en la escuela.',
            'Suspender la radio escolar para evitar escuchar opiniones diferentes.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es el mecanismo democrático adecuado para resolver el desacuerdo?',
          inferentialOptions: [
            'Diálogo argumentativo en asamblea escolar, acordando criterios transparentes y abiertos a todos.',
            'Imponer una sanción sin escuchar argumentos.',
            'Publicar datos privados de quienes propusieron la idea en redes sociales.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Acuerdo comunitario justo aprobado por el Consejo.'
      },
      {
        id: 'fec_m2',
        order: 2,
        areaId: 'etica',
        eje: 'Ciudadanía, derechos y protección TIC',
        ap: 'AP FEC 4 · Ciudadanía digital',
        pci: 'PCI 7.º · Normas, división de poderes, DD.HH. y protección de datos personales',
        title: 'Escudo de Derechos y Privacidad',
        narrative: 'Clasifica prácticas digitales y cívicas según protejan los derechos y datos personales o impliquen riesgos que deben evitarse.',
        requiredTool: 'lente_ciudadano',
        resourceDrops: [],
        beaconPos: { x: -8, z: 6 },
        chestPositions: [
          { x: 9, z: 4, itemId: 'sello_dialogo', label: 'Sello de Diálogo', clue: 'Ciudadanía Digital: Nunca compartas contraseñas, dirección personal ni datos familiares en plataformas abiertas.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Usar alias institucional y cuidar contraseñas protege tu intimidad; publicar ubicación o datos sensibles expone información privada.'
        ],
        data: {
          instruction: 'Clasifica cada acción ciudadana y digital según corresponda:',
          categories: ['Práctica segura y respetuosa', 'Riesgo para datos o derechos'],
          items: [
            { id: 'et1', text: 'Usar código escolar o alias sin exponer dirección ni teléfono personal', answer: 'Práctica segura y respetuosa' },
            { id: 'et2', text: 'Compartir capturas privadas de compañeros sin su consentimiento', answer: 'Riesgo para datos o derechos' },
            { id: 'et3', text: 'Acudir a un adulto referente o canal institucional ante una vulneración de derechos', answer: 'Práctica segura y respetuosa' },
            { id: 'et4', text: 'Publicar el PIN de acceso y ubicación en tiempo real en un foro abierto', answer: 'Riesgo para datos o derechos' }
          ]
        },
        rewardXp: 170,
        unlockMessage: 'Escudo de Ciudadanía Digital y Derechos activado.'
      }
    ]
  }
];

export function getWorldById(id) {
  return WORLDS.find((w) => w.id === id) || WORLDS[0];
}

export function getAllMissionsFlat() {
  const list = [];
  for (const w of WORLDS) {
    for (const m of w.missions) {
      list.push({ ...m, areaName: w.name, worldTitle: w.worldTitle, accent: w.accent });
    }
  }
  return list;
}
