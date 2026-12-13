import type { L10n } from '@/lib/i18n/types'
import type { GearCount, GearRole, GearsMission } from '@/lib/labs/gears/types'

export const GEARS_WIDTH = 360
export const GEARS_HEIGHT = 232
export const GEARS_CENTER_Y = 122

/**
 * Size of the teeth: the rolling radius of a wheel is module × teeth / 2.
 * Three wheels take a smaller module to fit the width.
 */
export const GEAR_MODULE: Record<GearCount, number> = { 2: 6.4, 3: 4.4 }

export const MIN_TEETH = 8
export const MAX_TEETH = 24
export const TEETH_STEP = 2
export const START_TEETH = 16

/** Seconds the driving wheel takes for one turn: ten turns a minute. */
export const DRIVER_PERIOD = 6

/**
 * Shape of a tooth: heights in modules, half-widths as a share of the distance
 * between two teeth. Thin enough that straight flanks never cross while the
 * wheels turn (checked in the tests for every pair of tooth counts).
 */
export const TOOTH = {
  addendum: 0.85,
  dedendum: 1.1,
  tipHalf: 0.11,
  rootHalf: 0.26,
}

export const HUB_RADIUS = 9.5
export const ARROW_RADIUS = 10
export const ARROW_GAP = 8
export const LETTER_GAP = 17

export const GEAR_LETTERS = ['A', 'B', 'C']

export const GEAR_TONES: Record<GearRole, string> = {
  driver: 'fill-maths',
  idler: 'fill-stone',
  output: 'fill-fire',
}

export const GEAR_COUNT_VALUES = ['2', '3'] as const

/** From one idea at a time (speed, then direction) to both together. */
export const GEARS_MISSIONS: GearsMission[] = [
  {
    ratio: [2, 1],
    sameWay: null,
    text: {
      fr: 'La roue A est la roue motrice : elle entraîne les autres. Fais tourner la roue de sortie deux fois plus vite qu’elle.',
      es: 'La rueda A es la rueda motriz: mueve a las demás. Haz que la rueda de salida gire dos veces más rápido que ella.',
    },
  },
  {
    ratio: [1, 2],
    sameWay: null,
    text: {
      fr: 'Fais tourner la roue de sortie deux fois moins vite que la roue A.',
      es: 'Haz que la rueda de salida gire dos veces más despacio que la rueda A.',
    },
  },
  {
    ratio: null,
    sameWay: true,
    text: {
      fr: 'Fais tourner la roue de sortie dans le même sens que la roue A.',
      es: 'Haz que la rueda de salida gire en el mismo sentido que la rueda A.',
    },
  },
  {
    ratio: [2, 1],
    sameWay: true,
    text: {
      fr: 'La roue de sortie doit tourner dans le même sens que la roue A, et deux fois plus vite.',
      es: 'La rueda de salida debe girar en el mismo sentido que la rueda A, y dos veces más rápido.',
    },
  },
  {
    ratio: [1, 3],
    sameWay: false,
    text: {
      fr: 'La roue de sortie doit tourner en sens contraire de la roue A, et trois fois moins vite.',
      es: 'La rueda de salida debe girar en sentido contrario a la rueda A, y tres veces más despacio.',
    },
  },
  {
    ratio: [3, 2],
    sameWay: true,
    text: {
      fr: 'La roue de sortie doit faire 3 tours pendant que la roue A en fait 2, dans le même sens.',
      es: 'La rueda de salida debe dar 3 vueltas mientras la rueda A da 2, en el mismo sentido.',
    },
  },
]

