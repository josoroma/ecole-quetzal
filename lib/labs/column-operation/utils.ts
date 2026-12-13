import type { StatItem } from '@/lib/controls/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BIG_BASELINE,
  BIG_ROW,
  CELL_WIDTH,
  COLUMN_OPERATION_TEXT,
  DIGIT_ENTER,
  DIGIT_KEYS,
  MAX_SCALE,
  MAX_VALUE,
  MIN_COLUMNS,
  OPERATION_SIGNS,
  PLACE_NAMES,
  PLACE_OFFSET,
  RULE_GAP,
  SERIES_LENGTH,
  SHEET_PAD_X,
  SHEET_PAD_Y,
  SMALL_BASELINE,
  SMALL_ROW,
  TEN_SHIFT_X,
  TEN_SHIFT_Y,
} from '@/lib/labs/column-operation/constants'
import type {
  BoxView,
  CellRef,
  ColumnOperationState,
  ColumnOperationView,
  Decimal,
  DigitTone,
  LaidRow,
  OperationKind,
  SegmentView,
  Sheet,
  SheetCell,
  SheetComma,
  SheetLayout,
  SheetRow,
  SheetStep,
  StepLead,
  StepSay,
  Sum,
} from '@/lib/labs/column-operation/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { hashString, randomInt, seeded } from '@/lib/random/utils'

const range = (length: number) =>
  Array.from({ length }, (_unused, index) => index)

/** Puts values in the {holes} of a sentence. */
export const fillText = (
  template: string,
  values: Record<string, string | number>,
) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/**
 * The digits of a number as a pupil writes it. The number is read through its
 * decimal writing, so 0.1 + 0.2 never shows up as 0.30000000000000004.
 */
export const toDecimal = (value: number): Decimal => {
  const safe = Number.isFinite(value) ? Math.min(Math.abs(value), MAX_VALUE) : 0
  const [whole, fraction = ''] = safe.toFixed(MAX_SCALE).split('.')
  const kept = fraction.replace(/0+$/, '')
  return { digits: [...whole, ...kept].map(Number), scale: kept.length }
}

/** Drops the zeros that say nothing: 007 → 7, 4,50 → 4,5, ,15 → 0,15. */
export const tidyDecimal = ({ digits, scale }: Decimal): Decimal => {
  const padded = [
    ...range(Math.max(0, scale + 1 - digits.length)).map(() => 0),
    ...digits,
  ]
  const trailing = [...padded].reverse().findIndex((digit) => digit !== 0)
  const dropped = Math.min(scale, trailing < 0 ? scale : trailing)
  const kept = padded.slice(0, padded.length - dropped)
  const wholeLast = kept.length - (scale - dropped) - 1
  const lead = kept.slice(0, wholeLast).findIndex((digit) => digit !== 0)
  return {
    digits: kept.slice(lead < 0 ? wholeLast : lead),
    scale: scale - dropped,
  }
}

/** "1 250,75": a comma for decimals, a space between thousands. */
export const decimalText = ({ digits, scale }: Decimal, locale: Locale) => {
  const whole = Number(digits.slice(0, digits.length - scale).join('') || '0')
  const fraction = digits.slice(digits.length - scale).join('')
  return scale > 0
    ? `${formatNumber(whole, locale)},${fraction}`
    : formatNumber(whole, locale)
}

const wholeLength = ({ digits, scale }: Decimal) => digits.length - scale

/** The digit written at a rank (0 units, 1 tens, -1 tenths), or null. */
export const digitAt = ({ digits, scale }: Decimal, place: number) => {
  const index = digits.length - scale - 1 - place
  return index >= 0 && index < digits.length ? digits[index] : null
}

/** Negative, zero or positive, like a subtraction left − right. */
export const compareDecimals = (left: Decimal, right: Decimal) => {
  const top = Math.max(wholeLength(left), wholeLength(right)) - 1
  const count = top + Math.max(left.scale, right.scale) + 1
  return (
    range(count)
      .map(
        (index) =>
          (digitAt(left, top - index) ?? 0) -
          (digitAt(right, top - index) ?? 0),
      )
      .find((difference) => difference !== 0) ?? 0
  )
}

/** An operation ready to set out: a subtraction takes the smaller from the larger. */
export const makeSum = (kind: OperationKind, a: Decimal, b: Decimal): Sum =>
  kind === 'soustraction' && compareDecimals(a, b) < 0
    ? { kind, a: b, b: a }
    : { kind, a, b }

