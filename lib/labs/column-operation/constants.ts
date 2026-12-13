import type { L10n } from '@/lib/i18n/types'
import type {
  DigitTone,
  OperationKind,
  PlaceName,
} from '@/lib/labs/column-operation/types'

export const CELL_WIDTH = 32
export const BIG_ROW = 40
export const SMALL_ROW = 22
export const BIG_BASELINE = 29
export const SMALL_BASELINE = 17
/** Room above a row for the ruled line. */
export const RULE_GAP = 10
export const SHEET_PAD_X = 12
export const SHEET_PAD_Y = 8
/** A short operation keeps this width, so its digits are not drawn huge. */
export const MIN_COLUMNS = 6
/** The small 1 of a broken ten sits up and left of its digit. */
export const TEN_SHIFT_X = 11
export const TEN_SHIFT_Y = 15

/** Digits kept after the comma, and the largest number set out. */
export const MAX_SCALE = 3
export const MAX_VALUE = 9_999_999

/** Operations made up after the one the lesson asks for. */
export const SERIES_LENGTH = 6

export const DIGIT_KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]

export const OPERATION_SIGNS: Record<OperationKind, string> = {
  addition: '+',
  soustraction: '−',
  multiplication: '×',
}

export const DIGIT_STYLES: Record<DigitTone, string> = {
  ink: 'fill-foreground text-[24px] font-semibold',
  ghost: 'fill-foreground/35 text-[24px] font-semibold',
  shift: 'fill-foreground/55 text-[24px] font-semibold',
  answer: 'fill-maths text-[24px] font-bold',
  carry: 'fill-fire text-[14px] font-bold',
  ten: 'fill-fire text-[14px] font-bold',
  sign: 'fill-foreground/70 text-[22px] font-medium',
}

/** A digit the lab or the pupil has just written drops into its cell. */
export const DIGIT_ENTER = { opacity: 0, y: -8 }
export const DIGIT_SETTLED = { opacity: 1, y: 0 }

/** PLACE_NAMES starts at the thousandths: rank + PLACE_OFFSET is the index. */
export const PLACE_OFFSET = 3

export const PLACE_NAMES: Record<'fr' | 'es', PlaceName[]> = {
  fr: [
    { one: 'millième', many: 'millièmes', column: 'des millièmes' },
    { one: 'centième', many: 'centièmes', column: 'des centièmes' },
    { one: 'dixième', many: 'dixièmes', column: 'des dixièmes' },
    { one: 'unité', many: 'unités', column: 'des unités' },
    { one: 'dizaine', many: 'dizaines', column: 'des dizaines' },
    { one: 'centaine', many: 'centaines', column: 'des centaines' },
    {
      one: 'unité de mille',
      many: 'unités de mille',
      column: 'des unités de mille',
    },
    {
      one: 'dizaine de mille',
      many: 'dizaines de mille',
      column: 'des dizaines de mille',
    },
    {
      one: 'centaine de mille',
      many: 'centaines de mille',
      column: 'des centaines de mille',
    },
    { one: 'million', many: 'millions', column: 'des millions' },
  ],
  es: [
    { one: 'milésima', many: 'milésimas', column: 'de las milésimas' },
    { one: 'centésima', many: 'centésimas', column: 'de las centésimas' },
    { one: 'décima', many: 'décimas', column: 'de las décimas' },
    { one: 'unidad', many: 'unidades', column: 'de las unidades' },
    { one: 'decena', many: 'decenas', column: 'de las decenas' },
    { one: 'centena', many: 'centenas', column: 'de las centenas' },
    {
      one: 'unidad de mil',
      many: 'unidades de mil',
      column: 'de las unidades de mil',
    },
    {
      one: 'decena de mil',
      many: 'decenas de mil',
      column: 'de las decenas de mil',
    },
    {
      one: 'centena de mil',
      many: 'centenas de mil',
      column: 'de las centenas de mil',
    },
    { one: 'millón', many: 'millones', column: 'de los millones' },
  ],
}

