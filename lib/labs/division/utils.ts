import type { StatItem } from '@/lib/controls/types'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import { DIGIT_KEYS } from '@/lib/labs/column-operation/constants'
import type { BoxView, Decimal } from '@/lib/labs/column-operation/types'
import {
  decimalText,
  fillText,
  tidyDecimal,
  toDecimal,
} from '@/lib/labs/column-operation/utils'
import {
  DIVISION_BAR_GAP,
  DIVISION_BASELINE,
  DIVISION_CELL,
  DIVISION_LINE,
  DIVISION_MIN_WIDTH,
  DIVISION_PAD_X,
  DIVISION_PAD_Y,
  DIVISION_SERIES_LENGTH,
  DIVISION_STAGGER,
  DIVISION_TEXT,
  MAX_DIVISOR,
} from '@/lib/labs/division/constants'
import type {
  DivisionEntrance,
  DivisionInk,
  DivisionLayout,
  DivisionPlan,
  DivisionRule,
  DivisionState,
  DivisionStep,
  DivisionTask,
  DivisionView,
  DivisionWritten,
} from '@/lib/labs/division/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { SPRING } from '@/lib/motion/constants'
import { hashString, randomInt, seeded } from '@/lib/random/utils'

const range = (length: number) =>
  Array.from({ length }, (_unused, index) => index)

const digitsOf = (value: number) => [...String(value)].map(Number)

/**
 * Sets a division out, digit by digit, with integers only: the partial
 * dividend never goes past ten times the divisor.
 */
export const planDivision = ({
  dividend,
  divisor,
  places,
}: DivisionTask): DivisionPlan => {
  const real = dividend.digits.length
  const whole = real - dividend.scale
  const total = Math.max(real, whole + places)
  const digitAt = (column: number) =>
    column < real ? dividend.digits[column] : 0

  // Take digits until the divisor fits, but never past the units.
  let end = 0
  let partial = digitAt(0)
  while (partial < divisor && end < whole - 1) {
    end += 1
    partial = partial * 10 + digitAt(end)
  }
  const lead = end > 0 ? Math.floor(partial / 10) : null

  const steps: DivisionStep[] = []
  let start = 0
  let line = 0
  let isOver = false
  while (!isOver) {
    const digit = Math.floor(partial / divisor)
    const product = digit * divisor
    const rest = partial - product
    // Zeros added after the last digit are not worth bringing down once nothing is left.
    isOver = end === total - 1 || (rest === 0 && end + 1 >= real)
    const brought = isOver ? null : digitAt(end + 1)
    steps.push({
      partial,
      digit,
      product,
      rest,
      line,
      start,
      end,
      brought,
      opensDecimals: brought !== null && end + 1 === whole,
    })
    if (brought !== null) {
      partial = rest * 10 + brought
      if (digit > 0) {
        start = end - String(rest).length + 1
        line += 2
      }
      end += 1
    }
  }

  const last = steps[steps.length - 1]
  const scale = Math.max(0, last.end + 1 - whole)
  return {
    task: { dividend, divisor, places },
    columns: Math.max(real, last.end + 1),
    whole,
    lead,
    steps,
    lines: last.line + (last.digit > 0 ? 2 : 0),
    quotient: { digits: steps.map((step) => step.digit), scale },
    remainder: tidyDecimal({ digits: digitsOf(last.rest), scale }),
  }
}

/** Decimals the quotient is carried to: the lesson's, or the dividend's own. */
const placesOf = (spec: LabSpecOf<'division'>, dividend: Decimal) =>
  Math.max(spec.decimals ?? 0, dividend.scale)

const taskOf = (spec: LabSpecOf<'division'>): DivisionTask => {
  const dividend = toDecimal(spec.dividend)
  return {
    dividend,
    divisor: Math.min(spec.divisor, MAX_DIVISOR),
    places: placesOf(spec, dividend),
  }
}

/**
 * The division the lesson asks for, then others of the same size, easiest
 * first. Some quotients have a zero inside. The same settings give the same list.
 */
