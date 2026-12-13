import type { SliderValue, StatItem } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  AXIS_GAP,
  BAND_HEIGHT,
  BAND_PITCH,
  CHAR_WIDTH,
  CHIP_GAP,
  CHIP_HEIGHT,
  CHIP_MIN_WIDTH,
  CHIP_PAD,
  CHIP_PITCH,
  DATE_CHAR_WIDTH,
  DOT_RADIUS,
  EVENT_TONES,
  FRAME_TOP,
  LABEL_CHARS,
  LEADER_GAP,
  LINE_PAD,
  LINE_WIDTH,
  MAP_HEIGHT,
  MAP_ZONE,
  MAX_TICKS,
  MIN_ROWS,
  MIN_SLOT_SHARE,
  MIN_WINDOW_YEARS,
  NICE_STEPS,
  PLACE_ROUNDS,
  QUEST_ASK,
  QUEST_DONE,
  QUEST_KINDS,
  ROMAN,
  SLOT_STYLES,
  TEXT_LINE,
  TICK_ZONE,
  TIMELINE_TEXT,
  ZOOMS,
} from '@/lib/labs/timeline/constants'
import type {
  ChipLayout,
  QuestKind,
  TimelineEvent,
  TimelineItem,
  TimelineQuest,
  TimelineState,
  TimelineTick,
  TimelineView,
  YearSlot,
  YearWindow,
} from '@/lib/labs/timeline/types'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  hashString,
  pick,
  randomInt,
  scramble,
  seeded,
} from '@/lib/random/utils'

type TimelineSpec = LabSpecOf<'timeline'>
type TimelineUpdate = (
  change: (current: TimelineState) => TimelineState,
) => void
type TextKey = keyof typeof TIMELINE_TEXT

const NBSP = String.fromCharCode(160)

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

const unbroken = (text: string) => text.split(' ').join(NBSP)

/** 1789 → "1789"; -500 → "500 av. J.-C." / "500 a. C.". */
export const formatYear = (year: number, locale: Locale) =>
  year < 0 ? `${-year}${NBSP}${unbroken(TIMELINE_TEXT.bce[locale])}` : `${year}`

/** A single date, or the two ends of a period: "476 – 1492". */
export const formatSpan = (event: TimelineEvent, locale: Locale) => {
  if (event.end === undefined) return formatYear(event.year, locale)
  if (event.end < 0) return `${-event.year} – ${formatYear(event.end, locale)}`
  return `${formatYear(event.year, locale)} – ${formatYear(event.end, locale)}`
}

/** Years from one date to another. There is no year 0 between 1 BCE and 1 CE. */
export const yearsBetween = (from: number, to: number) =>
  to - from - (from < 0 && to > 0 ? 1 : 0)

/** 1789 → 18; 1800 → 18; 1801 → 19; -52 → -1; -500 → -5. */
export const centuryOf = (year: number) =>
  year > 0 ? Math.ceil(year / 100) : year < 0 ? -Math.ceil(-year / 100) : 1

/** First and last year of a century: 18 → [1701, 1800]; -5 → [-500, -401]. */
export const centuryBounds = (century: number): [number, number] =>
  century > 0
    ? [(century - 1) * 100 + 1, century * 100]
    : [century * 100, (century + 1) * 100 - 1]

export const toRoman = (value: number) => {
  let rest = value
  let text = ''
  for (const [amount, letters] of ROMAN)
    while (rest >= amount) {
      text += letters
      rest -= amount
    }
  return text
}

/** "XVIIIe siècle" / "siglo XVIII", with the era before our own. */
export const centuryName = (century: number, locale: Locale) => {
  const size = Math.abs(century)
  const name =
    size === 1
      ? TIMELINE_TEXT.centuryFirst[locale]
      : fill(TIMELINE_TEXT.century[locale], { roman: toRoman(size) })
  return century < 0
    ? `${name}${NBSP}${unbroken(TIMELINE_TEXT.bce[locale])}`
    : name
}

/** The smallest round step that cuts a span into at most `maxParts` parts. */
export const niceStep = (span: number, maxParts: number) =>
  NICE_STEPS.find((step) => span / step <= maxParts) ??
  NICE_STEPS[NICE_STEPS.length - 1]

