import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import { formatMinutes } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ARC_LABEL_MIN_WIDTH,
  ARC_MAX_HEIGHT,
  BEFORE_WORDS,
  CAP_RADIUS,
  CLOCK_LAYOUTS,
  CLOCK_STAGE,
  CLOCK_TEXT,
  DAY,
  DAY_PARTS,
  DAY_PERIODS,
  DURATION_CAPTION,
  DURATION_MISSIONS,
  DURATION_VALUE,
  ENGLISH_MISSIONS,
  ENGLISH_SHARP_PERIODS,
  FACE_RADIUS,
  FRENCH_HALF_AFTER_NOON,
  GRIP_RADIUS,
  HALF_DAY,
  HAND_GRIP_START,
  HAND_LENGTH,
  HAND_WIDTH,
  HOUR_WORDS,
  JUMPS,
  KEY_STEPS,
  KNOB_RADIUS,
  LINE_LEFT,
  LINE_MARK_REACH,
  LINE_MAX_LABELS,
  LINE_RIGHT,
  LINE_Y,
  MINUTE_LABEL_MIN_SCALE,
  MINUTE_LABEL_RADIUS,
  MINUTE_LABEL_SIZE,
  MINUTE_STEP,
  MINUTE_WORDS,
  NUMBER_RADIUS,
  NUMBER_SIZE,
  PERIOD_FOLLOWS_NAMED_HOUR,
  READ_MISSIONS,
  SIDE_LABEL_OFFSET,
  SIDE_LABEL_SIZE,
  START_TIME,
  TICK_HOUR_INNER,
  TICK_MINUTE_INNER,
  TICK_OUTER,
  TIME_PATTERNS,
} from '@/lib/labs/clock/constants'
import type {
  ClockFaceView,
  ClockKey,
  ClockLanguage,
  ClockLayout,
  ClockPointer,
  ClockState,
  ClockView,
  FaceGeometry,
  FaceLabel,
  HandName,
  HandView,
  SvgPoint,
  TimelineArc,
} from '@/lib/labs/clock/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { shuffle } from '@/lib/random/utils'

type Update = (change: (current: ClockState) => ClockState) => void
type HandControls = Pick<
  HandView,
  'slider' | 'onDown' | 'onMove' | 'onUp' | 'onKey'
>

const NBSP = String.fromCharCode(160)
const HANDS: HandName[] = ['hour', 'minute']

const mod = (value: number, size: number) => ((value % size) + size) % size

/** Two decimals: the same text on the server and in every browser. */
const round = (value: number) => Math.round(value * 100) / 100

const pad = (value: number) => String(value).padStart(2, '0')

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** The number the hour hand points at: 12 at noon and at midnight. */
const dialHour = (hour: number) => (mod(hour, 12) === 0 ? 12 : mod(hour, 12))

/** English when the lesson asks for it, otherwise the language of the edition. */
export const clockLanguage = (
  spec: LabSpecOf<'clock'>,
  locale: Locale,
): ClockLanguage => (spec.language === 'en' ? 'en' : locale)

/** "15 h 05" in French, "15:05" elsewhere, on 24 hours. */
export const formatClock = (total: number, language: ClockLanguage) => {
  const time = mod(total, DAY)
  const hour = Math.floor(time / 60)
  const minute = pad(time % 60)
  return language === 'fr'
    ? `${hour}${NBSP}h${NBSP}${minute}`
    : `${hour}:${minute}`
}

/** "08:05": what a digital clock shows. */
export const digitalClock = (total: number) => {
  const time = mod(total, DAY)
  return `${pad(Math.floor(time / 60))}:${pad(time % 60)}`
}

const hourWords = (hour: number, language: ClockLanguage) => {
  const day = mod(hour, 24)
  if (language !== 'fr') return HOUR_WORDS[language][day % 12]
  return HOUR_WORDS.fr[day === 12 ? 12 : day % 12]
}

/**
 * The time as it is said on a clock face, for every five-minute step:
 * "trois heures et quart", "las cuatro menos veinte", "a quarter to five".
 * Any other minute falls back to digits.
 */
