/**
 * ICEICRAFT - Catálogo unificado de tipos de actividad y plantillas iniciales
 * Compartido entre el motor de desafíos (/js/challenges.js) y el editor docente (/js/consigna_editor.js).
 */

export const ACTIVITY_TYPE_DEFS = [
  {
    id: 'true_false',
    label: 'Verdadero o Falso',
    summary: 'Lista de afirmaciones para validar como Verdadero o Falso.'
  },
  {
    id: 'multiple_choice',
    label: 'Opción múltiple',
    summary: 'Una o más preguntas con opciones de respuesta única (y lectura opcional).'
  },
  {
    id: 'drag_drop',
    label: 'Arrastrar y soltar',
    summary: 'Fichas móviles para arrastrar (o tocar) hacia zonas o categorías destino.'
  },
  {
    id: 'sequence_order',
    label: 'Ordenar pasos',
    summary: 'Secuencia cronológica o procedimiento lógico para ordenar del 1 al N.'
  },
  {
    id: 'fill_blanks',
    label: 'Completar espacios',
    summary: 'Oraciones o enunciados con espacios en blanco para escribir la respuesta.'
  },
  {
    id: 'match_pairs',
    label: 'Asociar / Unir pares',
    summary: 'Relacionar conceptos de la izquierda con su pareja correcta.'
  },
  {
    id: 'classifier_buckets',
    label: 'Clasificar en categorías',
    summary: 'Agrupar elementos dentro de categorías definidas por el docente.'
  },
  {
    id: 'multi_calc',
    label: 'Completar cálculos numéricos',
    summary: 'Campos numéricos con unidades y verificación conceptual opcional.'
  },
  {
    id: 'evidence_argument',
    label: 'Lectura y evidencia (2 preguntas)',
    summary: 'Texto o caso de lectura con pregunta literal y pregunta inferencial.'
  },
  {
    id: 'number_mechanism',
    label: 'Laboratorio numérico + recta',
    summary: 'Engranajes numéricos, recta racional (0 a 1) y selección múltiple.'
  },
  {
    id: 'geometry_simela',
    label: 'Laboratorio geométrico SIMELA',
    summary: 'Esquema prismático 3D, cálculos de medidas y clasificación de cuerpos.'
  },
  {
    id: 'stats_lab',
    label: 'Laboratorio de estadística y azar',
    summary: 'Gráfico de barras, moda/media/mediana y clasificación de sucesos.'
  },
  {
    id: 'proportion_table',
    label: 'Tablas de proporcionalidad',
    summary: 'Tablas directa e inversa para completar y detector no proporcional.'
  }
];

export function getActivityTypeLabel(type) {
  return ACTIVITY_TYPE_DEFS.find((t) => t.id === type)?.label || String(type || '').replaceAll('_', ' ');
}

