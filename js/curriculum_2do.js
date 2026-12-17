/**
 * ICEICRAFT - Matriz Curricular 2.º Grado (AP 2026 + PCI 2.º Tramo del 1.º Ciclo)
 * 3 Áreas curriculares (Lengua; Matemática; Ambiente, Cultura y Tecnología) × 10 desafíos (30 desafíos totales).
 */

export const WORLDS_2DO = [
  {
    id: 'matematica',
    gradeId: '2do',
    name: 'Matemática',
    worldTitle: 'Valle del 1.000 y las Tablas Iniciales',
    subtitle: 'Números hasta 1.000, billetes $100/$10/$1, tablas del 2, 3, 4, 5 y 10, repartos, croquis, tiempo y azar',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0xa6deff,
      fogColor: 0xa6deff,
      groundTop: '#70c66e',
      groundSide: '#8c694b',
      rock: '#8a96a3',
      accentBlock: '#f59e0b',
      water: '#2b9cd0',
      treeLeaf: '#4ca650',
      treeTrunk: '#754e2e',
      seed: 2001
    },
    toolCatalog: {
      tablero_mil2: {
        id: 'tablero_mil2',
        name: 'Tablero del 1.000 y Billetes 2.º',
        icon: 'calculator',
        recipe: { ficha_cien2: 2, moneda_diez2: 1 },
        description: 'Lee y ordena hasta 1.000, arma precios con $100/$10/$1, usa tablas 2, 3, 4, 5, 10 y repartos.'
      },
      plano_calendario2: {
        id: 'plano_calendario2',
        name: 'Plano, Regla y Calendario 2.º',
        icon: 'ruler',
        recipe: { ficha_figura2: 2, calendario2: 1 },
        description: 'Lee croquis, distingue figuras/cuerpos, compara medidas, usa semanas/meses y gráficos.'
      }
    },
    missions: [
      {
        id: 'mat2_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 1–3',
        pci: 'PCI 2.º tramo · Números hasta 1.000, series de 10/20/50/100 y billetes de $100, $10 y $1',
        title: '1. Mercado del 1.000 y Billetes',
        narrative: 'Junta las fichas del pueblo para armar el Tablero del 1.000 y Billetes 2.º, completa series y calcula precios con cienes, dieces y unos.',
        requiredTool: 'tablero_mil2',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'ficha_cien2', label: 'Ficha de Cienes', clue: 'De 100 en 100 hasta 1.000: 100, 200, 300, 400, 500, 600, 700, 800, 900, 1.000.' },
          { x: 4, z: 9, itemId: 'ficha_cien2', label: 'Ficha de Cienes', clue: 'De 50 en 50: 250, 300, 350, 400, 450.' },
          { x: -7, z: -8, itemId: 'moneda_diez2', label: 'Billete de $10', clue: '3 billetes de $100 + 4 de $10 + 6 monedas de $1 = $346.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'En la serie de 50 en 50 después de 350 sigue 400.',
          'Con 5 billetes de $100, 3 de $10 y 8 monedas de $1 se forma 538.',
          'En la serie descendente de 100 en 100 desde 900: 900, 800, 700.'
        ],
        data: {
          inputs: [
            { id: 'n2a', label: 'Completa la serie de 50 en 50: 250, 300, 350, ...', unit: '', answer: 400 },
            { id: 'n2b', label: 'Forma el número: 5 billetes de $100 + 3 de $10 + 8 monedas de $1', unit: '$', answer: 538 },
            { id: 'n2c', label: 'Completa la serie de 20 en 20: 120, 140, 160, ...', unit: '', answer: 180 }
          ],
          pick: {
            prompt: '¿Cómo se descompone el número 742 usando cienes, dieces y unos?',
            options: [
              '700 + 40 + 2',
              '70 + 40 + 2',
              '7 + 4 + 2',
              '200 + 40 + 7'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Numeración hasta 1.000 y billetes verificados.'
      },
      {
        id: 'mat2_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 4',
        pci: 'PCI 2.º tramo · Filas y columnas, tablas del 2, 3, 4, 5 y 10 y propiedad conmutativa',
        title: '2. Puente de Filas y Columnas',
        narrative: 'Recoge las piezas del valle para fabricar el Plano, Regla y Calendario 2.º, completa los 6 bloques del puente y calcula arreglos rectangulares con tablas del 2, 3, 4, 5 y 10.',
        requiredTool: 'plano_calendario2',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -10, z: -8 },
        chestPositions: [
          { x: -10, z: 6, itemId: 'ficha_figura2', label: 'Ficha de Figura', clue: '4 filas con 5 baldosas cada una: 5 + 5 + 5 + 5 = 4 × 5 = 20.' },
          { x: 10, z: 5, itemId: 'ficha_figura2', label: 'Ficha de Figura', clue: 'Propiedad conmutativa: 3 × 5 da el mismo resultado que 5 × 3 (15).' },
          { x: 11, z: -4, itemId: 'calendario2', label: 'Hoja de Calendario', clue: 'Una semana tiene 7 días y un año tiene 12 meses.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'En 4 filas de 5 ladrillos cada una hay 4 × 5 = 20 ladrillos.',
          'En 6 paquetes de 10 semillas cada uno hay 6 × 10 = 60 semillas.',
          '3 filas de 4 plantas: 3 × 4 = 12 plantas (igual que 4 × 3).'
        ],
        data: {
          inputs: [
            { id: 'f2a', label: 'Un piso tiene 4 filas con 5 baldosas en cada fila (4 × 5). ¿Cuántas baldosas son?', unit: 'baldosas', answer: 20 },
            { id: 'f2b', label: 'Juntamos 6 cajas con 10 lápices cada una (6 × 10). ¿Cuántos lápices hay?', unit: 'lápices', answer: 60 },
            { id: 'f2c', label: 'En una huerta hay 3 hileras de 4 lechugas (3 × 4). ¿Cuántas lechugas son?', unit: 'lechugas', answer: 12 }
          ],
          pick: {
            prompt: 'Si cambias el orden de los números en 2 × 5 y haces 5 × 2, ¿qué sucede con el resultado?',
            options: [
              'Sigue dando 10 porque el orden de los factores no cambia el producto',
              'Cambia a 25',
              'Se vuelve menor que 5',
              'Se suma 2 + 5 = 7'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente construido y multiplicación por filas y columnas dominada.'
      },
      {
        id: 'mat2_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 5–6',
        pci: 'PCI 2.º tramo · Cálculo mental, dobles, mitades, cienes más unos y problemas de suma y resta',
        title: '3. Cálculo Mental y Problemas hasta 1.000',
        narrative: 'Usa sumas memorizadas de cienes más unos, dobles, mitades y restas de números redondos para resolver encargos del taller.',
        requiredTool: 'tablero_mil2',
        beaconPos: { x: 12, z: 7 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Cienes más unos: 400 + 35 = 435.',
          'La mitad de 100 es 50; el doble de 250 es 500.',
          'Si necesitas 600 ladrillos y ya juntaste 450: 600 − 450 = 150.'
        ],
        data: {
          inputs: [
            { id: 'cm2a', label: 'Calcula mentalmente: 400 + 35', unit: '', answer: 435 },
            { id: 'cm2b', label: 'Calcula el doble de 150 (150 + 150)', unit: '', answer: 300 },
            { id: 'cm2c', label: 'Necesitamos 600 bloques y ya tenemos 450. ¿Cuántos faltan?', unit: 'bloques', answer: 150 }
          ],
          pick: {
            prompt: '¿Cuál es la mitad exacta de 80?',
            options: ['40', '20', '160', '30'],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Cálculos mentales y problemas hasta 1.000 resueltos.'
      },
      {
        id: 'mat2_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 4',
        pci: 'PCI 2.º tramo · Tablas proporcionales del 2, 3, 4, 5 y 10',
        title: '4. Tablas del 2, 4, 5 y 10 en el Almacén',
        narrative: 'Completa las tablas de cantidades iguales con paquetes de 4 y 5 elementos y reconoce cuándo una cuenta tiene un agregado fijo.',
        requiredTool: 'tablero_mil2',
        beaconPos: { x: -13, z: 7 },
        chestPositions: [],
        challengeType: 'proportion_table',
        hints: [
          'Tabla del 5: 1 mano = 5 dedos, 2 manos = 10, 4 manos = 20, 6 manos = 30.',
          'Tabla del 4: 1 auto = 4 ruedas, 3 autos = 12 ruedas, 5 autos = 20 ruedas.',
          'Si hay que pagar un monto fijo de $50 aparte, no crece al doble.'
        ],
        data: {
          directTable: {
            title: 'Paquetes de 5 figuritas cada uno (Tabla del 5)',
            xLabel: 'Paquetes',
            yLabel: 'Figuritas',
            rows: [
              { x: 1, y: 5, editable: false },
              { x: 2, y: 10, editable: false },
              { x: 4, editable: true, answer: 20 },
              { x: 6, editable: true, answer: 30 }
            ]
          },
          inverseTable: {
            title: 'Autos de juguete con 4 ruedas cada uno (Tabla del 4)',
            xLabel: 'Autos',
            yLabel: 'Ruedas',
            rows: [
              { x: 1, y: 4, editable: false },
              { x: 3, editable: true, answer: 12 },
              { x: 5, editable: true, answer: 20 }
            ]
          },
          nonProportionalPick: {
            prompt: '¿Cuál de estas situaciones NO crece multiplicando por la misma cantidad?',
            options: [
              'Comprar sobres a $100 cada uno más $50 fijos de bolsa',
              'Contar 2 medias por cada par',
              'Contar 3 ruedas por cada triciclo',
              'Contar 10 lápices por cada caja cerrada'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 160,
        unlockMessage: 'Tablas del 2, 3, 4, 5 y 10 aplicadas correctamente.'
      },
      {
        id: 'mat2_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 7',
        pci: 'PCI 2.º tramo · Repartos equitativos y no equitativos por conteo y restas sucesivas',
        title: '5. Repartos por Conteo y Restas Sucesivas',
        narrative: 'Distribuye semillas y herramientas entre vecinos quitando la misma cantidad en cada ronda para ver cuántos grupos armas y si sobra algo.',
        requiredTool: 'tablero_mil2',
        beaconPos: { x: 2, z: 14 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Si tienes 24 semillas y das 4 en cada maceta (24 − 4 − 4 − 4 − 4 − 4 − 4 = 0), alcanzan para 6 macetas.',
          'Si repartes 15 caramelos en 3 bolsitas iguales, van 5 en cada una.',
          'Si repartes 17 semillas dando 5 a cada una de 3 personas (5 + 5 + 5 = 15), sobran 2.'
        ],
        data: {
          inputs: [
            { id: 'rs2a', label: 'Tienes 24 semillas y pones 4 en cada maceta. ¿Cuántas macetas completas?', unit: 'macetas', answer: 6 },
            { id: 'rs2b', label: 'Repartes 15 fichas en 3 cajas por igual. ¿Cuántas van en cada caja?', unit: 'fichas', answer: 5 },
            { id: 'rs2c', label: 'Repartes 17 frutas en 3 bolsas poniendo 5 en cada una (15 en total). ¿Cuántas sobran?', unit: 'frutas', answer: 2 }
          ],
          pick: {
            prompt: 'Para saber cuántas bolsitas de 10 caramelos armamos con 40 caramelos usando restas sucesivas, ¿qué hacemos?',
            options: [
              'Restar 10 cuatro veces (40 − 10 − 10 − 10 − 10 = 0) y obtener 4 bolsitas',
              'Sumar 40 + 10 = 50',
              'Restar 1 una sola vez',
              'Dejar los 40 en una sola bolsa'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Repartos mediante conteo y restas sucesivas resueltos.'
      },
      {
        id: 'mat2_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 8',
        pci: 'PCI 2.º tramo · Posiciones en el espacio, construcción e interpretación de recorridos en planos',
        title: '6. Recorrido por el Plano del Barrio',
        narrative: 'Usa el Plano, Regla y Calendario 2.º para ordenar las instrucciones del recorrido desde la plaza hasta la panadería.',
        requiredTool: 'plano_calendario2',
        beaconPos: { x: 14, z: -9 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'El recorrido inicia en el centro de la plaza.',
          'Luego dobla hacia la calle de la biblioteca, cruza la esquina de la fuente y llega a la panadería.'
        ],
        data: {
          instruction: 'Ordena los pasos del plano desde el inicio (1) hasta la llegada (4):',
          steps: [
            { id: 'pl2a', text: 'Partir desde el cartel central de la plaza.', correctOrder: 1 },
            { id: 'pl2b', text: 'Avanzar dos cuadras derecho dejando la biblioteca a la izquierda.', correctOrder: 2 },
            { id: 'pl2c', text: 'Girar a la derecha en la esquina donde está la fuente de piedra.', correctOrder: 3 },
            { id: 'pl2d', text: 'Entrar a la panadería que queda frente a la escuela.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Recorrido sobre plano interpretado.'
      },
      {
        id: 'mat2_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 9–10',
        pci: 'PCI 2.º tramo · Figuras planas (bordes rectos/curvos, lados, vértices, regla) y cuerpos (forma y caras)',
        title: '7. Figuras con Regla y Cuerpos por sus Caras',
        narrative: 'Revisa las piezas de la carpintería identificando lados, vértices, bordes curvos y la cantidad de caras de distintos cuerpos.',
        requiredTool: 'plano_calendario2',
        beaconPos: { x: -4, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Las figuras planas tienen lados rectos (que se trazan con regla) o bordes curvos, y vértices donde se unen dos lados.',
          'Los cuerpos geométricos tienen forma tridimensional y caras planas o curvas (como cubo, cilindro, esfera).'
        ],
        data: {
          instruction: 'Clasifica cada descripción de figura o cuerpo:',
          categories: ['Figura plana (lados, vértices, regla)', 'Figura de borde curvo', 'Cuerpo geométrico (forma y caras)'],
          items: [
            { id: 'fg2a', text: 'Figura plana de 4 lados rectos dibujada apoyando la regla', answer: 'Figura plana (lados, vértices, regla)' },
            { id: 'fg2b', text: 'Círculo o anillo con borde curvo sin vértices', answer: 'Figura de borde curvo' },
            { id: 'fg2c', text: 'Cubo o caja con 6 caras planas cuadradas', answer: 'Cuerpo geométrico (forma y caras)' },
            { id: 'fg2d', text: 'Figura plana de 3 lados rectos y 3 vértices (puntas)', answer: 'Figura plana (lados, vértices, regla)' },
            { id: 'fg2e', text: 'Cilindro (lata) con 2 caras planas redondas y 1 cara curva', answer: 'Cuerpo geométrico (forma y caras)' },
            { id: 'fg2f', text: 'Cono (bonete) con 1 base redonda y una punta', answer: 'Cuerpo geométrico (forma y caras)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Figuras y cuerpos clasificados por bordes y caras.'
      },
      {
        id: 'mat2_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 11–12',
        pci: 'PCI 2.º tramo · Comparación de longitudes, pesos y capacidades; días, semanas y meses del año',
        title: '8. Comparación de Medidas y Calendario',
        narrative: 'Ordena objetos comparando su longitud, peso o capacidad sin instrumentos numéricos y organiza las fechas usando semanas y meses.',
        requiredTool: 'plano_calendario2',
        beaconPos: { x: -14, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Longitud, peso y capacidad pueden compararse ordenando del menor al mayor.',
          'En 2.º grado medimos el tiempo con días de la semana, semanas (7 días) y meses del año (12 meses).'
        ],
        data: {
          instruction: 'Agrupa cada situación según corresponda a medición o calendario:',
          categories: ['Comparar largo, peso o capacidad', 'Días, semanas y meses del año'],
          items: [
            { id: 'md2a', text: 'Ordenar tres cintas desde la más corta hasta la más larga', answer: 'Comparar largo, peso o capacidad' },
            { id: 'md2b', text: 'Contar que 2 semanas completas tienen 14 días (7 + 7)', answer: 'Días, semanas y meses del año' },
            { id: 'md2c', text: 'Comprobar en una balanza de platillos qué paquete pesa menos', answer: 'Comparar largo, peso o capacidad' },
            { id: 'md2d', text: 'Ubicar el mes de agosto después de julio y antes de septiembre', answer: 'Días, semanas y meses del año' },
            { id: 'md2e', text: 'Ordenar una cuchara, una taza y un balde según cuánta agua entra', answer: 'Comparar largo, peso o capacidad' },
            { id: 'md2f', text: 'Recordar que el año escolar se organiza en 12 meses de enero a diciembre', answer: 'Días, semanas y meses del año' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Comparación de medidas y calendario dominados.'
      },
      {
        id: 'mat2_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Estadística',
        ap: 'AP Mat 13',
        pci: 'PCI 2.º tramo · Interpretación de tablas, gráficos de barras y pictogramas',
        title: '9. Pictograma de Frutas Preferidas',
        narrative: 'Lee los datos de la encuesta de 2.º grado presentada en tabla y calcula totales y comparaciones hasta 1.000.',
        requiredTool: 'plano_calendario2',
        beaconPos: { x: 10, z: 12 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Datos del pictograma: Manzanas = 35 votos · Bananas = 50 votos · Naranjas = 25 votos.',
          'Total de votos sumando las tres frutas: 35 + 50 + 25 = 110.',
          'Diferencia entre la más votada (50) y la menos votada (25): 50 − 25 = 25.'
        ],
        data: {
          inputs: [
            { id: 'pg2a', label: 'Encuesta: Manzanas 35 · Bananas 50 · Naranjas 25. ¿Cuántos votos hubo en total?', unit: 'votos', answer: 110 },
            { id: 'pg2b', label: '¿Cuántos votos sacó la fruta preferida (Bananas)?', unit: 'votos', answer: 50 },
            { id: 'pg2c', label: '¿Cuántos votos más tuvo Bananas (50) que Naranjas (25)?', unit: 'votos', answer: 25 }
          ],
          pick: {
            prompt: 'Según la tabla (Manzanas 35, Bananas 50, Naranjas 25), ¿qué fruta tuvo menos votos?',
            options: [
              'Naranjas (25 votos)',
              'Bananas (50 votos)',
              'Manzanas (35 votos)',
              'Todas tuvieron igual'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Tablas y pictogramas interpretados.'
      },
      {
        id: 'mat2_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Probabilidad',
        ap: 'AP Mat 14',
        pci: 'PCI 2.º tramo · Sucesos imposibles, seguros y poco posibles',
        title: '10. Bolsa de Fichas: Seguro, Poco Posible o Imposible',
        narrative: 'Antes de sacar una ficha sin mirar, predice si el resultado es seguro, poco posible o imposible.',
        requiredTool: 'plano_calendario2',
        beaconPos: { x: -9, z: -13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Seguro: siempre va a pasar porque no hay otra opción.',
          'Poco posible: hay muy poquitas chances frente a muchas otras opciones.',
          'Imposible: no puede pasar nunca.'
        ],
        data: {
          instruction: 'Clasifica cada situación de azar:',
          categories: ['Seguro', 'Poco posible', 'Imposible'],
          items: [
            { id: 'pr2a', text: 'Sacar una ficha roja de una bolsa que solo tiene fichas rojas', answer: 'Seguro' },
            { id: 'pr2b', text: 'Sacar la única ficha verde de una caja con 20 fichas azules y 1 verde', answer: 'Poco posible' },
            { id: 'pr2c', text: 'Sacar un número 9 tirando un dado común del 1 al 6', answer: 'Imposible' },
            { id: 'pr2d', text: 'Que después del día lunes venga el día martes', answer: 'Seguro' },
            { id: 'pr2e', text: 'Sacar un caramelo de frutilla de un frasco que solo tiene de limón', answer: 'Imposible' },
            { id: 'pr2f', text: 'Ganar un sorteo donde hay 1 número tuyo y 49 de otros', answer: 'Poco posible' }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 2.º grado!'
      }
    ]
  },
  {
    id: 'lengua',
    gradeId: '2do',
    name: 'Lengua',
    worldTitle: 'Plaza de Relatos, Adivinanzas y Oraciones',
    subtitle: 'Oralidad, consignas, lectura comprensiva, vocabulario, textos expositivos, escritura y literatura',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xcbe8ff,
      fogColor: 0xcbe8ff,
      groundTop: '#60b880',
      groundSide: '#816149',
      rock: '#92a0ad',
      accentBlock: '#2563eb',
      water: '#38bdf8',
      treeLeaf: '#369964',
      treeTrunk: '#654739',
      seed: 2002
    },
    toolCatalog: {
      pluma_relatos2: {
        id: 'pluma_relatos2',
        name: 'Pluma de Relatos y Pistas 2.º',
        icon: 'feather',
        recipe: { hoja_relato2: 2, tintero_azul2: 1 },
        description: 'Comprende relatos, consignas, fichas expositivas breves y palabras en contexto.'
      },
      caja_palabras2: {
        id: 'caja_palabras2',
        name: 'Caja de Oraciones y Sinónimos 2.º',
        icon: 'book',
        recipe: { tarjeta_oracion2: 2, sello_punto2: 1 },
        description: 'Lee con pausa en el punto, escribe oraciones completas y usa sustantivos, adjetivos, verbos y sinónimos.'
      }
    },
    missions: [
      {
        id: 'len2_m1',
        order: 1,
        areaId: 'lengua',
        eje: 'Oralidad y consignas',
        ap: 'AP Lengua 1–2',
        pci: 'PCI 2.º tramo · Escucha comprensiva, ejecución de instrucciones y narración oral',
        title: '1. Instrucciones del Sendero',
        narrative: 'Junta las hojas del parque para armar la Pluma de Relatos y Pistas 2.º y comprende la consigna de varios pasos para ayudar al guardaparque.',
        requiredTool: 'pluma_relatos2',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'hoja_relato2', label: 'Hoja de Relato', clue: 'Presta atención al orden de cada paso en una consigna.' },
          { x: 5, z: 8, itemId: 'hoja_relato2', label: 'Hoja de Relato', clue: 'Cuando narras una experiencia, cuenta qué pasó primero y qué pasó después.' },
          { x: -8, z: -6, itemId: 'tintero_azul2', label: 'Tintero Azul', clue: 'Preguntar cuando algo no se entiende ayuda a trabajar mejor.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'El guardaparque pidió juntar hojas secas, guardarlas en la bolsa verde y avisar al terminar.',
          'Seguir las instrucciones en orden evita errores.'
        ],
        data: {
          passage: 'Consigna del guardaparque: "Primero junten diez hojas secas del sendero, después guárdenlas en la bolsa de tela verde y, por último, toquen la campana para contarles a sus compañeros qué árboles encontraron."',
          literalPrompt: '¿Qué hay que hacer inmediatamente después de juntar diez hojas secas?',
          evidenceOptions: [
            'Tirarlas al río',
            'Guardarlas en la bolsa de tela verde',
            'Pintarlas de rojo',
            'Dejarlas en el techo'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Para qué les pide tocar la campana al final?',
          inferentialOptions: [
            'Para compartir oralmente con sus compañeros qué árboles encontraron',
            'Para irse sin avisar',
            'Para romper las hojas',
            'Para no hablar con nadie'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Consigna oral de varios pasos comprendida.'
      },
      {
        id: 'len2_m2',
        order: 2,
        areaId: 'lengua',
        eje: 'Lectura y vocabulario',
        ap: 'AP Lengua 3–4',
        pci: 'PCI 2.º tramo · Lectura comprensiva y significado de palabras desconocidas en contexto',
        title: '2. Palabras Nuevas en el Relato',
        narrative: 'Lee una breve historia de aventuras y usa las pistas de la oración para deducir qué significa una palabra desconocida.',
        requiredTool: 'pluma_relatos2',
        beaconPos: { x: -10, z: -8 },
        chestPositions: [
          { x: 11, z: -4, itemId: 'tarjeta_oracion2', label: 'Tarjeta de Oración', clue: 'Lee la frase completa para descubrir qué significa la palabra resaltada.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'La mochila quedó "empapada" después de caer adentro del arroyo con agua.',
          'Si algo cae en el agua y chorrea gotas, "empapada" significa completamente mojada.'
        ],
        data: {
          passage: 'Relato corto: "Al cruzar las piedras del arroyo, a Pedro se le resbaló la mochila y cayó al agua. Cuando la sacó, la tela estaba empapada y chorreaba gotitas, así que la colgó al sol para que se secara."',
          literalPrompt: '¿Qué hizo Pedro después de sacar la mochila del agua?',
          evidenceOptions: [
            'La guardó en el bolsillo',
            'La colgó al sol para que se secara',
            'La tiró más lejos',
            'La pintó de azul'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: 'Según la historia, ¿qué significa la palabra "empapada"?',
          inferentialOptions: [
            'Muy seca y liviana',
            'Completamente mojada o llena de agua',
            'Muy dura como una piedra',
            'De color amarillo'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Lectura comprensiva y vocabulario en contexto logrados.'
      },
      {
        id: 'len2_m3',
        order: 3,
        areaId: 'lengua',
        eje: 'Textos expositivos',
        ap: 'AP Lengua 5',
        pci: 'PCI 2.º tramo · Identificación del tema central de un texto expositivo breve',
        title: '3. Ficha Ilustrada del Hornero',
        narrative: 'Consulta la ficha informativa de la biblioteca del valle y reconoce cuál es el tema principal que explica el texto.',
        requiredTool: 'pluma_relatos2',
        beaconPos: { x: 12, z: 5 },
        chestPositions: [
          { x: -11, z: 4, itemId: 'tarjeta_oracion2', label: 'Tarjeta de Oración', clue: 'Los textos expositivos cuentan datos reales sobre un tema.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Toda la ficha habla de cómo el pájaro hornero construye su nido de barro con forma de horno.',
          'Ese es el tema central del texto.'
        ],
        data: {
          passage: 'Nota breve de enciclopedia: "El hornero es un ave pequeña que construye su nido con barro, paja y ramitas sobre ramas altas o postes. Le da forma redonda como un horno de barro y deja una entrada curva que protege a sus pichones del viento y la lluvia."',
          literalPrompt: '¿Con qué materiales fabrica su nido el hornero según la ficha?',
          evidenceOptions: [
            'Con ladrillos de hierro y vidrio',
            'Con barro, paja y ramitas',
            'Con hojas de papel',
            'Con piedras de colores'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿De qué trata principalmente este texto expositivo breve?',
          inferentialOptions: [
            'De cómo prepara pizzas un panadero',
            'De cómo construye su nido el hornero para proteger a sus crías',
            'De la lluvia en invierno',
            'De los peces del río'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Tema central de texto expositivo breve identificado.'
      },
      {
        id: 'len2_m4',
        order: 4,
        areaId: 'lengua',
        eje: 'Literatura oral',
        ap: 'AP Lengua 6',
        pci: 'PCI 2.º tramo · Poesías, coplas, adivinanzas, trabalenguas y retahílas',
        title: '4. Coplas, Rimas y Adivinanzas',
        narrative: 'Explora los textos populares de la plaza y clasifica si cada fragmento es una adivinanza, una copla con rima o un trabalenguas.',
        requiredTool: 'pluma_relatos2',
        beaconPos: { x: -12, z: 7 },
        chestPositions: [
          { x: 3, z: -13, itemId: 'sello_punto2', label: 'Sello de Punto', clue: 'El punto marca una pausa al final de cada oración.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'La adivinanza describe pistas para descubrir de qué objeto o animal se trata.',
          'La copla es un verso cortito con ritmo y rima.',
          'El trabalenguas repite sonidos parecidos para jugar al leer rápido.'
        ],
        data: {
          instruction: 'Clasifica cada juego de palabras tradicional:',
          categories: ['Adivinanza', 'Copla / Poesía con rima', 'Trabalenguas'],
          items: [
            { id: 'lo2a', text: 'Blanca por dentro, verde por fuera; si quieres que te lo diga, espera.', answer: 'Adivinanza' },
            { id: 'lo2b', text: 'Tres tristes tigres tragaban trigo en un trigal.', answer: 'Trabalenguas' },
            { id: 'lo2c', text: 'En la rama de un ciruelo / cantaba alegre un zorzal, / mirando el azul del cielo / y las aguas del canal.', answer: 'Copla / Poesía con rima' },
            { id: 'lo2d', text: 'Tiene hojas y no es planta, tiene lomo y no es caballo; te cuenta lindas historias.', answer: 'Adivinanza' },
            { id: 'lo2e', text: 'Pablito clavó un clavito en la calva de un calvito.', answer: 'Trabalenguas' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Adivinanzas, coplas y trabalenguas clasificados.'
      },
      {
        id: 'len2_m5',
        order: 5,
        areaId: 'lengua',
        eje: 'Lectura y escritura',
        ap: 'AP Lengua 7–8',
        pci: 'PCI 2.º tramo · Pausa del punto, mayúsculas, espacios y escritura de oraciones completas',
        title: '5. Puntos, Mayúsculas y Oraciones Claras',
        narrative: 'Usa la Caja de Oraciones y Sinónimos 2.º para revisar carteles cortos y detectar qué oración respeta espacios, mayúscula, punto y letras completas.',
        requiredTool: 'caja_palabras2',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Una oración bien escrita separa todas las palabras con espacios, empieza con mayúscula y termina en punto.',
          'Si las palabras están pegadas o falta alguna letra, hay que revisarla.'
        ],
        data: {
          instruction: 'Revisa estos carteles del pueblo y sepáralos entre bien escritos y los que necesitan corrección:',
          categories: ['Oración completa y bien puntuada', 'Falta revisar (palabras pegadas, falta letra o punto)'],
          items: [
            { id: 'or2a', text: 'La tortuga camina lento por el jardín.', answer: 'Oración completa y bien puntuada' },
            { id: 'or2b', text: 'Elperrocorrióporelcaminosinpausa', answer: 'Falta revisar (palabras pegadas, falta letra o punto)' },
            { id: 'or2c', text: 'El viento mueve las hojas del árbol.', answer: 'Oración completa y bien puntuada' },
            { id: 'or2d', text: 'mi aigo jua en la pla', answer: 'Falta revisar (palabras pegadas, falta letra o punto)' },
            { id: 'or2e', text: 'Hoy plantamos semillas nuevas en la huerta.', answer: 'Oración completa y bien puntuada' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Pausa del punto, espacios y escritura de oraciones revisadas.'
      },
      {
        id: 'len2_m6',
        order: 6,
        areaId: 'lengua',
        eje: 'Escritura de narraciones',
        ap: 'AP Lengua 9',
        pci: 'PCI 2.º tramo · Planificar qué comunicar, a quién y con qué propósito; revisión colectiva',
        title: '6. Planificamos un Mensaje de Exploración',
        narrative: 'Antes de escribir una nota de hallazgo para otro curso, ordena los pasos para planificar, escribir y revisar si el mensaje se entiende.',
        requiredTool: 'caja_palabras2',
        beaconPos: { x: 14, z: -3 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Primero pensamos qué queremos contar, a quién se lo enviamos y para qué.',
          'Después escribimos las oraciones y al final leemos para revisar que no falten letras ni puntos.'
        ],
        data: {
          instruction: 'Ordena los pasos para escribir un breve relato de exploración (1 al 4):',
          steps: [
            { id: 'pe2a', text: 'Pensar qué descubrimos, para quién escribimos la nota y con qué propósito.', correctOrder: 1 },
            { id: 'pe2b', text: 'Escribir las oraciones contando el paseo con inicio y final claros.', correctOrder: 2 },
            { id: 'pe2c', text: 'Leer el borrador para revisar que no falten letras, espacios ni el punto final.', correctOrder: 3 },
            { id: 'pe2d', text: 'Compartir el relato limpio en la cartelera de 2.º grado.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Planificación y revisión de narración breve logradas.'
      },
      {
        id: 'len2_m7',
        order: 7,
        areaId: 'lengua',
        eje: 'Lectura y renarración',
        ap: 'AP Lengua 1, 3',
        pci: 'PCI 2.º tramo · Renarración ordenada de fábulas y narraciones breves',
        title: '7. Orden de la Fábula del León y el Ratón',
        narrative: 'Reconstruye en orden la fábula escuchada para poder volver a contarla en clase.',
        requiredTool: 'pluma_relatos2',
        beaconPos: { x: -4, z: 13 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Al comienzo el ratón despierta sin querer al león y este lo perdona.',
          'Después el león cae en una red de cazadores y el pequeño ratón roe las cuerdas para liberarlo.'
        ],
        data: {
          instruction: 'Ordena las escenas de la fábula desde el inicio (1) hasta el final (4):',
          steps: [
            { id: 'lr2a', text: 'Un pequeño ratón despertó al león dormido y le pidió que lo dejara ir.', correctOrder: 1 },
            { id: 'lr2b', text: 'El león tuvo bondad y soltó al ratón sin hacerle daño.', correctOrder: 2 },
            { id: 'lr2c', text: 'Días más tarde, el león quedó atrapado en una red de cuerdas.', correctOrder: 3 },
            { id: 'lr2d', text: 'El ratón mordió la red con sus dientes y liberó a su amigo león.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Fábula reconstruida y lista para renarrar.'
      },
      {
        id: 'len2_m8',
        order: 8,
        areaId: 'lengua',
        eje: 'Reflexión sobre el lenguaje',
        ap: 'AP Lengua 10',
        pci: 'PCI 2.º tramo · Sustantivos (nombran), adjetivos (califican), verbos (acciones) y familias de palabras',
        title: '8. Clasificador de Sustantivos, Adjetivos y Verbos',
        narrative: 'Abre la Caja de Oraciones y Sinónimos 2.º para ordenar palabras del inventario según lo que expresan.',
        requiredTool: 'caja_palabras2',
        beaconPos: { x: -13, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Sustantivos nombran cosas, personas o lugares (puente, zorro).',
          'Adjetivos describen cómo son (suave, brillante).',
          'Verbos indican acciones (corre, salta, dibuja).',
          'Familia de palabras comparte la misma raíz (mar, marino, marinero).'
        ],
        data: {
          instruction: 'Clasifica cada palabra o grupo del inventario:',
          categories: ['Sustantivo (nombra)', 'Adjetivo (cómo es)', 'Verbo (acción)', 'Familia de palabras'],
          items: [
            { id: 'sa2a', text: 'montaña / mochila', answer: 'Sustantivo (nombra)' },
            { id: 'sa2b', text: 'brillante / tibio', answer: 'Adjetivo (cómo es)' },
            { id: 'sa2c', text: 'camina / construye', answer: 'Verbo (acción)' },
            { id: 'sa2d', text: 'mar, marino, marinero', answer: 'Familia de palabras' },
            { id: 'sa2e', text: 'dulce / antiguo', answer: 'Adjetivo (cómo es)' },
            { id: 'sa2f', text: 'escribe / escucha', answer: 'Verbo (acción)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Sustantivos, adjetivos, verbos y familias clasificados.'
      },
      {
        id: 'len2_m9',
        order: 9,
        areaId: 'lengua',
        eje: 'Reflexión sobre el lenguaje',
        ap: 'AP Lengua 10',
        pci: 'PCI 2.º tramo · Sinónimos (significado parecido) y antónimos (significado opuesto)',
        title: '9. Parejas de Sinónimos y Antónimos',
        narrative: 'Conecta las parejas de palabras para saber cuáles significan casi lo mismo y cuáles significan lo contrario.',
        requiredTool: 'caja_palabras2',
        beaconPos: { x: 9, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Sinónimos tienen significado parecido: lindo / hermoso, veloz / rápido.',
          'Antónimos tienen significado opuesto: frío / caliente, entrar / salir.'
        ],
        data: {
          instruction: 'Clasifica cada pareja de palabras:',
          categories: ['Sinónimos (significado parecido)', 'Antónimos (significado opuesto)'],
          items: [
            { id: 'sn2a', text: 'Veloz y rápido', answer: 'Sinónimos (significado parecido)' },
            { id: 'sn2b', text: 'Frío y caliente', answer: 'Antónimos (significado opuesto)' },
            { id: 'sn2c', text: 'Contento y alegre', answer: 'Sinónimos (significado parecido)' },
            { id: 'sn2d', text: 'Subir y bajar', answer: 'Antónimos (significado opuesto)' },
            { id: 'sn2e', text: 'Hermoso y bonito', answer: 'Sinónimos (significado parecido)' },
            { id: 'sn2f', text: 'Día y noche', answer: 'Antónimos (significado opuesto)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Sinónimos y antónimos distinguidos correctamente.'
      },
      {
        id: 'len2_m10',
        order: 10,
        areaId: 'lengua',
        eje: 'Literatura',
        ap: 'AP Lengua 11',
        pci: 'PCI 2.º tramo · Disfrute literario, textoteca personal y dramatización de relatos',
        title: '10. Textoteca y Obras de la Biblioteca',
        narrative: 'Completa el desafío final de la biblioteca reconociendo por qué compartimos lecturas y dramatizaciones de cuentos y poesías.',
        requiredTool: 'pluma_relatos2',
        beaconPos: { x: -10, z: -13 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'La textoteca guarda las historias favoritas que leímos o escuchamos en el año.',
          'Dramatizar un cuento significa representar las voces y gestos de los personajes.'
        ],
        data: {
          passage: 'Nota de la biblioteca de 2.º grado: "Hoy leímos el cuento del zorro astuto y armamos títeres para dramatizar las voces de cada personaje frente al grupo. Luego anotamos el título en nuestra textoteca personal para recomendarlo."',
          literalPrompt: '¿Qué prepararon los chicos después de leer el cuento del zorro astuto?',
          evidenceOptions: [
            'Una carrera de bicicletas',
            'Títeres para dramatizar las voces de cada personaje frente al grupo',
            'Una cuenta de restar',
            'Una caja de herramientas metálicas'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Para qué sirve anotar el libro en la textoteca personal?',
          inferentialOptions: [
            'Para recordar las obras leídas, disfrutarlas y poder recomendarlas a otros',
            'Para olvidar el título del cuento',
            'Para cerrar la biblioteca',
            'Para no volver a leer nunca'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 2.º grado!'
      }
    ]
  },
  {
    id: 'ambiente',
    gradeId: '2do',
    name: 'Ambiente, Cultura y Tecnología',
    worldTitle: 'Barrio, Pasado, Seres Vivos y Cultivo',
    subtitle: 'Croquis cercanos, pasado colonial/antiguo, convivencia, órganos principales, animales, plantas y TIC',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0xc2ecde,
      fogColor: 0xc2ecde,
      groundTop: '#51ae74',
      groundSide: '#7b5e46',
      rock: '#7c8c98',
      accentBlock: '#10b981',
      water: '#14b8a6',
      treeLeaf: '#15803d',
      treeTrunk: '#614335',
      seed: 2003
    },
    toolCatalog: {
      brujula_barrio2: {
        id: 'brujula_barrio2',
        name: 'Brújula del Barrio y Épocas 2.º',
        icon: 'compass',
        recipe: { croquis_escuela2: 2, relato_epoca2: 1 },
        description: 'Lee croquis de la escuela/barrio, compara épocas pasadas y analiza convivencia.'
      },
      lupa_cuidado2: {
        id: 'lupa_cuidado2',
        name: 'Lupa de Cuidado y Cultivos 2.º',
        icon: 'microscope',
        recipe: { ficha_salud2: 2, herramienta_huerta2: 1 },
        description: 'Reconoce principales órganos, animales, plantas, cultivo y trabajo colaborativo con TIC.'
      }
    },
    missions: [
      {
        id: 'amb2_m1',
        order: 1,
        areaId: 'ambiente',
        eje: 'Entorno y espacio',
        ap: 'AP Amb 1',
        pci: 'PCI 2.º tramo · Lugares cotidianos de la escuela y alrededores y croquis sencillos',
        title: '1. Croquis de la Escuela y Alrededores',
        narrative: 'Reúne las pistas del mapa para armar la Brújula del Barrio y Épocas 2.º e interpreta el croquis de los lugares cercanos a la escuela.',
        requiredTool: 'brujula_barrio2',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'croquis_escuela2', label: 'Croquis Escolar', clue: 'Un croquis sencillo ayuda a mostrar a otros dónde está la plaza, la salita o la escuela.' },
          { x: 5, z: 8, itemId: 'croquis_escuela2', label: 'Croquis Escolar', clue: 'Los dibujos o símbolos simples indican qué edificio hay en cada cuadra.' },
          { x: -7, z: -7, itemId: 'relato_epoca2', label: 'Relato Histórico', clue: 'En el pasado las viviendas y transportes eran diferentes a los de hoy.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'En el croquis del barrio, la panadería está en la esquina frente a la plaza y la parada del colectivo está en la avenida.',
          'Los croquis sirven para orientarnos y explicar recorridos cercanos.'
        ],
        data: {
          passage: 'Croquis comentado por 2.º grado: "Alrededor de nuestra escuela dibujamos en un croquis la plaza de juegos, la farmacia de la esquina y el centro de salud a dos cuadras. Así, un alumno nuevo puede orientarse fácilmente al llegar."',
          literalPrompt: '¿Qué lugares cercanos dibujaron en el croquis alrededor de la escuela?',
          evidenceOptions: [
            'Un aeropuerto internacional y un puerto de barcos',
            'La plaza de juegos, la farmacia de la esquina y el centro de salud',
            'Un volcán nevado',
            'Las pirámides lejanas'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué es útil elaborar un croquis de lugares cotidianos?',
          inferentialOptions: [
            'Para orientar a otras personas y compartir cómo llegar a los espacios que usamos todos los días',
            'Para esconder los lugares del barrio',
            'Para no salir de casa',
            'Para contar monedas'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Croquis sencillo de la escuela y alrededores comprendido.'
      },
      {
        id: 'amb2_m2',
        order: 2,
        areaId: 'ambiente',
        eje: 'Cambios en el tiempo',
        ap: 'AP Amb 2',
        pci: 'PCI 2.º tramo · Trabajos, transportes, viviendas y agua en la Antigüedad, época colonial y presente',
        title: '2. Trabajos y Transportes en Otras Épocas',
        narrative: 'Recorre los escenarios de la Antigüedad, la Colonia y el presente para comparar cómo viajaban, vivían y trabajaban.',
        requiredTool: 'brujula_barrio2',
        beaconPos: { x: -11, z: -6 },
        chestPositions: [
          { x: 10, z: -4, itemId: 'ficha_salud2', label: 'Ficha de Salud', clue: 'El corazón, los pulmones, el estómago y los intestinos son órganos importantes de nuestro cuerpo.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'En la Antigüedad construían barcos de remo/vela y usaban herramientas de bronce, madera o piedra.',
          'En la época colonial el aguatero vendía agua en carros por calles de tierra y circulaban carretas y galeras.',
          'Hoy contamos con agua por cañerías en casa, trenes eléctricos y colectivos.'
        ],
        data: {
          instruction: 'Ubica cada escena en la época correspondiente:',
          categories: ['Antigüedad / Época colonial', 'Presente'],
          items: [
            { id: 'ec2a', text: 'Aguatero repartiendo agua del río en barriles sobre un carro', answer: 'Antigüedad / Época colonial' },
            { id: 'ec2b', text: 'Abrir la canilla en casa para recibir agua potable por cañerías', answer: 'Presente' },
            { id: 'ec2c', text: 'Viajar en carretas tiradas por bueyes o diligencias', answer: 'Antigüedad / Época colonial' },
            { id: 'ec2d', text: 'Barcos antiguos de madera impulsados con velas y remos', answer: 'Antigüedad / Época colonial' },
            { id: 'ec2e', text: 'Colectivos, trenes y bicicletas circulando por calles pavimentadas', answer: 'Presente' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Actividades y transportes comparados a través del tiempo.'
      },
      {
        id: 'amb2_m3',
        order: 3,
        areaId: 'ambiente',
        eje: 'Cambios en el tiempo',
        ap: 'AP Amb 2',
        pci: 'PCI 2.º tramo · Reconocer qué cambió y qué permanece en el ambiente y la vida cotidiana',
        title: '3. ¿Qué Cambió y Qué Permanece?',
        narrative: 'Observa fotografías antiguas y actuales de la plaza y el barrio para distinguir las transformaciones de las continuidades.',
        requiredTool: 'brujula_barrio2',
        beaconPos: { x: 12, z: 6 },
        chestPositions: [
          { x: -10, z: 5, itemId: 'ficha_salud2', label: 'Ficha de Salud', clue: 'Lavarse las manos, dormir bien y respetar las diferencias nos mantiene sanos.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'En la foto antigua y la actual sigue existiendo la plaza con árboles como punto de encuentro, pero ahora tiene luces LED y calles asfaltadas.',
          'Reconocer lo que cambia y lo que sigue igual ayuda a cuidar nuestro patrimonio.'
        ],
        data: {
          passage: 'Comparación de fotos del barrio: "En la foto de hace cien años se ven calles de tierra, faroles altos y vecinos conversando en la plaza central. En la foto de hoy, la misma plaza con su glorieta sigue siendo el lugar donde juegan las familias, pero las calles están asfaltadas y hay luces eléctricas y semáforos."',
          literalPrompt: '¿Qué elementos cambiaron en la foto actual respecto de la de hace cien años?',
          evidenceOptions: [
            'Desaparecieron todas las casas',
            'Las calles ahora están asfaltadas y hay luces eléctricas y semáforos',
            'La plaza se mudó a otro país',
            'Ya no hay vecinos en el barrio'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué costumbre o espacio permanece como continuidad hasta hoy?',
          inferentialOptions: [
            'Las carretas con bueyes',
            'La plaza central con su glorieta como lugar de encuentro y juego para las familias',
            'Los faroles de aceite',
            'Las calles sin pavimento'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Cambios y continuidades del entorno reconocidos.'
      },
      {
        id: 'amb2_m4',
        order: 4,
        areaId: 'ambiente',
        eje: 'Grupos y convivencia',
        ap: 'AP Amb 3',
        pci: 'PCI 2.º tramo · Roles familiares/sociales, acuerdos de convivencia y respeto por la diversidad',
        title: '4. Convivencia y Costumbres Diversas',
        narrative: 'Ayuda al curso a organizar un proyecto compartido respetando las costumbres de todas las familias y distribuyendo roles justos.',
        requiredTool: 'brujula_barrio2',
        beaconPos: { x: -12, z: 7 },
        chestPositions: [
          { x: 2, z: -13, itemId: 'herramienta_huerta2', label: 'Pala de Huerta', clue: 'Las herramientas ayudan a cuidar plantas y espacios escolares.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Las acciones cooperativas incluyen escuchar a todos, repartir tareas sin discriminar y respetar costumbres diferentes.',
          'Burlar o excluir a alguien por sus costumbres o posibilidades daña la convivencia.'
        ],
        data: {
          instruction: 'Separa las actitudes que construyen buena convivencia de las que hay que evitar:',
          categories: ['Favorece la convivencia y el respeto', 'Afecta la convivencia (hay que evitar)'],
          items: [
            { id: 'cv2a', text: 'Repartir las tareas de la huerta por turnos entre niñas y niños por igual', answer: 'Favorece la convivencia y el respeto' },
            { id: 'cv2b', text: 'Escuchar con interés la receta o música tradicional de una familia compañera', answer: 'Favorece la convivencia y el respeto' },
            { id: 'cv2c', text: 'Dejar afuera de un juego a alguien por tener gustos o costumbres distintas', answer: 'Afecta la convivencia (hay que evitar)' },
            { id: 'cv2d', text: 'Acordar reglas claras entre todos para mantener ordenado el aula', answer: 'Favorece la convivencia y el respeto' },
            { id: 'cv2e', text: 'No prestar materiales compartidos cuando otro compañero los necesita', answer: 'Afecta la convivencia (hay que evitar)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Acuerdos de convivencia y respeto a la diversidad reforzados.'
      },
      {
        id: 'amb2_m5',
        order: 5,
        areaId: 'ambiente',
        eje: 'Cuidado del cuerpo',
        ap: 'AP Amb 4',
        pci: 'PCI 2.º tramo · Cambios por crecimiento y principales órganos (corazón, pulmones, estómago e intestinos)',
        title: '5. Crecimiento y Principales Órganos',
        narrative: 'Con la Lupa de Cuidado y Cultivos 2.º, identifica los principales órganos internos trabajados y las señales de crecimiento del cuerpo.',
        requiredTool: 'lupa_cuidado2',
        beaconPos: { x: 4, z: 14 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Corazón: late y empuja la sangre; Pulmones: reciben el aire cuando respiramos; Estómago e intestinos: transforman y aprovechan lo que comemos.',
          'Al crecer cambian nuestra altura, peso, el talle de ropa y se cambian los dientes de leche.'
        ],
        data: {
          instruction: 'Ubica cada órgano o cambio corporal en su categoría:',
          categories: ['Órgano principal del cuerpo', 'Señal de crecimiento y desarrollo'],
          items: [
            { id: 'og2a', text: 'Corazón: late todo el tiempo en el pecho impulsando la sangre', answer: 'Órgano principal del cuerpo' },
            { id: 'og2b', text: 'Pulmones: se llenan de aire limpio al inspirar', answer: 'Órgano principal del cuerpo' },
            { id: 'og2c', text: 'Cambiar los dientes de leche por los definitivos y quedar más altos', answer: 'Señal de crecimiento y desarrollo' },
            { id: 'og2d', text: 'Estómago e intestinos: procesan los alimentos en la panza', answer: 'Órgano principal del cuerpo' },
            { id: 'og2e', text: 'Necesitar zapatillas de un número más grande que el año pasado', answer: 'Señal de crecimiento y desarrollo' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Principales órganos y cambios de crecimiento identificados.'
      },
      {
        id: 'amb2_m6',
        order: 6,
        areaId: 'ambiente',
        eje: 'Cuidado de la salud',
        ap: 'AP Amb 4',
        pci: 'PCI 2.º tramo · Hábitos de higiene, prevención de enfermedades y cuidado personal',
        title: '6. Escudo de Hábitos Preventivos',
        narrative: 'Ordena una rutina diaria saludable desde la mañana hasta el descanso para prevenir enfermedades y cuidar el cuerpo.',
        requiredTool: 'lupa_cuidado2',
        beaconPos: { x: 14, z: -2 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Por la mañana desayunamos y cepillamos los dientes.',
          'Antes de almorzar lavamos las manos, durante la tarde jugamos/descansamos y a la noche dormimos suficientes horas.'
        ],
        data: {
          instruction: 'Ordena la rutina saludable diaria del 1 al 4:',
          steps: [
            { id: 'rh2a', text: 'Desayunar alimentos variados y cepillar los dientes por la mañana.', correctOrder: 1 },
            { id: 'rh2b', text: 'Lavarse bien las manos con agua y jabón antes de comer.', correctOrder: 2 },
            { id: 'rh2c', text: 'Tomar agua segura durante las actividades y juegos del día.', correctOrder: 3 },
            { id: 'rh2d', text: 'Cepillarse antes de dormir y descansar las horas necesarias.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Hábitos preventivos e higiene diaria ordenados.'
      },
      {
        id: 'amb2_m7',
        order: 7,
        areaId: 'ambiente',
        eje: 'Seres vivos: animales',
        ap: 'AP Amb 5',
        pci: 'PCI 2.º tramo · Clasificación por alimentación, reproducción, cubierta y comparación con especie del pasado',
        title: '7. Animales Actuales y del Pasado',
        narrative: 'Observa las fichas de animales actuales y de una especie del pasado (como los dinosaurios o megaterios) para comparar sus rasgos.',
        requiredTool: 'lupa_cuidado2',
        beaconPos: { x: -4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Según su alimentación: herbívoros (plantas), carnívoros (carne), omnívoros (ambos).',
          'Los animales prehistóricos como los dinosaurios nacían de huevos y vivieron hace millones de años.'
        ],
        data: {
          instruction: 'Clasifica cada ficha de diversidad animal:',
          categories: ['Alimentación (Herbívoro / Carnívoro)', 'Cubierta y reproducción', 'Comparación con especie del pasado'],
          items: [
            { id: 'an2a', text: 'Vaca y conejo: comen pastos y vegetales (herbívoros)', answer: 'Alimentación (Herbívoro / Carnívoro)' },
            { id: 'an2b', text: 'Aves: cuerpo cubierto de plumas y crías que nacen de huevos', answer: 'Cubierta y reproducción' },
            { id: 'an2c', text: 'Dinosaurio triceratops: tenía tres cuernos y coraza ósea hace millones de años', answer: 'Comparación con especie del pasado' },
            { id: 'an2d', text: 'Yaguareté y águila: cazan otros animales (carnívoros)', answer: 'Alimentación (Herbívoro / Carnívoro)' },
            { id: 'an2e', text: 'Peces y serpientes: cuerpo cubierto de escamas protectoras', answer: 'Cubierta y reproducción' },
            { id: 'an2f', text: 'Comparar huesos fósiles del megaterio gigante con los perezosos actuales', answer: 'Comparación con especie del pasado' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Diversidad animal actual y comparación con el pasado logradas.'
      },
      {
        id: 'amb2_m8',
        order: 8,
        areaId: 'ambiente',
        eje: 'Seres vivos: plantas',
        ap: 'AP Amb 6',
        pci: 'PCI 2.º tramo · Variedad de plantas, necesidades vitales y estructuras que intervienen',
        title: '8. Necesidades y Partes de las Plantas',
        narrative: 'Explora distintos rincones de la huerta y relaciona cada necesidad vital de las plantas con las estructuras que intervienen.',
        requiredTool: 'lupa_cuidado2',
        beaconPos: { x: -13, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Necesidades vitales: agua, luz del Sol, aire y tierra con nutrientes.',
          'Estructuras: raíz (toma agua), tallo (sostiene), hojas (captan luz), flores/frutos/semillas (originan nuevas plantas).'
        ],
        data: {
          instruction: 'Separa qué es una necesidad del ambiente y qué es una estructura de la planta:',
          categories: ['Necesidad vital del ambiente', 'Estructura o parte de la planta'],
          items: [
            { id: 'pl2a', text: 'Luz del Sol y aire limpio todos los días', answer: 'Necesidad vital del ambiente' },
            { id: 'pl2b', text: 'Raíz que absorbe el agua del suelo y fija la planta', answer: 'Estructura o parte de la planta' },
            { id: 'pl2c', text: 'Agua en la cantidad adecuada sin ahogar ni secar la tierra', answer: 'Necesidad vital del ambiente' },
            { id: 'pl2d', text: 'Tallo y hojas que sostienen y captan la luz', answer: 'Estructura o parte de la planta' },
            { id: 'pl2e', text: 'Semillas dentro del fruto para que brote una planta nueva', answer: 'Estructura o parte de la planta' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Necesidades vitales y estructuras de plantas identificadas.'
      },
      {
        id: 'amb2_m9',
        order: 9,
        areaId: 'ambiente',
        eje: 'Cuidado y tecnología',
        ap: 'AP Amb 7',
        pci: 'PCI 2.º tramo · Cuidado de animales y plantas y comparación de tecnologías de cultivo',
        title: '9. Tecnologías para Cuidar la Huerta',
        narrative: 'Compara distintas herramientas y tecnologías de cultivo para elegir la que mejor cuida el agua y ayuda a crecer a las plantas.',
        requiredTool: 'lupa_cuidado2',
        beaconPos: { x: 10, z: 12 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Regar con manguera abierta a chorro desperdicia mucha agua; una regadera o manguera con goteros entrega el agua donde hace falta.',
          'Las herramientas facilitan el cuidado sin dañar las raíces.'
        ],
        data: {
          passage: 'Experiencia de 2.º grado en la huerta: "Probamos dos formas de regar los almácigos de tomate. Con manguera a chorro fuerte se voló la tierra y sobró agua en el pasillo. En cambio, al usar botellas recicladas con pequeños agujeros junto a cada tallo (riego lento), la tierra quedó húmeda sin desperdiciar agua."',
          literalPrompt: '¿Qué pasó cuando regaron los almácigos con la manguera a chorro fuerte?',
          evidenceOptions: [
            'Las plantas crecieron en un minuto',
            'Se voló la tierra y se desperdició agua en el pasillo',
            'Las botellas se llenaron solas',
            'Se apagó el sol'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué resultó mejor la tecnología sencilla de botellas con agujeritos junto a cada tallo?',
          inferentialOptions: [
            'Porque cuida las plantitas pequeñas y aprovecha mejor el agua sin derrocharla',
            'Porque rompe las raíces',
            'Porque moja todo el patio menos la huerta',
            'Porque no deja entrar aire'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Tecnologías de cultivo y cuidado del agua comparadas.'
      },
      {
        id: 'amb2_m10',
        order: 10,
        areaId: 'ambiente',
        eje: 'Cuidado y tecnología',
        ap: 'AP Amb 7',
        pci: 'PCI 2.º tramo · Propuestas colaborativas ante problemáticas de seres vivos mediadas por TIC/robótica',
        title: '10. Proyecto Colaborativo con TIC para la Huerta',
        narrative: 'Ordena las etapas de un trabajo en equipo usando sensores o registros digitales para cuidar las plantas y mascotas escolares.',
        requiredTool: 'lupa_cuidado2',
        beaconPos: { x: -9, z: -13 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Primero observamos qué problema tienen las plantas (se secan los fines de semana).',
          'Después pensamos ideas en grupo, probamos un dispositivo o registro TIC y revisamos si funcionó.'
        ],
        data: {
          instruction: 'Ordena los pasos del proyecto colaborativo del grupo (1 al 4):',
          steps: [
            { id: 'tc2a', text: 'Observar el problema: las macetas se quedan sin agua los fines de semana.', correctOrder: 1 },
            { id: 'tc2b', text: 'Conversar en equipo y diseñar un cartel de turnos o un regador automático sencillo.', correctOrder: 2 },
            { id: 'tc2c', text: 'Probar el invento con ayuda de una tabla o dispositivo digital para avisar si falta humedad.', correctOrder: 3 },
            { id: 'tc2d', text: 'Revisar entre todos si las plantas siguen verdes y compartir la solución.', correctOrder: 4 }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ambiente, Cultura y Tecnología de 2.º grado!'
      }
    ]
  }
];
