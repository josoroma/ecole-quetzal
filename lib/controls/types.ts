import type { ChangeEvent, ReactNode } from 'react'

export type SliderValue = number | readonly number[]

export type SliderFieldProps = {
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: SliderValue) => void
}

export type StatTone = 'default' | 'good' | 'bad' | 'accent'

export type StatItem = {
  id: string
  label: string
  value: string
  hint?: string
  tone?: StatTone
}

export type StatProps = Omit<StatItem, 'id'>

export type StatRowProps = {
  stats: StatItem[]
  className?: string
}

export type ChoiceOption<Value extends string = string> = {
  value: Value
  label: string
}

export type ChoiceFieldProps = {
  /** Read by assistive tech; not shown. */
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

export type ControlGridProps = {
  children: ReactNode
  className?: string
}

export type ReadingProps = {
  children: ReactNode
}

export type SelectFieldProps = {
  /** Read by assistive tech; not shown. */
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
}

/** A value changed with a minus and a plus button: easier than a slider for small whole numbers. */
export type StepperFieldProps = {
  label: string
  display: string
  canDecrease: boolean
  canIncrease: boolean
  onDecrease: () => void
  onIncrease: () => void
}

export type LabStageProps = {
  children: ReactNode
  className?: string
}

/** The challenge of a lab: what to do, whether it is done, and how to get the next one. */
export type LabMissionProps = {
  text: string
  /** Shown instead of the text once the challenge is met. */
  doneText: string
  isDone: boolean
  nextLabel: string
  onNext: () => void
}