/** The deepest zoom that still shows at least ten years. */
export const maxZoom = (start: number, end: number) =>
  ZOOMS.reduce(
    (best, zoom, index) =>
      (end - start) / zoom >= MIN_WINDOW_YEARS ? index : best,
    0,
  )

/** The years on screen for a zoom level, kept inside the line. */
export const yearWindow = (
  start: number,
  end: number,
  zoom: number,
  center: number | null,
): YearWindow => {
  const full = end - start
  const span = full / (ZOOMS[zoom] ?? 1)
  const middle = center ?? start + full / 2
  const from = clamp(middle - span / 2, start, end - span)
  return { from, to: from + span }
}

export const xOfYear = (year: number, window: YearWindow) =>
  LINE_PAD +
  ((year - window.from) / (window.to - window.from || 1)) *
    (LINE_WIDTH - 2 * LINE_PAD)

/** The multiples of `step` inside the window. */
export const tickYears = (window: YearWindow, step: number) => {
  const first = Math.ceil(window.from / step) * step
  const count = Math.max(0, Math.floor((window.to - first) / step) + 1)
  return Array.from({ length: count }, (_unused, index) => first + index * step)
}

/** A label on one or two lines; the rest is cut with an ellipsis. */
export const wrapLabel = (text: string, maxChars: number) => {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const last = lines[lines.length - 1]
    if (last !== undefined && `${last} ${word}`.length <= maxChars)
      lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  if (lines.length <= 2) return lines
  const rest = lines.slice(1).join(' ')
  return [lines[0], `${rest.slice(0, maxChars - 1).trimEnd()}…`]
}

/**
 * Staggers spans in rows so that no two of a row overlap: each span, from the
 * left, takes the lowest row that is free again. Returns the row of each span.
 */
export const assignRows = (
  spans: { left: number; right: number }[],
  gap: number,
) => {
  const order = spans
    .map((_span, index) => index)
    .sort((a, b) => spans[a].left - spans[b].left || a - b)
  const ends: number[] = []
  const rows = spans.map(() => 0)
  for (const index of order) {
    const free = ends.findIndex((end) => end + gap <= spans[index].left)
    const row = free === -1 ? ends.length : free
    ends[row] = spans[index].right
    rows[index] = row
  }
  return rows
}

export const eventMiddle = (event: TimelineEvent) =>
  event.end === undefined ? event.year : (event.year + event.end) / 2

export const isInWindow = (event: TimelineEvent, window: YearWindow) =>
  (event.end ?? event.year) >= window.from && event.year <= window.to

const onAxis = (year: number, window: YearWindow) =>
  clamp(xOfYear(year, window), LINE_PAD, LINE_WIDTH - LINE_PAD)

/** The label of each event on screen: its width, its place and its row. */
export const layoutChips = (
  events: TimelineEvent[],
  window: YearWindow,
  locale: Locale,
): ChipLayout[] => {
  const chips = events.flatMap((event, index) => {
    if (!isInWindow(event, window)) return []
    const anchor =
      (onAxis(event.year, window) + onAxis(event.end ?? event.year, window)) / 2
    const date = formatSpan(event, locale)
    const label = wrapLabel(tx(event.label, locale), LABEL_CHARS)
    const width = Math.min(
      LINE_WIDTH - 4,
      Math.max(
        CHIP_MIN_WIDTH,
        date.length * DATE_CHAR_WIDTH + 2 * CHIP_PAD,
        ...label.map((line) => line.length * CHAR_WIDTH + 2 * CHIP_PAD),
      ),
    )
    const left = clamp(anchor - width / 2, 2, LINE_WIDTH - 2 - width)
    return [{ index, left, width, anchor, row: 0, date, label }]
  })
  const rows = assignRows(
    chips.map((chip) => ({ left: chip.left, right: chip.left + chip.width })),
    CHIP_GAP,
  )
  return chips.map((chip, at) => ({ ...chip, row: rows[at] }))
}

/** The lane of each period, so that two periods that overlap in time do not share one. */
export const bandLanes = (events: TimelineEvent[]) => {
  const periods = events.flatMap((event, index) =>
    event.end === undefined
      ? []
      : [{ index, left: event.year, right: event.end }],
  )
  const rows = assignRows(periods, 0)
  return new Map(periods.map((period, at) => [period.index, rows[at]]))
}