export const sumText = ({ kind, a, b }: Sum, locale: Locale) =>
  `${decimalText(a, locale)} ${OPERATION_SIGNS[kind]} ${decimalText(b, locale)}`

/** The digit a column works with: one that is written, or a zero added after the comma. */
const columnDigit = (value: Decimal, scale: number, column: number) =>
  digitAt(value, column - scale) ?? (column < scale ? 0 : null)

const isDigit = (digit: number | null): digit is number => digit !== null

/** An operand with its commas aligned: zeros fill the missing decimals, in grey. */
const operandCells = (
  row: string,
  value: Decimal,
  scale: number,
  width: number,
): SheetCell[] =>
  range(width).flatMap((column): SheetCell[] => {
    const digit = digitAt(value, column - scale)
    if (digit !== null)
      return [{ row, column, text: String(digit), tone: 'ink' }]
    return column < scale ? [{ row, column, text: '0', tone: 'ghost' }] : []
  })

const operandComma = (
  row: string,
  value: Decimal,
  scale: number,
): SheetComma[] =>
  scale === 0
    ? []
    : [{ row, decimals: scale, tone: value.scale === 0 ? 'ghost' : 'ink' }]

const carryCell = (
  row: string,
  column: number,
  value: number,
  group: string,
): SheetCell => ({ row, column, text: String(value), tone: 'carry', group })

/** The carry left after the last column is written in front of the result. */
const lastCarryStep = (
  row: string,
  column: number,
  digit: number,
  group: string,
  carryRow: string,
): SheetStep => ({
  row,
  column,
  digit,
  group,
  focus: [{ row: carryRow, column }],
  before: [],
  struck: [],
  after: [],
  comma: null,
  say: { type: 'last-carry', digit },
})

const resultComma = (scale: number, column: number): SheetComma | null =>
  scale > 0 && column === scale - 1
    ? { row: 'result', decimals: scale, tone: 'answer' }
    : null

const plainRow = (id: string, sign: string | null = null): SheetRow => ({
  id,
  size: 'big',
  sign,
  hasRule: false,
})

const smallRow = (id: string, hasRule = false): SheetRow => ({
  id,
  size: 'small',
  sign: null,
  hasRule,
})

/** The result is written under a ruled line. */
const resultRow = (): SheetRow => ({
  id: 'result',
  size: 'big',
  sign: null,
  hasRule: true,
})

/** Gathers the parts of a sheet and reads the result off its last row. */
const finishSheet = (
  kind: OperationKind,
  rows: SheetRow[],
  cells: SheetCell[],
  commas: SheetComma[],
  steps: SheetStep[],
  scale: number,
): Sheet => {
  const lab = steps.flatMap((step) => [...step.before, ...step.after])
  const answers = steps.flatMap((step) =>
    step.row === null ? [] : [{ row: step.row, column: step.column }],
  )
  const columns =
    1 +
    Math.max(0, ...[...cells, ...lab, ...answers].map((cell) => cell.column))
  const written = [
    ...steps
      .filter((step) => step.row === 'result')
      .map((step) => ({ column: step.column, digit: step.digit })),
    ...lab
      .filter((cell) => cell.row === 'result')
      .map((cell) => ({ column: cell.column, digit: Number(cell.text) })),
  ].sort((left, right) => right.column - left.column)
  return {
    kind,
    columns,
    rows,
    cells,
    commas,
    steps,
    result: tidyDecimal({ digits: written.map((item) => item.digit), scale }),
  }
}