export const GEARS_TEXT = {
  next: { fr: 'Un autre défi', es: 'Otro reto' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  drawing: {
    fr: 'Engrenage de {count} roues dentées : {teeth} dents.',
    es: 'Engranaje de {count} ruedas dentadas: {teeth} dientes.',
  },
  count: { fr: 'Nombre de roues', es: 'Número de ruedas' },
  two: { fr: '2 roues', es: '2 ruedas' },
  three: { fr: '3 roues', es: '3 ruedas' },
  teethOf: {
    fr: 'Dents de la roue {letter} ({role})',
    es: 'Dientes de la rueda {letter} ({role})',
  },
  driver: { fr: 'motrice', es: 'motriz' },
  idler: { fr: 'au milieu', es: 'en el medio' },
  output: { fr: 'sortie', es: 'salida' },
  hintFaster: {
    fr: 'La roue {letter} ne tourne pas encore assez vite. Compare les dents : moins une roue a de dents, plus elle tourne vite.',
    es: 'La rueda {letter} todavía no gira lo bastante rápido. Compara los dientes: cuantos menos dientes tiene una rueda, más rápido gira.',
  },
  hintSlower: {
    fr: 'La roue {letter} tourne encore trop vite. Compare les dents : plus une roue a de dents, plus elle tourne lentement.',
    es: 'La rueda {letter} todavía gira demasiado rápido. Compara los dientes: cuantos más dientes tiene una rueda, más despacio gira.',
  },
  hintSame: {
    fr: 'Regarde les flèches : la roue {letter} tourne à l’inverse de la roue A. Change le nombre de roues.',
    es: 'Mira las flechas: la rueda {letter} gira al revés que la rueda A. Cambia el número de ruedas.',
  },
  hintOpposite: {
    fr: 'Regarde les flèches : la roue {letter} tourne comme la roue A. Change le nombre de roues.',
    es: 'Mira las flechas: la rueda {letter} gira como la rueda A. Cambia el número de ruedas.',
  },
  doneFaster: {
    fr: 'Avec {out} dents contre {in}, la roue {letter} tourne {factor} fois plus vite que la roue A.',
    es: 'Con {out} dientes contra {in}, la rueda {letter} gira {factor} veces más rápido que la rueda A.',
  },
  doneSlower: {
    fr: 'Avec {out} dents contre {in}, la roue {letter} tourne {factor} fois moins vite que la roue A.',
    es: 'Con {out} dientes contra {in}, la rueda {letter} gira {factor} veces más despacio que la rueda A.',
  },
  doneSame: {
    fr: 'Chaque roue tourne à l’inverse de sa voisine : avec trois roues, la dernière tourne comme la première.',
    es: 'Cada rueda gira al revés que su vecina: con tres ruedas, la última gira como la primera.',
  },
  doneOpposite: {
    fr: 'Deux roues qui se touchent tournent en sens contraire.',
    es: 'Dos ruedas que se tocan giran en sentido contrario.',
  },
  turnsOf: {
    fr: 'Roue {letter}, tours par minute',
    es: 'Rueda {letter}, vueltas por minuto',
  },
  speed: { fr: 'Vitesse de la sortie', es: 'Velocidad de la salida' },
  way: { fr: 'Sens de la sortie', es: 'Sentido de la salida' },
  versusDriver: {
    fr: 'par rapport à la roue A',
    es: 'comparada con la rueda A',
  },
  same: { fr: 'le même', es: 'el mismo' },
  opposite: { fr: 'contraire', es: 'contrario' },
  readTwo: {
    fr: 'Les dents s’emboîtent : quand une dent de la roue A passe, la roue B avance d’une dent, dans l’autre sens. Une roue qui a deux fois plus de dents met deux fois plus de temps à faire un tour. Suis la dent marquée pour compter les tours.',
    es: 'Los dientes encajan: cuando pasa un diente de la rueda A, la rueda B avanza un diente, en el otro sentido. Una rueda con el doble de dientes tarda el doble en dar una vuelta. Sigue el diente marcado para contar las vueltas.',
  },
  readThree: {
    fr: 'La roue du milieu transmet le mouvement et retourne le sens. Elle ne change pas la vitesse de la sortie : seules les dents de la première et de la dernière roue comptent.',
    es: 'La rueda del medio transmite el movimiento y cambia el sentido. No cambia la velocidad de la salida: solo cuentan los dientes de la primera y de la última rueda.',
  },
} satisfies Record<string, L10n>
