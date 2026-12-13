import type { ChangeEvent, KeyboardEvent } from 'react'

import type { Exercise } from '@/lib/exercises/schema'
import type { Locale } from '@/lib/i18n/types'

/** What the pupil has entered so far, in the shape each kind of exercise needs. */
export type ExerciseResponse =
  | { kind: 'choice'; value: string | null }
  | { kind: 'multi'; value: string[] }
  | { kind: 'truefalse'; value: boolean | null }
  | { kind: 'input'; value: string }
  | { kind: 'order'; value: string[] }
  | { kind: 'match'; value: Record<string, string> }
  | { kind: 'classify'; value: Record<string, string> }
  | { kind: 'cloze'; value: Record<string, number> }

export type ExerciseStatus = 'idle' | 'correct' | 'wrong'

/** How one option, chip or gap is drawn. */
export type ItemState = 'idle' | 'checked' | 'right' | 'wrong' | 'missed'

/** `practice` allows a second try and hints; `quiz` grades the first answer. */
export type RunMode = 'practice' | 'quiz'

export type ResponseUpdate = (
  update: (current: ExerciseResponse) => ExerciseResponse,
) => void

export type OptionView = {
  id: string
  text: string
  isChecked: boolean
  state: ItemState
  isDisabled: boolean
  onSelect: () => void
}

export type ChoiceView = {
  kind: 'choice'
  isMulti: boolean
  options: OptionView[]
}

export type InputView = {
  kind: 'input'
  value: string
  suffix: string
  inputMode: 'decimal' | 'text'
  state: ItemState
  isDisabled: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
}

export type OrderItemView = {
  id: string
  text: string
  state: ItemState
  isFirst: boolean
  isLast: boolean
  isDisabled: boolean
  onUp: () => void
  onDown: () => void
  /** In the line layout: moves a word between the bank and the answer. */
  onToggle: () => void
}

export type OrderView = {
  kind: 'order'
  layout: 'liste' | 'ligne'
  ids: string[]
  items: OrderItemView[]
  /** Line layout only: the words not placed yet. */
  bank: OrderItemView[]
  isDisabled: boolean
  onReorder: (ids: string[]) => void
}

export type MatchItemView = {
  id: string
  text: string
  isActive: boolean
  /** 1-based number shared by the two halves of a pair, 0 when unpaired. */
  pair: number
  state: ItemState
  isDisabled: boolean
  onPick: () => void
}

export type MatchView = {
  kind: 'match'
  left: MatchItemView[]
  right: MatchItemView[]
}

export type ChipView = {
  id: string
  text: string
  isActive: boolean
  state: ItemState
  isDisabled: boolean
  onPick: () => void
}

export type BinView = {
  id: string
  label: string
  chips: ChipView[]
  isTarget: boolean
  onDrop: () => void
}

export type ClassifyView = {
  kind: 'classify'
  pool: ChipView[]
  bins: BinView[]
}

export type GapView = {
  id: string
  options: string[]
  value: number
  state: ItemState
  isDisabled: boolean
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
}

export type ClozeSegmentView = {
  key: string
  text: string
  gap: GapView | null
}

export type ClozeView = {
  kind: 'cloze'
  segments: ClozeSegmentView[]
}

export type ExerciseBodyView =
  ChoiceView | InputView | OrderView | MatchView | ClassifyView | ClozeView

export type ExerciseFeedback = {
  isCorrect: boolean
  explanation: string
  /** The right answer in words, shown when the pupil missed it. */
  answer: string
}

export type ExerciseResult = {
  id: string
  isCorrect: boolean
  /** How many times the pupil pressed "check" before this result. */
  tries: number
}

export type UseExerciseOptions = {
  exercise: Exercise
  mode: RunMode
  onResult?: (result: ExerciseResult) => void
}

export type ExerciseCardProps = UseExerciseOptions & {
  /** "3 / 8" printed above the question. */
  counter?: string
  onContinue?: () => void
  continueLabel?: string
}

export type ChoiceBodyProps = { view: ChoiceView }
export type InputBodyProps = { view: InputView; label: string }
export type OrderBodyProps = { view: OrderView; help: string }
export type MatchBodyProps = { view: MatchView; help: string }
export type ClassifyBodyProps = { view: ClassifyView; help: string }
export type ClozeBodyProps = { view: ClozeView }

export type ExerciseBodyProps = {
  view: ExerciseBodyView
  locale: Locale
}

export type ExerciseRunProps = {
  /** Where the results are stored: `cm2/mathematiques/fractions`. */
  lessonKey: string
  exercises: Exercise[]
  mode: RunMode
  /**
   * `lesson` (default) stores stars for the lesson; `evaluation` keeps a mark
   * out of 20 under the key; `free` only counts the answers of the day.
   */
  scope?: RunScope
}

export type RunStep = {
  id: string
  state: 'todo' | 'current' | 'right' | 'wrong'
}

export type InlineCheckProps = {
  exercise: Exercise
}

export type FeedbackPanelProps = {
  status: ExerciseStatus
  feedback: ExerciseFeedback
  /** True when the pupil may still try again: the answer stays hidden. */
  canRetry: boolean
  hint: string
}

export type RunSummaryProps = {
  mode: RunMode
  correct: number
  total: number
  onRestart: () => void
}

export type RunStepsProps = {
  steps: RunStep[]
}

export type RunScope = 'lesson' | 'evaluation' | 'free'
