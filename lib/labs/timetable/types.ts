import type { StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type TimetableSubjectId =
  'francais' | 'maths' | 'histoire' | 'sciences' | 'langue' | 'sport-arts'

export type TimetableBlockId = TimetableSubjectId | 'pause'

/** What the pupil holds: a block to place, or the rubber. */
export type TimetableTool = TimetableBlockId | 'gomme'

/** One slot of the week: a block, or nothing planned. */
export type TimetableSlot = TimetableBlockId | null

export type TimetableHalf = 'matin' | 'apres-midi'

export type TimetableBlock = {
  name: L10n
  /** Classes of the slot in the grid, of its label, and of the dot in the palette. */
  fill: string
  ink: string
  swatch: string
  /** Minutes a week in the official CM2 timetable; 0 for the pause. */
  schoolMinutes: number
}

export type TimetableDay = {
  name: L10n
  short: L10n
}

export type TimetableMissionId =
  'matin' | 'chaque-jour' | 'moitie' | 'pauses' | 'complete'

export type TimetableMission = {
  id: TimetableMissionId
  goal: L10n
  done: L10n
}

/** The whole week on a wide screen, one day at a time on a phone. */
export type TimetableGridKind = 'day' | 'week'

export type TimetableGridLayout = {
  width: number
  /** Room on the left for the clock times. */
  gutter: number
  columns: number
  columnGap: number
  slotHeight: number
  slotGap: number
  /** Room on top for the day names. */
  header: number
  /** Extra room between the morning and the afternoon. */
  lunch: number
  labelClass: string
  timeClass: string
}

/** Work blocks that follow each other inside one half-day. */
export type TimetableRun = {
  day: number
  half: TimetableHalf
  /** Slot of the day where the run starts. */
  start: number
  length: number
}

/** What still stands between the week and the challenge. */
export type TimetableIssue =
  | { kind: 'run'; day: number; half: TimetableHalf; length: number }
  | { kind: 'few-work'; count: number }
  | { kind: 'no-pause' }
  | { kind: 'many-pauses' }
  | { kind: 'missing-core'; day: number; blocks: TimetableSubjectId[] }
  | { kind: 'missing-subject'; block: TimetableSubjectId }
  | { kind: 'count'; count: number; needed: number }
  | { kind: 'share-low'; share: number }
  | { kind: 'share-high'; share: number }

export type TimetableCheck = {
  isDone: boolean
  /** Absent when the challenge is met, and while the week is still empty. */
  issue: TimetableIssue | null
  /** Slots to outline: the runs that are too long. */
  flagged: number[]
  flaggedDays: number[]
}

export type TimetableState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The day shown on a narrow screen. */
  day: number
  tool: TimetableTool
  /** Monday's seven slots, then Tuesday's, and so on. */
  slots: TimetableSlot[]
}

export type TimetableSlotView = {
  key: string
  x: number
  y: number
  width: number
  height: number
  labelX: number
  labelY: number
  label: string
  tone: string
  ink: string
  isFlagged: boolean
  ariaLabel: string
  onPlace: () => void
}

export type TimetableGridView = {
  viewBox: string
  label: string
  labelClass: string
  timeClass: string
  headers: { key: string; x: number; y: number; label: string }[]
  times: { key: string; x: number; y: number; label: string }[]
  lunch: { x1: number; x2: number; y: number; labelX: number; label: string }
  slots: TimetableSlotView[]
}

export type TimetableGridProps = {
  grid: TimetableGridView
  className?: string
}

export type TimetableDayTab = {
  key: string
  label: string
  name: string
  state: 'idle' | 'checked'
  isActive: boolean
  isFlagged: boolean
  onPick: () => void
}

export type TimetableToolView = {
  id: TimetableTool
  label: string
  swatch: string
  state: 'idle' | 'checked'
  isActive: boolean
  onPick: () => void
}

export type TimetableSegment = {
  id: TimetableSubjectId
  /** Part of the bar, from 0 to 1. */
  share: number
  x: number
  width: number
}

export type TimetableSegmentView = {
  key: string
  x: number
  width: number
  tone: string
  ink: string
  /** The share in percent, when the segment is wide enough to hold it. */
  label: string
  labelX: number
}

export type TimetableBalanceBar = {
  id: string
  label: string
  labelY: number
  y: number
  textY: number
  segments: TimetableSegmentView[]
}

export type TimetableBalanceView = {
  viewBox: string
  label: string
  bars: TimetableBalanceBar[]
}

export type TimetableBalanceProps = {
  balance: TimetableBalanceView
}

export type TimetableView = {
  daysLabel: string
  days: TimetableDayTab[]
  dayGrid: TimetableGridView
  weekGrid: TimetableGridView
  hint: string | null
  toolsLabel: string
  tools: TimetableToolView[]
  clear: { label: string; isDisabled: boolean; onClear: () => void }
  balance: TimetableBalanceView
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