export const timeWords = (total: number, language: ClockLanguage) => {
  const time = mod(total, DAY)
  const hour = Math.floor(time / 60)
  const minute = time % 60
  const patterns = TIME_PATTERNS[language]
  const here = hourWords(hour, language)
  const next = hourWords(hour + 1, language)
  if (minute === 0) return fill(patterns.sharp, { h: here })
  if (minute === 15) return fill(patterns.quarterPast, { h: here })
  if (minute === 30)
    return fill(
      language === 'fr' && hour % 12 === 0
        ? FRENCH_HALF_AFTER_NOON
        : patterns.half,
      { h: here },
    )
  if (minute === 45) return fill(patterns.quarterTo, { h: next })
  const words = MINUTE_WORDS[language][minute < 30 ? minute : 60 - minute]
  if (words === undefined) return formatClock(time, language)
  return minute < 30
    ? fill(patterns.past, { h: here, m: words })
    : fill(patterns.to, { h: next, m: words })
}

/** "du matin", "de la tarde", "in the evening": what tells 3 o'clock from 15 o'clock. */
export const dayPeriod = (total: number, language: ClockLanguage) => {
  const time = mod(total, DAY)
  if (language === 'en' && time in ENGLISH_SHARP_PERIODS)
    return ENGLISH_SHARP_PERIODS[time]
  const hour = Math.floor(time / 60)
  const named =
    PERIOD_FOLLOWS_NAMED_HOUR[language] && time % 60 > 30 ? hour + 1 : hour
  return DAY_PERIODS[language][named % 24]
}

/** Degrees clockwise from 12. Not wrapped: one more hour is 360 more degrees for the long hand. */
export const handAngles = (total: number): Record<HandName, number> => ({
  hour: total * 0.5,
  minute: total * 6,
})

/** The angle of a point seen from the centre, clockwise from 12, from 0 to 360. */
export const pointAngle = (x: number, y: number, cx: number, cy: number) =>
  mod((Math.atan2(x - cx, cy - y) * 180) / Math.PI, 360)

/** The long hand follows the finger by steps of five minutes and carries the hour with it. */
export const dragMinuteHand = (total: number, angle: number) => {
  const minute = mod(Math.round(angle / 30) * MINUTE_STEP, 60)
  const change = mod(minute - mod(total, 60) + 30, 60) - 30
  return total + change
}

/** The short hand jumps from hour to hour and keeps the minutes; past 12 it changes half of the day. */
export const dragHourHand = (total: number, angle: number) => {
  const hour = mod(Math.round((angle - mod(total, 60) * 0.5) / 30), 12)
  const change = mod(hour - mod(Math.floor(total / 60), 12) + 6, 12) - 6
  return total + change * 60
}

/** A pointer position in the units of the drawing. */
export const svgPoint = (
  event: ClockPointer,
  width: number,
  height: number,
): SvgPoint | null => {
  const box = event.currentTarget.ownerSVGElement?.getBoundingClientRect()
  if (!box || box.width === 0 || box.height === 0) return null
  return {
    x: ((event.clientX - box.left) / box.width) * width,
    y: ((event.clientY - box.top) / box.height) * height,
  }
}

/** The point at `radius` from the centre, `degrees` clockwise from 12. */
export const polar = (
  cx: number,
  cy: number,
  radius: number,
  degrees: number,
): SvgPoint => ({
  x: round(cx + radius * Math.sin((degrees * Math.PI) / 180)),
  y: round(cy - radius * Math.cos((degrees * Math.PI) / 180)),
})

