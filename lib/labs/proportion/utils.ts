import type { StatItem } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import { fillText } from '@/lib/labs/column-operation/utils'
import {
  ARC_BOTTOM_PEAK,
  ARC_BOTTOM_Y,
  ARC_TOP_PEAK,
  ARC_TOP_Y,
  CHOICE_COUNT,
  COLUMN_WIDTH,
  HEAD_Y,
  LINE_A_Y,
  LINE_B_Y,
  LINE_LEFT,
  LINE_RIGHT,
  MISSION_KINDS,
  PROPORTION_TEXT,
  ROW_A_TOP,
  ROW_B_TOP,
  ROW_HEIGHT,
  SCENARIOS,
  TABLE_LEFT,
  TICK_GAP,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from '@/lib/labs/proportion/constants'
import type {
  ArrowView,
  CellView,
  ChoiceView,
  ProportionControl,
  ProportionMission,
  ProportionState,
  ProportionView,
  Scenario,
  ScenarioData,
  TickTone,
  TickView,
  UnitName,
} from '@/lib/labs/proportion/types'
import type { LabSpecOf } from '@/lib/labs/types'

const gcd = (left: number, right: number): number =>
  right === 0 ? left : gcd(right, left % right)

/** The second row's value, in hundredths, for a value of the first row. */
export const secondOf = (data: ScenarioData, a: number) => a * data.unit

/** Hundredths written like a pupil would: 450 → "4,5", 1500 → "15". */
export const hundredthsText = (value: number, locale: Locale) => {
  const whole = Math.floor(value / 100)
  const fraction = String(value % 100)
    .padStart(2, '0')
    .replace(/0+$/, '')
  return fraction === ''
    ? formatNumber(whole, locale)
    : `${formatNumber(whole, locale)},${fraction}`
}

/** The number by which the first row is multiplied: a decimal, or a fraction when it is not exact. */
export const factorText = (a: number, base: number, locale: Locale) => {
  const divisor = gcd(a, base)
  const top = a / divisor
  const bottom = base / divisor
  return bottom === 1 || 100 % bottom === 0
    ? hundredthsText((top * 100) / bottom, locale)
    : `${top}/${bottom}`
}

const unitText = (unit: UnitName, count: number, locale: Locale) =>
  tx(count === 1 ? unit.one : unit.many, locale)

const firstText = (data: ScenarioData, a: number, locale: Locale) =>
  `${formatNumber(a, locale)} ${unitText(data.unitA, a, locale)}`

const secondText = (data: ScenarioData, hundredths: number, locale: Locale) =>
  `${hundredthsText(hundredths, locale)} ${unitText(
    data.unitB,
    hundredths === 100 ? 1 : 2,
    locale,
  )}`

/** The challenge number `index`: the slider one first, then three kinds of question. */
export const missionOf = (
  spec: LabSpecOf<'proportion'>,
  index: number,
): ProportionMission => {
  const { ask } = SCENARIOS[spec.scenario]
  const slot = index % MISSION_KINDS.length
  return { kind: MISSION_KINDS[slot], a: ask[slot] }
}

/** The table at the start of a challenge. */
export const startState = (
  spec: LabSpecOf<'proportion'>,
  mission: number,
): ProportionState => {
  const data = SCENARIOS[spec.scenario]
  const { kind, a } = missionOf(spec, mission)
  return {
    mission,
    a: kind === 'find-b' ? a : data.base.a,
    wrong: null,
    isSolved: false,
  }
}

export const initialProportion = (
  spec: LabSpecOf<'proportion'>,
): ProportionState => startState(spec, 0)

const clampA = (data: ScenarioData, a: number) =>
  Math.min(data.max, Math.max(data.min, a))

export const setFirst = (
  spec: LabSpecOf<'proportion'>,
  state: ProportionState,
  a: number,
): ProportionState => ({
  ...state,
  a: clampA(SCENARIOS[spec.scenario], a),
})

/** A slider challenge is done when the table shows the asked value. */
export const isMissionDone = (
  spec: LabSpecOf<'proportion'>,
  state: ProportionState,
) => {
  const mission = missionOf(spec, state.mission)
  return mission.kind === 'slide' ? state.a === mission.a : state.isSolved
}

/** The answers offered for a question: the right one, the sum mistake, and near misses. */
export const choicesFor = (
  spec: LabSpecOf<'proportion'>,
  mission: ProportionMission,
): number[] => {
  const data = SCENARIOS[spec.scenario]
  const right =
    mission.kind === 'find-b' ? secondOf(data, mission.a) : mission.a
  const added =
    mission.kind === 'find-b'
      ? data.base.b + (mission.a - data.base.a) * 100
      : data.base.a +
        Math.round((secondOf(data, mission.a) - data.base.b) / 100)
  const step = mission.kind === 'find-b' ? data.unit : data.step
  const candidates = [
    added,
    right + step,
    right - step,
    right + 2 * step,
    right * 2,
    right + 3 * step,
  ]
  const wrong = candidates.filter(
    (value, index) =>
      value > 0 && value !== right && candidates.indexOf(value) === index,
  )
  return [right, ...wrong.slice(0, CHOICE_COUNT - 1)].sort(
    (left, other) => left - other,
  )
}

/** The right answer of a question, in the units choices are made in. */
export const rightAnswer = (
  spec: LabSpecOf<'proportion'>,
  mission: ProportionMission,
) =>
  mission.kind === 'find-b'
    ? secondOf(SCENARIOS[spec.scenario], mission.a)
    : mission.a

/** A right choice solves the challenge; a wrong one is kept to explain it. */
export const answerProportion = (
  spec: LabSpecOf<'proportion'>,
  state: ProportionState,
  choice: number,
): ProportionState => {
  const mission = missionOf(spec, state.mission)
  if (mission.kind === 'slide' || state.isSolved) return state
  return choice === rightAnswer(spec, mission)
    ? { ...state, a: mission.a, wrong: null, isSolved: true }
    : { ...state, wrong: choice }
}

type Tick = { value: number; tone: TickTone }

/** Where a value of the first row sits on the two lines. */
export const tickX = (data: ScenarioData, a: number) =>
  LINE_LEFT + (a / data.max) * (LINE_RIGHT - LINE_LEFT)

/** The marks of the double number line, the ones that matter first and no two too close. */
export const lineTicks = (
  data: ScenarioData,
  now: number | null,
  locale: Locale,
): TickView[] => {
  const wanted: Tick[] = [
    ...(now === null ? [] : [{ value: now, tone: 'now' as const }]),
    { value: data.base.a, tone: 'base' },
    { value: 1, tone: 'unit' },
    { value: 0, tone: 'zero' },
  ]
  const kept = wanted.reduce<Tick[]>(
    (list, tick) =>
      list.some(
        (other) =>
          Math.abs(tickX(data, other.value) - tickX(data, tick.value)) <
          TICK_GAP,
      )
        ? list
        : [...list, tick],
    [],
  )
  return kept.map((tick) => ({
    key: tick.tone,
    x: tickX(data, tick.value),
    tone: tick.tone,
    aText: formatNumber(tick.value, locale),
    bText: hundredthsText(secondOf(data, tick.value), locale),
    isLinked: tick.tone === 'now' || tick.tone === 'base',
  }))
}

const columnCenter = (column: number) =>
  TABLE_LEFT + COLUMN_WIDTH * column + COLUMN_WIDTH / 2

const arrow = (
  key: string,
  from: number,
  to: number,
  isAbove: boolean,
  label: string,
): ArrowView => {
  const start = columnCenter(from)
  const end = columnCenter(to)
  const y = isAbove ? ARC_TOP_Y : ARC_BOTTOM_Y
  const peak = isAbove ? ARC_TOP_PEAK : ARC_BOTTOM_PEAK
  return {
    key,
    path: `M${start} ${y} Q${(start + end) / 2} ${peak} ${end} ${y}`,
    label: {
      key: `${key}-label`,
      x: (start + end) / 2,
      y: isAbove ? peak + 8 : peak - 6,
      text: label,
    },
  }
}

/**
 * Everything the proportion lab draws for one state and one language, with
 * the slider and the choices bound to `update`.
 */
export const buildProportion = (
  spec: LabSpecOf<'proportion'>,
  state: ProportionState,
  locale: Locale,
  update: (change: (current: ProportionState) => ProportionState) => void,
): ProportionView => {
  const text = (key: keyof typeof PROPORTION_TEXT) =>
    tx(PROPORTION_TEXT[key], locale)
  const data: ScenarioData = SCENARIOS[spec.scenario satisfies Scenario]
  const mission = missionOf(spec, state.mission)
  const isDone = isMissionDone(spec, state)
  const isAsking = mission.kind !== 'slide' && !state.isSolved
  const isFirstHidden = isAsking && mission.kind === 'find-a'
  const isSecondHidden = isAsking && mission.kind === 'find-b'
  const a = state.a
  const second = secondOf(data, a)
  const unit = hundredthsText(data.unit, locale)
  const secondGiven = secondOf(data, mission.a)

  const cells: CellView[] = [
    {
      key: 'base-a',
      x: columnCenter(0),
      y: ROW_A_TOP + ROW_HEIGHT / 2 + 6,
      text: formatNumber(data.base.a, locale),
      tone: 'ink',
    },
    {
      key: 'base-b',
      x: columnCenter(0),
      y: ROW_B_TOP + ROW_HEIGHT / 2 + 6,
      text: hundredthsText(data.base.b, locale),
      tone: 'ink',
    },
    {
      key: 'unit-a',
      x: columnCenter(1),
      y: ROW_A_TOP + ROW_HEIGHT / 2 + 6,
      text: '1',
      tone: 'unit',
    },
    {
      key: 'unit-b',
      x: columnCenter(1),
      y: ROW_B_TOP + ROW_HEIGHT / 2 + 6,
      text: unit,
      tone: 'unit',
    },
    {
      key: 'now-a',
      x: columnCenter(2),
      y: ROW_A_TOP + ROW_HEIGHT / 2 + 6,
      text: isFirstHidden ? '?' : formatNumber(a, locale),
      tone: isFirstHidden ? 'ask' : 'now',
    },
    {
      key: 'now-b',
      x: columnCenter(2),
      y: ROW_B_TOP + ROW_HEIGHT / 2 + 6,
      text: isSecondHidden
        ? '?'
        : hundredthsText(isFirstHidden ? secondGiven : second, locale),
      tone: isSecondHidden ? 'ask' : 'now',
    },
  ]

  const unknownTop = isFirstHidden ? ROW_A_TOP : ROW_B_TOP
  const showFactor = !isAsking
  const arrows: ArrowView[] = [
    arrow('to-unit', 0, 1, true, `÷ ${formatNumber(data.base.a, locale)}`),
    ...(isFirstHidden
      ? []
      : [arrow('from-unit', 1, 2, true, `× ${formatNumber(a, locale)}`)]),
    ...(showFactor
      ? [
          arrow(
            'factor',
            0,
            2,
            false,
            `× ${factorText(a, data.base.a, locale)}`,
          ),
        ]
      : []),
  ]

  const control: ProportionControl | null =
    mission.kind === 'slide' || state.isSolved
      ? {
          label: text('slider'),
          display: formatNumber(a, locale),
          value: a,
          min: data.min,
          max: data.max,
          step: data.step,
          canDecrease: a > data.min,
          canIncrease: a < data.max,
          onChange: (value) =>
            update((now) => setFirst(spec, now, firstValue(value))),
          onDecrease: () =>
            update((now) => setFirst(spec, now, now.a - data.step)),
          onIncrease: () =>
            update((now) => setFirst(spec, now, now.a + data.step)),
        }
      : null

  const choices: ChoiceView[] = isAsking
    ? choicesFor(spec, mission).map((value) => ({
        value,
        label:
          mission.kind === 'find-b'
            ? secondText(data, value, locale)
            : firstText(data, value, locale),
        state: state.wrong === value ? 'wrong' : 'idle',
        onPick: () => update((now) => answerProportion(spec, now, value)),
      }))
    : []

  const slideTarget = secondOf(data, mission.a)
  const values = {
    a: firstText(data, mission.a, locale),
    b: secondText(
      data,
      mission.kind === 'slide' ? slideTarget : secondGiven,
      locale,
    ),
  }
  const unitPerOne = `${unit} ${unitText(data.unitB, 2, locale)}`
  const hint = () => {
    if (state.wrong === null) return ''
    const added = choicesFor(spec, mission).includes(state.wrong)
      ? mission.kind === 'find-b'
        ? data.base.b + (mission.a - data.base.a) * 100
        : data.base.a + Math.round((secondGiven - data.base.b) / 100)
      : null
    if (state.wrong === added) return text('hintAdd')
    return mission.kind === 'find-b'
      ? fillText(text('hintUnitB'), {
          unit: unitPerOne,
          count: formatNumber(mission.a, locale),
        })
      : fillText(text('hintUnitA'), { unit: unitPerOne, b: values.b })
  }
  const slideHint = () =>
    fillText(text(second < slideTarget ? 'slideMore' : 'slideLess'), {
      b: secondText(data, second, locale),
    })

  const missionText = () => {
    if (mission.kind === 'slide') {
      const asked = fillText(tx(data.slide, locale), values)
      if (state.a === data.base.a && mission.a !== data.base.a)
        return `${asked} ${text('slideStart')}`
      return isDone ? asked : `${asked} ${slideHint()}`
    }
    const asked = fillText(
      tx(mission.kind === 'find-b' ? data.findB : data.findA, locale),
      values,
    )
    return state.wrong === null ? asked : `${asked} ${hint()}`
  }

  const doneText =
    mission.kind === 'slide'
      ? fillText(text('doneSlide'), values)
      : fillText(text('doneFind'), {
          a: firstText(data, mission.a, locale),
          b: secondText(data, secondGiven, locale),
          unit: unitPerOne,
          count: formatNumber(mission.a, locale),
        })

  const factor = isAsking ? '?' : `× ${factorText(a, data.base.a, locale)}`

  return {
    viewBox: `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`,
    label: `${tx(data.rowA, locale)} / ${tx(data.rowB, locale)}`,
    bands: [ROW_A_TOP, ROW_B_TOP].map((top) => ({
      key: `band-${top}`,
      x: 4,
      y: top,
      width: VIEW_WIDTH - 8,
      height: ROW_HEIGHT,
    })),
    heads: (['headBase', 'headUnit', 'headNow'] as const).map(
      (key, column) => ({
        key,
        x: columnCenter(column),
        y: HEAD_Y,
        text: text(key),
      }),
    ),
    rowLabels: [
      {
        key: 'row-a',
        x: 12,
        y: ROW_A_TOP + ROW_HEIGHT / 2 + 4,
        text: tx(data.rowA, locale),
      },
      {
        key: 'row-b',
        x: 12,
        y: ROW_B_TOP + ROW_HEIGHT / 2 + 4,
        text: tx(data.rowB, locale),
      },
    ],
    cells,
    unknown: isAsking
      ? {
          key: 'unknown',
          x: columnCenter(2) - COLUMN_WIDTH / 2 + 8,
          y: unknownTop + 3,
          width: COLUMN_WIDTH - 16,
          height: ROW_HEIGHT - 6,
        }
      : null,
    arrows,
    lines: [
      {
        key: 'line-a',
        x1: LINE_LEFT,
        x2: LINE_RIGHT,
        y: LINE_A_Y,
        title: {
          key: 'title-a',
          x: LINE_LEFT,
          y: LINE_A_Y - 30,
          text: tx(data.rowA, locale),
        },
      },
      {
        key: 'line-b',
        x1: LINE_LEFT,
        x2: LINE_RIGHT,
        y: LINE_B_Y,
        title: {
          key: 'title-b',
          x: LINE_LEFT,
          y: LINE_B_Y + 32,
          text: tx(data.rowB, locale),
        },
      },
    ],
    ticks: lineTicks(data, isFirstHidden ? null : a, locale).map((tick) =>
      tick.tone === 'now' && isSecondHidden ? { ...tick, bText: '?' } : tick,
    ),
    choicesLabel: text('choices'),
    choices,
    control,
    mission: {
      text: missionText(),
      doneText,
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update((now) => startState(spec, now.mission + 1)),
    },
    stats: [
      {
        id: 'a',
        label: tx(data.rowA, locale),
        value: isFirstHidden ? '?' : formatNumber(a, locale),
      },
      {
        id: 'b',
        label: tx(data.rowB, locale),
        value: isSecondHidden
          ? '?'
          : hundredthsText(isFirstHidden ? secondGiven : second, locale),
      },
      { id: 'unit', label: text('statUnit'), value: unit },
      {
        id: 'factor',
        label: text('statFactor'),
        value: factor,
        tone: isAsking ? 'default' : 'accent',
      },
    ] satisfies StatItem[],
    reading: `${tx(data.note, locale)} ${text('reading')}`,
  }
}
