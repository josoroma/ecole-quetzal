import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  CHART_HEIGHT,
  CHART_LEFT,
  COLUMN_WIDTH,
  COUNTER_OFFSET,
  COUNTER_STEP,
  DECIMAL_MISSIONS,
  DECIMAL_RANKS,
  FRENCH_TENS,
  FRENCH_UNITS,
  GROUP_GAP,
  MAX_THOUSANDTHS,
  PLACE_COLUMNS,
  PLACE_DIGIT_STYLES,
  PLACE_FRAME_STYLES,
  PLACE_GROUP_ORDER,
  PLACE_GROUPS,
  PLACE_LINE_STYLES,
  PLACE_VALUE_TEXT,
  SPANISH_HUNDREDS,
  SPANISH_TENS,
  SPANISH_UNITS,
  TRADE_DELAY,
  TRAY_HEIGHT,
  TRAY_Y,
  WHOLE_MISSIONS,
  WHOLE_NAMES,
} from '@/lib/labs/place-value/constants'
import type {
  PickState,
  PlaceChartView,
  PlaceChoice,
  PlaceColumn,
  PlaceCounter,
  PlaceGhost,
  PlaceLine,
  PlaceMission,
  PlaceValueState,
  PlaceValueView,
  SpanishForm,
} from '@/lib/labs/place-value/types'
import type { LabSpecOf } from '@/lib/labs/types'

type Update = (change: (current: PlaceValueState) => PlaceValueState) => void
type TextKey = keyof typeof PLACE_VALUE_TEXT

const NBSP = String.fromCharCode(160)
const MILLION = 1_000_000

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** Keeps "2 715" on one line: a no-break space before a group of three digits. */
export const glueNumbers = (text: string) =>
  text.replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)

/** How many thousandths one counter of a column is worth. */
export const unitOf = (power: number) => 10 ** (power + 3)

export const toThousandths = (value: number) => Math.round(value * 1000)

/** "Le chiffre des": the digit written in one column. */
export const digitAt = (thousandths: number, power: number) =>
  Math.floor(thousandths / unitOf(power)) % 10

/** "Le nombre de": how many of that unit the whole number holds. */
export const countOf = (thousandths: number, power: number) =>
  Math.floor(thousandths / unitOf(power))

export const placeColumns = (decimals: boolean | undefined) =>
  decimals ? PLACE_COLUMNS : PLACE_COLUMNS.filter((column) => column.power >= 0)

/**
 * One more counter in a column. `traded` lists the columns that reached ten
 * and passed one counter to their left neighbour.
 */
export const addCounter = (thousandths: number, power: number) => {
  const next = thousandths + unitOf(power)
  const traded: number[] = []
  if (next > MAX_THOUSANDTHS) return { thousandths, traded }
  for (let at = power; digitAt(thousandths, at) === 9; at += 1) traded.push(at)
  return { thousandths: next, traded }
}

export const removeCounter = (thousandths: number, power: number) =>
  digitAt(thousandths, power) > 0 ? thousandths - unitOf(power) : thousandths

const frenchBelowHundred = (value: number): string => {
  if (value < 17) return FRENCH_UNITS[value]
  if (value < 20) return `dix-${FRENCH_UNITS[value - 10]}`
  const tens = Math.floor(value / 10)
  const unit = value % 10
  if (tens === 7 || tens === 9) {
    const joint = tens === 7 && unit === 1 ? ' et ' : '-'
    return `${FRENCH_TENS[tens]}${joint}${frenchBelowHundred(10 + unit)}`
  }
  if (unit === 0) return tens === 8 ? 'quatre-vingts' : FRENCH_TENS[tens]
  if (unit === 1 && tens !== 8) return `${FRENCH_TENS[tens]} et un`
  return `${FRENCH_TENS[tens]}-${FRENCH_UNITS[unit]}`
}

const frenchBelowThousand = (value: number): string => {
  const hundreds = Math.floor(value / 100)
  const rest = value % 100
  if (hundreds === 0) return frenchBelowHundred(rest)
  const head = hundreds === 1 ? 'cent' : `${FRENCH_UNITS[hundreds]} cent`
  if (rest === 0) return hundreds === 1 ? head : `${head}s`
  return `${head} ${frenchBelowHundred(rest)}`
}

/** "Cents" and "quatre-vingts" lose their s before "mille". */
const beforeMille = (words: string) => words.replace(/(cent|vingt)s$/, '$1')