/** Heights of the drawing for a number of label rows and band lanes. */
export const frameOf = (rows: number, lanes: number, hasMap: boolean) => {
  const shown = Math.max(rows, MIN_ROWS)
  const chipsBottom =
    FRAME_TOP + shown * CHIP_PITCH - (CHIP_PITCH - CHIP_HEIGHT)
  const axisY = chipsBottom + LEADER_GAP + lanes * BAND_PITCH + AXIS_GAP
  return {
    rows: shown,
    axisY,
    height: axisY + TICK_ZONE + (hasMap ? MAP_ZONE : 0),
  }
}

/** Every event on screen with its label, leader line and dot or band placed. */
export const timelineItems = (
  events: TimelineEvent[],
  window: YearWindow,
  locale: Locale,
  hasMap: boolean,
) => {
  const layout = layoutChips(events, window, locale)
  const lanes = bandLanes(events)
  const frame = frameOf(
    Math.max(0, ...layout.map((chip) => chip.row + 1)),
    Math.max(0, ...[...lanes.values()].map((lane) => lane + 1)),
    hasMap,
  )
  const items: TimelineItem[] = layout.map((chip) => {
    const event = events[chip.index]
    const lane = lanes.get(chip.index)
    const chipY = FRAME_TOP + (frame.rows - 1 - chip.row) * CHIP_PITCH
    const texts = [chip.date, ...chip.label]
    const firstLine = (CHIP_HEIGHT - texts.length * TEXT_LINE) / 2 + 9
    const start = onAxis(event.year, window)
    const bandY =
      lane === undefined
        ? 0
        : frame.axisY - AXIS_GAP - BAND_HEIGHT - lane * BAND_PITCH
    return {
      key: `e${chip.index}`,
      index: chip.index,
      ariaLabel: `${tx(event.label, locale)}, ${chip.date}`,
      state: 'idle',
      chipX: chip.left,
      chipY,
      chipWidth: chip.width,
      lines: texts.map((text, at) => ({
        key: `l${at}`,
        text,
        y: firstLine + at * TEXT_LINE,
        isDate: at === 0,
      })),
      anchorX: chip.anchor,
      leaderTop: chipY + CHIP_HEIGHT,
      leaderBottom: lane === undefined ? frame.axisY - DOT_RADIUS : bandY,
      dotY: lane === undefined ? frame.axisY : null,
      band:
        lane === undefined
          ? null
          : {
              x: start,
              y: bandY,
              width: Math.max(
                onAxis(event.end ?? event.year, window) - start,
                3,
              ),
            },
      tone: EVENT_TONES[chip.index % EVENT_TONES.length],
    }
  })
  return { frame, items }
}

/** The graduations: the year without its sign, and the era under it. */
export const axisTicks = (
  years: number[],
  window: YearWindow,
  locale: Locale,
): TimelineTick[] =>
  years.map((year) => ({
    key: `t${year}`,
    x: xOfYear(year, window),
    label: year === 0 ? TIMELINE_TEXT.origin[locale] : `${Math.abs(year)}`,
    era: year < 0 ? TIMELINE_TEXT.bce[locale] : '',
  }))

/**
 * The parts of the line an event can be placed in: one per round step, with a
 * short first or last part joined to its neighbour.
 */
export const placeSlots = (
  start: number,
  end: number,
  maxSlots: number,
): YearSlot[] => {
  const step = niceStep(end - start, maxSlots)
  const inner = tickYears({ from: start, to: end }, step).filter(
    (year) =>
      year - start >= step * MIN_SLOT_SHARE &&
      end - year >= step * MIN_SLOT_SHARE,
  )
  const bounds = [start, ...inner, end]
  return bounds
    .slice(0, -1)
    .map((from, index) => ({ from, to: bounds[index + 1] }))
}

/** The slot a year falls in; a graduation belongs to the slot on its right. */
export const slotOfYear = (slots: YearSlot[], year: number) => {
  const found = slots.findIndex((slot) => year >= slot.from && year < slot.to)
  if (found !== -1) return found
  return year < slots[0].from ? 0 : slots.length - 1
}

