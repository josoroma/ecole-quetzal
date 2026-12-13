import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { LabSpecOf } from '@/lib/labs/types'

export type OperationKind = LabSpecOf<'column-operation'>['operation']

/**
 * A number as the digits a pupil writes, most significant first, and how
 * many of them stand after the comma: 12,75 is [1, 2, 7, 5] with scale 2.
 */
export type Decimal = {
  digits: number[]
  scale: number
}

/** One operation to set out. A subtraction keeps the larger number in `a`. */
export type Sum = {
  kind: OperationKind
  a: Decimal
  b: Decimal
}

/** The name of a rank: "dizaine", "dizaines", "des dizaines". */
export type PlaceName = {
  one: string
  many: string
  column: string
}

export type DigitTone =
  'ink' | 'ghost' | 'shift' | 'answer' | 'carry' | 'ten' | 'sign'

/** A cell of the sheet: a row and a column counted from the right. */
export type CellRef = {
  row: string
  column: number
}

export type SheetCell = CellRef & {
  text: string
  tone: DigitTone
  /** Carries of a multiplication line are wiped when the next line starts. */
  group?: string
}

export type SheetComma = {
  row: string
  /** Digit columns that stand to the right of the comma. */
  decimals: number
  tone: DigitTone
}

export type SheetRow = {
  id: string
  size: 'small' | 'big'
  sign: string | null
  /** A line is ruled above this row. */
  hasRule: boolean
}

/** What a step shows before its sentence: a shifted line, or the final addition. */
export type StepLead =
  | { type: 'shift'; multiplier: number; place: number; zeros: number }
  | { type: 'lines' }

/** The numbers a step talks about. The sentences are built from them. */
export type StepSay =
  | {
      type: 'sum'
      sign: string
      terms: number[]
      carry: number
      total: number
      /** Rank of the column (0 units, 1 tens, -1 tenths), when it has a name. */
      place: number | null
      lead: StepLead | null
    }
  | { type: 'alone'; digit: number; place: number | null }
  | { type: 'last-carry'; digit: number }
  | { type: 'minus'; top: number; bottom: number; place: number }
  | {
      type: 'break'
      top: number
      bottom: number
      more: number
      place: number
      /** The neighbour was 0: the ten came from further left. */
      isFar: boolean
    }
  | { type: 'comma'; count: number }

/** One digit for the pupil to find. */
export type SheetStep = {
  /** Where the digit is written; null when the answer is a count (the comma). */
  row: string | null
  column: number
  digit: number
  group: string
  /** The cells the computation reads. */
  focus: CellRef[]
  /** Written by the lab when the step starts: broken tens, shift zeros. */
  before: SheetCell[]
  struck: CellRef[]
  /** Written by the lab once the digit is right: the carry. */
  after: SheetCell[]
  comma: SheetComma | null
  say: StepSay
}

export type Sheet = {
  kind: OperationKind
  /** Digit columns in use, without the column of the sign. */
  columns: number
  rows: SheetRow[]
  cells: SheetCell[]
  commas: SheetComma[]
  steps: SheetStep[]
  result: Decimal
}

export type LaidRow = SheetRow & {
  top: number
  height: number
}

export type SheetLayout = {
  columns: number
  rows: LaidRow[]
  width: number
  height: number
}

export type ColumnOperationState = {
  /** Which operation of the series is on the sheet. */
  mission: number
  /** Steps answered so far. */
  entered: number
  /** The last digit that was not the right one. */
  wrong: number | null
}

export type InkView = {
  key: string
  x: number
  y: number
  text: string
  tone: DigitTone
}

export type WrittenView = InkView & {
  /** Where the digit comes from when it appears; false when it was there from the start. */
  enter: { opacity: number; y: number } | false
}

export type BoxView = {
  key: string
  x: number
  y: number
  width: number
  height: number
}

export type SegmentView = {
  key: string
  x1: number
  y1: number
  x2: number
  y2: number
}

export type DigitKey = {
  digit: number
  label: string
  state: ItemState
  isDisabled: boolean
  onPick: () => void
}

export type DigitKeypadProps = {
  /** Read by assistive tech; not shown. */
  label: string
  keys: DigitKey[]
}

export type ColumnOperationView = {
  viewBox: string
  /** "47,8 + 6,75", for assistive tech. */
  label: string
  inked: InkView[]
  written: WrittenView[]
  rules: SegmentView[]
  strikes: SegmentView[]
  focus: BoxView[]
  target: BoxView | null
  keypadLabel: string
  keys: DigitKey[]
  /** What the last right digit meant: "7 + 8 = 15 : j'écris 5, je retiens 1." */
  told: string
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
