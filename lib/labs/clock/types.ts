import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

/** The language the time is written out in. */
export type ClockLanguage = 'fr' | 'es' | 'en'

export type ClockMode = 'lire' | 'duree'

export type HandName = 'hour' | 'minute'

/** A time to set on the clock, or a time to read from it. */
export type ClockMission = {
  kind: 'set' | 'read'
  /** Minutes after midnight. */
  time: number
  /** How the time is given or asked for: "16 h 45" or "cinq heures moins le quart". */
  as: 'digits' | 'words'
}

export type DurationMission = {
  /** Minutes after midnight. */
  start: number
  /** Minutes after the same midnight: past 1440 when the end is the next day. */
  end: number
  /** One sentence with {start} and {end}. */
  story: L10n
}

export type ClockLayout = {
  width: number
  height: number
  cx: number
  cy: number
  scale: number
  display: { x: number; y: number; width: number; height: number }
  icon: { x: number; y: number }
}

export type ClockState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** Minutes since midnight, never wrapped, so the hands do not spin back. */
  total: number
  dragging: HandName | null
  /** True once the pupil has moved a hand: hints wait for that. */
  touched: boolean
  /** True when the last change should be shown as a movement of the hands. */
  glide: boolean
  /** The answer picked in a reading challenge, as minutes after midnight. */
  picked: number | null
  /** The jumps made on the time line, in minutes. */
  jumps: number[]
}

/** What a hand needs from a pointer event. */
export type ClockPointer = {
  clientX: number
  clientY: number
  pointerId: number
  currentTarget: {
    setPointerCapture: (pointerId: number) => void
    ownerSVGElement: {
      getBoundingClientRect: () => {
        left: number
        top: number
        width: number
        height: number
      }
    } | null
  }
}

export type ClockKey = {
  key: string
  preventDefault: () => void
}

export type SvgPoint = {
  x: number
  y: number
}

export type FaceTick = {
  key: string
  x1: number
  y1: number
  x2: number
  y2: number
  isHour: boolean
}

export type FaceLabel = {
  key: string
  x: number
  y: number
  text: string
}

/** The dial of a clock, without its hands. */
export type FaceGeometry = {
  cx: number
  cy: number
  radius: number
  ticks: FaceTick[]
  numbers: FaceLabel[]
  minutes: FaceLabel[]
  numberSize: number
  minuteSize: number
}

/** What assistive tech needs to treat a hand as a slider. */
export type HandSlider = {
  role: 'slider'
  tabIndex: 0
  'aria-label': string
  'aria-valuemin': number
  'aria-valuemax': number
  'aria-valuenow': number
  'aria-valuetext': string
}

export type HandView = {
  name: HandName
  /** Degrees clockwise from 12, never wrapped. */
  angle: number
  /** Height of the tip when the hand points to 12. */
  tipY: number
  /** Where the grip of the hand starts, nearer the centre. */
  gripY: number
  width: number
  /** Present when the pupil can move the hand. */
  slider?: HandSlider
  onDown?: (event: ClockPointer) => void
  onMove?: (event: ClockPointer) => void
  onUp?: () => void
  onKey?: (event: ClockKey) => void
}

export type ClockFaceView = FaceGeometry & {
  /** "150px 150px": the point the hands turn around. */
  origin: string
  hands: HandView[]
  sides: FaceLabel[]
  sideSize: number
  knob: number
  grip: number
  cap: number
  strokeScale: number
  isGliding: boolean
}

export type ClockDisplayView = {
  x: number
  y: number
  width: number
  height: number
  textX: number
  textY: number
  /** "15:15", or "--:--" while the pupil has to read the hands. */
  text: string
  icon: 'sun' | 'moon'
  iconTransform: string
  /** Captions and the running duration, beside the clock in duration mode. */
  notes: (FaceLabel & { tone: 'caption' | 'value' })[]
}

export type TimelineMark = {
  key: string
  x: number
  text: string
  isLabelled: boolean
  /** "Sauter jusqu'à 9 h 00" */
  label: string
  /** Present when the pupil can jump to this hour. */
  onPick?: () => void
}

export type TimelineArc = {
  key: string
  path: string
  labelX: number
  labelY: number
  /** Empty when the jump is too narrow to carry its length. */
  text: string
}

export type TimelinePin = {
  x: number
  textX: number
  text: string
  anchor: 'start' | 'end'
}

export type TimelineView = {
  left: number
  right: number
  /** Half the width of the area that answers a touch on an hour mark. */
  reach: number
  ticks: { key: string; x: number; isHalf: boolean }[]
  marks: TimelineMark[]
  arcs: TimelineArc[]
  start: TimelinePin
  end: TimelinePin
  /** Where the pupil is now. */
  x: number
  state: 'under' | 'done' | 'over'
}

export type ClockChoice = {
  key: string
  label: string
  state: 'idle' | 'right' | 'wrong'
  onPick: () => void
}

export type ClockStepper = {
  key: string
  label: string
  display: string
  onDecrease: () => void
  onIncrease: () => void
}

export type ClockJump = {
  key: string
  label: string
  isDisabled: boolean
  onPress: () => void
}

export type ClockControls = {
  choices: ClockChoice[]
  steppers: ClockStepper[]
  half: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  } | null
  jumps: ClockJump[]
  undo: ClockJump | null
}

export type ClockView = {
  viewBox: string
  /** Width of the drawing, and whether a finger on it drags a hand instead of the page. */
  stageClass: string
  face: ClockFaceView
  display: ClockDisplayView
  line: TimelineView | null
  /** The time in words; null in duration mode. */
  words: { text: string; period: string; isKnown: boolean } | null
  controls: ClockControls
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  stats: StatItem[]
  reading: string
}

export type ClockFaceProps = {
  face: ClockFaceView
}

export type ClockDisplayProps = {
  display: ClockDisplayView
}

export type ClockTimelineProps = {
  line: TimelineView
}

export type ClockControlsProps = {
  controls: ClockControls
}
