import { pickedValue, firstValue } from '@/lib/controls/utils'
import type { SliderValue, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BODY_ACTIVITIES,
  BODY_ACTIVITY_NAMES,
  BODY_HAS_SMILE,
  BODY_HEIGHT,
  BODY_HIT_MARGIN,
  BODY_INSETS,
  BODY_LABEL_CHAR_WIDTH,
  BODY_LABEL_GAP,
  BODY_LABEL_KINDS,
  BODY_LABEL_LINE,
  BODY_MARKER_MAX_SECONDS,
  BODY_MARKER_MIN_SECONDS,
  BODY_MARKER_SPEED,
  BODY_MARKER_STYLES,
  BODY_MATCH_ORDER,
  BODY_ORGANS,
  BODY_OUTLINE,
  BODY_OUTLINE_STRONG,
  BODY_POSE_STYLES,
  BODY_PULSE_FACTOR,
  BODY_PULSE_MAX,
  BODY_PULSE_MIN,
  BODY_PULSE_RING,
  BODY_PULSE_SECONDS,
  BODY_PULSE_SPOT,
  BODY_PULSE_START,
  BODY_ROUTES,
  BODY_SYSTEM_TEXT,
  BODY_TEXT,
  BODY_TOUR,
  BODY_VIEW_BOX,
  BODY_WIDTH,
} from '@/lib/labs/body/constants'
import type {
  BodyActivity,
  BodyContext,
  BodyInsetSpec,
  BodyPoint,
  BodyState,
  BodySystem,
  BodyUpdate,
  BodyView,
  ChipView,
  InsetView,
  LabelTone,
  LabelView,
  MarkerView,
  Organ,
  OrganState,
  OrganView,
  PulseState,
  PulseView,
  TourView,
} from '@/lib/labs/body/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { hashString, shuffle } from '@/lib/random/utils'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

export const distance = (from: BodyPoint, to: BodyPoint) =>
  Math.hypot(to.x - from.x, to.y - from.y)

const samePoint = (left: BodyPoint, right: BodyPoint) =>
  left.x === right.x && left.y === right.y

/** The points of the road from one stop to another, backwards when the second is earlier. */
export const routeSlice = (
  system: BodySystem,
  fromStop: number,
  toStop: number,
): BodyPoint[] => {
  const route = BODY_ROUTES[system]
  const first = Math.min(fromStop, toStop)
  const slice = route.slice(first, Math.max(fromStop, toStop) + 1)
  if (toStop < fromStop) slice.reverse()
  return slice.filter(
    (point, index) => index === 0 || !samePoint(point, slice[index - 1]),
  )
}

/** The trip of the marker as keyframes: it moves at a steady speed along the road. */
export const markerView = (
  system: BodySystem,
  fromStep: number,
  fromStop: number,
  toStep: number,
  toStop: number,
  tone: string,
): MarkerView => {
  const points = routeSlice(system, fromStop, toStop)
  const steps = points
    .slice(1)
    .map((point, index) => distance(points[index], point))
  const total = steps.reduce((sum, length) => sum + length, 0)
  const path = points.length > 1 ? points : [points[0], points[0]]
  let travelled = 0
  const times = path.map((_point, index) => {
    if (index === 0) return 0
    travelled += steps[index - 1] ?? 0
    return total > 0 ? travelled / total : 1
  })
  const seconds = total / BODY_MARKER_SPEED
  return {
    key: `${fromStep}-${toStep}`,
    xs: path.map((point) => point.x),
    ys: path.map((point) => point.y),
    times,
    duration: Math.min(
      BODY_MARKER_MAX_SECONDS,
      Math.max(BODY_MARKER_MIN_SECONDS, seconds),
    ),
    tone,
  }
}

/** The road already travelled, as a path; null before the first move. */
export const trailPath = (system: BodySystem, stop: number) => {
  const points = routeSlice(system, 0, stop)
  if (points.length < 2) return null
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ')
}

/** Cuts a name into lines of at most `maxChars` letters; a longer word stays whole. */
export const wrapLabel = (text: string, maxChars: number) =>
  text.split(' ').reduce<string[]>((lines, word) => {
    const last = lines[lines.length - 1]
    if (last !== undefined && `${last} ${word}`.length <= maxChars) {
      return [...lines.slice(0, -1), `${last} ${word}`]
    }
    return [...lines, word]
  }, [])

