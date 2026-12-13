import type { L10n } from '@/lib/i18n/types'
import type {
  PickState,
  PlaceColumn,
  PlaceGroup,
  PlaceGroupId,
  PlaceMission,
} from '@/lib/labs/place-value/types'

export const COLUMN_WIDTH = 46
export const CHART_LEFT = 6
export const GROUP_GAP = 6
export const CHART_HEIGHT = 270
export const HEADER_Y = 4
export const HEADER_HEIGHT = 18
export const LETTER_Y = 36
export const ADD_Y = 42
export const BUTTON_HEIGHT = 40
export const BUTTON_INSET = 3
export const TRAY_Y = 86
export const TRAY_HEIGHT = 98
export const COUNTER_RADIUS = 8
export const COUNTER_OFFSET = 9.5
export const COUNTER_STEP = 18
export const DIGIT_Y = 188
export const DIGIT_HEIGHT = 34
export const REMOVE_Y = 226

/** Seconds the ten traded counters take to slide to the next column. */
export const TRADE_SECONDS = 0.45
/** The counter they become lands a little before they have gone. */
export const TRADE_DELAY = 0.3

/** 9 999 999,999 counted in thousandths. */
export const MAX_THOUSANDTHS = 9_999_999_999

export const PLACE_GROUP_ORDER: PlaceGroupId[] = [
  'millions',
  'mille',
  'unites',
  'decimales',
]

export const PLACE_GROUPS: Record<PlaceGroupId, PlaceGroup> = {
  millions: {
    name: { fr: 'Millions', es: 'Millones' },
    band: 'fill-ruby/20',
    counter: 'fill-ruby',
  },
  mille: {
    name: { fr: 'Mille', es: 'Millares' },
    band: 'fill-sun/35',
    counter: 'fill-sun',
  },
  unites: {
    name: { fr: 'Unités', es: 'Unidades' },
    band: 'fill-maths/20',
    counter: 'fill-maths',
  },
  decimales: {
    name: { fr: 'Partie décimale', es: 'Parte decimal' },
    band: 'fill-leaf/25',
    counter: 'fill-leaf',
  },
}