export const divisionSeries = (spec: LabSpecOf<'division'>): DivisionTask[] => {
  const first = taskOf(spec)
  const random = seeded(
    hashString(`${spec.dividend}:${spec.divisor}:${spec.decimals ?? 0}`),
  )
  const divisorSize = Math.min(3, String(first.divisor).length)
  const quotientSize = Math.min(
    4,
    Math.max(2, first.dividend.digits.length - divisorSize + 1),
  )
  const others = range(DIVISION_SERIES_LENGTH).map((index) => {
    const divisor =
      divisorSize === 1
        ? randomInt(random, 2, 9)
        : randomInt(random, 10 ** (divisorSize - 1) + 1, 10 ** divisorSize - 1)
    const quotient = range(quotientSize).map((position) =>
      position === 0 ? randomInt(random, 1, 9) : randomInt(random, 0, 9),
    )
    // Every other division has a zero inside its quotient.
    if (index % 2 === 1) quotient[1] = 0
    const number =
      Number(quotient.join('')) * divisor + randomInt(random, 0, divisor - 1)
    const scale = first.dividend.scale
    const padded = [
      ...range(Math.max(0, scale + 1 - String(number).length)).map(() => 0),
      ...digitsOf(number),
    ]
    const dividend = tidyDecimal({ digits: padded, scale })
    return {
      dividend,
      divisor,
      places: Math.max(first.places, dividend.scale),
    }
  })
  const sorted = others
    .map((task) => ({ task, size: planDivision(task).steps.length }))
    .sort((left, right) => left.size - right.size)
  return [first, ...sorted.map((item) => item.task)]
}

export const missionTask = (spec: LabSpecOf<'division'>, mission: number) => {
  const series = divisionSeries(spec)
  return series[mission % series.length]
}

export const initialDivision = (): DivisionState => ({
  mission: 0,
  entered: 0,
  wrong: null,
})

/** A right digit moves to the next step; a wrong one is kept to explain it. */
export const answerDivision = (
  spec: LabSpecOf<'division'>,
  state: DivisionState,
  digit: number,
): DivisionState => {
  const { steps } = planDivision(missionTask(spec, state.mission))
  if (state.entered >= steps.length) return state
  return steps[state.entered].digit === digit
    ? { ...state, entered: state.entered + 1, wrong: null }
    : { ...state, wrong: digit }
}

export const divisionLayout = (plan: DivisionPlan): DivisionLayout => {
  const divisorSize = String(plan.task.divisor).length
  const rightCells = Math.max(divisorSize, plan.steps.length)
  const natural =
    DIVISION_PAD_X * 2 +
    DIVISION_CELL * (1 + plan.columns + rightCells) +
    DIVISION_BAR_GAP
  const width = Math.max(DIVISION_MIN_WIDTH, natural)
  const left = DIVISION_PAD_X + DIVISION_CELL + (width - natural) / 2
  const bar = left + plan.columns * DIVISION_CELL + DIVISION_BAR_GAP / 2
  const right = bar + DIVISION_BAR_GAP / 2
  const rows = Math.max(plan.lines + 1, 3)
  return {
    width,
    height: DIVISION_PAD_Y * 2 + rows * DIVISION_LINE,
    left,
    bar,
    right,
    end: right + rightCells * DIVISION_CELL,
  }
}

const rowTop = (row: number) => DIVISION_PAD_Y + row * DIVISION_LINE

const rowBase = (row: number) => rowTop(row) + DIVISION_BASELINE

/** Left edge of a column of the working; column -1 holds the minus signs. */
const columnLeft = (layout: DivisionLayout, column: number) =>
  layout.left + column * DIVISION_CELL

const columnCenter = (layout: DivisionLayout, column: number) =>
  columnLeft(layout, column) + DIVISION_CELL / 2

const quotientCenter = (layout: DivisionLayout, index: number) =>
  layout.right + index * DIVISION_CELL + DIVISION_CELL / 2

const partialBox = (
  layout: DivisionLayout,
  step: DivisionStep,
  key: string,
): BoxView => ({
  key,
  x: columnLeft(layout, step.start) + 2,
  y: rowTop(step.line) + 2,
  width: (step.end - step.start + 1) * DIVISION_CELL - 4,
  height: DIVISION_LINE - 4,
})

const entrance = (delay: number, fromY = 0): DivisionEntrance => ({
  enter: { opacity: 0, y: fromY },
  transition: { ...SPRING, delay: delay * DIVISION_STAGGER },
})

/** Digits right-aligned so that the last one stands in `end`. */
const rightAligned = (value: number, end: number) => {
  const digits = digitsOf(value)
  return digits.map((digit, index) => ({
    digit,
    column: end - digits.length + 1 + index,
  }))
}