/** The dial: sixty ticks, the twelve hours and, when there is room, the minutes by fives. */
export const clockFace = (
  cx: number,
  cy: number,
  scale: number,
): FaceGeometry => ({
  cx,
  cy,
  radius: FACE_RADIUS * scale,
  ticks: Array.from({ length: 60 }, (_unused, index) => {
    const isHour = index % 5 === 0
    const inner = polar(
      cx,
      cy,
      (isHour ? TICK_HOUR_INNER : TICK_MINUTE_INNER) * scale,
      index * 6,
    )
    const outer = polar(cx, cy, TICK_OUTER * scale, index * 6)
    return {
      key: `t${index}`,
      x1: inner.x,
      y1: inner.y,
      x2: outer.x,
      y2: outer.y,
      isHour,
    }
  }),
  numbers: Array.from({ length: 12 }, (_unused, index) => ({
    key: `n${index + 1}`,
    ...polar(cx, cy, NUMBER_RADIUS * scale, (index + 1) * 30),
    text: String(index + 1),
  })),
  minutes:
    scale < MINUTE_LABEL_MIN_SCALE
      ? []
      : Array.from({ length: 12 }, (_unused, index) => ({
          key: `m${index * 5}`,
          ...polar(cx, cy, MINUTE_LABEL_RADIUS * scale, index * 30),
          text: String(index * 5),
        })),
  numberSize: round(NUMBER_SIZE * scale),
  minuteSize: round(MINUTE_LABEL_SIZE * scale),
})

/** The same time of day, written as the unwrapped total closest to `current`. */
export const nearestTotal = (current: number, time: number) => {
  const base = current - mod(current, DAY) + mod(time, DAY)
  return [base - DAY, base, base + DAY].reduce((best, candidate) =>
    Math.abs(candidate - current) < Math.abs(best - current) ? candidate : best,
  )
}

/**
 * Four times to choose from, the right one included. The wrong ones are the
 * usual slips: hands swapped, the next hour, minutes mirrored, the afternoon
 * read as the morning.
 */
export const readChoices = (
  time: number,
  as: 'digits' | 'words',
  language: ClockLanguage,
) => {
  const hour = Math.floor(time / 60)
  const minute = time % 60
  const half = time >= HALF_DAY ? HALF_DAY : 0
  const label = (value: number) =>
    as === 'digits' ? String(value) : timeWords(value, language)
  const candidates = [
    ...(as === 'digits' && time >= HALF_DAY + 60 ? [time - HALF_DAY] : []),
    half + ((minute / 5) % 12) * 60 + (hour % 12) * 5,
    time + (minute > 30 ? 60 : -60),
    hour * 60 + mod(60 - minute, 60),
    hour * 60 + mod(minute + 30, 60),
    time + 120,
    time + 180,
  ].map((value) => mod(value, DAY))
  const wrong = candidates.reduce<number[]>(
    (kept, value) =>
      kept.length < 3 &&
      [time, ...kept].every((other) => label(other) !== label(value))
        ? [...kept, value]
        : kept,
    [],
  )
  return shuffle([time, ...wrong], time + 11)
}

/** The hours the time line covers: from the hour before the start to the hour after the end. */
export const timelineRange = (start: number, end: number) => ({
  from: Math.floor(start / 60) * 60,
  to: (Math.floor(end / 60) + 1) * 60,
})

export const timelineX = (time: number, range: { from: number; to: number }) =>
  round(
    LINE_LEFT +
      ((time - range.from) / (range.to - range.from)) *
        (LINE_RIGHT - LINE_LEFT),
  )

/** A jump drawn as an arch over the line; wide jumps carry their length. */
export const jumpArc = (
  key: string,
  from: number,
  to: number,
  text: string,
): TimelineArc => {
  const width = to - from
  const height = Math.min(ARC_MAX_HEIGHT, 12 + width * 0.3)
  const middle = round((from + to) / 2)
  return {
    key,
    path: `M ${from} ${LINE_Y} Q ${middle} ${round(LINE_Y - 2 * height)} ${to} ${LINE_Y}`,
    labelX: middle,
    labelY: round(LINE_Y - height - 5),
    text: width >= ARC_LABEL_MIN_WIDTH ? text : '',
  }
}

/** The small ticks between the hours: closer together when the line covers fewer hours. */
export const timelineTicks = (range: { from: number; to: number }) => {
  const span = range.to - range.from
  const step = span <= 240 ? 5 : span <= 480 ? 15 : 30
  return Array.from({ length: span / step - 1 }, (_unused, index) => {
    const time = range.from + (index + 1) * step
    return { time, isHalf: time % 30 === 0 }
  }).filter((tick) => tick.time % 60 !== 0)
}

