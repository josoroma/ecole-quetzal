import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { LabSpecOf } from '@/lib/labs/types'
import type { MascotMood } from '@/lib/mascot/types'

export type VocabCard = LabSpecOf<'vocab-cards'>['cards'][number]

export type VocabLanguage = LabSpecOf<'vocab-cards'>['language']

export type VocabActivity = 'look' | 'match' | 'listen'

export type VocabSide = 'word' | 'picture'

export type VocabCardsState = {
  activity: VocabActivity
  /** Rounds finished in the current activity: later rounds are larger. */
  round: number
  /** Look: cards already opened. */
  seen: number[]
  /** Match: the tile that waits for its partner. */
  picked: { side: VocabSide; card: number } | null
  /** Match: cards whose word and picture are joined. */
  matched: number[]
  /** Match: the last pair that did not go together. */
  miss: { word: number; picture: number } | null
  /** Listen: position in the series of words. */
  step: number
  /** Listen: wrong pictures already tried for this word. */
  tried: number[]
  isFound: boolean
  isWordShown: boolean
}

/** What the lab needs from `useSpeech`. */
export type VocabSpeech = {
  isSupported: boolean
  speaking: string | null
  isSlow: boolean
  onSpeak: (id: string, text: string) => void
  onToggleSlow: () => void
}

/** The cards of one matching round, in the order of each column. */
export type MatchRound = {
  words: number[]
  pictures: number[]
}

/** One series to recognise by ear: the words in order, and the pictures offered for each. */
export type ListenRound = {
  targets: number[]
  choices: number[][]
}

export type LookCardState = 'idle' | 'seen' | 'speaking'

export type LookCardView = {
  key: string
  picture: string
  word: string
  /** Hidden until the card is opened. */
  translation: string | null
  state: LookCardState
  label: string
  onOpen: () => void
}

export type MatchTileView = {
  key: string
  side: VocabSide
  /** The word, or the emoji. */
  text: string
  /** Once joined, the other half of the pair. */
  partner: string | null
  label: string
  state: ItemState
  isLocked: boolean
  onPick: () => void
}

export type ListenChoiceView = {
  key: string
  picture: string
  label: string
  state: ItemState
  isLocked: boolean
  onPick: () => void
}

export type VocabAction = {
  label: string
  onClick: () => void
}

export type ListenPanelView = {
  /** Absent when the device cannot read aloud. */
  listen: (VocabAction & { isSpeaking: boolean }) | null
  /** The written word, once found or asked for. */
  word: string | null
  translation: string | null
  reveal: VocabAction | null
  columns: 2 | 3
  choices: ListenChoiceView[]
  next: VocabAction | null
  mood: MascotMood
}

export type VocabCardsView = {
  language: VocabLanguage
  activities: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  cards: LookCardView[]
  words: MatchTileView[]
  pictures: MatchTileView[]
  wordsLabel: string
  picturesLabel: string
  listen: ListenPanelView | null
  slow: { label: string; isOn: boolean; onToggle: () => void } | null
  stats: StatItem[]
  reading: string
}

export type VocabCardsLookProps = {
  cards: LookCardView[]
  language: VocabLanguage
}

export type VocabCardsMatchProps = {
  words: MatchTileView[]
  pictures: MatchTileView[]
  wordsLabel: string
  picturesLabel: string
  language: VocabLanguage
}

export type VocabCardsListenProps = {
  panel: ListenPanelView
  language: VocabLanguage
}

export type VocabCardsTileProps = {
  tile: MatchTileView
  language: VocabLanguage
}
