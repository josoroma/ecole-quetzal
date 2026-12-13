import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type GearCount = 2 | 3

export type GearRole = 'driver' | 'idler' | 'output'

export type GearPoint = { x: number; y: number }

export type GearsMission = {
  /**
   * Turns of the output wheel for turns of the driving wheel: [3, 2] means
   * three turns while the driving wheel makes two. `null`: any speed.
   */
  ratio: [number, number] | null
  /** Whether the output must turn the same way as the driving wheel. `null`: either way. */
  sameWay: boolean | null
  text: L10n
}

export type GearsState = {
  /** Which challenge of the list is on screen. */
  mission: number
  count: GearCount
  /** Teeth of the wheels A, B and C. C waits unused while there are two wheels. */
  teeth: number[]
  /** Whether the pupil has changed something since the challenge appeared. */
  isTouched: boolean
}

/** One wheel placed in the drawing. Angles are in radians, clockwise on screen. */
export type GearLayout = {
  teeth: number
  role: GearRole
  cx: number
  cy: number
  /** Radius of the circle on which two wheels roll against each other. */
  pitch: number
  outer: number
  root: number
  /** Angle of the middle of one tooth when the turn starts. */
  phase: number
  isClockwise: boolean
  /** Seconds for one turn. */
  period: number
}

export type GearView = GearLayout & {
  id: string
  letter: string
  tone: string
  transform: string
  /** The toothed outline, around the centre of the wheel. */
  path: string
  /** One tooth drawn in another ink, to count the turns. */
  mark: string
  hub: number
  spin: {
    animationDuration: string
    animationDirection: 'normal' | 'reverse'
  }
  arrow: string
  arrowHead: string
  letterY: number
}

export type GearStepper = {
  id: string
  label: string
  display: string
  canDecrease: boolean
  canIncrease: boolean
  onDecrease: () => void
  onIncrease: () => void
}

export type GearsView = {
  viewBox: string
  /** Read by assistive tech in place of the drawing. */
  label: string
  /** Changes with the train: the wheels then restart together and stay in mesh. */
  trainKey: string
  gears: GearView[]
  count: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  steppers: GearStepper[]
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
