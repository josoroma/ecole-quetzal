import type { BarQuestionKind, BarTone } from '@/lib/labs/bar-chart/types'
import type { L10n } from '@/lib/i18n/types'

/** The drawing, in its own units: bars run to the right from the track start. */
export const CHART_WIDTH = 360
export const LABEL_END_X = 124
export const TRACK_START = 136
export const TRACK_END = 300
export const AXIS_TOP = 34
export const ROW_HEIGHT = 34
export const BAR_HEIGHT = 20
export const HANDLE_RADIUS = 7
export const VALUE_GAP = 13
export const BOTTOM_PADDING = 10
export const LABEL_LINE_HEIGHT = 12
/** Letters that fit in the label column before the text goes to the next line. */
export const LABEL_MAX_CHARS = 23
export const LABEL_MAX_LINES = 2

/** Steps worth 1, 2 or 5 times a power of ten, from the largest to the smallest. */
export const STEP_CANDIDATES = [
  1000000, 500000, 200000, 100000, 50000, 20000, 10000, 5000, 2000, 1000, 500,
  200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01,
]
/** A bar is easier to set when it has this many steps or more. */
export const MIN_STEPS = 10
export const MAX_STEPS = 60
/** Marks on the axis: no more than this many. */
export const MAX_TICKS = 8
export const TICK_FACTORS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]

export const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
}

/** The order of the questions; after the last one the loop starts again with other bars. */
export const QUESTION_KINDS: BarQuestionKind[] = [
  'largest',
  'smallest',
  'difference',
  'total',
]

export const BAR_TONES: Record<BarTone, string> = {
  build: 'fill-maths',
  right: 'fill-good',
  asked: 'fill-signal',
  dim: 'fill-maths/35',
}

export const BAR_CHART_TEXT = {
  build: {
    fr: 'Construis le graphique : glisse chaque barre jusqu’à la valeur du tableau.',
    es: 'Construye el gráfico: arrastra cada barra hasta el valor de la tabla.',
  },
  buildHint: {
    fr: 'Regarde « {label} » : le tableau indique {value} {unit}.',
    es: 'Mira «{label}»: la tabla indica {value} {unit}.',
  },
  buildDone: {
    fr: 'Le graphique est juste : chaque barre a la valeur du tableau.',
    es: 'El gráfico está bien: cada barra tiene el valor de la tabla.',
  },
  fill: { fr: 'Remplis-le pour moi', es: 'Rellénalo por mí' },
  toQuestions: { fr: 'Les questions', es: 'Las preguntas' },
  next: { fr: 'Une autre question', es: 'Otra pregunta' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  largest: {
    fr: 'Quelle est la barre la plus longue ?',
    es: '¿Cuál es la barra más larga?',
  },
  smallest: {
    fr: 'Quelle est la barre la plus courte ?',
    es: '¿Cuál es la barra más corta?',
  },
  difference: {
    fr: 'De combien la barre « {a} » est-elle plus longue que la barre « {b} » ? (en {unit})',
    es: '¿Cuánto más larga es la barra «{a}» que la barra «{b}»? (en {unit})',
  },
  total: {
    fr: 'Quel est le total de toutes les barres ? (en {unit})',
    es: '¿Cuál es el total de todas las barras? (en {unit})',
  },
  hintLargest: {
    fr: 'Compare la fin des barres : la bonne va le plus loin sur la graduation.',
    es: 'Compara el final de las barras: la correcta llega más lejos en la graduación.',
  },
  hintSmallest: {
    fr: 'Compare la fin des barres : la bonne s’arrête le plus tôt sur la graduation.',
    es: 'Compara el final de las barras: la correcta se detiene antes en la graduación.',
  },
  hintDifference: {
    fr: 'Lis les deux valeurs, puis enlève la petite à la grande : {a} − {b}.',
    es: 'Lee los dos valores y réstale el pequeño al grande: {a} − {b}.',
  },
  hintTotal: {
    fr: 'Additionne les valeurs de toutes les barres, l’une après l’autre.',
    es: 'Suma los valores de todas las barras, una después de otra.',
  },
  doneLargest: {
    fr: 'Oui : « {label} » est la plus longue, avec {value} {unit}.',
    es: 'Sí: «{label}» es la más larga, con {value} {unit}.',
  },
  doneSmallest: {
    fr: 'Oui : « {label} » est la plus courte, avec {value} {unit}.',
    es: 'Sí: «{label}» es la más corta, con {value} {unit}.',
  },
  doneDifference: {
    fr: 'Oui : {a} − {b} = {answer} {unit}.',
    es: 'Sí: {a} − {b} = {answer} {unit}.',
  },
  doneTotal: {
    fr: 'Oui : {sum} = {answer} {unit}.',
    es: 'Sí: {sum} = {answer} {unit}.',
  },
  tableLabel: { fr: 'Catégorie', es: 'Categoría' },
  tableValue: { fr: 'Tableau', es: 'Tabla' },
  tableMine: { fr: 'Ton graphique', es: 'Tu gráfico' },
  statRight: { fr: 'Barres justes', es: 'Barras correctas' },
  statStep: { fr: 'Un cran vaut', es: 'Una marca vale' },
  statQuestion: { fr: 'Question', es: 'Pregunta' },
  statTotal: { fr: 'Barres', es: 'Barras' },
  selectedBar: {
    fr: 'Barre choisie : {label}',
    es: 'Barra elegida: {label}',
  },
  reading: {
    fr: 'Chaque trait de la graduation vaut {step} {unit}. Pour lire une barre, regarde où elle s’arrête sur la graduation, puis compare avec le tableau.',
    es: 'Cada raya de la graduación vale {step} {unit}. Para leer una barra, mira dónde se detiene en la graduación y compárala con la tabla.',
  },
} satisfies Record<string, L10n>
