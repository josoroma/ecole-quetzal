import type { StatItem } from '@/lib/controls/types'
import { formatMinutes, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  AFTERNOON_START,
  BALANCE_BAR_HEIGHT,
  BALANCE_HEIGHT,
  BALANCE_LEFT,
  BALANCE_ROWS,
  BALANCE_TRACK,
  BALANCE_WIDTH,
  BLOCK_MINUTES,
  DAY_COUNT,
  EMPTY_SLOT_FILL,
  ERASER_SWATCH,
  GRID_PAD,
  MAX_RUN,
  MORNING_SLOTS,
  MORNING_START,
  MORNING_WORK_GOAL,
  SEGMENT_LABEL_MIN,
  SHARE_WORK_GOAL,
  SLOTS_PER_DAY,
  TIMETABLE_BLOCKS,
  TIMETABLE_CORE,
  TIMETABLE_DAYS,
  TIMETABLE_LAYOUTS,
  TIMETABLE_MISSIONS,
  TIMETABLE_SUBJECTS,
  TIMETABLE_TEXT,
  TIMETABLE_TOOLS,
  WEEK_WORK_GOAL,
} from '@/lib/labs/timetable/constants'
import type {
  TimetableBalanceBar,
  TimetableBalanceView,
  TimetableCheck,
  TimetableGridKind,
  TimetableGridLayout,
  TimetableGridView,
  TimetableHalf,
  TimetableIssue,
  TimetableMissionId,
  TimetableRun,
  TimetableSegment,
  TimetableSlot,
  TimetableState,
  TimetableSubjectId,
  TimetableTool,
  TimetableView,
} from '@/lib/labs/timetable/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const range = (length: number) =>
  Array.from({ length }, (_unused, index) => index)

export const slotIndex = (day: number, slot: number) =>
  day * SLOTS_PER_DAY + slot

export const emptyWeek = (): TimetableSlot[] =>
  range(DAY_COUNT * SLOTS_PER_DAY).map(() => null)

/** A pause is planned time, but it is not work. */
export const isWork = (slot: TimetableSlot): slot is TimetableSubjectId =>
  slot !== null && slot !== 'pause'

/** The block in hand goes into the slot. The rubber, or the same block again, empties it. */
export const placeBlock = (
  slots: TimetableSlot[],
  index: number,
  tool: TimetableTool,
): TimetableSlot[] =>
  slots.map((slot, position) =>
    position !== index ? slot : tool === 'gomme' || tool === slot ? null : tool,
  )

export const daySlots = (slots: TimetableSlot[], day: number) =>
  slots.slice(slotIndex(day, 0), slotIndex(day + 1, 0))

export const halfOf = (slot: number): TimetableHalf =>
  slot < MORNING_SLOTS ? 'matin' : 'apres-midi'

/**
 * Every stretch of work blocks that follow each other. A pause, a free slot,
 * the midday meal and the night all end a stretch.
 */
export const workRuns = (slots: TimetableSlot[]): TimetableRun[] =>
  slots.reduce<TimetableRun[]>((runs, slot, index) => {
    if (!isWork(slot)) return runs
    const day = Math.floor(index / SLOTS_PER_DAY)
    const position = index % SLOTS_PER_DAY
    const half = halfOf(position)
    const last = runs[runs.length - 1]
    const isSameRun =
      last !== undefined &&
      last.day === day &&
      last.half === half &&
      last.start + last.length === position
    return isSameRun
      ? [...runs.slice(0, -1), { ...last, length: last.length + 1 }]
      : [...runs, { day, half, start: position, length: 1 }]
  }, [])

export const longestRun = (slots: TimetableSlot[]) =>
  Math.max(0, ...workRuns(slots).map((run) => run.length))

export const longRuns = (slots: TimetableSlot[]) =>
  workRuns(slots).filter((run) => run.length > MAX_RUN)

/** The slots of the week covered by these runs. */
export const runSlots = (runs: TimetableRun[]) =>
  runs.flatMap((run) =>
    range(run.length).map((offset) => slotIndex(run.day, run.start + offset)),
  )

export const countBlock = (slots: TimetableSlot[], block: TimetableSlot) =>
  slots.filter((slot) => slot === block).length

