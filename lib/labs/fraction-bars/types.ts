import type { SliderValue, StatItem } from '@/lib/controls/types'

export type Fraction = {
  numerator: number
  denominator: number
}

export type FractionSign = '<' | '=' | '>'

/** One cell of a bar: a part of a whole, coloured or not. */
export type BarCell = {
  key: string
  /** Position along the bar, from 0, counted across the wholes. */
  index: number
  x: number
  width: number
  isFilled: boolean
}

export type BarCellView = BarCell & {
  /** Present when the pupil can colour this bar. */
  onToggle?: () => void
}

export type BarView = {
  id: string
  /** "A = 3/4" */
  label: string
  y: number
  tone: string
  isEditable: boolean
  cells: BarCellView[]
  /** Outlines of the wholes, drawn over the cells. */
  wholes: { key: string; x: number; width: number }[]
}

export type SignChoice = {
  sign: FractionSign
  state: 'idle' | 'right' | 'wrong'
  onPick: () => void
}

export type FractionBarsState = {
  /** Which challenge of the list is on screen. */
  mission: number
  numerator: number
  denominator: number
  multiplier: number
  picked: FractionSign | null
}

export type FractionBarsView = {
  viewBox: string
  bars: BarView[]
  stepper: {
    label: string
    display: string
    canDecrease: boolean
    canIncrease: boolean
    onDecrease: () => void
    onIncrease: () => void
  } | null
  slider: {
    label: string
    display: string
    value: number
    min: number
    max: number
    step: number
    onChange: (value: SliderValue) => void
  } | null
  signs: SignChoice[]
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
