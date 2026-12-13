import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'

/** What is in the beaker first. */
export type MixBase = 'water' | 'sand'

/** What the pupil adds to it. */
export type MixAdded =
  'salt' | 'sugar' | 'syrup' | 'sand' | 'oil' | 'iron' | 'gravel'

export type MixIngredient = MixBase | MixAdded

export type MixtureId =
  | 'water-salt'
  | 'water-sugar'
  | 'water-syrup'
  | 'water-sand'
  | 'water-oil'
  | 'sand-iron'
  | 'sand-gravel'

export type MixKind = 'homogeneous' | 'heterogeneous'

export type MixMethod =
  'filtration' | 'decantation' | 'evaporation' | 'sieving' | 'magnet'

export type MixTone =
  | 'water'
  | 'syrup'
  | 'oil'
  | 'sandBed'
  | 'sand'
  | 'gravel'
  | 'iron'
  | 'crystal'
  | 'deposit'

/**
 * One layer of what a container holds. `from` and `to` are shares of the
 * container's height, counted from its bottom.
 */
export type MixPart =
  | { kind: 'band'; tone: MixTone; from: number; to: number }
  | {
      kind: 'grains'
      tone: MixTone
      count: number
      radius: number
      from: number
      to: number
    }

export type MixContentId =
  | 'empty'
  | 'water'
  | 'syrupWater'
  | 'sandyWater'
  | 'oil'
  | 'oilLayers'
  | 'sand'
  | 'sandIron'
  | 'sandGravel'
  | 'crystals'
  | 'deposit'
  | 'heapSand'
  | 'heapSandIron'
  | 'heapSandGravel'
  | 'heapGravel'
  | 'heapIron'

export type MixReason =
  | 'filterHolds'
  | 'dissolvedPasses'
  | 'oilThroughFilter'
  | 'nothingFlows'
  | 'sandSettles'
  | 'oilFloats'
  | 'nothingSettles'
  | 'noLiquidToSettle'
  | 'solidStays'
  | 'syrupStays'
  | 'slowButWorks'
  | 'oilLid'
  | 'noWater'
  | 'sieveSorts'
  | 'sameSize'
  | 'liquidPasses'
  | 'fineSand'
  | 'ironAttracted'
  | 'noIron'

export type MixResult = {
  works: boolean
  reason: MixReason
  /** What stays in the filter, in the sieve or on the magnet. */
  upper: MixContentId
  /** What ends up in the container underneath. */
  lower: MixContentId
}

export type Mixture = {
  id: MixtureId
  base: MixBase
  added: MixAdded
  kind: MixKind
  before: MixContentId
  /** Grams of the base and of what is added: the mass of the mixture is their sum. */
  masses: [number, number]
  look: L10n
  results: Record<MixMethod, MixResult>
}

export type MixRegion = { x: number; y: number; width: number; height: number }

/** A challenge: a kind of mixture to prepare, or a mixture to separate (with one method when given). */
export type MixMission = {
  text: L10n
  done: L10n
  kind?: MixKind
  mixture?: MixtureId
  method?: MixMethod
}

export type MixHint =
  | 'hintHomogeneous'
  | 'hintHeterogeneous'
  | 'hintOtherMixture'
  | 'hintPickMethod'
  | 'hintOtherMethod'

export type MixturesState = {
  /** Which challenge of the list is on screen. */
  mission: number
  base: MixBase
  added: MixAdded | null
  method: MixMethod | null
}

export type MixBandView = {
  key: string
  x: number
  y: number
  width: number
  height: number
  tone: string
}

export type MixGrainView = {
  key: string
  x: number
  y: number
  r: number
  tone: string
}

export type MixContentView = {
  bands: MixBandView[]
  grains: MixGrainView[]
}

export type MixChipView = {
  id: string
  label: string
  state: ItemState
  isDisabled: boolean
  onPick: () => void
}

export type MixAfterView = {
  key: string
  method: MixMethod
  label: string
  upper: MixContentView
  lower: MixContentView
  /** Short words written beside the two containers. */
  upperTag: string
  lowerTag: string
  /** Water leaving as vapour. */
  hasVapour: boolean
  /** Liquid dripping from the funnel. */
  hasDrip: boolean
  verdictTone: string
  verdictMark: string
}

export type MixturesContentProps = {
  content: MixContentView
}

export type MixturesToolProps = {
  method: MixMethod
  hasVapour: boolean
  hasDrip: boolean
}

export type MixturesChipsProps = {
  label: string
  chips: MixChipView[]
}

export type MixturesView = {
  viewBox: string
  caption: string
  beforeKey: string
  before: MixContentView
  after: MixAfterView | null
  labels: { base: string; added: string; method: string; before: string }
  bases: MixChipView[]
  additions: MixChipView[]
  methods: MixChipView[]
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

export type MixMissionStatus = { isDone: boolean; hint: MixHint | null }