const blank = (mission: number, total: number): ClockState => ({
  mission,
  total,
  dragging: null,
  touched: false,
  glide: false,
  picked: null,
  jumps: [],
})

/** The state a challenge starts in: hands at noon to set a time, or on the time to read. */
const startMission = (
  spec: LabSpecOf<'clock'>,
  mission: number,
  from: number,
): ClockState => {
  if (spec.mode === 'duree') return blank(mission, 0)
  const missions = spec.language === 'en' ? ENGLISH_MISSIONS : READ_MISSIONS
  const { kind, time } = missions[mission % missions.length]
  return blank(mission, nearestTotal(from, kind === 'read' ? time : START_TIME))
}

export const initialClock = (spec: LabSpecOf<'clock'>): ClockState =>
  startMission(spec, 0, START_TIME)

const moveHand = (
  current: ClockState,
  name: HandName,
  angle: number,
): ClockState => {
  const total =
    name === 'minute'
      ? dragMinuteHand(current.total, angle)
      : dragHourHand(current.total, angle)
  return total === current.total
    ? current
    : { ...current, total, touched: true }
}

/** What makes a hand follow a finger, a mouse or the arrow keys. */
const handControls = (
  name: HandName,
  layout: ClockLayout,
  slider: HandView['slider'],
  update: Update,
): HandControls => ({
  slider,
  onDown: (event: ClockPointer) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    update((current) => ({ ...current, dragging: name, glide: false }))
  },
  onMove: (event: ClockPointer) => {
    const point = svgPoint(event, layout.width, layout.height)
    if (!point) return
    const angle = pointAngle(point.x, point.y, layout.cx, layout.cy)
    update((current) =>
      current.dragging === name ? moveHand(current, name, angle) : current,
    )
  },
  onUp: () =>
    update((current) =>
      current.dragging === null ? current : { ...current, dragging: null },
    ),
  onKey: (event: ClockKey) => {
    const step = KEY_STEPS[event.key]
    if (!step) return
    event.preventDefault()
    update((current) => ({
      ...current,
      total: current.total + step * (name === 'hour' ? 60 : MINUTE_STEP),
      touched: true,
      glide: true,
    }))
  },
})

const faceView = (
  layout: ClockLayout,
  total: number,
  isGliding: boolean,
  controls: Partial<Record<HandName, HandControls>>,
  sides: FaceLabel[],
): ClockFaceView => {
  const { cx, cy, scale } = layout
  const angles = handAngles(total)
  return {
    ...clockFace(cx, cy, scale),
    origin: `${cx}px ${cy}px`,
    hands: HANDS.map((name) => ({
      name,
      angle: angles[name],
      tipY: round(cy - HAND_LENGTH[name] * scale),
      gripY: round(cy - HAND_GRIP_START[name] * scale),
      width: round(HAND_WIDTH[name] * scale),
      ...controls[name],
    })),
    sides,
    sideSize: round(SIDE_LABEL_SIZE * scale),
    knob: round(KNOB_RADIUS * scale),
    grip: round(GRIP_RADIUS * scale),
    cap: round(CAP_RADIUS * scale),
    strokeScale: scale,
    isGliding,
  }
}

const displayView = (
  layout: ClockLayout,
  total: number,
  isKnown: boolean,
  notes: ClockView['display']['notes'],
): ClockView['display'] => {
  const time = mod(total, DAY)
  const { display, icon } = layout
  return {
    ...display,
    textX: display.x + display.width / 2,
    textY: display.y + display.height / 2 + 1,
    text: isKnown ? digitalClock(time) : '--:--',
    icon: time >= 360 && time < 1080 ? 'sun' : 'moon',
    iconTransform: `translate(${icon.x} ${icon.y})`,
    notes,
  }
}

