import type { StatItem } from '@/lib/controls/types'
import type {
  BoxView,
  Decimal,
  DigitKey,
  SegmentView,
} from '@/lib/labs/column-operation/types'
import type { SPRING } from '@/lib/motion/constants'

/** One division to set out: the quotient is carried to `places` digits after the comma. */
export type DivisionTask = {
  dividend: Decimal
  divisor: number
  places: number
}

/** One digit of the quotient: "dans 47, combien de fois 6 ?". */
export type DivisionStep = {
  /** The number being divided at this step. */
  partial: number
  digit: number
  product: number
  rest: number
  /** Line of the working where `partial` stands: 0 is the dividend itself. */
  line: number
  /** Columns of the first and last digit of `partial`, counted from the left. */
  start: number
  end: number
  /** The digit brought down next, or null when the division stops here. */
  brought: number | null
  /** The digit brought down is the first one after the comma. */
  opensDecimals: boolean
}

export type DivisionPlan = {
  task: DivisionTask
  /** Digit columns of the working: the dividend and the zeros added after it. */
  columns: number
  /** Digits of the dividend before the comma. */
  whole: number
  /** The number that was too small before one more digit was taken, if any. */
  lead: number | null
  steps: DivisionStep[]
  /** Lines of working under the dividend. */
  lines: number
  quotient: Decimal
  remainder: Decimal
}

export type DivisionLayout = {
  width: number
  height: number
  /** Left edge of the column of the minus signs. */
  left: number
  /** The vertical stroke of the "potence". */
  bar: number
  /** Left edge of the divisor and of the quotient. */
  right: number
  end: number
}

export type DivisionTone =
  'ink' | 'ghost' | 'answer' | 'product' | 'rest' | 'brought' | 'final' | 'sign'

export type DivisionInk = {
  key: string
  x: number
  y: number
  text: string
  tone: DivisionTone
}

export type DivisionEntrance = {
  /** Where the piece comes from: a digit brought down starts on the dividend. */
  enter: { opacity: number; y: number }
  transition: typeof SPRING & { delay: number }
}

export type DivisionWritten = DivisionInk & DivisionEntrance

export type DivisionRule = SegmentView & DivisionEntrance

export type DivisionState = {
  /** Which division of the series is on the sheet. */
  mission: number
  /** Digits of the quotient found so far. */
  entered: number
  /** The last digit that was not the right one. */
  wrong: number | null
}

export type DivisionView = {
  viewBox: string
  /** "475 ÷ 6", for assistive tech. */
  label: string
  inked: DivisionInk[]
  written: DivisionWritten[]
  /** The two strokes of the "potence". */
  frame: SegmentView[]
  rules: DivisionRule[]
  focus: BoxView | null
  target: BoxView | null
  keypadLabel: string
  keys: DigitKey[]
  /** What the lab wrote after the last right digit. */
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
