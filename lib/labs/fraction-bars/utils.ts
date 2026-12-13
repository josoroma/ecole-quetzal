import { firstValue } from '@/lib/controls/utils'
import type { SliderValue, StatItem } from '@/lib/controls/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BAR_GAP,
  BAR_LEFT,
  BAR_ROW,
  BAR_WHOLE_WIDTH,
  BUILD_TARGETS,
  COMPARE_PAIRS,
  EQUIVALENT_TARGETS,
  FRACTION_BARS_TEXT,
  MAX_DENOMINATOR,
  MAX_MULTIPLIER,
  MIN_DENOMINATOR,
  NUMBER_WORDS,
  PART_NAMES,
  SIGNS,
  SUM_TARGETS,
} from '@/lib/labs/fraction-bars/constants'
import type {
  BarCell,
  BarView,
  Fraction,
  FractionBarsState,
  FractionBarsView,
  FractionSign,
} from '@/lib/labs/fraction-bars/types'
import type { LabSpecOf } from '@/lib/labs/types'

export const gcd = (left: number, right: number): number =>
  right === 0 ? Math.abs(left) : gcd(right, left % right)

export const simplify = ({ numerator, denominator }: Fraction): Fraction => {
  const divisor = gcd(numerator, denominator) || 1
  return { numerator: numerator / divisor, denominator: denominator / divisor }
}

export const sameValue = (left: Fraction, right: Fraction) =>
  left.numerator * right.denominator === right.numerator * left.denominator

export const compareFractions = (
  left: Fraction,
  right: Fraction,
): FractionSign => {
  const difference =
    left.numerator * right.denominator - right.numerator * left.denominator
  return difference < 0 ? '<' : difference > 0 ? '>' : '='
}

export const fractionText = ({ numerator, denominator }: Fraction) =>
  `${numerator}/${denominator}`

/** "trois quarts", "un demi", "sept sixièmes". Falls back to digits past twelve parts. */
export const fractionWords = (
  { numerator, denominator }: Fraction,
  locale: Locale,
) => {
  const names = PART_NAMES[locale][denominator]
  const count = NUMBER_WORDS[locale][numerator]
  if (!names || count === undefined) return `${numerator}/${denominator}`
  // Spanish counts zero in the plural ("cero cuartos"); French does not.
  const isPlural = numerator > 1 || (locale === 'es' && numerator === 0)
  return `${count} ${isPlural ? names[1] : names[0]}`
}

/** 7/4 → "1 + 3/4"; 8/4 → "2"; 3/4 → "3/4". */
export const mixedText = ({ numerator, denominator }: Fraction) => {
  const whole = Math.floor(numerator / denominator)
  const rest = numerator % denominator
  if (whole === 0) return `${rest}/${denominator}`
  return rest === 0 ? `${whole}` : `${whole} + ${rest}/${denominator}`
}

/** Tapping a cell colours up to it; tapping the last coloured cell empties it. */
export const toggleCell = (numerator: number, index: number) =>
  index + 1 === numerator ? index : index + 1

/** The cells of a bar that shows `wholes` units cut into `denominator` parts. */
export const barCells = (
  { numerator, denominator }: Fraction,
  wholes: number,
): BarCell[] =>
  Array.from({ length: wholes * denominator }, (_unused, index) => {
    const whole = Math.floor(index / denominator)
    const width = BAR_WHOLE_WIDTH / denominator
    return {
      key: `c${index}`,
      index,
      x:
        BAR_LEFT +
        whole * (BAR_WHOLE_WIDTH + BAR_GAP) +
        (index % denominator) * width,
      width,
      isFilled: index < numerator,
    }
  })

export const barWholes = (wholes: number) =>
  Array.from({ length: wholes }, (_unused, index) => ({
    key: `w${index}`,
    x: BAR_LEFT + index * (BAR_WHOLE_WIDTH + BAR_GAP),
    width: BAR_WHOLE_WIDTH,
  }))

