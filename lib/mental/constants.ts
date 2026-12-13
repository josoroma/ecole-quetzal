import type { L10n } from '@/lib/i18n/types'
import type { MentalSkill } from '@/lib/mental/schema'
import type {
  MentalMode,
  MentalPadKey,
  MentalPhrase,
  MentalPhraseKind,
  MentalSkillInfo,
} from '@/lib/mental/types'

/** Length of a round against the clock, in seconds. */
export const MENTAL_ROUND_SECONDS = 60

/** Seconds from which the ring changes colour. */
export const MENTAL_HURRY_SECONDS = 10

/** Questions in a round without the clock. */
export const MENTAL_FREE_COUNT = 10

/** Questions dealt for one minute: more than anyone answers. */
export const MENTAL_POOL_SIZE = 90

/** A question does not come back within this many questions. */
export const MENTAL_NO_REPEAT = 5

/** Two numbers closer than this count as equal: floating point is not exact. */
export const MENTAL_TOLERANCE = 1e-6

export const MENTAL_MAX_INPUT = 7

export const MENTAL_MODES: MentalMode[] = ['chrono', 'libre']

/** Where a key press is someone else's: a text field of the page. */
export const MENTAL_FIELD_SELECTOR =
  'input, textarea, select, [contenteditable="true"]'

/** Controls that Enter presses on its own when they have the focus. */
export const MENTAL_BUTTON_SELECTOR = 'button, a, [role="button"]'

/** The number pad: Enter always validates there, whichever key has the focus. */
export const MENTAL_PAD_SELECTOR = '[data-mental-pad]'

/** The skills in the order of the cards: from the tables to percentages. */
export const MENTAL_SKILLS: MentalSkill[] = [
  'tables',
  'complements',
  'doubles-moities',
  'fois-10-100-1000',
  'additions',
  'soustractions',
  'decimaux',
  'fractions',
  'pourcentages',
]

/** The pad as a phone shows it: 1 2 3 on top, the comma beside the zero. */
export const MENTAL_PAD_KEYS: MentalPadKey[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  ',',
  '0',
  'effacer',
]

/** The ring of the clock, in the units of its `viewBox`. */
export const MENTAL_RING = {
  viewBox: '0 0 80 80',
  center: 40,
  radius: 32,
  stroke: 7,
  /** Starts the arc at the top of the circle. */
  turn: 'rotate(-90 40 40)',
}

export const MENTAL_RING_TONES = {
  calm: 'stroke-maths',
  hurry: 'stroke-warn',
}

export const MENTAL_RING_LABELS = {
  seconds: 'text-[22px]',
  count: 'text-[15px]',
}

export const MENTAL_FEEDBACK_STYLES: Record<'right' | 'wrong', string> = {
  right: 'text-good',
  wrong: 'text-bad',
}

export const MENTAL_PHRASES: Record<MentalPhraseKind, MentalPhrase> = {
  double: {
    prompt: { fr: 'Le double de {n}', es: 'El doble de {n}' },
    solved: {
      fr: 'Le double de {n}, c’est {r}',
      es: 'El doble de {n} es {r}',
    },
  },
  half: {
    prompt: { fr: 'La moitié de {n}', es: 'La mitad de {n}' },
    solved: {
      fr: 'La moitié de {n}, c’est {r}',
      es: 'La mitad de {n} es {r}',
    },
  },
  third: {
    prompt: { fr: 'Le tiers de {n}', es: 'Un tercio de {n}' },
    solved: {
      fr: 'Le tiers de {n}, c’est {r}',
      es: 'Un tercio de {n} es {r}',
    },
  },
  quarter: {
    prompt: { fr: 'Le quart de {n}', es: 'Un cuarto de {n}' },
    solved: {
      fr: 'Le quart de {n}, c’est {r}',
      es: 'Un cuarto de {n} es {r}',
    },
  },
  threeQuarters: {
    prompt: { fr: 'Les trois quarts de {n}', es: 'Tres cuartos de {n}' },
    solved: {
      fr: 'Les trois quarts de {n}, c’est {r}',
      es: 'Tres cuartos de {n} son {r}',
    },
  },
  tenth: {
    prompt: { fr: 'Le dixième de {n}', es: 'Un décimo de {n}' },
    solved: {
      fr: 'Le dixième de {n}, c’est {r}',
      es: 'Un décimo de {n} es {r}',
    },
  },
  percent: {
    prompt: { fr: '{p} % de {n}', es: 'El {p} % de {n}' },
    solved: {
      fr: '{p} % de {n}, c’est {r}',
      es: 'El {p} % de {n} es {r}',
    },
  },
}