const additionSheet = ({ kind, a, b }: Sum): Sheet => {
  const scale = Math.max(a.scale, b.scale)
  const width = Math.max(wholeLength(a), wholeLength(b)) + scale
  const carries = range(width + 1).map(() => 0)
  const steps = range(width).map((column): SheetStep => {
    const terms = [
      columnDigit(a, scale, column),
      columnDigit(b, scale, column),
    ].filter(isDigit)
    const carry = carries[column]
    const total = terms.reduce((sum, digit) => sum + digit, carry)
    carries[column + 1] = Math.floor(total / 10)
    return {
      row: 'result',
      column,
      digit: total % 10,
      group: 'sum',
      focus: [
        { row: 'a', column },
        { row: 'b', column },
        ...(carry > 0 ? [{ row: 'carry', column }] : []),
      ],
      before: [],
      struck: [],
      after:
        total > 9
          ? [carryCell('carry', column + 1, carries[column + 1], 'sum')]
          : [],
      comma: resultComma(scale, column),
      say:
        terms.length === 1 && carry === 0
          ? { type: 'alone', digit: terms[0], place: column - scale }
          : {
              type: 'sum',
              sign: '+',
              terms,
              carry,
              total,
              place: column - scale,
              lead: null,
            },
    }
  })
  const tail =
    carries[width] > 0
      ? [lastCarryStep('result', width, carries[width], 'sum', 'carry')]
      : []
  return finishSheet(
    kind,
    [
      smallRow('carry'),
      plainRow('a'),
      plainRow('b', OPERATION_SIGNS[kind]),
      resultRow(),
    ],
    [
      ...operandCells('a', a, scale, width),
      ...operandCells('b', b, scale, width),
    ],
    [...operandComma('a', a, scale), ...operandComma('b', b, scale)],
    [...steps, ...tail],
    scale,
  )
}

/**
 * Subtraction "par cassage": when the top digit is too small, one unit of the
 * next rank on the left is broken into ten. The digit it came from is struck
 * and rewritten above, one less.
 */
const subtractionSheet = ({ kind, a, b }: Sum): Sheet => {
  const scale = Math.max(a.scale, b.scale)
  const width = wholeLength(a) + scale
  const working = range(width).map(
    (column) => columnDigit(a, scale, column) ?? 0,
  )
  const rewritten = new Set<number>()
  const steps = range(width).map((column): SheetStep => {
    const low = columnDigit(b, scale, column)
    const had = working[column]
    const lender =
      had < (low ?? 0)
        ? working.findIndex((digit, index) => index > column && digit > 0)
        : -1
    const lent =
      lender < 0
        ? []
        : range(lender - column).map((offset) => column + 1 + offset)
    lent.forEach((index) => {
      working[index] = index === lender ? working[index] - 1 : 9
    })
    if (lender >= 0) working[column] += 10
    const more = working[column]
    const wasRewritten = rewritten.has(column)
    lent.forEach((index) => rewritten.add(index))
    const marks = lent.map((index): SheetCell => ({
      row: 'marks',
      column: index,
      text: String(working[index]),
      tone: 'carry',
    }))
    const ten: SheetCell = wasRewritten
      ? { row: 'marks', column, text: String(more), tone: 'carry' }
      : { row: 'a', column, text: '1', tone: 'ten' }
    return {
      row: 'result',
      column,
      digit: Math.max(0, more - (low ?? 0)),
      group: 'sum',
      focus: [
        { row: 'a', column },
        { row: 'b', column },
        ...(wasRewritten ? [{ row: 'marks', column }] : []),
      ],
      before: lender < 0 ? [] : [...marks, ten],
      struck: lent.map((index) => ({ row: 'a', column: index })),
      after: [],
      comma: resultComma(scale, column),
      say:
        low === null
          ? { type: 'alone', digit: more, place: column - scale }
          : lender < 0
            ? { type: 'minus', top: had, bottom: low, place: column - scale }
            : {
                type: 'break',
                top: had,
                bottom: low,
                more,
                place: column - scale,
                isFar: lender > column + 1,
              },
    }
  })
  // Zeros in front of the result are not written: stop at its first digit.
  const last = steps.reduce(
    (best, step, index) => (step.digit !== 0 ? index : best),
    scale,
  )
  return finishSheet(
    kind,
    [
      smallRow('marks'),
      plainRow('a'),
      plainRow('b', OPERATION_SIGNS[kind]),
      resultRow(),
    ],
    [
      ...operandCells('a', a, scale, width),
      ...operandCells('b', b, scale, width),
    ],
    [...operandComma('a', a, scale), ...operandComma('b', b, scale)],
    steps.slice(0, Math.max(scale, last) + 1),
    scale,
  )
}

const writtenCells = (row: string, { digits }: Decimal): SheetCell[] =>
  digits.map((digit, index) => ({
    row,
    column: digits.length - 1 - index,
    text: String(digit),
    tone: 'ink',
  }))