export const barsViewBox = (rows: number) =>
  `0 0 ${BAR_LEFT * 2 + BAR_WHOLE_WIDTH * 2 + BAR_GAP} ${rows * BAR_ROW + 4}`

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

export const initialFractionBars = (): FractionBarsState => ({
  mission: 0,
  numerator: 0,
  denominator: 4,
  multiplier: 1,
  picked: null,
})

const nextMission = (state: FractionBarsState): FractionBarsState => ({
  ...state,
  mission: state.mission + 1,
  numerator: 0,
  multiplier: 1,
  picked: null,
})

const bar = (
  id: string,
  row: number,
  name: string,
  fraction: Fraction,
  tone: string,
  onToggle?: (index: number) => void,
): BarView => ({
  id,
  label: `${name}${fractionText(fraction)}`,
  y: row * BAR_ROW + 26,
  tone,
  isEditable: onToggle !== undefined,
  cells: barCells(fraction, 2).map((cell) => ({
    ...cell,
    onToggle: onToggle ? () => onToggle(cell.index) : undefined,
  })),
  wholes: barWholes(2),
})

const versusOne = (fraction: Fraction, locale: Locale) =>
  tx(
    fraction.numerator < fraction.denominator
      ? FRACTION_BARS_TEXT.less
      : fraction.numerator === fraction.denominator
        ? FRACTION_BARS_TEXT.equal
        : FRACTION_BARS_TEXT.more,
    locale,
  )

const valueStats = (
  fraction: Fraction,
  locale: Locale,
  label: string,
): StatItem[] => [
  { id: 'fraction', label, value: fractionText(fraction), tone: 'accent' },
  {
    id: 'words',
    label: tx(FRACTION_BARS_TEXT.words, locale),
    value: fractionWords(fraction, locale),
  },
  {
    id: 'decimal',
    label: tx(FRACTION_BARS_TEXT.decimal, locale),
    value: `≈ ${formatNumber(fraction.numerator / fraction.denominator, locale, 2)}`,
    hint: versusOne(fraction, locale),
  },
  {
    id: 'mixed',
    label: tx(FRACTION_BARS_TEXT.mixed, locale),
    value: mixedText(fraction),
  },
]

