import type { L10n } from '@/lib/i18n/types'

export type PlaceGroupId = 'millions' | 'mille' | 'unites' | 'decimales'

/** A class of the chart: its name and the colours of its band and counters. */
export type PlaceGroup = {
  name: L10n
  band: string
  counter: string
}

export type PlaceColumn = {
  /** Power of ten of the column: 6 for millions, 0 for units, -3 for thousandths. */
  power: number
  group: PlaceGroupId
  /** Written at the top of the column. */
  letter: string
  name: L10n
  /** After "le chiffre": "des dizaines de mille". */
  of: L10n
  /** After "le nombre": "de centaines". */
  count: L10n
  /** Where to look for the column in the chart. */
  where: L10n
  /** What ten counters of this column make. The highest column has none. */
  trade?: L10n
}

export type PlaceMission =
  | { kind: 'write'; target: number; asWords?: boolean }
  | { kind: 'digit'; number: number; power: number }
  | { kind: 'count'; number: number; power: number }

export type PickState = 'idle' | 'right' | 'wrong'

/** How Spanish writes a final "uno": alone, before a masculine noun, before a feminine one. */
export type SpanishForm = 'full' | 'short' | 'feminine'

export type PlaceValueState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The number built in the chart, counted in thousandths so it stays whole. */
  thousandths: number
  /** A column index (digit challenge) or an answer (count challenge). */
  picked: number | null
  /** The columns whose ten counters have just been traded. */
  trade: { tick: number; powers: number[] } | null
}

export type PlaceGroupView = {
  key: string
  x: number
  width: number
  name: string
  band: string
}

export type PlaceColumnView = {
  key: string
  x: number
  centre: number
  letter: string
  digit: string
  digitTone: string
  state: PickState
  addLabel: string
  removeLabel: string
  pickLabel: string
  /** Present when a counter can be added. */
  onAdd?: () => void
  /** Present when a counter can be removed. */
  onRemove?: () => void
  /** Present when the challenge is answered by touching a column. */
  onPick?: () => void
}

export type PlaceCounter = {
  key: string
  cx: number
  cy: number
  tone: string
  /** Seconds to wait before appearing: a traded counter lands after the ten have left. */
  delay: number
}

/** One of the ten counters that slide to the next column during a trade. */
export type PlaceGhost = {
  key: string
  cx: number
  cy: number
  dx: number
  tone: string
}

export type PlaceChartView = {
  viewBox: string
  label: string
  /** 'rtl' makes a chart wider than the screen open on its right-hand columns. */
  scrollDir: 'ltr' | 'rtl'
  frameClass: string
  groups: PlaceGroupView[]
  columns: PlaceColumnView[]
  counters: PlaceCounter[]
  ghosts: PlaceGhost[]
  comma: { x: number; tone: string } | null
  /** Frames the digits read together for "le nombre de". */
  bracket: { x: number; width: number } | null
}

export type PlaceChoice = {
  key: string
  label: string
  state: PickState
  onPick: () => void
}

/** One line of the panel under the chart: the number in digits, in words, as a sum. */
export type PlaceLine = {
  id: string
  label: string
  value: string
  style: string
  lang?: 'fr' | 'es'
}

export type PlaceValueView = {
  chart: PlaceChartView
  choices: PlaceChoice[]
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  lines: PlaceLine[]
  reading: string
}

export type PlaceValueChartProps = {
  chart: PlaceChartView
}
