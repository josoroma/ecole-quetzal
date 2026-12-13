import type { L10n } from '@/lib/i18n/types'
import type {
  ChipState,
  PlaceRound,
  QuestKind,
} from '@/lib/labs/timeline/types'

export const LINE_WIDTH = 340
/** Empty margin left and right of the axis. */
export const LINE_PAD = 22
export const FRAME_TOP = 6

export const CHIP_HEIGHT = 40
export const CHIP_PITCH = 46
/** Smallest gap between two labels of one row. */
export const CHIP_GAP = 4
export const CHIP_PAD = 7
export const CHIP_MIN_WIDTH = 46
/** Longest line of a label, in characters, before it wraps. */
export const LABEL_CHARS = 16
/** Estimated width of one character of a label, and of a date in bold. */
export const CHAR_WIDTH = 6
export const DATE_CHAR_WIDTH = 6.5
export const TEXT_LINE = 11.5
export const MIN_ROWS = 2

export const LEADER_GAP = 12
export const BAND_HEIGHT = 10
export const BAND_PITCH = 14
/** Space between the lowest band and the axis: room for the dots. */
export const AXIS_GAP = 9
export const DOT_RADIUS = 6
/** Height under the axis for the graduations and their years. */
export const TICK_ZONE = 34
/** Height of the small overview bar and its margin. */
export const MAP_ZONE = 18
export const MAP_HEIGHT = 8

export const ZOOMS = [1, 2, 4, 8, 16]
/** The window never shows fewer years than this. */
export const MIN_WINDOW_YEARS = 10
export const MAX_TICKS = 6
export const NICE_STEPS = [
  1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000,
]
/** An end part shorter than this share of a step joins its neighbour. */
export const MIN_SLOT_SHARE = 0.75