/**
 * Everything the fraction lab draws, for one mode, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildFractionBars = (
  spec: LabSpecOf<'fraction-bars'>,
  state: FractionBarsState,
  locale: Locale,
  update: (change: (current: FractionBarsState) => FractionBarsState) => void,
): FractionBarsView => {
  const text = (key: keyof typeof FRACTION_BARS_TEXT) =>
    tx(FRACTION_BARS_TEXT[key], locale)
  const onNext = () => update(nextMission)
  const paint = (index: number) =>
    update((current) => ({
      ...current,
      numerator: toggleCell(current.numerator, index),
    }))

  if (spec.mode === 'comparer') {
    const [left, right] = COMPARE_PAIRS[state.mission % COMPARE_PAIRS.length]
    const sign = compareFractions(left, right)
    const isDone = state.picked === sign
    const names = { a: fractionText(left), b: fractionText(right), sign }
    return {
      viewBox: barsViewBox(2),
      bars: [
        bar('a', 0, 'A = ', left, 'fill-maths'),
        bar('b', 1, 'B = ', right, 'fill-anglais'),
      ],
      stepper: null,
      slider: null,
      signs: SIGNS.map((option) => ({
        sign: option,
        state:
          state.picked !== option
            ? 'idle'
            : option === sign
              ? 'right'
              : 'wrong',
        onPick: () => update((current) => ({ ...current, picked: option })),
      })),
      mission: {
        text:
          state.picked === null
            ? fill(text('compare'), names)
            : text('compareWrong'),
        doneText: fill(text('compareDone'), names),
        isDone,
        nextLabel: text(isDone ? 'next' : 'skip'),
        onNext,
      },
      stats: [],
      reading: text('readCompare'),
    }
  }

  if (spec.mode === 'equivalentes') {
    const target = EQUIVALENT_TARGETS[state.mission % EQUIVALENT_TARGETS.length]
    const made = {
      numerator: target.base.numerator * state.multiplier,
      denominator: target.base.denominator * state.multiplier,
    }
    const names = {
      fraction: fractionText(target.base),
      denominator: target.denominator,
      made: fractionText(made),
      multiplier: state.multiplier,
    }
    const isDone = made.denominator === target.denominator
    return {
      viewBox: barsViewBox(2),
      bars: [
        bar('a', 0, '', target.base, 'fill-maths'),
        bar('b', 1, '', made, 'fill-anglais'),
      ],
      stepper: null,
      slider: {
        label: text('multiplier'),
        display: `× ${state.multiplier}`,
        value: state.multiplier,
        min: 1,
        max: MAX_MULTIPLIER,
        step: 1,
        onChange: (value: SliderValue) => {
          const multiplier = firstValue(value)
          update((current) => ({ ...current, multiplier }))
        },
      },
      signs: [],
      mission: {
        text: fill(text('equivalent'), names),
        doneText: fill(text('equivalentDone'), names),
        isDone,
        nextLabel: text(isDone ? 'next' : 'skip'),
        onNext,
      },
      stats: valueStats(made, locale, text('fraction')),
      reading: text('readEquivalent'),
    }
  }

  if (spec.mode === 'additionner') {
    const [left, right] = SUM_TARGETS[state.mission % SUM_TARGETS.length]
    const made = { numerator: state.numerator, denominator: left.denominator }
    const names = {
      a: fractionText(left),
      b: fractionText(right),
      made: mixedText({
        numerator: left.numerator + right.numerator,
        denominator: left.denominator,
      }).includes('+')
        ? `${left.numerator + right.numerator}/${left.denominator} = ${mixedText(
            {
              numerator: left.numerator + right.numerator,
              denominator: left.denominator,
            },
          )}`
        : `${left.numerator + right.numerator}/${left.denominator}`,
    }
    const isDone = state.numerator === left.numerator + right.numerator
    return {
      viewBox: barsViewBox(3),
      bars: [
        bar('a', 0, '', left, 'fill-maths'),
        bar('b', 1, '+ ', right, 'fill-anglais'),
        bar('sum', 2, '= ', made, 'fill-good', paint),
      ],
      stepper: null,
      slider: null,
      signs: [],
      mission: {
        text: fill(text('sum'), names),
        doneText: fill(text('sumDone'), names),
        isDone,
        nextLabel: text(isDone ? 'next' : 'skip'),
        onNext,
      },
      stats: valueStats(made, locale, text('result')),
      reading: text('readSum'),
    }
  }

  const target = BUILD_TARGETS[state.mission % BUILD_TARGETS.length]
  const made = { numerator: state.numerator, denominator: state.denominator }
  const names = { fraction: fractionText(target), made: fractionText(made) }
  const isDone = state.numerator > 0 && sameValue(made, target)
  const isTwin = isDone && made.denominator !== target.denominator
  return {
    viewBox: barsViewBox(1),
    bars: [bar('a', 0, '', made, 'fill-maths', paint)],
    stepper: {
      label: text('denominator'),
      display: String(state.denominator),
      canDecrease: state.denominator > MIN_DENOMINATOR,
      canIncrease: state.denominator < MAX_DENOMINATOR,
      onDecrease: () =>
        update((current) => ({
          ...current,
          denominator: Math.max(MIN_DENOMINATOR, current.denominator - 1),
          numerator: 0,
        })),
      onIncrease: () =>
        update((current) => ({
          ...current,
          denominator: Math.min(MAX_DENOMINATOR, current.denominator + 1),
          numerator: 0,
        })),
    },
    slider: null,
    signs: [],
    mission: {
      text: `${text('build')} ${fractionText(target)} (${fractionWords(target, locale)}).`,
      doneText: fill(text(isTwin ? 'buildTwin' : 'buildDone'), names),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext,
    },
    stats: valueStats(made, locale, text('fraction')),
    reading: text('readBuild'),
  }
}