/** Room for the words of a label, between its anchor and the edge of the drawing. */
export const labelRoom = (organ: Pick<Organ, 'labelX' | 'side'>) =>
  organ.side === 'right' ? BODY_WIDTH - 4 - organ.labelX : organ.labelX - 4

export const labelView = (
  organ: Organ,
  text: string,
  tone: LabelTone,
): LabelView => {
  const isRight = organ.side === 'right'
  const lines =
    tone === 'ask'
      ? [text]
      : wrapLabel(text, Math.floor(labelRoom(organ) / BODY_LABEL_CHAR_WIDTH))
  const baseline = tone === 'ask' ? 7 : 4.5
  return {
    id: organ.id,
    lines: lines.map((line, index) => ({
      key: `${organ.id}-${index}`,
      text: line,
      y:
        organ.pin.y +
        baseline +
        (index - (lines.length - 1) / 2) * BODY_LABEL_LINE,
    })),
    x: organ.labelX,
    anchor: isRight ? 'start' : 'end',
    pin: organ.pin,
    lineX: organ.labelX + (isRight ? -BODY_LABEL_GAP : BODY_LABEL_GAP),
    tone,
  }
}

const arrowPath = (x: number, y: number, isUp: boolean) => {
  const tip = isUp ? y - 12 : y + 12
  const back = isUp ? y - 6 : y + 6
  return `M ${x} ${isUp ? y + 12 : y - 12} V ${tip} M ${x - 5} ${back} L ${x} ${tip} L ${x + 5} ${back}`
}

/** The magnifier of the tour step: two half discs, the wall between them, moving dots and still arrows. */
export const insetView = (
  spec: BodyInsetSpec,
  say: (value: BodyInsetSpec['top']) => string,
): InsetView => {
  const { center, radius, from } = spec
  const left = center.x - radius
  const right = center.x + radius
  const gap = distance(from, center)
  const toward = gap > 0 ? radius / gap : 0
  return {
    center,
    radius,
    link: {
      x1: from.x,
      y1: from.y,
      x2: center.x + (from.x - center.x) * toward,
      y2: center.y + (from.y - center.y) * toward,
    },
    wall: { x1: left, x2: right, y: center.y },
    topD: `M ${left} ${center.y} A ${radius} ${radius} 0 0 1 ${right} ${center.y} Z`,
    bottomD: `M ${left} ${center.y} A ${radius} ${radius} 0 0 0 ${right} ${center.y} Z`,
    bottomTone: spec.bottomTone,
    top: { text: say(spec.top), y: center.y - radius * 0.45 },
    bottom: { text: say(spec.bottom), y: center.y + radius * 0.72 },
    dots: spec.dots.map((dot, index) => ({
      key: `dot-${index}`,
      x: center.x + dot.dx,
      y: center.y + dot.dy,
      tone: dot.tone,
    })),
    arrows: spec.arrows.map((arrow, index) => ({
      key: `arrow-${index}`,
      d: arrowPath(center.x + arrow.dx, center.y, arrow.isUp),
      tone: arrow.tone,
    })),
  }
}

/** The magnifier that goes with a system's tour step, if there is one. */
export const insetFor = (system: BodySystem, step: number) => {
  const spec = BODY_INSETS[system]
  return spec && spec.step === step ? spec : null
}

export const insideDrawing = (point: BodyPoint) =>
  point.x >= 0 &&
  point.x <= BODY_WIDTH &&
  point.y >= 0 &&
  point.y <= BODY_HEIGHT

export const initialPulse = (): PulseState => ({
  phase: 'ready',
  measure: 'rest',
  secondsLeft: BODY_PULSE_SECONDS,
  count: BODY_PULSE_START,
  rest: null,
  effort: null,
})

export const initialBody = (): BodyState => ({
  activity: 'tour',
  step: 0,
  from: 0,
  round: 0,
  placed: 0,
  riddle: 0,
  isSolved: false,
  wrong: null,
  pulse: initialPulse(),
})

export const organById = (system: BodySystem, id: string) =>
  BODY_ORGANS[system].find((organ) => organ.id === id)

/** Changing the activity starts it again; the pulse measures are kept. */
export const switchActivity = (
  state: BodyState,
  activity: BodyActivity,
): BodyState => ({ ...initialBody(), activity, pulse: state.pulse })

