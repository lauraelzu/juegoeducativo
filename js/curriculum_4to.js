/**
 * ICEICRAFT - Matriz Curricular 4.º Grado (AP 2026 + PCI 2.º Ciclo)
 * 5 Áreas curriculares × 10 desafíos cada una (50 desafíos totales).
 */

export const WORLDS_4TO = [
  {
    id: 'matematica',
    gradeId: '4to',
    name: 'Matemática',
    worldTitle: 'Aldea de las Seis Cifras y el Compás',
    subtitle: 'Números hasta 6 cifras, fracciones frecuentes, proporcionalidad, geometría, medidas y media',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0x99d6ff,
      fogColor: 0x99d6ff,
      groundTop: '#64b862',
      groundSide: '#876547',
      rock: '#7e8a96',
      accentBlock: '#f59e0b',
      water: '#2291c4',
      treeLeaf: '#449948',
      treeTrunk: '#6c4727',
      seed: 3104
    },
    toolCatalog: {
      decodificador4: {
        id: 'decodificador4',
        name: 'Decodificador de 6 Cifras 4.º',
        icon: 'calculator',
        recipe: { ficha_cifra4: 2, lingote_cuarto4: 1 },
        description: 'Lee y ordena naturales de hasta 6 cifras, precios decimales y fracciones frecuentes.'
      },
      escuadra4: {
        id: 'escuadra4',
        name: 'Compás y Escuadra 4.º',
        icon: 'ruler',
        recipe: { bloque_plano4: 2, compas4: 1 },
        description: 'Interpreta planos, desigualdad triangular, cubos, prismas, medidas y perímetros.'
      },
      analizador4: {
        id: 'analizador4',
        name: 'Tablero de Datos 4.º',
        icon: 'chart',
        recipe: { registro_dato4: 3 },
        description: 'Lee tablas de doble entrada, gráficos, calcula la media y valora el azar.'
      },
      calculador4: {
        id: 'calculador4',
        name: 'Calculador de Repartos 4.º',
        icon: 'sliders',
        recipe: { pieza_reparto4: 2, ficha_combo4: 1 },
        description: 'Resuelve múltiplos, divisores, combinatoria, proporcionalidad y resto en divisiones.'
      }
    },
    missions: [
      {
        id: 'mat4_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 1–2, 7',
        pci: 'PCI 4.º · Números hasta 6 cifras, escalas de 100/500/1.000 y fracciones en la recta',
        title: '1. Cerradura de Seis Cifras y Fracciones',
        narrative: 'Recoge las fichas del depósito para fabricar el Decodificador de 6 Cifras 4.º y calibra escalas numéricas, valor posicional y fracciones frecuentes.',
        requiredTool: 'decodificador4',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'ficha_cifra4', label: 'Ficha de Cifras', clue: 'Escala de 500 en 500: 12.000 · 12.500 · 13.000 · 13.500.' },
          { x: 3, z: 9, itemId: 'ficha_cifra4', label: 'Ficha de Cifras', clue: 'Fracciones frecuentes: 1/2 = 0,50 · 1/4 = 0,25 · 3/4 = 0,75 · 1/10 = 0,10.' },
          { x: -7, z: -8, itemId: 'lingote_cuarto4', label: 'Lingote Decimal', clue: 'En 458.320, el 5 ocupa la decena de mil (50.000).' }
        ],
        challengeType: 'number_mechanism',
        hints: [
          'En la escala de 500 en 500, suma 500 a 13.000 para llegar a 13.500. En la de 1.000, después de 48.000 va 49.000.',
          'Recuerda que 1/2 equivale a 0,50 y 1/4 equivale a 0,25.',
          'Doscientos cuatro mil quinientos se escribe 204.500.'
        ],
        data: {
          dials: [
            { id: 'esc4a', label: 'Sigue de 500 en 500: 12.500, 13.000, ...', min: 12500, max: 16000, step: 500, initial: 12500, answer: 13500, unit: '' },
            { id: 'esc4b', label: 'Sigue de 1.000 en 1.000: 47.000, 48.000, ...', min: 46000, max: 52000, step: 1000, initial: 47000, answer: 49000, unit: '' },
            { id: 'esc4c', label: '¿Cuántos cuartos (1/4) forman 2 enteros completos?', min: 2, max: 12, step: 1, initial: 4, answer: 8, unit: '' },
            { id: 'esc4d', label: 'Precio en pesos: $12,50 + $7,50 =', min: 15, max: 30, step: 1, initial: 18, answer: 20, unit: '$' }
          ],
          numberLineTitle: '2. Recta numérica (fracciones frecuentes y decimales)',
          numberLine: {
            prompt: 'Ubica en la recta numérica la fracción equivalente a 1/2 (0,50):',
            min: 0, max: 1, step: 0.05, answer: 0.5, tolerance: 0.03
          },
          scientificPickTitle: '3. Lectura y escritura de números de hasta seis cifras',
          scientificPick: {
            prompt: '¿Qué número corresponde a "doscientos cuatro mil quinientos"?',
            options: ['24.500', '204.500', '200.450', '2.040.500'],
            answerIndex: 1
          }
        },
        rewardXp: 150,
        unlockMessage: 'Cerradura de seis cifras y fracciones desbloqueada.'
      },
      {
        id: 'mat4_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 8–12',
        pci: 'PCI 4.º · Planos, perímetros de rectángulos/cuadrados/triángulos, unidades convencionales y cuerpos 3D',
        title: '2. El Puente y Cerco del Refugio',
        narrative: 'Coloca los 6 bloques azules del puente guía en el mundo 3D, fabrica el Compás y Escuadra 4.º y mide perímetros y conversiones para cercar el refugio.',
        requiredTool: 'escuadra4',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -6, z: 3 },
        chestPositions: [
          { x: -13, z: 0, itemId: 'bloque_plano4', label: 'Bloque de Plano', clue: 'Perímetro = suma de todos los lados del contorno.' },
          { x: -5, z: 12, itemId: 'bloque_plano4', label: 'Bloque de Plano', clue: 'Un rectángulo tiene pares de lados iguales y cuatro ángulos rectos (90°).' },
          { x: 11, z: 6, itemId: 'compas4', label: 'Compás Escolar', clue: 'Un metro tiene 100 centímetros (3 m = 300 cm).' }
        ],
        challengeType: 'geometry_simela',
        hints: [
          'Si un patio rectangular mide 6 m de largo y 4 m de ancho, su perímetro es 6 + 6 + 4 + 4 = 20 m.',
          'Un cuadrado de 5 m de lado tiene 4 lados iguales: 5 × 4 = 20 m. Y 300 cm = 3 m.',
          'Completa los 6 bloques azules del puente en el escenario 3D.'
        ],
        data: {
          diagramTitle: 'Plano de la plaza rectangular del refugio',
          tank: { lengthM: 6, widthM: 4, heightCm: 300, widthLabel: 'Ancho: 4 m', heightLabel: '300 cm' },
          questions: [
            { id: 'conv4m', label: 'Convierte 300 cm a metros', answer: 3, unit: 'm' },
            { id: 'per4r', label: 'Perímetro de la plaza rectangular (6 m × 4 m)', answer: 20, unit: 'm' },
            { id: 'per4c', label: 'Perímetro de un cantero cuadrado de 5 m de lado', answer: 20, unit: 'm' },
            { id: 'per4t', label: 'Perímetro de un triángulo de lados 4 m, 5 m y 6 m', answer: 15, unit: 'm' }
          ],
          solidClassify: {
            prompt: '¿Qué cuerpo geométrico tiene 2 bases triangulares y 3 caras laterales rectangulares?',
            options: ['Cubo', 'Prisma de base triangular', 'Prisma de base rectangular', 'Esfera'],
            answerIndex: 1
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente construido y perímetros del refugio verificados.'
      },
      {
        id: 'mat4_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP Mat 13–14',
        pci: 'PCI 4.º · Tablas, gráficos de barras, noción de media y sucesos posibles, imposibles y seguros',
        title: '3. Tabla de Recolección de la Aldea',
        narrative: 'Reúne los registros de campo, fabrica el Tablero de Datos 4.º y calcula la media sencilla y la probabilidad de los sucesos del taller.',
        requiredTool: 'analizador4',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 6, z: -12, itemId: 'registro_dato4', label: 'Registro de Campo', clue: 'Para hallar la media, suma los valores y divide por la cantidad de días.' },
          { x: -4, z: -14, itemId: 'registro_dato4', label: 'Registro de Campo', clue: 'Si una bolsa solo tiene fichas rojas, sacar una azul es IMPOSIBLE.' },
          { x: 13, z: -3, itemId: 'registro_dato4', label: 'Registro de Campo', clue: 'La moda es el valor que aparece más veces.' }
        ],
        challengeType: 'stats_lab',
        hints: [
          'Datos del gráfico: 4 + 8 + 8 + 10 + 10 = 40. Como hay 5 días, la media es 40 ÷ 5 = 8.',
          'Tanto 8 como 10 aparecen dos veces; si el jueves se suman 8 bloques, ¡revisa el valor más frecuente marcado en el gráfico!',
          'Si en la caja hay 5 piedras y 1 gema, es más probable sacar una piedra que una gema.'
        ],
        data: {
          diagramTitle: 'Gráfico de barras · Bloques reunidos por día',
          dataset: [
            { label: 'Lun', value: 4 },
            { label: 'Mar', value: 8 },
            { label: 'Mié', value: 8 },
            { label: 'Jue', value: 8 },
            { label: 'Vie', value: 12 }
          ],
          modaAnswer: 8,
          mediaAnswer: 8,
          categories: ['Seguro', 'Imposible', 'Más probable', 'Menos probable'],
          events: [
            { id: 'ev4a', text: 'Sacar un número menor que 7 al tirar un dado común de 6 caras', answer: 'Seguro' },
            { id: 'ev4b', text: 'Sacar el número 9 al tirar un dado común de 6 caras', answer: 'Imposible' },
            { id: 'ev4c', text: 'Sacar una bolilla azul de una caja con 7 azules y 1 blanca', answer: 'Más probable' },
            { id: 'ev4d', text: 'Sacar una bolilla blanca de esa caja con 7 azules y 1 blanca', answer: 'Menos probable' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Tablas, media y estimaciones de azar verificadas.'
      },
      {
        id: 'mat4_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 3–6',
        pci: 'PCI 4.º · Multiplicación en proporcionalidad de dos variables y repartos equitativos',
        title: '4. Taller de Proporciones y Repartos',
        narrative: 'Usa el Calculador de Repartos 4.º para completar la tabla de cajas proporcionales, repartir ladrillos en bolsas y distinguir la tarifa no proporcional.',
        requiredTool: 'calculador4',
        beaconPos: { x: 12, z: 4 },
        chestPositions: [
          { x: 10, z: 10, itemId: 'pieza_reparto4', label: 'Pieza de Reparto', clue: 'Si 1 caja trae 12 antorchas, 3 cajas traen 3 × 12 = 36.' },
          { x: -11, z: -10, itemId: 'pieza_reparto4', label: 'Pieza de Reparto', clue: 'Para repartir 120 ladrillos en partes iguales, divide 120 por la cantidad de carros.' },
          { x: 9, z: -11, itemId: 'ficha_combo4', label: 'Ficha Combinatoria', clue: 'Una regla con un costo fijo extra no crece al doble cuando compras el doble.' }
        ],
        challengeType: 'proportion_table',
        hints: [
          'En la tabla de antorchas multiplica siempre por 12: 3 × 12 = 36, 5 × 12 = 60, 8 × 12 = 96.',
          'Para repartir 120 ladrillos en partes iguales: 120 ÷ 4 = 30, 120 ÷ 6 = 20, 120 ÷ 10 = 12.',
          'El flete cobra $500 fijos aunque pidas pocas cajas: no es proporcional.'
        ],
        data: {
          directTable: {
            title: 'Antorchas según cajas (1 caja = 12)',
            xLabel: 'Cajas',
            yLabel: 'Antorchas',
            rows: [
              { x: 1, y: 12, editable: false },
              { x: 3, answer: 36, editable: true },
              { x: 5, answer: 60, editable: true },
              { x: 8, answer: 96, editable: true }
            ]
          },
          inverseTable: {
            title: 'Reparto equitativo de 120 ladrillos',
            xLabel: 'Carros',
            yLabel: 'Ladrillos c/u',
            rows: [
              { x: 2, y: 60, editable: false },
              { x: 4, answer: 30, editable: true },
              { x: 6, answer: 20, editable: true },
              { x: 10, answer: 12, editable: true }
            ]
          },
          nonProportionalPick: {
            prompt: '¿Cuál de estas situaciones NO es directamente proporcional?',
            options: [
              'Cada paquete trae 8 galletitas',
              'Cada entrada cuesta $400 sin descuentos ni recargos',
              'El envío cobra $500 fijos más $200 por cada caja',
              'Cada metro de soga cuesta $150'
            ],
            answerIndex: 2
          }
        },
        rewardXp: 170,
        unlockMessage: 'Tablas de multiplicación proporcional y reparto resueltas.'
      },
      {
        id: 'mat4_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 3–6',
        pci: 'PCI 4.º · Múltiplos, divisores, divisibilidad por 2, 5 y 10, primos, compuestos y combinatoria',
        title: '5. Puerta de Múltiplos y Combinaciones',
        narrative: 'Abre la puerta del almacén calculando combinaciones posibles de uniformes, criterios de divisibilidad por 2, 5 y 10, y propiedades de la multiplicación.',
        requiredTool: 'calculador4',
        beaconPos: { x: -12, z: -4 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Combinatoria de dos variables: 4 remeras × 3 gorras = 12 conjuntos distintos.',
          'Un número es divisible por 2, 5 y 10 a la vez cuando termina en 0.',
          'Los números primos tienen exactamente dos divisores: el 1 y sí mismos (por ejemplo, el 7).'
        ],
        data: {
          inputs: [
            { id: 'comb4', label: 'Conjuntos posibles con 4 remeras y 3 gorras distintas', answer: 12, unit: 'conjuntos' },
            { id: 'mult4', label: 'Mayor múltiplo de 5 menor que 48', answer: 45, unit: '' },
            { id: 'div4', label: 'Cantidad de divisores que tiene el número 12 (1,2,3,4,6,12)', answer: 6, unit: 'divisores' },
            { id: 'asoc4', label: 'Usa propiedad asociativa: (25 × 4) × 7 =', answer: 700, unit: '' }
          ],
          pick: {
            prompt: '¿Qué número es divisible por 2, por 5 y por 10 al mismo tiempo?',
            options: ['45', '72', '130', '85'],
            answerIndex: 2
          }
        },
        rewardXp: 150,
        unlockMessage: 'Puerta de múltiplos, divisibilidad y combinatoria abierta.'
      },
      {
        id: 'mat4_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 3–6',
        pci: 'PCI 4.º · División por dos cifras y análisis del resto en repartos y particiones',
        title: '6. El Reparto y el Resto del Depósito',
        narrative: 'Resuelve repartos con división por dos cifras y analiza qué hacer con el resto cuando se cargan cajas o se arman equipos.',
        requiredTool: 'calculador4',
        beaconPos: { x: 11, z: -10 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          '150 ÷ 12 = 12 cajas completas (12 × 12 = 144) y sobran 6 botellas de resto.',
          'Si necesito transportar TODAS las 150 botellas sin dejar ninguna suelta, necesito 13 cajas.',
          '240 ÷ 15 = 16 exacto, con resto 0.'
        ],
        data: {
          inputs: [
            { id: 'div150', label: 'Cajas completas de 12 botellas que se llenan con 150 botellas', answer: 12, unit: 'cajas' },
            { id: 'rest150', label: '¿Cuántas botellas sobran (resto) al llenar esas 12 cajas?', answer: 6, unit: 'botellas' },
            { id: 'totalcaj', label: 'Cajas necesarias en total para trasladar las 150 botellas sin dejar ninguna', answer: 13, unit: 'cajas' },
            { id: 'div240', label: 'Resuelve la división por dos cifras: 240 ÷ 15 =', answer: 16, unit: '' }
          ],
          pick: {
            prompt: 'En un viaje van 50 chicos en combis de 12 asientos. Si 50 ÷ 12 = 4 y sobran 2, ¿qué significa el resto?',
            options: [
              'Que alcanzan 4 combis y sobran 2 asientos libres',
              'Que quedan 2 chicos sin lugar si no se suma una 5.ª combi',
              'Que cada combi lleva 14 chicos',
              'Que el resto se descarta y no viajan'
            ],
            answerIndex: 1
          }
        },
        rewardXp: 160,
        unlockMessage: 'División por dos cifras y análisis del resto completados.'
      },
      {
        id: 'mat4_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 1–2',
        pci: 'PCI 4.º · Decimales de una o dos cifras en dinero, precios, vueltos y cálculo mental',
        title: '7. Mercado de Precios Decimales',
        narrative: 'Suma y resta precios decimales de hasta dos cifras en el mercado de la aldea y calcula vueltos con estrategias mentales.',
        requiredTool: 'decodificador4',
        beaconPos: { x: -10, z: 10 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Suma primero los pesos enteros y luego los centavos: $24,50 + $15,25 = $39,75.',
          'Para el vuelto desde $100 cuando gastas $64,50: de 64,50 a 65 hay 0,50 y de 65 a 100 hay 35 → $35,50.',
          'Diez monedas de $0,50 equivalen a $5.'
        ],
        data: {
          inputs: [
            { id: 'prc1', label: 'Total por cuaderno ($24,50) y lápiz ($15,25)', answer: 39.75, unit: '$' },
            { id: 'prc2', label: 'Vuelto al pagar $64,50 con un billete de $100', answer: 35.5, unit: '$' },
            { id: 'prc3', label: 'Valor total de 10 monedas de $0,50', answer: 5, unit: '$' },
            { id: 'prc4', label: 'Cálculo mental: 3.500 + 2.500 + 1.000 =', answer: 7000, unit: '' }
          ],
          pick: {
            prompt: '¿Cuál de estas escrituras decimales representa el precio MAYOR?',
            options: ['$12,09', '$12,9', '$12,45', '$11,99'],
            answerIndex: 1
          }
        },
        rewardXp: 150,
        unlockMessage: 'Cuentas decimales y vueltos del mercado resueltos.'
      },
      {
        id: 'mat4_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 7',
        pci: 'PCI 4.º · Fracciones frecuentes menores, iguales y mayores que la unidad',
        title: '8. Clasificador de Fracciones Frecuentes',
        narrative: 'Ordena las porciones de pan y agua del depósito distinguiendo si cada fracción es menor, igual o mayor que 1 entero.',
        requiredTool: 'decodificador4',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Cuando el numerador es menor que el denominador (ej. 3/4), la fracción es menor que 1 unidad.',
          'Cuando numerador y denominador son iguales (ej. 4/4 u 8/8), equivale exactamente a 1 unidad.',
          'Cuando el numerador supera al denominador (ej. 5/4 o 3/2), la fracción es mayor que 1 unidad.'
        ],
        data: {
          instruction: 'Clasifica cada fracción comparándola con 1 entero:',
          categories: ['Menor que 1 entero', 'Igual a 1 entero', 'Mayor que 1 entero'],
          items: [
            { id: 'fr4a', text: '3/4 de litro de agua', answer: 'Menor que 1 entero' },
            { id: 'fr4b', text: '4/4 de una barra de chocolate', answer: 'Igual a 1 entero' },
            { id: 'fr4c', text: '5/4 de kilogramo de harina', answer: 'Mayor que 1 entero' },
            { id: 'fr4d', text: '1/10 de metro de cinta', answer: 'Menor que 1 entero' },
            { id: 'fr4e', text: '3/2 de alfajores (1 entero y 1/2)', answer: 'Mayor que 1 entero' },
            { id: 'fr4f', text: '10/10 de una pizza dividida en décimos', answer: 'Igual a 1 entero' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Fracciones frecuentes comparadas con la unidad.'
      },
      {
        id: 'mat4_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 8–10',
        pci: 'PCI 4.º · Desigualdad triangular, propiedades de rectángulos/cuadrados y cuerpos 3D',
        title: '9. Prueba de Triángulos y Cuerpos',
        narrative: 'Antes de cortar vigas para los techos de la aldea, clasifica qué tríos de varillas pueden formar un triángulo y qué cuerpo posee cada conjunto de caras.',
        requiredTool: 'escuadra4',
        beaconPos: { x: -12, z: 2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Desigualdad triangular: la suma de los dos lados más cortos debe ser MAYOR que el lado más largo.',
          'Por ejemplo, con 2 cm, 3 cm y 8 cm NO se cierra (2 + 3 = 5 < 8).',
          'Un cubo tiene 6 caras cuadradas; un prisma rectangular tiene 6 caras rectangulares.'
        ],
        data: {
          instruction: 'Clasifica cada enunciado geométrico según corresponda:',
          categories: ['Sí forma triángulo', 'No forma triángulo', 'Propiedad de cuerpos/cuadriláteros'],
          items: [
            { id: 'tg1', text: 'Varillas de 4 cm, 5 cm y 6 cm (4 + 5 > 6)', answer: 'Sí forma triángulo' },
            { id: 'tg2', text: 'Varillas de 2 cm, 3 cm y 8 cm (2 + 3 < 8)', answer: 'No forma triángulo' },
            { id: 'tg3', text: 'Varillas de 3 cm, 3 cm y 6 cm (3 + 3 = 6)', answer: 'No forma triángulo' },
            { id: 'tg4', text: 'Varillas de 5 cm, 5 cm y 5 cm', answer: 'Sí forma triángulo' },
            { id: 'tg5', text: 'Cuadrado: cuatro lados iguales y cuatro ángulos rectos', answer: 'Propiedad de cuerpos/cuadriláteros' },
            { id: 'tg6', text: 'Cubo: 6 caras cuadradas iguales y 12 aristas', answer: 'Propiedad de cuerpos/cuadriláteros' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Propiedades de triángulos, cuadriláteros y prismas validadas.'
      },
      {
        id: 'mat4_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 11–12',
        pci: 'PCI 4.º · Unidades convencionales de longitud, peso y capacidad y perímetros',
        title: '10. Almacén de Longitud, Peso y Capacidad',
        narrative: 'Verifica las últimas cargas de longitud, peso y capacidad en el depósito central de la aldea.',
        requiredTool: 'escuadra4',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          '1 kilómetro = 1.000 metros. Medio kilogramo (1/2 kg) = 500 gramos.',
          '2 litros = 2.000 mililitros. Cada botella de 500 mL entra 2 veces en 1 litro.',
          'Un terreno cuadrado de 12 m de lado necesita 12 × 4 = 48 m de alambre.'
        ],
        data: {
          inputs: [
            { id: 'km4', label: 'Convierte 2 kilómetros a metros', answer: 2000, unit: 'm' },
            { id: 'kg4', label: 'Gramos equivalentes a 1/2 kilogramo', answer: 500, unit: 'g' },
            { id: 'lit4', label: 'Botellas de 500 mL que se llenan con 2 litros (2.000 mL)', answer: 4, unit: 'botellas' },
            { id: 'cer4', label: 'Perímetro de una huerta cuadrada de 12 m de lado', answer: 48, unit: 'm' }
          ],
          pick: {
            prompt: '¿Qué unidad convencional conviene para expresar la distancia entre dos ciudades de Mendoza?',
            options: ['Milímetros (mm)', 'Gramos (g)', 'Kilómetros (km)', 'Mililitros (mL)'],
            answerIndex: 2
          }
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 4.º grado!'
      }
    ]
  },
  {
    id: 'lengua',
    gradeId: '4to',
    name: 'Lengua',
    worldTitle: 'Biblioteca del Valle Lector',
    subtitle: 'Oralidad, leyendas, paratextos, textos expositivos, clases de palabras, sintaxis y ortografía',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xc2e2ff,
      fogColor: 0xc2e2ff,
      groundTop: '#56ab74',
      groundSide: '#785a42',
      rock: '#8b97a6',
      accentBlock: '#2563eb',
      water: '#38bdf8',
      treeLeaf: '#2e8b57',
      treeTrunk: '#5c4033',
      seed: 3204
    },
    toolCatalog: {
      pluma4: {
        id: 'pluma4',
        name: 'Pluma Narradora 4.º',
        icon: 'feather',
        recipe: { pergamino4: 2, tinta4: 1 },
        description: 'Analiza relatos, exposiciones orales, textos expositivos y paratextos.'
      },
      lupa_lexica4: {
        id: 'lupa_lexica4',
        name: 'Lupa Gramatical 4.º',
        icon: 'book',
        recipe: { ficha_lexica4: 2, sello_silaba4: 1 },
        description: 'Distingue clases de oraciones, palabras, sujeto/predicado, diptongo y ortografía.'
      }
    },
    missions: [
      {
        id: 'len4_m1',
        order: 1,
        areaId: 'lengua',
        eje: 'Producción oral',
        ap: 'AP Lengua 1–2',
        pci: 'PCI 4.º · Narración oral respetando partes y exposiciones sobre un tema con detalles',
        title: '1. Relato de la Expedición al Valle',
        narrative: 'Recoge los pergaminos para fabricar la Pluma Narradora 4.º y ayuda a organizar una exposición oral clara con inicio, desarrollo y cierre.',
        requiredTool: 'pluma4',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'pergamino4', label: 'Pergamino Oral', clue: 'Toda narración ordenada presenta situación inicial, conflicto o desarrollo y cierre.' },
          { x: 5, z: 8, itemId: 'pergamino4', label: 'Pergamino Oral', clue: 'Al exponer un tema, incluye información relevante y ejemplos claros para quien escucha.' },
          { x: -8, z: -6, itemId: 'tinta4', label: 'Frasco de Tinta', clue: 'Responder preguntas de los oyentes ayuda a ampliar los detalles de la exposición.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'En una exposición breve sobre un lugar, primero se presenta el lugar, luego sus características principales y al final una conclusión.',
          'Las anécdotas sin relación con el tema distraen al público.'
        ],
        data: {
          passage: 'Guía de exposición oral en el campamento: "Hoy les voy a contar sobre el Puente del Inca en Mendoza. Primero, está ubicado en la cordillera a más de 2.700 metros de altura. Segundo, sus colores amarillos y naranjas se forman por las aguas termales ricas en minerales que bajan por la roca. Para terminar, es un área natural protegida que debemos cuidar sin arrojar residuos".',
          literalPrompt: 'Según la guía, ¿qué explica el expositor en el desarrollo (segundo momento)?',
          evidenceOptions: [
            'Dónde queda el puente y qué llevar en la mochila',
            'Cómo se forman los colores del puente gracias a las aguas termales con minerales',
            'Un chiste sobre viajeros de otra ciudad',
            'Una lista de precios de recuerdos turísticos'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la exposición resulta clara y adecuada para sus compañeros?',
          inferentialOptions: [
            'Porque usa palabras difíciles sin explicarlas',
            'Porque ordena la presentación, aporta detalles relevantes del lugar y cierra con un mensaje de cuidado',
            'Porque repite la misma frase tres veces sin agregar datos',
            'Porque omite el lugar donde se encuentra el puente'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Exposición oral organizada con inicio, desarrollo y cierre.'
      },
      {
        id: 'len4_m2',
        order: 2,
        areaId: 'lengua',
        eje: 'Comprensión lectora',
        ap: 'AP Lengua 3–5',
        pci: 'PCI 4.º · Leyendas y cuentos maravillosos: personajes, conflicto, resolución e inferencias',
        title: '2. La Leyenda del Cóndor Mensajero',
        narrative: 'Lee la leyenda encontrada en la biblioteca del valle y responde con evidencia textual e inferencias.',
        requiredTool: 'pluma4',
        beaconPos: { x: -7, z: 5 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'El conflicto aparece cuando la sequía bloquea el arroyo y nadie puede cruzar el desfiladero.',
          'La resolución ocurre cuando el cóndor guía a los pobladores hasta una vertiente oculta.'
        ],
        data: {
          passage: 'Cuenta una leyenda andina que hace mucho tiempo una aldea de montaña sufrió una gran sequía porque un derrumbe tapó su arroyo. Nadie lograba encontrar agua entre los cerros altos. Una mañana, un joven observó que un cóndor volaba siempre hacia la misma quebrada rocosa. Siguió su vuelo paciente hasta descubrir una vertiente cristalina escondida entre las piedras, salvando así a toda la comunidad.',
          literalPrompt: '¿Cuál fue el conflicto que puso en peligro a la aldea según el relato?',
          evidenceOptions: [
            'Una tormenta de nieve cubrió las casas',
            'Un derrumbe tapó el arroyo y provocó una gran sequía',
            'El cóndor se perdió en el bosque',
            'Los pobladores olvidaron cómo construir casas'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué valor muestra el joven al observar el vuelo del cóndor?',
          inferentialOptions: [
            'Desinterés por lo que ocurre en su comunidad',
            'Atención a las señales de la naturaleza y perseverancia para ayudar a su aldea',
            'Miedo a caminar por los senderos cercanos',
            'Deseo de cazar al ave de las montañas'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Leyenda analizada en sus partes y sentido.'
      },
      {
        id: 'len4_m3',
        order: 3,
        areaId: 'lengua',
        eje: 'Comprensión lectora',
        ap: 'AP Lengua 6–7',
        pci: 'PCI 4.º · Clases de textos (leyenda, diálogo, explicativo, publicidad, contratapa) y paratextos',
        title: '3. Clasificador de Portadores y Paratextos',
        narrative: 'Organiza los carteles y fragmentos encontrados en la biblioteca según la clase de texto o función del paratexto.',
        requiredTool: 'pluma4',
        beaconPos: { x: 2, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'La contratapa resume la obra en la parte posterior de un libro para invitar a leerlo.',
          'Los epígrafes son textos breves que acompañan y explican una imagen o mapa.',
          'La publicidad busca convencer de adquirir un producto o servicio.'
        ],
        data: {
          instruction: 'Relaciona cada fragmento o recurso con su clase de texto o paratexto:',
          categories: ['Texto explicativo', 'Publicidad / Propaganda', 'Diálogo / Narración', 'Paratexto (epígrafe / contratapa)'],
          items: [
            { id: 'tx1', text: '"Los hongos no fabrican su propio alimento como las plantas; se nutren descomponiendo materia."', answer: 'Texto explicativo' },
            { id: 'tx2', text: '"¡Cuida el agua de la acequia! Cierra la canilla cuando no la uses."', answer: 'Publicidad / Propaganda' },
            { id: 'tx3', text: '—¿Trajiste la brújula? —preguntó Sofía mientras miraba el mapa.', answer: 'Diálogo / Narración' },
            { id: 'tx4', text: 'Foto de la laguna con pie de imagen: "Vista del humedal de Guanacache en primavera."', answer: 'Paratexto (epígrafe / contratapa)' },
            { id: 'tx5', text: '"En estas páginas vivirás tres aventuras por los cerros mendocinos..." (reverso del libro)', answer: 'Paratexto (epígrafe / contratapa)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Portadores textuales y paratextos clasificados.'
      },
      {
        id: 'len4_m4',
        order: 4,
        areaId: 'lengua',
        eje: 'Comprensión y escritura',
        ap: 'AP Lengua 3–7',
        pci: 'PCI 4.º · Orden cronológico de hechos y conectores temporales',
        title: '4. Crónica de la Biblioteca Antigua',
        narrative: 'Las páginas de una crónica quedaron mezcladas. Ordénalas cronológicamente del 1 al 4 siguiendo los conectores temporales.',
        requiredTool: 'pluma4',
        beaconPos: { x: 12, z: 3 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Comienza con la situación inicial ("Al amanecer, los exploradores...").',
          'Continúa con "Más tarde" o "Luego", sigue "En ese momento" con el problema, y cierra con "Finalmente".'
        ],
        data: {
          instruction: 'Ordena las escenas de la crónica respetando la secuencia temporal (1 a 4):',
          steps: [
            { id: 'cr1', text: 'Al amanecer, Sofía y Mateo llegaron a la entrada de la biblioteca con sus mochilas.', correctOrder: 1 },
            { id: 'cr2', text: 'Luego, encontraron un mapa antiguo guardado dentro de un cofre de madera.', correctOrder: 2 },
            { id: 'cr3', text: 'De pronto, una ráfaga de viento desordenó las fichas del catálogo sobre el piso.', correctOrder: 3 },
            { id: 'cr4', text: 'Finalmente, ordenaron todas las fichas por tema y recuperaron el libro perdido.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Secuencia narrativa reconstruida con conectores temporales.'
      },
      {
        id: 'len4_m5',
        order: 5,
        areaId: 'lengua',
        eje: 'Escritura',
        ap: 'AP Lengua 8–9',
        pci: 'PCI 4.º · Texto expositivo de al menos dos párrafos y revisión de borradores',
        title: '5. Diario de Campo en Dos Párrafos',
        narrative: 'Revisa el borrador de un diario de campo de dos párrafos sobre el algarrobo mendocino para que tenga coherencia, detalles y buena puntuación.',
        requiredTool: 'pluma4',
        beaconPos: { x: -11, z: -5 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Cada párrafo desarrolla un subtema: el primero describe el árbol y el segundo explica su importancia.',
          'Al revisar un borrador, controlamos que las ideas estén conectadas, haya punto y aparte entre párrafos y no falten detalles.'
        ],
        data: {
          passage: 'Borrador revisado — Párrafo 1: El algarrobo dulce es un árbol autóctono de Mendoza adaptado a climas secos. Posee raíces muy profundas que buscan agua bajo tierra y una copa ancha que brinda abundante sombra.\nPárrafo 2: Además, sus frutos llamados algarrobas fueron alimento clave para los pueblos huarpes y hoy siguen aprovechándose para hacer harina y patay.',
          literalPrompt: '¿Cuál es el tema específico que agrega el Párrafo 2 respecto del Párrafo 1?',
          evidenceOptions: [
            'La profundidad de sus raíces en el suelo seco',
            'El aprovechamiento de sus frutos (algarrobas) para alimentación desde los pueblos huarpes',
            'La altura exacta de las montañas nevadas',
            'Una lista de herramientas para cortar madera'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es correcto separar el texto en dos párrafos distintos?',
          inferentialOptions: [
            'Porque cada párrafo tiene menos de cinco palabras',
            'Porque el primer párrafo describe características físicas del árbol y el segundo trata su uso alimenticio y cultural',
            'Porque en el segundo párrafo cambia de tema hacia los planetas',
            'Porque el texto expositivo nunca lleva título ni puntos'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 160,
        unlockMessage: 'Borrador expositivo de dos párrafos revisado con criterio.'
      },
      {
        id: 'len4_m6',
        order: 6,
        areaId: 'lengua',
        eje: 'Reflexión sobre la lengua',
        ap: 'AP Lengua 10–11',
        pci: 'PCI 4.º · Clases de oraciones según la actitud del hablante y registros formal/informal',
        title: '6. Intención de las Oraciones y Registro',
        narrative: 'Fabrica la Lupa Gramatical 4.º con las fichas léxicas y clasifica cada mensaje según su intención comunicativa.',
        requiredTool: 'lupa_lexica4',
        beaconPos: { x: 10, z: -10 },
        chestPositions: [
          { x: -12, z: 1, itemId: 'ficha_lexica4', label: 'Ficha Léxica', clue: 'Oración imperativa: da una orden o pedido ("Cierra la puerta").' },
          { id: 'ficha2', x: 6, z: 12, itemId: 'ficha_lexica4', label: 'Ficha Léxica', clue: 'Oración desiderativa: expresa un deseo ("Ojalá llueva pronto"). Dubitativa: duda ("Quizás lleguemos hoy").' },
          { x: -3, z: -14, itemId: 'sello_silaba4', label: 'Sello de Sílaba', clue: 'Registro formal se usa en notas escolares o autoridades; informal, entre amigos.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Las oraciones interrogativas preguntan (¿...?) y las exclamativas expresan sorpresa o emoción (¡...!).',
          'Las enunciativas afirman o niegan un hecho.'
        ],
        data: {
          instruction: 'Clasifica cada oración según su intención:',
          categories: ['Interrogativa / Exclamativa', 'Enunciativa (afirmativa/negativa)', 'Imperativa (orden/pedido)', 'Desiderativa / Dubitativa'],
          items: [
            { id: 'or1', text: '¿Dónde guardaron la llave del observatorio?', answer: 'Interrogativa / Exclamativa' },
            { id: 'or2', text: 'Los alumnos de cuarto grado no dejaron basura en el patio.', answer: 'Enunciativa (afirmativa/negativa)' },
            { id: 'or3', text: 'Ordenen los libros en el estante superior antes de salir.', answer: 'Imperativa (orden/pedido)' },
            { id: 'or4', text: 'Ojalá podamos visitar la reserva natural este viernes.', answer: 'Desiderativa / Dubitativa' },
            { id: 'or5', text: 'Quizás mañana observemos el vuelo de un cóndor.', answer: 'Desiderativa / Dubitativa' },
            { id: 'or6', text: '¡Qué hermoso quedó el mural del aula!', answer: 'Interrogativa / Exclamativa' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Intenciones oracionales identificadas.'
      },
      {
        id: 'len4_m7',
        order: 7,
        areaId: 'lengua',
        eje: 'Reflexión sobre la lengua',
        ap: 'AP Lengua 10–11',
        pci: 'PCI 4.º · Sustantivos, adjetivos, verbos en indicativo, pronombres personales, sinónimos y antónimos',
        title: '7. Laboratorio de Clases de Palabras',
        narrative: 'Clasifica sustantivos, adjetivos, verbos en tiempos simples del indicativo y pronombres personales para decodificar un pergamino.',
        requiredTool: 'lupa_lexica4',
        beaconPos: { x: -10, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Los sustantivos nombran seres, objetos o lugares; los adjetivos indican cómo son.',
          'Los verbos expresan acciones o estados (caminaron, dibujará); los pronombres personales reemplazan nombres (nosotros, ella).'
        ],
        data: {
          instruction: 'Ubica cada palabra subrayada en su categoría gramatical:',
          categories: ['Sustantivo', 'Adjetivo', 'Verbo (indicativo)', 'Pronombre personal'],
          items: [
            { id: 'cp1', text: 'cordillera (en "la alta cordillera")', answer: 'Sustantivo' },
            { id: 'cp2', text: 'luminosa (en "la baliza luminosa")', answer: 'Adjetivo' },
            { id: 'cp3', text: 'construyeron (en "construyeron un puente")', answer: 'Verbo (indicativo)' },
            { id: 'cp4', text: 'nosotros (en "nosotros leímos el cuento")', answer: 'Pronombre personal' },
            { id: 'cp5', text: 'antiguo (en "el mapa antiguo")', answer: 'Adjetivo' },
            { id: 'cp6', text: 'ella (en "ella encontró la pista")', answer: 'Pronombre personal' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Clases de palabras clasificadas con precisión.'
      },
      {
        id: 'len4_m8',
        order: 8,
        areaId: 'lengua',
        eje: 'Reflexión sobre la lengua',
        ap: 'AP Lengua 10–11',
        pci: 'PCI 4.º · Oración bimembre y unimembre, sujeto, predicado y núcleos',
        title: '8. Arquitectura Sintáctica de Mensajes',
        narrative: 'Analiza inscripciones de la biblioteca distinguiendo oraciones bimembres, unimembres y los núcleos de sujeto y predicado.',
        requiredTool: 'lupa_lexica4',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Oración bimembre: se puede dividir en Sujeto y Predicado ("Los chicos leen cuentos").',
          'Oración unimembre: no se divide en sujeto y predicado ("¡Buenos días!", "Llovió toda la tarde").',
          'El núcleo del sujeto suele ser un sustantivo; el núcleo del predicado verbal, un verbo conjugado.'
        ],
        data: {
          instruction: 'Clasifica cada expresión o parte subrayada:',
          categories: ['Oración Bimembre (OB)', 'Oración Unimembre (OU)', 'Núcleo del Sujeto', 'Núcleo del Predicado'],
          items: [
            { id: 'sx1', text: '"La maestra y los alumnos ordenaron la biblioteca."', answer: 'Oración Bimembre (OB)' },
            { id: 'sx2', text: '"¡Silencio en la sala!"', answer: 'Oración Unimembre (OU)' },
            { id: 'sx3', text: '"Nevó intensamente en la cordillera."', answer: 'Oración Unimembre (OU)' },
            { id: 'sx4', text: 'La palabra "exploradores" en: "Los valientes exploradores cruzaron el río."', answer: 'Núcleo del Sujeto' },
            { id: 'sx5', text: 'La palabra "descubrieron" en: "Las niñas descubrieron una cueva."', answer: 'Núcleo del Predicado' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Análisis sintáctico de oraciones y núcleos completado.'
      },
      {
        id: 'len4_m9',
        order: 9,
        areaId: 'lengua',
        eje: 'Reflexión sobre la lengua',
        ap: 'AP Lengua 10–11',
        pci: 'PCI 4.º · Diptongo e hiato, sílaba tónica, acentuación y normativa de B, V, C, S, Z, G, J y H',
        title: '9. Taller de Ortografía, Diptongo e Hiato',
        narrative: 'Repara mensajes antiguos distinguiendo diptongo, hiato, sílaba tónica y reglas de prefijos/sufijos con B, V, G, J y H.',
        requiredTool: 'lupa_lexica4',
        beaconPos: { x: -12, z: -1 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Diptongo: unión de dos vocales en la misma sílaba (cui-da-do, vien-to).',
          'Hiato: dos vocales juntas que se pronuncian en sílabas distintas (po-e-ta, rí-o).',
          'Se escriben con B las terminaciones -aba del pretérito (caminaba) y palabras con bio- / bi-.'
        ],
        data: {
          instruction: 'Clasifica cada palabra según el fenómeno ortográfico o silábico:',
          categories: ['Tiene diptongo', 'Tiene hiato', 'Norma B/V/H/G/J correcta', 'Palabra aguda / grave con tilde correcta'],
          items: [
            { id: 'or4a', text: 'cuidado (cui-da-do)', answer: 'Tiene diptongo' },
            { id: 'or4b', text: 'alegría (a-le-grí-a)', answer: 'Tiene hiato' },
            { id: 'or4c', text: 'caminaba (terminación -aba con B)', answer: 'Norma B/V/H/G/J correcta' },
            { id: 'or4d', text: 'hidrósfera (prefijo hidro- con H)', answer: 'Norma B/V/H/G/J correcta' },
            { id: 'or4e', text: 'árbol / canción (tilde según sílaba tónica)', answer: 'Palabra aguda / grave con tilde correcta' },
            { id: 'or4f', text: 'maíz (ma-íz)', answer: 'Tiene hiato' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Reglas ortográficas, diptongo e hiato verificados.'
      },
      {
        id: 'len4_m10',
        order: 10,
        areaId: 'lengua',
        eje: 'Literatura',
        ap: 'AP Lengua 12',
        pci: 'PCI 4.º · Lectura comprensiva y placentera de obras literarias y producción de contratapas',
        title: '10. Mural de Recomendaciones Literarias',
        narrative: 'Ayuda a armar el mural del proyecto de 6 libros anuales eligiendo los mejores datos para una contratapa literaria.',
        requiredTool: 'pluma4',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Una buena contratapa presenta al protagonista y el misterio inicial SIN contar el final del libro.',
          'Recomendar una lectura anima a otros compañeros a descubrir nuevas historias.'
        ],
        data: {
          passage: 'Contratapa del mural: "Cuando Lucía abre un viejo baúl en la casa de sus abuelos en San Rafael, descubre una brújula que no apunta al norte, sino hacia las antiguas acequias del valle. Junto a su hermano Tomás deberá descifrar tres acertijos antes de que caiga la tarde. Una aventura llena de misterio y amistad para lectores curiosos".',
          literalPrompt: '¿Qué encuentra Lucía en el baúl según la contratapa?',
          evidenceOptions: [
            'Un libro de matemática con ejercicios resueltos',
            'Una brújula que apunta hacia las antiguas acequias del valle',
            'Una llave de oro que abre un barco pirata',
            'El final completo de la historia'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la contratapa NO cuenta cómo termina el último acertijo?',
          inferentialOptions: [
            'Porque el autor se olvidó de escribir el final',
            'Para despertar la curiosidad del lector y animarlo a leer el libro completo',
            'Porque los libros de literatura no tienen resolución',
            'Porque solo describe la tapa delantera'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 4.º grado!'
      }
    ]
  },
  {
    id: 'naturales',
    gradeId: '4to',
    name: 'Ciencias Naturales',
    worldTitle: 'Reserva Andina de Mendoza',
    subtitle: 'Seres vivos de Mendoza, osteo-artro-muscular, materiales, imanes, geósfera y sistema solar',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0xaee5c8,
      fogColor: 0xaee5c8,
      groundTop: '#4da866',
      groundSide: '#78593c',
      rock: '#6c7a86',
      accentBlock: '#10b981',
      water: '#0ea5e9',
      treeLeaf: '#257d4b',
      treeTrunk: '#593d25',
      seed: 3304
    },
    toolCatalog: {
      kit_campo4: {
        id: 'kit_campo4',
        name: 'Kit de Reserva Andina 4.º',
        icon: 'microscope',
        recipe: { muestra_mza4: 2, lupa_bio4: 1 },
        description: 'Clasifica organismos de Mendoza, vertebrados/invertebrados y sistema osteo-artro-muscular.'
      },
      iman_lab4: {
        id: 'iman_lab4',
        name: 'Detector Magnético y Terrestre 4.º',
        icon: 'wind',
        recipe: { iman4: 2, mineral4: 1 },
        description: 'Prueba propiedades de materiales, imanes, estructura de la Tierra y sistema solar.'
      }
    },
    missions: [
      {
        id: 'cn4_m1',
        order: 1,
        areaId: 'naturales',
        eje: 'Seres vivos y ambiente',
        ap: 'AP CN 1–2',
        pci: 'PCI 4.º · Caracterización y diferenciación de animales, plantas, hongos y microorganismos',
        title: '1. Registro de Grupos de Seres Vivos',
        narrative: 'Explora los senderos de la reserva para fabricar el Kit de Reserva Andina 4.º y clasifica animales, plantas, hongos y microorganismos.',
        requiredTool: 'kit_campo4',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 7, itemId: 'muestra_mza4', label: 'Muestra Mendocina', clue: 'Las plantas fabrican su propio alimento usando luz solar; los animales deben buscar alimento.' },
          { x: 5, z: 9, itemId: 'muestra_mza4', label: 'Muestra Mendocina', clue: 'Los hongos no son plantas: absorben nutrientes de restos orgánicos.' },
          { x: -9, z: -6, itemId: 'lupa_bio4', label: 'Lupa de Campo', clue: 'Los microorganismos solo pueden verse con microscopio (ej. bacterias y levaduras).' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'La jarilla y el algarrobo producen su propio alimento mediante fotosíntesis.',
          'Los hongos de sombrero y los mohos pertenecen al grupo de los hongos.'
        ],
        data: {
          instruction: 'Clasifica cada ser vivo observando sus características principales:',
          categories: ['Animal', 'Planta', 'Hongo', 'Microorganismo'],
          items: [
            { id: 'sv1', text: 'Guanaco que se desplaza por la estepa mendocina buscando pasturas', answer: 'Animal' },
            { id: 'sv2', text: 'Jarilla que fabrica su alimento con luz del sol y raíces profundas', answer: 'Planta' },
            { id: 'sv3', text: 'Champiñón / hongo de sombrero que crece sobre restos húmedos', answer: 'Hongo' },
            { id: 'sv4', text: 'Bacteria láctica microscópica que solo se observa al microscopio', answer: 'Microorganismo' },
            { id: 'sv5', text: 'Algarrobo dulce con hojas pequeñas que reducen la pérdida de agua', answer: 'Planta' },
            { id: 'sv6', text: 'Cóndor andino que sobrevuela las cumbres', answer: 'Animal' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Cuatro grupos de seres vivos diferenciados en la reserva.'
      },
      {
        id: 'cn4_m2',
        order: 2,
        areaId: 'naturales',
        eje: 'Seres vivos y ambiente',
        ap: 'AP CN 1–2',
        pci: 'PCI 4.º · Ambientes de Mendoza, especies autóctonas y áreas protegidas provinciales',
        title: '2. Especies Autóctonas y Áreas Protegidas',
        narrative: 'Investiga cómo se adaptan las plantas y animales autóctonos al ambiente seco de Mendoza y qué protegen las reservas provinciales.',
        requiredTool: 'kit_campo4',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Las adaptaciones al clima seco aeroterrestre incluyen hojas pequeñas o cerosas y raíces profundas.',
          'Áreas protegidas de Mendoza como Ñacuñán o Aconcagua cuidan la flora, la fauna y el paisaje.'
        ],
        data: {
          passage: 'Ficha de la Reserva de Ñacuñán (Mendoza): "En el monte mendocino llueve poco durante el año y hace mucho calor en verano. Plantas autóctonas como el algarrobo y la jarilla tienen hojas pequeñas cubiertas de resina para no perder agua. Animales como la mara, el piche y el ñandú aprovechan esas sombras y matorrales. Por eso esta área protegida prohíbe talar montes o cazar especies nativas".',
          literalPrompt: '¿Qué adaptación presenta la jarilla para resistir la falta de agua en el ambiente aeroterrestre mendocino?',
          evidenceOptions: [
            'Hojas gigantes y blandas que absorben nieve',
            'Hojas pequeñas cubiertas de resina para evitar perder agua',
            'Aletas para nadar en el fondo del mar',
            'Pétalos que solo se abren bajo el hielo'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Para qué existen áreas protegidas provinciales como Ñacuñán o el Parque Aconcagua?',
          inferentialOptions: [
            'Para construir autopistas dentro del bosque nativo',
            'Para conservar las especies autóctonas, sus hábitats y el equilibrio natural de Mendoza',
            'Para introducir animales de otros continentes sin control',
            'Para extraer toda la madera del monte en un año'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Adaptaciones y áreas protegidas de Mendoza identificadas.'
      },
      {
        id: 'cn4_m3',
        order: 3,
        areaId: 'naturales',
        eje: 'Seres vivos y ambiente',
        ap: 'AP CN 3–4',
        pci: 'PCI 4.º · Vertebrados e invertebrados y clasificación de vertebrados según reproducción',
        title: '3. Vertebrados, Invertebrados y Reproducción',
        narrative: 'Clasifica la fauna de la estación diferenciando invertebrados de vertebrados ovíparos y vivíparos.',
        requiredTool: 'kit_campo4',
        beaconPos: { x: 1, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Los vertebrados tienen columna vertebral (peces, anfibios, reptiles, aves, mamíferos); los invertebrados no (insectos, arañas, caracoles).',
          'Ovíparos nacen de huevos (aves, reptiles, la mayoría de peces); vivíparos nacen del vientre materno (mamíferos como el zorro o guanaco).'
        ],
        data: {
          instruction: 'Clasifica cada animal según su esqueleto y tipo de reproducción:',
          categories: ['Vertebrado ovíparo', 'Vertebrado vivíparo', 'Invertebrado'],
          items: [
            { id: 'fa1', text: 'Cóndor andino (ave con columna vertebral que nace de huevo)', answer: 'Vertebrado ovíparo' },
            { id: 'fa2', text: 'Zorro gris mendocino (mamífero que se desarrolla en el vientre materno)', answer: 'Vertebrado vivíparo' },
            { id: 'fa3', text: 'Escarabajo cascarudo (sin columna vertebral)', answer: 'Invertebrado' },
            { id: 'fa4', text: 'Lagartija cordillerana (reptil con columna vertebral que pone huevos)', answer: 'Vertebrado ovíparo' },
            { id: 'fa5', text: 'Araña pollito (sin columna vertebral)', answer: 'Invertebrado' },
            { id: 'fa6', text: 'Puma de las sierras (mamífero con columna vertebral)', answer: 'Vertebrado vivíparo' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Fauna clasificada por esqueleto y reproducción.'
      },
      {
        id: 'cn4_m4',
        order: 4,
        areaId: 'naturales',
        eje: 'Seres vivos y ambiente',
        ap: 'AP CN 3–4',
        pci: 'PCI 4.º · Acción humana como modificadora del ambiente y cuidado de hábitats',
        title: '4. Guardaparques del Monte Mendocino',
        narrative: 'Analiza cómo distintas acciones humanas modifican el ambiente de la reserva y elige medidas de protección responsables.',
        requiredTool: 'kit_campo4',
        beaconPos: { x: 11, z: 3 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'El fuego mal apagado, los desmontes y la basura dañan el ambiente; reforestar y respetar senderos lo protegen.',
          'Recuerda que los cambios en un hábitat afectan tanto a plantas como a animales.'
        ],
        data: {
          passage: 'Informe de guardaparques: "En el sector norte del piedemonte se observó pérdida de vegetación nativa por fogatas mal apagadas y circulación de vehículos fuera de los senderos marcados. En cambio, en la zona sur, escuelas locales plantaron algarrobos jóvenes y colocaron cartelería para proteger los nidos de aves".',
          literalPrompt: 'Según el informe, ¿qué acción dañó el sector norte del piedemonte?',
          evidenceOptions: [
            'La plantación de algarrobos jóvenes',
            'Fogatas mal apagadas y vehículos fuera de los senderos marcados',
            'La colocación de carteles informativos',
            'La lluvia suave de primavera'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué enseñanza deja la comparación entre el sector norte y el sector sur?',
          inferentialOptions: [
            'Que el ser humano siempre destruye sin poder reparar nada',
            'Que las acciones humanas pueden deteriorar los hábitats, pero también cuidarlos y restaurarlos',
            'Que los árboles crecen mejor si pasan vehículos por encima',
            'Que no hace falta respetar los senderos en áreas protegidas'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Decisiones de cuidado ambiental fundamentadas.'
      },
      {
        id: 'cn4_m5',
        order: 5,
        areaId: 'naturales',
        eje: 'Cuerpo humano y salud',
        ap: 'AP CN 5',
        pci: 'PCI 4.º · Huesos, articulaciones y músculos: sostén y movimiento',
        title: '5. Sistema Osteo-Artro-Muscular',
        narrative: 'Completa el modelo del cuerpo del explorador identificando la función de huesos, articulaciones y músculos.',
        requiredTool: 'kit_campo4',
        beaconPos: { x: -12, z: -4 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Los huesos son duros, sostienen el cuerpo y protegen órganos (como el cráneo al cerebro y las costillas al corazón).',
          'Las articulaciones unen dos o más huesos (rodilla, codo, hombro) permitiendo el movimiento.',
          'Los músculos son elásticos, se contraen y relajan para mover los huesos.'
        ],
        data: {
          instruction: 'Asocia cada estructura con la parte del sistema osteo-artro-muscular:',
          categories: ['Huesos (sostén y protección)', 'Articulaciones (unión y giro)', 'Músculos (fuerza y contracción)'],
          items: [
            { id: 'om1', text: 'Cráneo y caja torácica (costillas) que protegen órganos internos', answer: 'Huesos (sostén y protección)' },
            { id: 'om2', text: 'Rodilla y codo que permiten doblar las extremidades', answer: 'Articulaciones (unión y giro)' },
            { id: 'om3', text: 'Bíceps y gemelos que se acortan y estiran al caminar o saltar', answer: 'Músculos (fuerza y contracción)' },
            { id: 'om4', text: 'Columna vertebral que mantiene erguida la espalda', answer: 'Huesos (sostén y protección)' },
            { id: 'om5', text: 'Muñeca y tobillo que conectan huesos permitiendo movilidad', answer: 'Articulaciones (unión y giro)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Huesos, articulaciones y músculos identificados.'
      },
      {
        id: 'cn4_m6',
        order: 6,
        areaId: 'naturales',
        eje: 'Cuerpo humano y salud',
        ap: 'AP CN 5',
        pci: 'PCI 4.º · Prevención de accidentes y cuidado del sistema osteo-artro-muscular',
        title: '6. Seguridad y Cuidado al Explorar',
        narrative: 'Antes de escalar los cerros, elige las normas de prevención que protegen huesos, articulaciones y músculos.',
        requiredTool: 'kit_campo4',
        beaconPos: { x: 10, z: -11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'El casco protege el cráneo; entrar en calor evita lesiones musculares; llevar la mochila en ambos hombros cuida la columna.',
          'Una buena postura y alimentos con calcio fortalecen los huesos.'
        ],
        data: {
          passage: 'Manual de excursión escolar: "Para cuidar tu sistema osteo-artro-muscular durante las caminatas, usa la mochila colgada en ambos hombros para no desviar la columna, realiza movilidad suave antes de correr, usa casco si andas en bicicleta y consume alimentos ricos en calcio y vitamina D".',
          literalPrompt: 'Según el manual, ¿por qué conviene colgar la mochila en ambos hombros?',
          evidenceOptions: [
            'Para correr más rápido bajando la montaña',
            'Para repartir el peso y no desviar la columna vertebral',
            'Para que el casco no se mueva',
            'Para fortalecer únicamente los músculos de la mano'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué combinación de hábitos previene fracturas, esguinces y dolores de espalda?',
          inferentialOptions: [
            'Cargar mucho peso en un solo brazo y no usar casco',
            'Usar casco al andar en bici, entrar en calor, mantener buena postura y cuidar la alimentación',
            'Saltar desde lugares altos sin mirar el suelo',
            'Permanecer todo el día sentado en mala posición'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Normas de prevención y cuidado corporal aplicadas.'
      },
      {
        id: 'cn4_m7',
        order: 7,
        areaId: 'naturales',
        eje: 'Materia y materiales',
        ap: 'AP CN 6',
        pci: 'PCI 4.º · Conductores/aislantes eléctricos, brillo/ductilidad/maleabilidad y reciclables/biodegradables',
        title: '7. Propiedades y Uso de Materiales',
        narrative: 'Fabrica el Detector Magnético y Terrestre 4.º y prueba qué materiales conducen electricidad o son reciclables y biodegradables.',
        requiredTool: 'iman_lab4',
        beaconPos: { x: -10, z: 10 },
        chestPositions: [
          { x: -12, z: 0, itemId: 'iman4', label: 'Imán de Ferrita', clue: 'Los metales como el cobre son buenos conductores eléctricos; el plástico y la madera seca son aislantes.' },
          { x: 4, z: 11, itemId: 'iman4', label: 'Imán de Ferrita', clue: 'Maleable: se puede laminar en láminas finas (aluminio). Dúctil: se estira en hilos (cobre).' },
          { x: -3, z: -13, itemId: 'mineral4', label: 'Mineral Andino', clue: 'Las cáscaras de fruta son biodegradables; el vidrio y cartón limpio son reciclables.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Por seguridad, los cables tienen cobre por dentro (conductor) y plástico por fuera (aislante).',
          'Los restos vegetales se descomponen naturalmente (biodegradables).'
        ],
        data: {
          instruction: 'Clasifica cada material según su propiedad principal:',
          categories: ['Conductor eléctrico (metal)', 'Aislante eléctrico', 'Reciclable (vidrio/papel/lata)', 'Biodegradable orgánico'],
          items: [
            { id: 'mt1', text: 'Alambre de cobre dentro de un cable', answer: 'Conductor eléctrico (metal)' },
            { id: 'mt2', text: 'Cubierta de plástico o goma del mango de un alicate', answer: 'Aislante eléctrico' },
            { id: 'mt3', text: 'Botella de vidrio limpia y latas de aluminio', answer: 'Reciclable (vidrio/papel/lata)' },
            { id: 'mt4', text: 'Cáscaras de manzana y hojas secas para compost', answer: 'Biodegradable orgánico' },
            { id: 'mt5', text: 'Madera bien seca en la base de un tablero', answer: 'Aislante eléctrico' },
            { id: 'mt6', text: 'Cartón y hojas de cuaderno usadas', answer: 'Reciclable (vidrio/papel/lata)' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Propiedades eléctricas, mecánicas y ambientales clasificadas.'
      },
      {
        id: 'cn4_m8',
        order: 8,
        areaId: 'naturales',
        eje: 'Fenómenos magnéticos y electrostáticos',
        ap: 'AP CN 7',
        pci: 'PCI 4.º · Atracción/repulsión, polos magnéticos, campo magnético terrestre y electrostática',
        title: '8. Brújula, Imanes y Carga Estática',
        narrative: 'Experimenta en el laboratorio de imanes para descubrir qué objetos son atraídos, cómo actúan los polos y qué ocurre con el magnetismo terrestre.',
        requiredTool: 'iman_lab4',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Polos opuestos (Norte-Sur) se atraen; polos iguales (Norte-Norte) se repelen.',
          'Los imanes atraen objetos de hierro o acero, pero no atraen madera, plástico ni cobre.',
          'Al frotar un globo en tela o cabello, se carga electrostáticamente y atrae papelitos.'
        ],
        data: {
          instruction: 'Clasifica cada fenómeno magnético o electrostático:',
          categories: ['Atracción magnética', 'Repulsión magnética', 'No atraído por imán', 'Fenómeno electrostático / Tierra'],
          items: [
            { id: 'mg1', text: 'Acercar polo Norte de un imán al polo Sur de otro', answer: 'Atracción magnética' },
            { id: 'mg2', text: 'Acercar polo Norte con polo Norte de dos imanes', answer: 'Repulsión magnética' },
            { id: 'mg3', text: 'Acercar un imán a un lápiz de madera o tapita plástica', answer: 'No atraído por imán' },
            { id: 'mg4', text: 'Acercar un imán a un clavo de hierro', answer: 'Atracción magnética' },
            { id: 'mg5', text: 'Frotar una regla plástica en lana y levantar papelitos', answer: 'Fenómeno electrostático / Tierra' },
            { id: 'mg6', text: 'La aguja de la brújula orientada por el campo magnético de la Tierra', answer: 'Fenómeno electrostático / Tierra' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Mecanismo magnético y electrostático calibrado.'
      },
      {
        id: 'cn4_m9',
        order: 9,
        areaId: 'naturales',
        eje: 'Tierra y geósfera',
        ap: 'AP CN 8',
        pci: 'PCI 4.º · Subsistemas terrestres y estructura interna de la geósfera (corteza, manto y núcleo)',
        title: '9. Corte Interno de la Tierra',
        narrative: 'Explora el modelo en corte del planeta Tierra para diferenciar sus capas internas y los subsistemas terrestres.',
        requiredTool: 'iman_lab4',
        beaconPos: { x: -12, z: -1 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'De afuera hacia adentro, la geósfera tiene: corteza (superficie rocosa), manto (roca muy caliente) y núcleo (centro metálico).',
          'Los cuatro subsistemas son geósfera (rocas), hidrósfera (agua), atmósfera (aire) y biósfera (seres vivos).'
        ],
        data: {
          instruction: 'Ubica cada descripción en la capa de la geósfera o subsistema correspondiente:',
          categories: ['Corteza terrestre', 'Manto', 'Núcleo', 'Otros subsistemas (atmósfera/hidrósfera/biósfera)'],
          items: [
            { id: 'ge1', text: 'Capa externa sólida y delgada sobre la que pisamos y donde están las montañas', answer: 'Corteza terrestre' },
            { id: 'ge2', text: 'Capa intermedia muy gruesa con rocas a altísimas temperaturas', answer: 'Manto' },
            { id: 'ge3', text: 'Centro más profundo del planeta formado principalmente por hierro y níquel', answer: 'Núcleo' },
            { id: 'ge4', text: 'Conjunto de aguas de ríos, lagos, mares y glaciares (hidrósfera)', answer: 'Otros subsistemas (atmósfera/hidrósfera/biósfera)' },
            { id: 'ge5', text: 'Envoltura de gases que rodea la Tierra (atmósfera)', answer: 'Otros subsistemas (atmósfera/hidrósfera/biósfera)' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Estructura interna de la geósfera modelizada.'
      },
      {
        id: 'cn4_m10',
        order: 10,
        areaId: 'naturales',
        eje: 'La Tierra y el Universo',
        ap: 'AP CN 9',
        pci: 'PCI 4.º · Sistema solar, rotación (día/noche), traslación (estaciones) y movimiento aparente del Sol',
        title: '10. Observatorio del Sistema Solar',
        narrative: 'Desde la cima del observatorio andino, distingue la rotación terrestre, la traslación alrededor del Sol y el movimiento aparente solar.',
        requiredTool: 'iman_lab4',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'La Tierra gira sobre su propio eje en 24 horas (rotación) → eso produce el día, la noche y que parezca que el Sol se mueve de Este a Oeste.',
          'La traslación es el recorrido de la Tierra alrededor del Sol en unos 365 días → junto con la inclinación del eje genera las estaciones.'
        ],
        data: {
          passage: 'Registro del observatorio: "Cada mañana vemos aparecer el Sol por el Este y ocultarse por el Oeste al atardecer. En realidad, el Sol no gira alrededor de nosotros: es la Tierra la que realiza su movimiento de rotación sobre su propio eje en 24 horas. Al mismo tiempo, la Tierra se traslada alrededor del Sol durante todo un año (365 días), dando origen a la sucesión de las estaciones".',
          literalPrompt: '¿Qué movimiento terrestre dura 24 horas y causa la sucesión del día y la noche?',
          evidenceOptions: [
            'La traslación alrededor del Sol',
            'La rotación de la Tierra sobre su propio eje',
            'El giro del Sol alrededor de la Luna',
            'El desplazamiento de las nubes'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué llamamos "movimiento aparente del Sol" al recorrido solar que vemos en el cielo?',
          inferentialOptions: [
            'Porque el Sol se apaga y se enciende cada tarde',
            'Porque desde la Tierra parece que el Sol se mueve, pero ese efecto se debe a que la Tierra rota',
            'Porque la Tierra queda quieta todo el año',
            'Porque solo ocurre en invierno'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Naturales de 4.º grado!'
      }
    ]
  },
  {
    id: 'sociales',
    gradeId: '4to',
    name: 'Ciencias Sociales',
    worldTitle: 'Oasis de Cuyo y Memoria Colonial',
    subtitle: 'Territorio mendocino, mapas, pueblos originarios (huarpes, mayas, aztecas, incas), colonia y circuitos productivos',
    accent: '#B45309',
    accentSoft: 'rgba(180, 83, 9, 0.14)',
    biome: {
      skyColor: 0xfde68a,
      fogColor: 0xfde68a,
      groundTop: '#c29b61',
      groundSide: '#785636',
      rock: '#8c6d53',
      accentBlock: '#d97706',
      water: '#0284c7',
      treeLeaf: '#65a30d',
      treeTrunk: '#713f12',
      seed: 3404
    },
    toolCatalog: {
      brujula_cuyo4: {
        id: 'brujula_cuyo4',
        name: 'Brújula Cuyana 4.º',
        icon: 'compass',
        recipe: { mapa_cuyo4: 2, lupa_hist4: 1 },
        description: 'Lee mapas de Mendoza y Cuyo y compara sociedades indígenas americanas y locales.'
      },
      sello_cabildo4: {
        id: 'sello_cabildo4',
        name: 'Sello Colonial y Riego 4.º',
        icon: 'scroll',
        recipe: { doc_colonial4: 2, espiga_riego4: 1 },
        description: 'Analiza la sociedad colonial, manejo del agua y circuitos productivos urbano-rurales.'
      }
    },
    missions: [
      {
        id: 'cs4_m1',
        order: 1,
        areaId: 'sociales',
        eje: 'Sociedades y espacio mendocino',
        ap: 'AP SAC 1',
        pci: 'PCI 4.º · Dinámica natural de Mendoza (clima y relieve) y creación de oasis de riego',
        title: '1. Relieve, Clima y Oasis de Mendoza',
        narrative: 'Recoge los mapas del territorio para fabricar la Brújula Cuyana 4.º y descubre cómo el agua de deshielo permite crear oasis de riego en Mendoza.',
        requiredTool: 'brujula_cuyo4',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'mapa_cuyo4', label: 'Mapa Cuyano', clue: 'Mendoza tiene cordillera al oeste, clima árido/semiárido y ríos alimentados por el deshielo.' },
          { x: 4, z: 9, itemId: 'mapa_cuyo4', label: 'Mapa Cuyano', clue: 'Los canales y acequias llevan agua del río a las fincas y ciudades formando oasis.' },
          { x: -8, z: -7, itemId: 'lupa_hist4', label: 'Lupa Cartográfica', clue: 'Sin riego sistemático, la mayor parte de la llanura mendocina es travesía seca.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'La nieve acumulada en la Cordillera de los Andes se derrite en primavera-verano y alimenta los ríos mendocinos.',
          'Tanto los huarpes como las comunidades posteriores aprovecharon acequias para cultivar en zonas áridas.'
        ],
        data: {
          passage: 'Crónica territorial de Mendoza: "Al oeste se eleva la Cordillera de los Andes, donde en invierno se acumula abundante nieve. Como en la llanura mendocina el clima es árido y llueve muy poco, las poblaciones desde los antiguos huarpes aprendieron a conducir el agua de deshielo de los ríos mediante acequias y canales, transformando sectores secos en oasis verdes donde crecen cultivos y ciudades".',
          literalPrompt: '¿De dónde proviene principalmente el agua que alimenta los oasis de riego en Mendoza?',
          evidenceOptions: [
            'De lluvias tropicales diarias durante todo el año',
            'Del deshielo de la nieve acumulada en la Cordillera de los Andes conducida por ríos y acequias',
            'Del océano Atlántico por tuberías subterráneas',
            'De lagos volcánicos de clima selvático'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué el manejo cuidadoso del agua fue clave en la organización del espacio mendocino?',
          inferentialOptions: [
            'Porque sobra agua en toda la provincia sin necesidad de canales',
            'Porque en un clima árido, organizar el riego permite cultivar, habitar ciudades y sostener la vida cotidiana',
            'Porque las acequias solo sirven para adornar las calles sin regar cultivos',
            'Porque impide que crezcan árboles en la ciudad'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Relación entre clima, relieve andino y oasis comprendida.'
      },
      {
        id: 'cs4_m2',
        order: 2,
        areaId: 'sociales',
        eje: 'Cartografía y divisiones',
        ap: 'AP SAC 2',
        pci: 'PCI 4.º · Divisiones político-administrativas (provincias, departamentos), mapas coloniales y signos',
        title: '2. Mapas, Signos y Divisiones de Cuyo',
        narrative: 'Interpreta las referencias de un mapa ubicando océanos, continentes, la provincia de Mendoza, sus departamentos y divisiones históricas de Cuyo.',
        requiredTool: 'brujula_cuyo4',
        beaconPos: { x: -7, z: 5 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'En Argentina las provincias se subdividen en departamentos o partidos; en Mendoza hay 18 departamentos.',
          'Durante la etapa colonial, Cuyo integró primero la Capitanía General de Chile y luego el Virreinato del Río de la Plata (1776).'
        ],
        data: {
          instruction: 'Clasifica cada elemento geográfico o histórico en su categoría:',
          categories: ['División política actual', 'División histórica de España en América', 'Elemento cartográfico / Mundo'],
          items: [
            { id: 'mp1', text: 'Mendoza dividida en 18 departamentos (Godoy Cruz, San Rafael, Lavalle, etc.)', answer: 'División política actual' },
            { id: 'mp2', text: 'Corregimiento de Cuyo dentro del Virreinato del Perú / Río de la Plata', answer: 'División histórica de España en América' },
            { id: 'mp3', text: 'Rosa de los vientos y cuadro de referencias o signos cartográficos', answer: 'Elemento cartográfico / Mundo' },
            { id: 'mp4', text: 'Océano Pacífico al oeste de América y océano Atlántico al este', answer: 'Elemento cartográfico / Mundo' },
            { id: 'mp5', text: 'República Argentina organizada en 23 provincias y CABA', answer: 'División política actual' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Mapas, signos cartográficos y divisiones territoriales interpretados.'
      },
      {
        id: 'cs4_m3',
        order: 3,
        areaId: 'sociales',
        eje: 'Pueblos originarios',
        ap: 'AP SAC 3',
        pci: 'PCI 4.º · Comparación entre mayas, aztecas, incas y huarpes (producción, agua y organización)',
        title: '3. Culturas de América y los Huarpes',
        narrative: 'Visita las maquetas de asentamientos originarios y compara cómo producían y organizaban el agua mayas, aztecas, incas y huarpes.',
        requiredTool: 'brujula_cuyo4',
        beaconPos: { x: 2, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Incas: terrazas de cultivo en las montañas de los Andes. Aztecas: chinampas (islas fértiles sobre el lago Texcoco).',
          'Mayas: milpas en la selva y ciudades-estado. Huarpes: acequias en Mendoza y balsas de totora en Guanacache.'
        ],
        data: {
          instruction: 'Relaciona cada técnica, alimento o forma de organización con el pueblo correspondiente:',
          categories: ['Huarpes (Cuyo)', 'Incas (Andes centrales)', 'Aztecas (Valle de México)', 'Mayas (Mesoamérica)'],
          items: [
            { id: 'po1', text: 'Acequias en valles mendocinos, algarroba, cestería impermeable y balsas de totora', answer: 'Huarpes (Cuyo)' },
            { id: 'po2', text: 'Terrazas o andenes de cultivo escalonados en la montaña y quipus para contar', answer: 'Incas (Andes centrales)' },
            { id: 'po3', text: 'Chinampas o huertas flotantes sobre el lago en Tenochtitlán', answer: 'Aztecas (Valle de México)' },
            { id: 'po4', text: 'Ciudades-estado independientes en la selva con cultivo de maíz por roza y quema', answer: 'Mayas (Mesoamérica)' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Cuadro comparativo de mayas, aztecas, incas y huarpes completado.'
      },
      {
        id: 'cs4_m4',
        order: 4,
        areaId: 'sociales',
        eje: 'Pueblos originarios',
        ap: 'AP SAC 3',
        pci: 'PCI 4.º · Pueblos originarios de Cuyo: recursos tecnológicos, supervivencia y cosmovisión',
        title: '4. Saberes Tecnológicos de los Huarpes',
        narrative: 'Analiza objetos y relatos sobre los huarpes en Cuyo para reconocer cómo aprovechaban las lagunas de Guanacache y el río.',
        requiredTool: 'brujula_cuyo4',
        beaconPos: { x: 11, z: 3 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'La cestería huarpe era tan apretada que servía para transportar agua y granos sin derrames.',
          'Combinaban agricultura con riego, caza en la travesía y pesca en las lagunas.'
        ],
        data: {
          passage: 'Testimonio arqueológico cuyano: "Antes de la llegada española, las comunidades huarpes habitaban tanto las zonas cercanas al río Mendoza —donde trazaron canales para regar maíz y zapallo— como las lagunas de Guanacache, donde tejían canoas con totora para pescar y cazaban aves. Sus artesanas tejían cestos tan firmes y cerrados con fibras vegetales que podían contener agua sin perder una gota".',
          literalPrompt: '¿Qué material vegetal usaban los huarpes en Guanacache para construir sus balsas de pesca?',
          evidenceOptions: [
            'Madera de pino importada',
            'Totora tejida de las lagunas',
            'Planchas de hierro fundido',
            'Bloques de hielo cordillerano'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué demuestra la cestería impermeable y el trazado de canales huarpes?',
          inferentialOptions: [
            'Que no conocían ningún recurso del ambiente',
            'Que desarrollaron tecnologías ingeniosas adaptadas a las necesidades y materiales de Cuyo',
            'Que solo se dedicaban a viajar por el océano',
            'Que abandonaron toda forma de cultivo antes de 1500'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Saberes y tecnologías huarpes reconocidos.'
      },
      {
        id: 'cs4_m5',
        order: 5,
        areaId: 'sociales',
        eje: 'Sociedad colonial',
        ap: 'AP SAC 4 y 7',
        pci: 'PCI 4.º · Conquista, impacto sobre comunidades indígenas, resistencia, aculturación y mestizaje',
        title: '5. Conquista e Impacto en América y Cuyo',
        narrative: 'Fabrica el Sello Colonial y Riego 4.º con los documentos de la plaza y analiza las consecuencias de la conquista sobre los pueblos indígenas.',
        requiredTool: 'sello_cabildo4',
        beaconPos: { x: -11, z: -5 },
        chestPositions: [
          { x: -12, z: 0, itemId: 'doc_colonial4', label: 'Documento Colonial', clue: 'La conquista impuso encomiendas, trabajo forzado y nuevas ciudades sobre territorios indígenas.' },
          { x: 5, z: 12, itemId: 'doc_colonial4', label: 'Documento Colonial', clue: 'Ante la conquista hubo respuestas de resistencia, aculturación y mestizaje.' },
          { x: -2, z: -13, itemId: 'espiga_riego4', label: 'Espiga de Riego', clue: 'El sistema de encomienda trasladó mano de obra huarpe hacia ciudades y trabajos coloniales.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Resistencia significa defender el territorio y cultura; mestizaje refiere al encuentro biológico y cultural entre distintos grupos.',
          'La conquista desarticuló sistemas de riego y organización propios de los pueblos indígenas.'
        ],
        data: {
          passage: 'Archivo colonial de Cuyo: "Tras la fundación de Mendoza en 1561, las tierras indígenas fueron repartidas y muchas familias huarpes quedaron obligadas a trabajar bajo el sistema de encomienda en estancias o enviadas al otro lado de la cordillera. Sin embargo, los pueblos originarios opusieron distintas formas de resistencia, conservaron memorias propias y se produjeron procesos de mestizaje y mezcla cultural".',
          literalPrompt: 'Según el archivo, ¿qué obligación impuso el sistema de encomienda sobre la población huarpe?',
          evidenceOptions: [
            'Elegir autoridades en el cabildo español',
            'Trabajar obligatoriamente en estancias o ser trasladados fuera de sus tierras',
            'Navegar hacia Europa como comerciantes libres',
            'Recibir tierras propias en España'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es importante reconocer tanto el impacto sufrido como la resistencia indígena?',
          inferentialOptions: [
            'Para comprender que los pueblos originarios tuvieron voz, agencia y lucharon por sostener sus vidas y culturas',
            'Porque los pueblos originarios desaparecieron sin dejar huella alguna',
            'Porque la conquista no provocó ningún cambio en la población',
            'Para estudiar solo las fechas de viajes marítimos'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Impacto de la conquista y respuestas indígenas analizados.'
      },
      {
        id: 'cs4_m6',
        order: 6,
        areaId: 'sociales',
        eje: 'Sociedad colonial',
        ap: 'AP SAC 4 y 7',
        pci: 'PCI 4.º · Ciudad y campaña colonial, grupos sociales, comercio y tecnologías productivas',
        title: '6. La Ciudad y Campaña Colonial',
        narrative: 'Explora la maqueta de la Mendoza colonial y clasifica los actores, actividades productivas y espacios de la época.',
        requiredTool: 'sello_cabildo4',
        beaconPos: { x: 10, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'La sociedad colonial era desigual y estamental: españoles peninsulares, criollos, indígenas, personas africanas esclavizadas y mestizos.',
          'La campaña (zona rural) producía harina, vino, frutas secas y ganado; la ciudad concentraba el Cabildo, la plaza y el comercio.'
        ],
        data: {
          instruction: 'Clasifica cada elemento de la sociedad colonial de Mendoza:',
          categories: ['Espacio urbano / Instituciones', 'Producción rural y tecnologías', 'Grupos sociales coloniales'],
          items: [
            { id: 'sc1', text: 'Plaza Mayor, Cabildo e iglesia principal de la ciudad de Mendoza', answer: 'Espacio urbano / Instituciones' },
            { id: 'sc2', text: 'Molinos hidráulicos de agua, carretas y viñedos de la campaña', answer: 'Producción rural y tecnologías' },
            { id: 'sc3', text: 'Españoles, criollos, indígenas y personas afrodescendientes esclavizadas', answer: 'Grupos sociales coloniales' },
            { id: 'sc4', text: 'Arreo de mulas y tropas de carretas hacia Buenos Aires y Chile', answer: 'Producción rural y tecnologías' },
            { id: 'sc5', text: 'Funcionarios reales y vecinos principales con derecho de voto en el Cabildo', answer: 'Grupos sociales coloniales' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Organización espacial y social colonial clasificada.'
      },
      {
        id: 'cs4_m7',
        order: 7,
        areaId: 'sociales',
        eje: 'Circuitos productivos',
        ap: 'AP SAC 8',
        pci: 'PCI 4.º · Circuitos productivos que vinculan espacios rurales y urbanos',
        title: '7. Del Oasis Rural al Comercio Urbano',
        narrative: 'Sigue el circuito productivo de la harina y las uvas desde la finca rural hasta el consumo en la ciudad ordenando las etapas de 1 a 4.',
        requiredTool: 'sello_cabildo4',
        beaconPos: { x: -10, z: 10 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Todo circuito comienza en la producción primaria en el campo (riego y cosecha).',
          'Luego viene la transformación industrial/artesanal (molino o bodega), el transporte hacia la ciudad y la venta final.'
        ],
        data: {
          instruction: 'Ordena las etapas del circuito productivo desde el campo hasta la ciudad (1 a 4):',
          steps: [
            { id: 'cp4a', text: 'Eslabón primario (rural): riego con agua de acequia y cosecha de trigo o uvas en la finca.', correctOrder: 1 },
            { id: 'cp4b', text: 'Eslabón secundario (transformación): molienda en el molino o elaboración en la bodega.', correctOrder: 2 },
            { id: 'cp4c', text: 'Transporte: traslado de bolsas o barriles por caminos desde la campaña hacia la ciudad.', correctOrder: 3 },
            { id: 'cp4d', text: 'Eslabón comercial (urbano): venta en almacenes y mercados de la ciudad para las familias.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Circuito productivo rural-urbano reconstruido.'
      },
      {
        id: 'cs4_m8',
        order: 8,
        areaId: 'sociales',
        eje: 'Circuitos productivos',
        ap: 'AP SAC 8',
        pci: 'PCI 4.º · Espacios urbanos y rurales: actores, recursos y medios de intercambio',
        title: '8. Puente entre Campo y Ciudad',
        narrative: 'Relaciona cada actividad, recurso o actor con el espacio rural, el espacio urbano o el transporte que los conecta.',
        requiredTool: 'sello_cabildo4',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Espacio rural: menor densidad de población, predominio de cultivos, cría de ganado y manejo directo del suelo.',
          'Espacio urbano: mayor concentración de viviendas, comercios, servicios, escuelas y bancos.'
        ],
        data: {
          instruction: 'Clasifica cada elemento según el espacio al que pertenece:',
          categories: ['Espacio rural', 'Espacio urbano', 'Vínculo e intercambio'],
          items: [
            { id: 'eu1', text: 'Fincas con viñedos, olivares, frutales y canales principales de riego', answer: 'Espacio rural' },
            { id: 'eu2', text: 'Avenidas pavimentadas, comercios, escuelas y hospitales concentrados', answer: 'Espacio urbano' },
            { id: 'eu3', text: 'Rutas, camiones y mercados mayoristas que llevan cosechas a la ciudad', answer: 'Vínculo e intercambio' },
            { id: 'eu4', text: 'Maquinaria y herramientas vendidas desde la ciudad hacia los productores del campo', answer: 'Vínculo e intercambio' },
            { id: 'eu5', text: 'Baja densidad de viviendas rodeadas de campos sembrados', answer: 'Espacio rural' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Relaciones entre espacios rurales y urbanos comprendidas.'
      },
      {
        id: 'cs4_m9',
        order: 9,
        areaId: 'sociales',
        eje: 'Sociedades a través del tiempo',
        ap: 'AP SAC 1–4',
        pci: 'PCI 4.º · Sucesión histórica en Cuyo y Mendoza (huarpes, fundación, crecimiento urbano)',
        title: '9. Línea Histórica de Cuyo y Mendoza',
        narrative: 'Ordena cuatro hitos fundamentales de la historia de Mendoza y Cuyo desde antes de la conquista hasta la etapa colonial.',
        requiredTool: 'brujula_cuyo4',
        beaconPos: { x: -12, z: -1 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Los pueblos originarios como los huarpes habitaron Cuyo durante siglos antes de 1561.',
          'Luego ocurrió la fundación de Mendoza (1561), la consolidación de la ciudad y la incorporación al Virreinato del Río de la Plata (1776).'
        ],
        data: {
          instruction: 'Ordena cronológicamente los procesos históricos de Mendoza y Cuyo (1 a 4):',
          steps: [
            { id: 'hc1', text: 'Comunidades huarpes organizan cultivos bajo riego y vida junto a ríos y lagunas de Cuyo.', correctOrder: 1 },
            { id: 'hc2', text: 'Expediciones españolas llegan a la región y fundan la ciudad de Mendoza en 1561.', correctOrder: 2 },
            { id: 'hc3', text: 'La sociedad colonial se expande entre la ciudad y la campaña con trabajo indígena y esclavizado.', correctOrder: 3 },
            { id: 'hc4', text: 'En 1776, Cuyo pasa a integrar el nuevo Virreinato del Río de la Plata impulsando su comercio.', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Línea histórica de Cuyo ordenada correctamente.'
      },
      {
        id: 'cs4_m10',
        order: 10,
        areaId: 'sociales',
        eje: 'Ambiente, agua y sociedad',
        ap: 'AP SAC 1, 4, 8',
        pci: 'PCI 4.º · Manejo del agua y transformaciones territoriales entre comunidades indígenas y colonia',
        title: '10. Legado del Agua en el Valle',
        narrative: 'Cierra la expedición social analizando cómo las acequias indígenas fueron la base de los oasis mendocinos actuales.',
        requiredTool: 'sello_cabildo4',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'El trazado inicial de varios canales mendocinos aprovechó conocimientos previos de los huarpes.',
          'Cuidar el agua es una responsabilidad heredada entre todas las generaciones de Mendoza.'
        ],
        data: {
          passage: 'Síntesis del museo del agua: "Cuando se trazaron las primeras calles y chacras de la Mendoza colonial, se reutilizaron y ampliaron acequias que las comunidades huarpes ya habían construido siglos antes siguiendo las pendientes naturales del terreno. Así, el conocimiento indígena del agua siguió vivo debajo del paisaje del oasis mendocino".',
          literalPrompt: '¿Qué aprovecharon los constructores de la Mendoza colonial según la síntesis del museo?',
          evidenceOptions: [
            'Tuberías metálicas traídas del polo norte',
            'Acequias preexistentes construidas por los huarpes siguiendo las pendientes del terreno',
            'Diques flotantes sobre el océano',
            'Lluvias monzónicas de verano'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué conclusión resume el vínculo entre ambiente, tecnología y sociedad en Mendoza?',
          inferentialOptions: [
            'Que cada sociedad aprovecha saberes acumulados y tecnologías para convivir con un ambiente árido',
            'Que la historia de un lugar nunca tiene relación con su geografía',
            'Que los huarpes no conocían los ríos cordilleranos',
            'Que el oasis aparece solo sin trabajo humano'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Sociales de 4.º grado!'
      }
    ]
  },
  {
    id: 'etica',
    gradeId: '4to',
    name: 'Formación Ética y Ciudadana',
    worldTitle: 'Plaza de la Convivencia y Derechos',
    subtitle: 'Derechos y obligaciones, normas de convivencia, organización política, diversidad y derechos colectivos',
    accent: '#7C3AED',
    accentSoft: 'rgba(124, 58, 237, 0.14)',
    biome: {
      skyColor: 0xddd6fe,
      fogColor: 0xddd6fe,
      groundTop: '#5ca978',
      groundSide: '#70584c',
      rock: '#8b8ea6',
      accentBlock: '#7c3aed',
      water: '#3b82f6',
      treeLeaf: '#4c9f70',
      treeTrunk: '#5c4033',
      seed: 3504
    },
    toolCatalog: {
      carta_acuerdo4: {
        id: 'carta_acuerdo4',
        name: 'Carta de Derechos y Normas 4.º',
        icon: 'balance',
        recipe: { norma_4: 2, emblema_cuyo4: 1 },
        description: 'Identifica derechos, obligaciones, organización política argentina y normas de convivencia.'
      },
      sello_convivencia4: {
        id: 'sello_convivencia4',
        name: 'Sello de Diversidad y Diálogo 4.º',
        icon: 'users',
        recipe: { puente_dialogo4: 2, lazo_comunal4: 1 },
        description: 'Promueve respeto por la diversidad cultural, derechos colectivos y acuerdos comunitarios.'
      }
    },
    missions: [
      {
        id: 'fec4_m1',
        order: 1,
        areaId: 'etica',
        eje: 'Derechos y obligaciones',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Derechos y obligaciones del ciudadano en la comunidad',
        title: '1. Balanza de Derechos y Obligaciones',
        narrative: 'Recoge las placas en la plaza para fabricar la Carta de Derechos y Normas 4.º y distingue entre derechos que nos protegen y obligaciones compartidas.',
        requiredTool: 'carta_acuerdo4',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'norma_4', label: 'Placa de Normas', clue: 'Derecho: recibir educación, salud, identidad y trato respetuoso.' },
          { x: 5, z: 9, itemId: 'norma_4', label: 'Placa de Normas', clue: 'Obligación: cuidar los espacios comunes, respetar turnos y no dañar a otros.' },
          { x: -8, z: -6, itemId: 'emblema_cuyo4', label: 'Emblema Cívico', clue: 'Todos los derechos van acompañados del respeto por los derechos de los demás.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Un derecho es aquello que nos protege y garantiza dignidad; una obligación es lo que asumimos para convivir bien.',
          'Recibir educación y ser escuchado son derechos; respetar las reglas de tránsito o cuidar los bancos de la escuela son obligaciones.'
        ],
        data: {
          instruction: 'Clasifica cada situación como Derecho ciudadano u Obligación de convivencia:',
          categories: ['Derecho ciudadano', 'Obligación de convivencia'],
          items: [
            { id: 'do1', text: 'Asistir a la escuela, aprender y recibir educación gratuita', answer: 'Derecho ciudadano' },
            { id: 'do2', text: 'Cuidar los pupitres, libros y patios compartidos del colegio', answer: 'Obligación de convivencia' },
            { id: 'do3', text: 'Expresar ideas y ser escuchado con respeto en el aula', answer: 'Derecho ciudadano' },
            { id: 'do4', text: 'Respetar las señales de tránsito y cruzar por la senda peatonal', answer: 'Obligación de convivencia' },
            { id: 'do5', text: 'Recibir atención médica y vivir en un ambiente sano', answer: 'Derecho ciudadano' },
            { id: 'do6', text: 'Cumplir los acuerdos construidos en grupo sin excluir a nadie', answer: 'Obligación de convivencia' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Derechos y obligaciones diferenciados.'
      },
      {
        id: 'fec4_m2',
        order: 2,
        areaId: 'etica',
        eje: 'Normas de convivencia',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Sentido de las normas básicas de convivencia escolar y comunitaria',
        title: '2. Sentido de las Normas en la Aldea',
        narrative: 'Analiza un caso escolar donde cambiaron las reglas del recreo y fundamenta para qué sirven las normas de convivencia.',
        requiredTool: 'carta_acuerdo4',
        beaconPos: { x: -7, z: 5 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Las normas justas no buscan molestar, sino organizar el espacio para que todos puedan jugar seguros.',
          'Cuando una regla deja de funcionar bien, la comunidad puede dialogar para mejorarla.'
        ],
        data: {
          passage: 'Caso de la escuela: "En el patio chico jugaban al fútbol y a la rayuela al mismo tiempo, por lo que varias pelotas golpeaban a quienes estaban distraídos. Los grados se reunieron y acordaron dividir el patio en dos sectores con horarios alternados y una zona tranquila para charlar y leer".',
          literalPrompt: '¿Qué problema motivó el nuevo acuerdo de convivencia en el patio?',
          evidenceOptions: [
            'Que nadie quería jugar en el recreo',
            'Que al jugar distintos juegos sin sectorizar, las pelotas golpeaban a otros compañeros',
            'Que cerraron el patio todo el año',
            'Que faltaban pizarrones en las aulas'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la solución acordada mejora la convivencia?',
          inferentialOptions: [
            'Porque prohíbe todo tipo de juego para siempre',
            'Porque organiza el espacio y el tiempo contemplando la seguridad y las preferencias de todos',
            'Porque beneficia únicamente a un solo grupo',
            'Porque evita que los estudiantes dialoguen'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Sentido de las normas de convivencia comprendido.'
      },
      {
        id: 'fec4_m3',
        order: 3,
        areaId: 'etica',
        eje: 'Organización política',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Forma de organización política argentina (Nación, provincias, municipios y autoridades)',
        title: '3. Organización Política de Argentina',
        narrative: 'Ordena las responsabilidades y autoridades del país según pertenezcan al ámbito municipal, provincial o nacional.',
        requiredTool: 'carta_acuerdo4',
        beaconPos: { x: 2, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Municipio / Departamento: intendente y concejo deliberante (limpieza, plazas, alumbrado local).',
          'Provincia: gobernador y legislatura provincial (escuelas, hospitales provinciales, rutas internas).',
          'Nación: presidente, Congreso Nacional y Corte Suprema (constitución, moneda, relaciones exteriores).'
        ],
        data: {
          instruction: 'Clasifica cada ámbito o autoridad de la organización política argentina:',
          categories: ['Ámbito Municipal / Departamental', 'Ámbito Provincial', 'Ámbito Nacional'],
          items: [
            { id: 'op1', text: 'Intendente y concejales que organizan plazas, recolección y calles locales', answer: 'Ámbito Municipal / Departamental' },
            { id: 'op2', text: 'Gobernador y legislatura de Mendoza que administran escuelas y áreas protegidas provinciales', answer: 'Ámbito Provincial' },
            { id: 'op3', text: 'Presidente y Congreso Nacional que sancionan leyes para todo el país', answer: 'Ámbito Nacional' },
            { id: 'op4', text: 'Constitución Nacional como ley fundamental de la República Argentina', answer: 'Ámbito Nacional' },
            { id: 'op5', text: 'Servicios vecinales del departamento donde vive cada familia', answer: 'Ámbito Municipal / Departamental' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Organización política en tres niveles comprendida.'
      },
      {
        id: 'fec4_m4',
        order: 4,
        areaId: 'etica',
        eje: 'Identidades y diversidad',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Costumbres, creencias, valores y tradiciones de la propia comunidad y de otras',
        title: '4. Feria de Tradiciones y Costumbres',
        narrative: 'Recorre la feria cultural de la aldea donde cada familia comparte comidas, músicas y celebraciones tradicionales.',
        requiredTool: 'carta_acuerdo4',
        beaconPos: { x: 11, z: 3 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Conocer tradiciones distintas a las propias nos enriquece sin tener que burlarnos ni juzgar.',
          'Cada comunidad transmite valores, músicas, lenguas y recetas de generación en generación.'
        ],
        data: {
          passage: 'Crónica de la Feria Escolar: "En la jornada de tradiciones de 4.º grado, la familia de Mateo compartió sopaipillas mendocinas de los días de lluvia, la familia de Aylen explicó el significado de la ceremonia del Inti Raymi de gratitud a la tierra y el abuelo de Lucas tocó una cueca cuyana en guitarra".',
          literalPrompt: '¿Qué explicó la familia de Aylen durante la feria escolar según la crónica?',
          evidenceOptions: [
            'Cómo preparar sopaipillas mendocinas',
            'El significado de gratitud a la tierra en la ceremonia del Inti Raymi',
            'Las reglas de un torneo deportivo',
            'Cómo arreglar una computadora'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué actitud fortalece la convivencia en una escuela con costumbres diversas?',
          inferentialOptions: [
            'Valorar únicamente una costumbre y burlarse de las demás',
            'Escuchar con respeto, interesarse por otras tradiciones y celebrar la diversidad de nuestras comunidades',
            'Prohibir compartir músicas o recetas familiares',
            'Comparar cuál tradición es superior a las otras'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Diversidad de costumbres y tradiciones valorada.'
      },
      {
        id: 'fec4_m5',
        order: 5,
        areaId: 'etica',
        eje: 'Diversidad y respeto',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Respeto por modos de vida diferentes',
        title: '5. Respeto por Modos de Vida Diferentes',
        narrative: 'Fabrica el Sello de Diversidad y Diálogo 4.º y responde frente a una situación de exclusión en el grupo de construcción.',
        requiredTool: 'sello_convivencia4',
        beaconPos: { x: -11, z: -5 },
        chestPositions: [
          { x: -12, z: 0, itemId: 'puente_dialogo4', label: 'Puente de Diálogo', clue: 'Todas las personas merecen respeto sin importar su acento, vestimenta, gustos o lugar de origen.' },
          { x: 5, z: 12, itemId: 'puente_dialogo4', label: 'Puente de Diálogo', clue: 'Escuchar antes de juzgar evita malos tratos y prejuicios.' },
          { x: -2, z: -13, itemId: 'lazo_comunal4', label: 'Lazo Comunal', clue: 'En la aldea vóxel hay espacio para que cada estudiante aporte sus ideas.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Burlar a alguien por su forma de hablar, su familia o sus gustos vulnera el respeto mutuo.',
          'Una comunidad justa incluye y protege la dignidad de cada integrante.'
        ],
        data: {
          passage: 'Situación ficticia en el servidor: "Tomás se mudó recientemente desde otra provincia y habla con una tonada distinta. Cuando entró al equipo para diseñar el puente, un compañero se rió de su acento y no lo dejó explicar su plano. Otra compañera intervino diciendo que todas las ideas suman y pidió escucharlo".',
          literalPrompt: '¿Cómo actuó la compañera que defendió la convivencia?',
          evidenceOptions: [
            'Se sumó a las burlas contra Tomás',
            'Pidió escuchar la idea de Tomás recordando que todas las propuestas suman',
            'Expulsó a Tomás del equipo de trabajo',
            'Guardó silencio y cerró el juego'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es importante frenar las burlas hacia modos de hablar o vivir diferentes?',
          inferentialOptions: [
            'Porque garantiza que todas las personas sean tratadas con dignidad e igualdad sin discriminación',
            'Porque todos deben hablar exactamente igual para trabajar juntos',
            'Porque solo importan las opiniones de quienes llegaron primero',
            'Porque evita que se construyan puentes en el juego'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Respeto por modos de vida diferentes practicado.'
      },
      {
        id: 'fec4_m6',
        order: 6,
        areaId: 'etica',
        eje: 'Derechos colectivos',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Vigencia de derechos colectivos de comunidades originarias (territorio, lenguas, culturas)',
        title: '6. Derechos Colectivos de Pueblos Originarios',
        narrative: 'Clasifica ejemplos de derechos vigentes que protegen la identidad, las lenguas y la relación territorial de las comunidades originarias.',
        requiredTool: 'sello_convivencia4',
        beaconPos: { x: 10, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'La Constitución Nacional reconoce la preexistencia étnica y cultural de los pueblos indígenas argentinos.',
          'Esto incluye el respeto a su identidad, educación bilingüe e intercultural y el vínculo comunitario con sus tierras.'
        ],
        data: {
          instruction: 'Relaciona cada ejemplo con el derecho colectivo o cultural que protege:',
          categories: ['Derecho a lengua e identidad', 'Derecho a conexión territorial', 'Respeto y convivencia intercultural'],
          items: [
            { id: 'dc1', text: 'Enseñar y usar palabras en lenguas originarias en escuelas y carteles comunitarios', answer: 'Derecho a lengua e identidad' },
            { id: 'dc2', text: 'Reconocer la posesión y cuidado comunitario de las tierras que habitan tradicionalmente', answer: 'Derecho a conexión territorial' },
            { id: 'dc3', text: 'Valorar sus ceremonias, artesanías y conocimientos ambientales en la comunidad', answer: 'Respeto y convivencia intercultural' },
            { id: 'dc4', text: 'Garantizar educación intercultural que respete su historia y cosmovisión', answer: 'Derecho a lengua e identidad' },
            { id: 'dc5', text: 'Consultar y cuidar los cursos de agua que sostienen la vida de la comunidad en el territorio', answer: 'Derecho a conexión territorial' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Derechos colectivos de pueblos originarios reconocidos.'
      },
      {
        id: 'fec4_m7',
        order: 7,
        areaId: 'etica',
        eje: 'Participación y acuerdos',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Resolución pacífica de conflictos y construcción de acuerdos comunitarios',
        title: '7. Pasos para Acordar en la Plaza',
        narrative: 'Dos grupos quieren usar el mismo terreno de la aldea: uno para huerta y otro para juegos. Ordena los pasos democráticos para llegar a un acuerdo.',
        requiredTool: 'sello_convivencia4',
        beaconPos: { x: -10, z: 10 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Primero se escucha qué necesita cada grupo sin interrumpir.',
          'Luego se buscan soluciones creativas (como compartir horarios o dividir el sector), se vota/acuerda y se cumple.'
        ],
        data: {
          instruction: 'Ordena los pasos para construir un acuerdo comunitario justo (1 a 4):',
          steps: [
            { id: 'ac1', text: 'Escuchar con respeto los argumentos y necesidades de ambos grupos.', correctOrder: 1 },
            { id: 'ac2', text: 'Proponer alternativas que permitan incluir la huerta y la zona de juegos en el terreno.', correctOrder: 2 },
            { id: 'ac3', text: 'Escribir las reglas acordadas entre todos para cuidar los dos espacios.', correctOrder: 3 },
            { id: 'ac4', text: 'Poner en práctica el acuerdo y revisar juntos si funciona bien para la comunidad.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Acuerdo comunitario construido mediante diálogo.'
      },
      {
        id: 'fec4_m8',
        order: 8,
        areaId: 'etica',
        eje: 'Diálogo y bienes comunes',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Diálogo argumentativo ante conflictos por un recurso compartido',
        title: '8. El Turno del Agua en la Acequia',
        narrative: 'En la huerta vecinal falta agua al final del canal porque los primeros riegos dejan las compuertas abiertas. Analiza la solución justa.',
        requiredTool: 'sello_convivencia4',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Un bien común como el agua requiere reglas justas de reparto para que alcance a todas las huertas.',
          'Cerrar la compuerta al terminar el turno permite que el agua llegue a los vecinos del final.'
        ],
        data: {
          passage: 'Conflicto en la acequia común: "Las huertas de la parte alta dejaban sus compuertas abiertas toda la tarde, por lo que las huertas de la parte baja se quedaban sin riego. En asamblea, todos propusieron turnarse por horas y medir el agua con una marca en el canal para que alcance para todas las parcelas".',
          literalPrompt: '¿Qué provocaba que las huertas de la parte baja se quedaran sin agua?',
          evidenceOptions: [
            'Que el río se había congelado en pleno verano',
            'Que las huertas altas dejaban las compuertas abiertas toda la tarde sin turno',
            'Que nadie cultivaba en las huertas bajas',
            'Que llovía demasiado todos los días'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué los turnos horarios representan una decisión justa y solidaria?',
          inferentialOptions: [
            'Porque obligan a abandonar los cultivos del valle',
            'Porque equilibran el derecho de todos a regar y la obligación común de no desperdiciar el agua',
            'Porque le quitan el agua a la parte alta todo el mes',
            'Porque evitan reunirse a conversar'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Conflicto sobre un bien común resuelto con equidad.'
      },
      {
        id: 'fec4_m9',
        order: 9,
        areaId: 'etica',
        eje: 'Ciudadanía activa',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Acciones ciudadanas y cuidado comunitario',
        title: '9. Acciones que Cuidan la Comunidad',
        narrative: 'Distingue qué acciones fortalecen la convivencia democrática y el bienestar común de aquellas que perjudican al grupo.',
        requiredTool: 'carta_acuerdo4',
        beaconPos: { x: -12, z: -1 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Participar responsablemente significa cooperar, informar con respeto y cuidar lo que es de todos.',
          'Dañar bienes públicos o burlarse rompe el pacto de convivencia.'
        ],
        data: {
          instruction: 'Clasifica cada acción según su efecto en la comunidad escolar y barrial:',
          categories: ['Fortalece la convivencia', 'Perjudica la convivencia'],
          items: [
            { id: 'cc1', text: 'Proponer mejoras en el consejo de aula escuchando todas las voces', answer: 'Fortalece la convivencia' },
            { id: 'cc2', text: 'Dejar residuos tirados en la acequia o romper carteles del barrio', answer: 'Perjudica la convivencia' },
            { id: 'cc3', text: 'Incluir a un compañero nuevo explicándole las reglas del juego', answer: 'Fortalece la convivencia' },
            { id: 'cc4', text: 'Compartir contraseñas o datos privados de otro estudiante sin permiso', answer: 'Perjudica la convivencia' },
            { id: 'cc5', text: 'Avisar a un docente o adulto de confianza si alguien está sufriendo maltrato', answer: 'Fortalece la convivencia' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Acciones ciudadanas responsables identificadas.'
      },
      {
        id: 'fec4_m10',
        order: 10,
        areaId: 'etica',
        eje: 'Convivencia y ciudadanía digital',
        ap: 'AP SAC 5–6',
        pci: 'PCI 4.º · Acuerdos de convivencia, respeto y cuidado de datos personales en entornos digitales',
        title: '10. Pacto Final de Convivencia Segura',
        narrative: 'Para sellar la plaza, valida el pacto de convivencia que protege tanto el trato respetuoso como los datos personales en el videojuego.',
        requiredTool: 'sello_convivencia4',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'En entornos escolares digitales se usan códigos o alias para proteger la privacidad de niños y niñas.',
          'El respeto hacia la diversidad y la resolución pacífica valen tanto en el aula como en línea.'
        ],
        data: {
          passage: 'Carta de la Aldea ICEICRAFT: "Para cuidar a cada estudiante, en este juego nunca pedimos teléfono, dirección ni datos privados: usamos un código escolar y un alias corto. Además, cada jugador se compromete a respetar los tiempos de sus compañeros, valorar las diferencias culturales y pedir ayuda a un docente si encuentra un problema".',
          literalPrompt: '¿Cómo protege la aldea la privacidad de los jugadores según la carta?',
          evidenceOptions: [
            'Publicando el domicilio y teléfono de cada chico en el mural',
            'Usando solo un código escolar y un alias corto sin pedir datos privados',
            'Exigiendo contraseñas públicas visibles para todo el curso',
            'Compartiendo fotos personales en cada desafío'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué principio une el cuidado de datos con el respeto en el aula?',
          inferentialOptions: [
            'Que todos somos sujetos de derecho y merecemos un entorno seguro, respetuoso e inclusivo',
            'Que las reglas solo valen cuando nadie está mirando',
            'Que es mejor no participar en ninguna actividad grupal',
            'Que cada persona debe resolver los problemas sin pedir ayuda'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Formación Ética y Ciudadana de 4.º grado!'
      }
    ]
  }
];