const ownComma = (row: string, { scale }: Decimal): SheetComma[] =>
  scale === 0 ? [] : [{ row, decimals: scale, tone: 'ink' }]

/**
 * Multiplication as in French schools: the digits are aligned on the right
 * whatever the commas, one line per digit of the multiplier (a zero shifts
 * the tens line), the lines are added, and the comma is placed at the end.
 */
const multiplicationSheet = ({ kind, a, b }: Sum): Sheet => {
  const first = a.digits.findIndex((digit) => digit !== 0)
  const upper = (first < 0 ? [0] : a.digits.slice(first)).reverse()
  const found = [...b.digits]
    .reverse()
    .map((digit, shift) => ({ digit, shift }))
    .filter((item) => item.digit !== 0)
  // A zero in the multiplier gives no line: the next line takes one more zero.
  const active = found.length > 0 ? found : [{ digit: 0, shift: 0 }]
  const isSingle = active.length === 1
  const scale = a.scale + b.scale

  const lines = active.map(({ digit: multiplier, shift }, order) => {
    const row = isSingle ? 'result' : `p${order}`
    const group = `g${order}`
    const zeros = range(shift).map((column): SheetCell => ({
      row,
      column,
      text: '0',
      tone: 'shift',
    }))
    const carries = range(upper.length + 1).map(() => 0)
    const steps = upper.map((digit, position): SheetStep => {
      const carry = carries[position]
      const total = digit * multiplier + carry
      carries[position + 1] = Math.floor(total / 10)
      return {
        row,
        column: shift + position,
        digit: total % 10,
        group,
        focus: [
          { row: 'a', column: position },
          { row: 'b', column: shift },
          ...(carry > 0 ? [{ row: 'carry', column: position }] : []),
        ],
        before: position === 0 ? zeros : [],
        struck: [],
        after:
          total > 9
            ? [carryCell('carry', position + 1, carries[position + 1], group)]
            : [],
        comma: null,
        say: {
          type: 'sum',
          sign: '×',
          terms: [multiplier, digit],
          carry,
          total,
          place: null,
          lead:
            position === 0 && shift > 0
              ? {
                  type: 'shift',
                  multiplier,
                  place: shift - b.scale,
                  zeros: shift,
                }
              : null,
        },
      }
    })
    const left = carries[upper.length]
    const tail =
      left > 0
        ? [lastCarryStep(row, shift + upper.length, left, group, 'carry')]
        : []
    return {
      row,
      steps: [...steps, ...tail],
      digits: [
        ...zeros.map(() => 0),
        ...[...steps, ...tail].map((step) => step.digit),
      ],
    }
  })

  const length = Math.max(...lines.map((line) => line.digits.length))
  const carries = range(length + 1).map(() => 0)
  const sums = isSingle
    ? []
    : range(length).map((column): SheetStep => {
        const used = lines.filter((line) => column < line.digits.length)
        const terms = used.map((line) => line.digits[column])
        const carry = carries[column]
        const total = terms.reduce((sum, digit) => sum + digit, carry)
        carries[column + 1] = Math.floor(total / 10)
        return {
          row: 'result',
          column,
          digit: total % 10,
          group: 'sum',
          focus: [
            ...used.map((line) => ({ row: line.row, column })),
            ...(carry > 0 ? [{ row: 'sum-carry', column }] : []),
          ],
          before: [],
          struck: [],
          after:
            total > 9
              ? [carryCell('sum-carry', column + 1, carries[column + 1], 'sum')]
              : [],
          comma: null,
          say:
            terms.length === 1 && carry === 0
              ? { type: 'alone', digit: terms[0], place: null }
              : {
                  type: 'sum',
                  sign: '+',
                  terms,
                  carry,
                  total,
                  place: null,
                  lead: column === 0 ? { type: 'lines' } : null,
                },
        }
      })
  const sumTail =
    !isSingle && carries[length] > 0
      ? [lastCarryStep('result', length, carries[length], 'sum', 'sum-carry')]
      : []

  // The pupil counts the decimals; the lab then writes the comma, and the
  // zeros in front when the product is shorter than that (0,05 × 3 = 0,15).
  const written = length + sumTail.length
  const commaStep: SheetStep[] =
    scale === 0
      ? []
      : [
          {
            row: null,
            column: 0,
            digit: scale,
            group: isSingle ? 'g0' : 'sum',
            focus: [
              ...range(a.scale).map((column) => ({ row: 'a', column })),
              ...range(b.scale).map((column) => ({ row: 'b', column })),
            ],
            before: [],
            struck: [],
            after: range(Math.max(0, scale + 1 - written)).map(
              (offset): SheetCell => ({
                row: 'result',
                column: written + offset,
                text: '0',
                tone: 'answer',
              }),
            ),
            comma: { row: 'result', decimals: scale, tone: 'answer' },
            say: { type: 'comma', count: scale },
          },
        ]

  return finishSheet(
    kind,
    [
      smallRow('carry'),
      plainRow('a'),
      plainRow('b', OPERATION_SIGNS[kind]),
      ...(isSingle
        ? []
        : [
            smallRow('sum-carry', true),
            ...lines.map((line, order) =>
              plainRow(line.row, order === lines.length - 1 ? '+' : null),
            ),
          ]),
      resultRow(),
    ],
    [...writtenCells('a', a), ...writtenCells('b', b)],
    [...ownComma('a', a), ...ownComma('b', b)],
    [...lines.flatMap((line) => line.steps), ...sums, ...sumTail, ...commaStep],
    scale,
  )
}

