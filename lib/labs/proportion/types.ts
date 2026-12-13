import type { SliderValue, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'
import type { LabSpecOf } from '@/lib/labs/types'

export type Scenario = LabSpecOf<'proportion'>['scenario']

/** A name with its singular and its plural, for the unit of a row. */
export type UnitName = {
  one: L10n
  many: L10n
}

/** The three kinds of challenge: set the slider, find the second value, find the first. */
export type MissionKind = 'slide' | 'find-b' | 'find-a'

/**
 * One situation. The second row is the first one times `unit`: the values of
 * the second row are counted in hundredths, so every figure stays an integer.
 */
export type ScenarioData = {
  /** The pair the table starts from, as the lesson would write it. */
  base: { a: number; b: number }
  /** What one unit of the first row is worth in the second, in hundredths. */
  unit: number
  min: number
  max: number
  step: number
  rowA: L10n
  rowB: L10n
  unitA: UnitName
  unitB: UnitName
  /** Four values of the first row, for the challenges after the slider one. */
  ask: number[]
  /** The challenge sentences: {a} and {b} are filled with a value and its unit. */
  slide: L10n
  findB: L10n
  findA: L10n
  note: L10n
}

export type ProportionMission = {
  kind: MissionKind
  /** The value of the first row the challenge is about. */
  a: number
}

export type ProportionState = {
  mission: number
  /** The value of the first row now on the table. */
  a: number
  /** The first row's value or the second row's (in hundredths) last picked wrongly. */
  wrong: number | null
  /** A choice challenge was answered. */
  isSolved: boolean
}

export type TickTone = 'zero' | 'unit' | 'base' | 'now'

export type TickView = {
  key: string
  x: number
  tone: TickTone
  aText: string
  bText: string
  /** Joined to the other line by a dotted stroke. */
  isLinked: boolean
}

export type CellTone = 'ink' | 'unit' | 'now' | 'ask'

export type CellView = {
  key: string
  x: number
  y: number
  text: string
  tone: CellTone
}

export type TextView = {
  key: string
  x: number
  y: number
  text: string
}

export type BandView = {
  key: string
  x: number
  y: number
  width: number
  height: number
}

export type ArrowView = {
  key: string
  /** An SVG path from one column to the next. */
  path: string
  label: TextView
}

export type LineView = {
  key: string
  x1: number
  x2: number
  y: number
  title: TextView
}

export type ChoiceView = {
  value: number
  label: string
  state: ItemState
  onPick: () => void
}

export type ProportionControl = {
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  canDecrease: boolean
  canIncrease: boolean
  onChange: (value: SliderValue) => void
  onDecrease: () => void
  onIncrease: () => void
}

export type ProportionView = {
  viewBox: string
  /** The two rows, for assistive tech. */
  label: string
  bands: BandView[]
  heads: TextView[]
  rowLabels: TextView[]
  cells: CellView[]
  /** The cell the pupil has to find. */
  unknown: BandView | null
  arrows: ArrowView[]
  lines: LineView[]
  ticks: TickView[]
  choicesLabel: string
  choices: ChoiceView[]
  control: ProportionControl | null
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

export type ProportionChoicesProps = {
  /** Read by assistive tech; not shown. */
  label: string
  choices: ChoiceView[]
}