export const workCount = (slots: TimetableSlot[]) => slots.filter(isWork).length

export const coreCount = (slots: TimetableSlot[]) =>
  TIMETABLE_CORE.reduce((sum, block) => sum + countBlock(slots, block), 0)

/** French or maths, when the day has no block of it. */
export const missingCore = (slots: TimetableSlot[], day: number) =>
  TIMETABLE_CORE.filter((block) => !daySlots(slots, day).includes(block))

const minutesBy = (
  read: (id: TimetableSubjectId) => number,
): Record<TimetableSubjectId, number> => ({
  francais: read('francais'),
  maths: read('maths'),
  histoire: read('histoire'),
  sciences: read('sciences'),
  langue: read('langue'),
  'sport-arts': read('sport-arts'),
})

export const plannedMinutes = (slots: TimetableSlot[]) =>
  minutesBy((id) => countBlock(slots, id) * BLOCK_MINUTES)

export const schoolMinutes = () =>
  minutesBy((id) => TIMETABLE_BLOCKS[id].schoolMinutes)

export const totalMinutes = (minutes: Record<TimetableSubjectId, number>) =>
  TIMETABLE_SUBJECTS.reduce((sum, id) => sum + minutes[id], 0)

/** The part of French and maths together in a week, from 0 to 1. */
export const coreShare = (minutes: Record<TimetableSubjectId, number>) => {
  const total = totalMinutes(minutes)
  const core = TIMETABLE_CORE.reduce((sum, id) => sum + minutes[id], 0)
  return total === 0 ? 0 : core / total
}

/** Whether the week meets a challenge and, if not, the first thing to look at. */
export const checkMission = (
  id: TimetableMissionId,
  slots: TimetableSlot[],
): TimetableCheck => {
  const isStarted = slots.some((slot) => slot !== null)
  const long = longRuns(slots)
  const work = workCount(slots)
  const core = coreCount(slots)
  const coreDays = range(DAY_COUNT).filter(
    (day) => missingCore(slots, day).length > 0,
  )
  const runIssue = (run: TimetableRun | undefined): TimetableIssue | null =>
    run
      ? { kind: 'run', day: run.day, half: run.half, length: run.length }
      : null
  const countIssue = (needed: number): TimetableIssue | null =>
    work < needed ? { kind: 'count', count: work, needed } : null
  const coreIssue: TimetableIssue | null =
    coreDays.length > 0
      ? {
          kind: 'missing-core',
          day: coreDays[0],
          blocks: missingCore(slots, coreDays[0]),
        }
      : null
  const verdict = (
    issue: TimetableIssue | null,
    runs: TimetableRun[],
    days: number[],
  ): TimetableCheck => ({
    isDone: issue === null,
    issue: isStarted ? issue : null,
    flagged: runSlots(runs),
    flaggedDays: isStarted
      ? range(DAY_COUNT).filter(
          (day) => days.includes(day) || runs.some((run) => run.day === day),
        )
      : [],
  })

  if (id === 'matin') {
    const morning = slots.slice(0, MORNING_SLOTS)
    const morningWork = morning.filter(isWork).length
    const pauses = countBlock(morning, 'pause')
    const run = long.find((item) => item.day === 0 && item.half === 'matin')
    const rest: TimetableIssue | null =
      pauses > 1
        ? { kind: 'many-pauses' }
        : morningWork < MORNING_WORK_GOAL
          ? { kind: 'few-work', count: morningWork }
          : pauses === 0
            ? { kind: 'no-pause' }
            : null
    const issue = runIssue(run) ?? rest
    return verdict(issue, run ? [run] : [], issue ? [0] : [])
  }

  if (id === 'chaque-jour') return verdict(coreIssue, [], coreDays)

  if (id === 'moitie') {
    const share = work === 0 ? 0 : core / work
    const shareIssue: TimetableIssue | null =
      core * 2 < work
        ? { kind: 'share-low', share }
        : core * 3 > work * 2
          ? { kind: 'share-high', share }
          : null
    return verdict(countIssue(SHARE_WORK_GOAL) ?? shareIssue, [], [])
  }

  if (id === 'pauses')
    return verdict(runIssue(long[0]) ?? countIssue(WEEK_WORK_GOAL), long, [])

  const absent = TIMETABLE_SUBJECTS.find((subject) => !slots.includes(subject))
  const subjectIssue: TimetableIssue | null = absent
    ? { kind: 'missing-subject', block: absent }
    : null
  return verdict(runIssue(long[0]) ?? coreIssue ?? subjectIssue, long, coreDays)
}