export function createDefaultChallengeData(type, baseData = {}) {
  const existingInstruction = baseData?.instruction || '';
  const existingPassage = baseData?.passage || '';

  switch (type) {
    case 'true_false':
      return {
        passage: existingPassage,
        instruction: existingInstruction || 'Indica si cada afirmación es Verdadera o Falsa:',
        statements: [
          { id: 'tf1', text: 'Primera afirmación para analizar en la misión.', answer: true },
          { id: 'tf2', text: 'Segunda afirmación (ejemplo falso para corregir).', answer: false },
          { id: 'tf3', text: 'Tercera afirmación vinculada al contenido trabajado.', answer: true }
        ]
      };

    case 'multiple_choice':
      return {
        passage: existingPassage,
        questions: [
          {
            id: 'mc1',
            prompt: '¿Cuál de las siguientes opciones responde correctamente a la consigna?',
            options: [
              'Opción A (respuesta correcta)',
              'Opción B (distractor)',
              'Opción C (distractor)'
            ],
            answerIndex: 0
          }
        ]
      };

    case 'drag_drop':
      return {
        instruction: existingInstruction || 'Arrastra (o toca y coloca) cada ficha en la zona correcta:',
        zones: [
          { id: 'z1', label: 'Grupo A' },
          { id: 'z2', label: 'Grupo B' }
        ],
        tokens: [
          { id: 'tk1', text: 'Elemento 1 del Grupo A', targetZoneId: 'z1' },
          { id: 'tk2', text: 'Elemento 2 del Grupo B', targetZoneId: 'z2' },
          { id: 'tk3', text: 'Elemento 3 del Grupo A', targetZoneId: 'z1' }
        ]
      };

    case 'sequence_order':
      return {
        instruction: existingInstruction || 'Ordena los pasos del 1 al 3 según correspondan:',
        steps: [
          { id: 's1', text: 'Primer paso de la secuencia', correctOrder: 1 },
          { id: 's2', text: 'Segundo paso de la secuencia', correctOrder: 2 },
          { id: 's3', text: 'Tercer paso de la secuencia', correctOrder: 3 }
        ]
      };

    case 'fill_blanks':
      return {
        instruction: existingInstruction || 'Completa cada espacio en blanco con la palabra o número correcto:',
        items: [
          { id: 'fb1', before: 'El agua en estado sólido se llama', after: '.', answer: 'hielo' },
          { id: 'fb2', before: 'Una semana completa tiene', after: 'días.', answer: '7' }
        ]
      };

    case 'match_pairs':
      return {
        instruction: existingInstruction || 'Asocia cada concepto de la izquierda con su pareja correcta:',
        pairs: [
          { id: 'mp1', left: 'Concepto 1', right: 'Definición o pareja 1' },
          { id: 'mp2', left: 'Concepto 2', right: 'Definición o pareja 2' },
          { id: 'mp3', left: 'Concepto 3', right: 'Definición o pareja 3' }
        ]
      };

    case 'classifier_buckets':
      return {
        instruction: existingInstruction || 'Clasifica cada elemento en su categoría correspondiente:',
        categories: ['Categoría 1', 'Categoría 2'],
        items: [
          { id: 'cb1', text: 'Elemento A', answer: 'Categoría 1' },
          { id: 'cb2', text: 'Elemento B', answer: 'Categoría 2' },
          { id: 'cb3', text: 'Elemento C', answer: 'Categoría 1' }
        ]
      };

    case 'multi_calc':
      return {
        inputs: [
          { id: 'c1', label: 'Primer resultado esperado', unit: '', answer: 10 },
          { id: 'c2', label: 'Segundo resultado esperado', unit: '', answer: 25 }
        ],
        pick: {
          prompt: 'Selecciona la conclusión correcta:',
          options: ['Conclusión correcta', 'Alternativa incorrecta 1', 'Alternativa incorrecta 2'],
          answerIndex: 0
        }
      };

    case 'evidence_argument':
      return {
        passage: existingPassage || 'Escribe aquí el texto breve, fuente o situación problemática para analizar.',
        literalPrompt: '1. Según el texto, ¿qué dato o hecho aparece de manera explícita?',
        evidenceOptions: ['Respuesta basada en el texto', 'Opción incorrecta 1', 'Opción incorrecta 2'],
        literalAnswerIndex: 0,
        inferentialPrompt: '2. ¿Qué conclusión o idea principal se desprende de la lectura?',
        inferentialOptions: ['Conclusión válida', 'Opción incorrecta 1', 'Opción incorrecta 2'],
        inferentialAnswerIndex: 0
      };

    case 'number_mechanism':
      return {
        dials: [
          { id: 'd1', label: 'Valor del dial 1', min: 0, max: 50, step: 1, initial: 10, answer: 20, unit: '' },
          { id: 'd2', label: 'Valor del dial 2', min: 0, max: 50, step: 1, initial: 5, answer: 15, unit: '' }
        ],
        numberLineTitle: '2. Recta numérica (0 a 1)',
        numberLine: { prompt: 'Ubica 0,50 en la recta numérica:', min: 0, max: 1, step: 0.05, answer: 0.5, tolerance: 0.04 },
        scientificPickTitle: '3. Verificación numérica',
        scientificPick: {
          prompt: '¿Qué expresión equivale a la mitad de la unidad?',
          options: ['1/4', '1/2', '3/4'],
          answerIndex: 1
        }
      };

    case 'geometry_simela':
      return {
        diagramTitle: 'Esquema del depósito prismático',
        tank: { lengthM: 4, widthM: 2, heightCm: 100 },
        questions: [
          { id: 'g1', label: 'Altura expresada en metros', unit: 'm', answer: 1 },
          { id: 'g2', label: 'Volumen total (4 × 2 × 1)', unit: 'm³', answer: 8 }
        ],
        solidClassify: {
          prompt: '¿Qué cuerpo geométrico representa el depósito?',
          options: ['Prisma rectangular', 'Pirámide triangular', 'Cilindro'],
          answerIndex: 0
        }
      };

    case 'stats_lab':
      return {
        diagramTitle: 'Frecuencia de registros observados',
        dataset: [
          { label: 'Lun', value: 4 },
          { label: 'Mar', value: 6 },
          { label: 'Mié', value: 4 },
          { label: 'Jue', value: 6 }
        ],
        modaAnswer: 4,
        mediaAnswer: 5,
        categories: ['Seguro', 'Posible', 'Imposible'],
        events: [
          { id: 'ev1', text: 'Obtener un número menor que 10 en este registro', answer: 'Seguro' },
          { id: 'ev2', text: 'Que mañana el valor sea 5', answer: 'Posible' }
        ]
      };

    case 'proportion_table':
      return {
        directTable: {
          title: 'Proporcionalidad directa',
          xLabel: 'Cajas',
          yLabel: 'Unidades',
          rows: [
            { x: 1, y: 5, editable: false },
            { x: 2, y: null, editable: true, answer: 10 },
            { x: 4, y: null, editable: true, answer: 20 }
          ]
        },
        inverseTable: {
          title: 'Proporcionalidad inversa',
          xLabel: 'Personas',
          yLabel: 'Horas',
          rows: [
            { x: 2, y: 6, editable: false },
            { x: 3, y: null, editable: true, answer: 4 },
            { x: 6, y: null, editable: true, answer: 2 }
          ]
        },
        nonProportionalPick: {
          prompt: '¿Cuál de estas situaciones NO es proporcional?',
          options: ['Costo fijo de envío + precio por unidad', 'Precio exacto por kilogramo sin recargo'],
          answerIndex: 0
        }
      };

    default:
      return {};
  }
}
