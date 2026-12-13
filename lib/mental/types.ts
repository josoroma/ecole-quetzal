import type { ChoiceOption } from '@/lib/controls/types'
import type { L10n, Locale, LocaleProps } from '@/lib/i18n/types'
import type { MascotMood } from '@/lib/mascot/types'
import type { MentalSkill } from '@/lib/mental/schema'
import type { MentalRecord, Profile } from '@/lib/progress/schema'

/** A source of numbers from 0 to 1, seeded so a round can be dealt again. */
export type MentalRandom = () => number

/** One question with a single exact numeric answer. */
export type MentalQuestion = {
  /** What the pupil reads: "7 × 8", "La moitié de 15". */
  prompt: L10n
  /** The question with its answer: "7 × 8 = 56". */
  solved: L10n
  answer: number
}

/** The sentences with a quantity in them: "Le tiers de {n}". */
export type MentalPhraseKind =
  | 'double'
  | 'half'
  | 'third'
  | 'quarter'
  | 'threeQuarters'
  | 'tenth'
  | 'percent'

export type MentalPhrase = {
  prompt: L10n
  solved: L10n
}

export type MentalSkillInfo = {
  title: L10n
  /** One line on a skill card. */
  summary: L10n
  /** A way to work the calculation out, shown under the pad. */
  tip: L10n
  example: L10n
  /** Two or three characters for the badge of the card. */
  symbol: string
}

/** One minute against the clock, or ten questions with no clock. */
export type MentalMode = 'chrono' | 'libre'

export type MentalPhase = 'ready' | 'running' | 'done'

export type MentalPadKey =
  '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | ',' | 'effacer'

export type MentalKey = MentalPadKey | 'valider' | 'passer'

export type MentalAnswer = {
  question: MentalQuestion
  /** What was typed, with its comma; empty when the question was passed. */
  given: string
  isRight: boolean
}

export type MentalRoundState = {
  phase: MentalPhase
  /** The mode the round was started in. */
  mode: MentalMode
  /** Rounds started since the page opened: part of the seed. */
  plays: number
  questions: MentalQuestion[]
  /** Which question is on screen. */
  index: number
  input: string
  secondsLeft: number
  answers: MentalAnswer[]
  /** The record when the round started, to tell a new one. */
  bestBefore: number
}

export type MentalRoundContext = {
  skill: MentalSkill
  /** The mode the next round will start in. */
  mode: MentalMode
  record: MentalRecord
  tone: Profile['avatar']
}

export type MentalRoundActions = {
  onKey: (key: MentalKey) => void
  onStart: () => void
  onStop: () => void
}

export type MentalRingView = {
  /** Length of the whole circle, for `stroke-dasharray`. */
  length: number
  /** Part of the circle left blank, for `stroke-dashoffset`. */
  offset: number
  /** Seconds left, or "3/10" without the clock. */
  label: string
  labelSize: string
  ariaLabel: string
  tone: string
}

export type MentalFeedbackView = {
  id: string
  state: 'right' | 'wrong'
  /** "7 × 8 = 56" */
  solved: string
  /** What the pupil had typed, when it was something else. */
  detail: string
}

export type MentalBoardView = {
  ring: MentalRingView
  /** "Calcul 3 sur 10" while a round runs. */
  caption: string
  /** The question, or an example of one before the round. */
  prompt: string
  promptKey: string
  isRunning: boolean
  answer: string
  answerLabel: string
  scoreLabel: string
  score: string
  /** The last answer while a round runs. */
  feedback: MentalFeedbackView | null
  /** What the round will be, shown until it starts. */
  hint: string
  stopLabel: string
  onStop: () => void
}

export type MentalPadButton = {
  key: MentalPadKey
  label: string
  ariaLabel: string
  onPress: () => void
}

export type MentalPadView = {
  buttons: MentalPadButton[]
  /** True until the pupil starts the round. */
  isLocked: boolean
  okLabel: string
  okAriaLabel: string
  canValidate: boolean
  onValidate: () => void
  skipLabel: string
  onSkip: () => void
  startLabel: string
  onStart: () => void
}

export type MentalMissedItem = {
  id: string
  solved: string
  given: string
}

export type MentalResultView = {
  mood: MascotMood
  tone: Profile['avatar']
  score: string
  /** "/ 10" without the clock, empty with it. */
  outOf: string
  unit: string
  message: string
  missedTitle: string
  noMissed: string
  missed: MentalMissedItem[]
  replayLabel: string
  onReplay: () => void
}

/** Everything a round draws, with the figures the lab and the page read. */
export type MentalRoundView = {
  locale: Locale
  skill: MentalSkill
  phase: MentalPhase
  mode: MentalMode
  right: number
  answered: number
  bestBefore: number
  record: MentalRecord
  tipTitle: string
  tip: string
  board: MentalBoardView
  pad: MentalPadView
  result: MentalResultView | null
  onStart: () => void
  onStop: () => void
}

export type MentalTrainerState = {
  skill: MentalSkill | null
  mode: MentalMode
}

export type MentalSkillCard = {
  skill: MentalSkill
  symbol: string
  title: string
  summary: string
  hasRecord: boolean
  recordText: string
  /** "3 séries", or empty before the first one. */
  roundsText: string
  onPick: () => void
}

export type MentalTrainerView = {
  skill: MentalSkill | null
  mode: MentalMode
  /** Changes with the skill and the mode, so a new game starts clean. */
  gameKey: string
  modeLabel: string
  modeOptions: ChoiceOption[]
  modeHint: string
  onMode: (next: string[]) => void
  pickTitle: string
  cards: MentalSkillCard[]
  frameKind: string
  frameTitle: string
  backLabel: string
  switchLabel: string
  onBack: () => void
  onSwitchMode: () => void
}

export type MentalViewProps = LocaleProps

export type MentalSkillCardProps = {
  card: MentalSkillCard
}

export type MentalGameProps = {
  skill: MentalSkill
  mode: MentalMode
  backLabel: string
  switchLabel: string
  onBack: () => void
  onSwitchMode: () => void
}

export type MentalPlayProps = {
  round: MentalRoundView
}

export type MentalBoardProps = {
  board: MentalBoardView
}

export type MentalRingProps = {
  ring: MentalRingView
}

export type MentalPadProps = {
  pad: MentalPadView
}

export type MentalResultProps = {
  result: MentalResultView
}