/** The sentence that tells the pupil where to look. */
export const issueText = (issue: TimetableIssue, locale: Locale) => {
  const text = (key: keyof typeof TIMETABLE_TEXT) =>
    tx(TIMETABLE_TEXT[key], locale)
  const dayName = (day: number) => tx(TIMETABLE_DAYS[day].name, locale)

  if (issue.kind === 'run')
    return fill(text('hintRun'), {
      Day: dayName(issue.day),
      day: dayName(issue.day).toLowerCase(),
      half: text(issue.half === 'matin' ? 'morning' : 'afternoon'),
      count: issue.length,
    })
  if (issue.kind === 'few-work')
    return fill(text('hintFewWork'), { count: issue.count })
  if (issue.kind === 'no-pause') return text('hintNoPause')
  if (issue.kind === 'many-pauses') return text('hintManyPauses')
  if (issue.kind === 'missing-core')
    return fill(text('hintCore'), {
      day: dayName(issue.day).toLowerCase(),
      what: text(
        issue.blocks.length > 1
          ? 'missingBoth'
          : issue.blocks[0] === 'maths'
            ? 'missingMaths'
            : 'missingFrench',
      ),
    })
  if (issue.kind === 'missing-subject')
    return fill(text('hintSubject'), {
      subject: tx(TIMETABLE_BLOCKS[issue.block].name, locale),
    })
  if (issue.kind === 'count')
    return fill(text('hintCount'), {
      count: issue.count,
      needed: issue.needed,
    })
  return fill(
    text(issue.kind === 'share-low' ? 'hintShareLow' : 'hintShareHigh'),
    { share: formatPercent(issue.share, locale) },
  )
}

/** Minutes after midnight at which a slot of the day starts. */
export const slotStart = (slot: number) =>
  slot < MORNING_SLOTS
    ? MORNING_START + slot * BLOCK_MINUTES
    : AFTERNOON_START + (slot - MORNING_SLOTS) * BLOCK_MINUTES

/** "8 h 30" in French, "8:30" in Spanish. */
export const clockText = (minutes: number, locale: Locale) =>
  locale === 'fr'
    ? formatMinutes(minutes)
    : `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`

/** Where a slot is drawn: `column` counts the days on screen, `slot` the blocks of a day. */
export const slotRect = (
  layout: TimetableGridLayout,
  column: number,
  slot: number,
) => {
  const width =
    (layout.width -
      layout.gutter -
      layout.columnGap * (layout.columns - 1) -
      GRID_PAD) /
    layout.columns
  return {
    x: layout.gutter + column * (width + layout.columnGap),
    y:
      layout.header +
      slot * (layout.slotHeight + layout.slotGap) +
      (slot >= MORNING_SLOTS ? layout.lunch : 0),
    width,
    height: layout.slotHeight,
  }
}

export const gridHeight = (layout: TimetableGridLayout) =>
  slotRect(layout, 0, SLOTS_PER_DAY - 1).y + layout.slotHeight + GRID_PAD