export const COLUMN_OPERATION_TEXT = {
  intro: {
    fr: 'On calcule {operation}, en commençant par la droite.',
    es: 'Calculamos {operation}, empezando por la derecha.',
  },
  column: {
    fr: 'Colonne {column} : {sum}',
    es: 'Columna {column}: {sum}',
  },
  plusCarry: {
    fr: ', plus {carry} de retenue',
    es: ', más {carry} que te llevas',
  },
  question: { fr: 'Quel chiffre écris-tu ?', es: '¿Qué cifra escribes?' },
  alone: {
    fr: 'Colonne {column} : il n’y a que {digit}',
    es: 'Columna {column}: solo hay {digit}',
  },
  aloneLine: {
    fr: 'Dans cette colonne, il n’y a que {digit}',
    es: 'En esta columna solo hay {digit}',
  },
  lastCarry: {
    fr: 'Il reste {digit} de retenue. Écris-le devant le résultat.',
    es: 'Queda {digit} que te llevas. Escríbelo delante del resultado.',
  },
  breakNear: {
    fr: 'Colonne {column} : {top} − {bottom}, impossible. On casse 1 {lender} en 10 {many} : cela fait {more} {many}. {more} − {bottom} : quel chiffre écris-tu ?',
    es: 'Columna {column}: {top} − {bottom}, no se puede. Cambias 1 {lender} por 10 {many}: ahora tienes {more} {many}. {more} − {bottom}: ¿qué cifra escribes?',
  },
  breakFar: {
    fr: 'Colonne {column} : {top} − {bottom}, impossible, et le chiffre voisin est 0. On casse d’abord plus à gauche : cela fait {more} {many}. {more} − {bottom} : quel chiffre écris-tu ?',
    es: 'Columna {column}: {top} − {bottom}, no se puede, y la cifra vecina es 0. Primero cambias más a la izquierda: ahora tienes {more} {many}. {more} − {bottom}: ¿qué cifra escribes?',
  },
  shiftOne: {
    fr: 'Tu multiplies par {multiplier}, le chiffre {column}. Le zéro qui décale la ligne est déjà écrit.',
    es: 'Multiplicas por {multiplier}, la cifra {column}. El cero que desplaza la fila ya está escrito.',
  },
  shiftMany: {
    fr: 'Tu multiplies par {multiplier}, le chiffre {column}. Les {zeros} zéros qui décalent la ligne sont déjà écrits.',
    es: 'Multiplicas por {multiplier}, la cifra {column}. Los {zeros} ceros que desplazan la fila ya están escritos.',
  },
  lines: {
    fr: 'Les lignes sont prêtes : tu les additionnes, colonne par colonne.',
    es: 'Las filas están listas: ahora las sumas, columna por columna.',
  },
  comma: {
    fr: 'Compte les chiffres après la virgule dans les deux nombres du haut. Combien y en a-t-il en tout ?',
    es: 'Cuenta las cifras después de la coma en los dos números de arriba. ¿Cuántas hay en total?',
  },
  toldStart: {
    fr: 'Touche un chiffre : il s’écrit dans la case en pointillé.',
    es: 'Toca una cifra: se escribe en la casilla punteada.',
  },
  toldWrite: {
    fr: '{sum} = {total} : j’écris {digit}.',
    es: '{sum} = {total}: escribo {digit}.',
  },
  toldCarry: {
    fr: '{sum} = {total} : j’écris {digit}, je retiens {carry}.',
    es: '{sum} = {total}: escribo {digit} y me llevo {carry}.',
  },
  toldAlone: {
    fr: 'Il n’y a que {digit} : je l’écris.',
    es: 'Solo hay {digit}: lo escribo.',
  },
  toldLastCarry: {
    fr: 'La dernière retenue s’écrit devant : {digit}.',
    es: 'Lo último que me llevo se escribe delante: {digit}.',
  },
  toldCommaOne: {
    fr: 'Il y a 1 chiffre après la virgule en haut : il en faut 1 dans le résultat.',
    es: 'Hay 1 cifra después de la coma arriba: hace falta 1 en el resultado.',
  },
  toldCommaMany: {
    fr: 'Il y a {count} chiffres après la virgule en haut : il en faut {count} dans le résultat.',
    es: 'Hay {count} cifras después de la coma arriba: hacen falta {count} en el resultado.',
  },
  hintCount: {
    fr: 'Recompte la partie en couleur : {sum}. Si le total dépasse 9, écris seulement son chiffre des unités.',
    es: 'Vuelve a contar la parte en color: {sum}. Si el total pasa de 9, escribe solo su cifra de las unidades.',
  },
  hintMinus: {
    fr: 'Recompte : {sum}. Cherche ce qu’il faut ajouter à {bottom} pour arriver à {top}.',
    es: 'Vuelve a contar: {sum}. Busca cuánto hay que añadir a {bottom} para llegar a {top}.',
  },
  hintAlone: {
    fr: 'Dans cette colonne, il n’y a que {digit}. Recopie-le dans le résultat.',
    es: 'En esta columna solo hay {digit}. Cópialo en el resultado.',
  },
  hintLastCarry: {
    fr: 'La retenue {digit} n’a plus de colonne à rejoindre. Écris-la devant.',
    es: 'Lo que te llevas, {digit}, ya no tiene columna. Escríbelo delante.',
  },
  hintComma: {
    fr: 'Regarde à droite de chaque virgule, dans les deux nombres du haut. Compte tous ces chiffres.',
    es: 'Mira a la derecha de cada coma, en los dos números de arriba. Cuenta todas esas cifras.',
  },
  done: { fr: '{operation} = {result}', es: '{operation} = {result}' },
  doneMinus: {
    fr: '{operation} = {result}. Pour vérifier : {result} + {b} = {a}.',
    es: '{operation} = {result}. Para comprobar: {result} + {b} = {a}.',
  },
  next: { fr: 'Une autre', es: 'Otra' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  keypad: { fr: 'Chiffres', es: 'Cifras' },
  statOperation: { fr: 'Opération', es: 'Operación' },
  statSteps: { fr: 'Étapes faites', es: 'Pasos hechos' },
  statCarries: { fr: 'Retenues', es: 'Llevadas' },
  statBreaks: { fr: 'Cassages', es: 'Cambios' },
  statResult: { fr: 'Résultat', es: 'Resultado' },
  readAdd: {
    fr: 'On aligne les virgules : chaque chiffre se range sous un chiffre du même rang. On additionne colonne par colonne, de droite à gauche. Quand le total dépasse 9, on écrit son chiffre des unités et on retient 1 pour la colonne suivante.',
    es: 'Alineas las comas: cada cifra queda debajo de una cifra del mismo orden. Sumas columna por columna, de derecha a izquierda. Cuando el total pasa de 9, escribes su cifra de las unidades y llevas 1 a la columna siguiente.',
  },
  readMinus: {
    fr: 'On aligne les virgules et on complète avec des zéros. Quand le chiffre du haut est trop petit, on casse une unité du rang voisin, à gauche : elle vaut 10 dans la colonne où l’on calcule. Le chiffre barré a perdu 1.',
    es: 'Alineas las comas y completas con ceros. Cuando la cifra de arriba es demasiado pequeña, cambias una unidad del orden vecino, a la izquierda: vale 10 en la columna donde calculas. La cifra tachada perdió 1.',
  },
  readTimesOne: {
    fr: 'On multiplie chaque chiffre du haut par le nombre du bas, de droite à gauche. Quand le produit dépasse 9, on écrit son chiffre des unités et on retient les dizaines pour la colonne suivante.',
    es: 'Multiplicas cada cifra de arriba por el número de abajo, de derecha a izquierda. Cuando el producto pasa de 9, escribes su cifra de las unidades y llevas las decenas a la columna siguiente.',
  },
  readTimesMany: {
    fr: 'On multiplie tout le nombre du haut par chaque chiffre du bas. Pour le chiffre des dizaines, on écrit d’abord un zéro, parce qu’on multiplie par des dizaines. À la fin, on additionne les lignes.',
    es: 'Multiplicas todo el número de arriba por cada cifra de abajo. Para la cifra de las decenas escribes primero un cero, porque multiplicas por decenas. Al final sumas las filas.',
  },
  readTimesComma: {
    fr: 'On calcule sans s’occuper de la virgule. On la place à la fin : le résultat a autant de chiffres après la virgule que les deux nombres du haut réunis.',
    es: 'Calculas sin fijarte en la coma. La colocas al final: el resultado tiene tantas cifras después de la coma como los dos números de arriba juntos.',
  },
} satisfies Record<string, L10n>
