/**
 * ICEICRAFT - Matriz Curricular 6.º Grado (AP 2026 + PCI 3.º Ciclo)
 * 5 Áreas curriculares × 10 desafíos cada una (50 desafíos totales).
 */

export const WORLDS_6TO = [
  {
    id: 'matematica',
    gradeId: '6to',
    name: 'Matemática',
    worldTitle: 'Meseta de los Planos y las Fracciones',
    subtitle: 'Números grandes y racionales, Geometría, Estadística y Proporcionalidad',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0x90cdf4,
      fogColor: 0x90cdf4,
      groundTop: '#56ab58',
      groundSide: '#7f5e41',
      rock: '#788490',
      accentBlock: '#f59e0b',
      water: '#1e88b8',
      treeLeaf: '#3b8b40',
      treeTrunk: '#6a4626',
      seed: 1106
    },
    toolCatalog: {
      decodificador6: {
        id: 'decodificador6',
        name: 'Decodificador Racional 6.º',
        icon: 'calculator',
        recipe: { ficha_decimal: 2, cristal_divisor: 1 },
        description: 'Opera con naturales de muchas cifras, MCM/DCM, fracciones, decimales y porcentajes.'
      },
      escuadra6: {
        id: 'escuadra6',
        name: 'Escuadra de Planos y Cuerpos',
        icon: 'ruler',
        recipe: { bloque_plano: 2, regla_triangulo: 1 },
        description: 'Analiza polígonos, cuerpos geométricos, perímetros y áreas.'
      },
      analizador6: {
        id: 'analizador6',
        name: 'Analizador de Tendencia Central',
        icon: 'chart',
        recipe: { dato_campamento: 3 },
        description: 'Calcula media, mediana y moda y estima probabilidades de sucesos.'
      },
      regulador6: {
        id: 'regulador6',
        name: 'Regulador de Escalas y Mezclas',
        icon: 'sliders',
        recipe: { pieza_razon: 2, escala_plano: 1 },
        description: 'Mantiene relaciones de proporcionalidad directa al escalar planos y mezclas.'
      }
    },
    missions: [
      {
        id: 'mat6_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 6.º · Naturales (5+ cifras y billón), MCM/DCM y equivalencias fracción-decimal',
        title: '1. La Bóveda de los Números Grandes',
        narrative: 'Reúne las fichas del valle para fabricar el Decodificador Racional 6.º y sincroniza múltiplos, divisores, fracciones y lectura de grandes cifras.',
        requiredTool: 'decodificador6',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'ficha_decimal', label: 'Ficha Decimal', clue: 'Pista 1: El MCM(8, 12) es el menor múltiplo común mayor que cero.' },
          { x: 3, z: 9, itemId: 'ficha_decimal', label: 'Ficha Decimal', clue: 'Pista 2: 3/4 equivale a 0,75 y al 75% del total.' },
          { x: -7, z: -8, itemId: 'cristal_divisor', label: 'Cristal Divisor', clue: 'Pista 3: En español, un billón equivale a un millón de millones (1.000.000.000.000).' }
        ],
        challengeType: 'number_mechanism',
        hints: [
          'Múltiplos de 8: 8, 16, 24... Múltiplos de 12: 12, 24... El DCM(18, 24) es el mayor divisor compartido.',
          'Recuerda: 1/2 = 50% (0,50) y 3/4 = 75% (0,75). Para pasar 2,5 × 10 = 25; 10² = 100.',
          'En sistema numérico español, 1 billón tiene 12 ceros: 1.000.000.000.000.'
        ],
        data: {
          dials: [
            { id: 'mcm6', label: 'MCM(8, 12)', min: 4, max: 48, step: 1, initial: 12, answer: 24, unit: '' },
            { id: 'dcm6', label: 'DCM(18, 24)', min: 2, max: 18, step: 1, initial: 3, answer: 6, unit: '' },
            { id: 'pct6', label: 'Porcentaje equivalente a 3/5 (en %)', min: 10, max: 90, step: 5, initial: 40, answer: 60, unit: '%' },
            { id: 'rep6', label: 'Reparto: 144 bloques entre 12 cajas', min: 4, max: 24, step: 1, initial: 8, answer: 12, unit: '' }
          ],
          numberLineTitle: '2. Recta numérica (equivalencia fracción - decimal)',
          numberLine: {
            prompt: 'Ubica en la recta numérica la posición equivalente a 3/4 (75%):',
            min: 0, max: 1, step: 0.05, answer: 0.75, tolerance: 0.03
          },
          scientificPickTitle: '3. Lectura de grandes números (billón)',
          scientificPick: {
            prompt: '¿Qué número natural corresponde a "dos billones cuatrocientos mil"?',
            options: ['2.400.000.000', '2.000.000.400.000', '200.000.400.000', '2.000.400.000'],
            answerIndex: 1
          }
        },
        rewardXp: 150,
        unlockMessage: 'Bóveda numérica de 6.º grado desbloqueada.'
      },
      {
        id: 'mat6_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 6.º · Polígonos, propiedades de triángulos/cuadriláteros, perímetro, área y cuerpos',
        title: '2. El Puente y Plano del Refugio',
        narrative: 'Coloca los 6 bloques azules del puente guía en el mundo 3D, fabrica la Escuadra de Planos y Cuerpos y calcula perímetro, área y ángulos del refugio.',
        requiredTool: 'escuadra6',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -6, z: 3 },
        chestPositions: [
          { x: -13, z: 0, itemId: 'bloque_plano', label: 'Bloque de Plano', clue: 'Perímetro de un rectángulo = suma de sus 4 lados = 2 × (largo + ancho).' },
          { x: -5, z: 12, itemId: 'bloque_plano', label: 'Bloque de Plano', clue: 'Área de un rectángulo = largo × ancho. Convierte centímetros a metros dividiendo por 100.' },
          { x: 11, z: 6, itemId: 'regla_triangulo', label: 'Regla de Triángulos', clue: 'En todo cuadrilátero, la suma de los ángulos interiores es 360°.' }
        ],
        challengeType: 'geometry_simela',
        hints: [
          'Primero convierte 300 cm a metros: 300 ÷ 100 = 3 m.',
          'Base del refugio de 6 m × 3 m: Perímetro = 6+6+3+3 = 18 m. Área = 6 × 3 = 18 m².',
          'Recuerda completar los 6 bloques azules del puente en el mapa 3D antes de validar.'
        ],
        data: {
          diagramTitle: 'Plano del refugio rectangular',
          tank: { lengthM: 6, widthM: 3, heightCm: 300, widthLabel: 'Ancho: 3 m', heightLabel: '300 cm' },
          questions: [
            { id: 'anchoM', label: 'Convierte 300 cm a metros', answer: 3, unit: 'm' },
            { id: 'perimBase', label: 'Perímetro de la base rectangular (6 m × 3 m)', answer: 18, unit: 'm' },
            { id: 'areaBase', label: 'Área de la base rectangular (6 m × 3 m)', answer: 18, unit: 'm²' },
            { id: 'quadAng', label: 'Si tres ángulos de un cuadrilátero miden 90°, 90° y 110°, el cuarto mide', answer: 70, unit: '°' }
          ],
          solidClassify: {
            prompt: '¿Qué cuerpo geométrico tiene una sola base poligonal y caras laterales triangulares que se unen en un vértice?',
            options: ['Cilindro', 'Prisma rectangular', 'Pirámide', 'Esfera'],
            answerIndex: 2
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente construido y plano del refugio verificado.'
      },
      {
        id: 'mat6_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP 8–9',
        pci: 'PCI 6.º · Tablas, gráficos, media, mediana, moda y situaciones de azar',
        title: '3. Estación de Tendencia Central',
        narrative: 'Recolecta registros de los cofres, fabrica el Analizador de Tendencia Central y calcula moda, mediana y media de las raciones diarias.',
        requiredTool: 'analizador6',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 6, z: -12, itemId: 'dato_campamento', label: 'Dato de Campamento', clue: 'La MODA es el valor que aparece mayor cantidad de veces.' },
          { x: -4, z: -14, itemId: 'dato_campamento', label: 'Dato de Campamento', clue: 'La MEDIANA es el valor central cuando ordenas todos los datos de menor a mayor.' },
          { x: 13, z: -3, itemId: 'dato_campamento', label: 'Dato de Campamento', clue: 'La MEDIA se calcula sumando todos los datos y dividiendo por la cantidad de datos.' }
        ],
        challengeType: 'stats_lab',
        hints: [
          'Datos ordenados de menor a mayor: [5, 7, 7, 7, 9, 10, 11].',
          'El valor 7 aparece 3 veces (Moda = 7) y está justo en la posición 4 de 7 (Mediana = 7).',
          'Suma total = 5 + 7 + 7 + 9 + 7 + 11 + 10 = 56. Dividido 7 días → Media = 8.'
        ],
        data: {
          diagramTitle: 'Gráfico de barras · Litros recolectados por día',
          dataset: [
            { label: 'Lun', value: 5 }, { label: 'Mar', value: 7 }, { label: 'Mié', value: 7 },
            { label: 'Jue', value: 9 }, { label: 'Vie', value: 7 }, { label: 'Sáb', value: 11 }, { label: 'Dom', value: 10 }
          ],
          modaAnswer: 7,
          medianaAnswer: 7,
          mediaAnswer: 8,
          events: [
            { id: 'ev1', text: 'Sacar una ficha verde de una bolsa que solo tiene fichas verdes', answer: 'Seguro' },
            { id: 'ev2', text: 'Obtener un 8 al lanzar un dado común numerado del 1 al 6', answer: 'Imposible' },
            { id: 'ev3', text: 'Sacar una ficha azul de una bolsa con 5 fichas azules y 2 amarillas', answer: 'Probable' }
          ],
          categories: ['Seguro', 'Probable', 'Imposible']
        },
        rewardXp: 170,
        unlockMessage: 'Medidas de tendencia central validadas.'
      },
      {
        id: 'mat6_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Proporcionalidad',
        ap: 'AP 2–3',
        pci: 'PCI 6.º · Proporcionalidad directa, constante y escalado de planos y mezclas',
        title: '4. Taller de Planos y Mezclas',
        narrative: 'Fabrica el Regulador de Escalas y Mezclas para escalar el plano del campamento y preparar mezclas proporcionales de pintura y mortero.',
        requiredTool: 'regulador6',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [
          { x: 10, z: 10, itemId: 'pieza_razon', label: 'Pieza de Razón', clue: 'En proporcionalidad directa, si una magnitud se multiplica por 3, la otra también se multiplica por 3.' },
          { x: 13, z: -7, itemId: 'pieza_razon', label: 'Pieza de Razón', clue: 'La constante k se obtiene dividiendo Y ÷ X en cualquier fila conocida.' },
          { x: 4, z: -1, itemId: 'escala_plano', label: 'Escala de Plano', clue: 'Cuando existe un valor inicial fijo distinto de cero, la relación NO es proporcional.' }
        ],
        challengeType: 'proportion_table',
        hints: [
          'En el Plano a Escala: 1 cm → 5 m (k = 5). Multiplica cada medida del plano por 5.',
          'En la Mezcla de Mortero: 1 balde de cemento requiere 3 baldes de arena (k = 3).',
          'La relación entre edad en años y estatura no mantiene una constante proporcional.'
        ],
        data: {
          directTable: {
            title: 'Plano del Campamento · Escala Directa (k = 5)',
            rows: [
              { x: 2, y: 10, editable: false },
              { x: 4, y: null, answer: 20, editable: true },
              { x: 7, y: null, answer: 35, editable: true }
            ],
            xLabel: 'Plano (cm)',
            yLabel: 'Real (m)'
          },
          inverseTable: {
            title: 'Mezcla de Mortero · Proporcionalidad Directa (k = 3)',
            rows: [
              { x: 2, y: 6, editable: false },
              { x: 5, y: null, answer: 15, editable: true },
              { x: 8, y: null, answer: 24, editable: true }
            ],
            xLabel: 'Baldes de cemento',
            yLabel: 'Baldes de arena'
          },
          nonProportionalPick: {
            prompt: '¿Cuál de las siguientes situaciones NO es directamente proporcional?',
            options: [
              'Cantidad de bolsas de cemento y su costo total al mismo precio unitario',
              'La edad de una persona y la cantidad de dientes que tiene',
              'Cantidad de pasos iguales y distancia total recorrida'
            ],
            answerIndex: 1
          }
        },
        rewardXp: 180,
        unlockMessage: 'Planos y mezclas calibrados con exactitud.'
      },
      {
        id: 'mat6_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 6.º · Valor posicional, cálculo mental y problemas de varios pasos',
        title: '5. Silos de Provisiones y Valor Posicional',
        narrative: 'Organiza el inventario de granos calculando repartos en varios pasos y descomponiendo números de seis cifras.',
        requiredTool: 'decodificador6',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [
          { x: -10, z: -12, itemId: 'ficha_decimal', label: 'Ficha Decimal', clue: 'En 485.320, el 8 ocupa la decena de mil (80.000).' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'En problemas de varios pasos, primero calcula el total producido y luego resta lo consumido antes de repartir.',
          '(45 × 12) + 60 = 540 + 60 = 600. Si repartes 600 en 15 cajas, obtienes 40.'
        ],
        data: {
          inputs: [
            { id: 'vp1', label: 'Valor posicional de la cifra 7 en 374.290', answer: 70000, unit: '' },
            { id: 'pasos1', label: 'Se cargan 45 bolsas de 12 kg y se agregan 60 kg sueltos. Total en kg:', answer: 600, unit: 'kg' },
            { id: 'pasos2', label: 'Si esos 600 kg se reparten en 15 cajones iguales, ¿cuántos kg van en cada cajón?', answer: 40, unit: 'kg' }
          ],
          pick: {
            prompt: '¿Cuál es el resultado mental más rápido para 25 × 16?',
            options: [
              'Pensarlo como 25 × 4 × 4 = 100 × 4 = 400',
              'Sumar 25 + 16 = 41',
              'Calcular 25 × 10 = 250 solamente'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 160,
        unlockMessage: 'Silos de provisiones organizados.'
      },
      {
        id: 'mat6_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 6.º · Equivalencias fracción-decimal-porcentaje y suma/resta de fracciones',
        title: '6. Laboratorio de Fracciones y Porcentajes',
        narrative: 'Combina tanques de líquido calculando sumas y restas de fracciones de distinto denominador y pasando a decimales y porcentajes.',
        requiredTool: 'decodificador6',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [
          { x: 9, z: 12, itemId: 'cristal_divisor', label: 'Cristal Divisor', clue: 'Para sumar 1/2 + 1/4 convierte 1/2 en 2/4: así 2/4 + 1/4 = 3/4.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          '1/2 = 0,5 y 1/4 = 0,25. Sumados dan 0,75.',
          'El 25% de 200 es la cuarta parte: 200 ÷ 4 = 50. El 50% de 360 es la mitad: 180.'
        ],
        data: {
          inputs: [
            { id: 'fdec', label: 'Resultado en decimal de: 1/2 + 1/4', answer: 0.75, unit: '' },
            { id: 'fres', label: 'Resultado en decimal de: 1 − 2/5', answer: 0.6, unit: '' },
            { id: 'pct1', label: 'Calcula el 25% de 200 bloques', answer: 50, unit: 'bloques' },
            { id: 'pct2', label: 'Calcula el 50% de 360 litros', answer: 180, unit: 'L' }
          ],
          pick: {
            prompt: '¿Qué trío representa exactamente la misma cantidad?',
            options: [
              '1/5 · 0,20 · 20%',
              '1/4 · 0,40 · 40%',
              '3/10 · 0,03 · 30%'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 170,
        unlockMessage: 'Equivalencias racionales verificadas.'
      },
      {
        id: 'mat6_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 6.º · Combinatoria, divisibilidad, MCM y DCM en problemas',
        title: '7. Senderos Combinados y Divisibilidad',
        narrative: 'Calcula cuántas combinaciones de rutas y equipajes pueden formarse y resuelve coincidencias de turnos usando MCM y DCM.',
        requiredTool: 'decodificador6',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Combinatoria: si hay 4 caminos posibles y 3 mochilas distintas, hay 4 × 3 = 12 combinaciones.',
          'Para armar la mayor cantidad de paquetes iguales con 30 mapas y 45 brújulas sin que sobre nada, busca el DCM(30, 45) = 15.'
        ],
        data: {
          inputs: [
            { id: 'comb1', label: 'Combinaciones posibles al elegir 1 de 4 senderos y 1 de 3 brújulas', answer: 12, unit: '' },
            { id: 'comb2', label: 'Números distintos de 2 cifras que pueden armarse con los dígitos 1, 2 y 3 (repitiendo)', answer: 9, unit: '' },
            { id: 'dcm7', label: 'Mayor cantidad de kits idénticos con 30 mapas y 45 brújulas (DCM)', answer: 15, unit: 'kits' }
          ],
          pick: {
            prompt: '¿Cuál de estos números es divisible por 2 y por 3 al mismo tiempo (divisible por 6)?',
            options: ['124', '138', '145', '153'],
            answerIndex: 1
          }
        },
        rewardXp: 170,
        unlockMessage: 'Rutas combinadas y divisibilidad resueltas.'
      },
      {
        id: 'mat6_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 6.º · Propiedades de triángulos, cuadriláteros y cuerpos geométricos',
        title: '8. Archivo de Figuras y Cuerpos',
        narrative: 'Clasifica cada figura plana y cuerpo tridimensional según sus lados paralelos, ángulos o bases.',
        requiredTool: 'escuadra6',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'El rombo tiene 4 lados iguales; el trapecio tiene un par de lados paralelos.',
          'El cono tiene una base circular; la pirámide tiene base poligonal y caras triangulares.'
        ],
        data: {
          instruction: 'Relaciona cada descripción con la figura o cuerpo geométrico correspondiente:',
          categories: ['Triángulo equilátero', 'Rombo', 'Trapecio', 'Cono'],
          items: [
            { id: 'fg1', text: 'Polígono de 3 lados de igual longitud y 3 ángulos de 60°', answer: 'Triángulo equilátero' },
            { id: 'fg2', text: 'Cuadrilátero con 4 lados iguales y dos pares de lados paralelos', answer: 'Rombo' },
            { id: 'fg3', text: 'Cuadrilátero con exactamente un par de lados paralelos', answer: 'Trapecio' },
            { id: 'fg4', text: 'Cuerpo redondo con una única base circular y un vértice o cúspide', answer: 'Cono' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Propiedades geométricas clasificadas.'
      },
      {
        id: 'mat6_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 6.º · Instrumentos, unidades, perímetros y áreas de polígonos',
        title: '9. Agrimensura: Perímetros y Áreas',
        narrative: 'Mide parcelas cuadradas, triangulares y rectangulares para distribuir paneles solares aprovechando cada metro cuadrado.',
        requiredTool: 'escuadra6',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Área del cuadrado = lado × lado. Perímetro = 4 × lado.',
          'Área del triángulo = (base × altura) ÷ 2.'
        ],
        data: {
          inputs: [
            { id: 'pcuad', label: 'Perímetro de un huerto cuadrado de 9 m de lado', answer: 36, unit: 'm' },
            { id: 'acuad', label: 'Área de ese mismo huerto cuadrado de 9 m de lado', answer: 81, unit: 'm²' },
            { id: 'atri', label: 'Área de un banderín triangular de base 10 cm y altura 6 cm', answer: 30, unit: 'cm²' },
            { id: 'conv', label: 'Convierte 2,5 kilómetros a metros', answer: 2500, unit: 'm' }
          ],
          pick: {
            prompt: '¿Qué instrumento permite trazar circunferencias y transportar longitudes con precisión?',
            options: ['Balanza', 'Compás', 'Termómetro', 'Probeta'],
            answerIndex: 1
          }
        },
        rewardXp: 170,
        unlockMessage: 'Parcelas medidas con precisión.'
      },
      {
        id: 'mat6_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP 8–9',
        pci: 'PCI 6.º · Lectura de gráficos, tendencia central y probabilidad sencilla',
        title: '10. Gran Registro de la Expedición',
        narrative: 'Interpreta las temperaturas máximas registradas durante 5 días en el campamento, calcula moda, mediana y media y evalúa probabilidades.',
        requiredTool: 'analizador6',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'stats_lab',
        hints: [
          'Ordena los 5 datos: [18, 20, 20, 22, 25]. El dato central (Mediana) es 20 y el más frecuente (Moda) es 20.',
          'Suma: 18 + 20 + 20 + 22 + 25 = 105. Dividido 5 días → Media = 21.'
        ],
        data: {
          diagramTitle: 'Gráfico de barras · Temperatura (°C)',
          dataset: [
            { label: 'Lun', value: 18 }, { label: 'Mar', value: 20 }, { label: 'Mié', value: 22 },
            { label: 'Jue', value: 20 }, { label: 'Vie', value: 25 }
          ],
          modaAnswer: 20,
          medianaAnswer: 20,
          mediaAnswer: 21,
          events: [
            { id: 'ev1', text: 'Elegir al azar un día de la tabla con temperatura entre 18 °C y 25 °C', answer: 'Seguro' },
            { id: 'ev2', text: 'Elegir un día de la tabla en que haya hecho exactamente 20 °C', answer: 'Probable' },
            { id: 'ev3', text: 'Elegir un día de esta semana registrada con 40 °C', answer: 'Imposible' }
          ],
          categories: ['Seguro', 'Probable', 'Imposible']
        },
        rewardXp: 200,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 6.º grado!'
      }
    ]
  },

  {
    id: 'lengua',
    gradeId: '6to',
    name: 'Lengua',
    worldTitle: 'Biblioteca de Crónicas y Relatos',
    subtitle: 'Oralidad, lectura con evidencia, producción escrita y reflexión lingüística',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xaad8e6,
      fogColor: 0xaad8e6,
      groundTop: '#88b382',
      groundSide: '#ab7b60',
      rock: '#948272',
      accentBlock: '#2563eb',
      water: '#2b6cb0',
      treeLeaf: '#4e7d6c',
      treeTrunk: '#6a5547',
      seed: 1206
    },
    toolCatalog: {
      pluma6: {
        id: 'pluma6',
        name: 'Pluma de Evidencia 6.º',
        icon: 'feather',
        recipe: { pergamino6: 2, tinta6: 1 },
        description: 'Localiza citas textuales, compara personajes y analiza categorías gramaticales.'
      },
      organizador6: {
        id: 'organizador6',
        name: 'Organizador de Relatos y Borradores',
        icon: 'book',
        recipe: { pergamino6: 2 },
        description: 'Planifica informes, relatos policiales, diálogos y revisión cohesiva.'
      }
    },
    missions: [
      {
        id: 'len6_m1', order: 1, areaId: 'lengua', eje: 'Oralidad', ap: 'AP Lengua 1–2',
        pci: 'PCI 6.º · Escucha comprensiva, síntesis oral e información relevante vs periférica',
        title: '1. La Exposición del Mirador',
        narrative: 'Reúne pergaminos y tinta para fabricar la Pluma de Evidencia y distingue la información central de los detalles anecdóticos en una exposición oral.',
        requiredTool: 'pluma6',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'pergamino6', label: 'Pergamino 6.º', clue: 'La información relevante responde al tema principal; la periférica es un comentario accesorio.' },
          { x: 4, z: 8, itemId: 'pergamino6', label: 'Pergamino 6.º', clue: 'Los gráficos y mapas en una exposición ayudan al público a comprender los datos.' },
          { x: -7, z: -5, itemId: 'tinta6', label: 'Tinta Azul', clue: 'Opinar en una exposición exige respaldar la postura con razones o ejemplos.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['En el audio, el dato del viernes y las recomendaciones sobre el agua constituyen el eje central.'],
        data: {
          passage: 'Audio de la brigada escolar: “En nuestra exposición con afiches mostraremos que el humedal perdió caudal en verano y propondremos tres hábitos para ahorrar agua en la escuela. Además, conté como anécdota que mi perro se mojó las patas el domingo.”',
          literalPrompt: '¿Qué información es relevante para incluir en la síntesis de la exposición?',
          evidenceOptions: [
            'Que el perro del expositor se mojó las patas el domingo.',
            'Que el humedal perdió caudal y que se proponen tres hábitos para ahorrar agua en la escuela.',
            'El color de la camisa del expositor.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué recurso ayuda a captar la atención y aclarar los datos al exponer?',
          inferentialOptions: [
            'Leer en voz muy baja sin mirar al auditorio.',
            'Utilizar un soporte gráfico claro (afiche o esquema) mientras se explica con orden.',
            'Agregar veinte anécdotas no relacionadas.'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Síntesis oral de la exposición validada.'
      },
      {
        id: 'len6_m2', order: 2, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 6.º · Preguntas literales e inferenciales, tema, subtemas e ideas principales',
        title: '2. Archivo de Textos Expositivos',
        narrative: 'Lee el informe sobre los glaciares andinos e identifica el dato literal con evidencia y la idea principal del párrafo.',
        requiredTool: 'pluma6',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: -4, z: -9, itemId: 'pergamino6', label: 'Pergamino 6.º', clue: 'Idea principal: resume lo más importante del párrafo; idea ampliatoria: agrega ejemplos o detalles.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Observa qué porcentaje aporta el deshielo según el informe y para qué sirve en verano.'],
        data: {
          passage: '“En las cuencas andinas de Cuyo, los glaciares actúan como reservas sólidas de agua dulce. Durante los veranos secos, su deshielo aporta cerca del 70% del caudal que alimenta los ríos y canales de riego agrícola.”',
          literalPrompt: '¿Qué evidencia literal del texto explica el rol de los glaciares en verano?',
          evidenceOptions: [
            '“su deshielo aporta cerca del 70% del caudal que alimenta los ríos y canales de riego agrícola”',
            '“los ríos nacen únicamente de las lluvias de enero”',
            '“los glaciares no influyen en el riego”'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Cuál es el tema o idea principal de este fragmento expositivo?',
          inferentialOptions: [
            'Los deportes de invierno en la cordillera.',
            'La función fundamental de los glaciares andinos como reserva hídrica para los ríos de la región.',
            'Cómo construir canales de riego en invierno.'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Comprensión expositiva confirmada.'
      },
      {
        id: 'len6_m3', order: 3, areaId: 'lengua', eje: 'Reflexión sobre la lengua y literatura', ap: 'AP Lengua 11–13',
        pci: 'PCI 6.º · Sustantivos, adjetivos, verbos, preposiciones y pronombres',
        title: '3. El Tablero de Clases de Palabras',
        narrative: 'Clasifica las palabras recuperadas de las tabletas del archivo según su categoría semántica y morfológica.',
        requiredTool: 'pluma6',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 5, z: -10, itemId: 'pergamino6', label: 'Pergamino 6.º', clue: 'Preposiciones comunes: a, ante, bajo, con, contra, de, desde, en, entre, hacia, hasta, para, por, sin, sobre.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['"Nosotros" reemplaza a los nombres de las personas (Pronombre); "hacia" enlaza palabras indicando dirección (Preposición).'],
        data: {
          instruction: 'Ubica cada palabra en su clase gramatical:',
          categories: ['Sustantivo', 'Adjetivo', 'Verbo', 'Preposición / Pronombre'],
          items: [
            { id: 'cl1', text: 'biblioteca', answer: 'Sustantivo' },
            { id: 'cl2', text: 'silenciosa', answer: 'Adjetivo' },
            { id: 'cl3', text: 'investigaron', answer: 'Verbo' },
            { id: 'cl4', text: 'hacia', answer: 'Preposición / Pronombre' },
            { id: 'cl5', text: 'nosotros', answer: 'Preposición / Pronombre' },
            { id: 'cl6', text: 'antiguos', answer: 'Adjetivo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Clases de palabras clasificadas.'
      },
      {
        id: 'len6_m4', order: 4, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 6.º · Cuento policial: secuencia, indicios y relación causa-efecto',
        title: '4. Caso del Cuento Policial',
        narrative: 'Reconstruye el orden cronológico de la investigación policial siguiendo las pistas lógicas desde el enigma hasta su resolución.',
        requiredTool: 'organizador6',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['En el cuento policial primero se plantea el misterio/hecho, luego se recolectan indicios, se formula la hipótesis y finalmente el detective explica la solución.'],
        data: {
          instruction: 'Ordena la secuencia del cuento policial desde el inicio (1) hasta el cierre (4):',
          steps: [
            { id: 'po1', text: 'Enigma inicial · Desaparece la llave del invernadero municipal sin señales de cerradura forzada', correctOrder: 1 },
            { id: 'po2', text: 'Recolección de indicios · Hallan huellas de barro arcilloso y una etiqueta arrancada junto al estanque', correctOrder: 2 },
            { id: 'po3', text: 'Deducción lógica · La detective compara el barro de las botas y deduce quién entró antes del cierre', correctOrder: 3 },
            { id: 'po4', text: 'Resolución · Devuelven la llave que había caído en una maceta durante el riego vespertino', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Secuencia policial reconstruida.'
      },
      {
        id: 'len6_m5', order: 5, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 6.º · Tipologías literarias: policial, fantástico, ciencia ficción y teatro',
        title: '5. Géneros de la Biblioteca',
        narrative: 'Organiza los volúmenes perdidos de la biblioteca identificando a qué género literario pertenece cada fragmento.',
        requiredTool: 'organizador6',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['El teatro se reconoce por los nombres de personajes seguidos de parlamentos y acotaciones entre paréntesis; la ciencia ficción por tecnología futura o espacial.'],
        data: {
          instruction: 'Asigna cada fragmento al género literario correspondiente:',
          categories: ['Cuento Policial', 'Cuento Fantástico', 'Ciencia Ficción', 'Texto Teatral'],
          items: [
            { id: 'ge1', text: 'El reloj retrocedió las agujas por sí solo y las hojas de otoño volvieron a pegarse a las ramas.', answer: 'Cuento Fantástico' },
            { id: 'ge2', text: 'La nave orbital calibró los propulsores de plasma antes de aterrizar en la luna Europa.', answer: 'Ciencia Ficción' },
            { id: 'ge3', text: 'ANA (mirando el mapa): —¡Aquí falta una página! — PEDRO (entra con una linterna): —La encontré.', answer: 'Texto Teatral' },
            { id: 'ge4', text: 'Solo dos personas tenían acceso a la sala y una dejó una coartada que contradice la hora del tren.', answer: 'Cuento Policial' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Volúmenes clasificados por género.'
      },
      {
        id: 'len6_m6', order: 6, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 6.º · Comparación de personajes y puntos de vista',
        title: '6. Comparación de Personajes',
        narrative: 'Compara las decisiones de dos protagonistas en una escena de aventura para inferir sus diferencias de carácter.',
        requiredTool: 'pluma6',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Fíjate en quién revisa los datos antes de actuar y quién se lanza sin planificar.'],
        data: {
          passage: '“Mientras Tomás proponía cruzar el puente colgante de inmediato sin mirar los amarres, Camila sacó su libreta, midió la tensión de las cuerdas y señaló un sendero firme río abajo para evitar riesgos.”',
          literalPrompt: '¿Qué acción concreta distingue el comportamiento de Camila respecto al de Tomás?',
          evidenceOptions: [
            'Camila cruzó corriendo sin observar nada.',
            'Camila evaluó las cuerdas y propuso una alternativa segura antes de avanzar.',
            'Ambos decidieron regresar sin observar el río.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cómo puede describirse la actitud de ambos personajes?',
          inferentialOptions: [
            'Tomás actúa de manera impulsiva y Camila procede con cautela y observación.',
            'Camila rechaza colaborar y Tomás es un experto en puentes.',
            'Ninguno muestra interés por cruzar el río.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Comparación de personajes completada.'
      },
      {
        id: 'len6_m7', order: 7, areaId: 'lengua', eje: 'Producción escrita', ap: 'AP Lengua 9–10',
        pci: 'PCI 6.º · Propósitos comunicativos: informe, solicitud, diario y relato con diálogo',
        title: '7. Propósito de los Textos',
        narrative: 'Selecciona el tipo de texto adecuado para cada necesidad de la expedición escolar.',
        requiredTool: 'organizador6',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Una solicitud pide formalmente algo a una autoridad; un informe expone hallazgos verificados.'],
        data: {
          instruction: 'Relaciona cada situación comunicativa con el texto adecuado:',
          categories: ['Solicitud formal', 'Informe de expedición', 'Diario de campo', 'Narración con diálogo'],
          items: [
            { id: 'pr1', text: 'Pedir formalmente a la dirección autorización para usar el patio en la feria de ciencias', answer: 'Solicitud formal' },
            { id: 'pr2', text: 'Presentar datos, paratextos y citas sobre las mediciones de lluvia del trimestre', answer: 'Informe de expedición' },
            { id: 'pr3', text: 'Anotar observaciones breves día por día durante la caminata por el sendero', answer: 'Diario de campo' },
            { id: 'pr4', text: 'Contar una aventura con personajes, espacio, tiempo y rayas de diálogo', answer: 'Narración con diálogo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Propósitos comunicativos dominados.'
      },
      {
        id: 'len6_m8', order: 8, areaId: 'lengua', eje: 'Producción escrita', ap: 'AP Lengua 9–10',
        pci: 'PCI 6.º · Revisión de borradores, coherencia, cohesión y conectores',
        title: '8. Taller de Borradores y Cohesión',
        narrative: 'Revisa el borrador de un texto expositivo eligiendo conectores que ordenen causas y consecuencias sin repeticiones.',
        requiredTool: 'organizador6',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Conectores como "por lo tanto" o "en consecuencia" expresan el efecto de una causa anterior.'],
        data: {
          passage: 'Borrador: “Las plantas nativas consumen poca agua. Las plantas nativas resisten las heladas. _____ conviene elegirlas para el jardín escolar. _____ hay que evitar regarlas al mediodía.”',
          literalPrompt: 'Elige la opción que completa con coherencia ambos espacios:',
          evidenceOptions: [
            '“Por lo tanto” ... “Además”',
            '“Ayer” ... “Aunque”',
            '“Sin embargo” ... “Nunca”'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué es importante revisar los borradores antes de la versión final?',
          inferentialOptions: [
            'Para comprobar la coherencia de las ideas, mejorar la cohesión y corregir ortografía.',
            'Para alargar el texto repitiendo las mismas palabras.',
            'Para borrar el título y los paratextos.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Borrador revisado con coherencia y cohesión.'
      },
      {
        id: 'len6_m9', order: 9, areaId: 'lengua', eje: 'Reflexión sobre la lengua y literatura', ap: 'AP Lengua 11–13',
        pci: 'PCI 6.º · Oración bimembre/unimembre, sujeto, predicado y modificadores',
        title: '9. Análisis de Oraciones y Modificadores',
        narrative: 'Distingue oraciones unimembres, bimembres con sujeto expreso o tácito y el núcleo del sujeto con sus modificadores.',
        requiredTool: 'pluma6',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['En "La brújula dorada señaló el norte", el sujeto expreso es "La brújula dorada". "¡Excelente trabajo!" no tiene verbo conjugado ni sujeto/predicado (Unimembre).'],
        data: {
          instruction: 'Clasifica cada ejemplo sintáctico:',
          categories: ['Oración Unimembre', 'Bimembre · Sujeto Expreso', 'Bimembre · Sujeto Tácito'],
          items: [
            { id: 'or1', text: 'Llueve suavemente desde la madrugada.', answer: 'Oración Unimembre' },
            { id: 'or2', text: 'El mapa antiguo mostró la ruta secreta.', answer: 'Bimembre · Sujeto Expreso' },
            { id: 'or3', text: 'Encontramos tres cofres junto al puente.', answer: 'Bimembre · Sujeto Tácito' },
            { id: 'or4', text: '¡Buen viaje, exploradores!', answer: 'Oración Unimembre' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Análisis sintáctico de 6.º verificado.'
      },
      {
        id: 'len6_m10', order: 10, areaId: 'lengua', eje: 'Reflexión sobre la lengua y literatura', ap: 'AP Lengua 11–13',
        pci: 'PCI 6.º · Parónimos, tiempos verbales y paratextos',
        title: '10. El Enigma de los Parónimos y Tiempos',
        narrative: 'Evita confusiones entre parónimos (palabras de sonido parecido y distinto significado) y ubica los tiempos verbales en la narración.',
        requiredTool: 'pluma6',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['"Haya" es del verbo haber; "halla" es del verbo hallar (encontrar). "Vaya" es del verbo ir; "valla" es un cerco.'],
        data: {
          instruction: 'Selecciona la palabra o categoría correcta para cada enunciado:',
          categories: ['halla (encontrar)', 'haya (haber / árbol)', 'valla (cerco)', 'Pretérito perfecto simple'],
          items: [
            { id: 'pa1', text: 'El equipo _____ una pista bajo la piedra azul.', answer: 'halla (encontrar)' },
            { id: 'pa2', text: 'Espero que _____ suficiente luz para leer el pergamino.', answer: 'haya (haber / árbol)' },
            { id: 'pa3', text: 'Saltaron la _____ de madera que rodeaba la huerta.', answer: 'valla (cerco)' },
            { id: 'pa4', text: 'Tiempo verbal de "descubrió" para una acción puntual terminada', answer: 'Pretérito perfecto simple' }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 6.º grado!'
      }
    ]
  },

  {
    id: 'naturales',
    gradeId: '6to',
    name: 'Ciencias Naturales',
    worldTitle: 'Reserva Ecológica y Estación Solar',
    subtitle: 'Ecosistemas y tramas tróficas, materia, energía, calor y atmósfera',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0x9be5b8,
      fogColor: 0xa9ecc2,
      groundTop: '#2e956e',
      groundSide: '#5d4e3c',
      rock: '#6c757d',
      accentBlock: '#10b981',
      water: '#028090',
      treeLeaf: '#1c815c',
      treeTrunk: '#583e26',
      seed: 1306
    },
    toolCatalog: {
      lupa_eco6: {
        id: 'lupa_eco6',
        name: 'Lupa de Ecosistemas y Materia',
        icon: 'microscope',
        recipe: { muestra_eco6: 2, sensor_aire6: 1 },
        description: 'Analiza tramas tróficas, estados de la materia, corrosión y gases.'
      },
      kit_energia6: {
        id: 'kit_energia6',
        name: 'Kit de Energía, Calor y Clima',
        icon: 'heart',
        recipe: { sensor_aire6: 2 },
        description: 'Diagnostica circuitos simples, transferencia de calor y registros del clima.'
      }
    },
    missions: [
      {
        id: 'cn6_m1', order: 1, areaId: 'naturales', eje: 'Seres vivos y ecosistemas', ap: 'AP CN 1–3',
        pci: 'PCI 6.º · Factores bióticos y abióticos, productores, consumidores y descomponedores',
        title: '1. Red Trófica del Humedal',
        narrative: 'Recoge muestras ecológicas, fabrica la Lupa de Ecosistemas y organiza los componentes bióticos, abióticos y niveles tróficos del humedal.',
        requiredTool: 'lupa_eco6',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 7, itemId: 'muestra_eco6', label: 'Muestra Ecológica', clue: 'Los productores (autótrofos) fabrican su alimento mediante fotosíntesis.' },
          { x: 8, z: 5, itemId: 'muestra_eco6', label: 'Muestra Ecológica', clue: 'Hongos y bacterias descomponedores devuelven nutrientes minerales al suelo.' },
          { x: -5, z: -9, itemId: 'sensor_aire6', label: 'Sensor Atmosférico', clue: 'El agua, la luz solar y la temperatura son factores abióticos del ambiente.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Los seres vivos se clasifican por cómo obtienen materia y energía; el agua y la roca no tienen vida (abióticos).'],
        data: {
          instruction: 'Clasifica cada elemento del ecosistema según su rol:',
          categories: ['Factor Abiótico', 'Productor (Autótrofo)', 'Consumidor (Heterótrofo)', 'Descomponedor'],
          items: [
            { id: 'ec1', text: 'Radiación solar, agua del arroyo y temperatura', answer: 'Factor Abiótico' },
            { id: 'ec2', text: 'Totora y algas verdes que realizan fotosíntesis', answer: 'Productor (Autótrofo)' },
            { id: 'ec3', text: 'Zorro gris y garza que se alimentan de otros organismos', answer: 'Consumidor (Heterótrofo)' },
            { id: 'ec4', text: 'Hongos y bacterias del suelo que reciclan restos orgánicos', answer: 'Descomponedor' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Componentes de la red trófica identificados.'
      },
      {
        id: 'cn6_m2', order: 2, areaId: 'naturales', eje: 'Seres vivos y ecosistemas', ap: 'AP CN 1–3',
        pci: 'PCI 6.º · Seres vivos como sistemas abiertos e intercambio de materia y energía',
        title: '2. Seres Vivos como Sistemas Abiertos',
        narrative: 'Explica por qué los organismos de la reserva necesitan intercambiar continuamente materia y energía con su ambiente.',
        requiredTool: 'lupa_eco6',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 2, z: 10, itemId: 'sensor_aire6', label: 'Sensor Atmosférico', clue: 'Un sistema abierto intercambia tanto materia (agua, gases, alimento) como energía con el entorno.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Si se cierra totalmente un frasco sin luz ni aire, los organismos no reciben energía ni gases para sostenerse.'],
        data: {
          passage: 'En el laboratorio observan una planta en maceta: incorpora agua y sales por la raíz, dióxido de carbono por las hojas, capta energía luminosa del sol y libera oxígeno y vapor de agua al ambiente.',
          literalPrompt: '¿Qué evidencia muestra que la planta funciona como un sistema abierto?',
          evidenceOptions: [
            'Permanece completamente aislada sin recibir ni liberar nada.',
            'Incorpora agua, gases y energía solar del entorno y libera oxígeno y vapor de agua.',
            'Solo intercambia piedras sólidas con el cielo.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿En qué se diferencia la nutrición autótrofa de la heterótrofa?',
          inferentialOptions: [
            'Los autótrofos elaboran materia orgánica usando energía solar y sustancias inorgánicas; los heterótrofos incorporan alimento ya elaborado.',
            'Los heterótrofos realizan fotosíntesis de noche.',
            'No hay diferencia entre ambos.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Modelo de sistema abierto comprendido.'
      },
      {
        id: 'cn6_m3', order: 3, areaId: 'naturales', eje: 'Seres vivos y ecosistemas', ap: 'AP CN 1–3',
        pci: 'PCI 6.º · Alteración de tramas tróficas, degradación y desarrollo sustentable',
        title: '3. Equilibrio en la Trama Trófica',
        narrative: 'Evalúa qué ocurre en una cadena alimentaria cuando se introduce o desaparece una especie clave y elige una solución sustentable.',
        requiredTool: 'lupa_eco6',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'sensor_aire6', label: 'Sensor Atmosférico', clue: 'El desarrollo sustentable satisface las necesidades actuales sin agotar los ecosistemas futuros.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Sin depredadores naturales, los herbívoros crecen sin control y consumen en exceso la vegetación.'],
        data: {
          passage: 'En una zona del valle disminuyeron drásticamente las aves rapaces (depredadores) por uso de cebos tóxicos. Al año siguiente, aumentó en exceso la población de roedores y se redujo la cobertura vegetal de pastizales.',
          literalPrompt: '¿Cuál fue el efecto directo de la desaparición del depredador en la trama trófica?',
          evidenceOptions: [
            'Desapareció la luz solar.',
            'Se multiplicaron los roedores herbívoros y disminuyeron los pastizales productores.',
            'Las plantas crecieron diez veces más rápido.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué medida responde al criterio de desarrollo sustentable?',
          inferentialOptions: [
            'Proteger el hábitat de las aves rapaces, eliminar cebos tóxicos y manejar la vegetación sin agotar el suelo.',
            'Aplicar más veneno químico sobre todo el valle.',
            'Secar el humedal cercano.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Plan de recuperación de trama trófica aprobado.'
      },
      {
        id: 'cn6_m4', order: 4, areaId: 'naturales', eje: 'Materia y materiales', ap: 'AP CN 4–5',
        pci: 'PCI 6.º · Estados de agregación y modelo cinético-corpuscular',
        title: '4. Partículas y Estados de la Materia',
        narrative: 'Interpreta cómo se comportan las partículas en los estados sólido, líquido y gaseoso según el modelo cinético-corpuscular.',
        requiredTool: 'lupa_eco6',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['En sólidos las partículas vibran muy juntas; en líquidos se deslizan; en gases se mueven rápido y chocan ocupando todo el recipiente.'],
        data: {
          instruction: 'Relaciona cada comportamiento de las partículas con su estado o cambio de estado:',
          categories: ['Estado Sólido', 'Estado Líquido', 'Estado Gaseoso', 'Fusión / Vaporización'],
          items: [
            { id: 'mc1', text: 'Partículas muy juntas y ordenadas que solo vibran en su lugar (forma propia)', answer: 'Estado Sólido' },
            { id: 'mc2', text: 'Partículas cercanas que pueden deslizarse unas sobre otras adaptándose al recipiente', answer: 'Estado Líquido' },
            { id: 'mc3', text: 'Partículas muy separadas y en movimiento rápido que ocupan todo el volumen disponible', answer: 'Estado Gaseoso' },
            { id: 'mc4', text: 'Al entregar calor, las partículas aumentan su movimiento y vencen fuerzas de atracción', answer: 'Fusión / Vaporización' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Modelo cinético-corpuscular calibrado.'
      },
      {
        id: 'cn6_m5', order: 5, areaId: 'naturales', eje: 'Materia y materiales', ap: 'AP CN 4–5',
        pci: 'PCI 6.º · Corrosión, combustión y protección de materiales',
        title: '5. Protección contra la Corrosión',
        narrative: 'Analiza por qué se oxidan las estructuras metálicas expuestas a la humedad y elige la protección adecuada.',
        requiredTool: 'lupa_eco6',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La corrosión del hierro requiere contacto con oxígeno y humedad; una barrera impermeable impide ese contacto.'],
        data: {
          passage: 'Las vigas de hierro del puente antiguo presentan óxido rojizo en las zonas húmedas sin cobertura, mientras que las vigas recubiertas con pintura anticorrosiva o galvanizado siguen intactas.',
          literalPrompt: 'Según el modelo corpuscular, ¿qué ocurre durante la corrosión del hierro?',
          evidenceOptions: [
            'Las partículas de hierro se evaporan por el frío.',
            'Las partículas superficiales del hierro reaccionan con oxígeno y agua formando óxido que debilita el metal.',
            'El hierro se transforma en vidrio transparente.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cómo protege la pintura anticorrosiva o el esmalte a la estructura?',
          inferentialOptions: [
            'Actúa como barrera física que evita el contacto directo del metal con el oxígeno y la humedad.',
            'Calienta el metal hasta fundirlo.',
            'Aumenta la cantidad de agua sobre el hierro.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Estructuras metálicas protegidas.'
      },
      {
        id: 'cn6_m6', order: 6, areaId: 'naturales', eje: 'Materia y materiales', ap: 'AP CN 4–5',
        pci: 'PCI 6.º · Propiedades del aire y otros gases',
        title: '6. Propiedades del Aire y los Gases',
        narrative: 'Comprueba experimentalmente que el aire ocupa espacio, tiene masa, ejerce presión y puede comprimirse.',
        requiredTool: 'lupa_eco6',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Al tapar una jeringa sin aguja y empujar el émbolo, el volumen del aire disminuye porque los gases son compresibles.'],
        data: {
          instruction: 'Relaciona cada observación de laboratorio con la propiedad de los gases que demuestra:',
          categories: ['Tiene masa', 'Ocupa un lugar en el espacio', 'Es compresible', 'Se expande y ejerce presión'],
          items: [
            { id: 'ga1', text: 'Un globo inflado inclina ligeramente la balanza frente a uno desinflado', answer: 'Tiene masa' },
            { id: 'ga2', text: 'Al sumergir un vaso invertido verticalmente en agua, el agua no entra hasta el fondo', answer: 'Ocupa un lugar en el espacio' },
            { id: 'ga3', text: 'Al presionar una jeringa tapada, el aire reduce su volumen hasta cierto punto', answer: 'Es compresible' },
            { id: 'ga4', text: 'Al inflar un neumático, el aire empuja uniformemente todas las paredes internas', answer: 'Se expande y ejerce presión' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Propiedades del aire verificadas.'
      },
      {
        id: 'cn6_m7', order: 7, areaId: 'naturales', eje: 'Energía y calor', ap: 'AP CN 6–7',
        pci: 'PCI 6.º · Fuentes de energía, clases y energías alternativas',
        title: '7. Fuentes de Energía Alternativas',
        narrative: 'Fabrica el Kit de Energía, Calor y Clima y clasifica las fuentes renovables y limpias para abastecer la estación.',
        requiredTool: 'kit_energia6',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La energía eólica, solar e hidráulica se renuevan en ciclos naturales continuos; el carbón y el gas natural son combustibles fósiles no renovables.'],
        data: {
          instruction: 'Clasifica cada fuente energética:',
          categories: ['Renovable · Solar', 'Renovable · Eólica', 'Renovable · Hidráulica', 'No renovable · Fósil'],
          items: [
            { id: 'en1', text: 'Paneles fotovoltaicos que transforman la luz del sol en electricidad', answer: 'Renovable · Solar' },
            { id: 'en2', text: 'Aerogeneradores impulsados por la fuerza del viento', answer: 'Renovable · Eólica' },
            { id: 'en3', text: 'Turbinas movidas por la caída controlada del agua de un río', answer: 'Renovable · Hidráulica' },
            { id: 'en4', text: 'Generador térmico alimentado por carbón mineral o gas natural', answer: 'No renovable · Fósil' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Matriz energética alternativa seleccionada.'
      },
      {
        id: 'cn6_m8', order: 8, areaId: 'naturales', eje: 'Energía y calor', ap: 'AP CN 6–7',
        pci: 'PCI 6.º · Electricidad, circuitos simples, transformación y conservación',
        title: '8. Circuito Eléctrico de la Estación',
        narrative: 'Ordena el recorrido de la corriente en un circuito eléctrico cerrado simple y sus transformaciones de energía.',
        requiredTool: 'kit_energia6',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Para que encienda la lámpara, el circuito debe ser un camino cerrado: fuente → conductor → interruptor cerrado → receptor → regreso a la fuente.'],
        data: {
          instruction: 'Ordena los elementos del recorrido cerrado en un circuito eléctrico simple (1 a 4):',
          steps: [
            { id: 'ci1', text: 'Fuente de energía (pila o panel solar) que aporta diferencia de potencial', correctOrder: 1 },
            { id: 'ci2', text: 'Cable conductor de cobre e interruptor en posición cerrada para permitir el paso', correctOrder: 2 },
            { id: 'ci3', text: 'Receptor (lámpara LED o timbre) que transforma energía eléctrica en luz o sonido', correctOrder: 3 },
            { id: 'ci4', text: 'Cable de retorno hacia el polo opuesto cerrando el circuito continuo', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Circuito eléctrico cerrado funcionando.'
      },
      {
        id: 'cn6_m9', order: 9, areaId: 'naturales', eje: 'Energía y calor', ap: 'AP CN 6–7',
        pci: 'PCI 6.º · Calor y formas de transferencia: conducción, convección y radiación',
        title: '9. Conducción, Convección y Radiación',
        narrative: 'Distingue cómo se transfiere el calor en la cocina solar y los termotanques de la estación.',
        requiredTool: 'kit_energia6',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Conducción: contacto directo entre sólidos. Convección: ascenso de fluido caliente y descenso de frío. Radiación: viaja sin necesitar medio material (ej. luz solar).'],
        data: {
          instruction: 'Identifica la forma principal de transferencia de calor en cada caso:',
          categories: ['Conducción', 'Convección', 'Radiación'],
          items: [
            { id: 'tr1', text: 'Una cuchara metálica se calienta en el mango al tocar la olla caliente', answer: 'Conducción' },
            { id: 'tr2', text: 'El agua caliente del fondo de la pava sube mientras el agua fría desciende', answer: 'Convección' },
            { id: 'tr3', text: 'El calor del Sol llega a la Tierra atravesando el espacio vacío', answer: 'Radiación' },
            { id: 'tr4', text: 'El aire tibio de una estufa sube hacia el techo generando corrientes circulares', answer: 'Convección' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Transferencia térmica dominada.'
      },
      {
        id: 'cn6_m10', order: 10, areaId: 'naturales', eje: 'Tierra, atmósfera y clima', ap: 'AP CN 8–9',
        pci: 'PCI 6.º · Atmósfera, contaminantes y diferencia entre clima y tiempo atmosférico',
        title: '10. Observatorio de Atmósfera y Clima',
        narrative: 'Interpreta los boletines meteorológicos distinguiendo tiempo atmosférico de clima y protegiendo la atmósfera.',
        requiredTool: 'kit_energia6',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El tiempo atmosférico describe las condiciones de un día o semana; el clima es el promedio estadístico de al menos 30 años en una región.'],
        data: {
          passage: 'Registro 1: “Hoy en Mendoza la tarde está nublada, con viento Zonda y 28 °C.” — Registro 2: “Según promedios de 40 años, esta región andina tiene un clima árido de veranos cálidos e inviernos secos.”',
          literalPrompt: '¿Qué diferencia existe entre ambos registros meteorológicos?',
          evidenceOptions: [
            'El Registro 1 describe el tiempo atmosférico del día y el Registro 2 caracteriza el clima de la región a largo plazo.',
            'Ambos hablan únicamente de la lluvia de mañana.',
            'El clima cambia cada dos horas y el tiempo dura 40 años.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué la atmósfera es un recurso natural indispensable que requiere control de contaminantes?',
          inferentialOptions: [
            'Porque provee oxígeno, regula la temperatura, filtra radiación nociva y participa en el ciclo del agua.',
            'Porque bloquea completamente la luz solar.',
            'Porque impide la existencia de nubes.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 190,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Naturales de 6.º grado!'
      }
    ]
  },

  {
    id: 'sociales',
    gradeId: '6to',
    name: 'Ciencias Sociales',
    worldTitle: 'Estación Ferrocarril y Cartografía',
    subtitle: 'Riesgos naturales, organización territorial, Estado 1853–1930 y derechos',
    accent: '#0D9488',
    accentSoft: 'rgba(13, 148, 136, 0.14)',
    biome: {
      skyColor: 0x99d5c9,
      fogColor: 0xaadbd2,
      groundTop: '#7ca982',
      groundSide: '#7f5a3f',
      rock: '#8d7b68',
      accentBlock: '#0d9488',
      water: '#1e6091',
      treeLeaf: '#588157',
      treeTrunk: '#6c584c',
      seed: 1406
    },
    toolCatalog: {
      brujula_6: {
        id: 'brujula_6',
        name: 'Brújula Cartográfica 6.º',
        icon: 'compass',
        recipe: { carta_6: 2, sello_patria6: 1 },
        description: 'Lee mapas de riesgos sísmicos/hídricos y analiza territorios y ferrocarriles.'
      },
      cronometro_6: {
        id: 'cronometro_6',
        name: 'Cronómetro Histórico 1853–1930',
        icon: 'scroll',
        recipe: { sello_patria6: 2 },
        description: 'Ordena procesos del Estado nacional, sociedad aluvional y garantías constitucionales.'
      }
    },
    missions: [
      {
        id: 'cs6_m1', order: 1, areaId: 'sociales', eje: 'Espacio geográfico y riesgos', ap: 'AP CS 1–2',
        pci: 'PCI 6.º · Riesgos sísmicos y de inundaciones en Argentina y Mendoza',
        title: '1. Mapa de Riesgos en Mendoza',
        narrative: 'Recoge cartas y sellos del valle para fabricar la Brújula Cartográfica 6.º y planifica rutas seguras frente a sismos e inundaciones aluvionales.',
        requiredTool: 'brujula_6',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 6, itemId: 'carta_6', label: 'Carta Geográfica', clue: 'Mendoza se ubica en zona sísmica por el choque entre las placas de Nazca y Sudamericana.' },
          { x: 5, z: 9, itemId: 'carta_6', label: 'Carta Geográfica', clue: 'Las construcciones sismorresistentes y no edificar en cauces secos (zanjones) reducen desastres.' },
          { x: -8, z: -7, itemId: 'sello_patria6', label: 'Sello Institucional', clue: 'Un riesgo natural se transforma en desastre cuando hay vulnerabilidad social y falta prevención.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['En el mapa de riesgo aluvional, las zonas seguras están fuera del cauce de zanjones y cuentan con construcciones sismorresistentes.'],
        data: {
          passage: 'Carta de Defensa Civil: “El sector este se halla junto a un zanjón aluvional que se inunda con tormentas de verano. El sector alto norte posee suelo firme, construcciones sismorresistentes y punto de encuentro señalizado.”',
          literalPrompt: 'Según la leyenda del mapa, ¿dónde conviene ubicar el refugio comunitario?',
          evidenceOptions: [
            'En el lecho del zanjón aluvional porque está libre de árboles.',
            'En el sector alto norte con suelo firme, normas sismorresistentes y punto de encuentro.',
            'Sobre una ladera inestable sin salidas.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la prevención territorial reduce el impacto de sismos e inundaciones?',
          inferentialOptions: [
            'Porque aunque no evita los fenómenos naturales, disminuye la vulnerabilidad de las personas y viviendas.',
            'Porque detiene el movimiento de las placas tectónicas.',
            'Porque elimina las tormentas de verano.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Plan de rutas seguras y prevención aprobado.'
      },
      {
        id: 'cs6_m2', order: 2, areaId: 'sociales', eje: 'Espacio geográfico y riesgos', ap: 'AP CS 1–2, 8–9',
        pci: 'PCI 6.º · Organización político-territorial de América, Argentina y Mendoza',
        title: '2. Niveles del Territorio y Gobierno',
        narrative: 'Distingue las escalas político-territoriales desde América del Sur y la Nación Argentina hasta la provincia de Mendoza y sus municipios.',
        requiredTool: 'brujula_6',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 9, z: -2, itemId: 'sello_patria6', label: 'Sello Institucional', clue: 'Argentina es un Estado federal organizado en 23 provincias y la Ciudad Autónoma de Buenos Aires.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Las rutas y relaciones internacionales corresponden al nivel Nacional; el alumbrado y plazas vecinales al nivel Municipal.'],
        data: {
          instruction: 'Ubica cada competencia o unidad en la escala político-territorial correspondiente:',
          categories: ['Nivel Internacional / América', 'Nivel Nacional (Argentina)', 'Nivel Provincial (Mendoza)', 'Nivel Municipal / Departamento'],
          items: [
            { id: 'nv1', text: 'Integración regional y acuerdos fronterizos entre países de América del Sur', answer: 'Nivel Internacional / América' },
            { id: 'nv2', text: 'Constitución Nacional, defensa exterior, aduanas y moneda nacional', answer: 'Nivel Nacional (Argentina)' },
            { id: 'nv3', text: 'Constitución de Mendoza, escuelas provinciales y administración hídrica de sus ríos', answer: 'Nivel Provincial (Mendoza)' },
            { id: 'nv4', text: 'Alumbrado público, recolección de residuos y ordenanzas urbanas del departamento', answer: 'Nivel Municipal / Departamento' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Organización político-territorial verificada.'
      },
      {
        id: 'cs6_m3', order: 3, areaId: 'sociales', eje: 'Transformaciones territoriales y población', ap: 'AP CS 3',
        pci: 'PCI 6.º · Inmigración europea, ferrocarril y modelo agroexportador',
        title: '3. El Ferrocarril y el Modelo Agroexportador',
        narrative: 'Analiza cómo el tendido ferroviario y la inmigración transformaron la producción y distribución de la población en Argentina y Mendoza.',
        requiredTool: 'brujula_6',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'sello_patria6', label: 'Sello Institucional', clue: 'El ferrocarril conectó las zonas productivas pampeanas y cuyanas con los puertos exportadores.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['En Mendoza, la llegada del ferrocarril en 1885 impulsó la vitivinicultura moderna y atrajo trabajadores inmigrantes.'],
        data: {
          passage: 'Crónica de 1890: “Con la llegada del ferrocarril a Mendoza se acortó el viaje de semanas a menos de dos días hacia el puerto de Buenos Aires. Bodegas y colonias crecieron junto a las estaciones y miles de inmigrantes europeos se sumaron al trabajo agrícola y ferroviario.”',
          literalPrompt: '¿Qué transformación territorial produjo el ferrocarril según la fuente?',
          evidenceOptions: [
            'Aisló completamente a las provincias cuyanas.',
            'Conectó rápidamente las regiones productivas con los puertos y concentró población junto a las estaciones.',
            'Reemplazó todos los cultivos por pesca marítima.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué se llamó "modelo agroexportador" a la economía argentina de ese período?',
          inferentialOptions: [
            'Porque se basaba en exportar materias primas agrícolas y ganaderas e importar bienes manufacturados.',
            'Porque prohibía el comercio con otros países.',
            'Porque exportaba únicamente computadoras.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Mapa ferroviario y agroexportador analizado.'
      },
      {
        id: 'cs6_m4', order: 4, areaId: 'sociales', eje: 'Transformaciones territoriales y población', ap: 'AP CS 3',
        pci: 'PCI 6.º · Expulsión de pueblos indígenas y estructura rural en el sur mendocino',
        title: '4. Territorio y Pueblos Originarios en el Sur',
        narrative: 'Contrasta fuentes históricas para comprender las consecuencias del avance estatal, el acaparamiento de tierras y el desplazamiento indígena.',
        requiredTool: 'brujula_6',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El avance militar hacia la frontera sur entregó grandes extensiones de tierra a pocos propietarios y expulsó comunidades originarias de sus territorios.'],
        data: {
          passage: 'Documento histórico: “A fines del siglo XIX, tras las campañas militares sobre la frontera sur de Mendoza y la Patagonia, extensas tierras fueron distribuidas entre grandes propietarios, desplazando a comunidades indígenas hacia zonas marginales o trabajos precarios.”',
          literalPrompt: '¿Qué consecuencia territorial y social describe el documento?',
          evidenceOptions: [
            'La concentración de tierras en grandes propietarios y la expulsión o desplazamiento de pueblos indígenas.',
            'El reparto igualitario de tierras a las comunidades originarias.',
            'La desaparición del riego en el norte del país.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué es necesario contrastar fuentes oficiales con testimonios de distintos actores sociales?',
          inferentialOptions: [
            'Para comprender de forma crítica quiénes se beneficiaron y qué derechos fueron vulnerados en el proceso histórico.',
            'Para quedarse con una sola opinión sin evidencias.',
            'Para evitar leer mapas históricos.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 170,
        unlockMessage: 'Análisis crítico de fuentes completado.'
      },
      {
        id: 'cs6_m5', order: 5, areaId: 'sociales', eje: 'Estado nacional y sociedad (1853–1930)', ap: 'AP CS 4, 6–7',
        pci: 'PCI 6.º · Organización del Estado nacional, sociedad aluvional, democracia y crisis de 1929',
        title: '5. Línea de Tiempo: 1853 a 1930',
        narrative: 'Fabrica el Cronómetro Histórico 1853–1930 y ordena los hitos fundamentales de la construcción del Estado nacional argentino.',
        requiredTool: 'cronometro_6',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['1853: Constitución Nacional → 1880: consolidación del Estado y modelo agroexportador → 1912: Ley Sáenz Peña → 1929: crisis económica mundial.'],
        data: {
          instruction: 'Ordena cronológicamente los procesos históricos desde 1853 (1) hasta 1930 (4):',
          steps: [
            { id: 'hs1', text: '1853–1860 · Sanción de la Constitución Nacional y acuerdos para organizar el Estado', correctOrder: 1 },
            { id: 'hs2', text: '1880–1900 · Consolidación del Estado nacional, gran inmigración europea y auge agroexportador', correctOrder: 2 },
            { id: 'hs3', text: '1912–1916 · Ley Sáenz Peña (voto secreto, universal masculino y obligatorio) y ampliación democrática', correctOrder: 3 },
            { id: 'hs4', text: '1929–1930 · Crisis económica mundial de 1929, caída de exportaciones y golpe institucional de 1930', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Línea de tiempo 1853–1930 reconstruida.'
      },
      {
        id: 'cs6_m6', order: 6, areaId: 'sociales', eje: 'Estado nacional y sociedad (1853–1930)', ap: 'AP CS 4, 6–7',
        pci: 'PCI 6.º · Sociedad aluvional y cambios demográficos y culturales',
        title: '6. La Sociedad Aluvional',
        narrative: 'Identifica los aportes culturales, espacios de encuentro y transformaciones sociales de la inmigración masiva de fines del siglo XIX y comienzos del XX.',
        requiredTool: 'cronometro_6',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La escuela pública (Ley 1420), los conventillos urbanos y los sindicatos mutuales fueron instituciones clave de la sociedad aluvional.'],
        data: {
          instruction: 'Relaciona cada concepto con su papel en la sociedad aluvional:',
          categories: ['Vivienda urbana popular', 'Integración educativa', 'Organización laboral', 'Transformación demográfica'],
          items: [
            { id: 'sa1', text: 'Conventillos cercanos a puertos y fábricas donde convivían familias de distintos orígenes', answer: 'Vivienda urbana popular' },
            { id: 'sa2', text: 'Ley 1420 de educación común, gratuita y obligatoria', answer: 'Integración educativa' },
            { id: 'sa3', text: 'Sociedades de socorros mutuos y primeros sindicatos obreros', answer: 'Organización laboral' },
            { id: 'sa4', text: 'Crecimiento rápido de las ciudades como Buenos Aires y Rosario por migración externa e interna', answer: 'Transformación demográfica' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Sociedad aluvional caracterizada.'
      },
      {
        id: 'cs6_m7', order: 7, areaId: 'sociales', eje: 'Estado nacional y sociedad (1853–1930)', ap: 'AP CS 6–7',
        pci: 'PCI 6.º · Régimen oligárquico, cuestionamientos y ampliación democrática',
        title: '7. Del Régimen Oligárquico al Voto Secreto',
        narrative: 'Compara el sistema político oligárquico basado en el fraude electoral con las reformas democráticas de 1912.',
        requiredTool: 'cronometro_6',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Antes de 1912, el voto cantado permitía presiones y fraudes; el voto secreto garantizó la libertad de elección (aunque aún excluía a las mujeres hasta 1947).'],
        data: {
          passage: '“Durante el régimen oligárquico, un grupo reducido concentraba el poder mediante elecciones con voto cantado y fraude. Tras reclamos cívicos y obreros, en 1912 se sancionó la Ley Sáenz Peña que estableció el voto secreto, obligatorio y con padrón militar para varones mayores de 18 años.”',
          literalPrompt: '¿Qué cambió concretamente la Ley Sáenz Peña de 1912 respecto al régimen oligárquico?',
          evidenceOptions: [
            'Eliminó el voto secreto y mantuvo el voto cantado.',
            'Instauró el voto secreto y obligatorio reduciendo el fraude en los comicios.',
            'Otorgó el derecho al voto a las mujeres en 1912.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué se habla de "ampliación democrática" y no de democracia plena aún en 1912?',
          inferentialOptions: [
            'Porque si bien permitió la alternancia política, las mujeres y otros grupos siguieron excluidos del sufragio por décadas.',
            'Porque ningún ciudadano podía votar.',
            'Porque solo votaban menores de 10 años.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Transición democrática analizada.'
      },
      {
        id: 'cs6_m8', order: 8, areaId: 'sociales', eje: 'Estado nacional y sociedad (1853–1930)', ap: 'AP CS 7',
        pci: 'PCI 6.º · Economías primario-exportadoras y crisis mundial de 1929',
        title: '8. Impacto de la Crisis de 1929',
        narrative: 'Explica por qué el derrumbe económico mundial de 1929 afectó severamente a las economías exportadoras de materias primas.',
        requiredTool: 'cronometro_6',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Al caer las compras de los países industriales, bajaron los precios de granos y carnes, generando desempleo y menor recaudación.'],
        data: {
          passage: '“En 1929 estalló una profunda crisis financiera mundial. Los países compradores redujeron drásticamente sus importaciones de alimentos y materias primas, desplomando los precios internacionales y cortando el ingreso de divisas a la Argentina.”',
          literalPrompt: '¿Cómo afectó la crisis de 1929 a la economía primario-exportadora?',
          evidenceOptions: [
            'Se duplicaron las exportaciones de granos sin problemas.',
            'Cayeron las ventas y los precios de materias primas exportadas y disminuyeron los ingresos del país.',
            'Se cerró únicamente el comercio dentro de una sola ciudad.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué debilidad del modelo agroexportador quedó expuesta con esa crisis?',
          inferentialOptions: [
            'La alta dependencia de las compras e inversiones de pocos países extranjeros.',
            'El exceso de fábricas tecnológicas propias.',
            'La falta de ferrocarriles en Buenos Aires.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Relación entre economía mundial y local explicada.'
      },
      {
        id: 'cs6_m9', order: 9, areaId: 'sociales', eje: 'Constitución, derechos y ciudadanía', ap: 'AP CS 8–9',
        pci: 'PCI 6.º · Constituciones nacional y provincial, garantías y DUDH',
        title: '9. Garantías Constitucionales y DUDH',
        narrative: 'Relaciona derechos y garantías de la Constitución Nacional, la Constitución de Mendoza y la Declaración Universal de los Derechos Humanos.',
        requiredTool: 'cronometro_6',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Las garantías constitucionales son herramientas concretas (como el habeas corpus o el amparo) para defender derechos amenazados.'],
        data: {
          instruction: 'Clasifica cada derecho o instrumento institucional:',
          categories: ['Derecho Civil / Libertad', 'Derecho Social', 'Garantía Constitucional', 'Principio de la DUDH'],
          items: [
            { id: 'dd1', text: 'Libertad de expresión, de transitar y de profesar creencias', answer: 'Derecho Civil / Libertad' },
            { id: 'dd2', text: 'Derecho a la educación, la salud, la vivienda y condiciones dignas de trabajo', answer: 'Derecho Social' },
            { id: 'dd3', text: 'Recurso de amparo o habeas corpus para proteger derechos de forma rápida ante un juez', answer: 'Garantía Constitucional' },
            { id: 'dd4', text: 'Todos los seres humanos nacen libres e iguales en dignidad y derechos sin distinción', answer: 'Principio de la DUDH' }
          ]
        },
        rewardXp: 170,
        unlockMessage: 'Garantías constitucionales y DUDH clasificadas.'
      },
      {
        id: 'cs6_m10', order: 10, areaId: 'sociales', eje: 'Constitución, derechos y ciudadanía', ap: 'AP CS 8–9',
        pci: 'PCI 6.º · Derechos de minorías, diversidad cultural y responsabilidad estatal',
        title: '10. Derechos de Minorías y Rol del Estado',
        narrative: 'Evalúa la responsabilidad del Estado para garantizar igualdad real y proteger a minorías frente a la discriminación.',
        requiredTool: 'cronometro_6',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El Estado no solo debe abstenerse de discriminar: debe implementar políticas activas de protección y acceso igualitario.'],
        data: {
          passage: 'Situación ficticia: “Un grupo de familias recién llegadas a una localidad solicita que la escuela publique los avisos de inscripción en lectura accesible y sin exigir requisitos arbitrarios que excluyan a las minorías lingüísticas.”',
          literalPrompt: '¿Qué responsabilidad tiene el Estado ante este pedido?',
          evidenceOptions: [
            'Garantizar el acceso educativo sin discriminación y facilitar la comunicación accesible.',
            'Rechazar la inscripción por hablar otra lengua materna.',
            'Cobrar un arancel especial a quienes vengan de otra región.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué la Constitución y los tratados protegen especialmente los derechos de las minorías?',
          inferentialOptions: [
            'Para asegurar que ninguna mayoría circunstancial vulnere la dignidad e igualdad de grupos con menor representación.',
            'Para otorgar privilegios exclusivos por encima de la ley.',
            'Para suprimir las escuelas públicas.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 190,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Sociales de 6.º grado!'
      }
    ]
  },

  {
    id: 'etica',
    gradeId: '6to',
    name: 'Formación Ética y Ciudadana',
    worldTitle: 'Ágora de la Convivencia y Derechos',
    subtitle: 'Dilemas éticos, identidades y afectividad (ESI), normas y ciudadanía digital',
    accent: '#7C3AED',
    accentSoft: 'rgba(124, 58, 237, 0.14)',
    biome: {
      skyColor: 0xc7d2fe,
      fogColor: 0xc7d2fe,
      groundTop: '#6b9080',
      groundSide: '#7f6a58',
      rock: '#8d99ae',
      accentBlock: '#7c3aed',
      water: '#3b82f6',
      treeLeaf: '#4f772d',
      treeTrunk: '#5e503f',
      seed: 1506
    },
    toolCatalog: {
      linterna_etica6: {
        id: 'linterna_etica6',
        name: 'Linterna de Diálogo Ético 6.º',
        icon: 'compass',
        recipe: { carta_dialogo6: 2, sello_ciudadano6: 1 },
        description: 'Analiza dilemas escolares, escucha respetuosa, diversidad y prejuicios.'
      },
      sello_ciudadano_6: {
        id: 'sello_ciudadano_6',
        name: 'Sello de Ciudadanía y Participación',
        icon: 'shield',
        recipe: { sello_ciudadano6: 2 },
        description: 'Verifica tipos de normas, división de poderes, participación 1994 y ciudadanía digital.'
      }
    },
    missions: [
      {
        id: 'fec6_m1', order: 1, areaId: 'etica', eje: 'Reflexión ética y conflictos', ap: 'AP FEC 1, 4',
        pci: 'PCI 6.º · Diálogo argumentativo, justicia, igualdad y paz ante conflictos',
        title: '1. Acuerdos Justos en el Ágora',
        narrative: 'Recoge cartas de diálogo y sellos para fabricar la Linterna de Diálogo Ético 6.º y construye un acuerdo escolar basado en justicia y escucha.',
        requiredTool: 'linterna_etica6',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'carta_dialogo6', label: 'Carta de Diálogo', clue: 'El diálogo argumentativo escucha distintas perspectivas y busca razones justas, no imponerse.' },
          { x: 5, z: -9, itemId: 'carta_dialogo6', label: 'Carta de Diálogo', clue: 'La paz activa se construye corrigiendo injusticias y desigualdades.' },
          { x: -8, z: 7, itemId: 'sello_ciudadano6', label: 'Sello Ciudadano', clue: 'Un acuerdo justo cuida los derechos de todos los participantes.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Revisa si la solución incluye escuchar a todas las partes y repartir turnos de manera equitativa.'],
        data: {
          passage: 'Dilema ficticio: “En la huerta comunitaria, dos cursos necesitan el único carro de herramientas al mismo tiempo para terminar un proyecto antes del viernes. Un grupo propone acapararlo todo el día; el otro sugiere conversar y organizar turnos equivalentes.”',
          literalPrompt: '¿Qué alternativa aplica el diálogo argumentativo y la justicia en el conflicto?',
          evidenceOptions: [
            'Esconder el carro de herramientas para evitar discutir.',
            'Acordar horarios equitativos explicando las necesidades de cada proyecto y cuidando el material común.',
            'Permitir que use el carro solo quien grite más fuerte.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la apertura a puntos de vista diversos fortalece la convivencia?',
          inferentialOptions: [
            'Porque permite comprender necesidades distintas y encontrar soluciones pacíficas y duraderas.',
            'Porque obliga a todos a pensar exactamente igual.',
            'Porque elimina cualquier norma de cuidado.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Acuerdo dialógico alcanzado en el Ágora.'
      },
      {
        id: 'fec6_m2', order: 2, areaId: 'etica', eje: 'Reflexión ética y conflictos', ap: 'AP FEC 1, 4',
        pci: 'PCI 6.º · Deberes, valores e intereses; acción condicionada pero libre; motivos, medios y fines',
        title: '2. Motivos, Medios y Responsabilidad',
        narrative: 'Distingue en nuestras acciones éticas qué son los motivos, los medios, los fines y por qué somos responsables aun estando condicionados.',
        requiredTool: 'linterna_etica6',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 10, z: 2, itemId: 'sello_ciudadano6', label: 'Sello Ciudadano', clue: 'Un buen fin no justifica usar medios injustos o que dañen la dignidad de otros.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['El motivo es lo que impulsa la acción; el medio es cómo se realiza; el fin es lo que se busca lograr; la consecuencia es lo que resulta realmente.'],
        data: {
          instruction: 'Identifica cada componente de la acción ética en el caso ficticio de una colecta solidaria:',
          categories: ['Motivo', 'Medio ético', 'Fin buscado', 'Resultado / Responsabilidad'],
          items: [
            { id: 'ac1', text: 'Preocupación por ayudar a equipar la biblioteca vecinal tras una lluvia', answer: 'Motivo' },
            { id: 'ac2', text: 'Organizar una feria de libros usados transparente y con registro público', answer: 'Medio ético' },
            { id: 'ac3', text: 'Reunir libros y materiales de lectura para toda la comunidad', answer: 'Fin buscado' },
            { id: 'ac4', text: 'Evaluar si la feria cumplió lo prometido y rendir cuentas claras', answer: 'Resultado / Responsabilidad' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Elementos de la acción ética diferenciados.'
      },
      {
        id: 'fec6_m3', order: 3, areaId: 'etica', eje: 'Identidades, sentimientos y diversidad', ap: 'AP FEC 2 · Eje ESI',
        pci: 'PCI 6.º · Expresar sentimientos con respeto y escucha empática (sin exposición personal)',
        title: '3. Escucha Respetuosa y Afectividad',
        narrative: 'Analiza una situación escolar ficticia para elegir formas asertivas de expresar desacuerdos y cuidar los sentimientos sin herir.',
        requiredTool: 'linterna_etica6',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'sello_ciudadano6', label: 'Sello Ciudadano', clue: 'Expresar cómo nos hace sentir una situación en primera persona facilita el entendimiento sin atacar.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Comunicar sentimientos con respeto evita burlas o descalificaciones y abre la posibilidad de pedir disculpas o acordar límites.'],
        data: {
          passage: 'Situación ficticia: “Durante un ensayo de teatro escolar, Lucas se siente incómodo cuando un compañero repite una broma sobre su voz. Lucas quiere frenar la situación sin insultar ni encerrarse en silencio.”',
          literalPrompt: '¿Qué respuesta expresa sus sentimientos con respeto y firmeza?',
          evidenceOptions: [
            'Responder con un apodo ofensivo hacia el compañero.',
            'Decir con calma: “Me incomoda esa broma cuando ensayo; prefiero que nos concentremos en la escena.”',
            'Abandonar el grupo sin explicar nada ni avisar a nadie.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué actitud corresponde a quien escucha ese mensaje de manera respetuosa?',
          inferentialOptions: [
            'Escuchar sin burlarse, reconocer el límite planteado y modificar la conducta para cuidar el vínculo.',
            'Repetir la broma más fuerte frente al grupo.',
            'Decir que las emociones de los demás no importan.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Comunicación afectiva y respetuosa validada.'
      },
      {
        id: 'fec6_m4', order: 4, areaId: 'etica', eje: 'Identidades, sentimientos y diversidad', ap: 'AP FEC 2',
        pci: 'PCI 6.º · Preexistencia de pueblos originarios y respeto por proyectos de vida',
        title: '4. Identidades y Pueblos Originarios',
        narrative: 'Reconoce el valor de las identidades culturales, lenguas y memorias originarias preexistentes en nuestra sociedad actual.',
        requiredTool: 'linterna_etica6',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La Constitución Nacional reconoce la preexistencia étnica y cultural de los pueblos indígenas argentinos y el respeto a su identidad.'],
        data: {
          passage: '“En el proyecto de historia barrial, las estudiantes incorporan vocablos de origen huarpe y quechua usados en el habla cotidiana de Mendoza y dialogan con referentes culturales locales sobre el cuidado del agua.”',
          literalPrompt: '¿Qué principio ético refleja esta iniciativa escolar?',
          evidenceOptions: [
            'Reconocer y valorar la preexistencia y vigencia actual de las culturas originarias en igualdad de dignidad.',
            'Considerar que las lenguas originarias están prohibidas.',
            'Uniformar todas las costumbres en una sola.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué cada persona tiene derecho a construir su identidad y proyecto de vida sin discriminación?',
          inferentialOptions: [
            'Porque la diversidad cultural y personal es parte de la dignidad humana garantizada por los derechos.',
            'Porque todas las personas deben seguir el mismo oficio.',
            'Porque las leyes impiden elegir proyectos propios.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Diversidad cultural e identidades reconocidas.'
      },
      {
        id: 'fec6_m5', order: 5, areaId: 'etica', eje: 'Identidades, sentimientos y diversidad', ap: 'AP FEC 2 · Eje ESI',
        pci: 'PCI 6.º · Análisis de prejuicios, estereotipos y defensa de la dignidad',
        title: '5. Desarmando Prejuicios en el Aula',
        narrative: 'Distingue en enunciados cotidianos cuándo aparece un prejuicio o estereotipo y cuándo se defiende la dignidad y la equidad.',
        requiredTool: 'linterna_etica6',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Un prejuicio juzga de antemano a una persona por su género, aspecto o procedencia sin conocerla ni respetar sus derechos.'],
        data: {
          instruction: 'Clasifica cada frase según exprese un prejuicio o promueva el respeto:',
          categories: ['Defiende la dignidad y equidad', 'Reproduce un prejuicio / estereotipo'],
          items: [
            { id: 'pj1', text: 'Cualquier integrante del curso puede dirigir el equipo de robótica o el coro escolar', answer: 'Defiende la dignidad y equidad' },
            { id: 'pj2', text: 'Quienes vienen de otra provincia no entienden las costumbres de la escuela', answer: 'Reproduce un prejuicio / estereotipo' },
            { id: 'pj3', text: 'Respetamos los distintos modos de vida y familias presentes en nuestra comunidad', answer: 'Defiende la dignidad y equidad' },
            { id: 'pj4', text: 'Los varones no deben mostrar sensibilidad ni pedir ayuda si están tristes', answer: 'Reproduce un prejuicio / estereotipo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Prejuicios identificados y desarmados.'
      },
      {
        id: 'fec6_m6', order: 6, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 3',
        pci: 'PCI 6.º · Normas morales, sociales y jurídicas y autoridad competente',
        title: '6. Normas y Autoridad Competente',
        narrative: 'Fabrica el Sello de Ciudadanía y Participación y diferencia normas morales, sociales y jurídicas junto con la autoridad que las respalda.',
        requiredTool: 'sello_ciudadano_6',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Las normas jurídicas son obligatorias por ley estatal; las sociales regulan la cortesía; las morales nacen de la conciencia personal.'],
        data: {
          instruction: 'Asigna cada situación al tipo de norma o criterio de autoridad:',
          categories: ['Norma Jurídica', 'Norma Social / de Trato', 'Norma Moral / Ética', 'Autoridad Competente'],
          items: [
            { id: 'nr1', text: 'Ley nacional que prohíbe el trabajo infantil y garantiza la escolaridad', answer: 'Norma Jurídica' },
            { id: 'nr2', text: 'Esperar el turno en la fila del comedor escolar con amabilidad', answer: 'Norma Social / de Trato' },
            { id: 'nr3', text: 'Devolver un objeto encontrado porque creemos honestamente que es lo correcto', answer: 'Norma Moral / Ética' },
            { id: 'nr4', text: 'Un juez o jueza aplicando la ley vigente dentro de los límites de su función', answer: 'Autoridad Competente' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Normas y límites de la autoridad comprendidos.'
      },
      {
        id: 'fec6_m7', order: 7, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 3',
        pci: 'PCI 6.º · República, división de poderes y equilibrio democrático',
        title: '7. Los Tres Poderes de la República',
        narrative: 'Ubica cada responsabilidad institucional en el Poder Legislativo, Ejecutivo o Judicial para sostener la forma republicana de gobierno.',
        requiredTool: 'sello_ciudadano_6',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['El Legislativo sanciona leyes; el Ejecutivo administra y ejecuta políticas públicas; el Judicial resuelve conflictos y controla la constitucionalidad.'],
        data: {
          instruction: 'Relaciona cada función pública con el Poder del Estado correspondiente:',
          categories: ['Poder Legislativo', 'Poder Ejecutivo', 'Poder Judicial'],
          items: [
            { id: 'rp1', text: 'Debatir proyectos y aprobar leyes en el Congreso Nacional o Legislatura', answer: 'Poder Legislativo' },
            { id: 'rp2', text: 'Administrar hospitales, escuelas y programas públicos desde la Presidencia o Gobernación', answer: 'Poder Ejecutivo' },
            { id: 'rp3', text: 'Juzgar vulneraciones de derechos y garantizar que las leyes respeten la Constitución', answer: 'Poder Judicial' },
            { id: 'rp4', text: 'Controlarse mutuamente para evitar la concentración absoluta del poder en una persona', answer: 'Poder Judicial' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'División republicana verificada.'
      },
      {
        id: 'fec6_m8', order: 8, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 3',
        pci: 'PCI 6.º · Sujetos de derecho, vulneraciones de DD. HH. y garantías constitucionales',
        title: '8. Sujetos de Derecho y Resignificación',
        narrative: 'Comprende qué significa reconocerse como sujeto de derechos y cómo se exigen garantías ante una vulneración.',
        requiredTool: 'sello_ciudadano_6',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Niñas, niños y adolescentes son sujetos plenos de derechos hoy, no "futuros ciudadanos", y sus derechos pueden exigirse.'],
        data: {
          passage: '“En la asamblea escolar, estudiantes de 6.º grado redactan propuestas para mejorar la accesibilidad de las rampas del edificio y garantizar la participación de un compañero en silla de ruedas en todas las actividades.”',
          literalPrompt: '¿Qué demuestra esta acción respecto a los estudiantes?',
          evidenceOptions: [
            'Que esperan cumplir 21 años para poder proponer mejoras.',
            'Que se reconocen como sujetos de derecho capaces de exigir y resignificar derechos vigentes en su comunidad.',
            'Que solo las autoridades externas pueden cuidar la accesibilidad.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué diferencia existe entre una concesión de favor y un derecho exigible?',
          inferentialOptions: [
            'Un derecho está garantizado por normas y obliga al Estado y la comunidad a respetarlo y hacerlo efectivo.',
            'Un derecho depende solo de la simpatía del día.',
            'No existe ninguna diferencia.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Sujetos de derecho y exigibilidad validados.'
      },
      {
        id: 'fec6_m9', order: 9, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 3',
        pci: 'PCI 6.º · Partidos políticos, democracia y participación desde la reforma de 1994',
        title: '9. Participación desde la Reforma de 1994',
        narrative: 'Ordena las vías de participación democrática y los mecanismos incorporados por la reforma constitucional de 1994.',
        requiredTool: 'sello_ciudadano_6',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['La reforma de 1994 dio jerarquía constitucional a tratados de DD. HH. e incorporó mecanismos como la iniciativa popular y la consulta popular.'],
        data: {
          instruction: 'Ordena los pasos de una iniciativa ciudadana participativa en democracia (1 a 4):',
          steps: [
            { id: 'dm1', text: 'Identificar una necesidad común y debatir propuestas abiertas entre vecinos o estudiantes', correctOrder: 1 },
            { id: 'dm2', text: 'Fundamentar el proyecto apoyándose en la Constitución y tratados de Derechos Humanos (Reforma 1994)', correctOrder: 2 },
            { id: 'dm3', text: 'Canalizar la propuesta mediante representantes, partidos políticos o iniciativa popular formal', correctOrder: 3 },
            { id: 'dm4', text: 'Participar en la votación o consulta pública y controlar el cumplimiento de la norma sancionada', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Vías de participación democrática ordenadas.'
      },
      {
        id: 'fec6_m10', order: 10, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'PCI 6.º · Ciudadanía Digital',
        pci: 'PCI 6.º · Uso responsable y ético de TIC y protección de datos personales',
        title: '10. Ciudadanía Digital y Datos Seguros',
        narrative: 'Protege la privacidad en entornos digitales identificando prácticas responsables frente a pedidos de datos personales en línea.',
        requiredTool: 'sello_ciudadano_6',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Nunca compartas contraseñas, dirección, teléfono o fotos privadas de otras personas sin consentimiento en plataformas públicas.'],
        data: {
          passage: 'Situación digital ficticia: “Un sitio web desconocido ofrece puntos extra para un juego si ingresas tu nombre completo, dirección de tu casa, número de teléfono y una foto de tu documento escolar.”',
          literalPrompt: '¿Cuál es la decisión ética y segura de ciudadanía digital?',
          evidenceOptions: [
            'Cerrar la página, no entregar datos personales sensibles y avisar a un adulto referente o docente.',
            'Escribir todos los datos verdaderos para ganar los puntos.',
            'Subir los datos de un compañero de curso.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué ICEICRAFT y las plataformas escolares responsables usan códigos cortos en lugar de datos privados?',
          inferentialOptions: [
            'Para proteger la privacidad e intimidad de niñas, niños y adolescentes minimizando la exposición de datos personales.',
            'Porque olvidaron poner preguntas personales.',
            'Para publicar las claves en redes sociales.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 190,
        unlockMessage: '¡Completaste los 10 desafíos de Formación Ética y Ciudadana de 6.º grado!'
      }
    ]
  }
];
