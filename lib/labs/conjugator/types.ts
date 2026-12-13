import type { ChangeEvent } from 'react'

import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { Tense } from '@/lib/grammar/schema'

export type Auxiliary = 'avoir' | 'être'

export type VerbGroup = 1 | 2 | 3

/** The four families of passé simple endings: -ai, -is, -us, -ins. */
export type PastSimpleType = 'a' | 'i' | 'u' | 'in'

/** Tenses written in one word; the others need an auxiliary or have no subject. */
export type SimpleTense = Exclude<
  Tense,
  'passe-compose' | 'plus-que-parfait' | 'imperatif'
>

/**
 * One irregular verb written out. In `present` and `imperative`, "|" cuts the
 * stem from the ending; a form that starts with "|" is learnt whole.
 */
export type IrregularVerb = {
  present: readonly string[]
  imperfectStem: string
  /** What comes before -rai, -ras… and -rais, -rais… */
  futureStem: string
  pastSimple: { stem: string; type: PastSimpleType }
  participle: string
  auxiliary: Auxiliary
  /** tu, nous, vous. Left out: taken from the present. `null`: the verb has none. */
  imperative?: readonly string[] | null
}

/** A verb conjugated like another one: `prefix` replaces the first letters `strip`. */
export type DerivedVerb = {
  model: string
  strip: string
  prefix: string
  auxiliary?: Auxiliary
}

export type FormSplit = {
  stem: string
  ending: string
}

/** Everything the engine knows about one verb: its simple tenses, cut in two. */
export type VerbModel = {
  infinitive: string
  group: VerbGroup
  auxiliary: Auxiliary
  participle: string
  tenses: Record<SimpleTense, FormSplit[]>
  /** tu, nous, vous; `null` when the verb has no imperative. */
  imperative: FormSplit[] | null
}

export type FormRole =
  'stem' | 'ending' | 'irregular' | 'auxiliary' | 'participle'

export type FormPart = {
  text: string
  role: FormRole
}

export type ConjugatedForm = {
  /** 0 to 5: je, tu, il/elle, nous, vous, ils/elles. */
  person: number
  /** "j'", "je", "il/elle"; empty in the imperative. */
  subject: string
  parts: FormPart[]
  /** "j'ai mangé", "il/elle est allé(e)". */
  text: string
  /** What the voice reads: one pronoun, no brackets. */
  spoken: string
  /** The part a pupil fills in: the ending, a whole irregular form, or the auxiliary. */
  gap: string
  isWholeGap: boolean
}

export type Conjugation =
  | {
      kind: 'forms'
      infinitive: string
      tense: Tense
      group: VerbGroup
      auxiliary: Auxiliary
      participle: string
      forms: ConjugatedForm[]
    }
  /** The engine does not cover this verb: it shows nothing rather than guess. */
  | { kind: 'unknown'; infinitive: string }
  /** The verb exists but has no form in this tense (pouvoir, impératif). */
  | { kind: 'missing'; infinitive: string; tense: Tense }

export type Subject =
  'je' | 'tu' | 'il' | 'elle' | 'nous' | 'vous' | 'ils' | 'elles'

/** How a participle used with "être" is written: allé, allée, allés, allées, allé(e), allé(e)s. */
export type Agreement = 'm' | 'f' | 'mp' | 'fp' | 'x' | 'xp'

export type ConjugatorMode = 'observe' | 'practice'

export type ConjugatorState = {
  mode: ConjugatorMode
  /** Positions in the spec's lists. */
  verb: number
  tense: number
  /** Practice: rows already completed. */
  done: number[]
  /** Practice: the row the pupil chose; `null` means the first one left. */
  active: number | null
  /** Practice: the last wrong label, and the row it was tried on. */
  miss: { row: number; tile: string } | null
  /** Practice challenges completed: later ones add misleading labels. */
  solved: number
}

/** What the lab needs from `useSpeech`. */
export type ConjugatorSpeech = {
  isSupported: boolean
  speaking: string | null
  onSpeak: (id: string, text: string) => void
}

export type SegmentKind = FormRole | 'blank' | 'filled' | 'missed'

export type RowSegment = {
  key: string
  text: string
  kind: SegmentKind
  /** An auxiliary, or the gap that stands for it, is followed by a space. */
  isSpaced: boolean
  /** A label that has just been placed pops in. */
  isFresh: boolean
}

export type RowState = 'idle' | 'active' | 'right' | 'wrong'

export type ConjugatorListen = {
  label: string
  stopLabel: string
  isSpeaking: boolean
  onClick: () => void
}

export type ConjugatorRowView = {
  key: string
  /** "je", "j'", "(tu)". */
  pronoun: string
  /** After "j'" the verb follows with no space. */
  isElided: boolean
  segments: RowSegment[]
  state: RowState
  label: string
  /** Practice: makes this row the one that receives the next label. */
  onSelect?: () => void
  listen: ConjugatorListen | null
}

export type ConjugatorRowProps = {
  row: ConjugatorRowView
}

export type ConjugatorTile = {
  key: string
  /** "-ons", or a whole form such as "sommes". */
  label: string
  state: 'idle' | 'wrong'
  onPick: () => void
}

export type ConjugatorLegend = {
  role: FormRole
  label: string
}

export type ConjugatorView = {
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  verbs: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  tenses: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (event: ChangeEvent<HTMLSelectElement>) => void
  }
  modes: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  /** "aller · passé composé" */
  title: string
  /** Shown instead of the table: unknown verb, or no form in this tense. */
  message: string | null
  rows: ConjugatorRowView[]
  legend: ConjugatorLegend[]
  tiles: ConjugatorTile[]
  tilesLabel: string
  listenAll: ConjugatorListen | null
  stats: StatItem[]
  reading: string
}