const joinParts = (parts: string[]) =>
  parts.filter((part) => part !== '').join(' ')

/** A whole number up to 9 999 999 in French words, in the traditional spelling. */
export const frenchWords = (value: number): string => {
  if (value === 0) return FRENCH_UNITS[0]
  const millions = Math.floor(value / MILLION)
  const thousands = Math.floor(value / 1000) % 1000
  const rest = value % 1000
  return joinParts([
    millions > 0
      ? `${frenchBelowThousand(millions)} ${millions > 1 ? 'millions' : 'million'}`
      : '',
    thousands > 1
      ? `${beforeMille(frenchBelowThousand(thousands))} mille`
      : thousands === 1
        ? 'mille'
        : '',
    rest > 0 ? frenchBelowThousand(rest) : '',
  ])
}

const spanishBelowHundred = (value: number): string => {
  if (value < 30) return SPANISH_UNITS[value]
  const tens = SPANISH_TENS[Math.floor(value / 10)]
  return value % 10 === 0 ? tens : `${tens} y ${SPANISH_UNITS[value % 10]}`
}

const spanishBelowThousand = (value: number): string => {
  const hundreds = Math.floor(value / 100)
  const rest = value % 100
  if (hundreds === 0) return spanishBelowHundred(rest)
  if (rest === 0) return hundreds === 1 ? 'cien' : SPANISH_HUNDREDS[hundreds]
  return `${SPANISH_HUNDREDS[hundreds]} ${spanishBelowHundred(rest)}`
}

/** "Veintiuno" and "uno" shorten before "mil", "millones" or a masculine noun. */
const shortOne = (words: string) =>
  words.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un')

/** Before a feminine noun: "una", "veintiuna", "doscientas". */
const feminineOne = (words: string) =>
  words.replace(/uno$/, 'una').replace(/ientos/g, 'ientas')

/** A whole number up to 9 999 999 in Spanish words. */
export const spanishWords = (
  value: number,
  form: SpanishForm = 'full',
): string => {
  if (value === 0) return SPANISH_UNITS[0]
  const millions = Math.floor(value / MILLION)
  const thousands = Math.floor(value / 1000) % 1000
  const rest = value % 1000
  const tail = rest > 0 ? spanishBelowThousand(rest) : ''
  return joinParts([
    millions > 1
      ? `${shortOne(spanishBelowThousand(millions))} millones`
      : millions === 1
        ? 'un millón'
        : '',
    thousands > 1
      ? `${shortOne(spanishBelowThousand(thousands))} mil`
      : thousands === 1
        ? 'mil'
        : '',
    form === 'short'
      ? shortOne(tail)
      : form === 'feminine'
        ? feminineOne(tail)
        : tail,
  ])
}

/**
 * A number given in thousandths, in words: "trois unités et sept centièmes",
 * "tres enteros y siete centésimas". The decimal part is read at its last
 * non-zero rank.
 */
export const numberWords = (thousandths: number, locale: Locale): string => {
  const whole = Math.floor(thousandths / 1000)
  const part = thousandths % 1000
  if (part === 0)
    return locale === 'fr' ? frenchWords(whole) : spanishWords(whole)
  const rank = part % 100 === 0 ? 0 : part % 10 === 0 ? 1 : 2
  const amount = part / 10 ** (2 - rank)
  const rankName = DECIMAL_RANKS[locale][rank][amount > 1 ? 1 : 0]
  const wholeName = WHOLE_NAMES[locale][whole > 1 ? 1 : 0]
  if (locale === 'fr') {
    const tail = `${frenchWords(amount)} ${rankName}`
    if (whole === 0) return tail
    const head = frenchWords(whole).replace(/(^|[ -])un$/, '$1une')
    return `${head} ${whole % MILLION === 0 ? 'd’' : ''}${wholeName} et ${tail}`
  }
  const tail = `${spanishWords(amount, 'feminine')} ${rankName}`
  if (whole === 0) return tail
  const head = spanishWords(whole, 'short')
  return `${head} ${whole % MILLION === 0 ? 'de ' : ''}${wholeName} y ${tail}`
}

/** 3 456 → "3 000 + 400 + 50 + 6": what each digit is worth. */
export const expandedForm = (thousandths: number, locale: Locale) => {
  const terms = PLACE_COLUMNS.filter(
    (column) => digitAt(thousandths, column.power) > 0,
  ).map((column) =>
    formatNumber(
      (digitAt(thousandths, column.power) * unitOf(column.power)) / 1000,
      locale,
    ),
  )
  return terms.length > 0 ? terms.join(' + ') : '0'
}

