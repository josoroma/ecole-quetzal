import type { L10n } from '@/lib/i18n/types'
import type {
  CellKind,
  ColumnState,
  ConverterChallenge,
  ConverterQuantity,
  QuantityChart,
} from '@/lib/labs/unit-converter/types'

export const CHART_PAD = 6
export const CHART_HEADER_TOP = 6
export const CHART_HEADER_HEIGHT = 30
export const CHART_ROW_TOP = 36
export const CHART_ROW_HEIGHT = 46
export const CHART_HEADER_TEXT_Y = 21
export const CHART_DIGIT_Y = 59
/** Height of the comma on the digits' line. */
export const CHART_COMMA_Y = 66
/** The tail of the comma, drawn from the centre of its dot. */
export const COMMA_TAIL = 'M 3.2 0.8 Q 3.6 7 -2.6 10.4 Q 0.6 6.4 -0.4 3 Z'
/** Where the little jumps of the comma start, under the digits. */
export const CHART_HOP_Y = 92
export const CHART_HOP_DEPTH = 18
export const CHART_FACTOR_Y = 118
export const CHART_HEIGHT = 126
/** Width of one digit place, by the number of digits a unit holds. */
export const SLOT_WIDTH: Record<1 | 2, number> = { 1: 26, 2: 19 }
/** Rough width of one character of the factor under the chart. */
export const FACTOR_CHAR_WIDTH = 8
export const MAX_INTEGER_DIGITS = 4
export const MAX_DECIMAL_DIGITS = 3

export const QUANTITY_CHARTS: Record<ConverterQuantity, QuantityChart> = {
  longueur: {
    units: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'],
    digits: 1,
    base: 'm',
  },
  masse: {
    units: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'],
    digits: 1,
    base: 'g',
  },
  contenance: {
    units: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'],
    digits: 1,
    base: 'L',
  },
  aire: {
    units: ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²'],
    digits: 2,
    base: 'm²',
  },
}

/** Conversions to do, from one step towards a smaller unit to several steps both ways. */
export const CONVERTER_CHALLENGES: Record<
  ConverterQuantity,
  ConverterChallenge[]
> = {
  longueur: [
    { value: '4', from: 'm', to: 'cm' },
    {
      value: '3,5',
      from: 'km',
      to: 'm',
      story: {
        fr: 'Le sentier autour du lac mesure 3,5 km.',
        es: 'El sendero que rodea el lago mide 3,5 km.',
      },
    },
    {
      value: '250',
      from: 'cm',
      to: 'm',
      story: {
        fr: 'Le ruban d’Aïcha mesure 250 cm.',
        es: 'La cinta de Aïcha mide 250 cm.',
      },
    },
    { value: '12,5', from: 'cm', to: 'mm' },
    {
      value: '750',
      from: 'm',
      to: 'km',
      story: {
        fr: 'L’école est à 750 m de la maison de Mateo.',
        es: 'La escuela está a 750 m de la casa de Mateo.',
      },
    },
    { value: '45', from: 'mm', to: 'dm' },
    { value: '1,25', from: 'hm', to: 'dm' },
  ],
  masse: [
    { value: '2', from: 'kg', to: 'g' },
    {
      value: '1,5',
      from: 'kg',
      to: 'g',
      story: {
        fr: 'Le sac de riz pèse 1,5 kg.',
        es: 'El saco de arroz pesa 1,5 kg.',
      },
    },
    {
      value: '500',
      from: 'g',
      to: 'kg',
      story: {
        fr: 'Au marché, Linh achète 500 g de mangues.',
        es: 'En el mercado, Linh compra 500 g de mangos.',
      },
    },
    { value: '3,2', from: 'g', to: 'mg' },
    { value: '75', from: 'cg', to: 'g' },
    { value: '250', from: 'mg', to: 'g' },
    { value: '4,05', from: 'hg', to: 'dg' },
  ],
  contenance: [
    { value: '2', from: 'L', to: 'cL' },
    {
      value: '1,5',
      from: 'L',
      to: 'mL',
      story: {
        fr: 'La gourde de Samba contient 1,5 L.',
        es: 'La cantimplora de Samba contiene 1,5 L.',
      },
    },
    {
      value: '33',
      from: 'cL',
      to: 'L',
      story: {
        fr: 'La canette de jus contient 33 cL.',
        es: 'La lata de jugo contiene 33 cL.',
      },
    },
    { value: '75', from: 'cL', to: 'mL' },
    {
      value: '250',
      from: 'mL',
      to: 'L',
      story: {
        fr: 'Un verre contient 250 mL de lait.',
        es: 'Un vaso contiene 250 mL de leche.',
      },
    },
    { value: '3', from: 'hL', to: 'L' },
    { value: '12,5', from: 'dL', to: 'L' },
  ],
  aire: [
    { value: '3', from: 'm²', to: 'dm²' },
    {
      value: '2,5',
      from: 'm²',
      to: 'dm²',
      story: {
        fr: 'Le tapis de la chambre mesure 2,5 m².',
        es: 'La alfombra del cuarto mide 2,5 m².',
      },
    },
    { value: '4', from: 'm²', to: 'cm²' },
    { value: '150', from: 'dm²', to: 'm²' },
    {
      value: '0,75',
      from: 'km²',
      to: 'hm²',
      story: {
        fr: 'La forêt protégée couvre 0,75 km².',
        es: 'El bosque protegido cubre 0,75 km².',
      },
    },
    { value: '5000', from: 'cm²', to: 'm²' },
    { value: '12,5', from: 'cm²', to: 'mm²' },
  ],
}