/** What the lab writes once the pupil found the digit of one step. */
const stepWrites = (
  layout: DivisionLayout,
  plan: DivisionPlan,
  step: DivisionStep,
  index: number,
  base: string,
): { written: DivisionWritten[]; rules: DivisionRule[] } => {
  const id = `${base}-s${index}`
  const isLast = index === plan.steps.length - 1
  const quotientDigit: DivisionWritten = {
    key: `${id}-q`,
    x: quotientCenter(layout, index),
    y: rowBase(1),
    text: String(step.digit),
    tone: 'answer',
    ...entrance(0, -DIVISION_LINE / 2),
  }
  const quotientComma: DivisionWritten[] = step.opensDecimals
    ? [
        {
          key: `${id}-qc`,
          x: layout.right + (index + 1) * DIVISION_CELL,
          y: rowBase(1),
          text: ',',
          tone: 'answer',
          ...entrance(0.5),
        },
      ]
    : []
  const productRow = step.line + 1
  const restRow = step.line + 2
  const product =
    step.digit > 0
      ? [
          ...rightAligned(step.product, step.end).map(
            ({ digit, column }, position) => ({
              key: `${id}-p${position}`,
              x: columnCenter(layout, column),
              y: rowBase(productRow),
              text: String(digit),
              tone: 'product' as const,
              ...entrance(1, -DIVISION_LINE / 2),
            }),
          ),
          {
            key: `${id}-minus`,
            x: columnCenter(layout, step.end - String(step.product).length),
            y: rowBase(productRow),
            text: '−',
            tone: 'sign' as const,
            ...entrance(1),
          },
        ]
      : []
  const rest =
    step.digit > 0
      ? rightAligned(step.rest, step.end).map(
          ({ digit, column }, position) => ({
            key: `${id}-r${position}`,
            x: columnCenter(layout, column),
            y: rowBase(restRow),
            text: String(digit),
            tone: isLast ? ('final' as const) : ('rest' as const),
            ...entrance(3, -DIVISION_LINE / 2),
          }),
        )
      : []
  // A digit brought down on the dividend itself is already there.
  const brought: DivisionWritten[] =
    step.brought === null || (step.digit === 0 && step.line === 0)
      ? []
      : [
          {
            key: `${id}-b`,
            x: columnCenter(layout, step.end + 1),
            y: rowBase(step.digit > 0 ? restRow : step.line),
            text: String(step.brought),
            tone: 'brought',
            ...entrance(
              4,
              -(step.digit > 0 ? restRow : step.line) * DIVISION_LINE,
            ),
          },
        ]
  const rules: DivisionRule[] =
    step.digit > 0
      ? [
          {
            key: `${id}-rule`,
            x1: columnLeft(layout, step.end - String(step.product).length),
            y1: rowTop(restRow) + 2,
            x2: columnLeft(layout, step.end + 1),
            y2: rowTop(restRow) + 2,
            ...entrance(2),
          },
        ]
      : []
  return {
    written: [quotientDigit, ...quotientComma, ...product, ...rest, ...brought],
    rules,
  }
}

const quotientSoFar = (plan: DivisionPlan, entered: number) =>
  plan.steps
    .slice(0, entered)
    .map((step) => `${step.digit}${step.opensDecimals ? ',' : ''}`)
    .join('')

/** The sentence about what the lab did after the pupil's last right digit. */
export const toldSentence = (
  plan: DivisionPlan,
  step: DivisionStep,
  locale: Locale,
) => {
  const text = (key: keyof typeof DIVISION_TEXT) =>
    tx(DIVISION_TEXT[key], locale)
  const values = {
    divisor: plan.task.divisor,
    digit: step.digit,
    product: step.product,
    partial: step.partial,
    rest: step.rest,
    brought: step.brought ?? '',
  }
  const did = fillText(
    text(step.digit === 0 ? 'toldZero' : 'toldTimes'),
    values,
  )
  const next =
    step.brought !== null
      ? text(step.opensDecimals ? 'toldComma' : 'toldDown')
      : step.rest === 0
        ? text('toldExact')
        : text(plan.quotient.scale > 0 ? 'toldStop' : 'toldEnd')
  return `${did} ${fillText(next, values)}`
}

/** The hint after a wrong digit: too big to subtract, or too small to be the last one. */
export const hintSentence = (
  plan: DivisionPlan,
  step: DivisionStep,
  picked: number,
  locale: Locale,
) => {
  const product = picked * plan.task.divisor
  return fillText(
    tx(DIVISION_TEXT[product > step.partial ? 'tooBig' : 'tooSmall'], locale),
    {
      divisor: plan.task.divisor,
      picked,
      product,
      partial: step.partial,
      rest: step.partial - product,
    },
  )
}

/**
 * Everything the division lab draws for one division, one state and one
 * language, with the keypad bound to `update`.
 */
