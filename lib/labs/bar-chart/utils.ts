import type { StatItem } from '@/lib/controls/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale, Txt } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  AXIS_TOP,
  BAR_CHART_TEXT,
  BAR_HEIGHT,
  BOTTOM_PADDING,
  CHART_WIDTH,
  KEY_STEPS,
  LABEL_LINE_HEIGHT,
  LABEL_MAX_CHARS,
  LABEL_MAX_LINES,
  MAX_STEPS,
  MAX_TICKS,
  MIN_STEPS,
  QUESTION_KINDS,
  ROW_HEIGHT,
  STEP_CANDIDATES,
  TICK_FACTORS,
  TRACK_END,
  TRACK_START,
} from '@/lib/labs/bar-chart/constants'
import type {
  BarChartState,
  BarChartView,
  BarKey,
  BarPointer,
  BarQuestion,
  BarQuestionKind,
  BarScale,
  BarSlider,
  BarTone,
  BarView,
} from '@/lib/labs/bar-chart/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { randomInt, seeded, shuffle } from '@/lib/random/utils'

type Update = (change: (current: BarChartState) => BarChartState) => void
type Data = LabSpecOf<'bar-chart'>['data']

/** Two decimals of drift removed: 0.1 + 0.2 reads 0.3. */
const clean = (value: number) => Math.round(value * 1e6) / 1e6

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const isMultiple = (value: number, step: number) =>
  Math.abs(value / step - Math.round(value / step)) < 1e-9

/**
 * The graduation: the biggest step that every value is a multiple of and
 * that still gives a bar enough steps to move in. Whole numbers keep whole
 * steps.
 */
export const barScale = (values: number[]): BarScale => {
  const max = Math.max(...values, 0)
  if (max === 0) return { step: 1, count: 1, tickEvery: 1 }
  const isWhole = values.every((value) => Number.isInteger(value))
  const candidates = STEP_CANDIDATES.filter((step) => !isWhole || step >= 1)
  const fits = (step: number, least: number) =>
    values.every((value) => isMultiple(value, step)) &&
    max / step >= least &&
    max / step <= MAX_STEPS
  const step =
    candidates.find((candidate) => fits(candidate, MIN_STEPS)) ??
    candidates.find((candidate) => fits(candidate, 1)) ??
    candidates[candidates.length - 1]
  const needed = Math.ceil(max / step - 1e-9)
  const tickEvery =
    TICK_FACTORS.find((factor) => needed / factor <= MAX_TICKS) ?? 1000
  return {
    step,
    count: Math.ceil(needed / tickEvery) * tickEvery,
    tickEvery,
  }
}

/** The length of a bar in steps for a value. */
export const stepsOf = (value: number, scale: BarScale) =>
  Math.round(value / scale.step)

/** The value a bar of `steps` steps stands for. */
export const valueOfSteps = (steps: number, scale: BarScale) =>
  clean(steps * scale.step)

/** Where a bar of `steps` steps ends, in the units of the drawing. */
export const stepX = (steps: number, scale: BarScale) =>
  Math.round(
    (TRACK_START + (steps / scale.count) * (TRACK_END - TRACK_START)) * 100,
  ) / 100

/** The number of steps a pointer at `x` means, kept on the axis. */
export const stepsAt = (x: number, scale: BarScale) =>
  Math.min(
    scale.count,
    Math.max(
      0,
      Math.round(((x - TRACK_START) / (TRACK_END - TRACK_START)) * scale.count),
    ),
  )

/** The label cut in at most two lines, the last one ending in an ellipsis when it is too long. */
export const wrapLabel = (text: string) => {
  const lines = text
    .split(/\s+/)
    .filter((word) => word !== '')
    .reduce<string[]>((rows, word) => {
      const last = rows[rows.length - 1]
      if (last !== undefined && `${last} ${word}`.length <= LABEL_MAX_CHARS)
        return [...rows.slice(0, -1), `${last} ${word}`]
      return [...rows, word]
    }, [])
  if (lines.length <= LABEL_MAX_LINES) return lines
  const kept = lines.slice(0, LABEL_MAX_LINES)
  const last = kept[LABEL_MAX_LINES - 1]
  kept[LABEL_MAX_LINES - 1] = `${last.slice(0, LABEL_MAX_CHARS - 1).trimEnd()}…`
  return kept
}