// Tour

export const advanceTour = (state: BodyState, total: number): BodyState => ({
  ...state,
  step: Math.min(total - 1, state.step + 1),
  from: state.step,
})

export const backTour = (state: BodyState): BodyState => ({
  ...state,
  step: Math.max(0, state.step - 1),
  from: state.step,
})

export const restartTour = (state: BodyState): BodyState => ({
  ...state,
  step: 0,
  from: 0,
})

/** Touching an organ during the tour goes to the first step that shows it. */
export const jumpTour = (
  state: BodyState,
  system: BodySystem,
  organId: string,
): BodyState => {
  const step = BODY_TOUR[system].findIndex((item) =>
    item.focus.includes(organId),
  )
  return step < 0 ? state : { ...state, step, from: state.step }
}

// Label the organs

export const labelKind = (round: number) =>
  BODY_LABEL_KINDS[round % BODY_LABEL_KINDS.length]

/** The organs in the order they are asked, different for each round. */
export const labelOrder = (system: BodySystem, round: number) =>
  shuffle(
    BODY_ORGANS[system].map((organ) => organ.id),
    hashString(`${system}:order:${round}`),
  )

export const labelTarget = (system: BodySystem, state: BodyState) => {
  const id = labelOrder(system, state.round)[state.placed]
  return id === undefined ? null : (organById(system, id) ?? null)
}

/** One organ for each distinct name, in a shuffled order. */
export const labelChoices = (system: BodySystem, round: number): Organ[] => {
  const seen = new Set<string>()
  const unique = BODY_ORGANS[system].filter((organ) => {
    if (seen.has(organ.label.fr)) return false
    seen.add(organ.label.fr)
    return true
  })
  return shuffle(unique, hashString(`${system}:chips:${round}`))
}

export const pickLabelOrgan = (
  state: BodyState,
  system: BodySystem,
  organId: string,
): BodyState => {
  const target = labelTarget(system, state)
  if (!target) return state
  return organId === target.id
    ? { ...state, placed: state.placed + 1, wrong: null }
    : { ...state, wrong: organId }
}

export const pickLabelChip = (
  state: BodyState,
  system: BodySystem,
  frLabel: string,
): BodyState => {
  const target = labelTarget(system, state)
  if (!target) return state
  return frLabel === target.label.fr
    ? { ...state, placed: state.placed + 1, wrong: null }
    : { ...state, wrong: frLabel }
}

export const skipLabel = (state: BodyState): BodyState => ({
  ...state,
  round: state.round + 1,
  placed: 0,
  wrong: null,
})

// What happens here?

export const matchTarget = (system: BodySystem, riddle: number) => {
  const order = BODY_MATCH_ORDER[system]
  return organById(system, order[riddle % order.length])
}

export const pickMatchOrgan = (
  state: BodyState,
  system: BodySystem,
  organId: string,
): BodyState => {
  if (state.isSolved) return state
  return matchTarget(system, state.riddle)?.id === organId
    ? { ...state, isSolved: true, wrong: null }
    : { ...state, wrong: organId }
}

export const skipMatch = (state: BodyState): BodyState => ({
  ...state,
  riddle: state.riddle + 1,
  isSolved: false,
  wrong: null,
})

// Pulse

export const pulseRate = (count: number) => count * BODY_PULSE_FACTOR

export const startPulse = (pulse: PulseState): PulseState => ({
  ...pulse,
  phase: 'counting',
  secondsLeft: BODY_PULSE_SECONDS,
})

export const stopPulse = (pulse: PulseState): PulseState => ({
  ...pulse,
  phase: 'ready',
  secondsLeft: BODY_PULSE_SECONDS,
})

/** One second goes by; at zero the pupil is asked for their count. */
export const tickPulse = (pulse: PulseState): PulseState => {
  if (pulse.phase !== 'counting') return pulse
  const secondsLeft = Math.max(0, pulse.secondsLeft - 1)
  return {
    ...pulse,
    secondsLeft,
    phase: secondsLeft === 0 ? 'entering' : 'counting',
  }
}

export const setPulseCount = (
  pulse: PulseState,
  count: number,
): PulseState => ({
  ...pulse,
  count: Math.min(BODY_PULSE_MAX, Math.max(BODY_PULSE_MIN, Math.round(count))),
})

