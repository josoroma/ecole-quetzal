import type { SliderValue, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type EuropeLayer = 'membres' | 'euro'

export type EuropeCountry = {
  id: string
  /** Two letters printed on the tile. */
  code: string
  name: L10n
  capital: L10n
  /** The name and capital the country had before `until`, when they changed. */
  before?: { until: number; name: L10n; capital: L10n }
  /** Year of entry into the Union. */
  entry: number
  /** Year the country left, when it did. */
  exit?: number
  /** Year the euro was adopted, or null when the country keeps its own money. */
  euro: number | null
  col: number
  row: number
}

export type EuropeState = {
  mission: number
  year: number
  layer: EuropeLayer
  selected: string | null
  /** True once the pupil has moved the year in this challenge. */
  moved: boolean
}

export type EuropeMission =
  { kind: 'find'; id: string; clue: L10n } | { kind: 'count'; target: number }

export type TileStatus = 'future' | 'member' | 'euro' | 'other' | 'former'

export type TileView = {
  id: string
  code: string
  x: number
  y: number
  size: number
  status: TileStatus
  isNew: boolean
  isSelected: boolean
  state: 'idle' | 'right' | 'wrong'
  ariaLabel: string
  onPick: () => void
}

export type EuropeView = {
  viewBox: string
  tiles: TileView[]
  slider: {
    label: string
    display: string
    value: number
    min: number
    max: number
    step: number
    onChange: (value: SliderValue) => void
  }
  jumps: { year: number; isActive: boolean; onPick: () => void }[]
  layer: {
    label: string
    options: { value: EuropeLayer; label: string }[]
    value: EuropeLayer
    onChange: (next: string[]) => void
  }
  panel: { title: string; facts: { label: string; value: string }[] } | null
  panelHint: string
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  stats: StatItem[]
  legend: string
  reading: string
}

export type EuropeUnionMapProps = {
  lab: EuropeView
}