const nonZeroDigits = (thousandths: number) =>
  String(thousandths).replace(/0/g, '')

/** The right digits in the wrong columns: 470 or 4 700 for 4 070. */
export const hasMisplacedDigits = (thousandths: number, target: number) =>
  thousandths !== target &&
  thousandths > 0 &&
  nonZeroDigits(thousandths) === nonZeroDigits(target)

/** Left edge of a column; the classes are set apart by a small gap. */
export const columnX = (index: number) =>
  CHART_LEFT +
  index * COLUMN_WIDTH +
  PLACE_GROUP_ORDER.indexOf(PLACE_COLUMNS[index].group) * GROUP_GAP

export const chartWidth = (columns: number) =>
  columnX(columns - 1) + COLUMN_WIDTH + CHART_LEFT

/** Centre of a counter: two per row, filled from the bottom like a ten-frame. */
export const counterSpot = (index: number, slot: number) => ({
  cx:
    columnX(index) +
    COLUMN_WIDTH / 2 +
    (slot % 2 === 0 ? -COUNTER_OFFSET : COUNTER_OFFSET),
  cy: TRAY_Y + TRAY_HEIGHT - 13 - Math.floor(slot / 2) * COUNTER_STEP,
})

/** The number a lesson asks to show first, cut to what the chart can hold. */
export const startThousandths = (spec: LabSpecOf<'place-value'>) => {
  const raw = Math.min(MAX_THOUSANDTHS, toThousandths(spec.start ?? 0))
  return spec.decimals ? raw : Math.floor(raw / 1000) * 1000
}

/**
 * The challenges of one lab. A `start` number comes first, with a question on
 * one of its digits and, when it has enough digits, on "le nombre de".
 */
export const placeMissions = (
  spec: LabSpecOf<'place-value'>,
): PlaceMission[] => {
  const list = spec.decimals ? DECIMAL_MISSIONS : WHOLE_MISSIONS
  const start = startThousandths(spec)
  const columns = placeColumns(spec.decimals)
  const top = columns.find((column) => digitAt(start, column.power) > 0)
  if (!top) return list
  const number = start / 1000
  const lowest = columns[columns.length - 1].power
  if (top.power === lowest)
    return [{ kind: 'digit', number, power: top.power }, ...list]
  return [
    { kind: 'digit', number, power: top.power - 1 },
    { kind: 'count', number, power: top.power - 1 },
    ...list,
  ]
}

/**
 * The answers offered for "le nombre de": the right one, the digit of the
 * column, and the numbers a pupil gets by reading one column too few or too many.
 */
export const countOptions = (thousandths: number, power: number) => {
  const right = countOf(thousandths, power)
  const rest = (thousandths % unitOf(power)) / 1000
  const wrong = [
    digitAt(thousandths, power),
    countOf(thousandths, power + 1),
    Number.isInteger(rest) && rest > 0 ? rest : right,
    right * 10,
  ].filter(
    (option, index, options) =>
      option !== right && options.indexOf(option) === index,
  )
  return [right, ...wrong.slice(0, 3)].sort((left, other) => left - other)
}

export const initialPlaceValue = (): PlaceValueState => ({
  mission: 0,
  thousandths: 0,
  picked: null,
  trade: null,
})

const nextMission = (state: PlaceValueState): PlaceValueState => ({
  mission: state.mission + 1,
  thousandths: 0,
  picked: null,
  trade: null,
})

const pickState = (
  picked: number | null,
  option: number,
  right: number,
): PickState =>
  picked !== option ? 'idle' : option === right ? 'right' : 'wrong'

const counters = (
  columns: PlaceColumn[],
  value: number,
  trade: PlaceValueState['trade'],
): PlaceCounter[] => {
  const landing = trade ? Math.max(...trade.powers) + 1 : null
  return columns.flatMap((column, index) => {
    const digit = digitAt(value, column.power)
    return Array.from({ length: digit }, (_unused, slot) => ({
      key: `${column.power}:${slot}`,
      ...counterSpot(index, slot),
      tone: PLACE_GROUPS[column.group].counter,
      delay: column.power === landing && slot === digit - 1 ? TRADE_DELAY : 0,
    }))
  })
}

