/**
 * ICEICRAFT - Matriz Curricular 1.º a 7.º Grado (AP 2026 + PCI)
 * 7 Grados activos (1.º a 3.º: 3 áreas = 30 desafíos c/u; 4.º a 7.º: 5 áreas = 50 desafíos c/u; 290 desafíos totales).
 */

import { WORLDS_1RO } from './curriculum_1ro.js';
import { WORLDS_2DO } from './curriculum_2do.js';
import { WORLDS_3RO } from './curriculum_3ro.js';
import { WORLDS_4TO } from './curriculum_4to.js';
import { WORLDS_5TO } from './curriculum_5to.js';
import { WORLDS_6TO } from './curriculum_6to.js';

export const GRADES = [
  {
    id: '1ro',
    name: '1.º Grado',
    cycle: '1.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (30 desafíos en 3 áreas)'
  },
  {
    id: '2do',
    name: '2.º Grado',
    cycle: '1.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (30 desafíos en 3 áreas)'
  },
  {
    id: '3ro',
    name: '3.º Grado',
    cycle: '1.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (30 desafíos en 3 áreas)'
  },
  {
    id: '4to',
    name: '4.º Grado',
    cycle: '2.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (50 desafíos)'
  },
  {
    id: '5to',
    name: '5.º Grado',
    cycle: '2.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (50 desafíos)'
  },
  {
    id: '6to',
    name: '6.º Grado',
    cycle: '3.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (50 desafíos)'
  },
  {
    id: '7mo',
    name: '7.º Grado',
    cycle: '3.º Ciclo · Primaria',
    active: true,
    note: 'Matriz completa AP 2026 + PCI activa (50 desafíos)'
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
        description: 'Calibra múltiplos, divisores, potencias, fracciones y rectas numéricas.'
      },
      escuadra_simela: {
        id: 'escuadra_simela',
        name: 'Escuadra Láser SIMELA',
        icon: 'ruler',
        recipe: { bloque_medida: 2, cristal_angulo: 1 },
        description: 'Mide áreas, volúmenes, ángulos y verifica construcciones en bloques.'
      },
      analizador_datos: {
        id: 'analizador_datos',
        name: 'Analizador Estadístico',
        icon: 'chart',
        recipe: { registro_campo: 3 },
        description: 'Procesa muestras del terreno, media, moda, gráficos y probabilidad.'
      },
      regulador_prop: {
        id: 'regulador_prop',
        name: 'Regulador Proporcional',
        icon: 'sliders',
        recipe: { palanca_razon: 2, cristal_flujo: 1 },
        description: 'Sincroniza máquinas y planos con proporcionalidad directa e inversa.'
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
        title: '1. La Bóveda de los Factores',
        narrative: 'Las compuertas del Cañón Numérico están selladas. Recoge cristales en los cofres, fabrica el Decodificador Numérico y alinea la cerradura matemática.',
        requiredTool: 'decodificador',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'factor_cristal', label: 'Cristal de Factores', clue: 'Pista 1: Para sincronizar 12 y 18 ticks, busca el menor múltiplo común mayor que cero.' },
          { x: 3, z: 9, itemId: 'factor_cristal', label: 'Cristal de Factores', clue: 'Pista 2: El DCM de 24 y 36 es el mayor divisor compartido por ambos.' },
          { x: -7, z: -8, itemId: 'lingote_decimal', label: 'Lingote Decimal', clue: 'Pista 3: 3/4 equivale a 0,75 en la recta numérica.' }
        ],
        challengeType: 'number_mechanism',
        hints: [
          'Descompón 12 = 2² × 3 y 18 = 2 × 3². El MCM toma factores comunes y no comunes con su mayor exponente.',
          'Los divisores comunes de 24 y 36 son 1, 2, 3, 4, 6 y 12. √144 = 12 y 3³ = 27.',
          'Verifica: MCM(12,18)=36, DCM(24,36)=12, √144=12, 3³=27, 3/4=0,75 y 4,5×10⁶=4.500.000.'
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
            min: 0, max: 1, step: 0.05, answer: 0.75, tolerance: 0.03
          },
          scientificPick: {
            prompt: '¿Qué número representa 4,5 × 10⁶ en escritura natural?',
            options: ['450.000', '4.500.000', '45.000.000', '4.500.000.000'],
            answerIndex: 1
          }
        },
        rewardXp: 150,
        unlockMessage: 'Bóveda Numérica desbloqueada.'
      },
      {
        id: 'mat_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 7.º · Polígonos, cuerpos 3D, equivalencias SIMELA, área y volumen',
        title: '2. El Puente del Cañón SIMELA',
        narrative: 'Coloca los 6 bloques azules en la estructura guía del puente en el mundo 3D, fabrica la Escuadra Láser SIMELA y calcula las medidas del depósito de agua.',
        requiredTool: 'escuadra_simela',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -6, z: 3 },
        chestPositions: [
          { x: -13, z: 0, itemId: 'bloque_medida', label: 'Bloque de Medida', clue: 'Pista SIMELA: 1 metro = 100 centímetros. Divide por 100 para pasar de cm a m.' },
          { x: -5, z: 12, itemId: 'bloque_medida', label: 'Bloque de Medida', clue: 'Pista Volumen: En un prisma rectangular, Volumen = largo × ancho × alto.' },
          { x: 11, z: 6, itemId: 'cristal_angulo', label: 'Cristal de Ángulo', clue: 'Pista Ángulos: En todo triángulo, la suma de los ángulos interiores es 180°.' }
        ],
        challengeType: 'geometry_simela',
        hints: [
          'Convierte la altura primero: 200 cm ÷ 100 = 2 m.',
          'Área base = 4 m × 2,5 m = 10 m². Volumen = 10 m² × 2 m = 20 m³.',
          'Recuerda construir también los 6 bloques azules del puente en el mundo 3D.'
        ],
        data: {
          tank: { lengthM: 4, widthM: 2.5, heightCm: 200 },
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
        unlockMessage: 'Puente SIMELA completado y depósito calibrado.'
      },
      {
        id: 'mat_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP 8–9',
        pci: 'PCI 7.º · Tablas, gráficos, media, moda y sucesos posibles/probables/imposibles',
        title: '3. El Observatorio de Datos',
        narrative: 'Tres estaciones midieron caudales por hora. Reúne registros de campo, fabrica el Analizador Estadístico y evalúa media, moda y sucesos aleatorios.',
        requiredTool: 'analizador_datos',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [
          { x: 6, z: -12, itemId: 'registro_campo', label: 'Registro de Campo', clue: 'Muestra Norte: Caudales medidos: [4, 6, 6, 8, 6, 10, 9].' },
          { x: -4, z: -14, itemId: 'registro_campo', label: 'Registro de Campo', clue: 'La MODA es el valor que más se repite; la MEDIA es el promedio.' },
          { x: 13, z: -3, itemId: 'registro_campo', label: 'Registro de Campo', clue: 'En un dado de 6 caras, obtener 9 es un suceso IMPOSIBLE.' }
        ],
        challengeType: 'stats_lab',
        hints: [
          'El número 6 aparece 3 veces en [4, 6, 6, 8, 6, 10, 9].',
          'Suma total = 49. Dividido 7 mediciones → Media = 7.',
          'Probabilidad 1 es Seguro; probabilidad 0 es Imposible.'
        ],
        data: {
          dataset: [
            { label: 'Est. A', value: 4 }, { label: 'Est. B', value: 6 }, { label: 'Est. C', value: 6 },
            { label: 'Est. D', value: 8 }, { label: 'Est. E', value: 6 }, { label: 'Est. F', value: 10 }, { label: 'Est. G', value: 9 }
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
        unlockMessage: 'Observatorio calibrado con evidencias.'
      },
      {
        id: 'mat_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Álgebra y funciones',
        ap: 'AP 10',
        pci: 'PCI 7.º · Proporcionalidad directa e inversa, constantes y relaciones no proporcionales',
        title: '4. Los Engranajes de la Proporción',
        narrative: 'Regula dos turbinas del acueducto usando tablas directa e inversa y detecta la regla que no es proporcional.',
        requiredTool: 'regulador_prop',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [
          { x: 10, z: 10, itemId: 'palanca_razon', label: 'Palanca de Razón', clue: 'Proporcionalidad directa: el cociente Y ÷ X es constante.' },
          { x: 13, z: -7, itemId: 'palanca_razon', label: 'Palanca de Razón', clue: 'Proporcionalidad inversa: el producto X × Y es constante.' },
          { x: 4, z: -1, itemId: 'cristal_flujo', label: 'Cristal de Flujo', clue: 'Si una tarifa tiene cargo fijo inicial, NO es proporcional.' }
        ],
        challengeType: 'proportion_table',
        hints: [
          'En la Turbina Directa, k = 4 (5 × 4 = 20; 9 × 4 = 36).',
          'En la Turbina Inversa, k = 24 (24 ÷ 4 = 6; 24 ÷ 6 = 4).',
          'Un cargo fijo de 10 puntos impide que la relación pase por (0,0).'
        ],
        data: {
          directTable: {
            title: 'Turbina A · Proporcionalidad Directa (k = 4)',
            rows: [
              { x: 2, y: 8, editable: false },
              { x: 5, y: null, answer: 20, editable: true },
              { x: 9, y: null, answer: 36, editable: true }
            ],
            xLabel: 'Paneles',
            yLabel: 'Caudal (L/s)'
          },
          inverseTable: {
            title: 'Turbina B · Proporcionalidad Inversa (k = 24)',
            rows: [
              { x: 2, y: 12, editable: false },
              { x: 4, y: null, answer: 6, editable: true },
              { x: 6, y: null, answer: 4, editable: true }
            ],
            xLabel: 'Compuertas',
            yLabel: 'Horas'
          },
          nonProportionalPick: {
            prompt: '¿Cuál de estas reglas NO corresponde a proporcionalidad?',
            options: [
              'Cada bloque pesa 3 kg (Peso = 3 × bloques)',
              'Cargo fijo de energía de 10 puntos + 2 puntos por bloque',
              'Para llenar 36 litros, caudal × tiempo = 36'
            ],
            answerIndex: 1
          }
        },
        rewardXp: 190,
        unlockMessage: 'Acueducto maestro calibrado.'
      },
      {
        id: 'mat_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Número y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 7.º · Grandes números (millón/trillón), operaciones combinadas y divisibilidad',
        title: '5. Archivo de Trillones y Operaciones',
        narrative: 'Descifra el código de la torre resolviendo jerarquía de operaciones combinadas, valor posicional en millones y criterios de divisibilidad.',
        requiredTool: 'decodificador',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [
          { x: -10, z: -12, itemId: 'factor_cristal', label: 'Cristal de Factores', clue: 'Jerarquía: primero potencias y raíces, luego multiplicaciones/divisiones, al final sumas y restas.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'En 24 + 3² × 4 − √64: calcula 3² = 9 y √64 = 8; luego 9 × 4 = 36; al final 24 + 36 − 8.',
          'Un número es divisible por 3 si la suma de sus cifras es múltiplo de 3; y por 4 si sus dos últimas cifras forman múltiplo de 4.'
        ],
        data: {
          inputs: [
            { id: 'comb1', label: 'Resultado de: 24 + 3² × 4 − √64', answer: 52, unit: '' },
            { id: 'comb2', label: 'Resultado de: (18 − 6) × 5 + 2³', answer: 68, unit: '' },
            { id: 'div1', label: 'Menor número mayor que 100 divisible por 3 y por 5 a la vez', answer: 105, unit: '' }
          ],
          pick: {
            prompt: '¿Qué número equivale a "tres mil millones cuatrocientos mil"?',
            options: ['3.400.000', '3.000.400.000', '3.004.000.000', '30.000.400.000'],
            answerIndex: 1
          }
        },
        rewardXp: 170,
        unlockMessage: 'Código de operaciones combinadas validado.'
      },
      {
        id: 'mat_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Número y operaciones',
        ap: 'AP 1–4',
        pci: 'PCI 7.º · Fracciones equivalentes, simplificación, decimales y operaciones con racionales',
        title: '6. Mercado de Fracciones Equivalentes',
        narrative: 'Equilibra las balanzas de intercambio expresando fracciones equivalentes, simplificando a la irreducible y operando con decimales.',
        requiredTool: 'decodificador',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [
          { x: 9, z: 12, itemId: 'lingote_decimal', label: 'Lingote Decimal', clue: 'Amplificar o simplificar mantiene el valor de la fracción multiplicando o dividiendo numerador y denominador por el mismo número.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'Para simplificar 24/36 divide ambos por 12 → 2/3. En decimal, 3/4 + 5/8 = 0,75 + 0,625.',
          'Si 3/5 = ?/25, multiplicamos 5 × 5 = 25, entonces 3 × 5 = 15.'
        ],
        data: {
          inputs: [
            { id: 'amp', label: 'Numerador equivalente: 3/5 = ?/25', answer: 15, unit: '' },
            { id: 'simp', label: 'Denominador de la fracción irreducible equivalente a 18/24', answer: 4, unit: '' },
            { id: 'sumdec', label: 'Suma en decimal: 0,75 + 1,25 × 2', answer: 3.25, unit: '' }
          ],
          pick: {
            prompt: 'Ordena de menor a mayor: 0,6 · 5/8 · 0,55',
            options: [
              '0,55 < 0,6 < 5/8',
              '0,6 < 0,55 < 5/8',
              '5/8 < 0,6 < 0,55'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 170,
        unlockMessage: 'Balanzas racionales equilibradas.'
      },
      {
        id: 'mat_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 7.º · Unidades angulares (grado, minuto, segundo), perímetros y áreas de polígonos y círculo',
        title: '7. Relojes Angulares y Perímetros',
        narrative: 'Ajusta el observatorio solar convirtiendo unidades angulares sexagesimales y calculando perímetros de terrenos poligonales y circulares.',
        requiredTool: 'escuadra_simela',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Recuerda que 1° = 60 minutos (\'). Entonces 2° 30\' = 2 × 60 + 30 = 150\'.',
          'Perímetro de un hexágono regular de lado 7 m = 6 × 7 m. Longitud de circunferencia ≈ 3,14 × diámetro.'
        ],
        data: {
          inputs: [
            { id: 'ang1', label: 'Convierte 2° 30\' a minutos totales', answer: 150, unit: '\'' },
            { id: 'ang2', label: 'Ángulo suplementario de 115° (suman 180°)', answer: 65, unit: '°' },
            { id: 'per1', label: 'Perímetro de un hexágono regular de 7 m de lado', answer: 42, unit: 'm' },
            { id: 'circ', label: 'Longitud aproximada de una plaza circular de diámetro 10 m (usa π = 3,14)', answer: 31.4, unit: 'm' }
          ],
          pick: {
            prompt: '¿Cuál es el área de un triángulo de base 12 cm y altura 5 cm?',
            options: ['60 cm²', '30 cm²', '17 cm²', '34 cm²'],
            answerIndex: 1
          }
        },
        rewardXp: 180,
        unlockMessage: 'Observatorio solar alineado.'
      },
      {
        id: 'mat_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP 5–7',
        pci: 'PCI 7.º · Clasificación y propiedades de cuerpos tridimensionales',
        title: '8. La Cámara de Cuerpos Poliedros',
        narrative: 'Clasifica cada cuerpo geométrico hallado en la cantera según sus caras planas, vértices o superficies curvas.',
        requiredTool: 'escuadra_simela',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Los poliedros tienen todas sus caras planas (prismas y pirámides).',
          'Los cuerpos redondos tienen al menos una superficie curva (cilindro, cono, esfera).'
        ],
        data: {
          instruction: 'Relaciona cada descripción con su cuerpo geométrico tridimensional:',
          categories: ['Prisma', 'Pirámide', 'Cilindro', 'Cono'],
          items: [
            { id: 'c1', text: 'Dos bases paralelas cuadradas y 4 caras laterales rectangulares', answer: 'Prisma' },
            { id: 'c2', text: 'Una base poligonal y caras laterales triangulares que convergen en un vértice', answer: 'Pirámide' },
            { id: 'c3', text: 'Dos bases circulares paralelas y superficie lateral curva', answer: 'Cilindro' },
            { id: 'c4', text: 'Una única base circular y superficie curva que termina en una cúspide', answer: 'Cono' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Cuerpos 3D clasificados correctamente.'
      },
      {
        id: 'mat_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP 8–9',
        pci: 'PCI 7.º · Gráficos, media, moda y análisis crítico de datos',
        title: '9. Encuesta del Campamento Escolar',
        narrative: 'Analiza los minutos diarios de lectura registrados durante una semana en el campamento, distingue media de moda y selecciona el gráfico más adecuado.',
        requiredTool: 'analizador_datos',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'stats_lab',
        hints: [
          'En [12, 15, 15, 18, 15, 21, 16], el valor 15 se repite 3 veces.',
          'Suma: 12+15+15+18+15+21+16 = 112. Media = 112 ÷ 7 = 16.'
        ],
        data: {
          dataset: [
            { label: 'Lun', value: 12 }, { label: 'Mar', value: 15 }, { label: 'Mié', value: 15 },
            { label: 'Jue', value: 18 }, { label: 'Vie', value: 15 }, { label: 'Sáb', value: 21 }, { label: 'Dom', value: 16 }
          ],
          modaAnswer: 15,
          mediaAnswer: 16,
          events: [
            { id: 'ev1', text: 'Elegir al azar un día de la semana con exactamente 15 minutos en esta tabla', answer: 'Probable' },
            { id: 'ev2', text: 'Elegir un día con 50 minutos en esta semana registrada', answer: 'Imposible' },
            { id: 'ev3', text: 'Elegir un día que aparezca en el gráfico con al menos 12 minutos', answer: 'Seguro' }
          ],
          categories: ['Seguro', 'Probable', 'Imposible']
        },
        rewardXp: 170,
        unlockMessage: 'Informe estadístico del campamento completado.'
      },
      {
        id: 'mat_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Álgebra y funciones',
        ap: 'AP 10',
        pci: 'PCI 7.º · Escalas proporcionales, constante de proporcionalidad y relación inversa',
        title: '10. Escala de Planos y Mezclas',
        narrative: 'Escala el plano de la aldea escolar (1 cm en el plano = 2,5 m reales) y calcula cuántos recipientes se necesitan según su capacidad.',
        requiredTool: 'regulador_prop',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'proportion_table',
        hints: [
          'En la escala del plano, cada centímetro representa 2,5 metros (k = 2,5). Multiplica por 2,5.',
          'Para almacenar 120 litros totales (producto k = 120), si cada bidón carga 10 L necesitas 12 bidones; si carga 20 L necesitas 6.'
        ],
        data: {
          directTable: {
            title: 'Plano del Valle · Escala Directa (1 cm → 2,5 m)',
            rows: [
              { x: 2, y: 5, editable: false },
              { x: 4, y: null, answer: 10, editable: true },
              { x: 8, y: null, answer: 20, editable: true }
            ],
            xLabel: 'Plano (cm)',
            yLabel: 'Real (m)'
          },
          inverseTable: {
            title: 'Reserva de 120 L · Proporcionalidad Inversa',
            rows: [
              { x: 5, y: 24, editable: false },
              { x: 10, y: null, answer: 12, editable: true },
              { x: 20, y: null, answer: 6, editable: true }
            ],
            xLabel: 'Capacidad por bidón (L)',
            yLabel: 'Bidones necesarios'
          },
          nonProportionalPick: {
            prompt: '¿Qué situación NO es de proporcionalidad directa ni inversa?',
            options: [
              'La altura de un árbol en relación con su edad en años',
              'La distancia recorrida a velocidad constante según las horas',
              'La cantidad de personas que reparten un premio fijo en partes iguales'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 200,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 7.º grado!'
      }
    ]
  },

  {
    id: 'lengua',
    gradeId: '7mo',
    name: 'Lengua',
    worldTitle: 'Archivo de las Palabras Vivas',
    subtitle: 'Comprensión, producción oral y escrita, gramática y técnicas de estudio',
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
        description: 'Cita evidencias textuales y analiza clases de palabras y oraciones.'
      },
      organizador_textual: {
        id: 'organizador_textual',
        name: 'Organizador Textual',
        icon: 'book',
        recipe: { pergamino_claro: 2 },
        description: 'Planifica borradores, mapas conceptuales y técnicas de estudio.'
      }
    },
    missions: [
      {
        id: 'len_m1', order: 1, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 7.º · Idea principal, preguntas literales e inferenciales con evidencia',
        title: '1. Crónica del Mapa Perdido',
        narrative: 'Reúne pergaminos y tinta, fabrica la Pluma Filológica y resuelve preguntas literales e inferenciales citando evidencia textual.',
        requiredTool: 'pluma_filologica',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Fragmento A: "Al cruzar el paso cordillerano en otoño, protegían las semillas en cajas de cedro."' },
          { x: 4, z: 8, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Fragmento B: "Lograron descender al valle oriental gracias a su brújula solar y al mapa."' },
          { x: -7, z: -5, itemId: 'tinta_zafiro', label: 'Tinta Zafiro', clue: 'Pista lectora: Cita la frase exacta del texto que respalda tu respuesta.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Busca en el texto el instrumento que permitió descender pese a la nevada.', 'El tema central integra el objetivo del viaje y cómo superaron el obstáculo.'],
        data: {
          passage: '“Al cruzar el paso cordillerano en otoño, los arrieros protegían las semillas en cajas de cedro para evitar la humedad. Aunque una nevada temprana bloqueó el sendero norte, el diario registra que lograron descender al valle oriental gracias a su brújula solar y al mapa trazado por la comunidad.”',
          literalPrompt: 'Cita textual que demuestra qué evitó que se perdieran en la nevada:',
          evidenceOptions: [
            '“protegían las semillas en cajas de cedro para evitar la humedad”',
            '“lograron descender al valle oriental gracias a su brújula solar y al mapa”',
            '“Al cruzar el paso cordillerano en otoño”'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es el tema central del fragmento?',
          inferentialOptions: [
            'La fabricación de muebles de cedro.',
            'El éxito de una travesía guiada por saberes e instrumentos frente al clima adverso.',
            'Una competencia deportiva en el valle.'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Archivo de Comprensión restaurado.'
      },
      {
        id: 'len_m2', order: 2, areaId: 'lengua', eje: 'Reflexión sobre la lengua', ap: 'AP Lengua 11–13',
        pci: 'PCI 7.º · Clases de palabras, adverbios y conectores',
        title: '2. El Cifrado Sintáctico',
        narrative: 'Clasifica las piezas léxicas del códice en sus categorías gramaticales correctas.',
        requiredTool: 'pluma_filologica',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: -4, z: -9, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Los adverbios modifican verbos o adjetivos (ej. cuidadosamente).' },
          { x: 9, z: 4, itemId: 'tinta_zafiro', label: 'Tinta Zafiro', clue: '"Sin embargo" es un conector adversativo que expresa contraste.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['"Cordillera" nombra un lugar geográfico (Sustantivo).', '"Antigua" y "luminoso" describen cualidades (Adjetivo).'],
        data: {
          instruction: 'Asigna cada palabra a su categoría gramatical:',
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
      },
      {
        id: 'len_m3', order: 3, areaId: 'lengua', eje: 'Producción oral', ap: 'AP Lengua 1–2',
        pci: 'PCI 7.º · Escucha comprensiva, síntesis oral e información relevante y periférica',
        title: '3. Síntesis de la Radio Escolar',
        narrative: 'Prepara una exposición oral breve distinguiendo la información central de los detalles secundarios.',
        requiredTool: 'pluma_filologica',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La información relevante responde al núcleo del anuncio; los detalles de color o anécdotas son periféricos.'],
        data: {
          passage: 'En el audio informativo escolar se anuncia: “Este viernes a las 10 h inauguraremos la huerta hidropónica del patio sur con apoyo de gráficos de consumo de agua. El coordinador contó de paso que su gorra favorita es verde y que desayunó tostadas.”',
          literalPrompt: '¿Qué dato constituye información relevante para la síntesis oral?',
          evidenceOptions: [
            'Que el coordinador desayunó tostadas.',
            'Que el viernes a las 10 h se inaugura la huerta hidropónica con gráficos de consumo.',
            'Que la gorra del coordinador es de color verde.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Para qué sirve usar un soporte gráfico durante una exposición oral?',
          inferentialOptions: [
            'Para distraer al público mientras se lee todo de memoria.',
            'Para organizar y clarificar datos complejos que acompañan la explicación oral.',
            'Para reemplazar por completo la voz del expositor.'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Guion de síntesis oral validado.'
      },
      {
        id: 'len_m4', order: 4, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 7.º · Superestructura narrativa (proyecto cuentos de terror)',
        title: '4. Superestructura del Relato de Terror',
        narrative: 'Reconstruye el orden lógico de un cuento de misterio y terror respetando sus momentos narrativos.',
        requiredTool: 'pluma_filologica',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Todo relato parte de un marco o situación inicial antes de que aparezca el conflicto o indicio inquietante.'],
        data: {
          instruction: 'Ordena los momentos de la narración desde el inicio (1) hasta el cierre (4):',
          steps: [
            { id: 'n1', text: 'Marco inicial · Descripción de la casona silenciosa y los personajes al anochecer', correctOrder: 1 },
            { id: 'n2', text: 'Complicación · Un reloj detenido vuelve a sonar tres veces desde el altillo cerrado', correctOrder: 2 },
            { id: 'n3', text: 'Clímax · Al abrir la puerta del altillo, la sombra proyecta una silueta inesperada', correctOrder: 3 },
            { id: 'n4', text: 'Resolución · Descubren el mecanismo antiguo y dejan el registro en el diario', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Secuencia narrativa reconstruida.'
      },
      {
        id: 'len_m5', order: 5, areaId: 'lengua', eje: 'Producción escrita', ap: 'AP Lengua 9–10',
        pci: 'PCI 7.º · Textos expositivos/argumentativos, paratextos y citas',
        title: '5. Estructura del Informe Expositivo',
        narrative: 'Fabrica el Organizador Textual y ubica cada elemento de un informe científico escolar en su sección correcta.',
        requiredTool: 'organizador_textual',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [
          { x: -10, z: -10, itemId: 'pergamino_claro', label: 'Pergamino Claro', clue: 'Los paratextos (título, subtítulos, epígrafes) anticipan el tema antes de leer el cuerpo.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Título e infografía orientan la lectura (Paratexto); datos y definiciones van en el Desarrollo.'],
        data: {
          instruction: 'Clasifica cada fragmento según la parte del informe expositivo:',
          categories: ['Paratexto', 'Introducción', 'Desarrollo con cita', 'Conclusión'],
          items: [
            { id: 'e1', text: 'Título destacado y esquema con rótulos de las partes del río', answer: 'Paratexto' },
            { id: 'e2', text: 'Presentación del tema y pregunta guía sobre el cuidado del agua', answer: 'Introducción' },
            { id: 'e3', text: 'Explicación de causas acompañada de: "Según el informe hídrico 2026..."', answer: 'Desarrollo con cita' },
            { id: 'e4', text: 'Síntesis final y recomendaciones fundamentadas para la comunidad', answer: 'Conclusión' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Planificación del informe expositivo aprobada.'
      },
      {
        id: 'len_m6', order: 6, areaId: 'lengua', eje: 'Producción escrita', ap: 'AP Lengua 9–10',
        pci: 'PCI 7.º · Revisión de borradores, conectores y elipsis',
        title: '6. Revisión de Borradores y Cohesión',
        narrative: 'Mejora un borrador de biografía escolar eliminando repeticiones innecesarias mediante elipsis y conectores precisos.',
        requiredTool: 'organizador_textual',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La elipsis omite una palabra ya sobrentendida y el pronombre o conector evita repetir siempre el nombre propio.'],
        data: {
          passage: 'Borrador original: “Juana Azurduy nació en 1780. Juana Azurduy defendió el Alto Perú. Juana Azurduy organizó batallones. Juana Azurduy fue reconocida años después.”',
          literalPrompt: 'Elige la reformulación mejor cohesionada manteniendo el sentido:',
          evidenceOptions: [
            '“Juana Azurduy nació en 1780 y Juana Azurduy defendió el Alto Perú y Juana Azurduy organizó batallones.”',
            '“Juana Azurduy nació en 1780. Años más tarde, defendió el Alto Perú y organizó batallones; por su valentía, fue reconocida posteriormente.”',
            '“Nació en 1780. Batallones organizó. Alto Perú.”'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué recurso gramatical permitió evitar repetir "Juana Azurduy" en la segunda oración?',
          inferentialOptions: [
            'Uso de sujeto tácito (elipsis) y conectores temporales/causales.',
            'Cambio a palabras esdrújulas.',
            'Eliminación de todos los verbos.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Borrador revisado con cohesión.'
      },
      {
        id: 'len_m7', order: 7, areaId: 'lengua', eje: 'Reflexión sobre la lengua', ap: 'AP Lengua 11–13',
        pci: 'PCI 7.º · Oración unimembre/bimembre y voz activa/pasiva',
        title: '7. Oraciones Bimembres y Voz Pasiva',
        narrative: 'Analiza la estructura sintáctica de las crónicas distinguiendo oraciones unimembres, voz activa y voz pasiva.',
        requiredTool: 'pluma_filologica',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La voz pasiva usa "ser + participio" (ej. "fue hallado por..."). Las unimembres no se dividen en sujeto y predicado (ej. "¡Silencio!").'],
        data: {
          instruction: 'Clasifica cada enunciado según su estructura sintáctica y voz:',
          categories: ['Oración Unimembre', 'Bimembre · Voz Activa', 'Bimembre · Voz Pasiva'],
          items: [
            { id: 's1', text: 'Nevó intensamente sobre el valle.', answer: 'Oración Unimembre' },
            { id: 's2', text: 'Las estudiantes restauraron el mapa antiguo.', answer: 'Bimembre · Voz Activa' },
            { id: 's3', text: 'El mapa antiguo fue restaurado por las estudiantes.', answer: 'Bimembre · Voz Pasiva' },
            { id: 's4', text: 'Silencio absoluto en la biblioteca.', answer: 'Oración Unimembre' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Análisis sintáctico completado.'
      },
      {
        id: 'len_m8', order: 8, areaId: 'lengua', eje: 'Reflexión sobre la lengua', ap: 'AP Lengua 11–13',
        pci: 'PCI 7.º · Normativa, tildación y pronombres enfáticos',
        title: '8. Taller de Tildación y Acentos',
        narrative: 'Calibra las placas de ortografía ubicando correctamente palabras agudas, graves, esdrújulas y pronombres enfáticos.',
        requiredTool: 'pluma_filologica',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Agudas: sílaba tónica al final (llevan tilde si terminan en n, s o vocal). Esdrújulas: siempre llevan tilde.'],
        data: {
          instruction: 'Clasifica cada palabra por su regla de acentuación:',
          categories: ['Aguda con tilde', 'Grave con tilde', 'Esdrújula', 'Pronombre enfático'],
          items: [
            { id: 't1', text: 'brújula', answer: 'Esdrújula' },
            { id: 't2', text: 'árbol', answer: 'Grave con tilde' },
            { id: 't3', text: 'exploración', answer: 'Aguda con tilde' },
            { id: 't4', text: '¿Qué pista encontraste?', answer: 'Pronombre enfático' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Normativa y tildación verificadas.'
      },
      {
        id: 'len_m9', order: 9, areaId: 'lengua', eje: 'Literatura y técnicas de estudio', ap: 'PCI 7.º',
        pci: 'PCI 7.º · Técnicas de estudio: lectura, subrayado, organizadores gráficos y resumen',
        title: '9. Mesa de Técnicas de Estudio',
        narrative: 'Ordena el proceso efectivo para estudiar un texto complejo utilizando organizadores gráficos antes de redactar el resumen.',
        requiredTool: 'organizador_textual',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Primero exploramos el texto globalmente, luego identificamos ideas clave, después organizamos visualmente y al final redactamos con nuestras palabras.'],
        data: {
          instruction: 'Ordena los pasos recomendados de estudio (1 a 4):',
          steps: [
            { id: 'st1', text: 'Lectura exploratoria y atención a títulos, subtítulos e imágenes (paratextos)', correctOrder: 1 },
            { id: 'st2', text: 'Lectura comprensiva y subrayado de ideas principales y palabras clave', correctOrder: 2 },
            { id: 'st3', text: 'Elaboración de un cuadro comparativo, mapa conceptual o línea de tiempo', correctOrder: 3 },
            { id: 'st4', text: 'Redacción de un resumen breve con palabras propias y revisión final', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Secuencia de técnicas de estudio dominada.'
      },
      {
        id: 'len_m10', order: 10, areaId: 'lengua', eje: 'Lectura y comprensión', ap: 'AP Lengua 3–8',
        pci: 'PCI 7.º · Relaciones intertextuales, mitos y argumentación',
        title: '10. Mitos y Relaciones Intertextuales',
        narrative: 'Compara dos versiones literarias de un mito para detectar qué diálogo intertextual establecen entre sí.',
        requiredTool: 'organizador_textual',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La intertextualidad ocurre cuando un texto dialoga, reescribe o retoma motivos o personajes de otro texto anterior.'],
        data: {
          passage: 'Texto 1 (Mito clásico): “Ícaro elevó su vuelo demasiado cerca del sol y la cera de sus alas cedió.” — Texto 2 (Relato contemporáneo): “En su taller escolar de robótica, Sofía recordó las alas de cera de Ícaro antes de probar el prototipo térmico.”',
          literalPrompt: '¿Cómo se manifiesta la relación intertextual entre ambos textos?',
          evidenceOptions: [
            'No tienen relación porque uno trata de robótica y el otro del mar.',
            'El texto contemporáneo retoma explícitamente el mito de Ícaro para reflexionar sobre los límites técnicos.',
            'Ambos textos son recetas de cocina.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué enseñanza o sentido aporta esa referencia mítica en el segundo relato?',
          inferentialOptions: [
            'Advierte sobre la importancia de calcular riesgos y respetar límites físicos al diseñar.',
            'Prohíbe construir prototipos escolares.',
            'Demuestra que el sol no emite calor.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 7.º grado!'
      }
    ]
  },

  {
    id: 'naturales',
    gradeId: '7mo',
    name: 'Ciencias Naturales',
    worldTitle: 'Biódomo Andino y Laboratorio',
    subtitle: 'Célula, nutrición integrada, relación y salud, materia y ambiente',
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
        description: 'Analiza células, circuitos de nutrición y propiedades de materiales.'
      },
      visor_salud: {
        id: 'visor_salud',
        name: 'Visor de Salud y Ecosistema',
        icon: 'heart',
        recipe: { filtro_aire: 2 },
        description: 'Evalúa sistemas de relación, prevención y gestión ambiental.'
      }
    },
    missions: [
      {
        id: 'cn_m1', order: 1, areaId: 'naturales', eje: 'Seres vivos: célula y nutrición', ap: 'AP CN 1–2',
        pci: 'PCI 7.º · Sistemas digestivo, respiratorio, circulatorio y excretor',
        title: '1. Circuito de Nutrición Integrada',
        narrative: 'Conecta cada proceso vital humano con el sistema que lo ejecuta para restaurar el modelo del Biódomo.',
        requiredTool: 'escaner_bio',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 7, itemId: 'muestra_celular', label: 'Muestra Celular', clue: 'La célula intercambia materia y energía con su entorno.' },
          { x: 8, z: 5, itemId: 'muestra_celular', label: 'Muestra Celular', clue: 'El sistema circulatorio transporta nutrientes y oxígeno a todas las células.' },
          { x: -5, z: -9, itemId: 'filtro_aire', label: 'Filtro de Aire', clue: 'El sistema excretor elimina desechos metabólicos manteniendo el equilibrio interno.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['La absorción de nutrientes ocurre en el Digestivo; el intercambio O₂/CO₂ en el Respiratorio.'],
        data: {
          instruction: 'Conecta cada proceso con su sistema correspondiente:',
          categories: ['S. Digestivo', 'S. Respiratorio', 'S. Circulatorio', 'S. Excretor'],
          items: [
            { id: 'cn1', text: 'Absorbe nutrientes simples en el intestino delgado', answer: 'S. Digestivo' },
            { id: 'cn2', text: 'Realiza intercambio de O₂ y CO₂ en los alvéolos', answer: 'S. Respiratorio' },
            { id: 'cn3', text: 'Distribuye nutrientes y oxígeno hacia cada célula', answer: 'S. Circulatorio' },
            { id: 'cn4', text: 'Filtra desechos de la sangre mediante los riñones', answer: 'S. Excretor' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Circuito de nutrición integrado restablecido.'
      },
      {
        id: 'cn_m2', order: 2, areaId: 'naturales', eje: 'Tierra, ambiente y recursos', ap: 'AP CN 4–5',
        pci: 'PCI 7.º · Efecto invernadero, contaminación y soluciones sustentables',
        title: '2. Rescate del Ecosistema',
        narrative: 'Evalúa alternativas energéticas y de materiales para reducir contaminantes y proteger el aire.',
        requiredTool: 'escaner_bio',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 2, z: 10, itemId: 'filtro_aire', label: 'Filtro de Aire', clue: 'Priorizar energías renovables reduce gases de efecto invernadero.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Reutilizar envases y usar energía solar disminuye emisiones y residuos.'],
        data: {
          passage: 'En el sector norte del Biódomo se acumulan envases plásticos descartables y generadores a carbón que elevan el material particulado en el aire y recalientan el invernadero.',
          literalPrompt: 'Selecciona la medida sustentable de mayor impacto directo:',
          evidenceOptions: [
            'Quemar los plásticos al aire libre.',
            'Reemplazar generadores fósiles por paneles solares y usar envases retornables.',
            'Enterrar los plásticos junto a la acequia.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué el exceso de gases de efecto invernadero altera la región?',
          inferentialOptions: [
            'Porque retiene más calor en la atmósfera, altera lluvias y afecta la disponibilidad de agua y salud.',
            'Porque elimina el oxígeno del agua en un día.',
            'Porque detiene inmediatamente la fotosíntesis.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Ecosistema estabilizado.'
      },
      {
        id: 'cn_m3', order: 3, areaId: 'naturales', eje: 'Seres vivos: célula y nutrición', ap: 'AP CN 1–2',
        pci: 'PCI 7.º · La célula como unidad estructural y funcional',
        title: '3. Laboratorio de la Célula',
        narrative: 'Identifica las estructuras celulares clave y su función en la nutrición e intercambio de materia y energía.',
        requiredTool: 'escaner_bio',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La membrana regula qué entra y sale; las mitocondrias obtienen energía en la respiración celular.'],
        data: {
          instruction: 'Asocia cada función con la estructura celular correspondiente:',
          categories: ['Membrana plasmática', 'Núcleo', 'Mitocondria', 'Citoplasma'],
          items: [
            { id: 'cel1', text: 'Controla selectivamente el ingreso de nutrientes y salida de desechos', answer: 'Membrana plasmática' },
            { id: 'cel2', text: 'Resguarda la información genética y coordina funciones celulares', answer: 'Núcleo' },
            { id: 'cel3', text: 'Libera energía química útil para la célula mediante respiración celular', answer: 'Mitocondria' },
            { id: 'cel4', text: 'Medio interno acuoso donde se ubican los orgánulos y ocurren reacciones', answer: 'Citoplasma' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Modelo celular calibrado.'
      },
      {
        id: 'cn_m4', order: 4, areaId: 'naturales', eje: 'Seres vivos: célula y nutrición', ap: 'AP CN 1–2',
        pci: 'PCI 7.º · Niveles de organización biológica',
        title: '4. Niveles de Organización',
        narrative: 'Ordena los niveles de organización de los seres vivos desde la unidad funcional más simple hasta el organismo completo.',
        requiredTool: 'escaner_bio',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Muchas células similares forman un tejido; los tejidos forman órganos.'],
        data: {
          instruction: 'Ordena de menor a mayor complejidad biológica (1 a 4):',
          steps: [
            { id: 'org1', text: 'Célula · Unidad estructural y funcional básica con vida propia', correctOrder: 1 },
            { id: 'org2', text: 'Tejido · Conjunto de células especializadas que cumplen una función común', correctOrder: 2 },
            { id: 'org3', text: 'Órgano · Estructura formada por distintos tejidos (ej. corazón o pulmón)', correctOrder: 3 },
            { id: 'org4', text: 'Sistema de órganos · Órganos coordinados para una función vital integrada', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Niveles de organización ordenados.'
      },
      {
        id: 'cn_m5', order: 5, areaId: 'naturales', eje: 'Seres vivos: célula y nutrición', ap: 'AP CN 1–2',
        pci: 'PCI 7.º · Nutrientes, alimentos y problemáticas alimentarias',
        title: '5. Nutrientes y Alimentación Saludable',
        narrative: 'Clasifica los principales grupos de nutrientes presentes en los alimentos según su rol en el organismo.',
        requiredTool: 'escaner_bio',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Las proteínas cumplen rol constructor/estructural; los carbohidratos aportan energía rápida.'],
        data: {
          instruction: 'Relaciona cada nutriente con su función principal en la alimentación:',
          categories: ['Carbohidratos', 'Proteínas', 'Lípidos', 'Vitaminas y minerales'],
          items: [
            { id: 'nu1', text: 'Aportan energía inmediata para el movimiento y el cerebro (cereales, frutas)', answer: 'Carbohidratos' },
            { id: 'nu2', text: 'Construyen y reparan tejidos, músculos y enzimas (legumbres, carnes, huevos)', answer: 'Proteínas' },
            { id: 'nu3', text: 'Actúan como reserva energética y forman membranas celulares (aceites, frutos secos)', answer: 'Lípidos' },
            { id: 'nu4', text: 'Regulan procesos metabólicos y fortalecen defensas y huesos', answer: 'Vitaminas y minerales' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Guía nutricional completada.'
      },
      {
        id: 'cn_m6', order: 6, areaId: 'naturales', eje: 'Relación, reproducción y salud', ap: 'AP CN 3',
        pci: 'PCI 7.º · Estructuras de relación: sistema nervioso y sistema endocrino',
        title: '6. Sistemas Nervioso y Endocrino',
        narrative: 'Fabrica el Visor de Salud y distingue cómo coordinan respuestas rápidas y lentas en el cuerpo humano.',
        requiredTool: 'visor_salud',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [
          { x: 9, z: 12, itemId: 'filtro_aire', label: 'Filtro de Aire', clue: 'El sistema nervioso transmite impulsos eléctricos rápidos; el endocrino libera hormonas en la sangre.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Los reflejos ante el calor son del sistema nervioso; el crecimiento y metabolismo prolongado usan hormonas endocrinas.'],
        data: {
          instruction: 'Clasifica cada proceso según el sistema que lo coordina principalmente:',
          categories: ['Sistema Nervioso', 'Sistema Endocrino'],
          items: [
            { id: 're1', text: 'Retirar la mano rápidamente al sentir una superficie caliente mediante impulsos eléctricos', answer: 'Sistema Nervioso' },
            { id: 're2', text: 'Regular la maduración y el crecimiento sostenido mediante hormonas en sangre', answer: 'Sistema Endocrino' },
            { id: 're3', text: 'Procesar estímulos visuales y auditivos en el cerebro al instante', answer: 'Sistema Nervioso' },
            { id: 're4', text: 'Regular el nivel de glucosa en sangre mediante la hormona insulina', answer: 'Sistema Endocrino' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Sistemas de relación diferenciados.'
      },
      {
        id: 'cn_m7', order: 7, areaId: 'naturales', eje: 'Relación, reproducción y salud', ap: 'AP CN 3 · Eje ESI',
        pci: 'PCI 7.º · Cuidado de la salud integral, maduración y prevención',
        title: '7. Cuidado de la Salud y Prevención',
        narrative: 'Toma decisiones fundamentadas en información científica validada sobre crecimiento, cuidado del cuerpo y prevención en salud.',
        requiredTool: 'visor_salud',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Las fuentes científicas y equipos de salud brindan información verificada y respetuosa sobre prevención.'],
        data: {
          passage: 'Durante la pubertad y adolescencia se producen cambios biológicos, emocionales y sociales que requieren cuidado integral del cuerpo, respeto por la intimidad y acceso a información médica confiable para prevenir infecciones de transmisión sexual (ITS) y promover la salud.',
          literalPrompt: '¿Cuál es el criterio de cuidado respaldado por la evidencia científica?',
          evidenceOptions: [
            'Confiar únicamente en rumores anónimos de internet sin consultar profesionales.',
            'Informarse mediante fuentes médicas confiables, respetar los tiempos propios y conocer métodos de prevención.',
            'Evitar hablar de salud con referentes adultos o centros médicos.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es importante abordar la salud sexual y reproductiva con enfoque científico y respetuoso?',
          inferentialOptions: [
            'Porque fortalece el cuidado propio y mutuo, previene riesgos evitables y elimina estigmas.',
            'Porque todos los cambios corporales ocurren exactamente el mismo día.',
            'Porque reemplaza la necesidad de controles médicos.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Criterios científicos de cuidado validados.'
      },
      {
        id: 'cn_m8', order: 8, areaId: 'naturales', eje: 'Relación, reproducción y salud', ap: 'AP CN 3',
        pci: 'PCI 7.º · Donación de órganos y tejidos: mitos y realidades',
        title: '8. Mitos y Realidades: Donación de Órganos',
        narrative: 'Separa información científica y legal verificada de mitos frecuentes sobre la donación de órganos y tejidos.',
        requiredTool: 'visor_salud',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['La donación salva vidas mediante protocolos médicos estrictos y transparentes (INCUCAI).'],
        data: {
          instruction: 'Clasifica cada afirmación como Realidad verificada o Mito:',
          categories: ['Realidad verificada', 'Mito infundado'],
          items: [
            { id: 'do1', text: 'Un solo donante puede mejorar o salvar la vida de varias personas que esperan trasplantes', answer: 'Realidad verificada' },
            { id: 'do2', text: 'Los equipos médicos dejan de atender a un paciente si saben que es donante', answer: 'Mito infundado' },
            { id: 'do3', text: 'La asignación de órganos sigue listas únicas y criterios clínicos transparentes', answer: 'Realidad verificada' },
            { id: 'do4', text: 'El trasplante es un procedimiento sin controles de compatibilidad', answer: 'Mito infundado' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Mitos aclarados con evidencia científica.'
      },
      {
        id: 'cn_m9', order: 9, areaId: 'naturales', eje: 'Materia y energía', ap: 'AP CN 4',
        pci: 'PCI 7.º · Propiedades de materiales, impacto ambiental y soluciones',
        title: '9. Propiedades de Materiales y Residuos',
        narrative: 'Selecciona materiales de bajo impacto y clasifica residuos según su potencial de recuperación y riesgo contaminante.',
        requiredTool: 'escaner_bio',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Los residuos orgánicos se compostan; las pilas tienen metales pesados y requieren recolección diferenciada.'],
        data: {
          instruction: 'Clasifica cada material según su gestión ambiental adecuada:',
          categories: ['Compostable / Orgánico', 'Reciclable limpio', 'Residuo peligroso / Especial'],
          items: [
            { id: 'ma1', text: 'Restos de frutas, verduras y hojas secas', answer: 'Compostable / Orgánico' },
            { id: 'ma2', text: 'Botellas de vidrio y latas de aluminio limpias', answer: 'Reciclable limpio' },
            { id: 'ma3', text: 'Pilas, baterías y aceites industriales usados', answer: 'Residuo peligroso / Especial' },
            { id: 'ma4', text: 'Cartón seco y papel sin restos de grasa', answer: 'Reciclable limpio' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Clasificación de materiales completada.'
      },
      {
        id: 'cn_m10', order: 10, areaId: 'naturales', eje: 'Tierra, ambiente y recursos', ap: 'AP CN 5',
        pci: 'PCI 7.º · Renovación de recursos, agua y energía sustentable',
        title: '10. Plan Hídrico y Energético Regional',
        narrative: 'Ordena las acciones para diagnosticar y resolver un problema de contaminación y escasez hídrica en una cuenca regional.',
        requiredTool: 'visor_salud',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Todo proyecto ambiental comienza midiendo la calidad del recurso e identificando fuentes de contaminación antes de implementar soluciones.'],
        data: {
          instruction: 'Ordena las etapas del plan ambiental sustentable (1 a 4):',
          steps: [
            { id: 'am1', text: 'Muestreo del agua y suelo para detectar fuentes contaminantes', correctOrder: 1 },
            { id: 'am2', text: 'Freno de vertidos y reemplazo de procesos contaminantes por tecnología limpia', correctOrder: 2 },
            { id: 'am3', text: 'Riego eficiente, reutilización de agua tratada y reforestación ribereña', correctOrder: 3 },
            { id: 'am4', text: 'Monitoreo comunitario periódico de indicadores de salud y ecosistema', correctOrder: 4 }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Naturales de 7.º grado!'
      }
    ]
  },

  {
    id: 'sociales',
    gradeId: '7mo',
    name: 'Ciencias Sociales',
    worldTitle: 'Cordillera y Tiempo',
    subtitle: 'Espacio geográfico regional, sociedades en el tiempo y ciudadanía',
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
      },
      archivo_civico: {
        id: 'archivo_civico',
        name: 'Archivo de Sociedades',
        icon: 'scroll',
        recipe: { vestigio_litico: 2 },
        description: 'Compara estados antiguos, bloques regionales y conflictos comunitarios.'
      }
    },
    missions: [
      {
        id: 'cs_m1', order: 1, areaId: 'sociales', eje: 'Sociedades en el tiempo', ap: 'AP CS 2, 5–6',
        pci: 'PCI 7.º · Prehistoria, Neolítico, Edad de los Metales y Estados antiguos',
        title: '1. Excavación de las Edades',
        narrative: 'Recoge vestigios, fabrica la Brújula Histórica y ordena cronológicamente las etapas de complejización social.',
        requiredTool: 'brujula_historica',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 7, itemId: 'vestigio_litico', label: 'Vestigio Lítico', clue: 'Paleolítico: cazadores-recolectores nómades con piedra tallada.' },
          { x: 5, z: 9, itemId: 'vestigio_litico', label: 'Vestigio Lítico', clue: 'Neolítico: agricultura, domesticación y aldeas sedentarias.' },
          { x: -9, z: -6, itemId: 'mapa_cordillera', label: 'Mapa Cordillerano', clue: 'Mendoza articula pasos bioceánicos con Chile y el Mercosur.' }
        ],
        challengeType: 'sequence_order',
        hints: ['Inicia con el Paleolítico nómade y sigue con el Neolítico agrícola.'],
        data: {
          instruction: 'Ordena cronológicamente desde la etapa más antigua (1) a la más compleja (4):',
          steps: [
            { id: 's1', text: 'Paleolítico · Bandas cazadoras-recolectoras nómades y piedra tallada', correctOrder: 1 },
            { id: 's2', text: 'Neolítico · Agricultura, ganadería, cerámica y aldeas sedentarias', correctOrder: 2 },
            { id: 's3', text: 'Edad de los Metales · Metalurgia de cobre, bronce y hierro; especialización', correctOrder: 3 },
            { id: 's4', text: 'Estados Antiguos · Ciudades, autoridad centralizada, escritura y leyes', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Línea temporal arqueológica reconstruida.'
      },
      {
        id: 'cs_m2', order: 2, areaId: 'sociales', eje: 'Sociedades en el espacio geográfico', ap: 'AP CS 1, 3–4',
        pci: 'PCI 7.º · Integración física Mendoza–Chile, Mercosur y crisis ambientales',
        title: '2. Ruta de Integración Andina',
        narrative: 'Analiza la conectividad regional entre Mendoza, los países limítrofes y el Mercosur cuidando el ambiente cordillerano.',
        requiredTool: 'brujula_historica',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 10, z: 2, itemId: 'mapa_cordillera', label: 'Mapa Cordillerano', clue: 'El Corredor Bioceánico conecta el Atlántico con el Pacífico atravesando Mendoza.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['El Mercosur promueve acuerdos aduaneros y cooperación regional sostenible.'],
        data: {
          passage: 'Dos equipos diseñan un corredor comercial entre Mendoza y el Pacífico en el marco del Mercosur y la integración con Chile.',
          literalPrompt: '¿Qué combinación refleja correctamente la integración física y política regional?',
          evidenceOptions: [
            'Cerrar los pasos fronterizos todo el año.',
            'Coordinar pasos cordilleranos seguros, acuerdos del Mercosur y tecnologías de bajo impacto.',
            'Construir autopistas sobre glaciares protegidos sin evaluación.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es clave evaluar problemáticas ambientales al planificar rutas de integración?',
          inferentialOptions: [
            'Porque los ecosistemas de montaña y las cuencas hídricas son compartidos y vulnerables.',
            'Porque los mapas no incluyen relieve.',
            'Porque está prohibido cruzar la cordillera.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Corredor sostenible planificado.'
      },
      {
        id: 'cs_m3', order: 3, areaId: 'sociales', eje: 'Sociedades en el espacio geográfico', ap: 'AP CS 1',
        pci: 'PCI 7.º · Problemáticas ambientales globales en Argentina y Mendoza: cambio climático',
        title: '3. Cambio Climático y Oasis de Mendoza',
        narrative: 'Analiza cómo el retroceso de glaciares y nevadas afecta los ríos andinos y qué estrategias sustentables responden a ello.',
        requiredTool: 'brujula_historica',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['En Mendoza, los ríos nacen del deshielo cordillerano; impermeabilizar canales y tecnificar el riego reduce pérdidas.'],
        data: {
          passage: 'En la última década disminuyó la acumulación de nieve en alta montaña, reduciendo el caudal estival de los ríos mendocinos que abastecen oasis agrícolas y ciudades.',
          literalPrompt: '¿Qué estrategia de adaptación responde de manera directa a esta crisis hídrica?',
          evidenceOptions: [
            'Aumentar el riego por inundación sin medir el consumo.',
            'Modernizar redes de riego por goteo, cuidar la cuenca y proteger glaciares de montaña.',
            'Desviar toda el agua hacia piletas recreativas.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué relación existe entre cambio climático global y territorio local?',
          inferentialOptions: [
            'El aumento global de temperatura altera patrones de nieve y lluvias, impactando en economías y vidas locales.',
            'El cambio climático solo ocurre en los océanos y no llega a los Andes.',
            'Las montañas producen más nieve cuanto más sube la temperatura.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Estrategia hídrica para el oasis definida.'
      },
      {
        id: 'cs_m4', order: 4, areaId: 'sociales', eje: 'Sociedades en el espacio geográfico', ap: 'AP CS 3–4',
        pci: 'PCI 7.º · Bloques regionales: Mercosur, UE, NAFTA/T-MEC',
        title: '4. Bloques Regionales del Mundo',
        narrative: 'Fabrica el Archivo de Sociedades y distingue los principales bloques de integración regional y sus características.',
        requiredTool: 'archivo_civico',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [
          { x: 12, z: -5, itemId: 'vestigio_litico', label: 'Vestigio Lítico', clue: 'El Mercosur integra países de Sudamérica (Argentina, Brasil, Paraguay, Uruguay, Bolivia) con Chile como asociado.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['La Unión Europea cuenta con moneda común (euro) en gran parte de sus miembros; el Mercosur es sudamericano.'],
        data: {
          instruction: 'Asigna cada rasgo al bloque regional correspondiente:',
          categories: ['Mercosur', 'Unión Europea (UE)', 'T-MEC (antes NAFTA)'],
          items: [
            { id: 'bl1', text: 'Bloque sudamericano integrado por Argentina, Brasil, Paraguay, Uruguay y Bolivia', answer: 'Mercosur' },
            { id: 'bl2', text: 'Integración política y económica en Europa que incluye libre circulación y moneda común en varios países', answer: 'Unión Europea (UE)' },
            { id: 'bl3', text: 'Acuerdo comercial de América del Norte entre Canadá, Estados Unidos y México', answer: 'T-MEC (antes NAFTA)' },
            { id: 'bl4', text: 'Acuerdos de libre tránsito y cooperación educativa y comercial en el Cono Sur', answer: 'Mercosur' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Mapa de bloques regionales completado.'
      },
      {
        id: 'cs_m5', order: 5, areaId: 'sociales', eje: 'Sociedades en el espacio geográfico', ap: 'AP CS 3–4',
        pci: 'PCI 7.º · Mapas y convenciones cartográficas',
        title: '5. Lectura de Mapas y Convenciones',
        narrative: 'Identifica la función de cada convención cartográfica para interpretar rutas e integraciones físicas sin errores.',
        requiredTool: 'brujula_historica',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [
          { x: -11, z: -11, itemId: 'vestigio_litico', label: 'Vestigio Lítico', clue: 'La leyenda del mapa indica el significado de cada color, símbolo y límite.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['La escala muestra la proporción entre el mapa y la realidad; las referencias explican los símbolos.'],
        data: {
          instruction: 'Relaciona cada elemento del mapa con su función:',
          categories: ['Escala', 'Rosa de los vientos', 'Referencias / Leyenda', 'Coordenadas'],
          items: [
            { id: 'mp1', text: 'Indica cuántos kilómetros reales representa cada centímetro dibujado', answer: 'Escala' },
            { id: 'mp2', text: 'Señala los puntos cardinales (Norte, Sur, Este, Oeste)', answer: 'Rosa de los vientos' },
            { id: 'mp3', text: 'Explica el significado de colores, líneas de rutas, pasos y límites', answer: 'Referencias / Leyenda' },
            { id: 'mp4', text: 'Permite ubicar un punto exacto mediante latitud y longitud', answer: 'Coordenadas' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Convenciones cartográficas dominadas.'
      },
      {
        id: 'cs_m6', order: 6, areaId: 'sociales', eje: 'Sociedades en el tiempo', ap: 'AP CS 2',
        pci: 'PCI 7.º · Comparación entre sociedades cazadoras-recolectoras y agricultoras',
        title: '6. Cazadores-Recolectores vs Agricultores',
        narrative: 'Compara cómo transformaron la naturaleza y organizaron su trabajo las primeras sociedades humanas.',
        requiredTool: 'brujula_historica',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Los grupos cazadores-recolectores se desplazaban buscando alimento (nomadismo); la agricultura permitió establecerse en aldeas.'],
        data: {
          instruction: 'Clasifica cada característica según la sociedad correspondiente:',
          categories: ['Cazadores-Recolectores (Paleolítico)', 'Agricultores-Aldeanos (Neolítico)'],
          items: [
            { id: 'so1', text: 'Modo de vida nómade siguiendo manadas y estaciones de frutos', answer: 'Cazadores-Recolectores (Paleolítico)' },
            { id: 'so2', text: 'Sedentarismo en aldeas estables junto a cultivos y corrales', answer: 'Agricultores-Aldeanos (Neolítico)' },
            { id: 'so3', text: 'Elaboración de cerámica para almacenar granos excedentes', answer: 'Agricultores-Aldeanos (Neolítico)' },
            { id: 'so4', text: 'Economía de subsistencia basada en caza, pesca y recolección', answer: 'Cazadores-Recolectores (Paleolítico)' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Comparación histórica validada.'
      },
      {
        id: 'cs_m7', order: 7, areaId: 'sociales', eje: 'Sociedades en el tiempo', ap: 'AP CS 5–6',
        pci: 'PCI 7.º · Teorías de la evolución (Lamarck y Darwin)',
        title: '7. Teorías de la Evolución',
        narrative: 'Diferencia las explicaciones históricas sobre el cambio de las especies propuestas por Lamarck y Darwin.',
        requiredTool: 'brujula_historica',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Lamarck proponía herencia de caracteres adquiridos por uso; Darwin explicó la selección natural sobre variaciones existentes.'],
        data: {
          passage: 'Al explicar por qué las jirafas tienen cuello largo, Lamarck sostuvo que estiraron el cuello durante su vida y transmitieron ese cambio. Darwin propuso que en una población había variaciones previas y quienes tenían cuellos más largos sobrevivían y se reproducían más en tiempos de escasez.',
          literalPrompt: '¿Qué concepto es central en la teoría de Charles Darwin?',
          evidenceOptions: [
            'Herencia directa de músculos ejercitados en una generación.',
            'Selección natural sobre la variabilidad existente en la población.',
            'Inmutabilidad eterna de todas las especies.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es valioso estudiar estas teorías en Ciencias Sociales e Historia de la Ciencia?',
          inferentialOptions: [
            'Porque muestra cómo el conocimiento científico se construye debatiendo evidencias a lo largo del tiempo.',
            'Porque ambas teorías dicen exactamente lo mismo sin diferencias.',
            'Porque la ciencia nunca revisa sus explicaciones.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Debate evolutivo analizado.'
      },
      {
        id: 'cs_m8', order: 8, areaId: 'sociales', eje: 'Sociedades en el tiempo', ap: 'AP CS 5–6',
        pci: 'PCI 7.º · Estados antiguos en Oriente Próximo, Mediterráneo y América',
        title: '8. Estados Antiguos y Ciudades',
        narrative: 'Ubica los rasgos distintivos de civilizaciones antiguas del Cercano Oriente, el Mediterráneo y América.',
        requiredTool: 'archivo_civico',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Egipto y Mesopotamia crecieron junto a grandes ríos; Grecia y Roma en el Mediterráneo; Incas y Aztecas en América.'],
        data: {
          instruction: 'Relaciona cada civilización o característica con su región antigua:',
          categories: ['Oriente Próximo (Mesopotamia/Egipto)', 'Mediterráneo (Grecia/Roma)', 'América (Incas/Mayas/Aztecas)'],
          items: [
            { id: 'an1', text: 'Estados hidráulicos junto al Nilo, Tigris y Éufrates; escritura jeroglífica y cuneiforme', answer: 'Oriente Próximo (Mesopotamia/Egipto)' },
            { id: 'an2', text: 'Polis democrática en Atenas y derecho e imperio en Roma', answer: 'Mediterráneo (Grecia/Roma)' },
            { id: 'an3', text: 'Terrazas de cultivo andinas, red de caminos del Qhapaq Ñan y quipus', answer: 'América (Incas/Mayas/Aztecas)' },
            { id: 'an4', text: 'Códigos legales tempranos como el de Hammurabi y templos zigurats', answer: 'Oriente Próximo (Mesopotamia/Egipto)' }
          ]
        },
        rewardXp: 170,
        unlockMessage: 'Estados antiguos comparados.'
      },
      {
        id: 'cs_m9', order: 9, areaId: 'sociales', eje: 'Organización social y ciudadanía', ap: 'AP CS 7–8',
        pci: 'PCI 7.º · División del trabajo, tecnología y complejización social',
        title: '9. División del Trabajo y Tecnología',
        narrative: 'Reconstruye cómo las innovaciones tecnológicas transformaron la producción, el intercambio y la organización social.',
        requiredTool: 'archivo_civico',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Cuando sobran alimentos (excedente), no todos deben cultivar: surgen artesanos, comerciantes y registros.'],
        data: {
          instruction: 'Ordena la cadena histórica de transformación social (1 a 4):',
          steps: [
            { id: 'dt1', text: 'Mejoras en herramientas y riego aumentan la producción agrícola', correctOrder: 1 },
            { id: 'dt2', text: 'Aparece excedente de alimentos que permite mantener a personas en otros oficios', correctOrder: 2 },
            { id: 'dt3', text: 'Se especializan artesanos, constructores y comerciantes con división del trabajo', correctOrder: 3 },
            { id: 'dt4', text: 'Surgen normas, tributos, registros escritos e instituciones de gobierno urbano', correctOrder: 4 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Proceso de división del trabajo comprendido.'
      },
      {
        id: 'cs_m10', order: 10, areaId: 'sociales', eje: 'Organización social y ciudadanía', ap: 'AP CS 7–8',
        pci: 'PCI 7.º · Conflictos sociales, actores, intereses, normas e instituciones',
        title: '10. Conflicto Comunitario por el Agua',
        narrative: 'Analiza un conflicto comunitario ficticio identificando actores, intereses, normas e instituciones sin caer en miradas simplistas.',
        requiredTool: 'archivo_civico',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Los conflictos sociales involucran distintos intereses legítimos que requieren mediación institucional y reglas claras.'],
        data: {
          passage: 'En el pueblo de Río Claro, productores agrícolas necesitan turnos de riego más largos en verano, mientras vecinos del barrio norte reclaman presión estable de agua potable y clubes locales piden mantener limpio el balneario.',
          literalPrompt: '¿Qué análisis reconoce adecuadamente la complejidad del conflicto?',
          evidenceOptions: [
            'Culpar a un solo sector y cortar el agua a los demás.',
            'Identificar a todos los actores e intereses y convocar al organismo de riego y municipio para acordar turnos transparentes.',
            'Ignorar el reclamo hasta que termine el verano.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué papel cumplen las instituciones públicas en estos conflictos?',
          inferentialOptions: [
            'Garantizar el cumplimiento de normas comunes, mediar entre intereses y priorizar derechos esenciales.',
            'Impedir que los vecinos expresen sus necesidades.',
            'Repartir el agua según preferencias personales.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ciencias Sociales de 7.º grado!'
      }
    ]
  },

  {
    id: 'etica',
    gradeId: '7mo',
    name: 'Formación Ética y Ciudadana',
    worldTitle: 'Ágora de la Convivencia',
    subtitle: 'Dilemas éticos, identidades, derechos, democracia y ciudadanía digital',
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
        description: 'Analiza dilemas éticos, diversidad, derechos y cuidado de datos TIC.'
      },
      sello_asamblea: {
        id: 'sello_asamblea',
        name: 'Sello de Asamblea',
        icon: 'scale',
        recipe: { sello_dialogo: 2 },
        description: 'Evalúa normas, división de poderes y mecanismos de participación.'
      }
    },
    missions: [
      {
        id: 'fec_m1', order: 1, areaId: 'etica', eje: 'Reflexión ética y Construcción de identidades', ap: 'AP FEC 1–3 · ESI',
        pci: 'PCI 7.º · Conflictos, respeto a la diversidad, equidad y no discriminación',
        title: '1. Voces en el Consejo Escolar',
        narrative: 'Explora testimonios ficticios sobre un desacuerdo escolar y fundamenta una salida basada en equidad y diálogo.',
        requiredTool: 'lente_ciudadano',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'carta_derechos', label: 'Carta de Derechos', clue: 'Las normas deben garantizar igualdad de trato sin estereotipos.' },
          { x: 5, z: 8, itemId: 'carta_derechos', label: 'Carta de Derechos', clue: 'Escuchar todas las perspectivas permite revisar acuerdos comunitarios.' },
          { x: -7, z: -7, itemId: 'sello_dialogo', label: 'Sello de Diálogo', clue: 'Argumentar es dar razones basadas en dignidad, equidad y bienestar común.' }
        ],
        challengeType: 'evidence_argument',
        hints: ['Los acuerdos democráticos garantizan la participación equitativa sin discriminación por origen.'],
        data: {
          passage: 'En el consejo estudiantil ficticio del Valle Verde, un grupo propuso impedir que estudiantes recién llegados integren la radio escolar diciendo que “no conocen nuestras costumbres”. Otros piden revisar la norma.',
          literalPrompt: '¿Qué principio fundamenta revisar esa restricción?',
          evidenceOptions: [
            'Mantener la exclusión por costumbre.',
            'Garantizar la equidad, la no discriminación y el respeto a la diversidad.',
            'Cerrar la radio escolar.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es el mecanismo democrático adecuado para resolver el desacuerdo?',
          inferentialOptions: [
            'Diálogo argumentativo en asamblea acordando criterios transparentes y abiertos.',
            'Sancionar sin escuchar razones.',
            'Exponer datos privados en redes.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Acuerdo comunitario justo aprobado.'
      },
      {
        id: 'fec_m2', order: 2, areaId: 'etica', eje: 'Ciudadanía, derechos y protección TIC', ap: 'AP FEC 4 · Ciudadanía digital',
        pci: 'PCI 7.º · Protección de datos personales y uso responsable de TIC',
        title: '2. Escudo de Derechos y Privacidad',
        narrative: 'Clasifica prácticas digitales y cívicas según protejan los datos personales y derechos o representen riesgos.',
        requiredTool: 'lente_ciudadano',
        beaconPos: { x: -8, z: 4 },
        chestPositions: [
          { x: 9, z: 4, itemId: 'sello_dialogo', label: 'Sello de Diálogo', clue: 'Nunca compartas contraseñas, dirección ni datos familiares en sitios abiertos.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Cuidar contraseñas y usar alias protege la intimidad; difundir capturas sin permiso vulnera derechos.'],
        data: {
          instruction: 'Clasifica cada acción ciudadana y digital:',
          categories: ['Práctica segura y respetuosa', 'Riesgo para datos o derechos'],
          items: [
            { id: 'et1', text: 'Usar código escolar o alias sin exponer dirección ni teléfono', answer: 'Práctica segura y respetuosa' },
            { id: 'et2', text: 'Compartir capturas privadas de compañeros sin consentimiento', answer: 'Riesgo para datos o derechos' },
            { id: 'et3', text: 'Pedir ayuda a un adulto referente ante una vulneración de derechos', answer: 'Práctica segura y respetuosa' },
            { id: 'et4', text: 'Publicar el PIN y ubicación en tiempo real en un foro abierto', answer: 'Riesgo para datos o derechos' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Escudo de Ciudadanía Digital activado.'
      },
      {
        id: 'fec_m3', order: 3, areaId: 'etica', eje: 'Reflexión ética', ap: 'AP FEC 1',
        pci: 'PCI 7.º · Acciones libres y no libres, responsabilidad, justicia y solidaridad',
        title: '3. Libertad y Responsabilidad',
        narrative: 'Analiza situaciones cotidianas para distinguir decisiones libres asumiendo responsabilidad de acciones condicionadas o sin cuidado.',
        requiredTool: 'lente_ciudadano',
        beaconPos: { x: 0, z: -13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Actuar libre y responsablemente implica elegir con conciencia de las consecuencias sobre los demás.'],
        data: {
          instruction: 'Clasifica cada situación ética según el ejercicio de la libertad y responsabilidad:',
          categories: ['Decisión libre y responsable', 'Acción condicionada o sin responsabilidad'],
          items: [
            { id: 'li1', text: 'Reconocer un error propio en un trabajo grupal y colaborar para corregirlo', answer: 'Decisión libre y responsable' },
            { id: 'li2', text: 'Copiar un informe completo sin citar ni revisar solo por presión de un grupo', answer: 'Acción condicionada o sin responsabilidad' },
            { id: 'li3', text: 'Elegir incluir a un compañero que quedó fuera del equipo para garantizar equidad', answer: 'Decisión libre y responsable' },
            { id: 'li4', text: 'Dañar material compartido del aula y culpar a otro para evitar el diálogo', answer: 'Acción condicionada o sin responsabilidad' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Criterios éticos de responsabilidad analizados.'
      },
      {
        id: 'fec_m4', order: 4, areaId: 'etica', eje: 'Reflexión ética', ap: 'AP FEC 1',
        pci: 'PCI 7.º · Análisis crítico de discursos TIC y convivencia pacífica',
        title: '4. Lectura Crítica de Mensajes TIC',
        narrative: 'Evalúa un mensaje viral en una red ficticia detectando manipulación, ausencia de fuentes y discursos discriminatorios.',
        requiredTool: 'lente_ciudadano',
        beaconPos: { x: 12, z: 2 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Antes de reenviar un mensaje alarmista, verificamos la fuente oficial y detectamos si promueve prejuicios.'],
        data: {
          passage: 'En un chat vecinal circula un mensaje anónimo: “¡URGENTE! Reenvía ya: cerraron la biblioteca para siempre porque los jóvenes rompen todo.” La página oficial del municipio muestra que la biblioteca abrió normalmente con taller de lectura.',
          literalPrompt: '¿Qué fallas críticas presenta ese mensaje viral?',
          evidenceOptions: [
            'Ninguna, porque todo lo que pide "reenviar ya" es verdadero.',
            'Carece de fuente verificable, generaliza un prejuicio sobre los jóvenes y contradice datos oficiales.',
            'Es demasiado corto para ser leído.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es la conducta de ciudadanía digital responsable?',
          inferentialOptions: [
            'Verificar en fuentes confiables antes de compartir y no amplificar prejuicios.',
            'Reenviarlo a todos los grupos por las dudas.',
            'Responder con insultos al chat.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Filtro crítico de discursos TIC completado.'
      },
      {
        id: 'fec_m5', order: 5, areaId: 'etica', eje: 'Construcción histórica de las identidades', ap: 'AP FEC 2–3',
        pci: 'PCI 7.º · Preexistencia de pueblos originarios, cosmovisiones y respeto cultural',
        title: '5. Pueblos Originarios y Cosmovisiones',
        narrative: 'Reconoce la preexistencia cultural de los pueblos originarios, sus lenguas y el respeto constitucional a sus identidades.',
        requiredTool: 'lente_ciudadano',
        beaconPos: { x: -6, z: -12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['La Constitución Nacional reconoce la preexistencia étnica y cultural de los pueblos indígenas argentinos.'],
        data: {
          passage: 'En Mendoza y el país, comunidades huarpes y de otros pueblos originarios conservan saberes sobre el cuidado del agua, lenguas, artesanías y festividades comunitarias reconocidas por la Constitución Nacional.',
          literalPrompt: '¿Qué implica respetar la diversidad cultural y las cosmovisiones originarias?',
          evidenceOptions: [
            'Considerar sus saberes como algo del pasado sin vigencia actual.',
            'Reconocer su preexistencia, sus derechos actuales y dialogar en igualdad de dignidad.',
            'Exigir que abandonen sus tradiciones para integrarse.'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la convivencia intercultural enriquece a toda la sociedad?',
          inferentialOptions: [
            'Porque aporta miradas diversas sobre el ambiente, la comunidad y la memoria común.',
            'Porque uniforma a todas las personas de una sola manera.',
            'Porque elimina las leyes vigentes.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 160,
        unlockMessage: 'Reconocimiento intercultural validado.'
      },
      {
        id: 'fec_m6', order: 6, areaId: 'etica', eje: 'Construcción histórica de las identidades', ap: 'AP FEC 2–3 · Eje ESI',
        pci: 'PCI 7.º · Análisis histórico de roles de género, estereotipos y equidad',
        title: '6. Desarmando Estereotipos',
        narrative: 'Fabrica el Sello de Asamblea y distingue afirmaciones basadas en equidad de estereotipos que limitan proyectos de vida.',
        requiredTool: 'sello_asamblea',
        beaconPos: { x: 6, z: 10 },
        chestPositions: [
          { x: 10, z: 9, itemId: 'sello_dialogo', label: 'Sello de Diálogo', clue: 'Los estereotipos asignan capacidades rígidas según género o apariencia; la equidad abre igualdad de oportunidades.' }
        ],
        challengeType: 'classifier_buckets',
        hints: ['Las capacidades científicas, deportivas, de cuidado o artísticas pertenecen a todas las personas por igual.'],
        data: {
          instruction: 'Clasifica cada enunciado según reproduzca un estereotipo o promueva equidad:',
          categories: ['Promueve equidad y respeto', 'Reproduce un estereotipo'],
          items: [
            { id: 'es1', text: 'Todas las personas pueden elegir carreras científicas, artísticas o técnicas según su interés', answer: 'Promueve equidad y respeto' },
            { id: 'es2', text: 'Las tareas de cuidado y limpieza corresponden solo a las mujeres', answer: 'Reproduce un estereotipo' },
            { id: 'es3', text: 'Expresar emociones con respeto es saludable para varones, mujeres y diversidades', answer: 'Promueve equidad y respeto' },
            { id: 'es4', text: 'Ciertos deportes escolares no son aptos para un género específico', answer: 'Reproduce un estereotipo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Estereotipos identificados y desarmados.'
      },
      {
        id: 'fec_m7', order: 7, areaId: 'etica', eje: 'Construcción histórica de las identidades', ap: 'AP FEC 2–3',
        pci: 'PCI 7.º · Símbolos, conmemoraciones y defensa de la dignidad',
        title: '7. Símbolos y Memoria Democrática',
        narrative: 'Reflexiona sobre el sentido inclusivo de las conmemoraciones escolares y los símbolos patrios como construcción colectiva.',
        requiredTool: 'sello_asamblea',
        beaconPos: { x: -13, z: -6 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: ['Las conmemoraciones recuerdan luchas por derechos y libertad para construir un presente más justo y plural.'],
        data: {
          passage: 'En el acto escolar del 24 de Marzo y del 25 de Mayo, los estudiantes diseñan un mural que une los símbolos patrios con la defensa de la democracia, la memoria y los derechos humanos.',
          literalPrompt: '¿Qué sentido tiene vincular los símbolos patrios con los derechos humanos?',
          evidenceOptions: [
            'Recordar que la identidad común se fortalece cuidando la dignidad de todas las personas en democracia.',
            'Repetir fechas sin comprender qué ocurrió.',
            'Usar los símbolos para excluir a quienes piensan diferente.'
          ],
          literalAnswerIndex: 0,
          inferentialPrompt: '¿Cómo debe vivirse una conmemoración en la escuela?',
          inferentialOptions: [
            'Como un espacio de reflexión activa, memoria histórica y compromiso ciudadano.',
            'Como una competencia para ver quién habla más fuerte.',
            'Como un trámite sin relación con el presente.'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Sentido democrático de símbolos validado.'
      },
      {
        id: 'fec_m8', order: 8, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 4',
        pci: 'PCI 7.º · República, Constitución y división de poderes',
        title: '8. División de Poderes en la República',
        narrative: 'Asocia cada función del Estado democrático con el poder constitucional encargado de ejercerla y controlarse mutuamente.',
        requiredTool: 'sello_asamblea',
        beaconPos: { x: -3, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['El Legislativo debate y sanciona leyes; el Ejecutivo administra y ejecuta; el Judicial juzga e interpreta las leyes.'],
        data: {
          instruction: 'Ubica cada acción institucional en el Poder de la República correspondiente:',
          categories: ['Poder Legislativo', 'Poder Ejecutivo', 'Poder Judicial'],
          items: [
            { id: 'po1', text: 'Debatir y sancionar leyes nacionales en el Congreso', answer: 'Poder Legislativo' },
            { id: 'po2', text: 'Administrar el país, implementar políticas públicas y reglamentar leyes', answer: 'Poder Ejecutivo' },
            { id: 'po3', text: 'Resolver conflictos legales, juzgar delitos y garantizar la supremacía constitucional', answer: 'Poder Judicial' },
            { id: 'po4', text: 'Aprobar el presupuesto anual propuesto para educación, salud y obras', answer: 'Poder Legislativo' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'División republicana de poderes verificada.'
      },
      {
        id: 'fec_m9', order: 9, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 4',
        pci: 'PCI 7.º · Normas morales, sociales y jurídicas y exigibilidad',
        title: '9. Normas Morales, Sociales y Jurídicas',
        narrative: 'Distingue los tipos de normas que organizan la convivencia y cuándo intervienen sanciones legales del Estado.',
        requiredTool: 'sello_asamblea',
        beaconPos: { x: 13, z: -10 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: ['Las normas jurídicas son obligatorias y dictadas por el Estado; las sociales regulan cortesía/usos; las morales nacen de la conciencia ética.'],
        data: {
          instruction: 'Clasifica cada ejemplo según el tipo de norma:',
          categories: ['Norma Jurídica', 'Norma Social / de Trato', 'Norma Moral / Ética'],
          items: [
            { id: 'nm1', text: 'Respetar los semáforos y límites de velocidad establecidos por la ley de tránsito', answer: 'Norma Jurídica' },
            { id: 'nm2', text: 'Saludar al llegar a una reunión o ceder el paso en la puerta por cortesía', answer: 'Norma Social / de Trato' },
            { id: 'nm3', text: 'Decir la verdad a un amigo por convicción personal de honestidad', answer: 'Norma Moral / Ética' },
            { id: 'nm4', text: 'Garantizar el derecho a la educación obligatoria establecido en la Constitución', answer: 'Norma Jurídica' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Tipos de normas diferenciados.'
      },
      {
        id: 'fec_m10', order: 10, areaId: 'etica', eje: 'Ciudadanía, derechos y participación', ap: 'AP FEC 4 · Eje ESI',
        pci: 'PCI 7.º · Sujetos de derechos, reclamo democrático y búsqueda de ayuda',
        title: '10. Participación y Defensa de Derechos',
        narrative: 'Ordena los pasos de una acción ciudadana respetuosa y segura para presentar un reclamo o pedir ayuda institucional ante un derecho vulnerado.',
        requiredTool: 'sello_asamblea',
        beaconPos: { x: 12, z: 11 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: ['Ante un derecho vulnerado, primero identificamos la situación y buscamos un referente adulto o canal institucional seguro antes de formalizar el pedido.'],
        data: {
          instruction: 'Ordena los pasos de participación ciudadana y resguardo de derechos (1 a 4):',
          steps: [
            { id: 'pa1', text: 'Identificar qué derecho está afectado y reunir evidencias respetando la privacidad', correctOrder: 1 },
            { id: 'pa2', text: 'Dialogar con personas referentes de confianza o docentes para recibir orientación segura', correctOrder: 2 },
            { id: 'pa3', text: 'Presentar una propuesta o reclamo fundamentado por los canales institucionales (consejo, dirección, defensoría)', correctOrder: 3 },
            { id: 'pa4', text: 'Realizar seguimiento de la respuesta y evaluar los acuerdos alcanzados en comunidad', correctOrder: 4 }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Formación Ética y Ciudadana de 7.º grado!'
      }
    ]
  }
];

export const WORLDS_7MO = WORLDS;

export const WORLDS_BY_GRADE = {
  '1ro': WORLDS_1RO,
  '2do': WORLDS_2DO,
  '3ro': WORLDS_3RO,
  '4to': WORLDS_4TO,
  '5to': WORLDS_5TO,
  '6to': WORLDS_6TO,
  '7mo': WORLDS_7MO
};

let MISSION_OVERRIDES = {};
let CUSTOM_MISSIONS = {};
let DELETED_MISSIONS = new Set();

export function setMissionOverrides(overridesMap = {}) {
  MISSION_OVERRIDES = overridesMap && typeof overridesMap === 'object' ? { ...overridesMap } : {};
}

export function getMissionOverrides() {
  return MISSION_OVERRIDES;
}

export function isMissionOverridden(missionId) {
  return Boolean(MISSION_OVERRIDES[missionId]);
}

export function setCustomMissions(customMap = {}) {
  CUSTOM_MISSIONS = customMap && typeof customMap === 'object' ? { ...customMap } : {};
}

export function getCustomMissions() {
  return CUSTOM_MISSIONS;
}

export function isCustomMission(missionId) {
  return Boolean(CUSTOM_MISSIONS[missionId]);
}

export function setDeletedMissions(deletedIds = []) {
  DELETED_MISSIONS = new Set(Array.isArray(deletedIds) ? deletedIds.filter(Boolean) : []);
}

export function getDeletedMissions() {
  return Array.from(DELETED_MISSIONS);
}

export function isBaseMissionId(missionId, gradeId = null) {
  const grades = gradeId ? [gradeId] : Object.keys(WORLDS_BY_GRADE);
  for (const gId of grades) {
    const worlds = WORLDS_BY_GRADE[gId] || [];
    for (const w of worlds) {
      if (w.missions.some((m) => m.id === missionId)) return true;
    }
  }
  return false;
}

function pickBeaconPos(existingMissions = [], areaId = 'matematica') {
  const taken = [
    { x: 0, z: 1 },
    { x: 0, z: 4 }
  ];
  existingMissions.forEach((m) => {
    if (m.beaconPos) taken.push(m.beaconPos);
    if (Array.isArray(m.chestPositions)) {
      m.chestPositions.forEach((ch) => taken.push(ch));
    }
  });

  const isFree = (x, z, minSep) => {
    if (areaId === 'matematica' && x >= -13 && x <= -7 && z >= -3 && z <= 7) return false;
    return taken.every((pt) => Math.hypot(pt.x - x, pt.z - z) >= minSep);
  };

  for (const minSep of [3.2, 2.2, 1.4]) {
    for (let radius = 5; radius <= 14; radius += 2) {
      for (let x = -radius; x <= radius; x += 2) {
        for (let z = -radius; z <= radius; z += 2) {
          if (Math.abs(x) !== radius && Math.abs(z) !== radius) continue;
          if (isFree(x, z, minSep)) {
            return { x, z };
          }
        }
      }
    }
  }
  return { x: 9, z: 9 };
}

function mergeMissionWithOverride(m) {
  const ov = MISSION_OVERRIDES[m.id];
  if (!ov) return m;
  return {
    ...m,
    order: ov.order !== undefined && Number(ov.order) > 0 ? Number(ov.order) : m.order,
    eje: ov.eje || m.eje,
    ap: ov.ap !== undefined ? ov.ap : m.ap,
    pci: ov.pci !== undefined ? ov.pci : m.pci,
    title: ov.title || m.title,
    narrative: ov.narrative || m.narrative,
    requiredTool: ov.requiredTool !== undefined ? ov.requiredTool : m.requiredTool,
    hints: Array.isArray(ov.hints) && ov.hints.length > 0 ? ov.hints : m.hints,
    unlockMessage: ov.unlockMessage !== undefined ? ov.unlockMessage : m.unlockMessage,
    rewardXp: ov.rewardXp !== undefined && Number(ov.rewardXp) > 0 ? Number(ov.rewardXp) : m.rewardXp,
    challengeType: ov.challengeType || m.challengeType,
    data: ov.data && typeof ov.data === 'object' ? ov.data : m.data,
    beaconPos: ov.beaconPos && typeof ov.beaconPos.x === 'number' ? ov.beaconPos : m.beaconPos,
    chestPositions: Array.isArray(ov.chestPositions) && ov.chestPositions.length > 0 ? ov.chestPositions : m.chestPositions,
    _overridden: true,
    _source: ov.source || 'sheets'
  };
}

export function getGradeLabel(gradeId = '7mo') {
  return GRADES.find((g) => g.id === gradeId)?.name || '7.º Grado';
}

export function getWorldsForGrade(gradeId = '7mo') {
  const base = WORLDS_BY_GRADE[gradeId] || WORLDS_7MO;
  const customList = Object.values(CUSTOM_MISSIONS).filter(
    (cm) => cm && cm.gradeId === gradeId && !DELETED_MISSIONS.has(cm.id)
  );

  return base.map((w) => {
    const activeBase = w.missions
      .filter((m) => !DELETED_MISSIONS.has(m.id))
      .map(mergeMissionWithOverride);

    const areaCustoms = customList
      .filter((cm) => cm.areaId === w.id)
      .sort((a, b) => Number(a.order || 999) - Number(b.order || 999));

    const combined = [...activeBase];
    for (const cm of areaCustoms) {
      const merged = mergeMissionWithOverride({
        ...cm,
        areaId: w.id,
        chestPositions: Array.isArray(cm.chestPositions) ? cm.chestPositions : [],
        beaconPos: cm.beaconPos && typeof cm.beaconPos.x === 'number'
          ? cm.beaconPos
          : pickBeaconPos(combined, w.id),
        _custom: true,
        _source: cm.source || 'local'
      });
      combined.push(merged);
    }

    combined.sort((a, b) => Number(a.order || 999) - Number(b.order || 999));
    return {
      ...w,
      missions: combined
    };
  });
}

export function getWorldById(id, gradeId = '7mo') {
  const list = getWorldsForGrade(gradeId);
  return list.find((w) => w.id === id) || list[0];
}

export function getAllMissionsFlat(gradeId = null) {
  const grades = gradeId ? [gradeId] : Object.keys(WORLDS_BY_GRADE);
  const list = [];
  for (const gId of grades) {
    const worlds = getWorldsForGrade(gId);
    for (const w of worlds) {
      for (const m of w.missions) {
        list.push({
          ...m,
          gradeId: w.gradeId || gId,
          areaName: w.name,
          worldTitle: w.worldTitle,
          accent: w.accent
        });
      }
    }
  }
  return list;
}