/** The distinct starting years, from the oldest. */
export const startYears = (events: TimelineEvent[]) =>
  [...new Set(events.map((event) => event.year))].sort((a, b) => a - b)

const indicesWhere = (
  events: TimelineEvent[],
  test: (event: TimelineEvent) => boolean,
) => events.flatMap((event, index) => (test(event) ? [index] : []))

/** The periods that last longest (several when they tie). */
export const longestPeriods = (events: TimelineEvent[]) => {
  const lengths = events.map((event) =>
    event.end === undefined ? -1 : yearsBetween(event.year, event.end),
  )
  const longest = Math.max(...lengths)
  return longest < 0
    ? []
    : lengths.flatMap((length, index) => (length === longest ? [index] : []))
}

const isCenturySubject = (event: TimelineEvent) =>
  event.end === undefined && event.year >= 1

export const isInCentury = (event: TimelineEvent, century: number) => {
  const [from, to] = centuryBounds(century)
  return (event.end ?? event.year) >= from && event.year <= to
}

/** The questions these events allow: no "longest period" without two periods. */
export const questKinds = (events: TimelineEvent[]): QuestKind[] =>
  QUEST_KINDS.filter((kind) => {
    if (kind === 'after' || kind === 'before')
      return startYears(events).length > 1
    if (kind === 'century') return events.some(isCenturySubject)
    if (kind === 'longest')
      return (
        indicesWhere(events, (event) => event.end !== undefined).length > 1 &&
        longestPeriods(events).length === 1
      )
    return true
  })

/** The question of a mission: always the same for the same events and number. */
export const questFor = (
  events: TimelineEvent[],
  mission: number,
): TimelineQuest => {
  const kinds = questKinds(events)
  const kind = kinds[mission % kinds.length]
  const random = seeded(hashString(`${kind}:${mission}:${events.length}`))
  const years = startYears(events)
  const startingIn = (year: number) =>
    indicesWhere(events, (event) => event.year === year)

  if (kind === 'latest')
    return {
      kind,
      answers: startingIn(years[years.length - 1]),
      subject: null,
      century: null,
    }
  if (kind === 'after' || kind === 'before') {
    const shift = kind === 'after' ? 1 : -1
    const at =
      kind === 'after'
        ? randomInt(random, 0, years.length - 2)
        : randomInt(random, 1, years.length - 1)
    return {
      kind,
      answers: startingIn(years[at + shift]),
      subject: startingIn(years[at])[0],
      century: null,
    }
  }
  if (kind === 'century') {
    const subject = pick(random, indicesWhere(events, isCenturySubject))
    const century = centuryOf(events[subject].year)
    return {
      kind,
      answers: indicesWhere(events, (event) => isInCentury(event, century)),
      subject: null,
      century,
    }
  }
  if (kind === 'longest')
    return {
      kind,
      answers: longestPeriods(events),
      subject: null,
      century: null,
    }
  return {
    kind: 'oldest',
    answers: startingIn(years[0]),
    subject: null,
    century: null,
  }
}

const yearsText = (count: number, locale: Locale) =>
  `${formatNumber(count, locale)}${NBSP}${
    TIMELINE_TEXT[count === 1 ? 'yearWord' : 'yearsWord'][locale]
  }`

const durationText = (event: TimelineEvent, locale: Locale) =>
  event.end === undefined
    ? ''
    : yearsText(yearsBetween(event.year, event.end), locale)

/** A graduation named in a sentence: the origin reads "l'an 1". */
const boundText = (year: number, locale: Locale) =>
  year === 0 ? tx(TIMELINE_TEXT.yearOne, locale) : formatYear(year, locale)