const ghosts = (
  columns: PlaceColumn[],
  trade: PlaceValueState['trade'],
): PlaceGhost[] =>
  (trade?.powers ?? []).flatMap((power) => {
    const index = columns.findIndex((column) => column.power === power)
    if (index < 1 || !trade) return []
    return Array.from({ length: 10 }, (_unused, slot) => ({
      key: `${trade.tick}:${power}:${slot}`,
      ...counterSpot(index, slot),
      dx: columnX(index - 1) - columnX(index),
      tone: PLACE_GROUPS[columns[index].group].counter,
    }))
  })

const groups = (columns: PlaceColumn[], locale: Locale) =>
  PLACE_GROUP_ORDER.flatMap((id) => {
    const first = columns.findIndex((column) => column.group === id)
    if (first < 0) return []
    const size = columns.filter((column) => column.group === id).length
    return [
      {
        key: id,
        x: columnX(first),
        width: size * COLUMN_WIDTH,
        name: tx(PLACE_GROUPS[id].name, locale),
        band: PLACE_GROUPS[id].band,
      },
    ]
  })

/** Zeros before the first digit and after the last decimal are not written: they are drawn faint. */
const digitTone = (columns: PlaceColumn[], value: number, index: number) => {
  const written = columns.map((column) => digitAt(value, column.power) > 0)
  const first = written.indexOf(true)
  const last = written.lastIndexOf(true)
  const power = columns[index].power
  const isUnwritten =
    (power > 0 && (first < 0 || index < first)) || (power < 0 && index > last)
  return isUnwritten ? PLACE_DIGIT_STYLES.faint : PLACE_DIGIT_STYLES.solid
}

const lines = (
  value: number,
  locale: Locale,
  hasWords: boolean,
  text: (key: TextKey) => string,
): PlaceLine[] => {
  const french: PlaceLine = {
    id: 'french',
    label: text('words'),
    value: numberWords(value, 'fr'),
    style: PLACE_LINE_STYLES.words,
    lang: 'fr',
  }
  const spanish: PlaceLine = {
    id: 'spanish',
    label: text('spanish'),
    value: numberWords(value, 'es'),
    style: PLACE_LINE_STYLES.words,
    lang: 'es',
  }
  return [
    {
      id: 'digits',
      label: text('digits'),
      value: formatNumber(value / 1000, locale),
      style: PLACE_LINE_STYLES.digits,
    },
    ...(hasWords ? [french] : []),
    ...(hasWords && locale === 'es' ? [spanish] : []),
    {
      id: 'sum',
      label: text('sum'),
      value: expandedForm(value, locale),
      style: PLACE_LINE_STYLES.sum,
    },
  ]
}

/**
 * Everything the place-value chart draws, for one challenge, one state and
 * one language, with the handlers bound to `update`.
 */
