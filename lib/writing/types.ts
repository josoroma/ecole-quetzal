import type { ChangeEvent, ReactNode, RefObject } from 'react'

import type { LevelId } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'
import type { WritingDraft } from '@/lib/progress/schema'
import type {
  Glossed,
  PlanStep,
  SourceText,
  WordGroup,
  WritingSubject,
} from '@/lib/writing/schema'

/** The four moments of a text: prepare, write, reread, an adult reads. */
export type WritingMoment = 'preparer' | 'ecrire' | 'relire' | 'adulte'

/** Not started, started (text or ticks), or read by an adult (a level given). */
export type DraftStatus = 'vide' | 'en-cours' | 'lu'

export type LengthState = 'vide' | 'court' | 'cible' | 'long'

/** A subject without its content: enough for the index and its draft state. */
export type WritingRef = Pick<
  WritingSubject,
  'slug' | 'title' | 'level' | 'genre' | 'length'
>

/** One sentence of the pupil's text, as the remarks see it. */
export type Sentence = {
  text: string
  words: number
  hasCapital: boolean
  hasEnd: boolean
}

export type RepeatedWord = {
  word: string
  count: number
}

/** What the pure functions measure in a text. Counts, never a judgement. */
export type TextObservations = {
  words: number
  /** Written lines: the verses of a poem. */
  lines: number
  sentences: number
  length: LengthState
  /** The sentences that do not start with a capital. */
  noCapital: string[]
  /** The sentences with no punctuation mark at the end. */
  noEnd: string[]
  /** The sentences longer than the limit. */
  long: string[]
  repeated: RepeatedWord[]
}

/** The adult's grid read back: the best placed criterion and the lowest one. */
export type ReviewHighlights = {
  strength: string | null
  priority: string | null
}

export type MomentTab = {
  id: WritingMoment
  number: number
  label: string
  hint: string
  isCurrent: boolean
  onPick: () => void
}

export type CheckItem = {
  id: string
  label: string
  isChecked: boolean
  onToggle: () => void
}

/** One remark of the reread panel, already worded for the reader. */
export type RemarkView = {
  id: string
  title: string
  text: string
  /** True when there is nothing to look at again. */
  isFine: boolean
  /** Starts of the sentences concerned, or the repeated words. */
  excerpts: string[]
}

export type LevelChoice = {
  level: number
  label: string
  isPicked: boolean
  onPick: () => void
}

export type GridRow = {
  id: string
  label: string
  /** The level the adult gave, or null. */
  level: number | null
  isChecked: boolean
  pupilLabel: string
  choices: LevelChoice[]
}

export type HighlightView = {
  title: string
  text: string
  /** True when the text is a criterion of the grid, false for guidance. */
  isFound: boolean
}

export type SheetView = {
  pupil: string
  /** The day of the last change, written out, or '' before the first save. */
  date: string
  levels: { level: number; label: string }[]
}

export type WorkshopState = {
  moment: WritingMoment
  /** The text on screen, which may be ahead of the stored draft. */
  text: string
  draft: WritingDraft | undefined
  isSaved: boolean
  pupil: string
}

export type WorkshopActions = {
  onMoment: (moment: WritingMoment) => void
  onCheck: (id: string) => void
  onLevel: (id: string, level: number) => void
}

/** Everything the workshop of one subject draws, for one state and one language. */
export type WorkshopView = {
  locale: Locale
  moment: WritingMoment
  moments: MomentTab[]
  lengthLabel: string
  wordsLabel: string
  saveLabel: string
  hasText: boolean
  checklist: CheckItem[]
  checkSummary: string
  remarks: RemarkView[]
  remarksNote: string | null
  grid: GridRow[]
  gridSummary: string
  strength: HighlightView
  priority: HighlightView
  adultSteps: string[]
  next: { label: string; onNext: () => void } | null
  sheet: SheetView
}

export type WritingRowView = {
  slug: string
  href: string
  title: string
  genre: string
  lengthLabel: string
  status: DraftStatus
  statusLabel: string
}

export type WritingGroupView = {
  level: LevelId
  heading: string
  rows: WritingRowView[]
}

export type WritingParams = {
  params: Promise<{ sujet: string }>
}

export type WritingHubProps = {
  subjects: WritingRef[]
  locale: Locale
}

export type WritingListProps = {
  subjects: WritingRef[]
}

export type WritingViewProps = {
  subject: WritingSubject
  locale: Locale
}

export type WritingWorkshopProps = {
  subject: WritingSubject
}

export type WritingLimitsProps = {
  locale: Locale
}

export type WritingMomentsProps = {
  label: string
  moments: MomentTab[]
  topRef: RefObject<HTMLDivElement | null>
}

export type WritingPanelProps = {
  kind: string
  title: string
  hint?: string
  children: ReactNode
}

export type WritingPrepareProps = {
  subject: WritingSubject
  locale: Locale
}

export type WritingSourceProps = {
  source: SourceText
  locale: Locale
}

export type WritingPlanProps = {
  plan: PlanStep[]
  locale: Locale
}

export type WritingWordsProps = {
  groups: WordGroup[]
  locale: Locale
}

export type WritingExamplesProps = {
  examples: Glossed[]
  locale: Locale
}

export type WritingEditorProps = {
  subject: WritingSubject
  locale: Locale
  text: string
  wordsLabel: string
  lengthLabel: string
  saveLabel: string
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
  onBlur: () => void
}

export type WritingRereadProps = {
  locale: Locale
  text: string
  hasText: boolean
  checklist: CheckItem[]
  checkSummary: string
  remarks: RemarkView[]
  remarksNote: string | null
}

export type WritingReviewProps = {
  locale: Locale
  text: string
  hasText: boolean
  steps: string[]
  grid: GridRow[]
  gridSummary: string
  strength: HighlightView
  priority: HighlightView
  onPrint: () => void
}

export type WritingSheetProps = {
  subject: WritingSubject
  locale: Locale
  text: string
  grid: GridRow[]
  strength: HighlightView
  priority: HighlightView
  sheet: SheetView
}
