import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'
import type { LabSpecOf } from '@/lib/labs/types'

export type ConverterQuantity = LabSpecOf<'unit-converter'>['quantity']

/** The units of one quantity, from the largest to the smallest. */
export type QuantityChart = {
  units: string[]
  /** Digits one unit holds: 1 for lengths, masses and capacities, 2 for areas. */
  digits: 1 | 2
  /** The unit the lab starts on. */
  base: string
}

export type ConverterChallenge = {
  /** As a pupil types it: "3,5". */
  value: string
  from: string
  to: string
  /** One sentence that gives the measure a setting. */
  story?: L10n
}

/** A decimal number kept as digits, so no conversion ever rounds. */
export type Measure = {
  whole: string
  decimals: string
}

export type CellKind = 'typed' | 'added' | 'empty'

/** One digit place of the chart. */
export type ChartCell = {
  digit: string
  kind: CellKind
}

export type ChartLayout = {
  units: string[]
  digits: 1 | 2
  /** Unlabelled places left of the largest unit. */
  left: number
  slots: number
  slotWidth: number
  width: number
}

export type SlotView = ChartCell & {
  key: string
  x: number
  /** Centre of the place, where its digit is written. */
  centre: number
  width: number
  /** True outside the labelled columns. */
  isOverflow: boolean
}

export type ColumnState = 'idle' | 'source' | 'target'

export type ColumnView = {
  key: string
  unit: string
  x: number
  centre: number
  width: number
  state: ColumnState
  /** "Amener la virgule dans la colonne m" */
  label: string
  onPick: () => void
}

export type ConverterChartView = {
  viewBox: string
  slots: SlotView[]
  /** The places that hold a digit. */
  digits: SlotView[]
  columns: ColumnView[]
  /** Where the comma sits now; null while nothing is typed. */
  comma: { x: number; isWritten: boolean } | null
  /** Where the comma was in the typed number, when it has moved. */
  ghostX: number | null
  hops: { path: string; arrow: string } | null
  factor: { x: number; text: string } | null
}

export type UnitConverterChartProps = {
  chart: ConverterChartView
}

export type UnitChoice = {
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

export type UnitConverterState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The measure as typed: digits and at most one comma. */
  text: string
  from: string
  to: string
}

export type UnitConverterView = {
  chart: ConverterChartView
  input: {
    label: string
    placeholder: string
    value: string
    onChange: (event: { target: { value: string } }) => void
  }
  from: UnitChoice
  to: UnitChoice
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