export const COLUMN_TONES: Record<ColumnState, string> = {
  idle: 'fill-muted/60',
  source: 'fill-maths/25',
  target: 'fill-signal/25',
}

export const DIGIT_TONES: Record<CellKind, string> = {
  typed: 'fill-foreground',
  added: 'fill-signal',
  empty: 'fill-foreground',
}

export const UNIT_CONVERTER_TEXT = {
  convert: {
    fr: 'Convertis {value} {from} en {to}.',
    es: 'Convierte {value} {from} a {to}.',
  },
  hintValue: {
    fr: 'Écris d’abord le nombre {value} dans la case « Mesure ».',
    es: 'Escribe primero el número {value} en la casilla «Medida».',
  },
  hintFrom: {
    fr: 'Ce nombre est en {from} : choisis {from} comme unité de départ.',
    es: 'Ese número está en {from}: elige {from} como unidad de partida.',
  },
  hintTo: {
    fr: 'Il reste à amener la virgule dans la colonne {to} : touche cette colonne.',
    es: 'Falta llevar la coma a la columna {to}: toca esa columna.',
  },
  done: {
    fr: '{value} {from} = {result} {to}.',
    es: '{value} {from} = {result} {to}.',
  },
  doneSmaller: {
    fr: 'Le nombre a été multiplié par {factor}.',
    es: 'El número se multiplicó por {factor}.',
  },
  doneBigger: {
    fr: 'Le nombre a été divisé par {factor}.',
    es: 'El número se dividió entre {factor}.',
  },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  measure: { fr: 'Mesure', es: 'Medida' },
  placeholder: { fr: 'Écris un nombre', es: 'Escribe un número' },
  from: { fr: 'Unité de départ', es: 'Unidad de partida' },
  to: { fr: 'Unité voulue', es: 'Unidad deseada' },
  column: {
    fr: 'Amener la virgule dans la colonne {unit}',
    es: 'Llevar la coma a la columna {unit}',
  },
  start: { fr: 'Départ', es: 'Partida' },
  result: { fr: 'Résultat', es: 'Resultado' },
  operation: { fr: 'Opération', es: 'Operación' },
  shift: { fr: 'Déplacement de la virgule', es: 'Movimiento de la coma' },
  rankOne: { fr: 'rang', es: 'lugar' },
  rankMany: { fr: 'rangs', es: 'lugares' },
  right: { fr: 'vers la droite', es: 'hacia la derecha' },
  left: { fr: 'vers la gauche', es: 'hacia la izquierda' },
  still: { fr: 'elle ne bouge pas', es: 'no se mueve' },
  readEmpty: {
    fr: 'Écris une mesure et choisis son unité : le chiffre des unités se place dans la colonne de cette unité. Touche ensuite la colonne de l’unité voulue.',
    es: 'Escribe una medida y elige su unidad: la cifra de las unidades se coloca en la columna de esa unidad. Toca después la columna de la unidad deseada.',
  },
  readSame: {
    fr: 'La virgule est juste après la colonne {from}. Touche une autre colonne pour convertir.',
    es: 'La coma está justo después de la columna {from}. Toca otra columna para convertir.',
  },
  readSmaller: {
    fr: 'L’unité {to} est plus petite que l’unité {from} : il en faut plus pour la même mesure. La virgule avance de {count} {ranks} et le nombre est multiplié par {factor}.',
    es: 'La unidad {to} es más pequeña que la unidad {from}: hacen falta más para la misma medida. La coma avanza {count} {ranks} y el número se multiplica por {factor}.',
  },
  readBigger: {
    fr: 'L’unité {to} est plus grande que l’unité {from} : il en faut moins pour la même mesure. La virgule recule de {count} {ranks} et le nombre est divisé par {factor}.',
    es: 'La unidad {to} es más grande que la unidad {from}: hacen falta menos para la misma medida. La coma retrocede {count} {ranks} y el número se divide entre {factor}.',
  },
  readZeros: {
    fr: 'Les zéros en couleur remplissent les colonnes restées vides.',
    es: 'Los ceros de color llenan las columnas que quedaron vacías.',
  },
  noteArea: {
    fr: 'Dans le tableau des aires, chaque unité occupe deux colonnes : 1 m² = 100 dm².',
    es: 'En la tabla de las áreas, cada unidad ocupa dos columnas: 1 m² = 100 dm².',
  },
  noteMass: {
    fr: 'Pour les grandes masses, on compte en tonnes : 1 t = {thousand} kg.',
    es: 'Para las masas grandes se cuenta en toneladas: 1 t = {thousand} kg.',
  },
} satisfies Record<string, L10n>