const buildReading = (
  spec: LabSpecOf<'clock'>,
  state: ClockState,
  locale: Locale,
  update: Update,
): ClockView => {
  const text = (key: keyof typeof CLOCK_TEXT) => tx(CLOCK_TEXT[key], locale)
  const language = clockLanguage(spec, locale)
  const layout = CLOCK_LAYOUTS.lire
  const missions = language === 'en' ? ENGLISH_MISSIONS : READ_MISSIONS
  const mission = missions[state.mission % missions.length]
  const now = mod(state.total, DAY)
  const hour = Math.floor(now / 60)
  const minute = now % 60
  const isRead = mission.kind === 'read'
  const isDone = isRead
    ? state.picked === mission.time
    : mission.as === 'digits'
      ? now === mission.time
      : timeWords(now, language) === timeWords(mission.time, language)
  const isKnown = !isRead || isDone

  const part = DAY_PARTS.find((item) => mission.time >= item.from)
  const question = isRead
    ? mission.as === 'digits'
      ? fill(text('readDigits'), { part: part ? text(part.key) : '' })
      : text(language === 'en' ? 'readEnglish' : 'readWords')
    : mission.as === 'digits'
      ? fill(text('setDigits'), { time: formatClock(mission.time, locale) })
      : fill(text('setWords'), { time: timeWords(mission.time, language) })

  const minuteOk = minute === mission.time % 60
  const hourOk = hour % 12 === Math.floor(mission.time / 60) % 12
  const isOneHourLate =
    mission.as === 'words' &&
    mission.time % 60 > 30 &&
    mod(now - mission.time, HALF_DAY) === 60
  const setHint = !state.touched
    ? ''
    : minuteOk && hourOk
      ? fill(text('hintHalf'), { now: formatClock(now, locale) })
      : isOneHourLate
        ? fill(text('hintBefore'), { word: BEFORE_WORDS[language] })
        : minuteOk
          ? text('hintMinuteOk')
          : hourOk
            ? text('hintHourOk')
            : ''
  const readHint =
    state.picked === null
      ? ''
      : [
          minute === 0
            ? fill(text('readHintSharp'), { hour: dialHour(hour) })
            : fill(text('readHintBetween'), {
                hour: dialHour(hour),
                next: dialHour(hour + 1),
                number: minute / 5,
                minutes: minute,
              }),
          mission.as === 'digits'
            ? now >= HALF_DAY + 60
              ? text('readHintAfternoon')
              : ''
            : language === 'en'
              ? minute === 0
                ? ''
                : text(minute <= 30 ? 'readHintPast' : 'readHintTo')
              : minute > 30
                ? text('readHintMinus')
                : '',
        ]
          .filter((sentence) => sentence !== '')
          .join(' ')
  const hint = isRead ? readHint : setHint

  const step = (minutes: number) => () =>
    update((current) => ({
      ...current,
      total: current.total + minutes,
      touched: true,
      glide: true,
    }))
  const sliders: Record<HandName, HandView['slider']> = {
    hour: {
      role: 'slider',
      tabIndex: 0,
      'aria-label': text('hourHand'),
      'aria-valuemin': 0,
      'aria-valuemax': 23,
      'aria-valuenow': hour,
      'aria-valuetext': formatClock(now, locale),
    },
    minute: {
      role: 'slider',
      tabIndex: 0,
      'aria-label': text('minuteHand'),
      'aria-valuemin': 0,
      'aria-valuemax': 55,
      'aria-valuenow': minute,
      'aria-valuetext': formatClock(now, locale),
    },
  }
  const sides: FaceLabel[] =
    language === 'en'
      ? [
          {
            key: 'past',
            x: layout.cx + SIDE_LABEL_OFFSET.x,
            y: layout.cy + SIDE_LABEL_OFFSET.y,
            text: 'past',
          },
          {
            key: 'to',
            x: layout.cx - SIDE_LABEL_OFFSET.x,
            y: layout.cy + SIDE_LABEL_OFFSET.y,
            text: 'to',
          },
        ]
      : []
  const names = {
    digits: formatClock(now, locale),
    words: timeWords(now, language),
  }

  return {
    viewBox: `0 0 ${layout.width} ${layout.height}`,
    stageClass: isRead ? CLOCK_STAGE.lire : CLOCK_STAGE.drag,
    face: faceView(
      layout,
      state.total,
      state.glide,
      isRead
        ? {}
        : {
            hour: handControls('hour', layout, sliders.hour, update),
            minute: handControls('minute', layout, sliders.minute, update),
          },
      sides,
    ),
    display: displayView(layout, state.total, isKnown, []),
    line: null,
    words: {
      text: isKnown ? timeWords(now, language) : text('unknown'),
      period: isKnown ? dayPeriod(now, language) : '',
      isKnown,
    },
    controls: {
      choices: isRead
        ? readChoices(mission.time, mission.as, language).map((value) => ({
            key: `c${value}`,
            label:
              mission.as === 'digits'
                ? formatClock(value, locale)
                : timeWords(value, language),
            state:
              state.picked !== value
                ? 'idle'
                : value === mission.time
                  ? 'right'
                  : 'wrong',
            onPick: () => update((current) => ({ ...current, picked: value })),
          }))
        : [],
      steppers: isRead
        ? []
        : [
            {
              key: 'hours',
              label: text('hours'),
              display: String(hour),
              onDecrease: step(-60),
              onIncrease: step(60),
            },
            {
              key: 'minutes',
              label: text('minutes'),
              display: pad(minute),
              onDecrease: step(-MINUTE_STEP),
              onIncrease: step(MINUTE_STEP),
            },
          ],
      half: isRead
        ? null
        : {
            label: text('half'),
            options: [
              { value: 'am', label: text('beforeNoon') },
              { value: 'pm', label: text('afterNoon') },
            ],
            value: now < HALF_DAY ? 'am' : 'pm',
            onChange: (next) =>
              update((current) => {
                const before = mod(current.total, DAY) < HALF_DAY ? 'am' : 'pm'
                const after = pickedValue(next, before, ['am', 'pm'] as const)
                return after === before
                  ? current
                  : {
                      ...current,
                      total:
                        current.total + (after === 'pm' ? HALF_DAY : -HALF_DAY),
                      touched: true,
                      glide: false,
                    }
              }),
          },
      jumps: [],
      undo: null,
    },
    mission: {
      text: hint === '' ? question : `${question} ${hint}`,
      doneText: fill(text(isRead ? 'doneRead' : 'doneSet'), names),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () =>
        update((current) =>
          startMission(spec, current.mission + 1, current.total),
        ),
    },
    stats: [],
    reading: text(language === 'en' ? 'readEnglish24' : 'readLire'),
  }
}