/** The columns from the millions down to the thousandths. */
export const PLACE_COLUMNS: PlaceColumn[] = [
  {
    power: 6,
    group: 'millions',
    letter: 'U',
    name: { fr: 'millions', es: 'millones' },
    of: { fr: 'des millions', es: 'de los millones' },
    count: { fr: 'de millions', es: 'de millones' },
    where: {
      fr: 'la colonne des millions, tout à gauche',
      es: 'la columna de los millones, a la izquierda del todo',
    },
  },
  {
    power: 5,
    group: 'mille',
    letter: 'C',
    name: { fr: 'centaines de mille', es: 'centenas de millar' },
    of: { fr: 'des centaines de mille', es: 'de las centenas de millar' },
    count: { fr: 'de centaines de mille', es: 'de centenas de millar' },
    where: {
      fr: 'la lettre C dans la classe des mille',
      es: 'la letra C en la clase de los millares',
    },
    trade: {
      fr: 'Dix centaines de mille font un million.',
      es: 'Diez centenas de millar forman un millón.',
    },
  },
  {
    power: 4,
    group: 'mille',
    letter: 'D',
    name: { fr: 'dizaines de mille', es: 'decenas de millar' },
    of: { fr: 'des dizaines de mille', es: 'de las decenas de millar' },
    count: { fr: 'de dizaines de mille', es: 'de decenas de millar' },
    where: {
      fr: 'la lettre D dans la classe des mille',
      es: 'la letra D en la clase de los millares',
    },
    trade: {
      fr: 'Dix dizaines de mille font une centaine de mille.',
      es: 'Diez decenas de millar forman una centena de millar.',
    },
  },
  {
    power: 3,
    group: 'mille',
    letter: 'U',
    name: { fr: 'unités de mille', es: 'unidades de millar' },
    of: { fr: 'des unités de mille', es: 'de las unidades de millar' },
    count: { fr: 'de milliers', es: 'de unidades de millar' },
    where: {
      fr: 'la lettre U dans la classe des mille',
      es: 'la letra U en la clase de los millares',
    },
    trade: {
      fr: 'Dix unités de mille font une dizaine de mille.',
      es: 'Diez unidades de millar forman una decena de millar.',
    },
  },
  {
    power: 2,
    group: 'unites',
    letter: 'C',
    name: { fr: 'centaines', es: 'centenas' },
    of: { fr: 'des centaines', es: 'de las centenas' },
    count: { fr: 'de centaines', es: 'de centenas' },
    where: {
      fr: 'la lettre C dans la classe des unités',
      es: 'la letra C en la clase de las unidades',
    },
    trade: {
      fr: 'Dix centaines font un millier.',
      es: 'Diez centenas forman una unidad de millar.',
    },
  },
  {
    power: 1,
    group: 'unites',
    letter: 'D',
    name: { fr: 'dizaines', es: 'decenas' },
    of: { fr: 'des dizaines', es: 'de las decenas' },
    count: { fr: 'de dizaines', es: 'de decenas' },
    where: {
      fr: 'la lettre D dans la classe des unités',
      es: 'la letra D en la clase de las unidades',
    },
    trade: {
      fr: 'Dix dizaines font une centaine.',
      es: 'Diez decenas forman una centena.',
    },
  },
  {
    power: 0,
    group: 'unites',
    letter: 'U',
    name: { fr: 'unités', es: 'unidades' },
    of: { fr: 'des unités', es: 'de las unidades' },
    count: { fr: 'd’unités', es: 'de unidades' },
    where: {
      fr: 'la lettre U dans la classe des unités',
      es: 'la letra U en la clase de las unidades',
    },
    trade: {
      fr: 'Dix unités font une dizaine.',
      es: 'Diez unidades forman una decena.',
    },
  },
  {
    power: -1,
    group: 'decimales',
    letter: '1/10',
    name: { fr: 'dixièmes', es: 'décimas' },
    of: { fr: 'des dixièmes', es: 'de las décimas' },
    count: { fr: 'de dixièmes', es: 'de décimas' },
    where: {
      fr: 'la première colonne après la virgule',
      es: 'la primera columna después de la coma',
    },
    trade: {
      fr: 'Dix dixièmes font une unité.',
      es: 'Diez décimas forman una unidad.',
    },
  },
  {
    power: -2,
    group: 'decimales',
    letter: '1/100',
    name: { fr: 'centièmes', es: 'centésimas' },
    of: { fr: 'des centièmes', es: 'de las centésimas' },
    count: { fr: 'de centièmes', es: 'de centésimas' },
    where: {
      fr: 'la deuxième colonne après la virgule',
      es: 'la segunda columna después de la coma',
    },
    trade: {
      fr: 'Dix centièmes font un dixième.',
      es: 'Diez centésimas forman una décima.',
    },
  },
  {
    power: -3,
    group: 'decimales',
    letter: '1/1000',
    name: { fr: 'millièmes', es: 'milésimas' },
    of: { fr: 'des millièmes', es: 'de las milésimas' },
    count: { fr: 'de millièmes', es: 'de milésimas' },
    where: {
      fr: 'la troisième colonne après la virgule',
      es: 'la tercera columna después de la coma',
    },
    trade: {
      fr: 'Dix millièmes font un centième.',
      es: 'Diez milésimas forman una centésima.',
    },
  },
]

/** Whole numbers: write, find a digit, tell "chiffre des" from "nombre de". */
export const WHOLE_MISSIONS: PlaceMission[] = [
  { kind: 'write', target: 352 },
  { kind: 'write', target: 4070 },
  { kind: 'digit', number: 58317, power: 3 },
  { kind: 'write', target: 20508 },
  { kind: 'digit', number: 345672, power: 4 },
  { kind: 'count', number: 5280, power: 2 },
  { kind: 'write', target: 306040, asWords: true },
  { kind: 'count', number: 27530, power: 1 },
  { kind: 'digit', number: 7204950, power: 5 },
  { kind: 'count', number: 1250000, power: 3 },
  { kind: 'write', target: 2080300, asWords: true },
]

