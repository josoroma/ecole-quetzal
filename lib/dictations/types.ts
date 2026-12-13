import type { RefObject } from 'react'

import type { Dictation, DictationPoint } from '@/lib/dictations/schema'
import type { Locale, Txt } from '@/lib/i18n/types'

export type DictationParams = {
  params: Promise<{ dictee: string }>
}

/** What the index needs of a dictation: never its text. */
export type DictationRef = {
  slug: string
  title: string
  level: Dictation['level']
  points: DictationPoint[]
}

export type DictationRow = {
  slug: string
  title: string
  href: string
  points: string[]
  best: string | null
  tries: string | null
}

export type DictationLevelRows = {
  id: Dictation['level']
  label: string
  title: string
  rows: DictationRow[]
}

export type DictationIndexProps = {
  dictations: DictationRef[]
}

export type DictationRunnerProps = {
  dictation: Dictation
}

/** One token of the model laid against the pupil's text. */
export type DiffOp = {
  kind: 'ok' | 'wrong' | 'missing' | 'extra'
  /** The model's token ('' for an extra one). */
  expected: string
  /** The pupil's token ('' for a missing one). */
  written: string
}

export type DictationGrade = {
  correct: number
  total: number
  mark: number
}

export type DictationPhase = 'prepare' | 'write' | 'reread' | 'correct' | 'done'

export type DictationStepView = {
  id: string
  label: string
  isCurrent: boolean
  isDone: boolean
}

export type DictationKeyView = {
  char: string
  onInsert: () => void
}

export type DictationEditorView = {
  text: string
  textareaRef: RefObject<HTMLTextAreaElement | null>
  keys: DictationKeyView[]
  onChange: (event: { target: { value: string } }) => void
}

export type DictationPrepareView = {
  words: { word: string; reason: Txt }[]
  names: string[]
  ruleTitle: Txt
  ruleText: Txt
  onStart: () => void
}

export type DictationWriteView = {
  editor: DictationEditorView
  isAdult: boolean
  hasVoice: boolean
  isSlow: boolean
  isWholeSpeaking: boolean
  isGroupSpeaking: boolean
  groupNumber: number
  groupTotal: number
  isFirstGroup: boolean
  isLastGroup: boolean
  adultGroups: string[]
  onToggleAdult: () => void
  onToggleSlow: () => void
  onListenWhole: () => void
  onListenGroup: () => void
  onPrevious: () => void
  onNext: () => void
  onFinish: () => void
}

export type DictationCheckView = {
  id: string
  label: Txt
  isChecked: boolean
  onToggle: () => void
}

export type DictationRereadView = {
  editor: DictationEditorView
  checks: DictationCheckView[]
  canContinue: boolean
  isWholeSpeaking: boolean
  canSpeak: boolean
  onListenWhole: () => void
  onBack: () => void
  onContinue: () => void
}

export type DictationRetypeView = {
  word: string
  value: string
  isRight: boolean
  onChange: (event: { target: { value: string } }) => void
}

export type DictationCorrectView = {
  items: DictationDiffItem[]
  wrong: number
  missing: number
  extra: number
  missed: { word: string; reason: Txt }[]
  retypes: DictationRetypeView[]
  onFinish: () => void
}

export type DictationResultView = {
  mark: string
  correct: number
  total: number
  message: Txt
  earlier: string[]
  onRestart: () => void
}

export type DictationSession = {
  locale: Locale
  title: string
  steps: DictationStepView[]
  phase: DictationPhase
  prepare: DictationPrepareView
  write: DictationWriteView
  reread: DictationRereadView
  correct: DictationCorrectView
  result: DictationResultView
}

/** One token of the correction, ready to draw. */
export type DictationDiffItem = {
  key: string
  className: string
  /** A token written right. */
  plain: string
  /** What the pupil wrote wrong or in excess. */
  struck: string
  /** The model's word, where the pupil's was wrong or missing. */
  fixed: string
}

export type DictationStepsProps = { steps: DictationStepView[] }

export type DictationEditorProps = DictationEditorView & { locale: Locale }

export type DictationPrepareProps = {
  view: DictationPrepareView
  locale: Locale
}

export type DictationWriteProps = { view: DictationWriteView; locale: Locale }

export type DictationRereadProps = { view: DictationRereadView; locale: Locale }

export type DictationCorrectProps = {
  view: DictationCorrectView
  locale: Locale
}

export type DictationResultProps = { view: DictationResultView; locale: Locale }
