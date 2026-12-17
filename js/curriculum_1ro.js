/**
 * ICEICRAFT - Matriz Curricular 1.º Grado (AP 2026 + PCI 1.º Tramo del 1.º Ciclo)
 * 3 Áreas curriculares (Lengua; Matemática; Ambiente, Cultura y Tecnología) × 10 desafíos (30 desafíos totales).
 */

export const WORLDS_1RO = [
  {
    id: 'matematica',
    gradeId: '1ro',
    name: 'Matemática',
    worldTitle: 'Aldea del 1 al 100 y los Bloques',
    subtitle: 'Serie hasta 100, conteo de colecciones, sumas a 10 y 100, repartos, croquis, figuras y calendario',
    accent: '#D97706',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
    biome: {
      skyColor: 0xaee2ff,
      fogColor: 0xaee2ff,
      groundTop: '#76cc74',
      groundSide: '#8f6c4e',
      rock: '#8d99a6',
      accentBlock: '#f59e0b',
      water: '#33a3d6',
      treeLeaf: '#52ad56',
      treeTrunk: '#785130',
      seed: 1001
    },
    toolCatalog: {
      banda_cien1: {
        id: 'banda_cien1',
        name: 'Banda Numérica del 100 · 1.º',
        icon: 'calculator',
        recipe: { ficha_conteo1: 2, dado_diez1: 1 },
        description: 'Cuenta hasta 100 de 1 en 1, 2 en 2, 5 en 5 y 10 en 10, suma, resta y reparte.'
      },
      regla_croquis1: {
        id: 'regla_croquis1',
        name: 'Regla de Croquis y Figuras 1.º',
        icon: 'ruler',
        recipe: { bloque_forma1: 2, tarjeta_croquis1: 1 },
        description: 'Ubica posiciones, sigue croquis, distingue bordes rectos/curvos, caras y calendario.'
      }
    },
    missions: [
      {
        id: 'mat1_m1',
        order: 1,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 1–2',
        pci: 'PCI 1.º tramo · Serie hasta 100 (1 en 1, 2 en 2, 5 en 5, 10 en 10) y conteo de colecciones',
        title: '1. Secuencias y Colecciones hasta 100',
        narrative: 'Junta las fichas de la plaza para armar la Banda Numérica del 100 y completa los saltos de 2 en 2, de 5 en 5 y de 10 en 10.',
        requiredTool: 'banda_cien1',
        beaconPos: { x: 8, z: -6 },
        chestPositions: [
          { x: -7, z: 5, itemId: 'ficha_conteo1', label: 'Ficha de Conteo', clue: 'De 10 en 10 hasta 100: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.' },
          { x: 4, z: 9, itemId: 'ficha_conteo1', label: 'Ficha de Conteo', clue: 'De 5 en 5: 5, 10, 15, 20, 25, 30.' },
          { x: -7, z: -8, itemId: 'dado_diez1', label: 'Ficha del Diez', clue: 'Para contar una colección sin equivocarte, señala cada objeto una sola vez.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'Contando de 10 en 10: 40, 50, 60... el siguiente número es 70.',
          'Contando de 5 en 5: 20, 25, 30... el que sigue es 35.',
          'Contando de 2 en 2 desde 12: 12, 14, 16... el que sigue es 18.'
        ],
        data: {
          inputs: [
            { id: 'c1a', label: 'Sigue la serie de 10 en 10: 40, 50, 60, ...', unit: '', answer: 70 },
            { id: 'c1b', label: 'Sigue la serie de 5 en 5: 20, 25, 30, ...', unit: '', answer: 35 },
            { id: 'c1c', label: 'Sigue la serie de 2 en 2: 12, 14, 16, ...', unit: '', answer: 18 }
          ],
          pick: {
            prompt: 'Para contar 14 manzanas en una canasta sin contar dos veces la misma, ¿qué conviene hacer?',
            options: [
              'Ir apartando o tocando una por una mientras digo un número para cada manzana',
              'Contar muy rápido sin mirar las manzanas',
              'Decir siempre el número 10',
              'Contar solo las manzanas rojas dos veces'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Banda numérica hasta 100 completada.'
      },
      {
        id: 'mat1_m2',
        order: 2,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 4–5',
        pci: 'PCI 1.º tramo · Sumas a 10, sumandos iguales de una cifra y sumas a 100',
        title: '2. Puente de Dieces y Sumandos Iguales',
        narrative: 'Recoge bloques y tarjetas para armar la Regla de Croquis y Figuras, coloca los 6 bloques del puente y resuelve sumas a 10, dobles y sumas a 100.',
        requiredTool: 'regla_croquis1',
        requiresVoxelBuild: true,
        blueprintCount: 6,
        beaconPos: { x: -10, z: -8 },
        chestPositions: [
          { x: -10, z: 6, itemId: 'bloque_forma1', label: 'Bloque de Forma', clue: 'Sumas que dan 10: 6 + 4 = 10, 7 + 3 = 10, 5 + 5 = 10.' },
          { x: 10, z: 5, itemId: 'bloque_forma1', label: 'Bloque de Forma', clue: 'Sumandos iguales: 4 + 4 = 8, 6 + 6 = 12.' },
          { x: 11, z: -4, itemId: 'tarjeta_croquis1', label: 'Tarjeta de Croquis', clue: 'Dieces que suman 100: 60 + 40 = 100.' }
        ],
        challengeType: 'multi_calc',
        hints: [
          'Si ya tienes 6 bloques en el puente, para llegar a 10 faltan 4 (6 + 4 = 10).',
          'Sumandos iguales: 7 + 7 = 14.',
          'Para llegar a 100 desde 60 faltan 40 (60 + 40 = 100).'
        ],
        data: {
          inputs: [
            { id: 's1a', label: 'Tienes 6 bloques y quieres juntar 10. ¿Cuántos te faltan (6 + ... = 10)?', unit: 'bloques', answer: 4 },
            { id: 's1b', label: '¿Cuánto es 7 + 7 (sumandos iguales)?', unit: '', answer: 14 },
            { id: 's1c', label: 'Tienes 60 fichas. ¿Cuántas faltan para llegar a 100 (60 + ... = 100)?', unit: 'fichas', answer: 40 }
          ],
          pick: {
            prompt: '¿Qué cálculo te da 10 con dos números iguales?',
            options: [
              '5 + 5',
              '6 + 3',
              '8 + 1',
              '4 + 4'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 180,
        unlockMessage: 'Puente construido y sumas a 10, dobles y 100 logradas.'
      },
      {
        id: 'mat1_m3',
        order: 3,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 3–4',
        pci: 'PCI 1.º tramo · Lectura, escritura hasta 100, anterior/posterior y signos + y −',
        title: '3. Carteles y Problemas con + y −',
        narrative: 'Ayuda al almacén del pueblo a comparar números hasta 100 y resolver cuentas de agregar y quitar.',
        requiredTool: 'banda_cien1',
        beaconPos: { x: 12, z: 7 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'En la banda numérica, justo antes de 40 está el 39 y después está el 41.',
          'Si tienes 15 lápices y te regalan 4 más: 15 + 4 = 19.',
          'Si tenías 20 figuritas y regalaste 5: 20 − 5 = 15.'
        ],
        data: {
          inputs: [
            { id: 'p1a', label: 'Tenías 15 lápices y agregaste 4 más (15 + 4). ¿Cuántos hay ahora?', unit: 'lápices', answer: 19 },
            { id: 'p1b', label: 'Tenías 20 semillas y plantaste 5 (20 − 5). ¿Cuántas quedan?', unit: 'semillas', answer: 15 },
            { id: 'p1c', label: '¿Qué número va justo después de 49 en la tabla hasta 100?', unit: '', answer: 50 }
          ],
          pick: {
            prompt: '¿Cómo se escribe en cifras el número "sesenta y cuatro"?',
            options: ['64', '46', '74', '604'],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Números hasta 100 y signos + y − dominados.'
      },
      {
        id: 'mat1_m4',
        order: 4,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 5–6',
        pci: 'PCI 1.º tramo · Sumar/restar 1, descomposiciones y reparto equitativo por conteo',
        title: '4. Canastas de Reparto Justo',
        narrative: 'Usa fichas y conteo uno a uno para repartir frutas en partes iguales entre amigos y calcular sumas fáciles.',
        requiredTool: 'banda_cien1',
        beaconPos: { x: -13, z: 7 },
        chestPositions: [],
        challengeType: 'multi_calc',
        hints: [
          'Si repartes 12 galletitas por igual en 2 platos, quedan 6 en cada plato (6 + 6 = 12).',
          'Si al número 38 le sumas 1, obtienes 39.',
          'Descomposición: 40 + 7 = 47.'
        ],
        data: {
          inputs: [
            { id: 'rp1a', label: 'Repartimos 12 galletitas en 2 platos iguales. ¿Cuántas van en cada plato?', unit: 'galletitas', answer: 6 },
            { id: 'rp1b', label: '¿Cuánto es 38 + 1?', unit: '', answer: 39 },
            { id: 'rp1c', label: 'Si juntas 4 billetes de $10 y 7 monedas de $1 (40 + 7), ¿cuánto dinero hay?', unit: '$', answer: 47 }
          ],
          pick: {
            prompt: 'Queremos repartir 10 lápices entre 2 chicos en partes iguales. ¿Cuántos recibe cada uno?',
            options: [
              '5 lápices para cada uno',
              '8 para uno y 2 para el otro',
              '10 para cada uno',
              '3 para cada uno'
            ],
            answerIndex: 0
          }
        },
        rewardXp: 150,
        unlockMessage: 'Repartos equitativos y descomposiciones completados.'
      },
      {
        id: 'mat1_m5',
        order: 5,
        areaId: 'matematica',
        eje: 'Números y operaciones',
        ap: 'AP Mat 6',
        pci: 'PCI 1.º tramo · Comparación entre repartos equitativos y no equitativos',
        title: '5. ¿Todos Reciben lo Mismo?',
        narrative: 'Observa las entregas de semillas entre los vecinos de la aldea y distingue cuándo el reparto es equitativo y cuándo es desigual.',
        requiredTool: 'banda_cien1',
        beaconPos: { x: 2, z: 14 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Reparto equitativo significa que todas las personas reciben exactamente la misma cantidad.',
          'Reparto no equitativo es cuando alguien recibe más o menos cantidad que otro.'
        ],
        data: {
          instruction: 'Clasifica cada situación de reparto según si todos reciben lo mismo o no:',
          categories: ['Reparto equitativo (todos igual)', 'Reparto no equitativo (desigual)'],
          items: [
            { id: 'rq1', text: 'Repartir 8 manzanas entre 2 niños dando 4 a cada uno', answer: 'Reparto equitativo (todos igual)' },
            { id: 'rq2', text: 'Dar 5 semillas a Ana y 2 semillas a Leo', answer: 'Reparto no equitativo (desigual)' },
            { id: 'rq3', text: 'Poner 3 flores en cada uno de los 3 floreros', answer: 'Reparto equitativo (todos igual)' },
            { id: 'rq4', text: 'Repartir 7 lápices dando 4 a un amigo y 3 al otro', answer: 'Reparto no equitativo (desigual)' },
            { id: 'rq5', text: 'Entregar 2 globos a cada uno de los 4 chicos del grupo', answer: 'Reparto equitativo (todos igual)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Repartos equitativos y no equitativos comparados.'
      },
      {
        id: 'mat1_m6',
        order: 6,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 7',
        pci: 'PCI 1.º tramo · Ubicación espacial respecto del propio cuerpo y objetos (arriba, abajo, cerca, lejos, delante, detrás)',
        title: '6. ¿Dónde Está Cada Objeto?',
        narrative: 'Usa la Regla de Croquis y Figuras 1.º para comunicar en qué posición están los objetos del aula y la plaza respecto de ti.',
        requiredTool: 'regla_croquis1',
        beaconPos: { x: 14, z: -9 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Arriba / abajo comparan altura respecto de un mueble o persona.',
          'Delante / detrás indican qué está frente a ti o a tu espalda.',
          'Cerca / lejos comparan la distancia.'
        ],
        data: {
          instruction: 'Clasifica cada pista de ubicación espacial:',
          categories: ['Arriba / Abajo', 'Delante / Detrás', 'Cerca / Lejos'],
          items: [
            { id: 'ub1', text: 'La mochila está debajo de la mesa y el libro encima', answer: 'Arriba / Abajo' },
            { id: 'ub2', text: 'El cartel está frente a ti y la puerta quedó a tu espalda', answer: 'Delante / Detrás' },
            { id: 'ub3', text: 'El banco está a dos pasos de la mesa y la montaña está muy distante', answer: 'Cerca / Lejos' },
            { id: 'ub4', text: 'El reloj colgado en lo alto de la pared', answer: 'Arriba / Abajo' },
            { id: 'ub5', text: 'El compañero que camina atrás tuyo en la fila', answer: 'Delante / Detrás' },
            { id: 'ub6', text: 'La fuente que queda justo al lado de la entrada', answer: 'Cerca / Lejos' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Posiciones espaciales básicas comunicadas.'
      },
      {
        id: 'mat1_m7',
        order: 7,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 8',
        pci: 'PCI 1.º tramo · Interpretación de trayectos mediante consignas y croquis sencillos',
        title: '7. Recorrido en el Croquis de la Plaza',
        narrative: 'Ordena las indicaciones de un croquis sencillo para guiar a un amigo desde la puerta de la escuela hasta el jardín.',
        requiredTool: 'regla_croquis1',
        beaconPos: { x: -4, z: 12 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Primero se sale por la puerta de entrada de la escuela.',
          'Luego se camina derecho pasando el árbol grande, se dobla hacia la fuente y finalmente se llega al jardín.'
        ],
        data: {
          instruction: 'Ordena el recorrido paso a paso desde la salida (1) hasta la llegada (4):',
          steps: [
            { id: 'rc1a', text: 'Salir por la puerta principal de la escuela hacia el patio.', correctOrder: 1 },
            { id: 'rc1b', text: 'Caminar derecho pasando por delante del árbol grande.', correctOrder: 2 },
            { id: 'rc1c', text: 'Girar hacia el lado de la fuente de agua.', correctOrder: 3 },
            { id: 'rc1d', text: 'Llegar al jardín de flores del fondo.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Trayecto sobre croquis sencillo completado.'
      },
      {
        id: 'mat1_m8',
        order: 8,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 9–10',
        pci: 'PCI 1.º tramo · Bordes curvos y rectos, lados y vértices en figuras; forma y caras de cuerpos',
        title: '8. Bordes Rectos, Curvos y Caras 3D',
        narrative: 'Explora las piezas de madera de la aldea distinguiendo figuras planas de bordes rectos o curvos y cuerpos según sus caras.',
        requiredTool: 'regla_croquis1',
        beaconPos: { x: -14, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Bordes rectos tienen lados y puntas (vértices), como la ventana cuadrada o el banderín de 3 lados.',
          'Bordes curvos son redondos y sin puntas, como el plato o la rueda.',
          'Los cuerpos 3D ocupan espacio y tienen caras planas (como la caja/dado) o superficies curvas (como la pelota).'
        ],
        data: {
          instruction: 'Agrupa cada objeto o figura según sus bordes o caras:',
          categories: ['Figura con bordes rectos', 'Figura con borde curvo', 'Cuerpo 3D (pelota / caja)'],
          items: [
            { id: 'fc1', text: 'Figura plana con 4 lados rectos y 4 puntas (vértices)', answer: 'Figura con bordes rectos' },
            { id: 'fc2', text: 'Rueda redonda de borde curvo sin vértices', answer: 'Figura con borde curvo' },
            { id: 'fc3', text: 'Dado de juego con 6 caras cuadradas planas', answer: 'Cuerpo 3D (pelota / caja)' },
            { id: 'fc4', text: 'Banderín plano de 3 lados rectos y 3 vértices', answer: 'Figura con bordes rectos' },
            { id: 'fc5', text: 'Pelota redonda que rueda por toda su superficie', answer: 'Cuerpo 3D (pelota / caja)' },
            { id: 'fc6', text: 'Moneda plana vista de frente con borde curvo', answer: 'Figura con borde curvo' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Bordes rectos, curvos y caras de cuerpos reconocidos.'
      },
      {
        id: 'mat1_m9',
        order: 9,
        areaId: 'matematica',
        eje: 'Geometría y medida',
        ap: 'AP Mat 11',
        pci: 'PCI 1.º tramo · Comparación directa e indirecta sin instrumentos (largo, peso y capacidad)',
        title: '9. ¿Más Largo, Más Pesado o Más Capacidad?',
        narrative: 'Compara sogas, mochilas y botellas observando directamente cuál mide más o carga más, sin usar reglas numéricas.',
        requiredTool: 'regla_croquis1',
        beaconPos: { x: 10, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Longitud compara si algo es más largo o más corto (soga, puente, lápiz).',
          'Peso compara si algo es más pesado o más liviano (piedra, pluma).',
          'Capacidad compara dónde entra más o menos líquido (balde, vasito).'
        ],
        data: {
          instruction: 'Clasifica qué se está comparando en cada situación:',
          categories: ['Longitud (más largo / corto)', 'Peso (más pesado / liviano)', 'Capacidad (entra más / menos líquido)'],
          items: [
            { id: 'mc1a', text: 'Poner dos cintas juntas desde el mismo borde para ver cuál es más larga', answer: 'Longitud (más largo / corto)' },
            { id: 'mc1b', text: 'Sostener una piedra y una hoja seca en las manos para sentir cuál pesa más', answer: 'Peso (más pesado / liviano)' },
            { id: 'mc1c', text: 'Volcar agua de un vaso en una jarra para ver en cuál entra más cantidad', answer: 'Capacidad (entra más / menos líquido)' },
            { id: 'mc1d', text: 'Comparar un lápiz nuevo y uno gastado para ver cuál es más corto', answer: 'Longitud (más largo / corto)' },
            { id: 'mc1e', text: 'Levantar una mochila vacía y una llena de libros', answer: 'Peso (más pesado / liviano)' },
            { id: 'mc1f', text: 'Comparar un balde grande y una tacita de juguete para regar', answer: 'Capacidad (entra más / menos líquido)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Comparación directa de longitud, peso y capacidad lograda.'
      },
      {
        id: 'mat1_m10',
        order: 10,
        areaId: 'matematica',
        eje: 'Tiempo, datos y azar',
        ap: 'AP Mat 12',
        pci: 'PCI 1.º tramo · Calendario, tablas ilustradas simples y sucesos probables o improbables',
        title: '10. Calendario, Pictograma y Azar',
        narrative: 'Consulta el calendario de la escuela, cuenta los dibujos de la tabla y distingue qué puede pasar de lo que es imposible.',
        requiredTool: 'regla_croquis1',
        beaconPos: { x: -9, z: -13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'El calendario ordena los días de la semana (lunes a domingo) y los meses del año.',
          'Posible / probable es lo que sí puede ocurrir; imposible es lo que nunca puede ocurrir en esa situación.'
        ],
        data: {
          instruction: 'Clasifica cada dato del calendario o situación de juego:',
          categories: ['Calendario y datos en tabla', 'Suceso probable / posible', 'Suceso imposible'],
          items: [
            { id: 'td1', text: 'Buscar en qué día de la semana cae el 15 de mayo en el calendario', answer: 'Calendario y datos en tabla' },
            { id: 'td2', text: 'Sacar una bolita verde de una bolsa que tiene bolitas verdes y rojas', answer: 'Suceso probable / posible' },
            { id: 'td3', text: 'Sacar una bolita azul de una caja que solo tiene bolitas amarillas', answer: 'Suceso imposible' },
            { id: 'td4', text: 'Contar los dibujitos de soles en una tabla del clima de la semana', answer: 'Calendario y datos en tabla' },
            { id: 'td5', text: 'Que al tirar un dado común salga el número 4', answer: 'Suceso probable / posible' },
            { id: 'td6', text: 'Que un perro hable español con palabras como una persona', answer: 'Suceso imposible' }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Matemática de 1.º grado!'
      }
    ]
  },
  {
    id: 'lengua',
    gradeId: '1ro',
    name: 'Lengua',
    worldTitle: 'Sendero de Letras, Rimas y Cuentos',
    subtitle: 'Oralidad, sonidos y letras, lectura y escritura inicial, oraciones, palabras y literatura',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    biome: {
      skyColor: 0xd0ebff,
      fogColor: 0xd0ebff,
      groundTop: '#64bc84',
      groundSide: '#83634b',
      rock: '#94a2b0',
      accentBlock: '#2563eb',
      water: '#38bdf8',
      treeLeaf: '#399e68',
      treeTrunk: '#67493a',
      seed: 1002
    },
    toolCatalog: {
      lapiz_sonidos1: {
        id: 'lapiz_sonidos1',
        name: 'Lápiz de Sonidos y Letras 1.º',
        icon: 'feather',
        recipe: { tarjeta_letra1: 2, sello_rima1: 1 },
        description: 'Escucha relatos, reconoce sonidos iniciales/finales, rimas, carteles y oraciones.'
      },
      libro_palabras1: {
        id: 'libro_palabras1',
        name: 'Libro de Palabras y Cuentos 1.º',
        icon: 'book',
        recipe: { ficha_dibujo1: 2, marcador_punto1: 1 },
        description: 'Arma mensajes con mayúscula y punto, clasifica palabras y explora la biblioteca.'
      }
    },
    missions: [
      {
        id: 'len1_m1',
        order: 1,
        areaId: 'lengua',
        eje: 'Oralidad',
        ap: 'AP Lengua 1',
        pci: 'PCI 1.º tramo · Escucha comprensiva, relatos orales y ejecución de consignas simples',
        title: '1. Escucha y Consigna en el Campamento',
        narrative: 'Recoge las tarjetas del camino para armar el Lápiz de Sonidos y Letras y ayuda a cumplir la consigna que escuchó el personaje.',
        requiredTool: 'lapiz_sonidos1',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 6, itemId: 'tarjeta_letra1', label: 'Tarjeta de Letra', clue: 'Escuchar con atención ayuda a recordar qué paso hacer primero y qué objeto buscar.' },
          { x: 5, z: 8, itemId: 'tarjeta_letra1', label: 'Tarjeta de Letra', clue: 'Al contar algo que viste, explica dónde estabas y qué pasó.' },
          { x: -8, z: -6, itemId: 'sello_rima1', label: 'Sello de Rimas', clue: 'Las imágenes y carteles ayudan a recordar la consigna.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'La maestra pidió traer primero una regadera azul y luego dejarla junto a la maceta.',
          'Contar lo que pasó con palabras claras ayuda a que todos entiendan.'
        ],
        data: {
          passage: 'Mensaje escuchado en el patio: "Chicos, por favor busquen la regadera azul que está al lado de la puerta y pónganla cerca de la maceta con flores amarillas."',
          literalPrompt: '¿Qué objeto pidió buscar el mensaje?',
          evidenceOptions: [
            'Una pelota roja',
            'La regadera azul que está al lado de la puerta',
            'Un cuaderno verde',
            'Una silla grande'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Dónde hay que dejar la regadera según la consigna?',
          inferentialOptions: [
            'Debajo de la cama',
            'Cerca de la maceta con flores amarillas',
            'En la vereda de afuera',
            'Sobre el techo'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Escucha atenta y consigna cumplida.'
      },
      {
        id: 'len1_m2',
        order: 2,
        areaId: 'lengua',
        eje: 'Principio alfabético',
        ap: 'AP Lengua 2',
        pci: 'PCI 1.º tramo · Conciencia fonológica, sonidos iniciales/finales y rimas',
        title: '2. Cazador de Sonidos y Rimas',
        narrative: 'Escucha cómo empiezan y terminan las palabras para agrupar las que tienen el mismo sonido inicial o riman al final.',
        requiredTool: 'lapiz_sonidos1',
        beaconPos: { x: -10, z: -8 },
        chestPositions: [
          { x: 11, z: -4, itemId: 'ficha_dibujo1', label: 'Ficha Ilustrada', clue: 'MESA y MANO empiezan con el sonido M; PATO y GATO riman al final (-ATO).' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Empiezan con el sonido /m/: MESA, MONO, MANZANA.',
          'Empiezan con el sonido /s/: SOL, SAPO, SILLA.',
          'Riman al final porque terminan igual: PATO / GATO, LUNA / CUNA.'
        ],
        data: {
          instruction: 'Agrupa cada pareja o palabra según su sonido inicial o su rima:',
          categories: ['Empieza con M (como MESA)', 'Empieza con S (como SOL)', 'Palabras que riman al final'],
          items: [
            { id: 'sn1', text: 'MANO / MONO', answer: 'Empieza con M (como MESA)' },
            { id: 'sn2', text: 'SAPO / SILLA', answer: 'Empieza con S (como SOL)' },
            { id: 'sn3', text: 'PATO y GATO (terminan en -ATO)', answer: 'Palabras que riman al final' },
            { id: 'sn4', text: 'MANZANA / MARIPOSA', answer: 'Empieza con M (como MESA)' },
            { id: 'sn5', text: 'LUNA y CUNA (terminan en -UNA)', answer: 'Palabras que riman al final' },
            { id: 'sn6', text: 'SEMILLA / SOMBRERO', answer: 'Empieza con S (como SOL)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Sonidos iniciales y rimas identificados.'
      },
      {
        id: 'len1_m3',
        order: 3,
        areaId: 'lengua',
        eje: 'Lectura y comprensión',
        ap: 'AP Lengua 3',
        pci: 'PCI 1.º tramo · Lectura compartida, anticipación y preguntas sobre un relato breve',
        title: '3. El Cuento del Sapo Viajero',
        narrative: 'Lee con apoyo el relato corto del sapo y responde qué ocurrió en la historia y qué palabra nueva aprendiste.',
        requiredTool: 'lapiz_sonidos1',
        beaconPos: { x: 12, z: 5 },
        chestPositions: [
          { x: -11, z: 4, itemId: 'ficha_dibujo1', label: 'Ficha Ilustrada', clue: 'Mira qué hace el personaje en el cuento para responder.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'El sapo saltó sobre una hoja grande para cruzar el charco.',
          'Al final llegó contento a la orilla con sus amigos.'
        ],
        data: {
          passage: 'Cuento cortito: "El sapo Pepe quería cruzar un charco grande después de la lluvia. Buscó una hoja verde flotando en el agua, saltó encima y remó con una ramita hasta llegar a la otra orilla."',
          literalPrompt: '¿Qué usó el sapo Pepe para cruzar el charco?',
          evidenceOptions: [
            'Un tren rojo',
            'Una hoja verde flotando y una ramita para remar',
            'Un paraguas azul',
            'Una bicicleta'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué había un charco grande en el camino?',
          inferentialOptions: [
            'Porque acababa de llover',
            'Porque hacía mucho calor seco',
            'Porque era de noche',
            'Porque había nieve'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Preguntas e inferencia del cuento respondidas.'
      },
      {
        id: 'len1_m4',
        order: 4,
        areaId: 'lengua',
        eje: 'Literatura oral',
        ap: 'AP Lengua 4',
        pci: 'PCI 1.º tramo · Adivinanzas, versos, retahílas y juegos de palabras',
        title: '4. Adivinanzas del Bosque',
        narrative: 'Juega con adivinanzas tradicionales de animales y naturaleza que dejaron los personajes junto al árbol.',
        requiredTool: 'lapiz_sonidos1',
        beaconPos: { x: -12, z: 7 },
        chestPositions: [
          { x: 3, z: -13, itemId: 'marcador_punto1', label: 'Marcador de Punto', clue: 'El punto indica dónde termina una oración.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Lee las pistas de la adivinanza: sale de día, da luz y calor y está en lo alto del cielo.',
          'En la segunda pista: tiene alas, vuela de flor en flor y tiene muchos colores.'
        ],
        data: {
          passage: 'Adivinanza del cartel: "Redondo y amarillo, en el cielo suelo estar; doy calor y luz de día y a la noche voy a descansar."',
          literalPrompt: '¿Qué pistas da la adivinanza sobre cómo es y qué hace?',
          evidenceOptions: [
            'Es frío, azul y vive bajo el agua',
            'Es redondo, amarillo, está en el cielo y da luz y calor de día',
            'Tiene cuatro patas y ladra',
            'Crece debajo de la tierra'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Cuál es la respuesta de esta adivinanza?',
          inferentialOptions: [
            'La luna',
            'El Sol',
            'Un árbol',
            'Un zapato'
          ],
          inferentialAnswerIndex: 1
        },
        rewardXp: 150,
        unlockMessage: 'Adivinanza resuelta disfrutando las rimas.'
      },
      {
        id: 'len1_m5',
        order: 5,
        areaId: 'lengua',
        eje: 'Lectura autónoma inicial',
        ap: 'AP Lengua 5',
        pci: 'PCI 1.º tramo · Leer palabras y carteles cortos en imprenta minúscula e inventarios',
        title: '5. Carteles y Etiquetas de la Aldea',
        narrative: 'Lee los carteles cortos escritos en minúscula en cada sector del mapa y ubica cada letrero en su lugar.',
        requiredTool: 'lapiz_sonidos1',
        beaconPos: { x: 4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Lee cada palabra despacito juntando los sonidos de las letras.',
          'Por ejemplo: "mesa", "silla", "pala" son objetos; "perro", "gato", "pato" son animales; "flor", "árbol", "agua" son de la plaza/naturaleza.'
        ],
        data: {
          instruction: 'Lee cada palabra o cartel corto y ubícalo en el grupo que corresponde:',
          categories: ['Animal', 'Objeto de la escuela o casa', 'Lugar o elemento natural'],
          items: [
            { id: 'et1a', text: 'gato / perro', answer: 'Animal' },
            { id: 'et1b', text: 'mesa / lápiz', answer: 'Objeto de la escuela o casa' },
            { id: 'et1c', text: 'río / flor', answer: 'Lugar o elemento natural' },
            { id: 'et1d', text: 'pato / sapo', answer: 'Animal' },
            { id: 'et1e', text: 'libro / silla', answer: 'Objeto de la escuela o casa' },
            { id: 'et1f', text: 'árbol / sol', answer: 'Lugar o elemento natural' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Palabras y carteles cortos leídos con sentido.'
      },
      {
        id: 'len1_m6',
        order: 6,
        areaId: 'lengua',
        eje: 'Escritura inicial',
        ap: 'AP Lengua 6–7',
        pci: 'PCI 1.º tramo · Escritura de palabras sin omitir letras (principio alfabético)',
        title: '6. Palabras Completas sin Letras Perdidas',
        narrative: 'Usa el Libro de Palabras y Cuentos 1.º para revisar letreros del taller donde a veces faltó alguna letra al escribir.',
        requiredTool: 'libro_palabras1',
        beaconPos: { x: 14, z: -3 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Pronuncia la palabra en voz alta separando sus sonidos: MA - RI - PO - SA.',
          'Fíjate qué cartel tiene todas las letras sin saltarse ninguna.'
        ],
        data: {
          passage: 'Rótulos del jardín para revisar: Cartel A: "MARIPOA" · Cartel B: "MARIPOSA" · Cartel C: "MAIPOSA" · Cartel D: "MRIPOSA".',
          literalPrompt: '¿Cuál de los carteles está escrito completo sin omitir ninguna letra?',
          evidenceOptions: [
            'Cartel A: MARIPOA',
            'Cartel B: MARIPOSA',
            'Cartel C: MAIPOSA',
            'Cartel D: MRIPOSA'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué le faltaba al Cartel A ("MARIPOA") al revisarlo?',
          inferentialOptions: [
            'Le faltaba la letra S en la última sílaba (-SA)',
            'Le faltaba la letra M al inicio',
            'Tenía letras de más',
            'Estaba perfecto'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Revisión de palabras completas sin omisión de letras lograda.'
      },
      {
        id: 'len1_m7',
        order: 7,
        areaId: 'lengua',
        eje: 'Escritura de oraciones',
        ap: 'AP Lengua 7–8',
        pci: 'PCI 1.º tramo · Ordenar palabras para formar oraciones reconociendo mayúscula y punto',
        title: '7. Ordena las Palabras de la Oración',
        narrative: 'Un mensaje corto se desarmó en tarjetas. Ordena sus palabras empezando por la que lleva mayúscula y terminando con el punto.',
        requiredTool: 'libro_palabras1',
        beaconPos: { x: -4, z: 13 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'La oración siempre empieza con la palabra que tiene mayúscula ("El").',
          'Y termina con la palabra que lleva el punto final ("agua.").'
        ],
        data: {
          instruction: 'Ordena las 4 tarjetas para formar la oración: "El pato nada en el agua."',
          steps: [
            { id: 'or1a', text: 'El (empieza con mayúscula)', correctOrder: 1 },
            { id: 'or1b', text: 'pato', correctOrder: 2 },
            { id: 'or1c', text: 'nada en', correctOrder: 3 },
            { id: 'or1d', text: 'el agua. (termina con punto)', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Oración armada con mayúscula inicial y punto final.'
      },
      {
        id: 'len1_m8',
        order: 8,
        areaId: 'lengua',
        eje: 'Sistema de escritura',
        ap: 'AP Lengua 8',
        pci: 'PCI 1.º tramo · Reconocimiento de letra, palabra, oración, mayúsculas y signos . ¿ ? ¡ !',
        title: '8. Letras, Palabras, Oraciones y Signos',
        narrative: 'Distingue en los carteles de la plaza qué es una letra suelta, una palabra, una oración completa o un signo.',
        requiredTool: 'libro_palabras1',
        beaconPos: { x: -13, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Una letra es un sonido/grafema solo (como "A" o "M").',
          'Una palabra tiene sentido propio (como "casa" o "flor").',
          'Una oración expresa una idea completa con mayúscula al inicio y punto o signos ¿ ? / ¡ ! al final.'
        ],
        data: {
          instruction: 'Clasifica cada ejemplo del cartel:',
          categories: ['Letra', 'Palabra', 'Oración o signos de puntuación'],
          items: [
            { id: 'lp1', text: 'M / S / A', answer: 'Letra' },
            { id: 'lp2', text: 'camino / ventana', answer: 'Palabra' },
            { id: 'lp3', text: '¿Cómo te llamas?', answer: 'Oración o signos de puntuación' },
            { id: 'lp4', text: 'L / P', answer: 'Letra' },
            { id: 'lp5', text: 'semilla / amigo', answer: 'Palabra' },
            { id: 'lp6', text: '¡Qué lindo día hace hoy!', answer: 'Oración o signos de puntuación' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Unidades del sistema de escritura reconocidas.'
      },
      {
        id: 'len1_m9',
        order: 9,
        areaId: 'lengua',
        eje: 'Vocabulario',
        ap: 'AP Lengua 9',
        pci: 'PCI 1.º tramo · Palabras que nombran, califican y expresan acciones y familias de palabras',
        title: '9. Palabras para Nombrar, Describir y Actuar',
        narrative: 'Ordena las tarjetas del diccionario del grado separando qué nombra cosas, cómo son, qué hacen y qué palabras son familia.',
        requiredTool: 'libro_palabras1',
        beaconPos: { x: 9, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Nombran objetos o animales: perro, pelota, casa.',
          'Describen cómo es algo: grande, verde, suave.',
          'Expresan acciones: salta, corre, canta.',
          'Familia de palabras comparte raíz: pan, panadero, panadería.'
        ],
        data: {
          instruction: 'Clasifica cada tarjeta de vocabulario:',
          categories: ['Nombra algo', 'Dice cómo es (califica)', 'Expresa una acción', 'Familia de palabras'],
          items: [
            { id: 'vb1', text: 'perro / escuela', answer: 'Nombra algo' },
            { id: 'vb2', text: 'suave / rojo', answer: 'Dice cómo es (califica)' },
            { id: 'vb3', text: 'salta / dibuja', answer: 'Expresa una acción' },
            { id: 'vb4', text: 'zapato, zapatero, zapatería', answer: 'Familia de palabras' },
            { id: 'vb5', text: 'alto / pequeño', answer: 'Dice cómo es (califica)' },
            { id: 'vb6', text: 'camina / canta', answer: 'Expresa una acción' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Vocabulario y familias de palabras organizados.'
      },
      {
        id: 'len1_m10',
        order: 10,
        areaId: 'lengua',
        eje: 'Literatura',
        ap: 'AP Lengua 10',
        pci: 'PCI 1.º tramo · Exploración y disfrute de cuentos, poesías y renarración (4 libros en el año)',
        title: '10. Biblioteca de los Cuatro Libros',
        narrative: 'Ordena las escenas de un cuento tradicional escuchado en la biblioteca para volver a contárselo a tus compañeros.',
        requiredTool: 'libro_palabras1',
        beaconPos: { x: -10, z: -13 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Primero empieza el cuento presentando al conejo y su huerta.',
          'Después encuentra una zanahoria gigante, pide ayuda a sus amigos y al final celebran compartiendo la sopa.'
        ],
        data: {
          instruction: 'Ordena el cuento desde el principio (1) hasta el final (4) para volver a narrarlo:',
          steps: [
            { id: 'cu1a', text: 'Había una vez un conejo que plantó semillas en su huerta.', correctOrder: 1 },
            { id: 'cu1b', text: 'Creció una zanahoria tan grande que no podía sacarla solo.', correctOrder: 2 },
            { id: 'cu1c', text: 'Llamó al erizo y a la ardilla para tirar todos juntos de las hojas.', correctOrder: 3 },
            { id: 'cu1d', text: 'Sacaron la zanahoria y compartieron una rica sopa entre amigos.', correctOrder: 4 }
          ]
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Lengua de 1.º grado!'
      }
    ]
  },
  {
    id: 'ambiente',
    gradeId: '1ro',
    name: 'Ambiente, Cultura y Tecnología',
    worldTitle: 'Mi Casa, Escuela y Entorno Vivo',
    subtitle: 'Hogar y escuela, trabajos, pasado, convivencia, cuerpo externo, hábitos, animales, plantas y TIC',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.14)',
    biome: {
      skyColor: 0xc7efe2,
      fogColor: 0xc7efe2,
      groundTop: '#56b57a',
      groundSide: '#7f6249',
      rock: '#80909c',
      accentBlock: '#10b981',
      water: '#14b8a6',
      treeLeaf: '#16a34a',
      treeTrunk: '#664839',
      seed: 1003
    },
    toolCatalog: {
      llave_entorno1: {
        id: 'llave_entorno1',
        name: 'Lupa del Barrio y la Escuela 1.º',
        icon: 'compass',
        recipe: { tarjeta_lugar1: 2, sello_acuerdo1: 1 },
        description: 'Explora espacios de la casa y escuela, trabajos, pasado y acuerdos de convivencia.'
      },
      regadera_vida1: {
        id: 'regadera_vida1',
        name: 'Regadera de Seres Vivos 1.º',
        icon: 'microscope',
        recipe: { ficha_planta1: 2, jabon_habito1: 1 },
        description: 'Identifica partes externas del cuerpo, hábitos saludables, animales, plantas y cuidado.'
      }
    },
    missions: [
      {
        id: 'amb1_m1',
        order: 1,
        areaId: 'ambiente',
        eje: 'Lugares cotidianos',
        ap: 'AP Amb 1',
        pci: 'PCI 1.º tramo · Reconocimiento del hogar y la escuela, sus ambientes y usos',
        title: '1. Espacios de la Casa y la Escuela',
        narrative: 'Recorre los rincones cotidianos y agrupa cada espacio o mueble según pertenezca al hogar o a la escuela.',
        requiredTool: 'llave_entorno1',
        beaconPos: { x: 8, z: -7 },
        chestPositions: [
          { x: -6, z: 5, itemId: 'tarjeta_lugar1', label: 'Tarjeta de Lugar', clue: 'En la escuela compartimos el aula, el patio y la biblioteca con compañeros y docentes.' },
          { x: 5, z: 8, itemId: 'tarjeta_lugar1', label: 'Tarjeta de Lugar', clue: 'En casa descansamos, cocinamos y compartimos en familia.' },
          { x: -7, z: -7, itemId: 'sello_acuerdo1', label: 'Sello de Acuerdo', clue: 'Cuidar los espacios comunes beneficia a todos.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'El aula con pizarrón, la dirección y el patio de recreo son espacios de la escuela.',
          'La cocina y los dormitorios son espacios del hogar.'
        ],
        data: {
          instruction: 'Ubica cada espacio cotidiano según se use en la casa o en la escuela:',
          categories: ['Espacios del hogar', 'Espacios de la escuela'],
          items: [
            { id: 'ce1', text: 'El aula con bancos y pizarrón para aprender juntos', answer: 'Espacios de la escuela' },
            { id: 'ce2', text: 'La cocina donde la familia prepara los alimentos', answer: 'Espacios del hogar' },
            { id: 'ce3', text: 'El patio de recreos compartido con todos los grados', answer: 'Espacios de la escuela' },
            { id: 'ce4', text: 'El dormitorio donde dormimos y guardamos nuestra ropa', answer: 'Espacios del hogar' },
            { id: 'ce5', text: 'La biblioteca escolar con libros para pedir prestados', answer: 'Espacios de la escuela' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Espacios del hogar y la escuela reconocidos.'
      },
      {
        id: 'amb1_m2',
        order: 2,
        areaId: 'ambiente',
        eje: 'Entorno y trabajos',
        ap: 'AP Amb 2',
        pci: 'PCI 1.º tramo · Trabajos y profesiones del entorno urbano y rural',
        title: '2. Oficios y Trabajos de la Comunidad',
        narrative: 'Relaciona los trabajos de las personas del barrio y del campo con lo que hacen cada día.',
        requiredTool: 'llave_entorno1',
        beaconPos: { x: -11, z: -6 },
        chestPositions: [
          { x: 10, z: -4, itemId: 'ficha_planta1', label: 'Ficha de Planta', clue: 'Las plantas necesitan agua, luz y tierra.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Panadero, médica, docente y agricultor cumplen roles importantes para toda la comunidad.',
          'Observa si su tarea es producir alimentos, enseñar/cuidar la salud o construir/transportar.'
        ],
        data: {
          instruction: 'Clasifica cada oficio según la tarea principal que realiza:',
          categories: ['Trabajos de la ciudad y servicios', 'Trabajos rurales (en el campo / huerta)'],
          items: [
            { id: 'of1', text: 'Agricultor que siembra y cuida verduras en la chacra', answer: 'Trabajos rurales (en el campo / huerta)' },
            { id: 'of2', text: 'Chofer de colectivo que traslada vecinos por las calles', answer: 'Trabajos de la ciudad y servicios' },
            { id: 'of3', text: 'Persona que atiende la granja y cuida gallinas y vacas', answer: 'Trabajos rurales (en el campo / huerta)' },
            { id: 'of4', text: 'Médica y enfermero que cuidan la salud en el centro de salud', answer: 'Trabajos de la ciudad y servicios' },
            { id: 'of5', text: 'Maestra que enseña a leer, contar y convivir en el aula', answer: 'Trabajos de la ciudad y servicios' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Oficios y profesiones del entorno identificados.'
      },
      {
        id: 'amb1_m3',
        order: 3,
        areaId: 'ambiente',
        eje: 'Cambios en el tiempo',
        ap: 'AP Amb 2',
        pci: 'PCI 1.º tramo · Comparación sencilla de objetos, juegos, iluminación y transporte con el pasado',
        title: '3. Objetos de Antes y de Ahora',
        narrative: 'Visita el museo del pueblo para comparar cómo se iluminaban, viajaban o jugaban nuestros abuelos frente a la actualidad.',
        requiredTool: 'llave_entorno1',
        beaconPos: { x: 12, z: 6 },
        chestPositions: [
          { x: -10, z: 5, itemId: 'ficha_planta1', label: 'Ficha de Planta', clue: 'La raíz sostiene la planta en la tierra.' }
        ],
        challengeType: 'classifier_buckets',
        hints: [
          'Antes se usaban faroles de vela, cocinas a leña o carros con caballos; hoy usamos lámparas eléctricas y colectivos.',
          'Algunas costumbres como jugar en la plaza o celebrar en familia siguen existiendo.'
        ],
        data: {
          instruction: 'Clasifica cada objeto o costumbre según sea de épocas pasadas o actual:',
          categories: ['Del pasado (época de abuelos o colonial)', 'De la actualidad'],
          items: [
            { id: 'pa1', text: 'Iluminar las habitaciones con velas y faroles de aceite', answer: 'Del pasado (época de abuelos o colonial)' },
            { id: 'pa2', text: 'Encender lámparas eléctricas apretando una tecla de luz', answer: 'De la actualidad' },
            { id: 'pa3', text: 'Viajar en carreta tirada por bueyes por caminos de tierra', answer: 'Del pasado (época de abuelos o colonial)' },
            { id: 'pa4', text: 'Mirar información o comunicarnos con una computadora o tablet', answer: 'De la actualidad' },
            { id: 'pa5', text: 'Lavar la ropa a mano en el río o con tabla de madera', answer: 'Del pasado (época de abuelos o colonial)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Comparación sencilla entre pasado y presente lograda.'
      },
      {
        id: 'amb1_m4',
        order: 4,
        areaId: 'ambiente',
        eje: 'Convivencia',
        ap: 'AP Amb 3',
        pci: 'PCI 1.º tramo · Acuerdos de convivencia escolar y familiar con valores de paz, turnos y respeto',
        title: '4. Acuerdos para Convivir en Paz',
        narrative: 'Ayuda a dos amigos del patio a ponerse de acuerdo respetando los turnos y cuidando los juegos compartidos.',
        requiredTool: 'llave_entorno1',
        beaconPos: { x: -12, z: 7 },
        chestPositions: [
          { x: 2, z: -13, itemId: 'jabon_habito1', label: 'Jabón de Higiene', clue: 'Lavarse las manos con agua y jabón cuida nuestra salud.' }
        ],
        challengeType: 'evidence_argument',
        hints: [
          'Cuando dos chicos quieren usar la misma hamaca, respetar turnos y pedir por favor evita peleas.',
          'Las reglas acordadas valen para todos por igual.'
        ],
        data: {
          passage: 'Situación en el recreo: "Dos compañeros llegaron juntos a la única hamaca libre del patio. Uno propuso empujar para subir primero, pero la otra compañera propuso contar hasta veinte por turno para que los dos puedan hamacarse."',
          literalPrompt: '¿Qué solución justa propuso la compañera para resolver el problema?',
          evidenceOptions: [
            'Romper la hamaca',
            'Contar hasta veinte por turno para que los dos puedan usarla',
            'Gritar hasta que venga alguien',
            'Esconder la pelota'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Qué valor practicamos cuando respetamos turnos y cuidamos los juegos de la escuela?',
          inferentialOptions: [
            'La convivencia pacífica, la justicia y el respeto mutuo',
            'El egoísmo',
            'El desorden',
            'No compartir nunca'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 150,
        unlockMessage: 'Acuerdos de convivencia y respeto construidos.'
      },
      {
        id: 'amb1_m5',
        order: 5,
        areaId: 'ambiente',
        eje: 'Cuidado del cuerpo',
        ap: 'AP Amb 4',
        pci: 'PCI 1.º tramo · Principales estructuras externas del cuerpo (cabeza, hombros, brazos, piernas) y respeto por diferencias',
        title: '5. Partes Externas de Nuestro Cuerpo',
        narrative: 'Con la Regadera de Seres Vivos 1.º, ubica las partes externas visibles del cuerpo y relaciónalas con lo que nos permiten hacer.',
        requiredTool: 'regadera_vida1',
        beaconPos: { x: 4, z: 14 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'En la cabeza están los ojos, orejas, nariz y boca.',
          'Los brazos y manos sirven para abrazar, agarrar objetos y dibujar.',
          'Las piernas y pies sostienen el cuerpo para caminar, correr y saltar.'
        ],
        data: {
          instruction: 'Ubica cada parte externa del cuerpo en la zona que corresponde:',
          categories: ['Cabeza y cara', 'Tronco, brazos y manos', 'Piernas y pies'],
          items: [
            { id: 'cp1a', text: 'Ojos, nariz, boca y orejas', answer: 'Cabeza y cara' },
            { id: 'cp1b', text: 'Hombros, codos y dedos de las manos para agarrar un lápiz', answer: 'Tronco, brazos y manos' },
            { id: 'cp1c', text: 'Rodillas, tobillos y pies para caminar y saltar', answer: 'Piernas y pies' },
            { id: 'cp1d', text: 'Pelo y frente en lo alto del cuerpo', answer: 'Cabeza y cara' },
            { id: 'cp1e', text: 'Pecho, espalda y brazos para abrazar a un amigo', answer: 'Tronco, brazos y manos' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Partes externas del cuerpo identificadas con respeto.'
      },
      {
        id: 'amb1_m6',
        order: 6,
        areaId: 'ambiente',
        eje: 'Hábitos saludables',
        ap: 'AP Amb 5',
        pci: 'PCI 1.º tramo · Higiene personal, lavado de manos y cuidado de sí mismo y los demás',
        title: '6. Rutina Saludable de Cada Día',
        narrative: 'Ordena los pasos correctos para lavarnos bien las manos antes de merendar en el jardín y cuidar la salud.',
        requiredTool: 'regadera_vida1',
        beaconPos: { x: 14, z: -2 },
        chestPositions: [],
        challengeType: 'sequence_order',
        hints: [
          'Primero mojamos las manos y ponemos jabón.',
          'Luego frotamos bien palmas, dedos y uñas, enjuagamos con agua limpia y secamos con una toalla limpia.'
        ],
        data: {
          instruction: 'Ordena los 4 pasos de un buen lavado de manos:',
          steps: [
            { id: 'lv1a', text: 'Mojar las manos con agua limpia y colocar jabón.', correctOrder: 1 },
            { id: 'lv1b', text: 'Frotar bien las palmas, entre los dedos y las uñas formando espuma.', correctOrder: 2 },
            { id: 'lv1c', text: 'Enjuagar toda la espuma con agua limpia y cerrar la canilla.', correctOrder: 3 },
            { id: 'lv1d', text: 'Secar las manos con una toalla limpia antes de comer.', correctOrder: 4 }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Hábitos de higiene y cuidado personal ordenados.'
      },
      {
        id: 'amb1_m7',
        order: 7,
        areaId: 'ambiente',
        eje: 'Seres vivos y entorno',
        ap: 'AP Amb 6',
        pci: 'PCI 1.º tramo · Diferenciación entre seres vivos y elementos sin vida',
        title: '7. Seres Vivos y Elementos sin Vida',
        narrative: 'Observa lo que hay en el parque del mundo voxel y separa qué tiene vida (nace, crece, necesita alimento y agua) de lo que no tiene vida.',
        requiredTool: 'regadera_vida1',
        beaconPos: { x: -4, z: 13 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Las plantas, animales y personas son seres vivos: nacen, crecen, se alimentan y responden al entorno.',
          'Las piedras, el agua, el sol o un banco de madera no son seres vivos.'
        ],
        data: {
          instruction: 'Clasifica cada elemento observado en el parque:',
          categories: ['Ser vivo (nace, crece, necesita agua/alimento)', 'Elemento sin vida'],
          items: [
            { id: 'sv1a', text: 'Un rosal con flores y hojas verdes', answer: 'Ser vivo (nace, crece, necesita agua/alimento)' },
            { id: 'sv1b', text: 'Una piedra gris del sendero', answer: 'Elemento sin vida' },
            { id: 'sv1c', text: 'Una hormiga llevando una hojita', answer: 'Ser vivo (nace, crece, necesita agua/alimento)' },
            { id: 'sv1d', text: 'Un banco de madera o una regadera de plástico', answer: 'Elemento sin vida' },
            { id: 'sv1e', text: 'Un pajarito que busca semillas y agua', answer: 'Ser vivo (nace, crece, necesita agua/alimento)' },
            { id: 'sv1f', text: 'El agua del arroyo o la arena del patio', answer: 'Elemento sin vida' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Seres vivos diferenciados de elementos sin vida.'
      },
      {
        id: 'amb1_m8',
        order: 8,
        areaId: 'ambiente',
        eje: 'Diversidad animal',
        ap: 'AP Amb 6',
        pci: 'PCI 1.º tramo · Clasificación de animales según dónde viven, cómo se desplazan y su cubierta corporal',
        title: '8. Animales: ¿Cómo se Mueven y Cubren?',
        narrative: 'Observa animales del entorno y agrúpalos según cómo se desplazan o qué cubre su cuerpo.',
        requiredTool: 'regadera_vida1',
        beaconPos: { x: -13, z: -2 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'Las aves tienen plumas y alas para volar o caminar.',
          'Los peces tienen escamas y aletas para nadar en el agua.',
          'Perros, gatos y guanacos tienen pelos y patas para caminar o correr.'
        ],
        data: {
          instruction: 'Agrupa cada animal según su cubierta corporal y forma de moverse:',
          categories: ['Tiene pelos y camina en tierra', 'Tiene plumas y vuela', 'Tiene escamas y nada en el agua'],
          items: [
            { id: 'an1a', text: 'Zorro y perro (cuatro patas y cuerpo cubierto de pelos)', answer: 'Tiene pelos y camina en tierra' },
            { id: 'an1b', text: 'Paloma y hornero (dos alas y cuerpo cubierto de plumas)', answer: 'Tiene plumas y vuela' },
            { id: 'an1c', text: 'Pez del río (aletas y cuerpo con escamas)', answer: 'Tiene escamas y nada en el agua' },
            { id: 'an1d', text: 'Caballo y conejo (corren o saltan en tierra con pelos)', answer: 'Tiene pelos y camina en tierra' },
            { id: 'an1e', text: 'Colibrí y gorrión (plumas livianas para volar)', answer: 'Tiene plumas y vuela' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Animales clasificados por desplazamiento y cubierta.'
      },
      {
        id: 'amb1_m9',
        order: 9,
        areaId: 'ambiente',
        eje: 'Plantas del entorno',
        ap: 'AP Amb 7',
        pci: 'PCI 1.º tramo · Partes principales de las plantas (raíz, tallo, hoja, flor, fruto, semilla) y cuidado',
        title: '9. Las Partes de la Planta en la Maceta',
        narrative: 'Observa las macetas del patio y relaciona cada parte de la planta con su característica principal.',
        requiredTool: 'regadera_vida1',
        beaconPos: { x: 10, z: 12 },
        chestPositions: [],
        challengeType: 'classifier_buckets',
        hints: [
          'La raíz crece debajo de la tierra y toma agua.',
          'El tallo sostiene la planta hacia arriba y las hojas verdes reciben la luz del Sol.',
          'Las flores, frutos y semillas permiten que nazcan nuevas plantas.'
        ],
        data: {
          instruction: 'Ubica cada parte de la planta según dónde está o para qué sirve:',
          categories: ['Debajo o sosteniendo (Raíz y tallo)', 'En las ramas (Hojas, flores, frutos y semillas)'],
          items: [
            { id: 'pl1a', text: 'Raíz: está enterrada y toma agua del suelo', answer: 'Debajo o sosteniendo (Raíz y tallo)' },
            { id: 'pl1b', text: 'Hojas verdes que reciben la luz del sol', answer: 'En las ramas (Hojas, flores, frutos y semillas)' },
            { id: 'pl1c', text: 'Tallo: sostiene la planta y lleva agua a las hojas', answer: 'Debajo o sosteniendo (Raíz y tallo)' },
            { id: 'pl1d', text: 'Flor de colores que luego forma el fruto', answer: 'En las ramas (Hojas, flores, frutos y semillas)' },
            { id: 'pl1e', text: 'Semilla guardada adentro del fruto para plantar otra planta', answer: 'En las ramas (Hojas, flores, frutos y semillas)' }
          ]
        },
        rewardXp: 150,
        unlockMessage: 'Partes de las plantas y su cuidado identificados.'
      },
      {
        id: 'amb1_m10',
        order: 10,
        areaId: 'ambiente',
        eje: 'Tecnología y ambiente',
        ap: 'AP Amb 8',
        pci: 'PCI 1.º tramo · Uso de tecnología para resolver problemas y cuidado ambiental (residuos, transporte sustentable)',
        title: '10. Cuidamos el Barrio con Buenas Ideas',
        narrative: 'Ayuda al equipo escolar a elegir herramientas tecnológicas y acciones responsables para separar residuos y moverse sin contaminar.',
        requiredTool: 'regadera_vida1',
        beaconPos: { x: -9, z: -13 },
        chestPositions: [],
        challengeType: 'evidence_argument',
        hints: [
          'Separar plásticos y papeles limpios de los restos de comida ayuda a reciclar.',
          'Ir caminando o en bicicleta en tramos cortos cuida el aire.'
        ],
        data: {
          passage: 'Cartel del club ecológico de 1.º grado: "Para cuidar nuestro patio usamos dos cestos de colores: uno verde para botellas y papeles reciclables, y otro para restos de frutas. Además, quienes viven cerca vienen caminando o en bicicleta para cuidar el aire."',
          literalPrompt: '¿Para qué sirve el cesto verde del patio según el cartel?',
          evidenceOptions: [
            'Para guardar juguetes rotos sin limpiar',
            'Para juntar botellas y papeles reciclables separados de los restos de comida',
            'Para poner agua caliente',
            'Para guardar zapatillas'
          ],
          literalAnswerIndex: 1,
          inferentialPrompt: '¿Por qué conviene ir caminando o en bicicleta en recorridos cortos cerca de la escuela?',
          inferentialOptions: [
            'Porque es un transporte sustentable que no produce humo ni contamina el aire',
            'Porque gasta mucha nafta',
            'Porque ensucia las veredas',
            'Porque hace mucho ruido'
          ],
          inferentialAnswerIndex: 0
        },
        rewardXp: 180,
        unlockMessage: '¡Completaste los 10 desafíos de Ambiente, Cultura y Tecnología de 1.º grado!'
      }
    ]
  }
];
