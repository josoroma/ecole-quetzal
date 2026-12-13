import type { L10n } from '@/lib/i18n/types'
import type { Fraction } from '@/lib/labs/fraction-bars/types'

export const BAR_WHOLE_WIDTH = 280
export const BAR_GAP = 16
export const BAR_HEIGHT = 46
export const BAR_ROW = 84
export const BAR_LEFT = 12
export const MIN_DENOMINATOR = 2
export const MAX_DENOMINATOR = 12
export const MAX_MULTIPLIER = 6

/** Fractions to build, from the friendliest to those larger than one. */
export const BUILD_TARGETS: Fraction[] = [
  { numerator: 1, denominator: 2 },
  { numerator: 3, denominator: 4 },
  { numerator: 2, denominator: 3 },
  { numerator: 5, denominator: 8 },
  { numerator: 3, denominator: 10 },
  { numerator: 5, denominator: 4 },
  { numerator: 7, denominator: 6 },
  { numerator: 9, denominator: 5 },
]

export const COMPARE_PAIRS: [Fraction, Fraction][] = [
  [
    { numerator: 1, denominator: 2 },
    { numerator: 1, denominator: 3 },
  ],
  [
    { numerator: 2, denominator: 5 },
    { numerator: 4, denominator: 5 },
  ],
  [
    { numerator: 3, denominator: 4 },
    { numerator: 6, denominator: 8 },
  ],
  [
    { numerator: 2, denominator: 3 },
    { numerator: 3, denominator: 4 },
  ],
  [
    { numerator: 5, denominator: 6 },
    { numerator: 7, denominator: 12 },
  ],
  [
    { numerator: 5, denominator: 4 },
    { numerator: 9, denominator: 10 },
  ],
  [
    { numerator: 4, denominator: 10 },
    { numerator: 2, denominator: 5 },
  ],
]

/** A fraction and the denominator its twin must have. */
export const EQUIVALENT_TARGETS: { base: Fraction; denominator: number }[] = [
  { base: { numerator: 1, denominator: 2 }, denominator: 8 },
  { base: { numerator: 2, denominator: 3 }, denominator: 12 },
  { base: { numerator: 3, denominator: 4 }, denominator: 12 },
  { base: { numerator: 1, denominator: 5 }, denominator: 10 },
  { base: { numerator: 3, denominator: 2 }, denominator: 10 },
  { base: { numerator: 2, denominator: 5 }, denominator: 20 },
]

/** Sums with one denominator; the last ones go past one whole. */
export const SUM_TARGETS: [Fraction, Fraction][] = [
  [
    { numerator: 1, denominator: 4 },
    { numerator: 2, denominator: 4 },
  ],
  [
    { numerator: 2, denominator: 6 },
    { numerator: 3, denominator: 6 },
  ],
  [
    { numerator: 3, denominator: 8 },
    { numerator: 4, denominator: 8 },
  ],
  [
    { numerator: 3, denominator: 5 },
    { numerator: 4, denominator: 5 },
  ],
  [
    { numerator: 5, denominator: 6 },
    { numerator: 5, denominator: 6 },
  ],
  [
    { numerator: 7, denominator: 10 },
    { numerator: 6, denominator: 10 },
  ],
]

export const SIGNS = ['<', '=', '>'] as const

