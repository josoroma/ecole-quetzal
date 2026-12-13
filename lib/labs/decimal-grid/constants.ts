import type { L10n } from '@/lib/i18n/types'
import type { GridTarget } from '@/lib/labs/decimal-grid/types'

export const GRID_SIZE = 10
export const CELL_COUNT = GRID_SIZE * GRID_SIZE
export const CELL = 28
export const GRID_X = 36
export const GRID_Y = 8
export const GRID_SIDE = CELL * GRID_SIZE
export const VIEW_WIDTH = 320
export const VIEW_HEIGHT = GRID_Y * 2 + GRID_SIDE

/** From a simple decimal to the ones that need a regrouping. */
export const DECIMAL_TARGETS: GridTarget[] = [
  {
    cells: 35,
    text: { fr: 'Colorie 0,35 du carré.', es: 'Colorea 0,35 del cuadrado.' },
    done: {
      fr: '0,35 = 35/100 : 3 dixièmes et 5 centièmes.',
      es: '0,35 = 35/100: 3 décimos y 5 centésimos.',
    },
  },
  {
    cells: 30,
    text: { fr: 'Colorie 3/10 du carré.', es: 'Colorea 3/10 del cuadrado.' },
    done: {
      fr: '3/10 = 30/100 = 0,3 : trois lignes entières.',
      es: '3/10 = 30/100 = 0,3: tres filas enteras.',
    },
  },
  {
    cells: 7,
    text: { fr: 'Colorie 0,07 du carré.', es: 'Colorea 0,07 del cuadrado.' },
    done: {
      fr: '0,07 = 7/100 : 7 centièmes, aucun dixième.',
      es: '0,07 = 7/100: 7 centésimos, ningún décimo.',
    },
  },
  {
    cells: 50,
    text: {
      fr: 'Colorie la moitié du carré.',
      es: 'Colorea la mitad del cuadrado.',
    },
    done: {
      fr: 'La moitié, c’est 50/100 = 0,5 = 50 %.',
      es: 'La mitad es 50/100 = 0,5 = 50 %.',
    },
  },
  {
    cells: 75,
    text: {
      fr: 'Colorie les trois quarts du carré.',
      es: 'Colorea tres cuartos del cuadrado.',
    },
    done: {
      fr: 'Trois quarts = 75/100 = 0,75.',
      es: 'Tres cuartos = 75/100 = 0,75.',
    },
  },
  {
    cells: 92,
    text: { fr: 'Colorie 0,92 du carré.', es: 'Colorea 0,92 del cuadrado.' },
    done: {
      fr: '0,92 = 92/100 : il manque 8 cases pour faire 1.',
      es: '0,92 = 92/100: faltan 8 casillas para llegar a 1.',
    },
  },
]

export const PERCENT_TARGETS: GridTarget[] = [
  {
    cells: 25,
    text: { fr: 'Colorie 25 % du carré.', es: 'Colorea 25 % del cuadrado.' },
    done: {
      fr: '25 % = 25/100 = 0,25 : un quart du carré.',
      es: '25 % = 25/100 = 0,25: un cuarto del cuadrado.',
    },
  },
  {
    cells: 50,
    text: { fr: 'Colorie 50 % du carré.', es: 'Colorea 50 % del cuadrado.' },
    done: {
      fr: '50 % = 50/100 : la moitié du carré.',
      es: '50 % = 50/100: la mitad del cuadrado.',
    },
  },
  {
    cells: 10,
    text: { fr: 'Colorie 10 % du carré.', es: 'Colorea 10 % del cuadrado.' },
    done: {
      fr: '10 % = 10/100 = 1/10 : une ligne entière.',
      es: '10 % = 10/100 = 1/10: una fila entera.',
    },
  },
  {
    cells: 8,
    text: { fr: 'Colorie 8 % du carré.', es: 'Colorea 8 % del cuadrado.' },
    done: {
      fr: '8 % = 8/100 : 8 cases sur 100.',
      es: '8 % = 8/100: 8 casillas de 100.',
    },
  },
  {
    cells: 75,
    text: { fr: 'Colorie 75 % du carré.', es: 'Colorea 75 % del cuadrado.' },
    done: {
      fr: '75 % = 75/100 : trois quarts du carré.',
      es: '75 % = 75/100: tres cuartos del cuadrado.',
    },
  },
  {
    cells: 60,
    text: { fr: 'Colorie 60 % du carré.', es: 'Colorea 60 % del cuadrado.' },
    done: {
      fr: '60 % = 60/100 = 6/10 : six lignes entières.',
      es: '60 % = 60/100 = 6/10: seis filas enteras.',
    },
  },
]

export const DECIMAL_GRID_TEXT = {
  next: { fr: 'Un autre', es: 'Otro' },
  clear: { fr: 'Tout effacer', es: 'Borrar todo' },
  row: { fr: 'Ligne {row}', es: 'Fila {row}' },
  cell: { fr: 'Case {cell}', es: 'Casilla {cell}' },
  statFraction: { fr: 'Fraction', es: 'Fracción' },
  statParts: { fr: 'Dixièmes et centièmes', es: 'Décimos y centésimos' },
  statDecimal: { fr: 'Nombre décimal', es: 'Número decimal' },
  statPercent: { fr: 'Pourcentage', es: 'Porcentaje' },
  tooMany: {
    fr: 'Tu as colorié {count} cases : {extra} de trop. Touche des cases coloriées pour les effacer.',
    es: 'Coloreaste {count} casillas: {extra} de más. Toca casillas coloreadas para borrarlas.',
  },
  tooFew: {
    fr: 'Tu as colorié {count} cases sur {wanted} : il en manque {missing}. Rappelle-toi qu’une ligne vaut 10 cases.',
    es: 'Coloreaste {count} casillas de {wanted}: faltan {missing}. Recuerda que una fila vale 10 casillas.',
  },
  readDecimal: {
    fr: 'Le carré entier vaut 1 et il a 100 cases : une case est un centième. Une ligne entière fait 10 cases, un dixième. Tu as colorié {count} cases sur 100, soit {decimal}.',
    es: 'El cuadrado entero vale 1 y tiene 100 casillas: una casilla es un centésimo. Una fila entera tiene 10 casillas, un décimo. Coloreaste {count} casillas de 100, es decir, {decimal}.',
  },
  readPercent: {
    fr: 'Un pourcentage dit « combien pour 100 ». Ici, {count} cases sur 100, c’est {count} % du carré, soit {decimal}.',
    es: 'Un porcentaje dice «cuántos por cada 100». Aquí, {count} casillas de 100 son {count} % del cuadrado, es decir, {decimal}.',
  },
  readEmpty: {
    fr: 'Touche une case, une ligne ou glisse ton doigt pour colorier. Le carré entier vaut 1.',
    es: 'Toca una casilla, una fila o desliza el dedo para colorear. El cuadrado entero vale 1.',
  },
} satisfies Record<string, L10n>

/** Singular and plural of the units, for "{n} dixième(s)". */
export const UNIT_WORDS = {
  fr: {
    tenths: ['dixième', 'dixièmes'],
    hundredths: ['centième', 'centièmes'],
  },
  es: {
    tenths: ['décimo', 'décimos'],
    hundredths: ['centésimo', 'centésimos'],
  },
} as const
