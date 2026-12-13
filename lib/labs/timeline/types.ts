import type {
  LabMissionProps,
  SliderFieldProps,
  StatItem,
  StepperFieldProps,
} from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { LabSpecOf } from '@/lib/labs/types'

export type TimelineEvent = LabSpecOf<'timeline'>['events'][number]

/** The years the line shows, from its left end to its right end. */
export type YearWindow = { from: number; to: number }

/** A part of the line between two graduations, where an event can be placed. */
export type YearSlot = { from: number; to: number }

export type QuestKind =
  'oldest' | 'latest' | 'after' | 'before' | 'century' | 'longest'

/** One question of the explorer: which events answer it, and what it is about. */
export type TimelineQuest = {
  kind: QuestKind
  /** Indices of the events that answer it. */
  answers: number[]
  /** The event the question names ("just after X"). */
  subject: number | null
  /** The century asked for, negative before our era. */
  century: number | null
}

/** One round of the placing game. */
export type PlaceRound = {
  showsDates: boolean
  maxSlots: number
}

export type ChipState = 'idle' | 'picked' | 'right'

/** Where the label of one event sits, before rows become heights. */
export type ChipLayout = {
  index: number
  left: number
  width: number
  /** Where its leader line meets the axis. */
  anchor: number
  row: number
  date: string
  label: string[]
}

export type TimelineState = {
  /** Which challenge is on screen. */
  mission: number
  /** Index in ZOOMS. */
  zoom: number
  /** The year at the middle of the window; null means the middle of the line. */
  center: number | null
  /** The event tapped on the line, or chosen in the tray. */
  picked: number | null
  /** Events already on the line, in the order they were placed. */
  placed: number[]
  /** The slot tapped by mistake, until the next try. */
  missed: number | null
}

export type TimelineChipLine = {
  key: string
  text: string
  y: number
  isDate: boolean
}

/** One event as drawn: its label chip, its leader line and its dot or band. */
export type TimelineItem = {
  key: string
  /** Position of the event in the spec. */
  index: number
  ariaLabel: string
  state: ChipState
  chipX: number
  chipY: number
  chipWidth: number
  lines: TimelineChipLine[]
  anchorX: number
  leaderTop: number
  leaderBottom: number
  /** Height of the dot of a single date; null for a period. */
  dotY: number | null
  band: { x: number; y: number; width: number } | null
  tone: string
  onPick?: () => void
}

/** The axis, its arrow head, and the heights of the graduations and their years. */
export type TimelineAxis = {
  x1: number
  x2: number
  y: number
  head: string
  tickY: number
  labelY: number
  eraY: number
}

export type TimelineTick = {
  key: string
  x: number
  label: string
  /** "av. J.-C." under the number, or nothing. */
  era: string
}

export type TimelineSlotView = {
  key: string
  x: number
  y: number
  width: number
  height: number
  tone: string
  ariaLabel: string
  onPick: () => void
}

/** The small bar that shows which part of the whole line is on screen. */
export type TimelineMap = {
  x: number
  y: number
  width: number
  windowX: number
  windowWidth: number
  marks: { key: string; x: number; y: number }[]
}

export type TimelineTrayItem = {
  key: string
  label: string
  date: string
  state: ItemState
  isPicked: boolean
  onPick: () => void
}

export type TimelinePanel = {
  title: string
  date: string
  detail: string
}

export type TimelineView = {
  viewBox: string
  axis: TimelineAxis
  ticks: TimelineTick[]
  items: TimelineItem[]
  slots: TimelineSlotView[]
  /** The leader line of the chosen event, drawn again over the labels. */
  focus: { x: number; top: number; bottom: number } | undefined
  map: TimelineMap | null
  tray: TimelineTrayItem[]
  trayLabel: string
  zoom: StepperFieldProps | null
  pan: SliderFieldProps | null
  panel: TimelinePanel | null
  /** What to do when nothing is chosen; empty when the mode has no panel. */
  panelHint: string
  mission: LabMissionProps
  stats: StatItem[]
  reading: string
}

export type TimelineLineProps = {
  lab: TimelineView
}
