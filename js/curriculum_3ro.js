/**
 * ICEICRAFT - Matriz Curricular 3.º Grado (AP 2026 + PCI 1.º Ciclo)
 * 3 Áreas curriculares (Lengua; Matemática; Ambiente, Cultura y Tecnología) × 10 desafíos (30 desafíos totales).
 */

export const WORLDS_3RO = [
  {
    id: 'matematica',
    gradeId: '3ro',
    name: 'Matemática',
    worldTitle: 'Ciudad de las Tablas y los Planos',
    subtitle: 'Números hasta 10.000, tablas del 6 al 9, división por una cifra, planos, figuras, medidas y gráficos',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0xa2dcff,
      fogColor: 0xa2dcff,
      groundTop: '#6ec46c',
      groundSide: '#8c694a',
      rock: '#8894a0',
      accentBlock: '#f59e0b',
      water: '#2898cc',
      treeLeaf: '#48a44c',
      treeTrunk: '#734c2c',
      seed: 2103
    },
    toolCatalog: {
      calculadora_tablas3: {
        id: 'calculadora_tablas3',
        name: 'Ábaco de Billetes y Tablas 3.º',
        icon: 'calculator',
        recipe: { ficha_mil3: 2, moneda_uno3: 1 },
        description: 'Lee números hasta 10.000, usa billetes de $1.000/$100/$10/$1, tablas del 6 al 9 y división por 1 cifra.'
      },
      compas_plano3: {
        id: 'compas_plano3',
        name: 'Compás y Rosa de Vientos 3.º',
        icon: 'ruler',
        recipe: { bloque_plano3: 2, brujula3: 1 },
        description: 'Interpreta planos con coordenadas, rectas paralelas/perpendiculares, figuras, prismas y medidas.'
      },
      visor_datos3: {
        id: 'visor_datos3',
        name: 'Tablero de Barras y Azar 3.º',
        icon: 'chart',
        recipe: { barra_dato3: 3 },
        description: 'Lee gráficos de barras y distingue sucesos seguros, posibles, poco posibles e imposibles.'
      }
    },
    missions: [
      {
        id: 'mat3_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 1–2',
        pci: 'PCI 3.º · Números naturales hasta 10.000, escalas y billetes de $1.000, $100, $10 y $1',
        title: '1. Caja Fuerte hasta 10.000',
        narrative: 'Reúne las fichas del parque para fabricar el Ábaco de Billetes y Tablas 3.º y ajusta las escalas numéricas hasta 10.000.',
        requiredTool: 'calculadora_tablas3',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'ficha_mil3', label: 'Ficha de Miles', clue: 'Escala de 500 en 500: 3.500 · 4.000 · 4.500 · 5.000.' },
          { x: 4, z: 9, itemId: 'ficha_mil3', label: 'Ficha de Miles', clue: 'Con 4 billetes de $1.000, 6 de $100 y 3 de $10 se forma $4.630.' },
          { x: -7, z: -8, itemId: 'moneda_uno3', label: 'Moneda de $1', clue: 'La mitad (1/2) en la recta entre 0 y 1 equivale a 0,50.' }
        ],
        challengeType: 'number_mechanism',
        hints: [
          'En una serie de 500 en 500 que parte en 3.500, después de 4.000 sigue 4.500.',
          'En la serie descendente de 100 en 100 desde 2.800: 2.800, 2.700, 2.600.',
          'Para formar $4.635 necesitas 4 billetes de $1.000, 6 de $100, 3 de $10 y 5 monedas de $1.'
        ],
        data: {
          dials: [
            { id: 'd3a', label: 'Siguiente en escala de 500 en 500: 3.500 · 4.000 · ...', min: 4000, max: 5500, step: 500, initial: 4000, unit: '', answer: 4500 },
            { id: 'd3b', label: 'Anterior en escala descendente de 100 en 100: 2.800 · 2.700 · ...', min: 2300, max: 2800, step: 100, initial: 2800, unit: '', answer: 2600 },
            { id: 'd3c', label: 'Serie de 15 en 15: 1.015 · 1.030 · ...', min: 1015, max: 1075, step: 15, initial: 1015, unit: '', answer: 1045 }
          ],
          numberLineTitle: '2. Mitad en la recta (entre 0 y 1 metro)',
          numberLine: { prompt: 'Ubica 1/2 metro (0,50 m) en la cinta de medición:', answer: 0.5, tolerance: 0.05 },
          scientificPickTitle: '3. Billetes y monedas hasta 10.000',
          scientificPick: {
            prompt: '¿Qué número se forma con 4 billetes de $1.000, 6 de $100, 3 de $10 y 5 monedas de $1?',
            options: ['4.635', '4.365', '6.435', '46.350'],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Caja fuerte calibrada hasta 10.000 con billetes y escalas.'
      },
      {
        id: 'mat3_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 7–10',
        pci: 'PCI 3.º · Longitudes en m y cm, tiempo en horas/minutos, prismas y pirámides',
        title: '2. Puente de Prismas y Horarios',
        narrative: 'Recoge bloques y brújulas para fabricar el Compás y Rosa de Vientos 3.º, completa los 6 bloques del puente guía y resuelve las medidas y cuerpos.',
        requiredTool: 'compas_plano3',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -10, z: -8 },
        chestPositions: [
          { x: -10, z: 6, itemId: 'bloque_plano3', label: 'Bloque de Plano', clue: '1 metro equivale a 100 centímetros. 2 metros = 200 cm.' },
          { x: 10, z: 5, itemId: 'bloque_plano3', label: 'Bloque de Plano', clue: 'Un prisma tiene dos bases iguales y caras laterales rectangulares; una pirámide termina en un vértice o cúspide.' },
          { x: 11, z: -4, itemId: 'brujula3', label: 'Rosa de los Vientos', clue: 'De 9:15 a 9:50 pasan exactamente 35 minutos.' }
        ],
        challengeType: 'geometry_simela',
        hints: [
          'Si 1 metro mide 100 cm, un puente de 3 metros mide 300 cm.',
          'Desde las 10:20 hasta las 11:05 pasan 40 minutos hasta las 11:00 más 5 minutos = 45 minutos.',
          'El cubo es un prisma especial porque todas sus 6 caras son cuadrados.'
        ],
        data: {
          diagramTitle: 'Puente geométrico de la plaza',
          tank: { lengthM: 3, widthLabel: 'Ancho: 2 m', heightLabel: '100 cm (1 m)' },
          questions: [
            { id: 'l3a', label: 'Largo de 3 metros expresado en centímetros', unit: 'cm', answer: 300 },
            { id: 'l3b', label: 'Contorno (suma de los 4 lados) de un patio cuadrado de 5 m por lado', unit: 'm', answer: 20 },
            { id: 'l3c', label: 'Minutos que dura un recorrido de 10:20 a 11:05', unit: 'min', answer: 45 }
          ],
          solidClassify: {
            prompt: '¿Qué diferencia a una pirámide de base cuadrada de un prisma de base cuadrada?',
            options: [
              'La pirámide tiene caras laterales triangulares que se juntan en una cúspide; el prisma tiene dos bases y caras rectangulares',
              'La pirámide tiene bases circulares y el prisma no tiene vértices',
              'Ambos cuerpos ruedan igual que una esfera',
              'El prisma tiene 3 caras curvas'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente construido y propiedades de cuerpos y medidas verificadas.'
      },
      {
        id: 'mat3_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 3',
        pci: 'PCI 3.º · Suma y resta para juntar, comparar y calcular cuánto falta',
        title: '3. Depósito de Sumas y Restas',
        narrative: 'Usa estrategias de cálculo mental y números redondos para completar el inventario de la aldea.',
        requiredTool: 'calculadora_tablas3',
        beaconPos: { x: 12, z: 7 },
        chestPositions: [
          { x: 0, z: -13, itemId: 'barra_dato3', label: 'Barra de Registro', clue: 'Para saber cuánto falta para llegar a 1.000 desde 650, resta 1.000 − 650.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'Si tienes 420 ladrillos y agregas 380: 400 + 300 = 700 y 20 + 80 = 100 → 800.',
          'Para saber cuánto falta para llegar a 2.000 desde 1.450, calcula 2.000 − 1.450 = 550.',
          'La diferencia entre 950 y 620 es 330.'
        ],
        data: {
          inputs: [
            { id: 'sr1', label: 'Juntamos 420 bloques de piedra y 380 de madera. ¿Cuántos bloques hay en total?', unit: 'bloques', answer: 800 },
            { id: 'sr2', label: 'Necesitamos 2.000 ladrillos y ya juntamos 1.450. ¿Cuántos faltan?', unit: 'ladrillos', answer: 550 },
            { id: 'sr3', label: 'Un equipo juntó 950 puntos y otro 620. ¿Cuál es la diferencia entre ambos?', unit: 'puntos', answer: 330 }
          ],
          pick: {
            prompt: '¿Qué cálculo mental con números redondos conviene para resolver 298 + 150?',
            options: [
              'Sumar 300 + 150 = 450 y restar 2 = 448',
              'Restar 298 − 150 = 148',
              'Multiplicar 298 × 150',
              'Sumar solo 98 + 50'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Cálculos mentales de suma y resta verificados.'
      },
      {
        id: 'mat3_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 4–5',
        pci: 'PCI 3.º · Tablas del 6, 7, 8 y 9, organizaciones rectangulares y división por 1 cifra con resto',
        title: '4. Taller de Tablas y Repartos',
        narrative: 'Calcula filas y columnas de ladrillos con las tablas del 6, 7, 8 y 9 y reparte provisiones en cajas analizando qué ocurre con el resto.',
        requiredTool: 'calculadora_tablas3',
        beaconPos: { x: -13, z: 7 },
        chestPositions: [
          { x: 14, z: -2, itemId: 'barra_dato3', label: 'Barra de Registro', clue: 'En una pared de 7 filas y 8 columnas hay 7 × 8 = 56 bloques.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'Organización rectangular: multiplica 7 filas × 8 columnas = 56 bloques.',
          'Combinatoria: 6 camisetas × 4 gorras = 24 combinaciones posibles.',
          'División: 53 caramelos repartidos en partes iguales entre 6 chicos: 6 × 8 = 48, sobran 5.'
        ],
        data: {
          inputs: [
            { id: 'mt1', label: 'Un mural tiene 7 filas con 8 azulejos en cada fila. ¿Cuántos azulejos tiene?', unit: 'azulejos', answer: 56 },
            { id: 'mt2', label: 'Si hay 6 remeras y 4 gorras distintas, ¿cuántas combinaciones se pueden armar?', unit: 'combos', answer: 24 },
            { id: 'mt3', label: 'Repartimos 53 manzanas en 6 cajas por igual (6 × 8 = 48). ¿Cuántas sobran (resto)?', unit: 'manzanas', answer: 5 }
          ],
          pick: {
            prompt: 'Se quieren trasladar 38 exploradores en botes de hasta 6 personas cada uno. ¿Cuántos botes se necesitan para que NO quede nadie afuera?',
            options: [
              '7 botes (6 botes completos llevan 36 y 1 bote más lleva a los 2 restantes)',
              '6 botes porque 6 × 6 = 36 y los 2 que sobran esperan en la orilla',
              '5 botes',
              '38 botes'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 160,
        unlockMessage: 'Tablas del 6 al 9 y análisis del resto dominados.'
      },
      {
        id: 'mat3_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 4–5',
        pci: 'PCI 3.º · Multiplicación proporcional con tablas del 6, 7, 8 y 9 y propiedad conmutativa',
        title: '5. Tablas de Cajas Iguales',
        narrative: 'Completa las tablas de cantidades proporcionales para enviar paquetes de útiles y detecta la regla que incluye envío fijo.',
        requiredTool: 'calculadora_tablas3',
        beaconPos: { x: 2, z: 14 },
        chestPositions: [
          { x: -3, z: -14, itemId: 'barra_dato3', label: 'Barra de Registro', clue: 'Si 1 caja trae 8 lápices, 6 cajas traen 48 y 9 cajas traen 72.' }
        ],
        challengeType: 'proportion_table',
        hints: [
          'En la tabla del 8: 1 caja = 8, 3 cajas = 24, 6 cajas = 48 y 9 cajas = 72.',
          'En la tabla del 7: 1 semana = 7 días, 4 semanas = 28 días, 8 semanas = 56 días.',
          'Si una compra suma un costo fijo de envío ($200) sin importar cuántos paquetes lleves, ya no es proporcional.'
        ],
        data: {
          directTable: {
            title: 'Cajas de 8 lápices cada una (Tabla del 8)',
            xLabel: 'Cajas',
            yLabel: 'Lápices',
            rows: [
              { x: 1, y: 8, editable: false },
              { x: 3, y: 24, editable: false },
              { x: 6, editable: true, answer: 48 },
              { x: 9, editable: true, answer: 72 }
            ]
          },
          inverseTable: {
            title: 'Semanas de 7 días (Tabla del 7)',
            xLabel: 'Semanas',
            yLabel: 'Días',
            rows: [
              { x: 1, y: 7, editable: false },
              { x: 4, editable: true, answer: 28 },
              { x: 8, editable: true, answer: 56 }
            ]
          },
          nonProportionalPick: {
            prompt: '¿Cuál de estas situaciones NO crece al doble cuando llevas el doble de cajas?',
            options: [
              'Pagar $500 por cada caja más un envío fijo de $200 por viaje',
              'Contar 9 figuritas por cada sobre cerrado',
              'Juntar 6 ruedas por cada camión armado',
              'Sumar 8 páginas por cada cuadernillo igual'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 160,
        unlockMessage: 'Tablas proporcionales completadas correctamente.'
      },
      {
        id: 'mat3_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 6',
        pci: 'PCI 3.º · Posiciones en el plano, coordenadas iniciales, rosa de los vientos y rectas paralelas/perpendiculares',
        title: '6. Navegante del Plano y Rectas',
        narrative: 'Usa el Compás y Rosa de Vientos 3.º para interpretar ubicaciones del plano y distinguir calles paralelas y perpendiculares.',
        requiredTool: 'compas_plano3',
        beaconPos: { x: 14, z: -9 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Dos calles paralelas mantienen siempre la misma distancia y no se cruzan nunca.',
          'Dos calles perpendiculares se cruzan formando esquinas en ángulo recto (como una L o una +).',
          'En la rosa de los vientos, el Norte está opuesto al Sur y el Este opuesto al Oeste.'
        ],
        data: {
          instruction: 'Clasifica cada descripción de plano, recorrido o recta:',
          categories: ['Rectas paralelas', 'Rectas perpendiculares', 'Orientación en el plano'],
          items: [
            { id: 'rp1', text: 'Dos vías del tren que corren a la par sin cruzarse nunca', answer: 'Rectas paralelas' },
            { id: 'rp2', text: 'Dos calles que se cortan formando cuatro esquinas rectas (en cruz)', answer: 'Rectas perpendiculares' },
            { id: 'rp3', text: 'Caminar 3 cuadras hacia el Norte según la rosa de los vientos', answer: 'Orientación en el plano' },
            { id: 'rp4', text: 'Los bordes opuestos (arriba y abajo) de una puerta rectangular', answer: 'Rectas paralelas' },
            { id: 'rp5', text: 'El borde del piso y una columna vertical que forman un ángulo recto', answer: 'Rectas perpendiculares' },
            { id: 'rp6', text: 'Ubicar la plaza en la columna B, fila 3 de la cuadrícula', answer: 'Orientación en el plano' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Coordenadas, puntos cardinales y rectas dominados.'
      },
      {
        id: 'mat3_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 7–8',
        pci: 'PCI 3.º · Bordes rectos y curvos, triángulos, cuadriláteros, compás, prismas y pirámides',
        title: '7. Museo de Figuras y Cuerpos',
        narrative: 'Ordena las piezas geométricas de la ciudad según sean figuras planas con lados rectos/curvos o cuerpos tridimensionales.',
        requiredTool: 'compas_plano3',
        beaconPos: { x: -4, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Triángulos (3 lados) y cuadriláteros (4 lados) son figuras planas de bordes rectos.',
          'La circunferencia y el círculo tienen borde curvo y se trazan con el compás.',
          'Prismas y pirámides son cuerpos tridimensionales con caras, aristas y vértices.'
        ],
        data: {
          instruction: 'Clasifica cada elemento geométrico en el grupo correcto:',
          categories: ['Figura plana (lados rectos)', 'Figura curva / Compás', 'Cuerpo tridimensional (3D)'],
          items: [
            { id: 'fg1', text: 'Triángulo: 3 lados rectos y 3 vértices', answer: 'Figura plana (lados rectos)' },
            { id: 'fg2', text: 'Circunferencia trazada apoyando la punta del compás en el centro', answer: 'Figura curva / Compás' },
            { id: 'fg3', text: 'Prisma triangular: cuerpo con 2 bases triangulares y 3 caras rectangulares', answer: 'Cuerpo tridimensional (3D)' },
            { id: 'fg4', text: 'Cuadrilátero (rectángulo o cuadrado): 4 lados rectos y 4 vértices', answer: 'Figura plana (lados rectos)' },
            { id: 'fg5', text: 'Pirámide de base cuadrada: 1 base cuadrada y 4 triángulos laterales', answer: 'Cuerpo tridimensional (3D)' },
            { id: 'fg6', text: 'Rueda circular con borde curvo cerrado', answer: 'Figura curva / Compás' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Figuras planas, trazado con compás y cuerpos 3D clasificados.'
      },
      {
        id: 'mat3_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 9–10',
        pci: 'PCI 3.º · Medidas de longitud, peso y capacidad con fracciones/decimales y medición del tiempo',
        title: '8. Balanza, Regla y Reloj del Taller',
        narrative: 'Compara, suma y resta medidas de longitud, peso, capacidad y tiempos de trabajo en horas y minutos.',
        requiredTool: 'compas_plano3',
        beaconPos: { x: -14, z: -2 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          '1 kilogramo = 1.000 gramos. Si ya tienes 1/2 kg (500 g), faltan 500 g para 1 kg.',
          '0,5 litros + 1,5 litros = 2 litros en total.',
          'Si una clase empieza a las 14:15 y dura 1 hora y 20 minutos, termina a las 15:35.'
        ],
        data: {
          inputs: [
            { id: 'md1', label: 'Una bolsa pesa 1/2 kg (500 g). ¿Cuántos gramos faltan para completar 1 kg (1.000 g)?', unit: 'g', answer: 500 },
            { id: 'md2', label: 'Una jarra tiene 0,5 litros de agua y agregamos 1,5 litros. ¿Cuántos litros hay?', unit: 'L', answer: 2 },
            { id: 'md3', label: 'Un taller dura 1 hora y 15 minutos. ¿Cuántos minutos son en total (60 + 15)?', unit: 'min', answer: 75 }
          ],
          pick: {
            prompt: 'Para medir con precisión el largo del patio escolar sin usar pasos arbitrarios, ¿qué unidad convencional conviene elegir?',
            options: [
              'Metros (m) con cinta métrica',
              'Litros (L)',
              'Minutos (min)',
              'Kilogramos (kg)'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 160,
        unlockMessage: 'Medidas de longitud, peso, capacidad y tiempo verificadas.'
      },
      {
        id: 'mat3_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP Mat 11–12',
        pci: 'PCI 3.º · Lectura e interpretación de tablas y gráficos de barras',
        title: '9. Gráfico de Barras de la Huerta',
        narrative: 'Con el Tablero de Barras y Azar 3.º, analiza los datos recolectados en la huerta escolar leyendo la tabla de cosecha.',
        requiredTool: 'visor_datos3',
        beaconPos: { x: 10, z: 12 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Tabla de barras de la huerta: Lunes 12 tomates · Martes 18 tomates · Miércoles 9 tomates · Jueves 21 tomates.',
          'Suma los cuatro días para saber el total: 12 + 18 + 9 + 21 = 60.',
          'Diferencia entre el día mayor (21) y el menor (9): 21 − 9 = 12.'
        ],
        data: {
          inputs: [
            { id: 'gb1', label: 'Tabla de cosecha: Lun 12 · Mar 18 · Mié 9 · Jue 21. ¿Cuántos tomates se cosecharon en total?', unit: 'tomates', answer: 60 },
            { id: 'gb2', label: '¿Cuál fue la cantidad de tomates del día representado por la barra más alta (Jueves)?', unit: 'tomates', answer: 21 },
            { id: 'gb3', label: '¿Cuántos tomates más hubo el Jueves (21) que el Miércoles (9)?', unit: 'tomates', answer: 12 }
          ],
          pick: {
            prompt: 'Según los datos (Lun 12, Mar 18, Mié 9, Jue 21), ¿qué día tuvo la barra más baja del gráfico?',
            options: [
              'Miércoles (9 tomates)',
              'Lunes (12 tomates)',
              'Martes (18 tomates)',
              'Jueves (21 tomates)'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Tablas y gráficos de barras interpretados.'
      },
      {
        id: 'mat3_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Probabilidad y estadística',
        ap: 'AP Mat 11–12',
        pci: 'PCI 3.º · Distinción entre sucesos seguros, posibles, poco posibles e imposibles',
        title: '10. Ruleta de Sucesos Posibles',
        narrative: 'Antes de girar la bolsa de bolitas de colores, clasifica cada resultado como seguro, poco posible o imposible.',
        requiredTool: 'visor_datos3',
        beaconPos: { x: -9, z: -13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Si todas las bolitas de una bolsa son azules, sacar una azul es SEGURO.',
          'Si en una bolsa de 10 bolitas hay 9 rojas y solo 1 verde, sacar la verde es POCO POSIBLE.',
          'Sacar un número mayor que 6 con un dado común (1 al 6) es IMPOSIBLE.'
        ],
        data: {
          instruction: 'Observa cada experiencia de azar y clasifica qué tan probable es:',
          categories: ['Seguro', 'Poco posible', 'Imposible'],
          items: [
            { id: 'az3a', text: 'Sacar una bolita roja de una caja que solo tiene bolitas rojas', answer: 'Seguro' },
            { id: 'az3b', text: 'Sacar un 8 al tirar un dado común numerado del 1 al 6', answer: 'Imposible' },
            { id: 'az3c', text: 'Sacar la única ficha amarilla en una bolsa con 19 fichas azules y 1 amarilla', answer: 'Poco posible' },
            { id: 'az3d', text: 'Que al tirar una moneda salga cara o cruz (una de las dos)', answer: 'Seguro' },
            { id: 'az3e', text: 'Sacar un caramelo de limón de un frasco lleno únicamente de caramelos de menta', answer: 'Imposible' },
            { id: 'az3f', text: 'Sacar el premio mayor teniendo solo 1 rifa entre 100 números vendidos', answer: 'Poco posible' }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 3.º grado!'
      }
    ]
  },
  {
    id: 'lengua',
    gradeId: '3ro',
    name: 'Lengua',
    worldTitle: 'Biblioteca de Cuentos y Mensajes',
    subtitle: 'Oralidad, lectura, párrafo expositivo, narración, sustantivos, adjetivos, verbos y literatura',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xc8e6ff,
      fogColor: 0xc8e6ff,
      groundTop: '#5eb47c',
      groundSide: '#7f6048',
      rock: '#919eab',
      accentBlock: '#2563eb',
      water: '#38bdf8',
      treeLeaf: '#349460',
      treeTrunk: '#634638',
      seed: 2203
    },
    toolCatalog: {
      pluma3: {
        id: 'pluma3',
        name: 'Pluma de Cuentos 3.º',
        icon: 'feather',
        recipe: { hoja_cuento3: 2, tintero3: 1 },
        description: 'Comprende anécdotas, cuentos, fábulas, párrafos expositivos e ideas principales.'
      },
      lupa_palabras3: {
        id: 'lupa_palabras3',
        name: 'Lupa de Palabras 3.º',
        icon: 'book',
        recipe: { ficha_palabra3: 2, sello_punto3: 1 },
        description: 'Identifica sustantivos, adjetivos, verbos, sinónimos, antónimos y puntuación.'
      }
    },
    missions: [
      {
        id: 'len3_m1',
        order: 1,
        areaId: 'lengua',
        eje: 'Producción oral',
        ap: 'AP Lengua 1–2',
        pci: 'PCI 3.º · Contar anécdotas con detalles y exponer brevemente adecuando el vocabulario',
        title: '1. Fogón de Anécdotas y Exposiciones',
        narrative: 'Recoge las hojas del sendero para fabricar la Pluma de Cuentos 3.º y ayuda a ordenar el relato oral de una visita escolar.',
        requiredTool: 'pluma3',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'hoja_cuento3', label: 'Hoja de Relato', clue: 'Al contar una anécdota o exponer un tema, incluye detalles claros de qué pasó, dónde y cómo.' },
          { x: 5, z: 8, itemId: 'hoja_cuento3', label: 'Hoja de Relato', clue: 'Adecuamos nuestras palabras y saludo según a quién hablamos (compañeros, directora o guía).' },
          { x: -8, z: -6, itemId: 'tintero3', label: 'Tintero Azul', clue: 'Escuchar con atención permite hacer preguntas claras al final de la exposición.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'En el diálogo, Tomás saluda respetuosamente a la guardaparque y cuenta dónde encontraron las huellas.',
          'Una buena exposición oral sobre un tema de interés usa ejemplos reales para que todos entiendan.'
        ],
        data: {
          passage: 'Charla en el campamento: "Buenos días, señora guardaparque", dijo Tomás. "Ayer por la tarde caminamos cerca del arroyo seco y encontramos unas huellas pequeñas en el barro blando. Tenían forma de patita con tres dedos. ¿Podría contarnos de qué ave del lugar son para exponerlo mañana en la escuela?"',
          literalPrompt: '¿Qué detalle descriptivo menciona Tomás sobre las huellas que encontraron?',
          evidenceOptions: [
            'Que eran gigantes y brillaban de noche',
            'Que eran pequeñas, estaban en el barro blando y tenían tres dedos',
            'Que estaban dibujadas en un pizarrón',
            'Que pertenecían a un automóvil'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es adecuado el modo de hablar de Tomás con la guardaparque?',
          inferentialOptions: [
            'Porque grita sin escuchar las respuestas',
            'Porque saluda con respeto, explica con detalles lo observado y formula una pregunta clara sobre el tema',
            'Porque inventa datos sin observar el lugar',
            'Porque evita contar dónde ocurrió la experiencia'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Producción oral con detalles y fórmulas de cortesía validada.'
      },
      {
        id: 'len3_m2',
        order: 2,
        areaId: 'lengua',
        eje: 'Lectura y comprensión',
        ap: 'AP Lengua 3–5',
        pci: 'PCI 3.º · Preguntas básicas y significado de palabras por el contexto',
        title: '2. Significado en el Contexto del Cuento',
        narrative: 'Lee el fragmento de la leyenda mendocina en la biblioteca y deduce el significado de una palabra nueva usando las pistas del texto.',
        requiredTool: 'pluma3',
        beaconPos: { x: -10, z: -8 },
        chestPositions: [
          { x: 11, z: -4, itemId: 'ficha_palabra3', label: 'Ficha de Palabras', clue: 'Para entender una palabra desconocida, lee toda la oración donde aparece y fíjate qué hace el personaje.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'El texto cuenta que el zorro temblaba bajo el viento helado y buscó refugio.',
          'Si alguien busca una cueva tibia porque tirita bajo el viento frío, "refugio" significa un lugar donde protegerse.'
        ],
        data: {
          passage: 'Fragmento de fábula cordillerana: "Cuando cayó la tarde, el viento frío empezó a soplar fuerte entre las piedras. El pequeño zorro tiritaba de frío y buscó rápido un refugio entre unas ramas secas para protegerse hasta que saliera el sol de la mañana."',
          literalPrompt: '¿Cuándo y dónde ocurrió el problema del pequeño zorro?',
          evidenceOptions: [
            'Al mediodía en una playa calurosa',
            'Al caer la tarde, entre las piedras, cuando empezó a soplar un viento frío',
            'Dentro de una biblioteca silenciosa',
            'En invierno bajo el mar'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: 'Por las pistas de la oración, ¿qué significa la palabra "refugio"?',
          inferentialOptions: [
            'Un juego de carreras',
            'Un abrigo para protegerse o resguardarse del frío y del peligro',
            'Un tipo de fruta dulce',
            'Una montaña muy alta'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Comprensión lectora y deducción por contexto logradas.'
      },
      {
        id: 'len3_m3',
        order: 3,
        areaId: 'lengua',
        eje: 'Lectura y comprensión',
        ap: 'AP Lengua 3–5',
        pci: 'PCI 3.º · Renarrar hechos con situación inicial, conflicto y resolución',
        title: '3. Secuencia de la Fábula Perdida',
        narrative: 'Las páginas de una fábula se mezclaron en la plaza. Ordénalas respetando situación inicial, conflicto y resolución.',
        requiredTool: 'pluma3',
        beaconPos: { x: 12, z: 5 },
        chestPositions: [
          { x: -11, z: 4, itemId: 'ficha_palabra3', label: 'Ficha de Palabras', clue: 'Primero se presenta al personaje y lugar (inicio), luego el problema (conflicto) y al final cómo se resuelve.' }
        ],
        challengeType: 'sequence_order',
        hints: [
          'Situación inicial: presenta a la hormiga y la paloma junto al arroyo.',
          'Conflicto: la hormiga cae al agua y la paloma le arroja una hoja; luego aparece un cazador.',
          'Resolución: la hormiga muerde el talón del cazador y la paloma vuela a salvo.'
        ],
        data: {
          instruction: 'Ordena los hechos de la fábula desde el inicio (1) hasta el final (5):',
          steps: [
            { id: 'f3a', text: 'Una hormiga tenía mucha sed y se acercó a beber a un arroyo tranquilo.', correctOrder: 1 },
            { id: 'f3b', text: 'La corriente la arrastró al agua y una paloma le lanzó una hoja para que se salvara.', correctOrder: 2 },
            { id: 'f3c', text: 'Días después, un cazador preparó una red para atrapar a la paloma distraída.', correctOrder: 3 },
            { id: 'f3d', text: 'La hormiga vio el peligro y picó el pie del cazador para distraerlo.', correctOrder: 4 },
            { id: 'f3e', text: 'La paloma escuchó el ruido, voló alto y agradeció a su amiga.', correctOrder: 5 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Historia reconstruida con inicio, conflicto y resolución.'
      },
      {
        id: 'len3_m4',
        order: 4,
        areaId: 'lengua',
        eje: 'Lectura y comprensión',
        ap: 'AP Lengua 6–7',
        pci: 'PCI 3.º · Idea principal de un párrafo expositivo y detalles que la amplían',
        title: '4. Enciclopedia del Guanaco',
        narrative: 'Analiza la ficha enciclopédica del mundo voxel para identificar la idea principal del párrafo y los detalles que la amplían.',
        requiredTool: 'pluma3',
        beaconPos: { x: -12, z: 7 },
        chestPositions: [
          { x: 3, z: -13, itemId: 'sello_punto3', label: 'Sello de Puntuación', clue: 'Los puntos y las pausas separan las oraciones para leer en voz alta con claridad.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'La idea principal resume de qué trata todo el párrafo (cómo se adapta el guanaco a la montaña y estepa).',
          'El color del pelaje o sus almohadillas en las patas son detalles que explican esa idea.'
        ],
        data: {
          passage: 'Nota de enciclopedia: "El guanaco es un mamífero autóctono que vive adaptado al frío y al suelo seco de la cordillera y la estepa. Su pelaje espeso de color marrón claro lo protege del viento helado. Además, sus patas tienen almohadillas blandas que le permiten caminar sobre las piedras sin lastimarse ni dañar el terreno."',
          literalPrompt: '¿Qué detalle del texto explica cómo puede caminar sobre las piedras sin lastimarse?',
          evidenceOptions: [
            'Sus alas largas para volar',
            'Sus patas con almohadillas blandas',
            'Sus aletas para nadar en el río',
            'Sus cuernos largos'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es la idea principal de este párrafo expositivo?',
          inferentialOptions: [
            'El guanaco tiene características corporales que lo ayudan a vivir en la cordillera y la estepa',
            'Todos los animales tienen pelo largo',
            'Las montañas son peligrosas para caminar',
            'Cómo tejer ropa de invierno'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Idea principal y detalles ampliatorios identificados.'
      },
      {
        id: 'len3_m5',
        order: 5,
        areaId: 'lengua',
        eje: 'Lectura y comprensión',
        ap: 'AP Lengua 6–7',
        pci: 'PCI 3.º · Reconocimiento de textos literarios y no literarios, párrafos, oraciones y puntuación',
        title: '5. Estantes de la Textoteca',
        narrative: 'Clasifica los textos hallados en las casas del valle distinguiendo entre textos literarios, textos informativos/instructivos y partes del texto.',
        requiredTool: 'pluma3',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Cuentos, fábulas, poesías y leyendas son textos literarios creados para imaginar y disfrutar.',
          'Las notas de enciclopedia y los textos instructivos informan o indican pasos para hacer algo.',
          'Cada oración empieza con mayúscula y termina en un punto, signo de pregunta o exclamación.'
        ],
        data: {
          instruction: 'Ubica cada texto o elemento en su estante correspondiente:',
          categories: ['Texto literario', 'Texto no literario (informa / instruye)', 'Organización y puntuación'],
          items: [
            { id: 'tl3a', text: 'Fábula del zorro y el quirquincho con moraleja', answer: 'Texto literario' },
            { id: 'tl3b', text: 'Instructivo paso a paso para armar una maceta reciclada', answer: 'Texto no literario (informa / instruye)' },
            { id: 'tl3c', text: 'Párrafo: conjunto de oraciones sobre una misma idea que termina en punto y aparte', answer: 'Organización y puntuación' },
            { id: 'tl3d', text: 'Poema o copla con rimas sobre la lluvia', answer: 'Texto literario' },
            { id: 'tl3e', text: 'Nota de enciclopedia con datos reales del cóndor andino', answer: 'Texto no literario (informa / instruye)' },
            { id: 'tl3f', text: 'Signos ¿ ? y ¡ ! para preguntar o expresar sorpresa al leer en voz alta', answer: 'Organización y puntuación' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Tipos de textos y organización en párrafos clasificados.'
      },
      {
        id: 'len3_m6',
        order: 6,
        areaId: 'lengua',
        eje: 'Producción escrita',
        ap: 'AP Lengua 8–10',
        pci: 'PCI 3.º · Planificación de párrafo expositivo con organizador gráfico y revisión de borradores',
        title: '6. Taller del Párrafo Expositivo',
        narrative: 'Ordena los pasos para planificar, escribir y revisar un párrafo informativo antes de publicarlo en la enciclopedia del mundo.',
        requiredTool: 'pluma3',
        beaconPos: { x: 14, z: -3 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Antes de escribir se elige el tema, el propósito y se completan los datos en un organizador gráfico.',
          'Luego se redacta el primer borrador respetando mayúsculas y puntos.',
          'Finalmente se revisa y reformula para pasar en limpio.'
        ],
        data: {
          instruction: 'Ordena las etapas de escritura de un párrafo expositivo desde el paso 1 hasta el 4:',
          steps: [
            { id: 'es3a', text: 'Elegir el tema, pensar a quién va dirigido y ordenar los datos en un organizador gráfico.', correctOrder: 1 },
            { id: 'es3b', text: 'Escribir un primer borrador uniendo las ideas en oraciones claras.', correctOrder: 2 },
            { id: 'es3c', text: 'Revisar el borrador corrigiendo palabras repetidas, mayúsculas y signos de puntuación.', correctOrder: 3 },
            { id: 'es3d', text: 'Pasar en limpio el párrafo definitivo y publicarlo en la enciclopedia.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Proceso de planificación, borrador y revisión completado.'
      },
      {
        id: 'len3_m7',
        order: 7,
        areaId: 'lengua',
        eje: 'Producción escrita',
        ap: 'AP Lengua 8–10',
        pci: 'PCI 3.º · Escritura autónoma, uso de mayúsculas, punto y signos ¿ ? ¡ !',
        title: '7. Revisión de Carteles y Puntuación',
        narrative: 'Usa la Lupa de Palabras 3.º para revisar borradores de carteles y detectar qué signo o regla de escritura corresponde aplicar.',
        requiredTool: 'lupa_palabras3',
        beaconPos: { x: -4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Se usa mayúscula al iniciar una oración y en sustantivos propios (Mendoza, Sofía).',
          'Los signos de interrogación (¿ ?) encierran preguntas y los de exclamación (¡ !) expresan emoción o sorpresa.',
          'Las palabras terminadas en -aba del pasado (caminaba, jugaba) se escriben con B.'
        ],
        data: {
          instruction: 'Clasifica cada regla aplicada al revisar los carteles del pueblo:',
          categories: ['Uso de mayúscula', 'Signos ¿ ? / ¡ ! y punto', 'Regularidad ortográfica'],
          items: [
            { id: 'rv3a', text: 'Escribir "Mendoza" y "Río Tunuyán" con letra inicial grande', answer: 'Uso de mayúscula' },
            { id: 'rv3b', text: 'Abrir y cerrar "¿Dónde está el cofre?" para formular una pregunta', answer: 'Signos ¿ ? / ¡ ! y punto' },
            { id: 'rv3c', text: 'Escribir "caminaba" y "observaba" con B larga (terminación -aba)', answer: 'Regularidad ortográfica' },
            { id: 'rv3d', text: 'Colocar "¡Qué gran hallazgo!" con signos al principio y al final', answer: 'Signos ¿ ? / ¡ ! y punto' },
            { id: 'rv3e', text: 'Escribir con M antes de P y B ("campamento", "también")', answer: 'Regularidad ortográfica' },
            { id: 'rv3f', text: 'Comenzar cada oración después de un punto con letra inicial mayúscula', answer: 'Uso de mayúscula' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Borradores corregidos con mayúsculas, signos y ortografía.'
      },
      {
        id: 'len3_m8',
        order: 8,
        areaId: 'lengua',
        eje: 'Reflexión sobre el lenguaje',
        ap: 'AP Lengua 11–12',
        pci: 'PCI 3.º · Sustantivos, adjetivos y verbos en pasado, presente y futuro',
        title: '8. Clasificador de Palabras y Tiempos',
        narrative: 'Repara el código de la plaza separando palabras que nombran (sustantivos), califican (adjetivos) y expresan acciones en distintos tiempos (verbos).',
        requiredTool: 'lupa_palabras3',
        beaconPos: { x: -13, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Sustantivos: nombran personas, animales, lugares u objetos (montaña, zorro, libro).',
          'Adjetivos: indican cómo son o están los sustantivos (alto, suave, luminoso).',
          'Verbos: expresan acciones en pasado (caminó), presente (camina) o futuro (caminará).'
        ],
        data: {
          instruction: 'Ubica cada palabra en su clase y tiempo correspondiente:',
          categories: ['Sustantivo (nombra)', 'Adjetivo (califica)', 'Verbo en pasado', 'Verbo en presente o futuro'],
          items: [
            { id: 'cp3a', text: 'biblioteca / cordillera', answer: 'Sustantivo (nombra)' },
            { id: 'cp3b', text: 'luminoso / antigua', answer: 'Adjetivo (califica)' },
            { id: 'cp3c', text: 'descubrió (ayer)', answer: 'Verbo en pasado' },
            { id: 'cp3d', text: 'explorará (mañana)', answer: 'Verbo en presente o futuro' },
            { id: 'cp3e', text: 'rápido / verdoso', answer: 'Adjetivo (califica)' },
            { id: 'cp3f', text: 'caminaron (la semana pasada)', answer: 'Verbo en pasado' },
            { id: 'cp3g', text: 'escribe (ahora)', answer: 'Verbo en presente o futuro' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Sustantivos, adjetivos y tiempos verbales identificados.'
      },
      {
        id: 'len3_m9',
        order: 9,
        areaId: 'lengua',
        eje: 'Reflexión sobre el lenguaje',
        ap: 'AP Lengua 11–12',
        pci: 'PCI 3.º · Familias de palabras, sinónimos, antónimos, concordancia y clases de oraciones',
        title: '9. Familias, Sinónimos y Oraciones',
        narrative: 'Resuelve el último código gramatical reconociendo familias de palabras, sinónimos, antónimos y la intención de las oraciones.',
        requiredTool: 'lupa_palabras3',
        beaconPos: { x: 9, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Sinónimos tienen significado parecido (contento / alegre); antónimos tienen significado opuesto (frío / caliente).',
          'Las palabras de una misma familia comparten raíz y sentido (pan, panadero, panadería).',
          'Concordancia: "las montañas altas" concuerda en género femenino y número plural.'
        ],
        data: {
          instruction: 'Clasifica cada pareja o ejemplo lingüístico:',
          categories: ['Sinónimos / Antónimos', 'Familia de palabras', 'Concordancia y clases de oración'],
          items: [
            { id: 'fs3a', text: 'Alegre y contento (significado parecido)', answer: 'Sinónimos / Antónimos' },
            { id: 'fs3b', text: 'Flor, florero y florería', answer: 'Familia de palabras' },
            { id: 'fs3c', text: '"¡Cierra la puerta!" → oración imperativa (pedido u orden)', answer: 'Concordancia y clases de oración' },
            { id: 'fs3d', text: 'Alto y bajo / Abrir y cerrar (significado opuesto)', answer: 'Sinónimos / Antónimos' },
            { id: 'fs3e', text: 'Libro, librería y librero', answer: 'Familia de palabras' },
            { id: 'fs3f', text: '"Los árboles frondosos" (coinciden en masculino plural)', answer: 'Concordancia y clases de oración' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Sinónimos, antónimos, familias de palabras y oraciones dominados.'
      },
      {
        id: 'len3_m10',
        order: 10,
        areaId: 'lengua',
        eje: 'Literatura',
        ap: 'AP Lengua 13',
        pci: 'PCI 3.º · Disfrute de obras literarias, tradición oral, textoteca y recomendaciones',
        title: '10. Textoteca y Recomendación Literaria',
        narrative: 'Completa el registro de lectura anual recomendando una obra de tradición oral y distinguiendo géneros literarios.',
        requiredTool: 'pluma3',
        beaconPos: { x: -10, z: -13 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'En la reseña, la lectora destaca por qué le gustó la historia y a quién se la recomienda.',
          'Recomendar un libro en la textoteca invita a otros compañeros sin adelantar el final.'
        ],
        data: {
          passage: 'Ficha de textoteca de 3.º grado: "Leí la leyenda cuyana de la flor del aire. Cuenta cómo nació una planta que crece en lo alto de los árboles sin tocar el suelo. Lo que más me gustó fueron las descripciones del bosque y los diálogos entre las aves. Se la recomiendo a quienes disfrutan imaginar paisajes de nuestra tierra."',
          literalPrompt: '¿Qué aspectos de la obra destaca la ficha de lectura?',
          evidenceOptions: [
            'El precio del cuaderno y el tamaño de la tapa',
            'Las descripciones del bosque y los diálogos entre las aves en la leyenda',
            'Una tabla de multiplicaciones del 7',
            'Un reglamento de tránsito'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es el propósito principal de escribir esta recomendación para la biblioteca?',
          inferentialOptions: [
            'Prohibir la lectura de cuentos',
            'Compartir el gusto por la lectura e invitar a otros chicos a leer la leyenda sin contar el final',
            'Copiar toda la historia palabra por palabra',
            'Anotar únicamente la cantidad de páginas'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 3.º grado!'
      }
    ]
  },
  {
    id: 'ambiente',
    gradeId: '3ro',
    name: 'Ambiente, Cultura y Tecnología',
    worldTitle: 'Oasis Cuyano y Vida Natural',
    subtitle: 'Planos del entorno, sociedades, circuitos, digestivo/respiratorio, animales y plantas con tecnología',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0xbfe9dd,
      fogColor: 0xbfe9dd,
      groundTop: '#4da870',
      groundSide: '#785a42',
      rock: '#788894',
      accentBlock: '#10b981',
      water: '#14b8a6',
      treeLeaf: '#15803d',
      treeTrunk: '#5c4033',
      seed: 2303
    },
    toolCatalog: {
      mapa_entorno3: {
        id: 'mapa_entorno3',
        name: 'Brújula del Entorno y Circuito 3.º',
        icon: 'compass',
        recipe: { plano_barrio3: 2, testimonio3: 1 },
        description: 'Lee planos del entorno y Mendoza, compara sociedades y sigue circuitos urbano-rurales.'
      },
      lupa_natural3: {
        id: 'lupa_natural3',
        name: 'Lupa de Vida y Salud 3.º',
        icon: 'microscope',
        recipe: { muestra_hoja3: 2, ficha_cuerpo3: 1 },
        description: 'Explora los sistemas digestivo y respiratorio, animales, plantas y tecnologías de cultivo.'
      }
    },
    missions: [
      {
        id: 'amb3_m1',
        order: 1,
        areaId: 'ambiente',
        eje: 'Entorno geográfico',
        ap: 'AP Amb 1',
        pci: 'PCI 3.º · Planos sencillos, mapas mentales y comparación con el mapa de Mendoza',
        title: '1. Plano del Barrio y Mapa de Mendoza',
        narrative: 'Recoge los planos del valle para fabricar la Brújula del Entorno y Circuito 3.º y distingue qué muestra un plano cercano frente al mapa provincial.',
        requiredTool: 'mapa_entorno3',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'plano_barrio3', label: 'Plano del Barrio', clue: 'Un plano representa en detalle calles, acequias, plazas y edificios vistos desde arriba.' },
          { x: 5, z: 8, itemId: 'plano_barrio3', label: 'Plano del Barrio', clue: 'En Mendoza, las acequias y canales llevan el agua de riego a los árboles y cultivos.' },
          { x: -7, z: -7, itemId: 'testimonio3', label: 'Relato de Vecinos', clue: 'El mapa de Mendoza muestra toda la provincia con departamentos, ríos y rutas.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'El plano sirve para ver con detalle tu barrio (la escuela, la plaza y las calles).',
          'El mapa de Mendoza muestra toda la provincia con ríos, departamentos y rutas.'
        ],
        data: {
          passage: 'Guía de observación de 3.º grado: "En la salida por el departamento observamos un plano de la manzana escolar donde aparecen dibujados desde arriba las calles, la plaza verde, la parada del colectivo y el canal de riego. Luego lo comparamos con el mapa de Mendoza, donde se ve toda la provincia completa."',
          literalPrompt: '¿Qué elementos cercanos muestra el plano del barrio mencionado en la guía?',
          evidenceOptions: [
            'Todos los océanos y continentes del mundo',
            'Las calles, la plaza verde, la parada del colectivo y el canal de riego vistos desde arriba',
            'Las estrellas del espacio',
            'Solo nombres de países vecinos'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es la diferencia principal entre un plano del barrio y el mapa de Mendoza?',
          inferentialOptions: [
            'El plano representa con mucho detalle un espacio pequeño y cercano; el mapa representa un territorio amplio como toda la provincia',
            'El mapa solo muestra juguetes y el plano solo animales',
            'Ambos muestran exactamente la misma superficie',
            'El plano no usa referencias ni símbolos'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Diferencia entre plano cercano y mapa provincial comprendida.'
      },
      {
        id: 'amb3_m2',
        order: 2,
        areaId: 'ambiente',
        eje: 'Entorno geográfico',
        ap: 'AP Amb 1',
        pci: 'PCI 3.º · Elementos naturales y humanos del territorio, paisaje y sus usos',
        title: '2. Elementos Naturales y Humanos',
        narrative: 'Recorre el paisaje mendocino y clasifica qué elementos pertenecen a la naturaleza y cuáles construyeron las personas.',
        requiredTool: 'mapa_entorno3',
        beaconPos: { x: -11, z: -6 },
        chestPositions: [
          { x: 10, z: -4, itemId: 'muestra_hoja3', label: 'Muestra de Hoja', clue: 'Montañas, ríos y suelo son naturales; puentes, acequias y rutas son elementos humanos.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Elementos naturales: existen en el paisaje sin intervención de construcción humana (río, montaña, vegetación silvestre).',
          'Elementos humanos: obras o construcciones realizadas por las sociedades (ruta asfaltada, canal de riego, escuela).'
        ],
        data: {
          instruction: 'Clasifica cada elemento observado en el paisaje según su origen:',
          categories: ['Elemento natural', 'Elemento construido por las personas'],
          items: [
            { id: 'enh1', text: 'Río de deshielo que baja desde la montaña', answer: 'Elemento natural' },
            { id: 'enh2', text: 'Canal de riego revestido de cemento para conducir el agua', answer: 'Elemento construido por las personas' },
            { id: 'enh3', text: 'Cordillera rocosa con nieve en las cumbres', answer: 'Elemento natural' },
            { id: 'enh4', text: 'Ruta pavimentada y puente que unen localidades', answer: 'Elemento construido por las personas' },
            { id: 'enh5', text: 'Arbustos silvestres y suelo arenoso del monte', answer: 'Elemento natural' },
            { id: 'enh6', text: 'Edificio escolar y plaza con bancos del barrio', answer: 'Elemento construido por las personas' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Elementos naturales y humanos del entorno identificados.'
      },
      {
        id: 'amb3_m3',
        order: 3,
        areaId: 'ambiente',
        eje: 'Entorno social',
        ap: 'AP Amb 2',
        pci: 'PCI 3.º · Sociedades prehistóricas y coloniales: cambios y continuidades en vida cotidiana',
        title: '3. Cambios y Continuidades en el Tiempo',
        narrative: 'Visita la galería histórica del mundo para comparar formas de vivienda, transporte y vida cotidiana en distintas épocas.',
        requiredTool: 'mapa_entorno3',
        beaconPos: { x: 12, z: 6 },
        chestPositions: [
          { x: -10, z: 5, itemId: 'muestra_hoja3', label: 'Muestra de Hoja', clue: 'Los objetos antiguos y relatos nos muestran cómo vivían las personas antes.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'En sociedades prehistóricas las personas fabricaban puntas de piedra y vivían en cuevas o refugios naturales.',
          'En la época colonial circulaban carretas tiradas por bueyes y las calles se iluminaban con faroles de vela o aceite.',
          'Hoy usamos transporte motorizado y electricidad, aunque conservamos costumbres como reunirse en plazas o compartir comidas.'
        ],
        data: {
          instruction: 'Ubica cada característica social en la época que le corresponde:',
          categories: ['Sociedades prehistóricas', 'Época colonial', 'Continuidad hasta el presente'],
          items: [
            { id: 'ep3a', text: 'Herramientas talladas en piedra y uso del fuego para cocinar y abrigarse', answer: 'Sociedades prehistóricas' },
            { id: 'ep3b', text: 'Viajes largos en carretas y diligencias por caminos de tierra', answer: 'Época colonial' },
            { id: 'ep3c', text: 'Reunirse con vecinos y familias en plazas o espacios públicos para celebrar fiestas', answer: 'Continuidad hasta el presente' },
            { id: 'ep3d', text: 'Vendedores ambulantes coloniales con faroles de vela y agua en barriles', answer: 'Época colonial' },
            { id: 'ep3e', text: 'Cuidado y transmisión de relatos, recetas y tradiciones de abuelos a nietos', answer: 'Continuidad hasta el presente' },
            { id: 'ep3f', text: 'Pinturas rupestres en rocas representando animales del entorno', answer: 'Sociedades prehistóricas' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Cambios y continuidades entre épocas históricas reconocidos.'
      },
      {
        id: 'amb3_m4',
        order: 4,
        areaId: 'ambiente',
        eje: 'Entorno social',
        ap: 'AP Amb 2',
        pci: 'PCI 3.º · Diversidad de orígenes, costumbres, migraciones y desigualdades en el acceso a bienes',
        title: '4. Orígenes, Migraciones y Acceso a Bienes',
        narrative: 'Lee el testimonio del barrio para reconocer la diversidad cultural de las familias y el acceso justo a servicios esenciales.',
        requiredTool: 'mapa_entorno3',
        beaconPos: { x: -12, z: 7 },
        chestPositions: [
          { x: 2, z: -13, itemId: 'ficha_cuerpo3', label: 'Ficha del Cuerpo', clue: 'El agua potable, la salud y la escuela son bienes necesarios para todas las familias.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'En la feria del barrio conviven familias llegadas de distintos pueblos y países que comparten sus comidas y palabras.',
          'Garantizar agua segura y transporte cercano reduce desigualdades entre barrios.'
        ],
        data: {
          passage: 'Crónica de la feria vecinal: "En el barrio conviven familias nacidas en Mendoza junto con otras que migraron desde el norte argentino y países vecinos buscando trabajo. Cada familia aporta recetas, músicas y costumbres distintas. Sin embargo, los vecinos notaron que un sector alejado todavía no tenía cañería de agua potable ni parada de colectivo, y pidieron soluciones a la municipalidad."',
          literalPrompt: '¿Qué necesidad urgente señalaron los vecinos respecto al acceso a bienes en el sector alejado?',
          evidenceOptions: [
            'Faltaba una pista de patinaje de hielo',
            'Un sector aún no contaba con cañería de agua potable ni parada de colectivo',
            'Había demasiadas escuelas abiertas',
            'Sobraban colectivos cada minuto'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué muestra esta crónica sobre las migraciones y la convivencia en el barrio?',
          inferentialOptions: [
            'Que la diversidad de orígenes enriquece la cultura común y exige garantizar servicios básicos iguales para todos',
            'Que las familias migrantes no pueden participar en ferias',
            'Que solo un grupo tiene derecho a las costumbres',
            'Que el agua potable no es necesaria en las ciudades'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Diversidad cultural y acceso equitativo a bienes analizados.'
      },
      {
        id: 'amb3_m5',
        order: 5,
        areaId: 'ambiente',
        eje: 'Espacio urbano y rural',
        ap: 'AP Amb 3',
        pci: 'PCI 3.º · Actores y etapas de actividades agrarias, artesanales, industriales y comerciales',
        title: '5. Del Campo a la Mesa: Circuito del Aceite',
        narrative: 'Ordena las etapas del circuito productivo del olivo mendocino desde el espacio rural hasta su venta en la ciudad.',
        requiredTool: 'mapa_entorno3',
        beaconPos: { x: 4, z: 14 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Todo circuito empieza en el espacio rural con el cultivo y la cosecha de las aceitunas.',
          'Luego en la fábrica o planta se lavan, prensan y envasan en botellas.',
          'Finalmente el transporte las distribuye a los comercios urbanos para las familias.'
        ],
        data: {
          instruction: 'Ordena las etapas del circuito productivo desde el campo (1) hasta la ciudad (5):',
          steps: [
            { id: 'ol3a', text: 'Finca rural: riego de los olivos y cosecha manual o mecánica de las aceitunas.', correctOrder: 1 },
            { id: 'ol3b', text: 'Traslado de la cosecha fresca hacia la fábrica aceitera cercana.', correctOrder: 2 },
            { id: 'ol3c', text: 'Fábrica industrial: lavado, prensado de la fruta y envasado del aceite.', correctOrder: 3 },
            { id: 'ol3d', text: 'Transporte comercial hacia almacenes, mercados y supermercados urbanos.', correctOrder: 4 },
            { id: 'ol3e', text: 'Consumo en los hogares de la ciudad para preparar las comidas.', correctOrder: 5 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Etapas y actores entre el espacio rural y urbano conectados.'
      },
      {
        id: 'amb3_m6',
        order: 6,
        areaId: 'ambiente',
        eje: 'Espacio urbano y rural',
        ap: 'AP Amb 3',
        pci: 'PCI 3.º · Impacto de cambios tecnológicos en el trabajo y resolución democrática de conflictos ambientales',
        title: '6. Tecnología en el Trabajo y Acuerdos',
        narrative: 'Analiza cómo una tecnología transforma el trabajo artesanal y cómo resolver democráticamente un problema ambiental del barrio.',
        requiredTool: 'mapa_entorno3',
        beaconPos: { x: 14, z: -2 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'El riego por goteo y la amasadora eléctrica permiten producir más cuidando el esfuerzo y los recursos.',
          'Resolver conflictos de forma democrática implica dialogar, escuchar propuestas y votar o acordar reglas comunes.'
        ],
        data: {
          passage: 'Informe de taller vecinal: "En la panadería del barrio incorporaron un horno eléctrico con termómetro y una amasadora mecánica. Ahora los panaderos hacen menos esfuerzo físico y controlan mejor la cocción. Al mismo tiempo, para evitar que las bolsas plásticas terminen en la acequia, el centro vecinal convocó a una reunión abierta donde comerciantes y vecinos acordaron usar bolsas de tela reutilizables."',
          literalPrompt: '¿Cómo transformó la nueva tecnología el trabajo en la panadería del informe?',
          evidenceOptions: [
            'Eliminó la necesidad de harina y agua',
            'Redujo el esfuerzo físico de los trabajadores y permitió controlar mejor la cocción',
            'Cerró la panadería para siempre',
            'Aumentó el humo en la calle'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué la solución contra los residuos en la acequia fue democrática?',
          inferentialOptions: [
            'Porque una sola persona impuso multas sin escuchar a nadie',
            'Porque se convocó a una reunión abierta con diálogo y participación para lograr un acuerdo que cuida el ambiente',
            'Porque arrojaron los residuos a otro barrio',
            'Porque prohibieron entrar al centro vecinal'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 160,
        unlockMessage: 'Cambios tecnológicos y resolución democrática analizados.'
      },
      {
        id: 'amb3_m7',
        order: 7,
        areaId: 'ambiente',
        eje: 'Cuidado del cuerpo y la salud',
        ap: 'AP Amb 4',
        pci: 'PCI 3.º · Localización y funciones principales de los sistemas digestivo y respiratorio',
        title: '7. Recorrido Digestivo y Respiratorio',
        narrative: 'Con la Lupa de Vida y Salud 3.º, ordena el camino del alimento en el sistema digestivo y ubica los órganos principales de la respiración.',
        requiredTool: 'lupa_natural3',
        beaconPos: { x: -4, z: 13 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'En la digestión, primero masticamos en la boca y tragamos por el esófago hacia el estómago.',
          'En el intestino delgado se absorben los nutrientes que pasan al cuerpo.',
          'Finalmente los restos no aprovechados avanzan por el intestino grueso para eliminarse.'
        ],
        data: {
          instruction: 'Ordena el recorrido que sigue un alimento por el sistema digestivo desde el ingreso (1) hasta el final (5):',
          steps: [
            { id: 'dg3a', text: 'Boca: los dientes trituran el alimento y la saliva forma el bolo alimenticio.', correctOrder: 1 },
            { id: 'dg3b', text: 'Esófago: conducto muscular que lleva el alimento hacia el estómago.', correctOrder: 2 },
            { id: 'dg3c', text: 'Estómago: mezcla los alimentos con jugos gástricos para deshacerlos.', correctOrder: 3 },
            { id: 'dg3d', text: 'Intestino delgado: absorbe los nutrientes útiles para todo el cuerpo.', correctOrder: 4 },
            { id: 'dg3e', text: 'Intestino grueso: absorbe agua y prepara los desechos para eliminarlos.', correctOrder: 5 }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Órganos y funciones del sistema digestivo ordenados.'
      },
      {
        id: 'amb3_m8',
        order: 8,
        areaId: 'ambiente',
        eje: 'Cuidado del cuerpo y la salud',
        ap: 'AP Amb 4',
        pci: 'PCI 3.º · Órganos respiratorios, hábitos saludables, prevención y consumo responsable de agua segura',
        title: '8. Pulmones Limpios y Agua Segura',
        narrative: 'Clasifica los órganos del sistema respiratorio junto con las acciones de prevención de enfermedades y cuidado del agua segura.',
        requiredTool: 'lupa_natural3',
        beaconPos: { x: -13, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'El aire entra por las fosas nasales, pasa por la tráquea y los bronquios hasta llegar a los pulmones.',
          'Lavar las manos antes de comer, ventilar aulas y vacunarse previenen enfermedades.',
          'Cerrar la canilla al lavarse los dientes y usar agua potable o hervida cuida la salud y el recurso.'
        ],
        data: {
          instruction: 'Clasifica cada elemento del cuidado de la salud y el cuerpo:',
          categories: ['Órgano del sistema respiratorio', 'Prevención e higiene personal', 'Consumo responsable de agua segura'],
          items: [
            { id: 'rs3a', text: 'Fosas nasales y tráquea (filtran, entibian y conducen el aire)', answer: 'Órgano del sistema respiratorio' },
            { id: 'rs3b', text: 'Pulmones (órganos esponjosos donde ingresa el oxígeno)', answer: 'Órgano del sistema respiratorio' },
            { id: 'rs3c', text: 'Lavarse las manos con agua y jabón antes de comer y después de jugar', answer: 'Prevención e higiene personal' },
            { id: 'rs3d', text: 'Hervir el agua o usar agua potabilizada segura para beber', answer: 'Consumo responsable de agua segura' },
            { id: 'rs3e', text: 'Cerrar bien la canilla mientras nos cepillamos los dientes', answer: 'Consumo responsable de agua segura' },
            { id: 'rs3f', text: 'Ventilar las habitaciones y cumplir con el calendario de vacunación', answer: 'Prevención e higiene personal' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Sistema respiratorio, higiene y cuidado del agua validados.'
      },
      {
        id: 'amb3_m9',
        order: 9,
        areaId: 'ambiente',
        eje: 'Seres vivos',
        ap: 'AP Amb 5–6',
        pci: 'PCI 3.º · Características comunes de los seres vivos y clasificación animal según alimentación, reproducción y cubierta',
        title: '9. Fichas de Animales y Adaptaciones',
        narrative: 'Observa las especies del valle cuyano y agrupa los animales según su alimentación, su forma de nacer y sus cubiertas corporales.',
        requiredTool: 'lupa_natural3',
        beaconPos: { x: 10, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Herbívoros comen plantas (guanaco), carnívoros otros animales (cóndor/zorro cazador), omnívoros de todo.',
          'Ovíparos nacen de huevos (aves, tortugas, ranas); vivíparos nacen del vientre materno (mamíferos).',
          'Las cubiertas corporales (pelos, plumas, escamas o caparazón) protegen y ayudan a vivir en cada ambiente.'
        ],
        data: {
          instruction: 'Clasifica cada animal o rasgo según el criterio biológico trabajado:',
          categories: ['Alimentación (Herbívoro / Carnívoro)', 'Reproducción (Ovíparo / Vivíparo)', 'Cubierta corporal y adaptación'],
          items: [
            { id: 'an3a', text: 'Vicuña y mara: se alimentan de pastos y hojas (herbívoros)', answer: 'Alimentación (Herbívoro / Carnívoro)' },
            { id: 'an3b', text: 'Ñandú y tortuga terrestre: ponen huevos en nidos o huecos (ovíparos)', answer: 'Reproducción (Ovíparo / Vivíparo)' },
            { id: 'an3c', text: 'Quirquincho: placas duras en su caparazón que lo protegen en el monte', answer: 'Cubierta corporal y adaptación' },
            { id: 'an3d', text: 'Puma: dientes afilados para alimentarse de otros animales (carnívoro)', answer: 'Alimentación (Herbívoro / Carnívoro)' },
            { id: 'an3e', text: 'Zorro gris: cría en el vientre materno y toma leche al nacer (vivíparo)', answer: 'Reproducción (Ovíparo / Vivíparo)' },
            { id: 'an3f', text: 'Cóndor: plumas amplias para planear y resistir el frío en la altura', answer: 'Cubierta corporal y adaptación' }
          ]
        },
        rewardXp: 160,
        unlockMessage: 'Diversidad animal clasificada por nutrición, reproducción y cubierta.'
      },
      {
        id: 'amb3_m10',
        order: 10,
        areaId: 'ambiente',
        eje: 'Plantas y tecnología',
        ap: 'AP Amb 7',
        pci: 'PCI 3.º · Estructuras y funciones de las plantas, necesidades vitales y tecnologías de cultivo',
        title: '10. Partes de la Planta y Cultivo',
        narrative: 'Recorre la zona de huertas para asociar cada parte de la planta con su función y elegir herramientas tecnológicas adecuadas para cultivar.',
        requiredTool: 'lupa_natural3',
        beaconPos: { x: -9, z: -13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'La raíz fija la planta y absorbe agua/sales; el tallo la sostiene y transporta; las hojas fabrican el alimento con luz.',
          'Las flores dan origen a frutos que guardan las semillas para nuevas plantas.',
          'El riego por goteo o las palas y regaderas ayudan a cuidar la huerta aprovechando bien el agua.'
        ],
        data: {
          instruction: 'Clasifica cada parte vegetal o práctica tecnológica de cultivo:',
          categories: ['Raíz, tallo y hojas', 'Flores, frutos y semillas', 'Tecnología para cultivar y cuidar'],
          items: [
            { id: 'pl3a', text: 'Raíz: sujeta la planta al suelo y absorbe agua del terreno', answer: 'Raíz, tallo y hojas' },
            { id: 'pl3b', text: 'Semilla protegida dentro del fruto para originar otra planta', answer: 'Flores, frutos y semillas' },
            { id: 'pl3c', text: 'Sistema de riego por goteo que entrega agua justa junto a cada raíz', answer: 'Tecnología para cultivar y cuidar' },
            { id: 'pl3d', text: 'Hojas verdes que captan la luz del Sol para alimentar a la planta', answer: 'Raíz, tallo y hojas' },
            { id: 'pl3e', text: 'Invernadero de plástico o vidrio para proteger almácigos de las heladas', answer: 'Tecnología para cultivar y cuidar' },
            { id: 'pl3f', text: 'Flor que atrae insectos y luego se transforma en fruto', answer: 'Flores, frutos y semillas' }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ambiente, Cultura y Tecnología de 3.º grado!'
      }
    ]
  }
];