export const MENTAL_SKILL_INFO: Record<MentalSkill, MentalSkillInfo> = {
  tables: {
    title: { fr: 'Tables de multiplication', es: 'Tablas de multiplicar' },
    summary: {
      fr: 'Les tables jusqu’à 12, en multiplication et en division.',
      es: 'Las tablas hasta el 12, multiplicando y dividiendo.',
    },
    tip: {
      fr: 'Pour diviser, pense à la multiplication. 56 ÷ 7, c’est le nombre qui donne 56 quand on le multiplie par 7 : c’est 8.',
      es: 'Para dividir, piensa en la multiplicación. 56 ÷ 7 es el número que da 56 cuando se multiplica por 7: es 8.',
    },
    example: { fr: '7 × 8', es: '7 × 8' },
    symbol: '×÷',
  },
  complements: {
    title: { fr: 'Compléments', es: 'Complementos' },
    summary: {
      fr: 'Ce qui manque pour arriver à 10, à 100, à 1 000 ou à l’entier suivant.',
      es: 'Lo que falta para llegar a 10, a 100, a 1 000 o al entero siguiente.',
    },
    tip: {
      fr: 'Avance par bonds. De 37 à 100 : 3 pour arriver à 40, puis 60 pour arriver à 100. Il manque 63.',
      es: 'Avanza por saltos. De 37 a 100: 3 para llegar a 40 y luego 60 para llegar a 100. Faltan 63.',
    },
    example: { fr: '37 + ? = 100', es: '37 + ? = 100' },
    symbol: '+ ?',
  },
  'doubles-moities': {
    title: { fr: 'Doubles et moitiés', es: 'Dobles y mitades' },
    summary: {
      fr: 'Le double et la moitié de nombres entiers et décimaux, comme 7,5.',
      es: 'El doble y la mitad de números enteros y decimales, como 7,5.',
    },
    tip: {
      fr: 'Décompose le nombre. La moitié de 70, c’est la moitié de 60 plus la moitié de 10 : 30 + 5 = 35.',
      es: 'Descompón el número. La mitad de 70 es la mitad de 60 más la mitad de 10: 30 + 5 = 35.',
    },
    example: { fr: 'La moitié de 15', es: 'La mitad de 15' },
    symbol: '× 2',
  },
  'fois-10-100-1000': {
    title: { fr: 'Fois 10, 100, 1 000', es: 'Por 10, 100, 1 000' },
    summary: {
      fr: 'Multiplier par 10, 100 ou 1 000 et diviser par 10 ou 100, avec des entiers et des décimaux.',
      es: 'Multiplicar por 10, 100 o 1 000 y dividir por 10 o 100, con enteros y decimales.',
    },
    tip: {
      fr: 'Quand on multiplie par 10, chaque chiffre vaut dix fois plus : il passe au rang de gauche. 3,7 × 10 = 37.',
      es: 'Al multiplicar por 10, cada cifra vale diez veces más: pasa al lugar de la izquierda. 3,7 × 10 = 37.',
    },
    example: { fr: '3,7 × 100', es: '3,7 × 100' },
    symbol: '× 10',
  },
  additions: {
    title: { fr: 'Additions', es: 'Sumas' },
    summary: {
      fr: 'Ajouter deux nombres à deux chiffres en passant par les dizaines.',
      es: 'Sumar dos números de dos cifras pasando por las decenas.',
    },
    tip: {
      fr: 'Pour ajouter 29, ajoute 30 puis enlève 1. 47 + 29 = 47 + 30 − 1 = 76.',
      es: 'Para sumar 29, suma 30 y quita 1. 47 + 29 = 47 + 30 − 1 = 76.',
    },
    example: { fr: '47 + 29', es: '47 + 29' },
    symbol: '+',
  },
  soustractions: {
    title: { fr: 'Soustractions', es: 'Restas' },
    summary: {
      fr: 'Enlever un nombre à deux chiffres, ou trouver l’écart entre deux nombres proches.',
      es: 'Quitar un número de dos cifras o encontrar la diferencia entre dos números cercanos.',
    },
    tip: {
      fr: 'Quand les deux nombres sont proches, compte de l’un à l’autre. De 58 à 62, il y a 4 : 62 − 58 = 4.',
      es: 'Cuando los dos números están cerca, cuenta de uno a otro. De 58 a 62 hay 4: 62 − 58 = 4.',
    },
    example: { fr: '62 − 58', es: '62 − 58' },
    symbol: '−',
  },
  decimaux: {
    title: { fr: 'Nombres décimaux', es: 'Números decimales' },
    summary: {
      fr: 'Additionner et soustraire des dixièmes et des centièmes.',
      es: 'Sumar y restar décimos y centésimos.',
    },
    tip: {
      fr: 'Pense en dixièmes. 3,4 + 2,8, c’est 34 dixièmes plus 28 dixièmes : 62 dixièmes, donc 6,2.',
      es: 'Piensa en décimos. 3,4 + 2,8 son 34 décimos más 28 décimos: 62 décimos, es decir, 6,2.',
    },
    example: { fr: '3,4 + 2,8', es: '3,4 + 2,8' },
    symbol: '0,1',
  },
  fractions: {
    title: {
      fr: 'Fractions d’une quantité',
      es: 'Fracciones de una cantidad',
    },
    summary: {
      fr: 'La moitié, le tiers, le quart, les trois quarts ou le dixième d’un nombre.',
      es: 'La mitad, un tercio, un cuarto, tres cuartos o un décimo de un número.',
    },
    tip: {
      fr: 'Pour les trois quarts, cherche d’abord le quart, puis multiplie par 3. Les trois quarts de 20 : 5 × 3 = 15.',
      es: 'Para los tres cuartos, busca primero un cuarto y luego multiplica por 3. Tres cuartos de 20: 5 × 3 = 15.',
    },
    example: { fr: 'Les trois quarts de 20', es: 'Tres cuartos de 20' },
    symbol: '3/4',
  },
  pourcentages: {
    title: { fr: 'Pourcentages', es: 'Porcentajes' },
    summary: {
      fr: '50 %, 25 %, 10 %, 75 % ou 20 % d’une quantité.',
      es: 'El 50 %, 25 %, 10 %, 75 % o 20 % de una cantidad.',
    },
    tip: {
      fr: '50 %, c’est la moitié. 25 %, c’est le quart. 10 %, c’est le dixième, et 20 %, c’est deux fois 10 %.',
      es: 'El 50 % es la mitad. El 25 % es un cuarto. El 10 % es un décimo, y el 20 % es dos veces el 10 %.',
    },
    example: { fr: '25 % de 60', es: 'El 25 % de 60' },
    symbol: '%',
  },
}