export const confirmPulse = (pulse: PulseState): PulseState => {
  const rate = pulseRate(pulse.count)
  return {
    ...pulse,
    phase: 'done',
    rest: pulse.measure === 'rest' ? rate : pulse.rest,
    effort: pulse.measure === 'effort' ? rate : pulse.effort,
  }
}

/** After the rest measure comes the effort measure; after that, a clean start. */
export const nextPulse = (pulse: PulseState): PulseState =>
  pulse.measure === 'rest'
    ? {
        ...pulse,
        measure: 'effort',
        phase: 'ready',
        secondsLeft: BODY_PULSE_SECONDS,
        count: BODY_PULSE_START,
      }
    : initialPulse()

export const pulseDoneKey = (pulse: PulseState) => {
  if (pulse.measure === 'rest') return 'pulseRestDone'
  return (pulse.effort ?? 0) > (pulse.rest ?? 0)
    ? 'pulseFaster'
    : 'pulseNotFaster'
}

const pulseView = (context: BodyContext): PulseView => {
  const { state, text, update } = context
  const { pulse } = state
  const change = (next: (current: PulseState) => PulseState) =>
    update((current) => ({ ...current, pulse: next(current.pulse) }))
  const length = 2 * Math.PI * BODY_PULSE_RING
  const isDone = pulse.phase === 'done'
  return {
    phase: pulse.phase,
    prompt: pulse.phase === 'ready' ? text('pulseHow') : text('pulseWhy'),
    seconds: String(pulse.secondsLeft),
    secondsLabel: text('pulseSeconds'),
    ring: {
      radius: BODY_PULSE_RING,
      length,
      offset: length * (1 - pulse.secondsLeft / BODY_PULSE_SECONDS),
    },
    startLabel: isDone
      ? pulse.measure === 'rest'
        ? text('pulseToEffort')
        : text('pulseReset')
      : text('pulseStart'),
    onStart: () => change(isDone ? nextPulse : startPulse),
    stopLabel: text('pulseStop'),
    onStop: () => change(stopPulse),
    stepper: {
      label: text('pulseCount'),
      display: String(pulse.count),
      canDecrease: pulse.count > BODY_PULSE_MIN,
      canIncrease: pulse.count < BODY_PULSE_MAX,
      onDecrease: () => change((p) => setPulseCount(p, p.count - 1)),
      onIncrease: () => change((p) => setPulseCount(p, p.count + 1)),
    },
    slider: {
      label: text('pulseSlide'),
      display: String(pulse.count),
      value: pulse.count,
      min: BODY_PULSE_MIN,
      max: BODY_PULSE_MAX,
      step: 1,
      onChange: (value: SliderValue) =>
        change((p) => setPulseCount(p, firstValue(value))),
    },
    confirmLabel: text('pulseConfirm'),
    onConfirm: () => change(confirmPulse),
    result:
      pulse.phase === 'entering' || isDone
        ? `${pulse.count} × ${BODY_PULSE_FACTOR} = ${pulseRate(pulse.count)}`
        : '',
  }
}

// The drawing

const STRONG: OrganState[] = ['active', 'ask', 'beat', 'right', 'wrong']

export const outlineWidth = (state: OrganState) =>
  STRONG.includes(state) ? BODY_OUTLINE_STRONG : BODY_OUTLINE

export const organView = (
  organ: Organ,
  state: OrganState,
  isFull: boolean,
  say: BodyContext['say'],
  onPick?: () => void,
): OrganView => {
  const outline = outlineWidth(state)
  const pose = organ.pose
    ? BODY_POSE_STYLES[organ.pose][isFull ? 'full' : 'rest']
    : ''
  return {
    id: organ.id,
    state,
    pose,
    outline,
    parts: organ.parts.map((part, index) => ({
      key: `${organ.id}-${index}`,
      kind: part.kind,
      d: part.d,
      tone: part.tone,
      stroke: part.kind === 'fill' ? outline : (part.width ?? outline),
      casing: part.kind === 'tube' ? (part.width ?? 0) + outline * 2 : 0,
    })),
    hits: organ.parts.flatMap((part, index) =>
      part.kind === 'line'
        ? []
        : [
            {
              key: `${organ.id}-hit-${index}`,
              d: part.d,
              width:
                part.kind === 'tube'
                  ? (part.width ?? 0) + BODY_HIT_MARGIN
                  : BODY_HIT_MARGIN,
              isFilled: part.kind === 'fill',
            },
          ],
    ),
    ariaLabel: say(organ.name),
    onPick,
  }
}

