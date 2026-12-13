import type {
  ChoiceOption,
  SliderFieldProps,
  StatItem,
  StepperFieldProps,
} from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n, Locale } from '@/lib/i18n/types'
import type { BODY_TEXT } from '@/lib/labs/body/constants'
import type { LabSpecOf } from '@/lib/labs/types'

export type BodySystem = LabSpecOf<'body'>['system']

/** What the pupil is doing with the drawing. The pulse counter exists for the heart only. */
export type BodyActivity = 'tour' | 'label' | 'match' | 'pulse'

export type BodyPoint = { x: number; y: number }

/** A filled shape, a tube drawn as a thick line, or a thin detail line. */
export type OrganPart = {
  kind: 'fill' | 'tube' | 'line'
  d: string
  /** Full class: a fill for shapes, a stroke for tubes and lines. */
  tone: string
  /** Thickness of a tube or a line. */
  width?: number
}

/** How an organ moves when the pupil breathes in. */
export type OrganPose = 'swell' | 'drop'

export type Organ = {
  id: string
  /** The word written next to the organ. */
  label: L10n
  /** The same with its article, to sit inside a sentence. */
  name: L10n
  /** Where it is and what it looks like, without its name. */
  clue: L10n
  /** What happens there, without its name: the riddle. */
  ask: L10n
  /** What happens there, with its name. */
  fact: L10n
  parts: OrganPart[]
  /** The point of the organ its label points at. */
  pin: BodyPoint
  /** Where the label text starts (right side) or ends (left side). */
  labelX: number
  side: 'left' | 'right'
  pose?: OrganPose
}

export type MarkerTone = 'food' | 'air' | 'used' | 'rich' | 'poor'

export type TourStep = {
  title: L10n
  text: L10n
  /** Index of the route point where the marker waits. */
  stop: number
  /** Organs lit and named at this step. */
  focus: string[]
  marker: MarkerTone
  /** True while the drawing shows the chest full of air. */
  isFull?: boolean
  /** True when the air is on its way out. */
  isBreathingOut?: boolean
}

/** A magnifier that shows an exchange with the blood. */
export type BodyInsetSpec = {
  /** The tour step that shows it. */
  step: number
  center: BodyPoint
  radius: number
  /** The point of the drawing it enlarges. */
  from: BodyPoint
  top: L10n
  bottom: L10n
  bottomTone: string
  /** Moving dots, placed from the centre. The class holds the colour and the loop. */
  dots: { dx: number; dy: number; tone: string }[]
  /** Still arrows that say the same thing without movement. */
  arrows: { dx: number; isUp: boolean; tone: string }[]
}

export type LabelKind = 'find' | 'name'

export type PulsePhase = 'ready' | 'counting' | 'entering' | 'done'

export type PulseMeasure = 'rest' | 'effort'

export type PulseState = {
  phase: PulsePhase
  measure: PulseMeasure
  secondsLeft: number
  /** Beats the pupil says they counted in the fifteen seconds. */
  count: number
  rest: number | null
  effort: number | null
}

export type BodyState = {
  activity: BodyActivity
  /** Tour: the step on screen, and the one the marker comes from. */
  step: number
  from: number
  /** Labels: which round, and how many parts are named so far. */
  round: number
  placed: number
  /** Roles: which riddle, and whether it is solved. */
  riddle: number
  isSolved: boolean
  /** The last wrong answer: an organ id, or the French label of a chip. */
  wrong: string | null
  pulse: PulseState
}

export type OrganState =
  'plain' | 'active' | 'dim' | 'ask' | 'beat' | 'right' | 'wrong'

export type OrganPartView = {
  key: string
  kind: OrganPart['kind']
  d: string
  tone: string
  /** Thickness of the line drawn with the part's own colour. */
  stroke: number
  /** Thickness of the darker line under a tube; 0 for the other kinds. */
  casing: number
}

/** An invisible, wider copy of a part: easier to hit with a finger. */
export type OrganHit = {
  key: string
  d: string
  width: number
  isFilled: boolean
}

export type OrganView = {
  id: string
  state: OrganState
  /** Class that moves the organ with the breath. */
  pose: string
  outline: number
  parts: OrganPartView[]
  hits: OrganHit[]
  ariaLabel: string
  onPick?: () => void
}

export type LabelTone = 'plain' | 'good' | 'ask'

export type LabelView = {
  id: string
  lines: { key: string; text: string; y: number }[]
  x: number
  anchor: 'start' | 'end'
  pin: BodyPoint
  /** Where the leader line stops, next to the text. */
  lineX: number
  tone: LabelTone
}

export type MarkerView = {
  /** Changes with every move, so the marker starts its trip again. */
  key: string
  /** The points the marker passes through, from the last step to this one. */
  xs: number[]
  ys: number[]
  times: number[]
  duration: number
  tone: string
}

export type InsetView = {
  center: BodyPoint
  radius: number
  link: { x1: number; y1: number; x2: number; y2: number }
  /** The thin wall between the two halves. */
  wall: { x1: number; x2: number; y: number }
  topD: string
  bottomD: string
  bottomTone: string
  top: { text: string; y: number }
  bottom: { text: string; y: number }
  dots: { key: string; x: number; y: number; tone: string }[]
  arrows: { key: string; d: string; tone: string }[]
}

export type BodyFigureView = {
  viewBox: string
  title: string
  hasSmile: boolean
  organs: OrganView[]
  labels: LabelView[]
  /** The road already travelled, as a path. */
  trail: string | null
  marker: MarkerView | null
  inset: InsetView | null
  /** Where to feel the pulse. */
  spot: BodyPoint | null
  spotLabel: string
}

export type TourDot = {
  key: string
  state: 'done' | 'current' | 'todo'
}

export type TourView = {
  title: string
  text: string
  /** "Étape 3 sur 7" */
  count: string
  dots: TourDot[]
  backLabel: string
  canBack: boolean
  onBack: () => void
  forwardLabel: string
  onForward: () => void
  /** Respiration only: whether the air is coming in or going out. */
  breath: { label: string; value: string; hint: string } | null
}

export type ChipView = {
  key: string
  label: string
  state: ItemState
  onPick: () => void
}

export type PulseView = {
  phase: PulsePhase
  prompt: string
  seconds: string
  secondsLabel: string
  ring: { radius: number; length: number; offset: number }
  startLabel: string
  onStart: () => void
  stopLabel: string
  onStop: () => void
  stepper: StepperFieldProps
  slider: SliderFieldProps
  confirmLabel: string
  onConfirm: () => void
  /** "20 × 4 = 80" once a measure is recorded. */
  result: string
}

export type BodyView = {
  activities: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  figure: BodyFigureView
  tour: TourView | null
  chips: ChipView[]
  pulse: PulseView | null
  stats: StatItem[]
  reading: string
}

export type BodyUpdate = (change: (current: BodyState) => BodyState) => void

/** What every part of the view-model needs to know. */
export type BodyContext = {
  system: BodySystem
  state: BodyState
  locale: Locale
  update: BodyUpdate
  organs: Organ[]
  /** A string of BODY_TEXT in the reader's language. */
  text: (key: keyof typeof BODY_TEXT) => string
  say: (value: L10n) => string
}

export type BodyFigureProps = {
  figure: BodyFigureView
}

export type BodyInsetProps = {
  inset: InsetView
}

export type BodyTourPanelProps = {
  tour: TourView
}

export type BodyChipsProps = {
  chips: ChipView[]
}

export type BodyPulseProps = {
  pulse: PulseView
}