export const buildDivision = (
  spec: LabSpecOf<'division'>,
  state: DivisionState,
  locale: Locale,
  update: (change: (current: DivisionState) => DivisionState) => void,
): DivisionView => {
  const text = (key: keyof typeof DIVISION_TEXT) =>
    tx(DIVISION_TEXT[key], locale)
  const task = missionTask(spec, state.mission)
  const plan = planDivision(task)
  const layout = divisionLayout(plan)
  const entered = Math.min(state.entered, plan.steps.length)
  const isDone = entered === plan.steps.length
  const current = isDone ? null : plan.steps[entered]
  const base = `m${state.mission}`
  const dividend = decimalText(task.dividend, locale)
  const divisor = decimalText(
    { digits: digitsOf(task.divisor), scale: 0 },
    locale,
  )
  const quotient = decimalText(plan.quotient, locale)
  const remainder = decimalText(plan.remainder, locale)
  const isExact = plan.steps[plan.steps.length - 1].rest === 0

  const dividendInk: DivisionInk[] = range(plan.columns).map((column) => ({
    key: `${base}-d${column}`,
    x: columnCenter(layout, column),
    y: rowBase(0),
    text: String(
      column < task.dividend.digits.length ? task.dividend.digits[column] : 0,
    ),
    tone: column < task.dividend.digits.length ? 'ink' : 'ghost',
  }))
  const divisorInk: DivisionInk[] = digitsOf(task.divisor).map(
    (digit, index) => ({
      key: `${base}-v${index}`,
      x: quotientCenter(layout, index),
      y: rowBase(0),
      text: String(digit),
      tone: 'ink',
    }),
  )
  const comma: DivisionInk[] =
    plan.columns > plan.whole
      ? [
          {
            key: `${base}-dc`,
            x: columnLeft(layout, plan.whole),
            y: rowBase(0),
            text: ',',
            tone: 'sign',
          },
        ]
      : []

  const writes = plan.steps
    .slice(0, entered)
    .map((step, index) => stepWrites(layout, plan, step, index, base))
  const doneValues = {
    quotient,
    divisor,
    dividend,
    rest: remainder,
  }
  const lead =
    entered === 0 && plan.lead !== null
      ? `${fillText(text('lead'), {
          first: plan.lead,
          divisor,
          partial: plan.steps[0].partial,
        })} `
      : ''
  const intro =
    entered === 0 ? `${fillText(text('intro'), { dividend, divisor })} ` : ''
  const isDecimal = plan.quotient.scale > 0 || task.dividend.scale > 0

  return {
    viewBox: `0 0 ${layout.width} ${layout.height}`,
    label: `${dividend} ÷ ${divisor}`,
    inked: [...dividendInk, ...divisorInk, ...comma],
    written: writes.flatMap((write) => write.written),
    frame: [
      {
        key: 'bar',
        x1: layout.bar,
        y1: rowTop(0) - 2,
        x2: layout.bar,
        y2: rowTop(2) - 4,
      },
      {
        key: 'divisor-line',
        x1: layout.bar,
        y1: rowTop(1),
        x2: layout.end,
        y2: rowTop(1),
      },
    ],
    rules: writes.flatMap((write) => write.rules),
    focus: current ? partialBox(layout, current, `${base}-focus`) : null,
    target: current
      ? {
          key: `${base}-target`,
          x: layout.right + entered * DIVISION_CELL + 2,
          y: rowTop(1) + 3,
          width: DIVISION_CELL - 4,
          height: DIVISION_LINE - 4,
        }
      : null,
    keypadLabel: text('keypad'),
    keys: DIGIT_KEYS.map((digit) => ({
      digit,
      label: String(digit),
      state: state.wrong === digit && !isDone ? 'wrong' : 'idle',
      isDisabled: isDone,
      onPick: () => update((now) => answerDivision(spec, now, digit)),
    })),
    told:
      entered === 0
        ? text('toldStart')
        : toldSentence(plan, plan.steps[entered - 1], locale),
    mission: {
      text: current
        ? state.wrong === null
          ? `${intro}${lead}${fillText(text('ask'), {
              partial: current.partial,
              divisor,
            })}`
          : hintSentence(plan, current, state.wrong, locale)
        : '',
      doneText: fillText(text(isExact ? 'doneExact' : 'doneRest'), doneValues),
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
      { id: 'dividend', label: text('dividend'), value: dividend },
      { id: 'divisor', label: text('divisor'), value: divisor },
      {
        id: 'quotient',
        label: text('quotient'),
        value: isDone ? quotient : quotientSoFar(plan, entered) || '?',
        tone: isDone ? 'good' : 'default',
      },
      {
        id: 'rest',
        label: text('rest'),
        value: isDone ? remainder : '?',
        tone: isDone ? 'good' : 'default',
      },
    ] satisfies StatItem[],
    reading: isDecimal
      ? `${text('reading')} ${text('readingDecimal')}`
      : text('reading'),
  }
}