export const ROMAN: [number, string][] = [
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

/** The questions of the explorer, from the most direct to the finest. */
export const QUEST_KINDS: QuestKind[] = [
  'oldest',
  'latest',
  'after',
  'before',
  'century',
  'longest',
]

/** The text key of each question, and of the sentence for a right answer. */
export const QUEST_ASK = {
  oldest: 'questOldest',
  latest: 'questLatest',
  after: 'questAfter',
  before: 'questBefore',
  century: 'questCentury',
  longest: 'questLongest',
} as const satisfies Record<QuestKind, string>

export const QUEST_DONE = {
  oldest: 'doneOldest',
  latest: 'doneLatest',
  after: 'doneAfter',
  before: 'doneBefore',
  century: 'doneCentury',
  longest: 'doneLongest',
} as const satisfies Record<QuestKind, string>

/** The placing game: dates shown, then from memory, then on a finer line. */
export const PLACE_ROUNDS: PlaceRound[] = [
  { showsDates: true, maxSlots: 5 },
  { showsDates: false, maxSlots: 5 },
  { showsDates: false, maxSlots: 8 },
]

/** One colour per event: its dot or band and the mark on its label share it. */
export const EVENT_TONES = [
  'fill-histoire',
  'fill-maths',
  'fill-sciences',
  'fill-anglais',
  'fill-francais',
  'fill-methodo',
]

export const CHIP_STYLES: Record<ChipState, string> = {
  idle: 'stroke-foreground/25',
  picked: 'stroke-signal stroke-2',
  right: 'stroke-good stroke-2',
}

export const SLOT_STYLES = {
  even: 'fill-muted/70 hover:fill-signal/15',
  odd: 'fill-muted/25 hover:fill-signal/15',
  missed: 'fill-bad/20',
}

export const TIMELINE_TEXT = {
  bce: { fr: 'av. J.-C.', es: 'a. C.' },
  origin: { fr: 'J.-C.', es: 'año 1' },
  yearOne: { fr: 'l’an 1', es: 'el año 1' },
  century: { fr: '{roman}e siècle', es: 'siglo {roman}' },
  centuryFirst: { fr: 'Ier siècle', es: 'siglo I' },
  yearWord: { fr: 'an', es: 'año' },
  yearsWord: { fr: 'ans', es: 'años' },
  fromTo: { fr: 'de {from} à {to}', es: 'de {from} a {to}' },

  questOldest: {
    fr: 'Touche l’évènement le plus ancien de la frise.',
    es: 'Toca el acontecimiento más antiguo de la línea del tiempo.',
  },
  questLatest: {
    fr: 'Touche l’évènement le plus récent, celui qui commence le plus tard.',
    es: 'Toca el acontecimiento más reciente, el que empieza más tarde.',
  },
  questAfter: {
    fr: 'Touche ce qui vient juste après « {subject} ».',
    es: 'Toca lo que viene justo después de «{subject}».',
  },
  questBefore: {
    fr: 'Touche ce qui vient juste avant « {subject} ».',
    es: 'Toca lo que viene justo antes de «{subject}».',
  },
  questCentury: {
    fr: 'Touche un évènement du {century}.',
    es: 'Toca un acontecimiento del {century}.',
  },
  questLongest: {
    fr: 'Touche la période la plus longue.',
    es: 'Toca el período más largo.',
  },

  doneOldest: {
    fr: 'Oui. « {label} » ({date}) est le plus ancien : rien ne commence avant sur cette frise.',
    es: 'Sí. «{label}» ({date}) es el más antiguo: nada empieza antes en esta línea del tiempo.',
  },
  doneLatest: {
    fr: 'Oui. « {label} » ({date}) est le plus récent de cette frise.',
    es: 'Sí. «{label}» ({date}) es el más reciente de esta línea del tiempo.',
  },
  doneAfter: {
    fr: 'Oui. « {label} » ({date}) vient juste après « {subject} » ({subjectDate}).',
    es: 'Sí. «{label}» ({date}) viene justo después de «{subject}» ({subjectDate}).',
  },
  doneBefore: {
    fr: 'Oui. « {label} » ({date}) vient juste avant « {subject} » ({subjectDate}).',
    es: 'Sí. «{label}» ({date}) viene justo antes de «{subject}» ({subjectDate}).',
  },
  doneCentury: {
    fr: 'Oui. « {label} », c’est {date} : une date du {century}.',
    es: 'Sí. «{label}» es {date}: una fecha del {century}.',
  },
  doneCenturyPeriod: {
    fr: 'Oui. « {label} » ({date}) traverse le {century}.',
    es: 'Sí. «{label}» ({date}) atraviesa el {century}.',
  },
  doneLongest: {
    fr: 'Oui. « {label} » dure {years} : c’est la bande la plus longue.',
    es: 'Sí. «{label}» dura {years}: es la banda más larga.',
  },

  hintEarlier: {
    fr: '« {label} », c’est {date}. Cherche plus tôt, vers la gauche.',
    es: '«{label}» es {date}. Busca antes, hacia la izquierda.',
  },
  hintLater: {
    fr: '« {label} », c’est {date}. Cherche plus tard, vers la droite.',
    es: '«{label}» es {date}. Busca después, hacia la derecha.',
  },
  hintSubjectAfter: {
    fr: 'C’est l’évènement de la question. Ce qui vient après est plus à droite.',
    es: 'Es el acontecimiento de la pregunta. Lo que viene después está más a la derecha.',
  },
  hintSubjectBefore: {
    fr: 'C’est l’évènement de la question. Ce qui vient avant est plus à gauche.',
    es: 'Es el acontecimiento de la pregunta. Lo que viene antes está más a la izquierda.',
  },
  hintCentury: {
    fr: '« {label} », c’est {date}. Cherche une date entre {from} et {to}.',
    es: '«{label}» es {date}. Busca una fecha entre {from} y {to}.',
  },
  hintPoint: {
    fr: '« {label} » est une seule date, marquée par un point. Regarde les bandes de couleur.',
    es: '«{label}» es una sola fecha, marcada con un punto. Mira las bandas de color.',
  },
  hintShorter: {
    fr: '« {label} » dure {years}. Compare la longueur des bandes.',
    es: '«{label}» dura {years}. Compara la longitud de las bandas.',
  },

  placeDated: {
    fr: 'Place « {label} » ({date}) : touche la partie de la frise où se trouve cette date.',
    es: 'Coloca «{label}» ({date}): toca la parte de la línea donde está esa fecha.',
  },
  placeDatedPeriod: {
    fr: 'Place « {label} » ({date}) : touche la partie de la frise où cette période commence.',
    es: 'Coloca «{label}» ({date}): toca la parte de la línea donde empieza ese período.',
  },
  placeBlind: {
    fr: 'Place « {label} » de mémoire : touche la partie de la frise où cela se passe.',
    es: 'Coloca «{label}» de memoria: toca la parte de la línea donde ocurre.',
  },
  placeBlindPeriod: {
    fr: 'Place « {label} » de mémoire : touche la partie de la frise où cette période commence.',
    es: 'Coloca «{label}» de memoria: toca la parte de la línea donde empieza ese período.',
  },
  placeEarlier: {
    fr: '« {label} » n’est pas entre {from} et {to}. Cherche plus tôt, vers la gauche.',
    es: '«{label}» no está entre {from} y {to}. Busca antes, hacia la izquierda.',
  },
  placeLater: {
    fr: '« {label} » n’est pas entre {from} et {to}. Cherche plus tard, vers la droite.',
    es: '«{label}» no está entre {from} y {to}. Busca después, hacia la derecha.',
  },
  placeDone: {
    fr: 'Les {count} évènements sont à leur place. De gauche à droite, tu les lis du plus ancien au plus récent.',
    es: 'Los {count} acontecimientos están en su lugar. De izquierda a derecha, los lees del más antiguo al más reciente.',
  },

  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  tray: { fr: 'Évènements à placer', es: 'Acontecimientos por colocar' },
  zoom: { fr: 'Agrandir la frise', es: 'Ampliar la línea' },
  pan: { fr: 'Se déplacer sur la frise', es: 'Moverse por la línea' },
  panelHint: {
    fr: 'Touche un évènement de la frise pour lire ce qui s’est passé.',
    es: 'Toca un acontecimiento de la línea para leer lo que pasó.',
  },
  statDate: { fr: 'Date', es: 'Fecha' },
  statCentury: { fr: 'Siècle', es: 'Siglo' },
  statLength: { fr: 'Durée', es: 'Duración' },
  statShown: { fr: 'La frise montre', es: 'La línea muestra' },
  statPlaced: { fr: 'Sur la frise', es: 'En la línea' },
  statStep: {
    fr: 'Entre deux graduations',
    es: 'Entre dos marcas',
  },

  readExplore: {
    fr: 'Sur une frise, le temps avance de gauche à droite. Un point marque une date. Une bande de couleur marque une période, de son début à sa fin.',
    es: 'En una línea del tiempo, el tiempo avanza de izquierda a derecha. Un punto marca una fecha. Una banda de color marca un período, de su inicio a su fin.',
  },
  readPlace: {
    fr: 'Les graduations découpent la frise en parties. Pour placer une date, cherche les deux graduations qui l’entourent.',
    es: 'Las marcas dividen la línea en partes. Para colocar una fecha, busca las dos marcas que la rodean.',
  },
  readBce: {
    fr: 'Avant Jésus-Christ, les années se comptent à l’envers : plus le nombre est grand, plus c’est ancien. 500 av. J.-C. vient avant 200 av. J.-C.',
    es: 'Antes de Cristo, los años se cuentan al revés: cuanto mayor es el número, más antiguo es. 500 a. C. va antes que 200 a. C.',
  },
} satisfies Record<string, L10n>
