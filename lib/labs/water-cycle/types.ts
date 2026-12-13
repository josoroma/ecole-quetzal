import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'

export type CycleStage =
  'evaporation' | 'condensation' | 'precipitation' | 'runoff' | 'infiltration'

/** Where the followed drop can be. */
export type CyclePlace = 'sea' | 'sky' | 'cloud' | 'ground' | 'aquifer'

export type CyclePoint = { x: number; y: number }

export type CycleStageInfo = {
  /** Position in the journey. Runoff and infiltration share the last rank. */
  rank: number
  /** Places a drop can leave through this stage. */
  from: CyclePlace[]
  to: CyclePlace
  /** Centre of the round button in the landscape. */
  spot: CyclePoint
  /** Centre of the name shown while the stage plays. */
  label: CyclePoint
  name: L10n
  /** Name of the button for screen readers: a place, so it does not give the stage away. */
  where: L10n
  /** The state of the water during the stage. */
  water: L10n
  reading: L10n
  find: L10n
  clue: L10n
  found: L10n
}

export type CyclePlaceInfo = {
  x: number
  y: number
  name: L10n
  /** What to do when the drop is here. */
  prompt: L10n
}

export type CycleMission =
  | { kind: 'find'; stage: CycleStage }
  | { kind: 'order' }
  | { kind: 'follow'; through: CyclePlace | null }

export type CycleSpotState = 'idle' | 'active' | 'right' | 'wrong'

export type WaterCycleState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The stage playing in the landscape. */
  active: CycleStage | null
  /** The last wrong pick, until a right one replaces it. */
  miss: CycleStage | null
  isSolved: boolean
  /** Stages put in order so far. */
  placed: CycleStage[]
  /** Where the followed drop is. */
  place: CyclePlace
  /** Places the drop went through during this lap. */
  trail: CyclePlace[]
  /** True after a lap that skipped the place the challenge asks for. */
  isRetry: boolean
}

export type CycleSpotView = {
  id: CycleStage
  x: number
  y: number
  state: CycleSpotState
  /** The rank given by the pupil in the ordering challenge. */
  badge: string
  ariaLabel: string
  onPick: () => void
}

export type CycleLabelView = {
  text: string
  x: number
  y: number
  left: number
  top: number
  width: number
  height: number
}

export type CycleDropView = {
  x: number
  y: number
  /** Water vapour is invisible: the drop is drawn as a faint outline. */
  isVapour: boolean
}

export type CycleChipView = {
  id: CycleStage
  label: string
  state: ItemState
  onPick: () => void
}

export type WaterCycleLandscapeProps = {
  cloudTone: string
}

export type WaterCycleEffectsProps = {
  plays: Record<CycleStage, boolean>
}

export type WaterCycleView = {
  viewBox: string
  cloudTone: string
  plays: Record<CycleStage, boolean>
  spots: CycleSpotView[]
  label: CycleLabelView | null
  drop: CycleDropView | null
  chips: CycleChipView[]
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