/** The question, the sentence for a right answer and the hint for a wrong one. */
export const questTexts = (
  quest: TimelineQuest,
  events: TimelineEvent[],
  picked: number | null,
  locale: Locale,
) => {
  const text = (key: TextKey) => tx(TIMELINE_TEXT[key], locale)
  const subject = quest.subject === null ? undefined : events[quest.subject]
  const [from, to] = centuryBounds(quest.century ?? 1)
  const shared = {
    subject: subject ? tx(subject.label, locale) : '',
    subjectDate: subject ? formatSpan(subject, locale) : '',
    century: quest.century === null ? '' : centuryName(quest.century, locale),
    from: formatYear(from, locale),
    to: formatYear(to, locale),
  }
  const describe = (event: TimelineEvent) => ({
    ...shared,
    label: tx(event.label, locale),
    date: formatSpan(event, locale),
    years: durationText(event, locale),
  })
  const isRight = picked !== null && quest.answers.includes(picked)
  const answer = events[isRight ? picked : quest.answers[0]]
  const tapped = picked === null ? undefined : events[picked]
  const hintKey = (event: TimelineEvent): TextKey => {
    if (quest.kind === 'longest')
      return event.end === undefined ? 'hintPoint' : 'hintShorter'
    if (quest.kind === 'century') return 'hintCentury'
    if (picked === quest.subject)
      return quest.kind === 'after' ? 'hintSubjectAfter' : 'hintSubjectBefore'
    return event.year > answer.year ? 'hintEarlier' : 'hintLater'
  }

  return {
    ask: fill(text(QUEST_ASK[quest.kind]), shared),
    done: fill(
      text(
        quest.kind === 'century' && answer.end !== undefined
          ? 'doneCenturyPeriod'
          : QUEST_DONE[quest.kind],
      ),
      describe(answer),
    ),
    hint:
      tapped && !isRight ? fill(text(hintKey(tapped)), describe(tapped)) : '',
  }
}

/** The events of the tray, shuffled, never in the order of their dates. */
export const trayOrder = (events: TimelineEvent[], mission: number) =>
  scramble(
    events
      .map((_event, index) => index)
      .sort((a, b) => events[a].year - events[b].year || a - b),
    hashString(`tray:${mission}:${events.length}`),
  )

/** The event being placed: the one chosen in the tray, or the first one left. */
export const currentPick = (state: TimelineState, order: number[]) => {
  const left = order.filter((index) => !state.placed.includes(index))
  return state.picked !== null && left.includes(state.picked)
    ? state.picked
    : (left[0] ?? null)
}

const roundOf = (mission: number) => PLACE_ROUNDS[mission % PLACE_ROUNDS.length]

/** A tap on a part of the line: the event lands there, or the part is marked. */
export const placeAt = (
  spec: TimelineSpec,
  state: TimelineState,
  slot: number,
): TimelineState => {
  const slots = placeSlots(
    spec.start,
    spec.end,
    roundOf(state.mission).maxSlots,
  )
  const current = currentPick(state, trayOrder(spec.events, state.mission))
  if (current === null) return state
  return slotOfYear(slots, spec.events[current].year) === slot
    ? {
        ...state,
        placed: [...state.placed, current],
        picked: null,
        missed: null,
      }
    : { ...state, missed: slot }
}

/** One step of zoom; zooming in centres the window on the chosen event. */
export const zoomBy = (
  spec: TimelineSpec,
  state: TimelineState,
  change: number,
): TimelineState => {
  const event = state.picked === null ? undefined : spec.events[state.picked]
  return {
    ...state,
    zoom: clamp(state.zoom + change, 0, maxZoom(spec.start, spec.end)),
    center: change > 0 && event ? eventMiddle(event) : state.center,
  }
}

export const initialTimeline = (): TimelineState => ({
  mission: 0,
  zoom: 0,
  center: null,
  picked: null,
  placed: [],
  missed: null,
})

const nextMission = (state: TimelineState): TimelineState => ({
  ...state,
  mission: state.mission + 1,
  picked: null,
  placed: [],
  missed: null,
})

const axisOf = (y: number) => ({
  x1: LINE_PAD - 10,
  x2: LINE_WIDTH - LINE_PAD + 6,
  y,
  head: `${LINE_WIDTH - LINE_PAD + 5},${y - 5} ${LINE_WIDTH - LINE_PAD + 15},${y} ${LINE_WIDTH - LINE_PAD + 5},${y + 5}`,
  tickY: y + 6,
  labelY: y + 18,
  eraY: y + 27,
})