export const buildPlaceValue = (
  spec: LabSpecOf<'place-value'>,
  state: PlaceValueState,
  locale: Locale,
  update: Update,
): PlaceValueView => {
  const text = (key: TextKey) => glueNumbers(tx(PLACE_VALUE_TEXT[key], locale))
  const columns = placeColumns(spec.decimals)
  const missions = placeMissions(spec)
  const mission = missions[state.mission % missions.length]
  const isWriting = mission.kind === 'write'
  const value = isWriting ? state.thousandths : toThousandths(mission.number)
  const target = isWriting
    ? -1
    : columns.findIndex((column) => column.power === mission.power)
  const asked = columns[Math.max(0, target)]
  const digit = digitAt(value, asked.power)
  const right = countOf(value, asked.power)
  const names = {
    number: formatNumber(value / 1000, locale),
    of: tx(asked.of, locale),
    count: tx(asked.count, locale),
    where: tx(asked.where, locale),
    digit,
    right: formatNumber(right, locale),
    picked:
      mission.kind === 'digit' && state.picked !== null
        ? tx(columns[state.picked].of, locale)
        : '',
  }
  const written = columns.findIndex(
    (column) => digitAt(value, column.power) > 0,
  )
  const decimalAt = columns.findIndex((column) => column.power === -1)

  const chart: PlaceChartView = {
    viewBox: `0 0 ${chartWidth(columns.length)} ${CHART_HEIGHT}`,
    label: fill(text('chart'), names),
    scrollDir: spec.decimals ? 'rtl' : 'ltr',
    frameClass: spec.decimals
      ? PLACE_FRAME_STYLES.decimal
      : PLACE_FRAME_STYLES.whole,
    groups: groups(columns, locale),
    columns: columns.map((column, index) => {
      const name = tx(column.name, locale)
      const canAdd =
        isWriting && value + unitOf(column.power) <= MAX_THOUSANDTHS
      const canRemove = isWriting && digitAt(value, column.power) > 0
      return {
        key: `p${column.power}`,
        x: columnX(index),
        centre: columnX(index) + COLUMN_WIDTH / 2,
        letter: column.letter,
        digit: String(digitAt(value, column.power)),
        digitTone: digitTone(columns, value, index),
        state:
          mission.kind === 'digit'
            ? pickState(state.picked, index, target)
            : 'idle',
        addLabel: fill(text('add'), { name }),
        removeLabel: fill(text('remove'), { name }),
        pickLabel: fill(text('pick'), {
          name,
          digit: digitAt(value, column.power),
        }),
        onAdd: canAdd
          ? () =>
              update((current) => {
                const result = addCounter(current.thousandths, column.power)
                return {
                  ...current,
                  thousandths: result.thousandths,
                  trade:
                    result.traded.length > 0
                      ? {
                          tick: (current.trade?.tick ?? 0) + 1,
                          powers: result.traded,
                        }
                      : null,
                }
              })
          : undefined,
        onRemove: canRemove
          ? () =>
              update((current) => ({
                ...current,
                thousandths: removeCounter(current.thousandths, column.power),
                trade: null,
              }))
          : undefined,
        onPick:
          mission.kind === 'digit'
            ? () => update((current) => ({ ...current, picked: index }))
            : undefined,
      }
    }),
    counters: counters(columns, value, isWriting ? state.trade : null),
    ghosts: ghosts(columns, isWriting ? state.trade : null),
    comma:
      decimalAt < 0
        ? null
        : {
            x: columnX(decimalAt) - GROUP_GAP / 2,
            tone:
              value % 1000 === 0
                ? PLACE_DIGIT_STYLES.faint
                : PLACE_DIGIT_STYLES.solid,
          },
    bracket:
      mission.kind === 'count' &&
      state.picked !== null &&
      written >= 0 &&
      written <= target
        ? {
            x: columnX(written) + 2,
            width: columnX(target) + COLUMN_WIDTH - columnX(written) - 4,
          }
        : null,
  }

  const choices: PlaceChoice[] =
    mission.kind === 'count'
      ? countOptions(value, asked.power).map((option) => ({
          key: String(option),
          label: formatNumber(option, locale),
          state: pickState(state.picked, option, right),
          onPick: () => update((current) => ({ ...current, picked: option })),
        }))
      : []

  const goal = isWriting ? toThousandths(mission.target) : 0
  const goalNames = {
    number: formatNumber(goal / 1000, locale),
    words: numberWords(goal, 'fr'),
    spanish: numberWords(goal, 'es'),
  }
  const isDone =
    mission.kind === 'write'
      ? value === goal
      : mission.kind === 'digit'
        ? state.picked === target
        : state.picked === right
  const ask =
    mission.kind === 'write'
      ? `${fill(text(mission.asWords ? 'writeWords' : 'write'), goalNames)}${
          hasMisplacedDigits(value, goal) ? ` ${text('writeZeros')}` : ''
        }`
      : mission.kind === 'digit'
        ? fill(text(state.picked === null ? 'digit' : 'digitWrong'), names)
        : fill(
            text(
              state.picked === null
                ? 'count'
                : state.picked === digit
                  ? 'countWrongDigit'
                  : 'countWrong',
            ),
            names,
          )
  const traded = columns.find(
    (column) => column.power === state.trade?.powers[0],
  )

  return {
    chart,
    choices,
    mission: {
      text: ask,
      doneText:
        mission.kind === 'write'
          ? fill(text('writeDone'), goalNames)
          : fill(
              text(mission.kind === 'digit' ? 'digitDone' : 'countDone'),
              names,
            ),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    lines: lines(
      value,
      locale,
      !(mission.kind === 'write' && mission.asWords && !isDone),
      text,
    ),
    reading:
      mission.kind === 'count'
        ? text('readCount')
        : mission.kind === 'digit'
          ? text(spec.decimals ? 'readDigitDecimal' : 'readDigit')
          : traded?.trade
            ? fill(text('readTrade'), { trade: tx(traded.trade, locale) })
            : text('readWrite'),
  }
}
