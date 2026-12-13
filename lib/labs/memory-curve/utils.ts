import type { StatItem } from '@/lib/controls/types'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BASE_STABILITY,
  CHART_HEIGHT,
  CHART_WIDTH,
  HORIZON,
  MARKER_ROWS,
  MEMORY_CURVE_TEXT,
  MEMORY_LEGEND,
  MEMORY_MISSIONS,
  PLOT_BOTTOM,
  PLOT_LEFT,
  PLOT_RIGHT,
  PLOT_TOP,
  REVIEW_GAIN,
  SAMPLES_PER_DAY,
  SNAP_DAYS,
  TICK_EVERY,
} from '@/lib/labs/memory-curve/constants'
import type {
  MemoryChartView,
  MemoryCheck,
  MemoryCurveState,
  MemoryCurveView,
  MemoryIssue,
  MemoryMission,
  MemoryPoint,
  MemorySession,
} from '@/lib/labs/memory-curve/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const range = (length: number) =>
  Array.from({ length }, (_unused, index) => index)

/** The days a review can sit on: 1 to `last`. */
const daysTo = (last: number) => range(last).map((index) => index + 1)

const round = (value: number) => Math.round(value * 100) / 100

export const xOfDay = (day: number) =>
  PLOT_LEFT + (day / HORIZON) * (PLOT_RIGHT - PLOT_LEFT)

export const yOfKept = (kept: number) =>
  PLOT_BOTTOM - kept * (PLOT_BOTTOM - PLOT_TOP)

/** The share still in memory `elapsed` days after a session. */
export const retention = (elapsed: number, stability: number) =>
  Math.exp(-elapsed / stability)

/**
 * The stability after a review made when `kept` was left. The gain is highest
 * when about half is left: a review that comes at once, or after everything is
 * gone, adds little.
 */
export const strengthen = (stability: number, kept: number) =>
  stability * (1 + REVIEW_GAIN * (4 * kept * (1 - kept)) ** 2)

export const sortDays = (days: number[]) =>
  [...days].sort((left, right) => left - right)

/** The lesson on day 0, then each review with the stability it leaves. */
export const sessionsOf = (reviews: number[]): MemorySession[] =>
  reviews.reduce<MemorySession[]>(
    (sessions, day) => {
      const last = sessions[sessions.length - 1]
      const before = retention(day - last.day, last.stability)
      return [
        ...sessions,
        { day, before, stability: strengthen(last.stability, before) },
      ]
    },
    [{ day: 0, before: 1, stability: BASE_STABILITY }],
  )

/**
 * The share kept at a moment of the month. On the day of a review the curve
 * has two values: the one before it, and the one `after` it.
 */
export const keptAt = (
  sessions: MemorySession[],
  time: number,
  after = false,
) => {
  const past = sessions.filter((session) =>
    after ? session.day <= time : session.day < time,
  )
  const current = past[past.length - 1] ?? sessions[0]
  return retention(time - current.day, current.stability)
}

/** The first day, up to `until`, on which the curve is under the line. */
export const firstDip = (reviews: number[], line: number, until: number) => {
  const sessions = sessionsOf(reviews)
  return daysTo(until).find((day) => keptAt(sessions, day) < line) ?? null
}

/** Days, up to `until`, that the curve reaches above the line. */
export const daysAbove = (reviews: number[], line: number, until: number) => {
  const sessions = sessionsOf(reviews)
  return daysTo(until).filter((day) => keptAt(sessions, day) >= line).length
}

/** The stretches spent under the line, in days and parts of days. */
export const dipSpans = (reviews: number[], line: number, until: number) => {
  const sessions = sessionsOf(reviews)
  return sessions
    .map((session, index) => ({
      from: session.day + session.stability * Math.log(1 / line),
      to: Math.min(sessions[index + 1]?.day ?? HORIZON, until),
    }))
    .filter((span) => span.from < span.to)
}

/**
 * The curve as points, five per day, whatever the reviews: the same number of
 * points lets the line glide from one shape to the next.
 */