/** The whole working of an operation: what is on the sheet and each digit to find, in order. */
export const planSheet = (sum: Sum): Sheet =>
  sum.kind === 'addition'
    ? additionSheet(sum)
    : sum.kind === 'soustraction'
      ? subtractionSheet(sum)
      : multiplicationSheet(sum)

/** Carries and broken tens: what makes an operation harder. */
export const sheetDifficulty = (sheet: Sheet) =>
  sheet.steps.filter(
    (step) =>
      step.say.type === 'break' ||
      step.after.some((cell) => cell.tone === 'carry'),
  ).length

/** A number with the same count of digits, before and after the comma. */
export const sameShape = (
  random: () => number,
  { digits, scale }: Decimal,
  least = 1,
): Decimal => ({
  scale,
  digits: digits.map((digit, index) => {
    if (index === 0) return digit === 0 ? 0 : randomInt(random, least, 9)
    const isLastDecimal = scale > 0 && index === digits.length - 1
    return randomInt(random, isLastDecimal ? 1 : 0, 9)
  }),
})

/**
 * The operation the lesson asks for, then others of the same kind and size,
 * the ones with fewer carries first. The same settings give the same list.
 */
export const operationSeries = (spec: LabSpecOf<'column-operation'>): Sum[] => {
  const first = makeSum(spec.operation, toDecimal(spec.a), toDecimal(spec.b))
  const random = seeded(hashString(`${spec.operation}:${spec.a}:${spec.b}`))
  const least = spec.operation === 'multiplication' ? 2 : 1
  const others = range(SERIES_LENGTH)
    .map(() => {
      const a = sameShape(random, first.a)
      return makeSum(spec.operation, a, sameShape(random, first.b, least))
    })
    .map((sum) => ({ sum, difficulty: sheetDifficulty(planSheet(sum)) }))
    .sort((left, right) => left.difficulty - right.difficulty)
  return [first, ...others.map((item) => item.sum)]
}

export const missionSum = (
  spec: LabSpecOf<'column-operation'>,
  mission: number,
) => {
  const series = operationSeries(spec)
  return series[mission % series.length]
}

export const initialColumnOperation = (): ColumnOperationState => ({
  mission: 0,
  entered: 0,
  wrong: null,
})

/** A right digit moves to the next step; a wrong one is kept to explain it. */
export const answerDigit = (
  spec: LabSpecOf<'column-operation'>,
  state: ColumnOperationState,
  digit: number,
): ColumnOperationState => {
  const { steps } = planSheet(missionSum(spec, state.mission))
  if (state.entered >= steps.length) return state
  return steps[state.entered].digit === digit
    ? { ...state, entered: state.entered + 1, wrong: null }
    : { ...state, wrong: digit }
}

const placeName = (place: number, locale: Locale) => {
  const names = PLACE_NAMES[locale]
  const index = Math.min(Math.max(place + PLACE_OFFSET, 0), names.length - 1)
  return names[index]
}