/** Height of the drawing for a number of bars. */
export const chartHeight = (bars: number) =>
  AXIS_TOP + bars * ROW_HEIGHT + BOTTOM_PADDING

/** Four different numbers, the answer included, never negative. */
export const pickOptions = (answer: number, wrong: number[], seed: number) => {
  const distinct = wrong.reduce<number[]>(
    (kept, value) =>
      value >= 0 && value !== answer && !kept.includes(value)
        ? [...kept, value]
        : kept,
    [],
  )
  return shuffle([answer, ...distinct.slice(0, 3)], seed + 1)
}

/**
 * The question for a mission: the kind follows the list, and falls to the
 * next kind when the data cannot carry it (all bars equal, two bars only).
 */
export const barQuestion = (
  values: number[],
  mission: number,
  scale: BarScale,
): BarQuestion => {
  const index = mission - 1
  const round = Math.floor(index / QUESTION_KINDS.length)
  const random = seeded(7919 * (round + 1) + values.length * 31 + mission)
  const max = Math.max(...values)
  const min = Math.min(...values)
  const maxIndexes = values.flatMap((value, at) => (value === max ? [at] : []))
  const minIndexes = values.flatMap((value, at) => (value === min ? [at] : []))
  const canCompare = max !== min
  const kinds = QUESTION_KINDS.filter(
    (kind) =>
      (kind !== 'largest' || (canCompare && maxIndexes.length === 1)) &&
      (kind !== 'smallest' || (canCompare && minIndexes.length === 1)) &&
      (kind !== 'difference' || canCompare),
  )
  const wanted = QUESTION_KINDS[index % QUESTION_KINDS.length]
  const kind: BarQuestionKind = kinds.includes(wanted)
    ? wanted
    : kinds[index % kinds.length]
  const seed = 101 * mission + values.length

  if (kind === 'largest' || kind === 'smallest') {
    const answer = (kind === 'largest' ? maxIndexes : minIndexes)[0]
    const others = shuffle(
      values.map((_value, at) => at).filter((at) => at !== answer),
      seed,
    ).slice(0, 3)
    return {
      kind,
      indexes: [],
      answer,
      options: shuffle([answer, ...others], seed + 1),
    }
  }

  if (kind === 'difference') {
    const pairs = values.flatMap((first, a) =>
      values.flatMap((second, b) => (first > second ? [[a, b]] : [])),
    )
    const [a, b] = pairs[randomInt(random, 0, pairs.length - 1)]
    const answer = valueOfSteps(
      stepsOf(values[a], scale) - stepsOf(values[b], scale),
      scale,
    )
    const unit = scale.step
    const wrong = [
      clean(values[a] + values[b]),
      clean(answer + unit),
      clean(answer - unit),
      clean(answer + 2 * unit),
      clean(answer * 2),
      clean(answer + 3 * unit),
    ]
    return {
      kind,
      indexes: [a, b],
      answer,
      options: pickOptions(answer, wrong, seed),
    }
  }

  const answer = clean(values.reduce((sum, value) => sum + value, 0))
  const unit = scale.step
  const wrong = [
    clean(answer - max),
    clean(answer + unit),
    clean(answer - unit),
    clean(answer + 2 * unit),
    clean(answer + max),
    clean(answer - 2 * unit),
  ]
  return {
    kind,
    indexes: [],
    answer,
    options: pickOptions(answer, wrong, seed),
  }
}

export const initialBarChart = (
  spec: LabSpecOf<'bar-chart'>,
): BarChartState => ({
  mission: 0,
  steps: spec.data.map(() => 0),
  selected: 0,
  dragging: null,
  touched: false,
  picked: null,
})

const targetSteps = (data: Data, scale: BarScale) =>
  data.map((item) => stepsOf(item.value, scale))

const setBar = (
  current: BarChartState,
  index: number,
  steps: number,
): BarChartState =>
  current.steps[index] === steps
    ? current
    : {
        ...current,
        steps: current.steps.map((value, at) => (at === index ? steps : value)),
        selected: index,
        touched: true,
      }

const svgX = (event: BarPointer) => {
  const box = event.currentTarget.ownerSVGElement?.getBoundingClientRect()
  if (!box || box.width === 0) return null
  return ((event.clientX - box.left) / box.width) * CHART_WIDTH
}

const joinSum = (values: number[], locale: Locale) =>
  values.map((value) => formatNumber(value, locale)).join(' + ')

