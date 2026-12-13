import type { StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type MemoryMissionId =
  'premiere' | 'deux-semaines' | 'serrees' | 'trois' | 'exigeant'

export type MemoryMission = {
  id: MemoryMissionId
  /** The share to stay above, from 0 to 1. */
  line: number
  /** Last day the curve must stay above the line. */
  until: number
  /** How many reviews the pupil may place. */
  reviews: number
  /** Reviews already on the axis when the challenge opens. */
  preset: number[]
  goal: L10n
  done: L10n
}

/** The lesson or a review: its day, what was left just before, how slowly the memory fades after. */
export type MemorySession = {
  day: number
  before: number
  /** Days for the memory to fall to about 37 % if nothing is reviewed. */
  stability: number
}

/** Why the curve goes under the line, seen from the reviews around the dip. */
export type MemoryIssue =
  | { kind: 'early'; day: number }
  | { kind: 'gap'; day: number; from: number; to: number }
  | { kind: 'tail-add'; day: number }
  | { kind: 'tail-full'; day: number }

export type MemoryCheck = {
  isDone: boolean
  /** First day on which the curve is under the line, if any. */
  dip: number | null
  issue: MemoryIssue | null
}

export type MemoryCurveState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** Days of the reviews, in order. The lesson itself is on day 0. */
  reviews: number[]
  /** Day of the review the stepper moves. */
  selected: number | null
}

export type MemoryPoint = {
  x: number
  y: number
}

export type MemoryMarker = {
  key: string
  x: number
  cy: number
  label: string
  isSelected: boolean
}

export type MemoryStrip = {
  key: string
  x: number
  width: number
  label: string
  onTap: () => void
}

export type MemoryChartView = {
  viewBox: string
  label: string
  curve: string
  area: string
  /** The curve of a lesson that is never reviewed. */
  ghost: string
  yTicks: { key: string; y: number; label: string; isLine: boolean }[]
  xTicks: { key: string; x: number; label: string }[]
  dayMarks: { key: string; x: number }[]
  axisTitle: string
  /** Stretches of the month spent under the line. */
  dips: { key: string; x: number; y: number; width: number; height: number }[]
  alert: MemoryPoint | null
  goal: { x: number; flag: string; shadeWidth: number }
  markers: MemoryMarker[]
  strips: MemoryStrip[]
}

export type MemoryCurveChartProps = {
  chart: MemoryChartView
}

export type MemoryChip = {
  key: string
  index: string
  label: string
  ariaLabel: string
  state: 'idle' | 'checked'
  isSelected: boolean
  onSelect: () => void
}

export type MemoryCurveView = {
  chart: MemoryChartView
  legend: { id: string; label: string; swatch: string }[]
  caption: string
  hint: string | null
  chipsLabel: string
  chips: MemoryChip[]
  /** Reviews the pupil may still place, drawn as empty chips. */
  spares: { key: string }[]
  stepper: {
    label: string
    display: string
    canDecrease: boolean
    canIncrease: boolean
    onDecrease: () => void
    onIncrease: () => void
  } | null
  tip: string
  remove: { label: string; onRemove: () => void } | null
  clear: { label: string; isDisabled: boolean; onClear: () => void }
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
