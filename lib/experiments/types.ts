import type { ChangeEvent, ReactNode } from 'react'

import type {
  EXPERIMENTS_TEXT,
  STATUS_STYLES,
} from '@/lib/experiments/flow/constants'
import type { Experiment, ExperimentTheme } from '@/lib/experiments/schema'
import type { L10n, Locale } from '@/lib/i18n/types'
import type { ExperimentLog } from '@/lib/progress/schema'

/** Route params of /experiences/[experience]. */
export type ExperimentParams = {
  params: Promise<{ experience: string }>
}

export type ThemeGroup = {
  theme: ExperimentTheme
  /** Id of the section heading. */
  anchor: string
  title: L10n
  experiments: Experiment[]
}

export type ExperimentIndexProps = {
  groups: ThemeGroup[]
  locale: Locale
}

export type ExperimentCardProps = {
  experiment: Experiment
  locale: Locale
}

export type ExperimentFactsProps = {
  experiment: Experiment
  locale: Locale
}

export type FactChip = {
  key: string
  text: string
  isStrong: boolean
}

export type ExperimentDoneBadgeProps = {
  slug: string
}

export type ExperimentStatus = keyof typeof STATUS_STYLES

export type ExperimentViewProps = {
  experiment: Experiment
  /** French path of the related lab, or null when there is none. */
  labPath: string | null
  locale: Locale
}

export type ExperimentFlowProps = {
  experiment: Experiment
  labPath: string | null
}

/** The three notes the pupil writes. */
export type LogField = 'prediction' | 'observation' | 'conclusion'

/** What the pupil has typed and not yet seen saved. */
export type LogDrafts = Partial<Record<LogField, string>>

export type FlowState = {
  log: ExperimentLog
  drafts: LogDrafts
  ticks: Record<string, boolean>
  isRevealed: boolean
}

export type FlowActions = {
  onType: (field: LogField, value: string) => void
  onSave: () => void
  onTick: (key: string) => void
  onReveal: () => void
  onFinish: () => void
}

/** Which parts of the approach are open, in order. */
export type FlowStage = {
  isPlanOpen: boolean
  isObserveOpen: boolean
  canReveal: boolean
  isExplained: boolean
  canFinish: boolean
  isDone: boolean
}

export type FlowText = Record<keyof typeof EXPERIMENTS_TEXT, string>

export type StageView = {
  /** Anchor of the heading, for `aria-labelledby`. */
  id: string
  number: number
  title: string
  isOpen: boolean
  lockedText: string
}

export type NoteView = {
  id: string
  label: string
  value: string
  placeholder: string
  maxLength: number
  isReadOnly: boolean
  savedText: string
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
  onBlur: () => void
}

export type ChecklistItem = {
  key: string
  /** What the box shows before it is ticked: the step number, or nothing. */
  marker: string
  text: string
  /** A cheaper thing to use instead, already prefixed. */
  detail: string | null
  isDone: boolean
  onToggle: () => void
}

export type TableView = {
  columns: string[]
  rows: string[]
  /** The columns the pupil fills in: every column but the first. */
  blanks: string[]
}

export type ExperimentFlowView = {
  locale: Locale
  text: FlowText
  experiment: Experiment
  /** What each drawing shows, in words. */
  captions: { before: string; after: string }
  stages: Record<
    'predict' | 'plan' | 'observe' | 'explain' | 'retain',
    StageView
  >
  predictPrompt: string
  prediction: NoteView
  material: ChecklistItem[]
  safety: string
  adultLine: string | null
  steps: ChecklistItem[]
  stepsCounter: string
  observePrompt: string
  table: TableView | null
  onUseTable: () => void
  observation: NoteView
  canReveal: boolean
  isExplained: boolean
  onReveal: () => void
  explanation: string
  misconception: string
  conclusion: NoteView
  canFinish: boolean
  isDone: boolean
  onFinish: () => void
  further: string
  lab: { name: string; href: string } | null
}

export type ExperimentStageProps = {
  stage: StageView
  children: ReactNode
}

export type ExperimentNoteProps = {
  note: NoteView
}

export type ExperimentChecklistProps = {
  title: string
  items: ChecklistItem[]
  counter?: string
}

export type ExperimentTableProps = {
  table: TableView
  caption: string
}