/** Everything the bar chart draws for one state, with the handlers bound to `update`. */
export const buildBarChart = (
  spec: LabSpecOf<'bar-chart'>,
  state: BarChartState,
  locale: Locale,
  update: Update,
): BarChartView => {
  const text = (key: keyof typeof BAR_CHART_TEXT) =>
    tx(BAR_CHART_TEXT[key], locale)
  const { data } = spec
  const values = data.map((item) => item.value)
  const scale = barScale(values)
  const unit = tx(spec.unit, locale)
  const name = (txt: Txt) => tx(txt, locale)
  const num = (value: number) => formatNumber(value, locale)
  const targets = targetSteps(data, scale)
  const isBuilding = state.mission === 0
  const matches = state.steps.map((steps, at) => steps === targets[at])
  const rightCount = matches.filter(Boolean).length
  const isBuilt = rightCount === data.length
  const question = isBuilding ? null : barQuestion(values, state.mission, scale)
  const picked = state.picked
  const isAnswered =
    question !== null && picked !== null && picked === question.answer
  const labels = data.map((item) => name(item.label))
  const shownSteps = isBuilding ? state.steps : targets

  const toneOf = (at: number): BarTone => {
    if (isBuilding) return matches[at] && state.touched ? 'right' : 'build'
    if (question === null || question.indexes.length === 0) return 'build'
    return question.indexes.includes(at) ? 'asked' : 'dim'
  }

  const sliderOf = (at: number): BarSlider => ({
    role: 'slider',
    tabIndex: 0,
    'aria-label': labels[at],
    'aria-valuemin': 0,
    'aria-valuemax': scale.count,
    'aria-valuenow': state.steps[at],
    'aria-valuetext': `${num(valueOfSteps(state.steps[at], scale))} ${unit}`,
  })

  const bars: BarView[] = data.map((_item, at) => {
    const rowY = AXIS_TOP + at * ROW_HEIGHT
    const lines = wrapLabel(labels[at])
    const end = stepX(shownSteps[at], scale)
    const handlers = isBuilding
      ? {
          slider: sliderOf(at),
          onDown: (event: BarPointer) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            const x = svgX(event)
            update((current) => {
              const moved =
                x === null ? current : setBar(current, at, stepsAt(x, scale))
              return { ...moved, selected: at, dragging: at }
            })
          },
          onMove: (event: BarPointer) => {
            const x = svgX(event)
            if (x === null) return
            update((current) =>
              current.dragging === at
                ? setBar(current, at, stepsAt(x, scale))
                : current,
            )
          },
          onUp: () =>
            update((current) =>
              current.dragging === null
                ? current
                : { ...current, dragging: null },
            ),
          onKey: (event: BarKey) => {
            const move = KEY_STEPS[event.key]
            if (!move) return
            event.preventDefault()
            update((current) =>
              setBar(
                current,
                at,
                Math.min(scale.count, Math.max(0, current.steps[at] + move)),
              ),
            )
          },
        }
      : {}
    return {
      key: `b${at}`,
      lines,
      labelY:
        rowY +
        ROW_HEIGHT / 2 -
        ((lines.length - 1) * LABEL_LINE_HEIGHT) / 2 +
        4,
      rowY,
      barY: rowY + (ROW_HEIGHT - BAR_HEIGHT) / 2,
      width: Math.max(0, end - TRACK_START),
      handleX: end,
      valueText: num(valueOfSteps(shownSteps[at], scale)),
      tone: toneOf(at),
      isSelected: isBuilding && state.selected === at,
      ...handlers,
    }
  })

  const ticks = Array.from(
    { length: scale.count / scale.tickEvery + 1 },
    (_unused, at) => {
      const steps = at * scale.tickEvery
      return {
        key: `t${steps}`,
        x: stepX(steps, scale),
        text: num(valueOfSteps(steps, scale)),
      }
    },
  )

  const firstWrong = matches.findIndex((isMatch) => !isMatch)
  const buildHint =
    state.touched && firstWrong >= 0
      ? fill(text('buildHint'), {
          label: labels[firstWrong],
          value: num(values[firstWrong]),
          unit,
        })
      : ''

  const questionText = (() => {
    if (question === null) return ''
    const [a, b] = question.indexes
    return fill(text(question.kind), {
      a: a === undefined ? '' : labels[a],
      b: b === undefined ? '' : labels[b],
      unit,
    })
  })()

  const hintText = (() => {
    if (question === null || picked === null || isAnswered) return ''
    const [a, b] = question.indexes
    if (question.kind === 'largest') return text('hintLargest')
    if (question.kind === 'smallest') return text('hintSmallest')
    if (question.kind === 'total') return text('hintTotal')
    return fill(text('hintDifference'), {
      a: num(values[a]),
      b: num(values[b]),
    })
  })()

  const doneAsk = (() => {
    if (question === null) return ''
    const [a, b] = question.indexes
    if (question.kind === 'largest' || question.kind === 'smallest')
      return fill(
        text(question.kind === 'largest' ? 'doneLargest' : 'doneSmallest'),
        {
          label: labels[question.answer],
          value: num(values[question.answer]),
          unit,
        },
      )
    if (question.kind === 'difference')
      return fill(text('doneDifference'), {
        a: num(values[a]),
        b: num(values[b]),
        answer: num(question.answer),
        unit,
      })
    return fill(text('doneTotal'), {
      sum: joinSum(values, locale),
      answer: num(question.answer),
      unit,
    })
  })()

  const selected = Math.min(state.selected, data.length - 1)
  const moveSelected = (change: number) => () =>
    update((current) =>
      setBar(
        current,
        selected,
        Math.min(scale.count, Math.max(0, current.steps[selected] + change)),
      ),
    )

  const stats: StatItem[] = [
    isBuilding
      ? {
          id: 'right',
          label: text('statRight'),
          value: `${rightCount}/${data.length}`,
          tone: isBuilt ? 'good' : 'accent',
        }
      : {
          id: 'question',
          label: text('statQuestion'),
          value: String(state.mission),
        },
    {
      id: 'step',
      label: text('statStep'),
      value: `${num(scale.step * scale.tickEvery)} ${unit}`,
    },
    { id: 'bars', label: text('statTotal'), value: String(data.length) },
  ]

  return {
    plot: {
      viewBox: `0 0 ${CHART_WIDTH} ${chartHeight(data.length)}`,
      axis: {
        unit,
        ticks,
        top: AXIS_TOP - 8,
        bottom: chartHeight(data.length) - BOTTOM_PADDING + 2,
      },
      bars,
    },
    table: {
      caption: name(spec.title),
      labelHead: text('tableLabel'),
      valueHead: `${text('tableValue')} (${unit})`,
      mineHead: isBuilding ? text('tableMine') : null,
      rows: data.map((item, at) => ({
        key: `r${at}`,
        label: labels[at],
        value: num(item.value),
        mine: isBuilding ? num(valueOfSteps(state.steps[at], scale)) : null,
        isMatch: matches[at],
      })),
    },
    mission: {
      text: isBuilding
        ? [text('build'), buildHint].filter((part) => part !== '').join(' ')
        : [questionText, hintText].filter((part) => part !== '').join(' '),
      doneText: isBuilding ? text('buildDone') : doneAsk,
      isDone: isBuilding ? isBuilt : isAnswered,
      nextLabel: isBuilding
        ? text(isBuilt ? 'toQuestions' : 'fill')
        : text(isAnswered ? 'next' : 'skip'),
      onNext: () =>
        update((current) =>
          isBuilding && !isBuilt
            ? { ...current, steps: targets, touched: true }
            : {
                ...current,
                mission: current.mission + 1,
                steps: targets,
                dragging: null,
                picked: null,
              },
        ),
    },
    stepper: isBuilding
      ? {
          label: tx(
            fill(BAR_CHART_TEXT.selectedBar[locale], {
              label: labels[selected],
            }),
            locale,
          ),
          display: num(valueOfSteps(state.steps[selected], scale)),
          canDecrease: state.steps[selected] > 0,
          canIncrease: state.steps[selected] < scale.count,
          onDecrease: moveSelected(-1),
          onIncrease: moveSelected(1),
        }
      : null,
    choices:
      question === null
        ? []
        : question.options.map((option) => ({
            key: `o${option}`,
            label:
              question.kind === 'largest' || question.kind === 'smallest'
                ? labels[option]
                : num(option),
            state:
              picked !== option
                ? 'idle'
                : option === question.answer
                  ? 'right'
                  : 'wrong',
            onPick: () => update((current) => ({ ...current, picked: option })),
          })),
    stats,
    reading: fill(text('reading'), {
      step: num(scale.step * scale.tickEvery),
      unit,
    }),
  }
}