/** The drawing of the given days: one on a phone, the five of the week on a wide screen. */
export const gridView = (
  kind: TimetableGridKind,
  days: number[],
  slots: TimetableSlot[],
  flagged: number[],
  locale: Locale,
  onPlace: (index: number) => () => void,
): TimetableGridView => {
  const layout = TIMETABLE_LAYOUTS[kind]
  const text = (key: keyof typeof TIMETABLE_TEXT) =>
    tx(TIMETABLE_TEXT[key], locale)
  const first = slotRect(layout, 0, MORNING_SLOTS - 1)
  const last = slotRect(layout, days.length - 1, MORNING_SLOTS)
  const right = last.x + last.width

  return {
    viewBox: `0 0 ${layout.width} ${gridHeight(layout)}`,
    label: text('week'),
    labelClass: layout.labelClass,
    timeClass: layout.timeClass,
    headers: days.map((day, column) => {
      const rect = slotRect(layout, column, 0)
      return {
        key: `h${day}`,
        x: rect.x + rect.width / 2,
        y: layout.header - 10,
        label: tx(TIMETABLE_DAYS[day].name, locale),
      }
    }),
    times: range(SLOTS_PER_DAY).map((slot) => {
      const rect = slotRect(layout, 0, slot)
      return {
        key: `t${slot}`,
        x: layout.gutter - 8,
        y: rect.y + rect.height / 2 + 4,
        label: clockText(slotStart(slot), locale),
      }
    }),
    lunch: {
      x1: first.x,
      x2: right,
      y: (first.y + first.height + last.y) / 2,
      labelX: (first.x + right) / 2,
      label: text('lunch'),
    },
    slots: days.flatMap((day, column) =>
      range(SLOTS_PER_DAY).map((slot) => {
        const index = slotIndex(day, slot)
        const block = slots[index]
        const rect = slotRect(layout, column, slot)
        const name =
          block === null ? '' : tx(TIMETABLE_BLOCKS[block].name, locale)
        return {
          key: `s${index}`,
          ...rect,
          labelX: rect.x + rect.width / 2,
          labelY: rect.y + rect.height / 2 + 4.5,
          label: name,
          tone: block === null ? EMPTY_SLOT_FILL : TIMETABLE_BLOCKS[block].fill,
          ink: block === null ? '' : TIMETABLE_BLOCKS[block].ink,
          isFlagged: flagged.includes(index),
          ariaLabel: fill(text('slot'), {
            day: tx(TIMETABLE_DAYS[day].name, locale),
            time: clockText(slotStart(slot), locale),
            block: name || text('empty'),
          }),
          onPlace: onPlace(index),
        }
      }),
    ),
  }
}

/** A week cut by subject along a bar: each segment as long as the subject's part. */
export const shareSegments = (
  minutes: Record<TimetableSubjectId, number>,
): TimetableSegment[] => {
  const total = totalMinutes(minutes)
  return TIMETABLE_SUBJECTS.map((id, index) => {
    const before = TIMETABLE_SUBJECTS.slice(0, index).reduce(
      (sum, earlier) => sum + minutes[earlier],
      0,
    )
    const share = total === 0 ? 0 : minutes[id] / total
    return {
      id,
      share,
      x: BALANCE_LEFT + (total === 0 ? 0 : before / total) * BALANCE_TRACK,
      width: share * BALANCE_TRACK,
    }
  })
}

const balanceBar = (
  id: string,
  row: number,
  title: string,
  minutes: Record<TimetableSubjectId, number>,
  locale: Locale,
): TimetableBalanceBar => ({
  id,
  label: fill(title, { time: formatMinutes(totalMinutes(minutes)) }),
  labelY: BALANCE_ROWS[row] - 7,
  y: BALANCE_ROWS[row],
  textY: BALANCE_ROWS[row] + BALANCE_BAR_HEIGHT / 2 + 3.5,
  segments: shareSegments(minutes).map((segment) => ({
    key: segment.id,
    x: segment.x,
    width: segment.width,
    tone: TIMETABLE_BLOCKS[segment.id].fill,
    ink: TIMETABLE_BLOCKS[segment.id].ink,
    label:
      segment.width >= SEGMENT_LABEL_MIN
        ? formatPercent(segment.share, locale)
        : '',
    labelX: segment.x + segment.width / 2,
  })),
})

/** The pupil's week above the school week, both stretched to the same length. */
export const balanceView = (
  slots: TimetableSlot[],
  locale: Locale,
): TimetableBalanceView => ({
  viewBox: `0 0 ${BALANCE_WIDTH} ${BALANCE_HEIGHT}`,
  label: tx(TIMETABLE_TEXT.balance, locale),
  bars: [
    balanceBar(
      'mine',
      0,
      tx(TIMETABLE_TEXT.mine, locale),
      plannedMinutes(slots),
      locale,
    ),
    balanceBar(
      'school',
      1,
      tx(TIMETABLE_TEXT.school, locale),
      schoolMinutes(),
      locale,
    ),
  ],
})

