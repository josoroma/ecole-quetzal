import type { StatItem } from '@/lib/controls/types'

export type BarQuestionKind = 'largest' | 'smallest' | 'difference' | 'total'

/** The graduation of the axis: what one step is worth and how many there are. */
export type BarScale = {
  /** The value of one step of a bar. */
  step: number
  /** Steps from zero to the end of the axis. */
  count: number
  /** A graduation mark every this many steps. */
  tickEvery: number
}

export type BarQuestion = {
  kind: BarQuestionKind
  /** The bars the question is about. */
  indexes: number[]
  /** The right answer: a bar index for largest and smallest, a number otherwise. */
  answer: number
  /** What the pupil can pick: bar indexes or numbers, the right one included. */
  options: number[]
}

export type BarChartState = {
  /** 0 builds the chart; 1 and more are the questions. */
  mission: number
  /** The length of each bar, in steps. */
  steps: number[]
  selected: number
  dragging: number | null
  touched: boolean
  /** The option the pupil picked in the last question. */
  picked: number | null
}

/** What a bar needs from a pointer event. */
export type BarPointer = {
  clientX: number
  pointerId: number
  currentTarget: {
    setPointerCapture: (pointerId: number) => void
    ownerSVGElement: {
      getBoundingClientRect: () => { left: number; width: number }
    } | null
  }
}

export type BarKey = {
  key: string
  preventDefault: () => void
}

export type BarSlider = {
  role: 'slider'
  tabIndex: 0
  'aria-label': string
  'aria-valuemin': number
  'aria-valuemax': number
  'aria-valuenow': number
  'aria-valuetext': string
}

export type BarTone = 'build' | 'right' | 'asked' | 'dim'

export type BarView = {
  key: string
  lines: string[]
  labelY: number
  /** Top of the row, which is also where the track starts. */
  rowY: number
  barY: number
  width: number
  handleX: number
  valueText: string
  tone: BarTone
  isSelected: boolean
  slider?: BarSlider
  onDown?: (event: BarPointer) => void
  onMove?: (event: BarPointer) => void
  onUp?: () => void
  onKey?: (event: BarKey) => void
}

export type AxisView = {
  unit: string
  ticks: { key: string; x: number; text: string }[]
  top: number
  bottom: number
}

export type PlotView = {
  viewBox: string
  axis: AxisView
  bars: BarView[]
}

export type TableRow = {
  key: string
  label: string
  value: string
  /** The pupil's bar, while the chart is being built. */
  mine: string | null
  isMatch: boolean
}

export type TableView = {
  caption: string
  labelHead: string
  valueHead: string
  mineHead: string | null
  rows: TableRow[]
}

export type BarChoice = {
  key: string
  label: string
  state: 'idle' | 'right' | 'wrong'
  onPick: () => void
}

export type BarChartView = {
  plot: PlotView
  table: TableView
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  /** Moves the selected bar, while the chart is being built. */
  stepper: {
    label: string
    display: string
    canDecrease: boolean
    canIncrease: boolean
    onDecrease: () => void
    onIncrease: () => void
  } | null
  choices: BarChoice[]
  stats: StatItem[]
  reading: string
}

export type BarChartPlotProps = {
  plot: PlotView
}

export type BarChartTableProps = {
  table: TableView
}