const leadText = (lead: StepLead | null, locale: Locale) => {
  if (lead === null) return ''
  if (lead.type === 'lines')
    return `${tx(COLUMN_OPERATION_TEXT.lines, locale)} `
  const template = lead.zeros > 1 ? 'shiftMany' : 'shiftOne'
  return `${fillText(tx(COLUMN_OPERATION_TEXT[template], locale), {
    multiplier: lead.multiplier,
    column: placeName(lead.place, locale).column,
    zeros: lead.zeros,
  })} `
}

/** The three sentences of a step: what to compute, what it meant, where to look after a mistake. */
export const stepSentences = (say: StepSay, locale: Locale) => {
  const text = (key: keyof typeof COLUMN_OPERATION_TEXT) =>
    tx(COLUMN_OPERATION_TEXT[key], locale)
  const question = text('question')

  if (say.type === 'sum') {
    const sum = say.terms.join(` ${say.sign} `)
    const values = {
      sum: say.carry > 0 ? `${sum} + ${say.carry}` : sum,
      total: say.total,
      digit: say.total % 10,
      carry: Math.floor(say.total / 10),
    }
    const core =
      say.place === null
        ? sum
        : fillText(text('column'), {
            column: placeName(say.place, locale).column,
            sum,
          })
    const carried =
      say.carry > 0 ? fillText(text('plusCarry'), { carry: say.carry }) : ''
    return {
      ask: `${leadText(say.lead, locale)}${core}${carried}. ${question}`,
      told: fillText(text(say.total > 9 ? 'toldCarry' : 'toldWrite'), values),
      hint: fillText(text('hintCount'), values),
    }
  }

  if (say.type === 'alone') {
    const core =
      say.place === null
        ? fillText(text('aloneLine'), { digit: say.digit })
        : fillText(text('alone'), {
            column: placeName(say.place, locale).column,
            digit: say.digit,
          })
    return {
      ask: `${core}. ${question}`,
      told: fillText(text('toldAlone'), { digit: say.digit }),
      hint: fillText(text('hintAlone'), { digit: say.digit }),
    }
  }

  if (say.type === 'last-carry')
    return {
      ask: fillText(text('lastCarry'), say),
      told: fillText(text('toldLastCarry'), say),
      hint: fillText(text('hintLastCarry'), say),
    }

  if (say.type === 'comma')
    return {
      ask: text('comma'),
      told:
        say.count === 1
          ? text('toldCommaOne')
          : fillText(text('toldCommaMany'), say),
      hint: text('hintComma'),
    }

  const name = placeName(say.place, locale)
  if (say.type === 'minus') {
    const sum = `${say.top} − ${say.bottom}`
    const digit = say.top - say.bottom
    return {
      ask: `${fillText(text('column'), { column: name.column, sum })}. ${question}`,
      told: fillText(text('toldWrite'), { sum, total: digit, digit }),
      hint: fillText(text('hintMinus'), { ...say, sum }),
    }
  }

  const sum = `${say.more} − ${say.bottom}`
  const digit = say.more - say.bottom
  return {
    ask: fillText(text(say.isFar ? 'breakFar' : 'breakNear'), {
      column: name.column,
      many: name.many,
      lender: placeName(say.place + 1, locale).one,
      top: say.top,
      bottom: say.bottom,
      more: say.more,
    }),
    told: fillText(text('toldWrite'), { sum, total: digit, digit }),
    hint: fillText(text('hintMinus'), {
      sum,
      top: say.more,
      bottom: say.bottom,
    }),
  }
}

/** Where each row stands, from top to bottom, and the size of the drawing. */
export const sheetLayout = (sheet: Sheet): SheetLayout => {
  const columns = Math.max(sheet.columns, MIN_COLUMNS)
  const rows = sheet.rows.reduce<LaidRow[]>((placed, row) => {
    const above = placed.at(-1)
    const top =
      (above ? above.top + above.height : SHEET_PAD_Y) +
      (row.hasRule ? RULE_GAP : 0)
    const height = row.size === 'big' ? BIG_ROW : SMALL_ROW
    return [...placed, { ...row, top, height }]
  }, [])
  const bottom = rows.reduce(
    (low, row) => Math.max(low, row.top + row.height),
    0,
  )
  return {
    columns,
    rows,
    width: SHEET_PAD_X * 2 + (columns + 1) * CELL_WIDTH,
    height: bottom + SHEET_PAD_Y,
  }
}

/** The left edge of a column; columns are counted from the right. */
const columnLeft = (layout: SheetLayout, column: number) =>
  SHEET_PAD_X + (layout.columns - column) * CELL_WIDTH