export const MENTAL_TEXT = {
  eyebrow: { fr: 'Calcul mental', es: 'Cálculo mental' },
  title: {
    fr: 'Calcule de tête, un peu chaque jour',
    es: 'Calcula de cabeza, un poco cada día',
  },
  summary: {
    fr: 'Choisis une famille de calculs, puis réponds avec le pavé de chiffres. Tu peux jouer une minute contre le chrono ou faire dix calculs à ton rythme.',
    es: 'Elige una familia de cálculos y responde con el teclado de números. Puedes jugar un minuto contra el cronómetro o hacer diez cálculos a tu ritmo.',
  },
  modeLabel: { fr: 'Avec ou sans chrono', es: 'Con o sin cronómetro' },
  modeChrono: { fr: 'Une minute', es: 'Un minuto' },
  modeLibre: { fr: 'Sans chrono', es: 'Sin cronómetro' },
  hintChrono: {
    fr: 'Tu as une minute pour donner le plus de réponses justes possible. Le chrono part quand tu le décides.',
    es: 'Tienes un minuto para dar todas las respuestas correctas que puedas. El cronómetro empieza cuando tú lo decides.',
  },
  hintLibre: {
    fr: 'Dix calculs, sans chrono. Prends le temps qu’il te faut pour chacun.',
    es: 'Diez cálculos, sin cronómetro. Tómate el tiempo que necesites para cada uno.',
  },
  pickTitle: { fr: 'Choisis tes calculs', es: 'Elige tus cálculos' },
  record: {
    fr: 'Record : {best} en une minute',
    es: 'Récord: {best} en un minuto',
  },
  noRecord: { fr: 'Pas encore de record', es: 'Todavía sin récord' },
  roundsOne: { fr: '1 série', es: '1 serie' },
  roundsMany: { fr: '{count} séries', es: '{count} series' },
  exampleOf: { fr: 'Exemple : {example}', es: 'Ejemplo: {example}' },
  question: { fr: 'Calcul {index}', es: 'Cálculo {index}' },
  questionOf: {
    fr: 'Calcul {index} sur {total}',
    es: 'Cálculo {index} de {total}',
  },
  secondsLeft: {
    fr: 'Temps restant : {seconds} s',
    es: 'Tiempo restante: {seconds} s',
  },
  startChrono: { fr: 'Démarrer le chrono', es: 'Iniciar el cronómetro' },
  startLibre: { fr: 'Commencer', es: 'Empezar' },
  stop: { fr: 'Arrêter', es: 'Detener' },
  ok: { fr: 'OK', es: 'OK' },
  validate: { fr: 'Valider', es: 'Validar' },
  skip: { fr: 'Passer', es: 'Pasar' },
  erase: { fr: 'Effacer', es: 'Borrar' },
  comma: { fr: 'Virgule', es: 'Coma' },
  answer: { fr: 'Ta réponse', es: 'Tu respuesta' },
  right: { fr: 'Justes', es: 'Correctas' },
  yourAnswer: { fr: 'Ta réponse : {given}', es: 'Tu respuesta: {given}' },
  skipped: { fr: 'Calcul passé', es: 'Cálculo sin responder' },
  rightOne: { fr: 'réponse juste', es: 'respuesta correcta' },
  rightMany: { fr: 'réponses justes', es: 'respuestas correctas' },
  inOneMinute: { fr: 'en une minute', es: 'en un minuto' },
  newRecord: {
    fr: 'C’est ton nouveau record !',
    es: '¡Es tu nuevo récord!',
  },
  equalRecord: {
    fr: 'Tu égales ton record. Encore une réponse juste et tu le bats.',
    es: 'Igualas tu récord. Una respuesta correcta más y lo superas.',
  },
  keepRecord: {
    fr: 'Ton record reste {best}. Rejoue pour t’en approcher.',
    es: 'Tu récord sigue en {best}. Juega otra vez para acercarte.',
  },
  noneRight: {
    fr: 'Pas de réponse juste cette fois. Essaie sans chrono pour prendre ton temps.',
    es: 'Ninguna respuesta correcta esta vez. Prueba sin cronómetro para tomarte tu tiempo.',
  },
  freeAll: {
    fr: 'Tout est juste. Tu peux essayer avec le chrono.',
    es: 'Todo está correcto. Puedes probar con el cronómetro.',
  },
  freeSome: {
    fr: 'Regarde les calculs à revoir, puis refais une série.',
    es: 'Mira los cálculos para repasar y haz otra serie.',
  },
  missedTitle: { fr: 'Calculs à revoir', es: 'Cálculos para repasar' },
  noMissed: {
    fr: 'Aucune erreur dans cette série.',
    es: 'Ningún error en esta serie.',
  },
  replay: { fr: 'Rejouer', es: 'Jugar otra vez' },
  back: { fr: 'Choisir d’autres calculs', es: 'Elegir otros cálculos' },
  toLibre: { fr: 'Essayer sans chrono', es: 'Probar sin cronómetro' },
  toChrono: { fr: 'Essayer avec le chrono', es: 'Probar con el cronómetro' },
  tipTitle: { fr: 'Astuce', es: 'Truco' },
} satisfies Record<string, L10n>
