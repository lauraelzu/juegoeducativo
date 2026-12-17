/**
 * ICEICRAFT - Matriz Curricular 5.º Grado (AP 2026 + PCI)
 * 5 Áreas curriculares × 10 desafíos cada una (50 desafíos totales).
 */

export const WORLDS_5TO = [
  {
    id: 'matematica',
    gradeId: '5to',
    name: 'Matemática',
    worldTitle: 'Oasis de Escalas, Fracciones y Planos',
    subtitle: 'Naturales, decimales, fracciones, proporcionalidad, geometría, SIMELA y estadística',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0x92d1f7,
      fogColor: 0x92d1f7,
      groundTop: '#5cb35e',
      groundSide: '#836143',
      rock: '#7a8692',
      accentBlock: '#f59e0b',
      water: '#1e88b8',
      treeLeaf: '#3f9144',
      treeTrunk: '#6a4626',
      seed: 2105
    },
    toolCatalog: {
      decodificador5: {
        id: 'decodificador5',
        name: 'Decodificador Numérico 5.º',
        icon: 'calculator',
        recipe: { ficha_escala5: 2, lingote_mil5: 1 },
        description: 'Opera con naturales hasta mil millones, escalas, decimales hasta milésimos y fracciones.'
      },
      escuadra5: {
        id: 'escuadra5',
        name: 'Compás y Escuadra 5.º',
        icon: 'ruler',
        recipe: { bloque_plano5: 2, compas_geo5: 1 },
        description: 'Interpreta planos, propiedades de figuras, cuerpos 3D, área, perímetro y SIMELA.'
      },
      analizador5: {
        id: 'analizador5',
        name: 'Analizador de Datos y Azar 5.º',
        icon: 'chart',
        recipe: { tabla_campo5: 3 },
        description: 'Interpreta gráficos y tablas, calcula media, mediana y moda y valora el azar.'
      },
      regulador5: {
        id: 'regulador5',
        name: 'Regulador Rectangular 5.º',
        icon: 'sliders',
        recipe: { matriz_prop5: 2, pieza_reparto5: 1 },
        description: 'Resuelve proporcionalidad directa, arreglos rectangulares y repartos decimales.'
      }
    },
    missions: [
      {
        id: 'mat5_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 1–3',
        pci: 'PCI 5.º · Naturales hasta mil millones, escalas (1.000/2.500/5.000) y fracciones-decimales',
        title: '1. Cerradura de Escalas y Fracciones',
        narrative: 'Recoge fichas de escala en los cofres para fabricar el Decodificador Numérico 5.º y calibra secuencias de 2.500, MCM, DCM y equivalencias en la recta numérica.',
        requiredTool: 'decodificador5',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'ficha_escala5', label: 'Ficha de Escala', clue: 'Escala de 2.500 en 2.500: 10.000 · 12.500 · 15.000 · 17.500.' },
          { x: 3, z: 9, itemId: 'ficha_escala5', label: 'Ficha de Escala', clue: 'Equivalencia frecuente: 1/2 = 0,50 (50%) y 3/4 = 0,75 (75%).' },
          { x: -7, z: -8, itemId: 'lingote_mil5', label: 'Lingote Posicional', clue: 'Mil millones tiene nueve ceros: 1.000.000.000.' }
        ],
        challengeType: 'number_mechanism',
        hints: [
          'Si avanzas de 2.500 en 2.500 después de 12.500 sigue 15.000. El MCM(6, 8) = 24 y el DCM(12, 18) = 6.',
          'Recuerda que 1/4 equivale a 25% (0,25) y 3/4 equivale a 0,75.',
          'Trescientos millones cuatrocientos mil se escribe 300.400.000.'
        ],
        data: {
          dials: [
            { id: 'esc5', label: 'Sigue en escala de 2.500: 10.000, 12.500, ...', min: 12500, max: 25000, step: 500, initial: 13000, answer: 15000, unit: '' },
            { id: 'mcm5', label: 'MCM(6, 8)', min: 6, max: 48, step: 1, initial: 12, answer: 24, unit: '' },
            { id: 'dcm5', label: 'DCM(12, 18)', min: 2, max: 18, step: 1, initial: 3, answer: 6, unit: '' },
            { id: 'pct5', label: 'Porcentaje equivalente a 1/4 (en %)', min: 10, max: 90, step: 5, initial: 20, answer: 25, unit: '%' }
          ],
          numberLineTitle: '2. Recta numérica (fracciones, decimales y porcentajes)',
          numberLine: {
            prompt: 'Ubica en la recta numérica la posición equivalente a 3/4 (0,75 o 75%):',
            min: 0, max: 1, step: 0.05, answer: 0.75, tolerance: 0.03
          },
          scientificPickTitle: '3. Lectura de números hasta mil millones',
          scientificPick: {
            prompt: '¿Qué número corresponde a "trescientos millones cuatrocientos mil"?',
            options: ['300.400', '30.400.000', '300.400.000', '3.000.400.000'],
            answerIndex: 2
          }
        },
        rewardXp: 150,
        unlockMessage: 'Cerradura de escalas y equivalencias desbloqueada.'
      },
      {
        id: 'mat5_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 9–11',
        pci: 'PCI 5.º · Área y perímetro de rectángulos/cuadrados/triángulos, SIMELA y cuerpos 3D',
        title: '2. El Puente y Cercado del Oasis',
        narrative: 'Coloca los 6 bloques azules del puente guía en el mundo 3D, fabrica el Compás y Escuadra 5.º y calcula cercados, áreas y conversiones SIMELA del depósito.',
        requiredTool: 'escuadra5',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -6, z: 3 },
        chestPositions: [
          { x: -13, z: 0, itemId: 'bloque_plano5', label: 'Bloque de Plano', clue: 'Perímetro de un rectángulo = suma de sus 4 lados. Área = largo × ancho.' },
          { x: -5, z: 12, itemId: 'bloque_plano5', label: 'Bloque de Plano', clue: 'SIMELA: 1 metro = 100 cm · 1 kilogramo = 1.000 g · 1 litro = 1.000 mL.' },
          { x: 11, z: 6, itemId: 'compas_geo5', label: 'Compás Geométrico', clue: 'En todo triángulo, la suma de sus ángulos interiores es 180°.' }
        ],
        challengeType: 'geometry_simela',
        hints: [
          'Convierte 500 cm a metros dividiendo por 100 → 5 m.',
          'Huerta de 5 m × 4 m: Perímetro = 5+5+4+4 = 18 m. Área = 5 × 4 = 20 m².',
          'Completa también los 6 bloques azules del puente sobre el río en el mundo 3D.'
        ],
        data: {
          diagramTitle: 'Plano del terreno rectangular de riego',
          tank: { lengthM: 5, widthM: 4, heightCm: 500, widthLabel: 'Ancho: 4 m', heightLabel: '500 cm' },
          questions: [
            { id: 'sim5m', label: 'Convierte 500 cm a metros', answer: 5, unit: 'm' },
            { id: 'per5', label: 'Metros de cerco (perímetro) para el terreno de 5 m × 4 m', answer: 18, unit: 'm' },
            { id: 'area5', label: 'Área del terreno rectangular (5 m × 4 m)', answer: 20, unit: 'm²' },
            { id: 'ang5', label: 'Si un triángulo tiene ángulos de 90° y 35°, el tercer ángulo mide', answer: 55, unit: '°' }
          ],
          solidClassify: {
            prompt: '¿Qué cuerpo tridimensional tiene 6 caras cuadradas iguales?',
            options: ['Pirámide triangular', 'Cubo', 'Prisma pentagonal', 'Prisma triangular'],
            answerIndex: 1
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente construido y terreno medido con precisión.'
      },
      {
        id: 'mat5_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP Mat 12–13',
        pci: 'PCI 5.º · Tablas, gráficos de barras, media, mediana, moda y sucesos aleatorios',
        title: '3. Registro de Inventarios del Campamento',
        narrative: 'Reúne las tablas de campo, fabrica el Analizador de Datos y Azar 5.º y calcula moda, mediana y media de los bloques recolectados.',
        requiredTool: 'analizador5',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 6, z: -12, itemId: 'tabla_campo5', label: 'Tabla de Campo', clue: 'La MODA es el valor que más se repite en la lista.' },
          { x: -4, z: -14, itemId: 'tabla_campo5', label: 'Tabla de Campo', clue: 'La MEDIANA es el número que queda en el medio al ordenar los datos de menor a mayor.' },
          { x: 13, z: -3, itemId: 'tabla_campo5', label: 'Tabla de Campo', clue: 'No podemos predecir un resultado concreto del azar, pero sí comparar qué es más o menos probable.' }
        ],
        challengeType: 'stats_lab',
        hints: [
          'Ordena los 5 valores: [4, 6, 6, 8, 11]. La Moda es 6 y la Mediana es 6.',
          'Suma total = 4 + 6 + 6 + 8 + 11 = 35. Dividido 5 días → Media = 7.'
        ],
        data: {
          diagramTitle: 'Gráfico de barras · Bloques reunidos por día',
          dataset: [
            { label: 'Lun', value: 4 }, { label: 'Mar', value: 6 }, { label: 'Mié', value: 8 },
            { label: 'Jue', value: 6 }, { label: 'Vie', value: 11 }
          ],
          modaAnswer: 6,
          medianaAnswer: 6,
          mediaAnswer: 7,
          events: [
            { id: 'ev1', text: 'Sacar una bolilla roja de una bolsa con 9 bolillas rojas y 1 azul', answer: 'Muy probable' },
            { id: 'ev2', text: 'Sacar una bolilla azul de la misma bolsa (9 rojas y 1 azul)', answer: 'Poco probable' },
            { id: 'ev3', text: 'Sacar una bolilla verde de una bolsa que solo tiene rojas y azules', answer: 'Imposible' }
          ],
          categories: ['Muy probable', 'Poco probable', 'Imposible']
        },
        rewardXp: 170,
        unlockMessage: 'Estadística del campamento y azar analizados.'
      },
      {
        id: 'mat5_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 6–7',
        pci: 'PCI 5.º · Proporcionalidad directa, constante y arreglos rectangulares',
        title: '4. Arreglos Rectangulares y Proporciones',
        narrative: 'Fabrica el Regulador Rectangular 5.º y calcula materiales usando tablas de proporcionalidad directa y multiplicación por filas y columnas.',
        requiredTool: 'regulador5',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [
          { x: 10, z: 10, itemId: 'matriz_prop5', label: 'Matriz Proporcional', clue: 'En proporcionalidad directa, si duplicas o triplicas una variable, la otra cambia en la misma proporción.' },
          { x: 13, z: -7, itemId: 'matriz_prop5', label: 'Matriz Proporcional', clue: 'Un arreglo rectangular de 6 filas por 8 columnas contiene 6 × 8 = 48 baldosas.' },
          { x: 4, z: -1, itemId: 'pieza_reparto5', label: 'Pieza de Reparto', clue: 'Cuando hay una cantidad inicial fija o no se mantiene el cociente constante, no es proporcionalidad.' }
        ],
        challengeType: 'proportion_table',
        hints: [
          'En Muros Rectangulares: cada fila lleva 8 bloques (k = 8). Para 4 filas: 32; para 7 filas: 56.',
          'En Encomiendas de Agua: cada bidón contiene 6 litros (k = 6). Para 3 bidones: 18; para 9 bidones: 54.'
        ],
        data: {
          directTable: {
            title: 'Piso Rectangular · Bloques por Fila (k = 8)',
            rows: [
              { x: 2, y: 16, editable: false },
              { x: 4, y: null, answer: 32, editable: true },
              { x: 7, y: null, answer: 56, editable: true }
            ],
            xLabel: 'Filas del piso',
            yLabel: 'Bloques totales'
          },
          inverseTable: {
            title: 'Traslado de Agua · Proporcionalidad Directa (k = 6)',
            rows: [
              { x: 1, y: 6, editable: false },
              { x: 3, y: null, answer: 18, editable: true },
              { x: 9, y: null, answer: 54, editable: true }
            ],
            xLabel: 'Bidones',
            yLabel: 'Litros totales'
          },
          nonProportionalPick: {
            prompt: '¿Cuál de estas relaciones NO es de proporcionalidad directa?',
            options: [
              'Cantidad de cajas de 12 lápices y total de lápices',
              'La edad de un niño en años y el talle de su calzado',
              'Cantidad de bolsas de 5 kg y peso total'
            ],
            answerIndex: 1
          }
        },
        rewardXp: 180,
        unlockMessage: 'Estructuras rectangulares y proporciones calibradas.'
      },
      {
        id: 'mat5_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 2, 4, 7',
        pci: 'PCI 5.º · Decimales hasta milésimos en precios/medidas y repartos con cociente decimal',
        title: '5. Almacén de Decimales y Milésimos',
        narrative: 'Compara medidas expresadas hasta los milésimos, administra el inventario de compras y resuelve repartos con cociente decimal exacto.',
        requiredTool: 'decodificador5',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Para comparar decimales iguala cifras: 2,400 vs 2,385 → 2,400 es mayor.',
          'Al repartir 9 litros en 4 jarras: 9 ÷ 4 = 2,25 litros por jarra.'
        ],
        data: {
          inputs: [
            { id: 'dec1', label: 'Suma de medidas: 3,45 m + 2,85 m', answer: 6.3, unit: 'm' },
            { id: 'dec2', label: 'Diferencia de precios: $1.500 − $875,50', answer: 624.5, unit: '$' },
            { id: 'dec3', label: 'Reparto exacto: 9 litros de jugo entre 4 botellas iguales', answer: 2.25, unit: 'L' }
          ],
          pick: {
            prompt: '¿Cuál de estas medidas expresadas hasta los milésimos es la MAYOR?',
            options: ['1,409 kg', '1,450 kg', '1,095 kg', '1,412 kg'],
            answerIndex: 1
          }
        },
        rewardXp: 160,
        unlockMessage: 'Almacén decimal hasta los milésimos verificado.'
      },
      {
        id: 'mat5_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 3, 5, 8',
        pci: 'PCI 5.º · Fracciones con igual/distinto denominador, divisibilidad (3,4,6,7,8) y cálculo mental',
        title: '6. Canales Fraccionarios y Divisibilidad',
        narrative: 'Combina caudales fraccionarios con distinto denominador, aplica cálculo mental y verifica criterios de divisibilidad del 3, 4, 6, 7 y 8.',
        requiredTool: 'decodificador5',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          '1/2 + 3/4 = 2/4 + 3/4 = 5/4 = 1,25. Y 3/5 + 2/10 = 6/10 + 2/10 = 8/10 = 0,8.',
          'Un número es divisible por 4 si sus dos últimas cifras forman múltiplo de 4 (ej. 324).'
        ],
        data: {
          inputs: [
            { id: 'fr1', label: 'Suma en decimal: 1/2 + 3/4', answer: 1.25, unit: '' },
            { id: 'fr2', label: 'Resta en decimal: 7/8 − 3/8', answer: 0.5, unit: '' },
            { id: 'cm1', label: 'Cálculo mental: 450 + 250 − 125', answer: 575, unit: '' }
          ],
          pick: {
            prompt: '¿Qué número es divisible por 3 y por 4 a la vez (divisible por 12)?',
            options: ['124', '135', '144', '154'],
            answerIndex: 2
          }
        },
        rewardXp: 170,
        unlockMessage: 'Fracciones y criterios de divisibilidad dominados.'
      },
      {
        id: 'mat5_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 9',
        pci: 'PCI 5.º · Planos, círculos, circunferencias, arcos, triángulos y cuadriláteros',
        title: '7. Trazado con Compás y Figuras Planas',
        narrative: 'Resuelve enigmas sobre radios, diámetros, arcos y propiedades de lados y diagonales en cuadriláteros.',
        requiredTool: 'escuadra5',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'El diámetro mide el doble del radio. Todos los puntos de la circunferencia están a igual distancia (radio) del centro.',
          'El rectángulo tiene 4 ángulos rectos y sus diagonales miden lo mismo.'
        ],
        data: {
          instruction: 'Asigna cada definición geométrica a su elemento o figura:',
          categories: ['Circunferencia', 'Diámetro', 'Triángulo isósceles', 'Cuadrado'],
          items: [
            { id: 'pl1', text: 'Conjunto de todos los puntos del plano que están a igual distancia de un centro', answer: 'Circunferencia' },
            { id: 'pl2', text: 'Cuerda mayor que pasa por el centro y mide el doble del radio', answer: 'Diámetro' },
            { id: 'pl3', text: 'Polígono de 3 lados con al menos dos lados de igual longitud', answer: 'Triángulo isósceles' },
            { id: 'pl4', text: 'Cuadrilátero con 4 lados iguales, 4 ángulos de 90° y diagonales perpendiculares', answer: 'Cuadrado' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Propiedades de figuras planas confirmadas.'
      },
      {
        id: 'mat5_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 10',
        pci: 'PCI 5.º · Cubos, prismas con distintas bases y pirámides: caras, vértices y aristas',
        title: '8. Arquitectura de Prismas y Pirámides',
        narrative: 'Identifica las caras planas que forman cubos, prismas de distintas bases y pirámides para habilitar la cantera de construcción.',
        requiredTool: 'escuadra5',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Todo prisma tiene dos bases paralelas iguales y caras laterales rectangulares. Toda pirámide tiene una base y caras laterales triangulares.',
          'El prisma hexagonal tiene 2 hexágonos (bases) y 6 rectángulos (caras laterales).'
        ],
        data: {
          instruction: 'Relaciona cada descripción de caras con el cuerpo tridimensional correcto:',
          categories: ['Cubo', 'Prisma triangular', 'Pirámide cuadrangular', 'Prisma hexagonal'],
          items: [
            { id: 'c3d1', text: '6 caras cuadradas congruentes y 12 aristas iguales', answer: 'Cubo' },
            { id: 'c3d2', text: '2 bases triangulares paralelas y 3 caras laterales rectangulares', answer: 'Prisma triangular' },
            { id: 'c3d3', text: '1 base cuadrada y 4 caras laterales triangulares que se unen en la cúspide', answer: 'Pirámide cuadrangular' },
            { id: 'c3d4', text: '2 bases hexagonales paralelas y 6 caras laterales rectangulares', answer: 'Prisma hexagonal' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Cuerpos 3D y sus caras identificados.'
      },
      {
        id: 'mat5_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 11',
        pci: 'PCI 5.º · Área y perímetro de triángulos/cuadrados/rectángulos y unidades SIMELA (m, g, L)',
        title: '9. Depósitos de Metro, Gramo y Litro',
        narrative: 'Calcula áreas de triángulos y cuadrados y convierte unidades de longitud, masa y capacidad para abastecer los depósitos.',
        requiredTool: 'escuadra5',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          '1 kg = 1.000 g; 1 L = 1.000 mL; 1 m = 100 cm.',
          'Área del triángulo = (base × altura) ÷ 2.'
        ],
        data: {
          inputs: [
            { id: 'sim1', label: 'Convierte 3,5 kilogramos a gramos', answer: 3500, unit: 'g' },
            { id: 'sim2', label: 'Convierte 2.400 mililitros a litros', answer: 2.4, unit: 'L' },
            { id: 'area_sq', label: 'Área de una plaza cuadrada de 7 m de lado', answer: 49, unit: 'm²' },
            { id: 'area_tr', label: 'Área de una vela triangular de base 8 m y altura 5 m', answer: 20, unit: 'm²' }
          ],
          pick: {
            prompt: '¿Qué perímetro tiene una señal cuadrada cuyo lado mide 6,5 cm?',
            options: ['13 cm', '26 cm', '42,25 cm', '19,5 cm'],
            answerIndex: 1
          }
        },
        rewardXp: 170,
        unlockMessage: 'Conversiones SIMELA y áreas completadas.'
      },
      {
        id: 'mat5_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 4, 7–8',
        pci: 'PCI 5.º · Multiplicación y división con decimales y estrategias mentales',
        title: '10. Gran Balance del Oasis Productivo',
        narrative: 'Resuelve la logística final del oasis calculando costos decimales, repartos de provisiones y propiedades de las operaciones.',
        requiredTool: 'regulador5',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Multiplica 12,50 × 4 = 50. Luego suma o resta según el consumo total.',
          'La propiedad distributiva permite descomponer 18 × 15 como 18 × 10 + 18 × 5.'
        ],
        data: {
          inputs: [
            { id: 'bal1', label: '4 rollos de manguera de 12,5 m cada uno suman:', answer: 50, unit: 'm' },
            { id: 'bal2', label: 'Se reparten 18,6 kg de semillas en 3 surcos iguales. ¿Cuántos kg por surco?', answer: 6.2, unit: 'kg' },
            { id: 'bal3', label: 'Un tanque de 250 L pierde 37,5 L en el riego. ¿Cuántos litros quedan?', answer: 212.5, unit: 'L' }
          ],
          pick: {
            prompt: '¿Qué cálculo aplica correctamente la propiedad distributiva para resolver 24 × 12?',
            options: [
              '24 × 10 + 24 × 2 = 240 + 48 = 288',
              '24 × 10 + 2 = 242',
              '24 + 10 × 2 = 44'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 200,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 5.º grado!'
      }
    ]
  },

  {
    id: 'lengua',
    gradeId: '5to',
    name: 'Lengua',
    worldTitle: 'Taller de Relatos y Crónicas',
    subtitle: 'Oralidad, lectura con evidencia, escritura expositiva/narrativa y reflexión lingüística',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xadd9e8,
      fogColor: 0xadd9e8,
      groundTop: '#8bb685',
      groundSide: '#ac7d62',
      rock: '#948374',
      accentBlock: '#2563eb',
      water: '#2b6cb0',
      treeLeaf: '#4e7f6e',
      treeTrunk: '#6a5547',
      seed: 2205
    },
    toolCatalog: {
      pluma5: {
        id: 'pluma5',
        name: 'Pluma de Lectura 5.º',
        icon: 'feather',
        recipe: { papiro5: 2, tinta5: 1 },
        description: 'Analiza preguntas directas e inferenciales, paratextos, homófonos y oraciones.'
      },
      organizador5: {
        id: 'organizador5',
        name: 'Cuaderno Organizador 5.º',
        icon: 'book',
        recipe: { papiro5: 2 },
        description: 'Ordena secuencias, planifica textos expositivos y relatos con diálogo.'
      }
    },
    missions: [
      {
        id: 'len5_m1', order: 1, areaId: 'lengua', eje: 'Producción oral', ap: 'AP Lengua 1–2',
        pci: 'PCI 5.º · Conversaciones sostenidas, opiniones fundamentadas y exposición con detalles',
        title: '1. Debate y Exposición del Campamento',
        narrative: 'Recoge papiros y tinta para fabricar la Pluma de Lectura 5.º y distingue una opinión fundamentada con datos de una afirmación sin respaldo.',
        requiredTool: 'pluma5',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'papiro5', label: 'Papiro 5.º', clue: 'Fundamentar una opinión requiere citar información observada, datos o ejemplos concretos.' },
          { x: 4, z: 8, itemId: 'papiro5', label: 'Papiro 5.º', clue: 'Al exponer sobre un tema, seleccionamos ideas relevantes y detalles descriptivos claros.' },
          { x: -7, z: -5, itemId: 'tinta5', label: 'Tinta Cobalto', clue: 'En acuerdos y desacuerdos orales escuchamos la opinión del otro antes de responder.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Observa cuál intervención respalda su postura con hechos registrados durante la observación.'],
        data: {
          passage: 'En la charla grupal sobre dónde plantar árboles en el patio: “Sofía propuso: ‘Conviene plantarlos junto al sector oeste porque nuestras mediciones mostraron que allí da el sol fuerte de la tarde y el suelo retiene humedad’. Bruno dijo: ‘Yo quiero que sea en el centro porque sí’.”',
          literalPrompt: '¿Qué personaje expresa una opinión fundamentada en información?',
          evidenceOptions: [
            'Bruno, porque eligió el centro sin dar razones.',
            'Sofía, porque apoya su propuesta en mediciones de luz solar y humedad del suelo.',
            'Ninguno de los dos dio opinión alguna.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué hace que una exposición oral grupal sea clara para el público?',
          inferentialOptions: [
            'Presentar la información relevante ordenada con ejemplos y detalles descriptivos.',
            'Hablar todos a la vez sin ordenar las ideas.',
            'Omitir los resultados de la investigación.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Criterio de opinión fundamentada validado.'
      },
      {
        id: 'len5_m2', order: 2, areaId: 'lengua', eje: 'Lectura', ap: 'AP Lengua 3, 5',
        pci: 'PCI 5.º · Preguntas directas e inferenciales, tema, subtema e ideas principales',
        title: '2. Lectura de Crónicas y Subtemas',
        narrative: 'Lee un fragmento informativo sobre las acequias de Mendoza y responde preguntas literales e inferenciales identificando la idea principal.',
        requiredTool: 'pluma5',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: -4, z: -9, itemId: 'papiro5', label: 'Papiro 5.º', clue: 'La información explícita aparece escrita directamente; la implícita se deduce combinando pistas.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['La idea principal explica la función vital de las acequias; la pregunta explícita está nombrada en el texto.'],
        data: {
          passage: '“Las acequias urbanas heredadas del sistema huarpe conducen agua de deshielo por las calles arboladas. Gracias a estos canales a cielo abierto, miles de plátanos y moreras sobreviven en un clima seco y refrescan las veredas en verano.”',
          literalPrompt: 'Según el texto, ¿de dónde proviene el agua que circula por las acequias?',
          evidenceOptions: [
            'De lluvias tropicales constantes.',
            'Del deshielo cordillerano.',
            'Del océano cercano.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es la idea principal del párrafo?',
          inferentialOptions: [
            'Las acequias permiten sostener el arbolado urbano y mejorar el ambiente en un clima seco.',
            'Las moreras no necesitan agua para vivir.',
            'Las acequias solo existen para navegar en bote.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Comprensión literal e inferencial lograda.'
      },
      {
        id: 'len5_m3', order: 3, areaId: 'lengua', eje: 'Lectura', ap: 'AP Lengua 4, 13',
        pci: 'PCI 5.º · Personajes, espacio, tiempo narrativo y literatura (maravilloso, realista, entrevista)',
        title: '3. Marco Narrativo en Obras Literarias',
        narrative: 'Explora los elementos de la narración identificando personajes, espacio, tiempo y diferenciando cuento maravilloso de cuento realista.',
        requiredTool: 'pluma5',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 5, z: -10, itemId: 'papiro5', label: 'Papiro 5.º', clue: 'El marco narrativo presenta quiénes participan (personajes), dónde ocurre (espacio) y cuándo (tiempo).' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Los cuentos maravillosos aceptan hechos mágicos como algo natural (ej. alfombras voladoras); los realistas imitan hechos posibles de la vida cotidiana.'],
        data: {
          instruction: 'Clasifica cada pista literaria según corresponda:',
          categories: ['Personajes y marco (espacio/tiempo)', 'Cuento Maravilloso', 'Cuento Realista', 'Crónica / Entrevista'],
          items: [
            { id: 'lt1', text: '“Una fría mañana de julio, Clara esperó el tren en la pequeña estación de montaña.”', answer: 'Personajes y marco (espacio/tiempo)' },
            { id: 'lt2', text: 'El hechicero abrió una puerta secreta en el tronco y conversó con un ciervo dorado.', answer: 'Cuento Maravilloso' },
            { id: 'lt3', text: 'Lucía arregló la cadena de su bicicleta antes de ir al club con su hermano.', answer: 'Cuento Realista' },
            { id: 'lt4', text: 'Diálogo con preguntas y respuestas a la guardaparque sobre su trabajo en la reserva.', answer: 'Crónica / Entrevista' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Elementos narrativos y tipologías literarias clasificados.'
      },
      {
        id: 'len5_m4', order: 4, areaId: 'lengua', eje: 'Lectura', ap: 'AP Lengua 6',
        pci: 'PCI 5.º · Paratextos, diagramación gráfico-espacial y localización de información',
        title: '4. Guía de Paratextos de la Biblioteca',
        narrative: 'Fabrica el Cuaderno Organizador 5.º y reconoce para qué sirve cada elemento paratextual antes y durante la lectura.',
        requiredTool: 'organizador5',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['El epígrafe es el texto breve que explica una fotografía o gráfico; el índice orienta en qué página está cada tema.'],
        data: {
          instruction: 'Relaciona cada elemento paratextual con su función lectora:',
          categories: ['Título / Subtítulo', 'Epígrafe', 'Índice', 'Glosario / Infografía'],
          items: [
            { id: 'px1', text: 'Anticipa el tema central del artículo y divide sus subtemas en secciones', answer: 'Título / Subtítulo' },
            { id: 'px2', text: 'Texto breve debajo de una foto o mapa que explica qué muestra la imagen', answer: 'Epígrafe' },
            { id: 'px3', text: 'Lista ordenada de capítulos con su número de página para ubicar información rápido', answer: 'Índice' },
            { id: 'px4', text: 'Combina imágenes y rótulos breves o define términos específicos del texto', answer: 'Glosario / Infografía' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Paratextos interpretados con precisión.'
      },
      {
        id: 'len5_m5', order: 5, areaId: 'lengua', eje: 'Lectura', ap: 'AP Lengua 7–8',
        pci: 'PCI 5.º · Relaciones de secuencia entre oraciones, conectores temporales y causales',
        title: '5. Secuencia de Mensajes y Conectores',
        narrative: 'Ordena cronológicamente los hechos de un registro de expedición prestando atención a los conectores temporales y consecutivos.',
        requiredTool: 'organizador5',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Fíjate en conectores como "En primer lugar", "Luego", "Como consecuencia" y "Finalmente".'],
        data: {
          instruction: 'Ordena los fragmentos para reconstruir el mensaje completo (1 a 4):',
          steps: [
            { id: 'sq1', text: 'En primer lugar, la brigada estudió el mapa paratextual del valle antes de partir.', correctOrder: 1 },
            { id: 'sq2', text: 'Luego, caminaron hasta el puente y midieron la altura del agua con la vara graduada.', correctOrder: 2 },
            { id: 'sq3', text: 'Como el caudal había crecido, decidieron señalar un desvío seguro por la loma norte.', correctOrder: 3 },
            { id: 'sq4', text: 'Finalmente, escribieron el informe con cuadros y lo compartieron en la cartelera escolar.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Secuencia cronológica y conectores reconstruidos.'
      },
      {
        id: 'len5_m6', order: 6, areaId: 'lengua', eje: 'Escritura', ap: 'AP Lengua 9',
        pci: 'PCI 5.º · Textos expositivos a partir de organizadores gráficos, coherencia y cohesión',
        title: '6. Informe Expositivo desde Organizadores',
        narrative: 'Transforma los datos de un cuadro sinóptico en párrafos expositivos coherentes revisando borradores y evitando repeticiones.',
        requiredTool: 'organizador5',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La coherencia mantiene el tema claro y ordenado; la cohesión conecta oraciones con pronombres, sinónimos y conectores.'],
        data: {
          passage: 'Borrador de informe: “El parque nacional protege flora nativa. El parque nacional protege fauna nativa. _____ posee senderos señalizados _____ los visitantes recorren el lugar sin dañar las plantas.”',
          literalPrompt: 'Elige la revisión que mejora la cohesión del borrador sin repetir "El parque nacional":',
          evidenceOptions: [
            '“El parque nacional protege flora y fauna nativa. Además, posee senderos señalizados para que los visitantes recorran el lugar sin dañar las plantas.”',
            '“El parque nacional protege flora. Protege fauna. Senderos visitantes plantas.”',
            '“Aunque protege flora, nunca tiene visitantes.”'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Para qué sirve armar un cuadro u organizador gráfico antes de escribir un informe?',
          inferentialOptions: [
            'Para ordenar temas, subtemas y datos clave antes de redactar los párrafos.',
            'Para reemplazar por completo la escritura de oraciones.',
            'Para copiar palabras al azar.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Borrador expositivo revisado con cohesión.'
      },
      {
        id: 'len5_m7', order: 7, areaId: 'lengua', eje: 'Escritura', ap: 'AP Lengua 10',
        pci: 'PCI 5.º · Producción narrativa: situación inicial, conflicto, resolución y diálogo',
        title: '7. Estructura del Relato con Diálogos',
        narrative: 'Organiza los momentos de una narración de aventuras escolar incorporando descripciones y diálogo directo entre personajes.',
        requiredTool: 'organizador5',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Todo relato ordena: Situación inicial (marco) → Conflicto → Acciones/Diálogo frente al problema → Resolución final.'],
        data: {
          instruction: 'Ordena las etapas del relato narrativo desde el inicio (1) hasta el desenlace (4):',
          steps: [
            { id: 'nr1', text: 'Situación inicial · Los tres amigos acomodan las linternas en el patio antes de la observación nocturna.', correctOrder: 1 },
            { id: 'nr2', text: 'Conflicto · Se corta la luz del reflector principal justo cuando debían leer las cartas celestes.', correctOrder: 2 },
            { id: 'nr3', text: 'Desarrollo con diálogo · —¡Usemos los prismáticos y la linterna roja! —propuso Tomás mirando el cielo.', correctOrder: 3 },
            { id: 'nr4', text: 'Resolución · Logran ubicar las constelaciones y anotan el hallazgo en la bitácora del curso.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Relato con diálogo estructurado.'
      },
      {
        id: 'len5_m8', order: 8, areaId: 'lengua', eje: 'Reflexión sobre el lenguaje', ap: 'AP Lengua 11',
        pci: 'PCI 5.º · Clasificación semántica/morfológica: sustantivos, adjetivos, verbos, adverbios, preposiciones',
        title: '8. Clasificador Léxico de 5.º Grado',
        narrative: 'Clasifica las palabras de las placas del taller según su clase gramatical para activar el telégrafo.',
        requiredTool: 'pluma5',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Adverbios modifican al verbo indicando modo, tiempo o lugar (ej. "rápidamente", "allí"). Preposiciones enlazan términos ("entre", "para").'],
        data: {
          instruction: 'Clasifica cada palabra según su categoría gramatical:',
          categories: ['Sustantivo', 'Adjetivo', 'Verbo', 'Adverbio / Preposición'],
          items: [
            { id: 'cl5_1', text: 'observatorio', answer: 'Sustantivo' },
            { id: 'cl5_2', text: 'transparente', answer: 'Adjetivo' },
            { id: 'cl5_3', text: 'construyeron', answer: 'Verbo' },
            { id: 'cl5_4', text: 'rápidamente', answer: 'Adverbio / Preposición' },
            { id: 'cl5_5', text: 'entre', answer: 'Adverbio / Preposición' },
            { id: 'cl5_6', text: 'andino', answer: 'Adjetivo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Categorías gramaticales verificadas.'
      },
      {
        id: 'len5_m9', order: 9, areaId: 'lengua', eje: 'Reflexión sobre el lenguaje', ap: 'AP Lengua 11',
        pci: 'PCI 5.º · Homónimos, homógrafos, homófonos y reglas de acentuación',
        title: '9. Taller de Homófonos y Tildación',
        narrative: 'Distingue palabras homófonas (igual sonido, distinta escritura y significado) y reglas básicas de acentuación en mensajes escritos.',
        requiredTool: 'pluma5',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['"Tube" no existe para verbo: "tuve" es del verbo tener y "tubo" es un cilindro hueco. "Votar" es emitir un voto; "botar" es hacer rebotar o arrojar.'],
        data: {
          instruction: 'Elige el homófono o regla ortográfica correcta para cada oración:',
          categories: ['tuve (del verbo tener)', 'tubo (cilindro)', 'votar (elegir en elección)', 'botar (rebotar pelota)'],
          items: [
            { id: 'hm1', text: 'Ayer _____ que medir dos veces el borde del puente.', answer: 'tuve (del verbo tener)' },
            { id: 'hm2', text: 'El agua pasa por un _____ de cobre hacia el filtro.', answer: 'tubo (cilindro)' },
            { id: 'hm3', text: 'En la asamblea vamos a _____ la propuesta más votada.', answer: 'votar (elegir en elección)' },
            { id: 'hm4', text: 'En el recreo hicieron _____ la pelota de básquet.', answer: 'botar (rebotar pelota)' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Homófonos y ortografía resueltos.'
      },
      {
        id: 'len5_m10', order: 10, areaId: 'lengua', eje: 'Reflexión sobre el lenguaje', ap: 'AP Lengua 12',
        pci: 'PCI 5.º · Oraciones bimembres y unimembres, núcleos simples y compuestos, sujeto tácito',
        title: '10. Análisis de Oraciones y Sujeto Tácito',
        narrative: 'Identifica oraciones unimembres, sujeto expreso simple o compuesto y sujeto tácito en las crónicas finales.',
        requiredTool: 'pluma5',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Un sujeto expreso compuesto tiene dos o más núcleos (ej. "Lucía y Mateo"). El sujeto tácito no está escrito pero se reconoce por la terminación del verbo.'],
        data: {
          instruction: 'Clasifica cada oración según su estructura sintáctica:',
          categories: ['Oración Unimembre', 'Bimembre · Sujeto Simple', 'Bimembre · Sujeto Compuesto', 'Bimembre · Sujeto Tácito'],
          items: [
            { id: 'ob1', text: 'Granizó durante diez minutos.', answer: 'Oración Unimembre' },
            { id: 'ob2', text: 'El faro iluminó la costa entera.', answer: 'Bimembre · Sujeto Simple' },
            { id: 'ob3', text: 'Los mapas y las brújulas quedaron sobre la mesa.', answer: 'Bimembre · Sujeto Compuesto' },
            { id: 'ob4', text: 'Recorrimos todo el sendero antes del atardecer.', answer: 'Bimembre · Sujeto Tácito' }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 5.º grado!'
      }
    ]
  },

  {
    id: 'naturales',
    gradeId: '5to',
    name: 'Ciencias Naturales',
    worldTitle: 'Laguna Viva y Laboratorio del Agua',
    subtitle: 'Ambientes acuáticos, organismos, áreas protegidas, cuerpo humano, mezclas, luz/sonido e hidrósfera',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0x9ce7bc,
      fogColor: 0xaaedd0,
      groundTop: '#2e9770',
      groundSide: '#5d4e3c',
      rock: '#6c757d',
      accentBlock: '#10b981',
      water: '#028090',
      treeLeaf: '#1c835e',
      treeTrunk: '#583e26',
      seed: 2305
    },
    toolCatalog: {
      visor_eco5: {
        id: 'visor_eco5',
        name: 'Visor Acuático y Biológico 5.º',
        icon: 'microscope',
        recipe: { muestra_agua5: 2, lente_luz5: 1 },
        description: 'Observa ambientes acuáticos, organismos, conservación de alimentos y áreas protegidas.'
      },
      kit_lab5: {
        id: 'kit_lab5',
        name: 'Kit de Mezclas, Luz y Agua 5.º',
        icon: 'heart',
        recipe: { lente_luz5: 2 },
        description: 'Experimenta separación de mezclas, corrosión, luz, sonido y potabilización.'
      }
    },
    missions: [
      {
        id: 'cn5_m1', order: 1, areaId: 'naturales', eje: 'Ambientes acuáticos y de transición', ap: 'AP CN 1',
        pci: 'PCI 5.º · Ambientes acuáticos, de transición y comparación con ambientes aéreo-terrestres',
        title: '1. Ambientes Acuáticos y de Transición',
        narrative: 'Recoge muestras de la laguna y lentes ópticas para fabricar el Visor Acuático 5.º y diferencia ambientes acuáticos, de transición y aéreo-terrestres.',
        requiredTool: 'visor_eco5',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 7, itemId: 'muestra_agua5', label: 'Muestra Acuática', clue: 'Los ambientes de transición (humedales, orillas, estuarios) combinan agua y suelo firme.' },
          { x: 8, z: 5, itemId: 'muestra_agua5', label: 'Muestra Acuática', clue: 'En el agua, la temperatura cambia más lento que en el aire y el empuje ayuda a sostener los cuerpos.' },
          { x: -5, z: -9, itemId: 'lente_luz5', label: 'Lente Óptica', clue: 'La luz penetra solo en las zonas superficiales del agua (zona fótica).' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Las lagunas y océanos son acuáticos; las riberas inundables y bañados son de transición; el monte seco es aéreo-terrestre.'],
        data: {
          instruction: 'Clasifica cada ambiente según sus características:',
          categories: ['Ambiente Acuático', 'Ambiente de Transición', 'Ambiente Aéreo-Terrestre'],
          items: [
            { id: 'am1', text: 'Laguna profunda y río caudaloso con seres vivos sumergidos', answer: 'Ambiente Acuático' },
            { id: 'am2', text: 'Bañado u orilla de humedal que alterna períodos inundados y húmedos', answer: 'Ambiente de Transición' },
            { id: 'am3', text: 'Estepa seca o bosque serrano donde predomina el aire como medio', answer: 'Ambiente Aéreo-Terrestre' },
            { id: 'am4', text: 'Estuario costero donde se mezclan agua dulce del río y agua salada del mar', answer: 'Ambiente de Transición' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Ambientes naturales comparados.'
      },
      {
        id: 'cn5_m2', order: 2, areaId: 'naturales', eje: 'Organismos acuáticos', ap: 'AP CN 2',
        pci: 'PCI 5.º · Clasificación (animales, plantas, hongos, microorganismos), adaptaciones y sostén',
        title: '2. Adaptaciones y Desplazamiento Acuático',
        narrative: 'Observa cómo se desplazan los animales y cómo se sostienen las plantas en ambientes acuáticos, y distingue los grandes grupos de seres vivos.',
        requiredTool: 'visor_eco5',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 2, z: 10, itemId: 'lente_luz5', label: 'Lente Óptica', clue: 'Las plantas acuáticas sumergidas tienen tallos flexibles y cámaras de aire, sin necesidad de troncos rígidos.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Los peces tienen forma hidrodinámica y aletas; las aves nadadoras tienen patas palmeadas; los microorganismos solo se ven con microscopio.'],
        data: {
          instruction: 'Relaciona cada organismo o adaptación con su grupo o función en el agua:',
          categories: ['Animal · Adaptación hidrodinámica', 'Planta acuática · Sostén por empuje', 'Hongo / Descomponedor', 'Microorganismo'],
          items: [
            { id: 'oa1', text: 'Trucha con cuerpo fusiforme, aletas y branquias para respirar oxígeno disuelto', answer: 'Animal · Adaptación hidrodinámica' },
            { id: 'oa2', text: 'Camalote y elodea con tallos flexibles y espacios llenos de aire para flotar', answer: 'Planta acuática · Sostén por empuje' },
            { id: 'oa3', text: 'Mohos acuáticos heterótrofos que absorben nutrientes de restos vegetales', answer: 'Hongo / Descomponedor' },
            { id: 'oa4', text: 'Alga unicelular microscópica que integra el fitoplancton de la laguna', answer: 'Microorganismo' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Organismos acuáticos y adaptaciones registrados.'
      },
      {
        id: 'cn5_m3', order: 3, areaId: 'naturales', eje: 'Modificación del ambiente y áreas protegidas', ap: 'AP CN 3',
        pci: 'PCI 5.º · El ser humano como modificador del ambiente y áreas protegidas del país',
        title: '3. Áreas Protegidas y Cuidado Ambiental',
        narrative: 'Investiga cómo las acciones humanas modifican los ambientes naturales y por qué se crean Parques y Reservas Nacionales en Argentina.',
        requiredTool: 'visor_eco5',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'lente_luz5', label: 'Lente Óptica', clue: 'En Mendoza existen áreas protegidas como la Reserva Laguna de Llancanelo y el Parque Provincial Aconcagua.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Las áreas protegidas resguardan especies nativas, humedales, paisajes y permiten educación ambiental controlada.'],
        data: {
          passage: '“En la Reserva Provincial Laguna de Llancanelo anidan miles de flamencos y aves migratorias. Cuando se arrojan residuos o se desvía en exceso el agua que alimenta la laguna, disminuye el hábitat disponible para toda la comunidad biológica.”',
          literalPrompt: '¿Qué modificación humana afecta directamente a las aves de la laguna?',
          evidenceOptions: [
            'La observación con binoculares desde los miradores.',
            'El desvío excesivo del agua que alimenta la laguna y el arrojo de residuos.',
            'La presencia natural de totoras en la orilla.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es el propósito principal de declarar áreas protegidas en nuestro país?',
          inferentialOptions: [
            'Conservar la biodiversidad, los ecosistemas y los bienes naturales evitando su deterioro.',
            'Construir fábricas contaminantes dentro de los bosques.',
            'Prohibir la entrada de agua de lluvia.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Mapa de áreas protegidas interpretado.'
      },
      {
        id: 'cn5_m4', order: 4, areaId: 'naturales', eje: 'Sistemas del cuerpo humano', ap: 'AP CN 4',
        pci: 'PCI 5.º · Sistemas circulatorio, digestivo, respiratorio y urinario',
        title: '4. Órganos y Funciones de Nutrición',
        narrative: 'Conecta los órganos principales de los sistemas digestivo, respiratorio, circulatorio y urinario con su función en el cuerpo humano.',
        requiredTool: 'visor_eco5',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['El urinario filtra la sangre en los riñones produciendo orina; el circulatorio impulsa sangre por el corazón y vasos.'],
        data: {
          instruction: 'Ubica cada órgano y función en el sistema corporal correspondiente:',
          categories: ['Sistema Digestivo', 'Sistema Respiratorio', 'Sistema Circulatorio', 'Sistema Urinario'],
          items: [
            { id: 'cu1', text: 'Estómago e intestinos: transforman alimentos y absorben nutrientes hacia la sangre', answer: 'Sistema Digestivo' },
            { id: 'cu2', text: 'Tráquea, bronquios y pulmones: incorporan oxígeno y eliminan dióxido de carbono', answer: 'Sistema Respiratorio' },
            { id: 'cu3', text: 'Corazón, arterias, venas y capilares: distribuyen nutrientes y oxígeno por el cuerpo', answer: 'Sistema Circulatorio' },
            { id: 'cu4', text: 'Riñones, uréteres y vejiga: filtran desechos de la sangre formando la orina', answer: 'Sistema Urinario' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Sistemas del cuerpo humano conectados.'
      },
      {
        id: 'cn5_m5', order: 5, areaId: 'naturales', eje: 'Sistemas del cuerpo humano', ap: 'AP CN 4',
        pci: 'PCI 5.º · Dieta equilibrada, conservación y envasado: pasteurización, UHT y fermentación',
        title: '5. Conservación y Cuidado de Alimentos',
        narrative: 'Organiza los alimentos del campamento eligiendo métodos seguros de conservación para evitar microorganismos dañinos.',
        requiredTool: 'visor_eco5',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La pasteurización calienta unos segundos para eliminar microorganismos sin alterar tanto el sabor; la UHT (ultra alta temperatura) permite conservar leche cerrada meses fuera de la heladera.'],
        data: {
          instruction: 'Relaciona cada descripción con el método de conservación o transformación:',
          categories: ['Pasteurización', 'UHT (Ultra Alta Temperatura)', 'Fermentación', 'Dieta equilibrada'],
          items: [
            { id: 'al1', text: 'Calentar leche cerca de 72 °C brevemente y enfriarla rápido (requiere heladera luego)', answer: 'Pasteurización' },
            { id: 'al2', text: 'Tratar a más de 135 °C en envase hermético estéril para conservar sin frío hasta abrirlo', answer: 'UHT (Ultra Alta Temperatura)' },
            { id: 'al3', text: 'Proceso con bacterias benéficas o levaduras que transforman leche en yogur o masa en pan', answer: 'Fermentación' },
            { id: 'al4', text: 'Combinar agua segura, frutas, verduras, cereales y proteínas en proporciones adecuadas', answer: 'Dieta equilibrada' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Métodos de conservación alimentaria verificados.'
      },
      {
        id: 'cn5_m6', order: 6, areaId: 'naturales', eje: 'Materiales y mezclas', ap: 'AP CN 5',
        pci: 'PCI 5.º · Mezclas homogéneas y heterogéneas y métodos mecánicos de separación',
        title: '6. Taller de Mezclas y Separación',
        narrative: 'Fabrica el Kit de Mezclas, Luz y Agua 5.º y selecciona el método mecánico adecuado para separar cada mezcla del taller.',
        requiredTool: 'kit_lab5',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Imantación separa metales ferrosos (hierro); tamización separa sólidos de distinto tamaño; filtración retiene un sólido insoluble en un líquido.'],
        data: {
          instruction: 'Elige el método mecánico más apropiado para separar cada mezcla:',
          categories: ['Imantación', 'Tamización', 'Filtración', 'Decantación'],
          items: [
            { id: 'mz1', text: 'Virutas de hierro mezcladas con arena seca', answer: 'Imantación' },
            { id: 'mz2', text: 'Piedritas gruesas mezcladas con harina o arena fina', answer: 'Tamización' },
            { id: 'mz3', text: 'Arena fina en suspensión dentro de un vaso con agua', answer: 'Filtración' },
            { id: 'mz4', text: 'Aceite flotando en una capa separada sobre agua en reposo', answer: 'Decantación' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Métodos mecánicos de separación probados.'
      },
      {
        id: 'cn5_m7', order: 7, areaId: 'naturales', eje: 'Materiales y mezclas', ap: 'AP CN 5',
        pci: 'PCI 5.º · Acción disolvente del agua y corrosión de metales ferrosos',
        title: '7. Disoluciones y Corrosión del Hierro',
        narrative: 'Distingue el soluto y el solvente en disoluciones acuosas y explica cómo prevenir la oxidación de herramientas de hierro.',
        requiredTool: 'kit_lab5',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El agua disuelve muchas sustancias (solvente universal). Para evitar la corrosión en herramientas de hierro conviene secarlas y pintarlas o aceitarlas.'],
        data: {
          passage: 'En la mesa de experimentos prepararon agua con azúcar disuelta (mezcla homogénea transparente) y dejaron un clavo de hierro sumergido en agua abierta varios días, observando una costra rojiza de óxido.',
          literalPrompt: 'En la mezcla homogénea de agua y azúcar, ¿qué rol cumple cada componente?',
          evidenceOptions: [
            'El agua es el solvente que disuelve y el azúcar es el soluto disuelto.',
            'El azúcar es el solvente y el hierro es el soluto.',
            'Ninguno se disuelve en el otro.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué el clavo de hierro se oxidó al quedar expuesto al agua y al aire?',
          inferentialOptions: [
            'Porque los metales ferrosos sufren corrosión al reaccionar con el oxígeno y la humedad.',
            'Porque el azúcar convirtió al clavo en plástico.',
            'Porque el hierro se derritió por el frío.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Disoluciones y corrosión explicadas.'
      },
      {
        id: 'cn5_m8', order: 8, areaId: 'naturales', eje: 'Luz y sonido', ap: 'AP CN 6',
        pci: 'PCI 5.º · Propagación y reflexión de la luz y comportamiento en materiales',
        title: '8. Faros de Luz: Reflexión y Materiales',
        narrative: 'Guía un haz luminoso entre espejos del campamento diferenciando cómo se comporta la luz frente a materiales opacos, translúcidos y transparentes.',
        requiredTool: 'kit_lab5',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La luz viaja en línea recta. En materiales opacos produce sombra; en espejos pulidos se refleja cambiando de dirección.'],
        data: {
          instruction: 'Clasifica cada material u fenómeno luminoso:',
          categories: ['Transparente', 'Translúcido', 'Opaco', 'Reflexión de la luz'],
          items: [
            { id: 'lz1', text: 'Vidrio limpio de ventana que deja pasar la luz permitiendo ver con nitidez', answer: 'Transparente' },
            { id: 'lz2', text: 'Papel vegetal o vidrio esmerilado que deja pasar algo de luz pero borroso', answer: 'Translúcido' },
            { id: 'lz3', text: 'Bloque de madera o pared de piedra que bloquea la luz formando sombra detrás', answer: 'Opaco' },
            { id: 'lz4', text: 'Un rayo de linterna rebota en un espejo plano y cambia de dirección', answer: 'Reflexión de la luz' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Óptica básica de la luz calibrada.'
      },
      {
        id: 'cn5_m9', order: 9, areaId: 'naturales', eje: 'Luz y sonido', ap: 'AP CN 6',
        pci: 'PCI 5.º · Sonido: timbre, altura, propagación en sólidos, líquidos y gases',
        title: '9. Acústica: Timbre, Altura y Medios',
        narrative: 'Compara cómo se propaga el sonido en distintos medios respecto a la luz y distingue altura (agudo/grave) de timbre.',
        requiredTool: 'kit_lab5',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El sonido necesita un medio material (sólido, líquido o gas) para viajar porque es una vibración; en el vacío no se propaga, mientras que la luz sí.'],
        data: {
          passage: 'En el experimento de señales: “Un sonido agudo de flauta y una nota grave de tambor recorren una barra metálica más rápido que por el aire. Además, aunque una flauta y un violín toquen la misma nota, distinguimos cuál es cuál.”',
          literalPrompt: '¿Qué propiedad del sonido permite diferenciar una flauta de un violín tocando la misma nota?',
          evidenceOptions: [
            'El timbre característico de cada instrumento.',
            'El vacío espacial.',
            'La reflexión de un espejo.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Qué diferencia existe entre la propagación del sonido y la de la luz?',
          inferentialOptions: [
            'El sonido necesita un medio material (sólido, líquido o gas) para propagarse; la luz puede viajar también en el vacío.',
            'El sonido viaja más rápido en el vacío que la luz.',
            'La luz no puede atravesar el aire.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Propiedades del sonido comprendidas.'
      },
      {
        id: 'cn5_m10', order: 10, areaId: 'naturales', eje: 'Hidrósfera', ap: 'AP CN 7',
        pci: 'PCI 5.º · Ciclo hidrológico, cambios de estado y etapas de potabilización del agua',
        title: '10. Ciclo del Agua y Planta Potabilizadora',
        narrative: 'Ordena las etapas tecnológicas necesarias en una planta potabilizadora para transformar agua dulce natural en agua apta para consumo.',
        requiredTool: 'kit_lab5',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Primero se capta el agua del río, luego se decantan/coagulan partículas pesadas, después se filtra en lechos de arena y por último se desinfecta (cloración).'],
        data: {
          instruction: 'Ordena las etapas de potabilización del agua desde la toma (1) hasta el consumo seguro (4):',
          steps: [
            { id: 'pt1', text: 'Captación y desbaste · Toma del agua del río y retención de ramas o piedras grandes con rejas.', correctOrder: 1 },
            { id: 'pt2', text: 'Coagulación y decantación · Las partículas finas en suspensión se agrupan y se depositan en el fondo.', correctOrder: 2 },
            { id: 'pt3', text: 'Filtración · El agua atraviesa filtros de arena y grava que retienen impurezas restantes.', correctOrder: 3 },
            { id: 'pt4', text: 'Desinfección (cloración) · Se eliminan microorganismos antes de distribuir agua potable segura.', correctOrder: 4 }
          ]
        },
        rewardXp: 190,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Naturales de 5.º grado!'
      }
    ]
  },

  {
    id: 'sociales',
    gradeId: '5to',
    name: 'Ciencias Sociales',
    worldTitle: 'Ruta de los Oasis y la Independencia',
    subtitle: 'Sociedad, Ambiente y Ciudadanía (AP 1–4): Territorio, transportes, Revolución de Mayo y provincias',
    accent: '#0D9488',
    accentSoft: 'rgba(13, 148, 136, 0.14)',
    biome: {
      skyColor: 0x9bd7cc,
      fogColor: 0xace0d7,
      groundTop: '#7eab84',
      groundSide: '#825d42',
      rock: '#8e7d6a',
      accentBlock: '#0d9488',
      water: '#1e6091',
      treeLeaf: '#588157',
      treeTrunk: '#6c584c',
      seed: 2405
    },
    toolCatalog: {
      brujula5: {
        id: 'brujula5',
        name: 'Brújula Territorial 5.º',
        icon: 'compass',
        recipe: { mapa_oasis5: 2, sello_mayo5: 1 },
        description: 'Localiza municipio, provincia y país, transportes históricos y oasis de riego mendocinos.'
      },
      archivo5: {
        id: 'archivo5',
        name: 'Archivo de la Emancipación 5.º',
        icon: 'scroll',
        recipe: { sello_mayo5: 2 },
        description: 'Analiza fuentes de la Revolución de Mayo, guerras de independencia y proyectos de país.'
      }
    },
    missions: [
      {
        id: 'cs5_m1', order: 1, areaId: 'sociales', eje: 'Sociedades en el espacio geográfico', ap: 'AP SAC 1',
        pci: 'PCI 5.º · Organización política (municipio, provincia, país) y oasis de riego mendocinos',
        title: '1. Mapa de Oasis, Provincia y País',
        narrative: 'Recoge mapas del oasis y sellos para fabricar la Brújula Territorial 5.º y reconoce cómo el agua organiza los oasis mendocinos y las escalas políticas.',
        requiredTool: 'brujula5',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 6, itemId: 'mapa_oasis5', label: 'Mapa del Oasis', clue: 'En el clima árido de Mendoza, los ríos de deshielo forman oasis gracias a diques y canales.' },
          { x: 5, z: 9, itemId: 'mapa_oasis5', label: 'Mapa del Oasis', clue: 'Organización política: municipio/departamento < provincia < país (Argentina).' },
          { x: -8, z: -7, itemId: 'sello_mayo5', label: 'Sello Histórico', clue: 'Las líneas de límites políticos en los mapas muestran dónde comienza y termina cada jurisdicción.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Un oasis de riego transforma zonas secas aprovechando ríos andinos con diques y acequias; la provincia agrupa varios departamentos/municipios.'],
        data: {
          instruction: 'Relaciona cada elemento cartográfico o territorial con su nivel o función:',
          categories: ['Escala Municipal / Departamento', 'Escala Provincial (Mendoza)', 'Escala Nacional (Argentina)', 'Oasis de Riego Mendocino'],
          items: [
            { id: 'tr5_1', text: 'Jurisdicción local con intendente, concejo deliberante y servicios vecinales', answer: 'Escala Municipal / Departamento' },
            { id: 'tr5_2', text: 'Territorio autónomo con gobernador, legislatura propia y sus 18 departamentos', answer: 'Escala Provincial (Mendoza)' },
            { id: 'tr5_3', text: 'República federal integrada por 23 provincias y la Ciudad Autónoma de Buenos Aires', answer: 'Escala Nacional (Argentina)' },
            { id: 'tr5_4', text: 'Espacio cultivado y poblado creado mediante diques, canales y acequias con agua de montaña', answer: 'Oasis de Riego Mendocino' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Escalas políticas y oasis mendocinos cartografiados.'
      },
      {
        id: 'cs5_m2', order: 2, areaId: 'sociales', eje: 'Sociedades en el espacio geográfico', ap: 'AP SAC 1',
        pci: 'PCI 5.º · Transportes de la Colonia y del siglo XIX hasta el ferrocarril',
        title: '2. Evolución de los Transportes',
        narrative: 'Ordena cómo cambiaron los medios de transporte entre la época colonial y fines del siglo XIX, transformando los tiempos de viaje y el comercio.',
        requiredTool: 'brujula5',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 9, z: -2, itemId: 'sello_mayo5', label: 'Sello Histórico', clue: 'En la Colonia se usaban carretas tiradas por bueyes y mulas en la cordillera; un viaje Mendoza–Buenos Aires duraba semanas.' }
        ],
        challengeType: 'sequence_order',
        hints: ['Primero carretas y arrias de mulas (Colonia), luego diligencias/mensajerías más rápidas y vapores, y después el ferrocarril a fines del XIX.'],
        data: {
          instruction: 'Ordena cronológicamente los transportes y cambios de conectividad (1 a 4):',
          steps: [
            { id: 'tp1', text: 'Época Colonial · Carretas de madera tiradas por bueyes y tropas de mulas por caminos de tierra.', correctOrder: 1 },
            { id: 'tp2', text: 'Primera mitad del siglo XIX · Postas, galeras y diligencias de caballos para correo y pasajeros.', correctOrder: 2 },
            { id: 'tp3', text: 'Mediados del siglo XIX · Primeros barcos a vapor en los grandes ríos del Litoral.', correctOrder: 3 },
            { id: 'tp4', text: '1885 en Mendoza · Llegada del ferrocarril, acortando el viaje a días y transformando la producción.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Recorrido histórico de los transportes reconstruido.'
      },
      {
        id: 'cs5_m3', order: 3, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 2',
        pci: 'PCI 5.º · Crisis del orden colonial, Revolución Industrial y Francesa, y Revolución de Mayo',
        title: '3. Crisis Colonial y Revolución de Mayo',
        narrative: 'Investiga cómo influyeron los cambios en Europa y América para explicar las causas de la Revolución de Mayo de 1810.',
        requiredTool: 'brujula5',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'sello_mayo5', label: 'Sello Histórico', clue: 'La invasión napoleónica a España (1808) dejó preso al rey Fernando VII y abrió la discusión sobre quién debía gobernar.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['El monopolio comercial español perjudicaba a productores locales; la caída del rey en 1808 y las ideas de libertad precipitaron el Cabildo Abierto de 1810.'],
        data: {
          passage: 'Documento de 1810: “Al conocerse la caída de la Junta Central de Sevilla en España, criollos de Buenos Aires exigieron convocar un Cabildo Abierto. Argumentaban que, faltando el rey, el poder debía volver al pueblo para formar una junta propia.”',
          literalPrompt: '¿Qué hecho detonó el Cabildo Abierto del 22 de mayo de 1810 según la fuente?',
          evidenceOptions: [
            'La llegada del primer ferrocarril a Buenos Aires.',
            'La noticia de la caída de la autoridad en España tras la invasión francesa y el debate sobre la soberanía.',
            'Una elección presidencial ordinaria.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué otras causas de fondo explican el descontento previo con el sistema colonial?',
          inferentialOptions: [
            'El monopolio comercial impuesto por España, la exclusión política de los criollos y las ideas de igualdad y libertad.',
            'El exceso de derechos laborales en las minas coloniales.',
            'El cierre de todos los puertos europeos.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Causas de la Revolución de Mayo explicadas.'
      },
      {
        id: 'cs5_m4', order: 4, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 2',
        pci: 'PCI 5.º · Repercusiones de Mayo en el Río de la Plata y en Mendoza',
        title: '4. Impacto en Mendoza y la Cordillera',
        narrative: 'Analiza cómo respondió Mendoza al llamado de la Primera Junta en 1810 y cómo se convirtió luego en base del Ejército de los Andes.',
        requiredTool: 'brujula5',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El Cabildo de Mendoza decidió adherir a la Primera Junta de Buenos Aires en junio de 1810 y enviar un diputado.'],
        data: {
          passage: 'Crónica mendocina: “En junio de 1810 llegaron las noticias desde Buenos Aires al Cabildo de Mendoza. Pese a la resistencia inicial de autoridades realistas de Córdoba, la sociedad mendocina adhirió a la Junta revolucionaria y comenzó a aportar recursos para la causa patriota.”',
          literalPrompt: '¿Qué decisión tomó Mendoza frente a la Revolución de Mayo?',
          evidenceOptions: [
            'Adherir a la Primera Junta y sumar aportes para defender el proceso revolucionario.',
            'Declarar su unión inmediata con Portugal.',
            'Suspender el riego de todos los oasis.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué Mendoza tuvo un rol estratégico en la década siguiente?',
          inferentialOptions: [
            'Porque su ubicación cordillerana y la organización de toda la comunidad permitieron formar el Ejército de los Andes hacia Chile y Perú.',
            'Porque era el puerto atlántico principal.',
            'Porque estaba aislada del resto del continente.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Rol de Mendoza en la emancipación analizado.'
      },
      {
        id: 'cs5_m5', order: 5, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 3',
        pci: 'PCI 5.º · Guerras de independencia: impacto en vida cotidiana, mujeres y grupos étnicos',
        title: '5. Protagonistas de la Independencia',
        narrative: 'Fabrica el Archivo de la Emancipación 5.º y recupera el papel de mujeres, pueblos originarios y afrodescendientes durante las guerras de independencia.',
        requiredTool: 'archivo5',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Mujeres como Remedios de Escalada, Juana Azurduy o las patricias mendocinas cosieron uniformes, donaron joyas, curaron heridos o combatieron.'],
        data: {
          instruction: 'Relaciona cada aporte social durante las guerras de independencia con sus protagonistas:',
          categories: ['Mujeres patricias y combatientes', 'Pueblos indígenas y baqueanos', 'Soldados afrodescendientes', 'Artesanos y familias criollas'],
          items: [
            { id: 'em1', text: 'Confeccionaron la Bandera de los Andes, uniformes y combatieron como Juana Azurduy', answer: 'Mujeres patricias y combatientes' },
            { id: 'em2', text: 'Guiaron por los pasos cordilleranos, aportaron víveres y lucharon en el Norte', answer: 'Pueblos indígenas y baqueanos' },
            { id: 'em3', text: 'Integraron batallones de infantería en el Ejército de los Andes buscando su libertad', answer: 'Soldados afrodescendientes' },
            { id: 'em4', text: 'Fabricaron pólvora, herraduras, monturas y carretas en el campamento del Plumerillo', answer: 'Artesanos y familias criollas' }
          ]
        },
        rewardXp: 170,
        unlockMessage: 'Participación diversa en la emancipación reconocida.'
      },
      {
        id: 'cs5_m6', order: 6, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 3',
        pci: 'PCI 5.º · Producción y comercio de la sociedad criolla entre 1820 y 1850',
        title: '6. Economía y Comercio Criollo (1820–1850)',
        narrative: 'Compara las actividades productivas de Buenos Aires, el Litoral y Cuyo tras la ruptura del sistema comercial colonial.',
        requiredTool: 'archivo5',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['En Buenos Aires y Litoral crecieron las estancias ganaderas y saladeros; en Cuyo (Mendoza/San Juan) se elaboraban vinos, aguardientes, frutas secas y harinas.'],
        data: {
          instruction: 'Ubica cada actividad productiva o cambio comercial de 1820–1850:',
          categories: ['Buenos Aires y Litoral (Saladeros)', 'Cuyo / Mendoza (Oasis y vid)', 'Interior / Norte (Artesanías)', 'Impacto de las guerras'],
          items: [
            { id: 'ec5_1', text: 'Estancias y saladeros exportadores de cuero y tasajo por el puerto atlántico', answer: 'Buenos Aires y Litoral (Saladeros)' },
            { id: 'ec5_2', text: 'Producción de vinos, aguardientes, pasas, trigo y engorde de ganado hacia Chile', answer: 'Cuyo / Mendoza (Oasis y vid)' },
            { id: 'ec5_3', text: 'Tejidos, carretas y curtiembres que compitieron con importaciones británicas más baratas', answer: 'Interior / Norte (Artesanías)' },
            { id: 'ec5_4', text: 'Interrupción de rutas hacia el Alto Perú (Potosí) y mayor necesidad de reorganizar mercados', answer: 'Impacto de las guerras' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Mapa productivo criollo 1820–1850 comprendido.'
      },
      {
        id: 'cs5_m7', order: 7, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 4',
        pci: 'PCI 5.º · Proyectos de país: caudillos, unitarios, federales y relaciones entre provincias',
        title: '7. Proyectos de País: Unitarios y Federales',
        narrative: 'Contrasta las posturas políticas y económicas de unitarios y federales durante las décadas previas a la organización constitucional.',
        requiredTool: 'archivo5',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Los unitarios defendían un gobierno central fuerte que designaba autoridades provinciales; los federales reclamaban autonomía provincial y reparto de rentas de la Aduana.'],
        data: {
          instruction: 'Asigna cada argumento al proyecto político correspondiente:',
          categories: ['Proyecto Unitario', 'Proyecto Federal', 'Caudillos Provinciales'],
          items: [
            { id: 'pr5_1', text: 'Proponían un gobierno nacional centralizado con sede en Buenos Aires y leyes únicas desde el centro', answer: 'Proyecto Unitario' },
            { id: 'pr5_2', text: 'Defendían la autonomía de cada provincia para elegir sus autoridades y administrar sus recursos', answer: 'Proyecto Federal' },
            { id: 'pr5_3', text: 'Líderes regionales con respaldo rural que pactaban alianzas y protegían intereses de sus provincias', answer: 'Caudillos Provinciales' },
            { id: 'pr5_4', text: 'Reclamaban la libre navegación de los ríos interiores y repartir los ingresos de la Aduana porteña', answer: 'Proyecto Federal' }
          ]
        },
        rewardXp: 170,
        unlockMessage: 'Proyectos unitario y federal comparados.'
      },
      {
        id: 'cs5_m8', order: 8, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 4',
        pci: 'PCI 5.º · Conflictos económicos entre Buenos Aires y las provincias',
        title: '8. Debate por la Aduana y Libre Navegación',
        narrative: 'Interpreta las tensiones económicas entre las provincias del Interior, el Litoral y Buenos Aires mediante fuentes históricas.',
        requiredTool: 'archivo5',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Buenos Aires cobraba los impuestos de la única aduana ultramarina y el Litoral pedía navegar el Paraná directamente.'],
        data: {
          passage: 'Carta provincial de 1831: “Las provincias del Litoral y del Interior reclaman que los ingresos recaudados en el puerto de Buenos Aires sirvan para todo el país y que los barcos extranjeros puedan comerciar libremente por los ríos Paraná y Uruguay sin pasar por una sola aduana.”',
          literalPrompt: '¿Qué dos medidas económicas solicitaban las provincias en esa discusión?',
          evidenceOptions: [
            'Cerrar los ríos al comercio y concentrar todo en un puerto.',
            'Compartir las rentas aduaneras nacionales y habilitar la libre navegación de los ríos interiores.',
            'Prohibir la agricultura en todo el territorio.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué este conflicto dificultó sancionar una Constitución durante tantos años?',
          inferentialOptions: [
            'Porque existían intereses económicos y proyectos políticos opuestos sobre el reparto de recursos y el poder central.',
            'Porque no había papel para escribir leyes.',
            'Porque todas las provincias pensaban exactamente igual.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Tensiones interprovinciales comprendidas.'
      },
      {
        id: 'cs5_m9', order: 9, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 2–4',
        pci: 'PCI 5.º · Secuencia histórica 1810–1853: de Mayo a la Constitución',
        title: '9. Línea de Tiempo: 1810 a 1853',
        narrative: 'Ordena los procesos clave desde la Revolución de Mayo y la Declaración de Independencia hasta el Acuerdo de San Nicolás y la Constitución de 1853.',
        requiredTool: 'archivo5',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['1810 Revolución de Mayo → 1816 Independencia en Tucumán → 1820–1850 autonomías y conflictos unitarios/federales → 1853 Constitución Nacional.'],
        data: {
          instruction: 'Ordena cronológicamente los hitos históricos (1 a 4):',
          steps: [
            { id: 'lt5_1', text: '1810 · Revolución de Mayo y formación de la Primera Junta de gobierno propio.', correctOrder: 1 },
            { id: 'lt5_2', text: '1816 · Declaración de la Independencia en Tucumán y preparación del Cruce de los Andes.', correctOrder: 2 },
            { id: 'lt5_3', text: '1820–1850 · Autonomías provinciales, pactos interprovinciales y disputas entre unitarios y federales.', correctOrder: 3 },
            { id: 'lt5_4', text: '1853 · Sanción de la Constitución Nacional estableciendo la forma representativa, republicana y federal.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Línea temporal 1810–1853 ordenada.'
      },
      {
        id: 'cs5_m10', order: 10, areaId: 'sociales', eje: 'Sociedades a través del tiempo', ap: 'AP SAC 1–4',
        pci: 'PCI 5.º · Expresiones culturales y cosmovisiones en la diversidad provincial',
        title: '10. Diversidad Cultural en las Provincias',
        narrative: 'Reconoce cómo las expresiones culturales, fiestas, música y saberes de distintas regiones enriquecen la identidad colectiva argentina.',
        requiredTool: 'archivo5',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Valorar la diversidad regional implica respetar costumbres, tonadas, saberes productivos y tradiciones de cada provincia sin jerarquizar unas sobre otras.'],
        data: {
          passage: 'Crónica de encuentro escolar: “Estudiantes de distintas regiones compartieron relatos sobre la cosecha de la vid en Cuyo, las tejedoras del Noroeste, los ritmos del chamamé litoraleño y ceremonias ancestrales de agradecimiento a la tierra.”',
          literalPrompt: '¿Qué muestra este encuentro sobre la organización cultural del país?',
          evidenceOptions: [
            'Que toda la Argentina tiene exactamente la misma tradición.',
            'Que conviven expresiones culturales, cosmovisiones y prácticas productivas diversas en cada región.',
            'Que las tradiciones regionales desaparecieron en 1810.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué actitud fortalece el diálogo federal entre provincias?',
          inferentialOptions: [
            'El respeto mutuo por la diversidad de ideas, costumbres y necesidades de cada comunidad.',
            'Imponer una única costumbre desde un solo lugar.',
            'Ignorar la historia de las demás provincias.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 190,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Sociales de 5.º grado!'
      }
    ]
  },

  {
    id: 'etica',
    gradeId: '5to',
    name: 'Formación Ética y Ciudadana',
    worldTitle: 'Ciudad Federal, Derechos y Agua Verde',
    subtitle: 'Sociedad, Ambiente y Ciudadanía (AP 5): República, federalismo, derechos del niño y ciudadanía ecológica',
    accent: '#7C3AED',
    accentSoft: 'rgba(124, 58, 237, 0.14)',
    biome: {
      skyColor: 0xc9d4fe,
      fogColor: 0xc9d4fe,
      groundTop: '#6c9282',
      groundSide: '#806b59',
      rock: '#8d99ae',
      accentBlock: '#7c3aed',
      water: '#3b82f6',
      treeLeaf: '#4f772d',
      treeTrunk: '#5e503f',
      seed: 2505
    },
    toolCatalog: {
      llave_civica5: {
        id: 'llave_civica5',
        name: 'Llave Republicana 5.º',
        icon: 'shield',
        recipe: { carta_derecho5: 2, gota_verde5: 1 },
        description: 'Identifica carácter republicano y federal, división de poderes y Derechos del Niño.'
      },
      sello_verde5: {
        id: 'sello_verde5',
        name: 'Sello de Ciudadanía Ecológica 5.º',
        icon: 'compass',
        recipe: { gota_verde5: 2 },
        description: 'Impulsa acuerdos participativos sobre el derecho al agua, espacios verdes y convivencia.'
      }
    },
    missions: [
      {
        id: 'fec5_m1', order: 1, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Carácter representativo, republicano y federal de Argentina',
        title: '1. República y Federalismo en el Ágora',
        narrative: 'Recoge cartas de derechos y gotas verdes para fabricar la Llave Republicana 5.º y distingue qué significa que Argentina sea representativa, republicana y federal.',
        requiredTool: 'llave_civica5',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'carta_derecho5', label: 'Carta de Derechos', clue: 'Representativa: el pueblo gobierna a través de representantes elegidos mediante el voto.' },
          { x: 5, z: -9, itemId: 'carta_derecho5', label: 'Carta de Derechos', clue: 'Republicana: división de poderes, igualdad ante la ley, periodicidad en los cargos y publicidad de actos.' },
          { x: -8, z: 7, itemId: 'gota_verde5', label: 'Gota Ciudadana Verde', clue: 'Federal: las provincias conservan su autonomía dentro de la unión nacional.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Si el gobierno se divide en tres poderes y rinde cuentas públicas es República; si respeta la autonomía provincial es Federal.'],
        data: {
          instruction: 'Relaciona cada principio constitucional con su significado:',
          categories: ['Forma Representativa', 'Forma Republicana', 'Forma Federal'],
          items: [
            { id: 'rf1', text: 'La ciudadanía elige mediante el voto a quienes gobernarán por un período limitado', answer: 'Forma Representativa' },
            { id: 'rf2', text: 'El poder se divide en Ejecutivo, Legislativo y Judicial para evitar abusos y controlar', answer: 'Forma Republicana' },
            { id: 'rf3', text: 'Cada provincia dicta su propia constitución y elige su gobernador y legisladores locales', answer: 'Forma Federal' },
            { id: 'rf4', text: 'Los actos de gobierno son públicos y todas las personas somos iguales ante la ley', answer: 'Forma Republicana' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Principios republicanos y federales validados.'
      },
      {
        id: 'fec5_m2', order: 2, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · División de poderes y sus funciones en la ciudad institucional',
        title: '2. Funciones de los Tres Poderes',
        narrative: 'Recorre las instituciones de la ciudad identificando qué tareas corresponden al Poder Legislativo, al Ejecutivo y al Judicial.',
        requiredTool: 'llave_civica5',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 10, z: 2, itemId: 'gota_verde5', label: 'Gota Ciudadana Verde', clue: 'Cada poder tiene funciones específicas y ninguno puede invadir las tareas del otro.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['El Concejo Deliberante / Congreso hace normas y leyes (Legislativo); Intendente / Gobernador / Presidente administra (Ejecutivo); Jueces resuelven conflictos (Judicial).'],
        data: {
          instruction: 'Asigna cada situación institucional al Poder correspondiente:',
          categories: ['Poder Legislativo', 'Poder Ejecutivo', 'Poder Judicial'],
          items: [
            { id: 'pd5_1', text: 'Debatir y aprobar una ley de protección de espacios verdes y arbolado', answer: 'Poder Legislativo' },
            { id: 'pd5_2', text: 'Organizar el mantenimiento diario de escuelas, hospitales y redes de agua potable', answer: 'Poder Ejecutivo' },
            { id: 'pd5_3', text: 'Resolver un conflicto sobre incumplimiento de una ley o garantizar un derecho vulnerado', answer: 'Poder Judicial' },
            { id: 'pd5_4', text: 'Controlar que las normas sancionadas respeten la Constitución Nacional', answer: 'Poder Judicial' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Funciones de los poderes identificadas.'
      },
      {
        id: 'fec5_m3', order: 3, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Convención Internacional sobre los Derechos del Niño y del Adolescente',
        title: '3. Convención de Derechos de Niñas y Niños',
        narrative: 'Analiza situaciones ficticias aplicando los principios de la Convención Internacional sobre los Derechos del Niño y del Adolescente.',
        requiredTool: 'llave_civica5',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'gota_verde5', label: 'Gota Ciudadana Verde', clue: 'La Convención reconoce a niñas, niños y adolescentes el derecho a la educación, salud, juego, identidad y a ser escuchados.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Ningún trabajo ni falta de recursos puede privar a un niño o niña de estudiar, jugar y recibir atención médica.'],
        data: {
          instruction: 'Identifica qué derecho de la Convención protege cada situación:',
          categories: ['Derecho a la Educación y el Juego', 'Derecho a ser Escuchado y Participar', 'Derecho a la Identidad y Familia', 'Derecho a la Salud y Protección'],
          items: [
            { id: 'cd1', text: 'Garantizar escuela gratuita, útiles y tiempo libre para recreación y deporte', answer: 'Derecho a la Educación y el Juego' },
            { id: 'cd2', text: 'Opinar en las reuniones escolares sobre normas de convivencia y proyectos del aula', answer: 'Derecho a ser Escuchado y Participar' },
            { id: 'cd3', text: 'Tener nombre, nacionalidad, documento y preservar vínculos familiares y origen cultural', answer: 'Derecho a la Identidad y Familia' },
            { id: 'cd4', text: 'Acceder a vacunación, agua segura y protección frente a maltratos o trabajo infantil', answer: 'Derecho a la Salud y Protección' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Derechos de la Convención aplicados.'
      },
      {
        id: 'fec5_m4', order: 4, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Ciudadanía ecológica: derecho al agua segura y uso responsable',
        title: '4. El Derecho Humano al Agua',
        narrative: 'Fabrica el Sello de Ciudadanía Ecológica 5.º y evalúa decisiones comunitarias que garantizan el derecho al agua frente al derroche o la contaminación.',
        requiredTool: 'sello_verde5',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['El agua es un bien común escaso en oasis áridos; cuidarla implica reparar pérdidas, evitar contaminar acequias y priorizar el acceso de todas las familias.'],
        data: {
          passage: 'Situación en el barrio del oasis: “Una acequia que riega la plaza quedó obstruida con plásticos y una canilla pública pierde agua todo el día. Estudiantes de 5.º proponen una campaña con carteles, pedido de reparación al municipio y jornada comunitaria segura.”',
          literalPrompt: '¿Qué acción combina ciudadanía ecológica y participación institucional?',
          evidenceOptions: [
            'Dejar correr el agua porque nadie la usa de noche.',
            'Informar al municipio la pérdida para su reparación y promover el cuidado de la acequia sin residuos.',
            'Tirar más botellas al canal para tapar la pérdida.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué el acceso al agua potable y el cuidado de las acequias son asuntos de derechos humanos?',
          inferentialOptions: [
            'Porque el agua segura es indispensable para la vida, la salud y el equilibrio de toda la comunidad.',
            'Porque solo interesa a quienes tienen piletas privadas.',
            'Porque el agua se fabrica en supermercados.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Compromiso ciudadano con el derecho al agua validado.'
      },
      {
        id: 'fec5_m5', order: 5, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Ciudadanía ecológica y cuidado de espacios verdes comunitarios',
        title: '5. Guardianes de los Espacios Verdes',
        narrative: 'Ordena los pasos de un proyecto escolar participativo para recuperar y cuidar una plaza o jardín comunitario.',
        requiredTool: 'sello_verde5',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Primero observamos y diagnosticamos el estado del espacio, luego consultamos propuestas, coordinamos con autoridades/vecinos y al final cuidamos lo plantado.'],
        data: {
          instruction: 'Ordena las etapas del proyecto de ciudadanía ecológica (1 a 4):',
          steps: [
            { id: 'ev5_1', text: 'Diagnóstico · Observar qué árboles, cestos o zonas de sombra faltan en la plaza escolar.', correctOrder: 1 },
            { id: 'ev5_2', text: 'Consulta y diseño · Escuchar ideas del curso y elegir especies nativas adaptadas al clima seco.', correctOrder: 2 },
            { id: 'ev5_3', text: 'Gestión colectiva · Solicitar autorización al municipio y organizar turnos de plantación y riego.', correctOrder: 3 },
            { id: 'ev5_4', text: 'Sostenibilidad · Mantener el cuidado semanal y difundir recomendaciones de uso responsable.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Proyecto de espacios verdes organizado.'
      },
      {
        id: 'fec5_m6', order: 6, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Participación ciudadana y mecanismos democráticos escolares y locales',
        title: '6. Canales de Participación Ciudadana',
        narrative: 'Distingue las vías pacíficas y democráticas con las que niñas, niños y vecinos pueden participar para mejorar su escuela y su municipio.',
        requiredTool: 'llave_civica5',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La participación democrática usa asambleas, notas fundadas, consejos estudiantiles y consulta respetuosa; nunca la agresión ni el anonimato dañino.'],
        data: {
          instruction: 'Clasifica cada conducta según fortalezca o debilite la participación democrática:',
          categories: ['Participación democrática activa', 'Desentendimiento o imposición'],
          items: [
            { id: 'pc1', text: 'Redactar en grupo una nota fundamentada para pedir bicicleteros seguros en la escuela', answer: 'Participación democrática activa' },
            { id: 'pc2', text: 'Decidir sin consultar a nadie y burlarse de quienes proponen otra alternativa', answer: 'Desentendimiento o imposición' },
            { id: 'pc3', text: 'Participar en elecciones del consejo estudiantil respetando los resultados y al resto', answer: 'Participación democrática activa' },
            { id: 'pc4', text: 'Dañar carteles informativos del patio porque no coinciden con nuestra opinión', answer: 'Desentendimiento o imposición' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Vías de participación ciudadana diferenciadas.'
      },
      {
        id: 'fec5_m7', order: 7, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Normas de convivencia escolar, diálogo y resolución pacífica de conflictos',
        title: '7. Acuerdos de Convivencia en el Patio',
        narrative: 'Resuelve un conflicto ficticio sobre el uso compartido del patio escolar priorizando el diálogo y el respeto mutuo.',
        requiredTool: 'sello_verde5',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Un buen acuerdo reconoce las necesidades de todos los grupos y fija reglas claras construidas en conjunto.'],
        data: {
          passage: 'Situación ficticia: “Durante el recreo, un grupo que juega a la pelota ocupa todo el patio y otro grupo que dibuja y lee no tiene un lugar tranquilo sin pelotazos.”',
          literalPrompt: '¿Qué solución respeta los derechos de ambos grupos en la convivencia escolar?',
          evidenceOptions: [
            'Prohibir todos los recreos para siempre.',
            'Acordar en asamblea zonas señalizadas y turnos para juegos con pelota y sectores tranquilos de lectura.',
            'Permitir que el grupo más grande ocupe todo el patio.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué funcionan mejor las normas acordadas entre quienes las cumplen?',
          inferentialOptions: [
            'Porque todos comprenden las razones de la regla y se comprometen a cuidarla.',
            'Porque así nadie tiene responsabilidades.',
            'Porque reemplazan las leyes nacionales.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Acuerdo de convivencia pacífica logrado.'
      },
      {
        id: 'fec5_m8', order: 8, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Manifestaciones culturales, respeto y no discriminación',
        title: '8. Respeto por Manifestaciones Culturales',
        narrative: 'Analiza cómo valorar las celebraciones, idiomas y costumbres familiares presentes en la escuela sin estereotipos ni burlas.',
        requiredTool: 'llave_civica5',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Ninguna costumbre o tonada es motivo de burla: todas las personas merecen respeto en su identidad cultural.'],
        data: {
          passage: 'Situación ficticia: “En la muestra cultural escolar, un estudiante comparte una receta tradicional de su familia venida de otra provincia y algunos compañeros comienzan a imitar su tonada en tono de burla.”',
          literalPrompt: '¿Qué intervención docente y grupal defiende el respeto y la dignidad?',
          evidenceOptions: [
            'Reírse para seguir la broma.',
            'Señalar que las burlas hieren, valorar los saberes compartidos y promover escucha respetuosa hacia toda diversidad.',
            'Pedir que no se muestren comidas ni acentos distintos.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué derecho protege a cada niño y niña contra la discriminación cultural?',
          inferentialOptions: [
            'El principio de igualdad y no discriminación reconocido por la Constitución y la Convención de los Derechos del Niño.',
            'Una regla opcional válida solo los viernes.',
            'Ningún derecho protege la cultura.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Respeto intercultural reafirmado.'
      },
      {
        id: 'fec5_m9', order: 9, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Responsabilidad pública vs cuidado comunitario compartido',
        title: '9. Responsabilidades en la Ciudad Verde',
        narrative: 'Distingue qué acciones corresponden a las autoridades públicas (Estado municipal/provincial) y cuáles a la corresponsabilidad vecinal y estudiantil.',
        requiredTool: 'sello_verde5',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['El Estado garantiza infraestructura y control ambiental; la ciudadanía colabora cuidando los espacios comunes y cumpliendo normas.'],
        data: {
          instruction: 'Ubica cada acción según sea responsabilidad estatal o corresponsabilidad ciudadana:',
          categories: ['Responsabilidad del Estado (Municipio/Provincia)', 'Corresponsabilidad Ciudadana / Escolar'],
          items: [
            { id: 'rs1', text: 'Mantener redes de agua potable, semáforos y recolección pública de residuos', answer: 'Responsabilidad del Estado (Municipio/Provincia)' },
            { id: 'rs2', text: 'Separar residuos en el aula, cerrar canillas tras usarlas y no arrojar papeles en acequias', answer: 'Corresponsabilidad Ciudadana / Escolar' },
            { id: 'rs3', text: 'Sancionar a empresas que vierten desechos contaminantes en ríos o canales', answer: 'Responsabilidad del Estado (Municipio/Provincia)' },
            { id: 'rs4', text: 'Cuidar los bancos, juegos y árboles de la plaza del barrio entre vecinos', answer: 'Corresponsabilidad Ciudadana / Escolar' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Corresponsabilidad Estado-ciudadanía aclarada.'
      },
      {
        id: 'fec5_m10', order: 10, areaId: 'etica', eje: 'Actividades humanas y organización social', ap: 'AP SAC 5',
        pci: 'PCI 5.º · Cuidado de datos personales y ciudadanía digital responsable',
        title: '10. Privacidad y Cuidado en Entornos Digitales',
        narrative: 'Aplica normas de protección de la privacidad y trato respetuoso al usar computadoras escolares y redes digitales.',
        requiredTool: 'sello_verde5',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Cuidar la intimidad propia y ajena implica no publicar fotos o datos sin permiso y usar claves personales sin compartirlas.'],
        data: {
          passage: 'Situación digital ficticia: “Al terminar la clase en las Chromebooks, un estudiante encuentra abierta la sesión de otro compañero y piensa en enviar mensajes graciosos haciéndose pasar por él.”',
          literalPrompt: '¿Cuál es la conducta ética y responsable frente a esa situación?',
          evidenceOptions: [
            'Cerrar la sesión abierta sin mirar sus archivos y avisar con respeto al compañero o docente.',
            'Escribir mensajes fingiendo ser el compañero.',
            'Cambiar su contraseña como broma.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Por qué respetar la privacidad digital forma parte de los derechos de niños y adolescentes?',
          inferentialOptions: [
            'Porque protege la intimidad, la identidad y la seguridad de todas las personas también en internet.',
            'Porque las computadoras no necesitan cuidado.',
            'Porque la privacidad solo existe en papel.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 190,
        unlockMessage: '¡Completaste los 10 desafíos de Formación Ética y Ciudadana de 5.º grado!'
      }
    ]
  }
];