const buildExplorer = (
  spec: TimelineSpec,
  state: TimelineState,
  locale: Locale,
  update: TimelineUpdate,
): TimelineView => {
  const text = (key: TextKey) => tx(TIMELINE_TEXT[key], locale)
  const top = maxZoom(spec.start, spec.end)
  const zoom = clamp(state.zoom, 0, top)
  const window = yearWindow(spec.start, spec.end, zoom, state.center)
  const span = window.to - window.from
  const room = spec.end - spec.start - span
  const width = LINE_WIDTH - 2 * LINE_PAD
  const { frame, items } = timelineItems(spec.events, window, locale, true)
  const quest = questFor(spec.events, state.mission)
  const picked =
    state.picked !== null && spec.events[state.picked] ? state.picked : null
  const event = picked === null ? undefined : spec.events[picked]
  const isDone = picked !== null && quest.answers.includes(picked)
  const texts = questTexts(quest, spec.events, picked, locale)
  const stats: StatItem[] = [
    ...(event
      ? [
          {
            id: 'date',
            label: text('statDate'),
            value: formatSpan(event, locale),
            tone: 'accent' as const,
          },
          event.end === undefined
            ? {
                id: 'century',
                label: text('statCentury'),
                value: centuryName(centuryOf(event.year), locale),
              }
            : {
                id: 'length',
                label: text('statLength'),
                value: durationText(event, locale),
              },
        ]
      : []),
    {
      id: 'shown',
      label: text('statShown'),
      value: yearsText(Math.round(span), locale),
      hint: fill(text('fromTo'), {
        from: boundText(Math.round(window.from), locale),
        to: boundText(Math.round(window.to), locale),
      }),
    },
  ]

  return {
    viewBox: `0 0 ${LINE_WIDTH} ${frame.height}`,
    axis: axisOf(frame.axisY),
    ticks: axisTicks(
      tickYears(window, niceStep(span, MAX_TICKS)),
      window,
      locale,
    ),
    items: items.map((item) => ({
      ...item,
      state: item.index !== picked ? 'idle' : isDone ? 'right' : 'picked',
      onPick: () => update((current) => ({ ...current, picked: item.index })),
    })),
    slots: [],
    focus: items.flatMap((item) =>
      item.index === picked
        ? [{ x: item.anchorX, top: item.leaderTop, bottom: item.leaderBottom }]
        : [],
    )[0],
    map: {
      x: LINE_PAD,
      y: frame.axisY + TICK_ZONE,
      width,
      windowX:
        LINE_PAD +
        ((window.from - spec.start) / (spec.end - spec.start || 1)) * width,
      windowWidth: width / (ZOOMS[zoom] ?? 1),
      marks: spec.events.map((item, index) => ({
        key: `m${index}`,
        x: xOfYear(item.year, { from: spec.start, to: spec.end }),
        y: frame.axisY + TICK_ZONE + MAP_HEIGHT / 2,
      })),
    },
    tray: [],
    trayLabel: '',
    zoom:
      top === 0
        ? null
        : {
            label: text('zoom'),
            display: `×${NBSP}${ZOOMS[zoom]}`,
            canDecrease: zoom > 0,
            canIncrease: zoom < top,
            onDecrease: () => update((current) => zoomBy(spec, current, -1)),
            onIncrease: () => update((current) => zoomBy(spec, current, 1)),
          },
    pan:
      zoom === 0
        ? null
        : {
            label: text('pan'),
            display: `${formatYear(Math.round(window.from), locale)} → ${formatYear(Math.round(window.to), locale)}`,
            value:
              room <= 0
                ? 0
                : Math.round(((window.from - spec.start) / room) * 100),
            min: 0,
            max: 100,
            step: 1,
            onChange: (value: SliderValue) => {
              const share = firstValue(value) / 100
              update((current) => ({
                ...current,
                center: spec.start + room * share + span / 2,
              }))
            },
          },
    panel: event
      ? {
          title: tx(event.label, locale),
          date:
            event.end === undefined
              ? formatSpan(event, locale)
              : `${formatSpan(event, locale)} · ${durationText(event, locale)}`,
          detail: event.detail ? tx(event.detail, locale) : '',
        }
      : null,
    panelHint: text('panelHint'),
    mission: {
      text: picked === null ? texts.ask : `${texts.ask} ${texts.hint}`,
      doneText: texts.done,
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats,
    reading: `${text('readExplore')}${spec.start < 0 ? ` ${text('readBce')}` : ''}`,
  }
}

const buildPlacer = (
  spec: TimelineSpec,
  state: TimelineState,
  locale: Locale,
  update: TimelineUpdate,
): TimelineView => {
  const text = (key: TextKey) => tx(TIMELINE_TEXT[key], locale)
  const round = roundOf(state.mission)
  const window = { from: spec.start, to: spec.end }
  const slots = placeSlots(spec.start, spec.end, round.maxSlots)
  const order = trayOrder(spec.events, state.mission)
  const current = currentPick(state, order)
  const event = current === null ? undefined : spec.events[current]
  const missed = state.missed === null ? undefined : slots[state.missed]
  const { frame, items } = timelineItems(spec.events, window, locale, false)
  const lastPlaced = state.placed[state.placed.length - 1]
  const isDone = current === null
  const askKey: TextKey = round.showsDates
    ? event?.end === undefined
      ? 'placeDated'
      : 'placeDatedPeriod'
    : event?.end === undefined
      ? 'placeBlind'
      : 'placeBlindPeriod'
  const names = {
    label: event ? tx(event.label, locale) : '',
    date: event ? formatSpan(event, locale) : '',
    from: missed ? boundText(missed.from, locale) : '',
    to: missed ? boundText(missed.to, locale) : '',
    count: spec.events.length,
  }
  const slotTop = FRAME_TOP - 2

  return {
    viewBox: `0 0 ${LINE_WIDTH} ${frame.height}`,
    axis: axisOf(frame.axisY),
    ticks: axisTicks(
      [slots[0].from, ...slots.map((slot) => slot.to)],
      window,
      locale,
    ),
    items: items.flatMap((item) =>
      state.placed.includes(item.index)
        ? [
            {
              ...item,
              state: item.index === lastPlaced ? 'right' : 'idle',
            } satisfies TimelineItem,
          ]
        : [],
    ),
    slots: slots.map((slot, index) => ({
      key: `s${index}`,
      x: xOfYear(slot.from, window),
      y: slotTop,
      width: xOfYear(slot.to, window) - xOfYear(slot.from, window),
      height: frame.axisY + 6 - slotTop,
      tone:
        state.missed === index
          ? SLOT_STYLES.missed
          : index % 2 === 0
            ? SLOT_STYLES.even
            : SLOT_STYLES.odd,
      ariaLabel: fill(text('fromTo'), {
        from: boundText(slot.from, locale),
        to: boundText(slot.to, locale),
      }),
      onPick: () => update((latest) => placeAt(spec, latest, index)),
    })),
    focus: undefined,
    map: null,
    tray: order.flatMap((index) =>
      state.placed.includes(index)
        ? []
        : [
            {
              key: `c${index}`,
              label: tx(spec.events[index].label, locale),
              date: round.showsDates
                ? formatSpan(spec.events[index], locale)
                : '',
              state:
                index === current ? ('checked' as const) : ('idle' as const),
              isPicked: index === current,
              onPick: () =>
                update((latest) => ({
                  ...latest,
                  picked: index,
                  missed: null,
                })),
            },
          ],
    ),
    trayLabel: text('tray'),
    zoom: null,
    pan: null,
    panel: null,
    panelHint: '',
    mission: {
      text:
        event && missed
          ? fill(
              text(event.year < missed.from ? 'placeEarlier' : 'placeLater'),
              names,
            )
          : fill(text(askKey), names),
      doneText: fill(text('placeDone'), names),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats: [
      {
        id: 'placed',
        label: text('statPlaced'),
        value: `${state.placed.length} / ${spec.events.length}`,
        tone: isDone ? 'good' : 'accent',
      },
      {
        id: 'step',
        label: text('statStep'),
        value: yearsText(
          niceStep(spec.end - spec.start, round.maxSlots),
          locale,
        ),
      },
    ],
    reading: `${text('readPlace')}${spec.start < 0 ? ` ${text('readBce')}` : ''}`,
  }
}

/**
 * Everything the time line draws, for one mode, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildTimeline = (
  spec: TimelineSpec,
  state: TimelineState,
  locale: Locale,
  update: TimelineUpdate,
): TimelineView =>
  spec.mode === 'placer'
    ? buildPlacer(spec, state, locale, update)
    : buildExplorer(spec, state, locale, update)