/** The same three kinds of challenge with a decimal part. */
export const DECIMAL_MISSIONS: PlaceMission[] = [
  { kind: 'write', target: 2.5 },
  { kind: 'write', target: 0.35 },
  { kind: 'digit', number: 12.345, power: -2 },
  { kind: 'write', target: 3.07 },
  { kind: 'count', number: 3.4, power: -1 },
  { kind: 'digit', number: 208.61, power: -1 },
  { kind: 'write', target: 4.025, asWords: true },
  { kind: 'count', number: 1.25, power: -2 },
  { kind: 'digit', number: 5730.482, power: 1 },
  { kind: 'write', target: 12.06, asWords: true },
]

export const PLACE_TRAY_STYLES: Record<PickState, string> = {
  idle: 'fill-muted/40 stroke-foreground/15',
  right: 'fill-good/20 stroke-good',
  wrong: 'fill-bad/15 stroke-bad',
}

export const PLACE_DIGIT_STYLES = {
  solid: 'fill-foreground',
  faint: 'fill-foreground/25',
}

/** The chart with decimals is wider than a phone: it scrolls inside its frame. */
export const PLACE_FRAME_STYLES = {
  whole: 'mx-auto w-full max-w-xl',
  decimal: 'mx-auto w-full max-w-3xl min-w-[30rem]',
}

export const PLACE_LINE_STYLES = {
  digits:
    'font-heading text-3xl font-semibold tracking-tight text-signal tabular-nums',
  words: 'text-base leading-6 font-medium text-pretty',
  sum: 'font-mono text-sm leading-6 text-pretty',
}

export const FRENCH_UNITS: string[] = [
  'zéro',
  'un',
  'deux',
  'trois',
  'quatre',
  'cinq',
  'six',
  'sept',
  'huit',
  'neuf',
  'dix',
  'onze',
  'douze',
  'treize',
  'quatorze',
  'quinze',
  'seize',
]

/** Seventy and ninety are built on sixty and eighty. */
export const FRENCH_TENS: string[] = [
  '',
  'dix',
  'vingt',
  'trente',
  'quarante',
  'cinquante',
  'soixante',
  'soixante',
  'quatre-vingt',
  'quatre-vingt',
]

export const SPANISH_UNITS: string[] = [
  'cero',
  'uno',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
  'diez',
  'once',
  'doce',
  'trece',
  'catorce',
  'quince',
  'dieciséis',
  'diecisiete',
  'dieciocho',
  'diecinueve',
  'veinte',
  'veintiuno',
  'veintidós',
  'veintitrés',
  'veinticuatro',
  'veinticinco',
  'veintiséis',
  'veintisiete',
  'veintiocho',
  'veintinueve',
]

export const SPANISH_TENS: string[] = [
  '',
  '',
  '',
  'treinta',
  'cuarenta',
  'cincuenta',
  'sesenta',
  'setenta',
  'ochenta',
  'noventa',
]

export const SPANISH_HUNDREDS: string[] = [
  '',
  'ciento',
  'doscientos',
  'trescientos',
  'cuatrocientos',
  'quinientos',
  'seiscientos',
  'setecientos',
  'ochocientos',
  'novecientos',
]

/** Tenths, hundredths, thousandths: singular, plural. */
export const DECIMAL_RANKS: Record<'fr' | 'es', [string, string][]> = {
  fr: [
    ['dixième', 'dixièmes'],
    ['centième', 'centièmes'],
    ['millième', 'millièmes'],
  ],
  es: [
    ['décima', 'décimas'],
    ['centésima', 'centésimas'],
    ['milésima', 'milésimas'],
  ],
}

/** The whole part of a decimal number read aloud: singular, plural. */
export const WHOLE_NAMES: Record<'fr' | 'es', [string, string]> = {
  fr: ['unité', 'unités'],
  es: ['entero', 'enteros'],
}

