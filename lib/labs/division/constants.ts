import type { L10n } from '@/lib/i18n/types'
import type { DivisionTone } from '@/lib/labs/division/types'

export const DIVISION_CELL = 28
export const DIVISION_LINE = 34
export const DIVISION_BASELINE = 25
export const DIVISION_PAD_X = 12
export const DIVISION_PAD_Y = 10
/** Room around the vertical stroke, between the dividend and the divisor. */
export const DIVISION_BAR_GAP = 16
/** A short division keeps this width, so its digits are not drawn huge. */
export const DIVISION_MIN_WIDTH = 300
export const MAX_DIVISOR = 9999

/** Divisions made up after the one the lesson asks for. */
export const DIVISION_SERIES_LENGTH = 6

/** Seconds between the pieces the lab writes after a right digit. */
export const DIVISION_STAGGER = 0.09

export const DIVISION_STYLES: Record<DivisionTone, string> = {
  ink: 'fill-foreground text-[22px] font-semibold',
  ghost: 'fill-foreground/35 text-[22px] font-semibold',
  answer: 'fill-maths text-[22px] font-bold',
  product: 'fill-foreground/65 text-[22px] font-medium',
  rest: 'fill-foreground text-[22px] font-semibold',
  brought: 'fill-water text-[22px] font-bold',
  final: 'fill-fire text-[22px] font-bold',
  sign: 'fill-foreground/65 text-[20px] font-medium',
}

export const DIVISION_SETTLED = { opacity: 1, y: 0 }

export const DIVISION_TEXT = {
  intro: {
    fr: 'On divise {dividend} par {divisor}.',
    es: 'Dividimos {dividend} entre {divisor}.',
  },
  lead: {
    fr: '{first} est plus petit que {divisor} : on prend {partial}.',
    es: '{first} es menor que {divisor}: tomamos {partial}.',
  },
  ask: {
    fr: 'Dans {partial}, combien de fois {divisor} ?',
    es: '¿Cuántas veces cabe {divisor} en {partial}?',
  },
  tooBig: {
    fr: '{divisor} × {picked} = {product}, c’est plus que {partial}. Essaie un chiffre plus petit.',
    es: '{divisor} × {picked} = {product}, es más que {partial}. Prueba con una cifra más pequeña.',
  },
  tooSmall: {
    fr: '{divisor} × {picked} = {product} : il resterait {rest}, et {divisor} y entre encore. Essaie un chiffre plus grand.',
    es: '{divisor} × {picked} = {product}: quedarían {rest}, y {divisor} cabe otra vez. Prueba con una cifra más grande.',
  },
  toldStart: {
    fr: 'Touche un chiffre : il s’écrit au quotient, dans la case en pointillé.',
    es: 'Toca una cifra: se escribe en el cociente, en la casilla punteada.',
  },
  toldTimes: {
    fr: '{divisor} × {digit} = {product}. {partial} − {product} = {rest}.',
    es: '{divisor} × {digit} = {product}. {partial} − {product} = {rest}.',
  },
  toldZero: {
    fr: '{partial} est plus petit que {divisor} : j’écris 0 au quotient.',
    es: '{partial} es menor que {divisor}: escribo 0 en el cociente.',
  },
  toldDown: { fr: 'J’abaisse le {brought}.', es: 'Bajo el {brought}.' },
  toldComma: {
    fr: 'Les unités sont partagées : je mets une virgule au quotient et j’abaisse le {brought}.',
    es: 'Las unidades ya están repartidas: pongo una coma en el cociente y bajo el {brought}.',
  },
  toldEnd: {
    fr: 'Il n’y a plus de chiffre à abaisser : le reste est {rest}.',
    es: 'Ya no hay cifra que bajar: el residuo es {rest}.',
  },
  toldStop: {
    fr: 'Le quotient a assez de chiffres après la virgule : on s’arrête. Il reste {rest}.',
    es: 'El cociente ya tiene suficientes cifras después de la coma: paramos. Queda {rest}.',
  },
  toldExact: {
    fr: 'Le reste est 0 : la division tombe juste.',
    es: 'El residuo es 0: la división es exacta.',
  },
  doneExact: {
    fr: 'Vérification : {quotient} × {divisor} = {dividend}. La division tombe juste.',
    es: 'Comprobación: {quotient} × {divisor} = {dividend}. La división es exacta.',
  },
  doneRest: {
    fr: 'Vérification : {quotient} × {divisor} + {rest} = {dividend}. Le reste est plus petit que le diviseur.',
    es: 'Comprobación: {quotient} × {divisor} + {rest} = {dividend}. El residuo es menor que el divisor.',
  },
  next: { fr: 'Une autre', es: 'Otra' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  keypad: { fr: 'Chiffres', es: 'Cifras' },
  dividend: { fr: 'Dividende', es: 'Dividendo' },
  divisor: { fr: 'Diviseur', es: 'Divisor' },
  quotient: { fr: 'Quotient', es: 'Cociente' },
  rest: { fr: 'Reste', es: 'Residuo' },
  reading: {
    fr: 'Chaque étape se fait dans le même ordre. On cherche combien de fois le diviseur entre dans le nombre, on multiplie, on soustrait, puis on abaisse le chiffre suivant. Le reste est toujours plus petit que le diviseur.',
    es: 'Cada paso sigue el mismo orden. Buscas cuántas veces cabe el divisor en el número, multiplicas, restas y bajas la cifra siguiente. El residuo siempre es menor que el divisor.',
  },
  readingDecimal: {
    fr: 'Après le chiffre des unités, on met une virgule au quotient et on continue avec les dixièmes : on abaisse un zéro quand le dividende n’a plus de chiffre.',
    es: 'Después de la cifra de las unidades, pones una coma en el cociente y sigues con las décimas: bajas un cero cuando el dividendo ya no tiene cifras.',
  },
} satisfies Record<string, L10n>