const rowOf = (layout: SheetLayout, id: string) =>
  layout.rows.find((row) => row.id === id) ?? layout.rows[0]

const baseline = (row: LaidRow) =>
  row.top + (row.size === 'big' ? BIG_BASELINE : SMALL_BASELINE)

/** Where the text of a cell is anchored: the middle of its column, on the row's baseline. */
export const cellPoint = (
  layout: SheetLayout,
  { row, column }: CellRef,
  tone: DigitTone,
) => {
  const placed = rowOf(layout, row)
  const x = columnLeft(layout, column) + CELL_WIDTH / 2
  return tone === 'ten'
    ? { x: x - TEN_SHIFT_X, y: placed.top + TEN_SHIFT_Y }
    : { x, y: baseline(placed) }
}

const cellBox = (
  layout: SheetLayout,
  { row, column }: CellRef,
  key: string,
): BoxView => {
  const placed = rowOf(layout, row)
  return {
    key,
    x: columnLeft(layout, column) + 2,
    y: placed.top + 1,
    width: CELL_WIDTH - 4,
    height: placed.height - 2,
  }
}

const cellKey = ({ row, column }: CellRef, tone: DigitTone) =>
  `${row}-${column}-${tone === 'ten' ? 'ten' : 'digit'}`

/** Keeps the last cell written at each place: a mark rewritten twice shows once. */
const latestCells = (cells: SheetCell[]) => [
  ...new Map(cells.map((cell) => [cellKey(cell, cell.tone), cell])).values(),
]

/**
 * What the lab and the pupil have written after `entered` right digits. The
 * carries of a finished multiplication line are left out.
 */
export const writtenSoFar = (sheet: Sheet, entered: number): SheetCell[] => {
  const current = sheet.steps[Math.min(entered, sheet.steps.length - 1)]
  const started = sheet.steps.slice(0, entered + 1)
  const answered = sheet.steps.slice(0, entered)
  return latestCells([
    ...started.flatMap((step) => step.before),
    ...answered.flatMap((step): SheetCell[] => [
      ...(step.row === null
        ? []
        : [
            {
              row: step.row,
              column: step.column,
              text: String(step.digit),
              tone: 'answer',
            } satisfies SheetCell,
          ]),
      ...step.after,
    ]),
  ]).filter((cell) => cell.group === undefined || cell.group === current.group)
}

const stepCount = (sheet: Sheet, entered: number) =>
  sheet.steps
    .slice(0, entered)
    .filter(
      (step) =>
        step.say.type === 'break' ||
        step.after.some((cell) => cell.tone === 'carry'),
    ).length

const readingKey = (sheet: Sheet): keyof typeof COLUMN_OPERATION_TEXT =>
  sheet.kind === 'addition'
    ? 'readAdd'
    : sheet.kind === 'soustraction'
      ? 'readMinus'
      : sheet.rows.length > 4
        ? 'readTimesMany'
        : 'readTimesOne'

/**
 * Everything the column-operation lab draws for one operation, one state and
 * one language, with the keypad bound to `update`.
 */