const buildDuration = (
  spec: LabSpecOf<'clock'>,
  state: ClockState,
  locale: Locale,
  update: Update,
): ClockView => {
  const text = (key: keyof typeof CLOCK_TEXT) => tx(CLOCK_TEXT[key], locale)
  const layout = CLOCK_LAYOUTS.duree
  const mission = DURATION_MISSIONS[state.mission % DURATION_MISSIONS.length]
  const elapsed = state.jumps.reduce((sum, jump) => sum + jump, 0)
  const now = mission.start + elapsed
  const range = timelineRange(mission.start, mission.end)
  const lineState =
    now === mission.end ? 'done' : now > mission.end ? 'over' : 'under'
  const canJump = (minutes: number) =>
    lineState === 'under' && now + minutes <= range.to
  const jump = (minutes: number) => () =>
    update((current) => ({
      ...current,
      jumps: [...current.jumps, minutes],
      glide: true,
    }))

  const names = {
    start: formatClock(mission.start, locale),
    end: formatClock(mission.end, locale),
    now: formatClock(now, locale),
    total: formatMinutes(elapsed),
    sum: state.jumps.map((minutes) => formatMinutes(minutes)).join(' + '),
  }
  const story = fill(tx(mission.story, locale), names)
  const hourCount = (range.to - range.from) / 60 + 1
  const starts = state.jumps.map(
    (_jump, index) =>
      mission.start +
      state.jumps.slice(0, index).reduce((sum, value) => sum + value, 0),
  )
  const startX = timelineX(mission.start, range)
  const endX = timelineX(mission.end, range)

  const stats: StatItem[] = [
    { id: 'start', label: text('start'), value: names.start },
    { id: 'end', label: text('end'), value: names.end },
    {
      id: 'reached',
      label: text('reached'),
      value: names.now,
      tone:
        lineState === 'done' ? 'good' : lineState === 'over' ? 'bad' : 'accent',
    },
    { id: 'duration', label: text('duration'), value: names.total },
  ]

  return {
    viewBox: `0 0 ${layout.width} ${layout.height}`,
    stageClass: CLOCK_STAGE.duree,
    face: faceView(layout, now, state.glide, {}, []),
    display: displayView(layout, now, true, [
      {
        key: 'caption',
        ...DURATION_CAPTION,
        text: text('duration'),
        tone: 'caption',
      },
      { key: 'value', ...DURATION_VALUE, text: names.total, tone: 'value' },
    ]),
    line: {
      left: LINE_LEFT,
      right: LINE_RIGHT,
      reach: Math.min(
        LINE_MARK_REACH,
        (LINE_RIGHT - LINE_LEFT) / (hourCount - 1) / 2 - 1,
      ),
      ticks: timelineTicks(range).map((tick) => ({
        key: `k${tick.time}`,
        x: timelineX(tick.time, range),
        isHalf: tick.isHalf,
      })),
      marks: Array.from({ length: hourCount }, (_unused, index) => {
        const time = range.from + index * 60
        return {
          key: `h${time}`,
          x: timelineX(time, range),
          text: `${mod(time, DAY) / 60}${NBSP}h`,
          isLabelled: hourCount <= LINE_MAX_LABELS || index % 2 === 0,
          label: fill(text('jumpTo'), { time: formatClock(time, locale) }),
          onPick:
            time > now && canJump(time - now) ? jump(time - now) : undefined,
        }
      }),
      arcs: state.jumps.map((minutes, index) =>
        jumpArc(
          `a${index}`,
          timelineX(starts[index], range),
          timelineX(starts[index] + minutes, range),
          formatMinutes(minutes),
        ),
      ),
      start: { x: startX, textX: startX - 4, text: names.start, anchor: 'end' },
      end: { x: endX, textX: endX + 4, text: names.end, anchor: 'start' },
      x: timelineX(now, range),
      state: lineState,
    },
    words: null,
    controls: {
      choices: [],
      steppers: [],
      half: null,
      jumps: JUMPS.map((minutes) => ({
        key: `j${minutes}`,
        label: `+${NBSP}${formatMinutes(minutes)}`,
        isDisabled: !canJump(minutes),
        onPress: jump(minutes),
      })),
      undo: {
        key: 'undo',
        label: text('undo'),
        isDisabled: state.jumps.length === 0,
        onPress: () =>
          update((current) => ({
            ...current,
            jumps: current.jumps.slice(0, -1),
            glide: true,
          })),
      },
    },
    mission: {
      text:
        lineState === 'over'
          ? `${story} ${fill(text('durationOver'), names)}`
          : `${story} ${text('durationAsk')}`,
      doneText:
        state.jumps.length > 1 && state.jumps.length <= 6
          ? `${fill(text('durationDone'), names)} ${fill(text('durationSum'), names)}`
          : fill(text('durationDone'), names),
      isDone: lineState === 'done',
      nextLabel: text(lineState === 'done' ? 'next' : 'skip'),
      onNext: () =>
        update((current) => startMission(spec, current.mission + 1, 0)),
    },
    stats,
    reading: text('readDuree'),
  }
}

/**
 * Everything the clock draws, for one mode, one state and one language, with
 * the handlers bound to `update`.
 */
export const buildClock = (
  spec: LabSpecOf<'clock'>,
  state: ClockState,
  locale: Locale,
  update: Update,
): ClockView =>
  spec.mode === 'duree'
    ? buildDuration(spec, state, locale, update)
    : buildReading(spec, state, locale, update)