type Look = {
  states: Record<string, OrganState>
  labels: { organ: Organ; tone: LabelTone; text: string }[]
  picks: Record<string, () => void>
}

const plainLabel = (organ: Organ, say: BodyContext['say']) => ({
  organ,
  tone: 'plain' as LabelTone,
  text: say(organ.label),
})

const tourLook = (context: BodyContext): Look => {
  const { system, state, organs, say, update } = context
  const focus = BODY_TOUR[system][state.step].focus
  return {
    states: Object.fromEntries(
      organs.map((organ) => [
        organ.id,
        focus.includes(organ.id) ? 'active' : 'dim',
      ]),
    ),
    labels: organs
      .filter((organ) => focus.includes(organ.id))
      .map((organ) => plainLabel(organ, say)),
    picks: Object.fromEntries(
      organs.map((organ) => [
        organ.id,
        () => update((current) => jumpTour(current, system, organ.id)),
      ]),
    ),
  }
}

const labelLook = (context: BodyContext): Look => {
  const { system, state, organs, say, update } = context
  const order = labelOrder(system, state.round)
  const placed = order.slice(0, state.placed)
  const target = labelTarget(system, state)
  const kind = labelKind(state.round)
  const states: Record<string, OrganState> = Object.fromEntries(
    organs.map((organ) => [
      organ.id,
      placed.includes(organ.id) ? 'right' : 'plain',
    ]),
  )
  const labels: Look['labels'] = organs
    .filter((organ) => placed.includes(organ.id))
    .map((organ) => ({ ...plainLabel(organ, say), tone: 'good' as LabelTone }))
  if (target && kind === 'name') {
    states[target.id] = 'ask'
    labels.push({ organ: target, tone: 'ask', text: context.text('ask') })
  }
  if (target && kind === 'find' && state.wrong && states[state.wrong]) {
    if (states[state.wrong] !== 'right') states[state.wrong] = 'wrong'
  }
  return {
    states,
    labels,
    picks:
      target && kind === 'find'
        ? Object.fromEntries(
            organs.map((organ) => [
              organ.id,
              () =>
                update((current) => pickLabelOrgan(current, system, organ.id)),
            ]),
          )
        : {},
  }
}

const matchLook = (context: BodyContext): Look => {
  const { system, state, organs, say, update } = context
  const target = matchTarget(system, state.riddle)
  const states: Record<string, OrganState> = Object.fromEntries(
    organs.map((organ) => [organ.id, 'plain']),
  )
  if (state.wrong && states[state.wrong]) states[state.wrong] = 'wrong'
  if (target && state.isSolved) states[target.id] = 'right'
  return {
    states,
    labels:
      target && state.isSolved
        ? [{ ...plainLabel(target, say), tone: 'good' as LabelTone }]
        : [],
    picks: state.isSolved
      ? {}
      : Object.fromEntries(
          organs.map((organ) => [
            organ.id,
            () =>
              update((current) => pickMatchOrgan(current, system, organ.id)),
          ]),
        ),
  }
}

const pulseLook = (context: BodyContext): Look => {
  const { organs, say } = context
  const heart = organs.find((organ) => organ.id === 'coeur')
  return {
    states: Object.fromEntries(
      organs.map((organ) => [organ.id, organ.id === 'coeur' ? 'beat' : 'dim']),
    ),
    labels: heart ? [plainLabel(heart, say)] : [],
    picks: {},
  }
}

const lookOf = (context: BodyContext): Look => {
  switch (context.state.activity) {
    case 'label':
      return labelLook(context)
    case 'match':
      return matchLook(context)
    case 'pulse':
      return pulseLook(context)
    default:
      return tourLook(context)
  }
}