export const FRACTION_BARS_TEXT = {
  build: { fr: 'Colorie', es: 'Colorea' },
  buildDone: {
    fr: 'C’est bien {fraction}.',
    es: 'Eso es {fraction}.',
  },
  buildTwin: {
    fr: 'Oui : {made} et {fraction} couvrent la même longueur. Ce sont deux écritures du même nombre.',
    es: 'Sí: {made} y {fraction} cubren la misma longitud. Son dos escrituras del mismo número.',
  },
  compare: {
    fr: 'Compare {a} et {b} : choisis le bon signe.',
    es: 'Compara {a} y {b}: elige el signo correcto.',
  },
  compareDone: { fr: '{a} {sign} {b}', es: '{a} {sign} {b}' },
  compareWrong: {
    fr: 'Regarde les deux longueurs coloriées, puis choisis un autre signe.',
    es: 'Mira las dos longitudes coloreadas y elige otro signo.',
  },
  equivalent: {
    fr: 'Trouve la fraction égale à {fraction} qui a {denominator} au dénominateur.',
    es: 'Encuentra la fracción igual a {fraction} que tiene {denominator} en el denominador.',
  },
  equivalentDone: {
    fr: '{fraction} = {made} : on a multiplié le numérateur et le dénominateur par {multiplier}.',
    es: '{fraction} = {made}: se multiplicaron el numerador y el denominador por {multiplier}.',
  },
  sum: {
    fr: 'Colorie la barre du bas pour montrer {a} + {b}.',
    es: 'Colorea la barra de abajo para mostrar {a} + {b}.',
  },
  sumDone: { fr: '{a} + {b} = {made}', es: '{a} + {b} = {made}' },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  denominator: { fr: 'Parts dans une unité', es: 'Partes en una unidad' },
  multiplier: { fr: 'Couper chaque part en', es: 'Cortar cada parte en' },
  fraction: { fr: 'Fraction', es: 'Fracción' },
  words: { fr: 'On lit', es: 'Se lee' },
  decimal: { fr: 'Sur la droite graduée', es: 'En la recta numérica' },
  versusOne: { fr: 'Par rapport à 1', es: 'Comparada con 1' },
  less: { fr: 'plus petite que 1', es: 'menor que 1' },
  equal: { fr: 'égale à 1', es: 'igual a 1' },
  more: { fr: 'plus grande que 1', es: 'mayor que 1' },
  mixed: { fr: 'Entier + fraction', es: 'Entero + fracción' },
  result: { fr: 'Somme', es: 'Suma' },
  readBuild: {
    fr: 'Le dénominateur dit en combien de parts égales on coupe l’unité. Le numérateur dit combien de parts on prend. Touche les parts pour les colorier.',
    es: 'El denominador dice en cuántas partes iguales se corta la unidad. El numerador dice cuántas partes se toman. Toca las partes para colorearlas.',
  },
  readCompare: {
    fr: 'Les deux barres ont la même unité : la fraction qui colorie la plus grande longueur est la plus grande.',
    es: 'Las dos barras tienen la misma unidad: la fracción que colorea la mayor longitud es la mayor.',
  },
  readEquivalent: {
    fr: 'Couper chaque part en parts plus petites ne change pas la longueur coloriée : la fraction change d’écriture, pas de valeur.',
    es: 'Cortar cada parte en partes más pequeñas no cambia la longitud coloreada: la fracción cambia de escritura, no de valor.',
  },
  readSum: {
    fr: 'Quand les parts ont la même taille, on additionne les numérateurs et on garde le dénominateur.',
    es: 'Cuando las partes tienen el mismo tamaño, se suman los numeradores y se conserva el denominador.',
  },
} satisfies Record<string, L10n>

/** Names of the parts, by denominator: singular, plural. */
export const PART_NAMES: Record<
  'fr' | 'es',
  Record<number, [string, string]>
> = {
  fr: {
    2: ['demi', 'demis'],
    3: ['tiers', 'tiers'],
    4: ['quart', 'quarts'],
    5: ['cinquième', 'cinquièmes'],
    6: ['sixième', 'sixièmes'],
    7: ['septième', 'septièmes'],
    8: ['huitième', 'huitièmes'],
    9: ['neuvième', 'neuvièmes'],
    10: ['dixième', 'dixièmes'],
    11: ['onzième', 'onzièmes'],
    12: ['douzième', 'douzièmes'],
  },
  es: {
    2: ['medio', 'medios'],
    3: ['tercio', 'tercios'],
    4: ['cuarto', 'cuartos'],
    5: ['quinto', 'quintos'],
    6: ['sexto', 'sextos'],
    7: ['séptimo', 'séptimos'],
    8: ['octavo', 'octavos'],
    9: ['noveno', 'novenos'],
    10: ['décimo', 'décimos'],
    11: ['onceavo', 'onceavos'],
    12: ['doceavo', 'doceavos'],
  },
}

export const NUMBER_WORDS: Record<'fr' | 'es', string[]> = {
  fr: [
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
    'dix-sept',
    'dix-huit',
    'dix-neuf',
    'vingt',
    'vingt et un',
    'vingt-deux',
    'vingt-trois',
    'vingt-quatre',
  ],
  es: [
    'cero',
    'un',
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
    'veintiún',
    'veintidós',
    'veintitrés',
    'veinticuatro',
  ],
}