export const PLACE_VALUE_TEXT = {
  write: {
    fr: 'Écris {number} avec les jetons.',
    es: 'Escribe {number} con las fichas.',
  },
  writeWords: {
    fr: 'Écris ce nombre avec les jetons : « {words} ».',
    es: 'Escribe este número con las fichas: «{words}» ({spanish}).',
  },
  writeZeros: {
    fr: 'Tu as les bons chiffres, mais pas dans les bonnes colonnes. Vérifie où vont les zéros.',
    es: 'Tienes las cifras correctas, pero no en las columnas correctas. Revisa dónde van los ceros.',
  },
  writeDone: {
    fr: 'Oui, tu as écrit {number} : {words}.',
    es: 'Sí, escribiste {number}. En francés se dice: {words}.',
  },
  digit: {
    fr: 'Dans {number}, touche le chiffre {of}.',
    es: 'En {number}, toca la cifra {of}.',
  },
  digitWrong: {
    fr: 'Tu as touché le chiffre {picked}. Pour le chiffre {of}, cherche {where}.',
    es: 'Tocaste la cifra {picked}. Para la cifra {of}, busca {where}.',
  },
  digitDone: {
    fr: 'Oui : dans {number}, le chiffre {of} est {digit}.',
    es: 'Sí: en {number}, la cifra {of} es {digit}.',
  },
  count: {
    fr: 'Dans {number}, quel est le nombre {count} ?',
    es: 'En {number}, ¿cuál es el número {count}?',
  },
  countWrongDigit: {
    fr: '{digit} est seulement le chiffre {of}. Pour le nombre {count}, lis aussi les chiffres à sa gauche.',
    es: '{digit} es solo la cifra {of}. Para el número {count}, lee también las cifras de su izquierda.',
  },
  countWrong: {
    fr: 'Pour le nombre {count}, regarde les chiffres entourés : lis-les ensemble, de la gauche jusqu’à la colonne {of}.',
    es: 'Para el número {count}, mira las cifras rodeadas: léelas juntas, desde la izquierda hasta la columna {of}.',
  },
  countDone: {
    fr: 'Oui : dans {number}, le nombre {count} est {right}. Le chiffre {of} est {digit}.',
    es: 'Sí: en {number}, el número {count} es {right}. La cifra {of} es {digit}.',
  },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  chart: {
    fr: 'Tableau de numération : {number}',
    es: 'Tabla de numeración: {number}',
  },
  add: { fr: 'Ajouter un jeton : {name}', es: 'Añadir una ficha: {name}' },
  remove: { fr: 'Retirer un jeton : {name}', es: 'Quitar una ficha: {name}' },
  pick: { fr: '{name} : {digit}', es: '{name}: {digit}' },
  digits: { fr: 'En chiffres', es: 'Con cifras' },
  words: { fr: 'En lettres', es: 'Con letras, en francés' },
  spanish: { fr: 'En espagnol', es: 'En español' },
  sum: { fr: 'Décomposition', es: 'Descomposición' },
  readWrite: {
    fr: 'Chaque colonne vaut dix fois celle de droite. Mets dix jetons dans une colonne : ils s’échangent contre un seul jeton, à gauche.',
    es: 'Cada columna vale diez veces la de su derecha. Pon diez fichas en una columna: se cambian por una sola ficha, a la izquierda.',
  },
  readTrade: {
    fr: '{trade} Les dix jetons sont devenus un seul jeton, une colonne plus à gauche.',
    es: '{trade} Las diez fichas se convirtieron en una sola, una columna más a la izquierda.',
  },
  readDigit: {
    fr: 'Pour trouver un chiffre, cherche d’abord sa classe, puis sa lettre : C pour centaines, D pour dizaines, U pour unités.',
    es: 'Para encontrar una cifra, busca primero su clase y luego su letra: C de centenas, D de decenas, U de unidades.',
  },
  readDigitDecimal: {
    fr: 'Après la virgule viennent les dixièmes, puis les centièmes, puis les millièmes. Avant la virgule, on trouve les unités, les dizaines, les centaines.',
    es: 'Después de la coma van las décimas, luego las centésimas y luego las milésimas. Antes de la coma están las unidades, las decenas y las centenas.',
  },
  readCount: {
    fr: 'Dans 2 715, le chiffre des dizaines est 1. Mais il y a 271 dizaines en tout, car chaque centaine en contient dix.',
    es: 'En 2 715, la cifra de las decenas es 1. Pero hay 271 decenas en total, porque cada centena contiene diez.',
  },
} satisfies Record<string, L10n>
