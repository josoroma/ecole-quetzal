import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type WaterLevel = 'dry' | 'little' | 'right' | 'flood'
export type LightLevel = 'dark' | 'dim' | 'bright'
export type TempLevel = 'cold' | 'cool' | 'mild' | 'hot'

export type Conditions = {
  water: WaterLevel
  light: LightLevel
  temp: TempLevel
}

export type Factor = keyof Conditions

export type PotId = 'a' | 'b'

/** What the pupil sees in a pot at a given day. */
export type Fate =
  | 'seed'
  | 'dry'
  | 'cold'
  | 'rotten'
  | 'burnt'
  | 'green'
  | 'slow'
  | 'pale'
  | 'dead'

export type PlantResult = {
  fate: Fate
  /** In centimetres. */
  height: number
  /** Pairs of leaves. */
  pairs: number
  /** Days since the seed sprouted. */
  growthDays: number
  /** The seed has swollen and is about to sprout. */
  isSwollen: boolean
}

export type PlantGrowthState = {
  mission: number
  pots: Record<PotId, Conditions>
  days: number
  /** The pot the controls change. */
  selected: PotId
}

export type PlantMission =
  /** Both pots in good conditions: the bean grows. */
  | { kind: 'grow'; days: number; text: L10n; done: L10n }
  /** Change this one factor of pot A, nothing else, and read the result. */
  | {
      kind: 'test'
      factor: Factor
      level: WaterLevel | LightLevel | TempLevel
      days: number
      text: L10n
      done: L10n
    }
  /** The two pots start unfair: change one setting so only one thing differs. */
  | {
      kind: 'fair'
      a: Conditions
      b: Conditions
      days: number
      text: L10n
      done: L10n
    }
  /** Find one change that slows the plant without killing it. */
  | { kind: 'slow'; days: number; text: L10n; done: L10n }

/** Why a test is not ready to be read. */
export type SetupProblem =
  | { kind: 'ok' }
  | { kind: 'same' }
  | { kind: 'many'; factors: Factor[] }
  | { kind: 'wrongFactor'; factors: Factor[] }
  | { kind: 'wrongLevel' }

export type Shape =
  | { tone: string; d: string }
  | { tone: string; cx: number; cy: number; rx: number; ry: number }

export type KeyedShape = Shape & { key: string }

export type PotCaption = { key: string; text: string; differs: boolean }

export type PotView = {
  id: PotId
  /** Centre of the pot in the drawing. */
  x: number
  label: string
  ariaLabel: string
  isSelected: boolean
  onSelect: () => void
  /** Drawn around x = 0. */
  shapes: KeyedShape[]
  soilTone: string
  sunTone: string
  isFlooded: boolean
  isDark: boolean
  caption: PotCaption[]
}

export type ConditionControl = {
  factor: Factor
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

export type PlantGrowthView = {
  viewBox: string
  pots: PotView[]
  potChoice: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  controls: ConditionControl[]
  days: {
    label: string
    display: string
    value: number
    min: number
    max: number
    step: number
    onChange: (value: number | readonly number[]) => void
  }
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

export type PlantGrowthShapesProps = {
  shapes: KeyedShape[]
}

export type PlantGrowthPotProps = {
  pot: PotView
}