export const initialTimetable = (): TimetableState => ({
  mission: 0,
  day: 0,
  tool: 'francais',
  slots: emptyWeek(),
})

/** The week stays from one challenge to the next, and is wiped when the list starts again. */
const nextMission = (state: TimetableState): TimetableState => {
  const mission = state.mission + 1
  return {
    ...state,
    mission,
    slots:
      mission % TIMETABLE_MISSIONS.length === 0 ? emptyWeek() : state.slots,
  }
}

/**
 * Everything the timetable lab draws, for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildTimetable = (
  spec: LabSpecOf<'timetable'>,
  state: TimetableState,
  locale: Locale,
  update: (change: (current: TimetableState) => TimetableState) => void,
): TimetableView => {
  const text = (key: keyof typeof TIMETABLE_TEXT) =>
    tx(TIMETABLE_TEXT[key], locale)
  const mission = TIMETABLE_MISSIONS[state.mission % TIMETABLE_MISSIONS.length]
  const check = checkMission(mission.id, state.slots)
  const work = workCount(state.slots)
  const longest = longestRun(state.slots)
  const planned = plannedMinutes(state.slots)
  const onPlace = (index: number) => () =>
    update((current) => ({
      ...current,
      slots: placeBlock(current.slots, index, current.tool),
    }))
  const names = {
    needed: mission.id === 'moitie' ? SHARE_WORK_GOAL : WEEK_WORK_GOAL,
    count: work,
    time: formatMinutes(work * BLOCK_MINUTES),
    share: formatPercent(coreShare(planned), locale),
    school: formatPercent(coreShare(schoolMinutes()), locale),
  }

  return {
    daysLabel: text('days'),
    days: TIMETABLE_DAYS.map((day, index) => ({
      key: `d${index}`,
      label: tx(day.short, locale),
      name: tx(day.name, locale),
      state: index === state.day ? 'checked' : 'idle',
      isActive: index === state.day,
      isFlagged: check.flaggedDays.includes(index),
      onPick: () => update((current) => ({ ...current, day: index })),
    })),
    dayGrid: gridView(
      'day',
      [state.day],
      state.slots,
      check.flagged,
      locale,
      onPlace,
    ),
    weekGrid: gridView(
      'week',
      range(DAY_COUNT),
      state.slots,
      check.flagged,
      locale,
      onPlace,
    ),
    hint: check.issue ? issueText(check.issue, locale) : null,
    toolsLabel: text('tools'),
    tools: TIMETABLE_TOOLS.map((tool) => ({
      id: tool,
      label:
        tool === 'gomme'
          ? text('eraser')
          : tx(TIMETABLE_BLOCKS[tool].name, locale),
      swatch: tool === 'gomme' ? ERASER_SWATCH : TIMETABLE_BLOCKS[tool].swatch,
      state: tool === state.tool ? 'checked' : 'idle',
      isActive: tool === state.tool,
      onPick: () => update((current) => ({ ...current, tool })),
    })),
    clear: {
      label: text('clear'),
      isDisabled: state.slots.every((slot) => slot === null),
      onClear: () => update((current) => ({ ...current, slots: emptyWeek() })),
    },
    balance: balanceView(state.slots, locale),
    mission: {
      text: fill(tx(mission.goal, locale), names),
      doneText: fill(tx(mission.done, locale), names),
      isDone: check.isDone,
      nextLabel: text(check.isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats: [
      {
        id: 'work',
        label: text('statWork'),
        value: names.time,
        hint: fill(text('statWorkHint'), { count: work }),
        tone: 'accent',
      },
      {
        id: 'core',
        label: text('statCore'),
        value: names.share,
        hint: fill(text('statCoreHint'), { share: names.school }),
      },
      {
        id: 'run',
        label: text('statRun'),
        value: String(longest),
        hint: text('statRunHint'),
        tone: longest > MAX_RUN ? 'bad' : longest > 0 ? 'good' : 'default',
      },
      {
        id: 'pauses',
        label: text('statPauses'),
        value: String(countBlock(state.slots, 'pause')),
      },
    ] satisfies StatItem[],
    reading: text('reading'),
  }
}
