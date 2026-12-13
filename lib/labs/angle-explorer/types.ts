import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ANGLE_EXPLORER_TEXT } from '@/lib/labs/angle-explorer/constants'
import type { LabSpecOf } from '@/lib/labs/types'

export type AngleMode = LabSpecOf<'angle-explorer'>['mode']

export type AngleTextKey = keyof typeof ANGLE_EXPLORER_TEXT

export type Point = { x: number; y: number }

export type Size = { width: number; height: number }

/** Where the drawing sits on screen, as `getBoundingClientRect` reports it. */
export type ScreenBox = {
  left: number
  top: number
  width: number
  height: number
}

export type AngleName = 'nul' | 'aigu' | 'droit' | 'obtus' | 'plat'

/** What an explorer challenge asks for: a family of angles or one measure. */
export type AngleTarget =
  { kind: 'name'; name: AngleName } | { kind: 'measure'; degrees: number }

export type AngleExplorerState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The opening of the angle, a whole number from 0 to 180. */
  degrees: number
  isGrabbed: boolean
  hasProtractor: boolean
  /** Estimate mode: the pupil asked to see the measure. */
  isRevealed: boolean
}

export type ProtractorTick = {
  key: string
  x1: number
  y1: number
  x2: number
  y2: number
  isMajor: boolean
}

export type ProtractorLabel = {
  key: string
  x: number
  y: number
  text: string
}

export type ProtractorView = {
  outline: string
  ticks: ProtractorTick[]
  labels: ProtractorLabel[]
}

/** What the pointer does to the arm, in viewBox coordinates. */
export type AngleDrag = {
  /** True when the point is on the arm, so the drag starts. */
  onGrab: (point: Point) => boolean
  onMove: (point: Point) => void
  onRelease: () => void
}

export type AngleStepper = {
  id: string
  label: string
  display: string
  canDecrease: boolean
  canIncrease: boolean
  onDecrease: () => void
  onIncrease: () => void
}

/** The challenge strip, before its button is bound. */
export type AngleMission = {
  text: string
  doneText: string
  isDone: boolean
  nextLabel: string
}

export type AngleExplorerView = {
  viewBox: string
  size: Size
  vertex: Point
  fixedTip: Point
  degrees: number
  isGrabbed: boolean
  /** The arm no longer moves: the estimate was checked and is right. */
  isLocked: boolean
  /** Path of the small square, when the angle is right. */
  rightMark: string | null
  /** "47°", or "?" while the measure is hidden. */
  measure: { x: number; y: number; text: string }
  knobLabel: string
  protractor: ProtractorView | null
  drag: AngleDrag
  steppers: AngleStepper[]
  protractorChoice: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  } | null
  /** Estimate mode: shows the measure. Off until the arm moves again. */
  check: { label: string; isDisabled: boolean; onCheck: () => void } | null
  mission: AngleMission & { onNext: () => void }
  stats: StatItem[]
  reading: string
}

export type AngleExplorerProtractorProps = {
  protractor: ProtractorView
}