export const curvePoints = (reviews: number[]): MemoryPoint[] => {
  const sessions = sessionsOf(reviews)
  return range(HORIZON).flatMap((day) =>
    range(SAMPLES_PER_DAY + 1).map((step) => {
      const time = day + step / SAMPLES_PER_DAY
      return {
        x: round(xOfDay(time)),
        y: round(yOfKept(keptAt(sessions, time, step < SAMPLES_PER_DAY))),
      }
    }),
  )
}

export const curvePath = (reviews: number[]) =>
  curvePoints(reviews)
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x} ${point.y}`)
    .join(' ')

/** The curve closed down to the axis, to tint what is kept. */
export const areaPath = (reviews: number[]) =>
  `${curvePath(reviews)} L${PLOT_RIGHT} ${PLOT_BOTTOM} L${PLOT_LEFT} ${PLOT_BOTTOM} Z`

/** The waits, in days: before the first review, then from each review to the next. */
export const gapsOf = (reviews: number[]) =>
  reviews.map((day, index) => day - (reviews[index - 1] ?? 0))

/** The review closest to a day. */
export const nearestReview = (reviews: number[], day: number) =>
  reviews.reduce<number | null>(
    (best, review) =>
      best === null || Math.abs(review - day) < Math.abs(best - day)
        ? review
        : best,
    null,
  )

/**
 * A tap on a day of the chart. Next to a review it picks that review. Elsewhere
 * it adds one, or, when all are placed, brings the picked one to that day.
 */
export const tapDay = (
  state: MemoryCurveState,
  day: number,
  max: number,
): MemoryCurveState => {
  const near = nearestReview(state.reviews, day)
  if (near !== null && Math.abs(near - day) <= SNAP_DAYS)
    return { ...state, selected: near }
  if (state.reviews.length < max)
    return {
      ...state,
      reviews: sortDays([...state.reviews, day]),
      selected: day,
    }
  const moved = state.selected ?? near
  if (moved === null) return state
  return {
    ...state,
    reviews: sortDays(
      state.reviews.map((review) => (review === moved ? day : review)),
    ),
    selected: day,
  }
}

/** The next day on the axis, forward or back, that holds no review. */
export const freeDay = (reviews: number[], from: number, step: 1 | -1) =>
  daysTo(HORIZON)
    .filter((day) => (step > 0 ? day > from : day < from))
    .filter((day) => !reviews.includes(day))
    .reduce<number | null>(
      (best, day) =>
        best === null || Math.abs(day - from) < Math.abs(best - from)
          ? day
          : best,
      null,
    )

export const moveSelected = (
  state: MemoryCurveState,
  step: 1 | -1,
): MemoryCurveState => {
  if (state.selected === null) return state
  const target = freeDay(state.reviews, state.selected, step)
  if (target === null) return state
  return {
    ...state,
    reviews: sortDays(
      state.reviews.map((review) =>
        review === state.selected ? target : review,
      ),
    ),
    selected: target,
  }
}

export const removeSelected = (state: MemoryCurveState): MemoryCurveState => ({
  ...state,
  reviews: state.reviews.filter((review) => review !== state.selected),
  selected: null,
})

/** Whether the curve holds until the goal and, if not, which reviews to look at. */
export const checkMission = (
  mission: MemoryMission,
  reviews: number[],
): MemoryCheck => {
  const dip = firstDip(reviews, mission.line, mission.until)
  if (dip === null) return { isDone: reviews.length > 0, dip, issue: null }
  if (reviews.length === 0) return { isDone: false, dip, issue: null }

  const earlier = reviews.filter((review) => review < dip)
  const later = reviews.find((review) => review >= dip)
  const issue: MemoryIssue =
    earlier.length === 0
      ? { kind: 'early', day: dip }
      : later !== undefined
        ? {
            kind: 'gap',
            day: dip,
            from: earlier[earlier.length - 1],
            to: later,
          }
        : reviews.length < mission.reviews
          ? { kind: 'tail-add', day: dip }
          : { kind: 'tail-full', day: dip }
  return { isDone: false, dip, issue }
}

/** The sentence that tells the pupil where to look. */
export const issueText = (issue: MemoryIssue, locale: Locale) => {
  const text = (key: keyof typeof MEMORY_CURVE_TEXT) =>
    tx(MEMORY_CURVE_TEXT[key], locale)

  if (issue.kind === 'early') return fill(text('hintEarly'), { day: issue.day })
  if (issue.kind === 'gap')
    return fill(text('hintGap'), {
      day: issue.day,
      from: issue.from,
      to: issue.to,
    })
  return fill(
    text(issue.kind === 'tail-add' ? 'hintTailAdd' : 'hintTailFull'),
    {
      day: issue.day,
    },
  )
}

/** "2", "2 et 8", "2, 8 et 26". */
export const dayList = (days: number[], locale: Locale) =>
  days.length < 2
    ? days.join('')
    : `${days.slice(0, -1).join(', ')} ${tx(MEMORY_CURVE_TEXT.and, locale)} ${days[days.length - 1]}`

/** The drawing: the curve, the line to stay above, the goal, the reviews, a column to tap per day. */
export const chartView = (
  mission: MemoryMission,
  state: MemoryCurveState,
  check: MemoryCheck,
  locale: Locale,
  onTap: (day: number) => () => void,
): MemoryChartView => {
  const text = (key: keyof typeof MEMORY_CURVE_TEXT) =>
    tx(MEMORY_CURVE_TEXT[key], locale)
  const sessions = sessionsOf(state.reviews)
  const lineY = yOfKept(mission.line)
  const goalX = xOfDay(mission.until)
  const dayWidth = xOfDay(1) - xOfDay(0)

  return {
    viewBox: `0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`,
    label: text('chart'),
    curve: curvePath(state.reviews),
    area: areaPath(state.reviews),
    ghost: curvePath([]),
    yTicks: [0, mission.line, 1].map((share) => ({
      key: `y${share}`,
      y: yOfKept(share),
      label: formatPercent(share, locale),
      isLine: share === mission.line,
    })),
    xTicks: range(HORIZON / TICK_EVERY + 1).map((index) => ({
      key: `x${index}`,
      x: xOfDay(index * TICK_EVERY),
      label: String(index * TICK_EVERY),
    })),
    dayMarks: daysTo(HORIZON).map((day) => ({
      key: `d${day}`,
      x: xOfDay(day),
    })),
    axisTitle: text('axis'),
    dips: dipSpans(state.reviews, mission.line, mission.until).map(
      (span, index) => ({
        key: `dip${index}`,
        x: xOfDay(span.from),
        y: lineY,
        width: xOfDay(span.to) - xOfDay(span.from),
        height: PLOT_BOTTOM - lineY,
      }),
    ),
    alert:
      check.dip === null
        ? null
        : {
            x: xOfDay(check.dip),
            y: yOfKept(keptAt(sessions, check.dip)),
          },
    goal: {
      x: goalX,
      flag: `M${goalX} ${PLOT_TOP} l9 4.5 l-9 4.5 Z`,
      shadeWidth: PLOT_RIGHT - goalX,
    },
    markers: state.reviews.map((day, index) => ({
      key: `m${index}`,
      x: xOfDay(day),
      cy: MARKER_ROWS[index % MARKER_ROWS.length],
      label: String(index + 1),
      isSelected: day === state.selected,
    })),
    strips: daysTo(HORIZON).map((day) => ({
      key: `s${day}`,
      x: xOfDay(day) - dayWidth / 2,
      width: dayWidth,
      label: fill(
        text(state.reviews.includes(day) ? 'stripReview' : 'stripDay'),
        { day },
      ),
      onTap: onTap(day),
    })),
  }
}

export const initialMemoryCurve = (): MemoryCurveState => ({
  mission: 0,
  reviews: MEMORY_MISSIONS[0].preset,
  selected: null,
})

const missionAt = (index: number) =>
  MEMORY_MISSIONS[index % MEMORY_MISSIONS.length]

const nextMission = (state: MemoryCurveState): MemoryCurveState => ({
  mission: state.mission + 1,
  reviews: missionAt(state.mission + 1).preset,
  selected: null,
})

/**
 * Everything the memory lab draws, for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildMemoryCurve = (
  spec: LabSpecOf<'memory-curve'>,
  state: MemoryCurveState,
  locale: Locale,
  update: (change: (current: MemoryCurveState) => MemoryCurveState) => void,
): MemoryCurveView => {
  const text = (key: keyof typeof MEMORY_CURVE_TEXT) =>
    tx(MEMORY_CURVE_TEXT[key], locale)
  const mission = missionAt(state.mission)
  const check = checkMission(mission, state.reviews)
  const sessions = sessionsOf(state.reviews)
  const kept = keptAt(sessions, mission.until, true)
  const above = daysAbove(state.reviews, mission.line, mission.until)
  const picked =
    state.selected === null ? -1 : state.reviews.indexOf(state.selected)
  const names = {
    until: mission.until,
    line: formatPercent(mission.line, locale),
    days: dayList(state.reviews, locale),
  }
  const onTap = (day: number) => () =>
    update((current) =>
      tapDay(current, day, missionAt(current.mission).reviews),
    )

  return {
    chart: chartView(mission, state, check, locale, onTap),
    legend: MEMORY_LEGEND.map((item) => ({
      id: item.id,
      label: text(item.id === 'kept' ? 'legendKept' : 'legendOnce'),
      swatch: item.swatch,
    })),
    caption: text('caption'),
    hint: check.issue ? issueText(check.issue, locale) : null,
    chipsLabel: text('chips'),
    chips: state.reviews.map((day, index) => ({
      key: `c${index}`,
      index: String(index + 1),
      label: fill(text('chip'), { day }),
      ariaLabel: fill(text('chipLabel'), { index: index + 1, day }),
      state: day === state.selected ? 'checked' : 'idle',
      isSelected: day === state.selected,
      onSelect: () => update((current) => ({ ...current, selected: day })),
    })),
    spares: range(Math.max(0, mission.reviews - state.reviews.length)).map(
      (index) => ({ key: `spare${index}` }),
    ),
    stepper:
      state.selected === null || picked < 0
        ? null
        : {
            label: fill(text('move'), { index: picked + 1 }),
            display: fill(text('chip'), { day: state.selected }),
            canDecrease: freeDay(state.reviews, state.selected, -1) !== null,
            canIncrease: freeDay(state.reviews, state.selected, 1) !== null,
            onDecrease: () => update((current) => moveSelected(current, -1)),
            onIncrease: () => update((current) => moveSelected(current, 1)),
          },
    tip: text('tip'),
    remove:
      picked < 0
        ? null
        : { label: text('remove'), onRemove: () => update(removeSelected) },
    clear: {
      label: text('clear'),
      isDisabled: state.reviews.length === 0,
      onClear: () =>
        update((current) => ({ ...current, reviews: [], selected: null })),
    },
    mission: {
      text: fill(tx(mission.goal, locale), names),
      doneText: fill(tx(mission.done, locale), names),
      isDone: check.isDone,
      nextLabel: text(check.isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats: [
      {
        id: 'kept',
        label: fill(text('statKept'), { day: mission.until }),
        value: formatPercent(kept, locale),
        hint: fill(text('statKeptHint'), {
          share: formatPercent(
            retention(mission.until, BASE_STABILITY),
            locale,
          ),
        }),
        tone: kept >= mission.line ? 'good' : 'bad',
      },
      {
        id: 'above',
        label: text('statAbove'),
        value: fill(text('outOf'), { count: above, total: mission.until }),
        tone: above === mission.until ? 'good' : 'default',
      },
      {
        id: 'reviews',
        label: text('statReviews'),
        value: fill(text('outOf'), {
          count: state.reviews.length,
          total: mission.reviews,
        }),
      },
      {
        id: 'gaps',
        label: text('statGaps'),
        value:
          state.reviews.length > 0 ? gapsOf(state.reviews).join(', ') : '–',
        hint: text('statGapsHint'),
      },
    ] satisfies StatItem[],
    reading: text(
      state.mission % MEMORY_MISSIONS.length < 2 ? 'readModel' : 'readSpacing',
    ),
  }
}