const missionOf = (
  context: BodyContext,
): {
  text: string
  doneText: string
  isDone: boolean
  nextLabel: string
  onNext: () => void
} => {
  const { system, state, locale, text, say, update } = context
  const total = BODY_TOUR[system].length
  const words = BODY_SYSTEM_TEXT[system]
  const wrongOrgan = state.wrong ? organById(system, state.wrong) : undefined
  if (state.activity === 'label') {
    const target = labelTarget(system, state)
    const isDone = target === null
    const clue = target ? say(target.clue) : ''
    let prompt = ''
    if (target && labelKind(state.round) === 'find') {
      prompt = wrongOrgan
        ? fill(text('findWrong'), {
            picked: say(wrongOrgan.name),
            target: say(target.name),
            clue,
          })
        : fill(text('find'), { target: say(target.name) })
    } else if (target) {
      const chip = state.wrong
        ? BODY_ORGANS[system].find((organ) => organ.label.fr === state.wrong)
        : undefined
      prompt = chip
        ? fill(text('nameWrong'), { chip: say(chip.label), clue })
        : text('name')
    }
    return {
      text: prompt,
      doneText: fill(text('labelDone'), { count: BODY_ORGANS[system].length }),
      isDone,
      nextLabel: isDone ? text('labelNext') : text('labelSkip'),
      onNext: () => update(skipLabel),
    }
  }
  if (state.activity === 'match') {
    const target = matchTarget(system, state.riddle)
    const ask = target ? say(target.ask) : ''
    return {
      text: wrongOrgan
        ? fill(text('matchWrong'), {
            ask,
            picked: say(wrongOrgan.name),
            clue: target ? say(target.clue) : '',
          })
        : fill(text('match'), { ask }),
      doneText: fill(text('matchDone'), {
        fact: target ? say(target.fact) : '',
      }),
      isDone: state.isSolved,
      nextLabel: state.isSolved ? text('matchNext') : text('matchSkip'),
      onNext: () => update(skipMatch),
    }
  }
  if (state.activity === 'pulse') {
    const { pulse } = state
    const key = pulseDoneKey(pulse)
    const recorded = pulse.measure === 'rest' ? pulse.rest : pulse.effort
    return {
      text:
        pulse.phase === 'counting'
          ? text('pulseCounting')
          : pulse.phase === 'entering'
            ? text('pulseAsk')
            : pulse.measure === 'rest'
              ? text('pulseRest')
              : text('pulseEffort'),
      doneText: fill(text(key), {
        count: (recorded ?? 0) / BODY_PULSE_FACTOR,
        rate: recorded ?? 0,
      }),
      isDone: pulse.phase === 'done',
      nextLabel: text('pulseReset'),
      onNext: () =>
        update((current) => ({ ...current, pulse: initialPulse() })),
    }
  }
  const isDone = state.step === total - 1
  return {
    text: tx(words.tour, locale),
    doneText: tx(words.tourDone, locale),
    isDone,
    nextLabel: isDone ? text('restart') : text('nextStep'),
    onNext: () =>
      update((current) =>
        isDone ? restartTour(current) : advanceTour(current, total),
      ),
  }
}

const tourPanel = (context: BodyContext): TourView => {
  const { system, state, text, say, update } = context
  const steps = BODY_TOUR[system]
  const step = steps[state.step]
  const isLast = state.step === steps.length - 1
  return {
    title: say(step.title),
    text: say(step.text),
    count: fill(text('stepCount'), {
      step: state.step + 1,
      total: steps.length,
    }),
    dots: steps.map((_item, index) => ({
      key: `step-${index}`,
      state:
        index < state.step ? 'done' : index === state.step ? 'current' : 'todo',
    })),
    backLabel: text('back'),
    canBack: state.step > 0,
    onBack: () => update(backTour),
    forwardLabel: isLast ? text('toLabel') : text('forward'),
    onForward: () =>
      update((current) =>
        isLast
          ? switchActivity(current, 'label')
          : advanceTour(current, steps.length),
      ),
    breath:
      system === 'respiration'
        ? {
            label: text('breath'),
            value: step.isBreathingOut ? text('breathOut') : text('breathIn'),
            hint: step.isBreathingOut
              ? text('breathOutHint')
              : text('breathInHint'),
          }
        : null,
  }
}

const chipsOf = (context: BodyContext): ChipView[] => {
  const { system, state, say, update } = context
  if (
    state.activity !== 'label' ||
    labelKind(state.round) !== 'name' ||
    !labelTarget(system, state)
  ) {
    return []
  }
  return labelChoices(system, state.round).map((organ) => ({
    key: organ.label.fr,
    label: say(organ.label),
    state: (state.wrong === organ.label.fr ? 'wrong' : 'idle') as ItemState,
    onPick: () =>
      update((current) => pickLabelChip(current, system, organ.label.fr)),
  }))
}

