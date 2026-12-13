import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { LabSpecOf } from '@/lib/labs/types'

/** Masculine or feminine, singular or plural: the four forms of a noun group. */
export type AgreementForm = 'ms' | 'fs' | 'mp' | 'fp'

export type Gender = 'masculin' | 'feminin'

export type GrammaticalNumber = 'singulier' | 'pluriel'

export type AgreementFeature = 'gender' | 'number'

export type FormFeatures = {
  gender: Gender
  number: GrammaticalNumber
}

/** `observer`: two switches change the group. `defi`: the pupil builds a form. */
export type AgreementMode = 'observer' | 'defi'

export type AgreementSpec = LabSpecOf<'agreement'>

export type AgreementPhrase = AgreementSpec['phrases'][number]

/** The three words of the group, in the order of the spec. */
export type SlotKey = 'determinant' | 'nom' | 'adjectif'

/** One word in its four forms. */
export type WordForms = Record<AgreementForm, string>

export type AgreementState = {
  mode: AgreementMode
  /** Which challenge of each mode is on screen. */
  observed: number
  challenged: number
  /** The form the switches show. */
  form: AgreementForm
  /** The word picked for each slot in a "défi"; `null` before the pick. */
  picks: (string | null)[]
}

export type AgreementUpdate = (
  change: (current: AgreementState) => AgreementState,
) => void

export type AgreementMission = {
  phrase: number
  target: AgreementForm
}

/** A word cut into what stays and what the feminine and the plural change. */
export type WordSegments = {
  stem: string
  gender: string
  number: string
}

export type CardState = 'idle' | 'empty' | 'right' | 'wrong'

export type CardBox = {
  x: number
  width: number
  centre: number
  /** Set only when a very long word has to be squeezed into its card. */
  textLength: number | undefined
}

export type CardLayout = {
  fontSize: number
  boxes: CardBox[]
}

export type CardView = CardBox & {
  key: SlotKey
  /** Changes with the word, so a new word can slide in. */
  wordKey: string
  /** "déterminant", "nom", "adjectif" */
  caption: string
  state: CardState
  /** The word in its parts; a lone "?" while the pupil has not picked it. */
  segments: WordSegments
  fontSize: number
  textY: number
}

/** The link from the noun to a word that agrees with it. */
export type ArcView = {
  key: string
  path: string
  /** The three corners of the arrow head. */
  head: string
}

export type BadgeView = {
  x: number
  width: number
  centre: number
  text: string
}

export type SwitchOption = {
  value: string
  label: string
  isOn: boolean
  onPick: () => void
}

export type SwitchView = {
  key: AgreementFeature
  label: string
  options: SwitchOption[]
}

export type PickOption = {
  key: string
  text: string
  state: ItemState
  isPicked: boolean
  isLocked: boolean
  onPick: () => void
}

export type PickRow = {
  key: SlotKey
  label: string
  options: PickOption[]
}

export type AgreementView = {
  viewBox: string
  stageLabel: string
  cards: CardView[]
  arcs: ArcView[]
  badge: BadgeView
  /** Centre of the noun card, where the badge is tied to it. */
  stemX: number
  modes: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  switches: SwitchView[]
  rows: PickRow[]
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

/** What the drawing of the group needs from the view. */
export type AgreementGroupProps = Pick<
  AgreementView,
  'viewBox' | 'stageLabel' | 'cards' | 'arcs' | 'badge' | 'stemX'
>