export const buildColumnOperation = (
  spec: LabSpecOf<'column-operation'>,
  state: ColumnOperationState,
  locale: Locale,
  update: (
    change: (current: ColumnOperationState) => ColumnOperationState,
  ) => void,
): ColumnOperationView => {
  const text = (key: keyof typeof COLUMN_OPERATION_TEXT) =>
    tx(COLUMN_OPERATION_TEXT[key], locale)
  const sum = missionSum(spec, state.mission)
  const sheet = planSheet(sum)
  const layout = sheetLayout(sheet)
  const entered = Math.min(state.entered, sheet.steps.length)
  const isDone = entered === sheet.steps.length
  const current = isDone ? null : sheet.steps[entered]
  const sentences = current ? stepSentences(current.say, locale) : null
  const operation = sumText(sum, locale)
  const result = decimalText(sheet.result, locale)
  const base = `m${state.mission}`
  const fromStart = new Set(
    sheet.steps[0].before.map((cell) => cellKey(cell, cell.tone)),
  )

  const signs = sheet.rows.flatMap((row) =>
    row.sign === null
      ? []
      : [
          {
            key: `${base}-sign-${row.id}`,
            ...cellPoint(
              layout,
              { row: row.id, column: sheet.columns },
              'sign',
            ),
            text: row.sign,
            tone: 'sign' as const,
          },
        ],
  )
  const commas = [
    ...sheet.commas,
    ...sheet.steps
      .slice(0, entered)
      .flatMap((step) => (step.comma ? [step.comma] : [])),
  ].map((comma) => ({
    key: `${base}-comma-${comma.row}`,
    x: columnLeft(layout, comma.decimals - 1),
    y: baseline(rowOf(layout, comma.row)),
    text: ',',
    tone: comma.tone,
  }))
  const struck = sheet.steps
    .slice(0, entered + 1)
    .flatMap((step) => step.struck)
  const intro =
    entered === 0 ? `${fillText(text('intro'), { operation })} ` : ''
  const reading =
    sheet.kind === 'multiplication' && sum.a.scale + sum.b.scale > 0
      ? `${text(readingKey(sheet))} ${text('readTimesComma')}`
      : text(readingKey(sheet))

  return {
    viewBox: `0 0 ${layout.width} ${layout.height}`,
    label: operation,
    inked: [
      ...sheet.cells.map((cell) => ({
        key: `${base}-${cellKey(cell, cell.tone)}`,
        ...cellPoint(layout, cell, cell.tone),
        text: cell.text,
        tone: cell.tone,
      })),
      ...signs,
      ...commas,
    ],
    written: writtenSoFar(sheet, entered).map((cell) => ({
      key: `${base}-${cellKey(cell, cell.tone)}-${cell.group ?? ''}`,
      ...cellPoint(layout, cell, cell.tone),
      text: cell.text,
      tone: cell.tone,
      enter: fromStart.has(cellKey(cell, cell.tone)) ? false : DIGIT_ENTER,
    })),
    rules: layout.rows
      .filter((row) => row.hasRule)
      .map((row): SegmentView => ({
        key: `rule-${row.id}`,
        x1: columnLeft(layout, sheet.columns),
        y1: row.top - RULE_GAP / 2,
        x2: columnLeft(layout, -1),
        y2: row.top - RULE_GAP / 2,
      })),
    strikes: struck.map((cell): SegmentView => {
      const box = cellBox(layout, cell, '')
      return {
        key: `${base}-strike-${cell.column}`,
        x1: box.x + 4,
        y1: box.y + box.height - 6,
        x2: box.x + box.width - 4,
        y2: box.y + 6,
      }
    }),
    focus: (current?.focus ?? []).map((cell) =>
      cellBox(layout, cell, `${cell.row}-${cell.column}`),
    ),
    target:
      current && current.row !== null
        ? cellBox(
            layout,
            { row: current.row, column: current.column },
            'target',
          )
        : null,
    keypadLabel: text('keypad'),
    keys: DIGIT_KEYS.map((digit) => ({
      digit,
      label: String(digit),
      state: state.wrong === digit && !isDone ? 'wrong' : 'idle',
      isDisabled: isDone,
      onPick: () => update((now) => answerDigit(spec, now, digit)),
    })),
    told:
      entered === 0
        ? text('toldStart')
        : stepSentences(sheet.steps[entered - 1].say, locale).told,
    mission: {
      text: sentences
        ? state.wrong === null
          ? `${intro}${sentences.ask}`
          : sentences.hint
        : '',
      doneText:
        sheet.kind === 'soustraction'
          ? fillText(text('doneMinus'), {
              operation,
              result,
              a: decimalText(sum.a, locale),
              b: decimalText(sum.b, locale),
            })
          : fillText(text('done'), { operation, result }),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () =>
        update((now) => ({
          mission: now.mission + 1,
          entered: 0,
          wrong: null,
        })),
    },
    stats: [
      { id: 'operation', label: text('statOperation'), value: operation },
      {
        id: 'steps',
        label: text('statSteps'),
        value: `${entered} / ${sheet.steps.length}`,
      },
      {
        id: 'carries',
        label: text(
          sheet.kind === 'soustraction' ? 'statBreaks' : 'statCarries',
        ),
        value: String(stepCount(sheet, entered)),
      },
      {
        id: 'result',
        label: text('statResult'),
        value: isDone ? result : '?',
        tone: isDone ? 'good' : 'default',
      },
    ] satisfies StatItem[],
    reading,
  }
}