const statsOf = (context: BodyContext): StatItem[] => {
  const { system, state, text } = context
  if (state.activity === 'label') {
    return [
      {
        id: 'placed',
        label: text('placed'),
        value: `${state.placed} / ${BODY_ORGANS[system].length}`,
        tone: state.placed === BODY_ORGANS[system].length ? 'good' : 'default',
      },
    ]
  }
  if (state.activity === 'match') {
    const total = BODY_MATCH_ORDER[system].length
    return [
      {
        id: 'riddle',
        label: text('riddle'),
        value: `${(state.riddle % total) + 1} / ${total}`,
      },
    ]
  }
  if (state.activity === 'pulse') {
    const { rest, effort } = state.pulse
    return [
      {
        id: 'rest',
        label: text('pulseAtRest'),
        value: rest === null ? text('pulseEmpty') : String(rest),
        hint: text('pulseUnit'),
      },
      {
        id: 'effort',
        label: text('pulseAfter'),
        value: effort === null ? text('pulseEmpty') : String(effort),
        hint: text('pulseUnit'),
        tone: 'accent',
      },
    ]
  }
  return []
}

const readingOf = (context: BodyContext) => {
  const { system, state, text, say } = context
  if (state.activity === 'label') return text('readLabel')
  if (state.activity === 'match') return text('readMatch')
  if (state.activity === 'pulse') return text('readPulse')
  return say(BODY_SYSTEM_TEXT[system].readTour)
}

/** The whole view-model of the body lab: the figure, the challenge and the controls around it. */
export const buildBody = (
  spec: LabSpecOf<'body'>,
  state: BodyState,
  locale: Locale,
  update: BodyUpdate,
): BodyView => {
  const system = spec.system
  const allowed = BODY_ACTIVITIES[system]
  const safe: BodyState = allowed.includes(state.activity)
    ? state
    : { ...state, activity: 'tour' }
  const context: BodyContext = {
    system,
    state: safe,
    locale,
    update,
    organs: BODY_ORGANS[system],
    text: (key) => tx(BODY_TEXT[key], locale),
    say: (value) => tx(value, locale),
  }
  const { say, organs } = context
  const look = lookOf(context)
  const isTour = safe.activity === 'tour'
  const steps = BODY_TOUR[system]
  const step = steps[Math.min(safe.step, steps.length - 1)]
  const inset = isTour ? insetFor(system, safe.step) : null
  return {
    activities: {
      label: context.text('activity'),
      options: allowed.map((activity) => ({
        value: activity,
        label: say(BODY_ACTIVITY_NAMES[activity]),
      })),
      value: safe.activity,
      onChange: (next) =>
        update((current) =>
          switchActivity(current, pickedValue(next, current.activity, allowed)),
        ),
    },
    mission: missionOf(context),
    figure: {
      viewBox: BODY_VIEW_BOX,
      title: say(BODY_SYSTEM_TEXT[system].title),
      hasSmile: BODY_HAS_SMILE[system],
      organs: organs.map((organ) =>
        organView(
          organ,
          look.states[organ.id] ?? 'plain',
          isTour && step.isFull === true,
          say,
          look.picks[organ.id],
        ),
      ),
      labels: look.labels.map((item) =>
        labelView(item.organ, item.text, item.tone),
      ),
      trail: isTour ? trailPath(system, step.stop) : null,
      marker: isTour
        ? markerView(
            system,
            safe.from,
            steps[Math.min(safe.from, steps.length - 1)].stop,
            safe.step,
            step.stop,
            BODY_MARKER_STYLES[step.marker],
          )
        : null,
      inset: inset ? insetView(inset, say) : null,
      spot: safe.activity === 'pulse' ? BODY_PULSE_SPOT : null,
      spotLabel: context.text('pulseSpot'),
    },
    tour: isTour ? tourPanel(context) : null,
    chips: chipsOf(context),
    pulse: safe.activity === 'pulse' ? pulseView(context) : null,
    stats: statsOf(context),
    reading: readingOf(context),
  }
}
