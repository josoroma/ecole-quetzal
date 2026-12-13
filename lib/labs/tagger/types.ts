import type { StatItem } from '@/lib/controls/types'
import type { GrammarTag } from '@/lib/grammar/schema'
import type { LabSpecOf } from '@/lib/labs/types'

/** One word or group of a sentence, as the lesson wrote it. */
export type TaggerToken =
  LabSpecOf<'tagger'>['sentences'][number]['tokens'][number]

/** What "Vérifier" says of one token. `missed` is counted, never drawn. */
export type TokenGrade = 'none' | 'right' | 'wrong' | 'missed'

/** How a token is outlined after "Vérifier". */
export type TokenMark = 'none' | 'right' | 'wrong'

export type StepState = 'todo' | 'current' | 'done'

/** Token index → the label the pupil put on it. */
export type TaggerLabels = Partial<Record<number, GrammarTag>>

export type TaggerState = {
  /** Which sentence of the spec is on screen. */
  sentence: number
  /** The label the next tap puts down. `null` means the first of the palette. */
  active: GrammarTag | null
  labels: TaggerLabels
  isChecked: boolean
  /** Sentences solved in this round. */
  solved: number[]
}

export type TaggerUpdate = (
  change: (current: TaggerState) => TaggerState,
) => void

/** Colour classes of one label, taken from GRAMMAR_TAGS. */
export type TagTone = {
  text: string
  bg: string
  line: string
}

export type MissingTag = {
  tag: GrammarTag
  count: number
}

export type TaggerLabelView = {
  tag: GrammarTag
  label: string
  short: string
  tone: TagTone
  isActive: boolean
  onPick: () => void
}

export type TaggerTokenView = {
  key: string
  text: string
  /** Punctuation is drawn as plain text; everything else can be tapped. */
  isTaggable: boolean
  isLocked: boolean
  /** Colours of the label on this token, if any. */
  tone: TagTone | null
  /** Short name of the label: "N", "COD". Empty without a label. */
  short: string
  mark: TokenMark
  ariaLabel: string
  onTap: () => void
}

export type TaggerView = {
  paletteLabel: string
  palette: TaggerLabelView[]
  /** "Phrase 2 / 4" */
  counter: string
  steps: { key: string; state: StepState }[]
  sentenceLabel: string
  tokens: TaggerTokenView[]
  check: { label: string; isDisabled: boolean; onCheck: () => void }
  clear: { label: string; isDisabled: boolean; onClear: () => void }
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
