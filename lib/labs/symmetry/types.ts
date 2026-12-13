import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'
import type { SYMMETRY_TEXT } from '@/lib/labs/symmetry/constants'
import type { LabSpecOf } from '@/lib/labs/types'

export type SymmetryAxis = LabSpecOf<'symmetry'>['axis']

export type SymmetryTextKey = keyof typeof SYMMETRY_TEXT

/** A colour of the pencil: the SVG fill class, the swatch class and its name. */
export type SymmetryTone = {
  fill: string
  swatch: string
  name: L10n
}

/** A cell of the grid; `tone` indexes SYMMETRY_TONES. */
export type SymmetryCell = {
  col: number
  row: number
  tone: number
}

export type CellSide = 'figure' | 'mirror' | 'axis'

export type SymmetryState = {
  mission: number
  /** The cells the pupil coloured, all on the mirror side. */
  painted: SymmetryCell[]
  /** The colour the pencil paints with. */
  brush: number
  isFolded: boolean
}

/** How the pupil's cells compare with the mirror image of the figure. */
export type SymmetryCheck = {
  missing: SymmetryCell[]
  extra: SymmetryCell[]
  wrongTone: SymmetryCell[]
  placed: number
  total: number
  isComplete: boolean
}

export type SymmetryCellView = {
  key: string
  x: number
  y: number
  size: number
  fill: string | null
  isTappable: boolean
  ariaLabel: string
  onTap: () => void
}

export type SymmetryAxisLine = {
  x1: number
  y1: number
  x2: number
  y2: number
}

export type SymmetryMark = {
  key: string
  x: number
  y: number
  size: number
}

export type SymmetryFold = {
  /** CSS transform of the layer that holds the pupil's cells. */
  transform: string
  origin: string
  seconds: number
  /** Cells that do not meet their twin once folded. */
  marks: SymmetryMark[]
}

export type SymmetryView = {
  viewBox: string
  gridSize: number
  cells: SymmetryCellView[]
  painted: SymmetryCellView[]
  axis: SymmetryAxisLine
  fold: SymmetryFold
  brush: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  } | null
  actions: {
    fold: { label: string; onClick: () => void }
    clear: { label: string; isDisabled: boolean; onClick: () => void }
  }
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

export type SymmetryFigureProps = {
  view: SymmetryView
}
