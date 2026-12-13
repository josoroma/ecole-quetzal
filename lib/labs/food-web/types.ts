import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type EnvironmentId = 'mare' | 'lisiere'

export type SpeciesId =
  | 'algues'
  | 'lentilles'
  | 'tetard'
  | 'limnee'
  | 'libellule'
  | 'canard'
  | 'perche'
  | 'heron'
  | 'bacteries'
  | 'figuier'
  | 'cecropia'
  | 'agouti'
  | 'toucan'
  | 'singe'
  | 'paresseux'
  | 'boa'
  | 'ocelot'
  | 'champignons'

export type Role = 'producteur' | 'consommateur' | 'decomposeur'

/** One piece of a drawing: a path, or an ellipse. `tone` holds its classes. */
export type Shape =
  | { tone: string; d: string }
  | { tone: string; cx: number; cy: number; rx: number; ry: number }

export type KeyedShape = Shape & { key: string }

export type Species = {
  name: L10n
  /** With its article, as the object of a sentence: "touche le héron". */
  the: L10n
  role: Role
  /** Row of the drawing, from the producers (0) upwards. */
  level: number
  /** Centre of its tile. */
  x: number
  /** The living things it eats: one arrow arrives from each. */
  eats: SpeciesId[]
  /** A line of the observation notebook: what it feeds on. */
  note: L10n
  /** Drawn in a box of 48 by 40. */
  shapes: Shape[]
}

export type FoodWebMission =
  /** Draw the arrows that leave `from`, or every arrow when it is absent. */
  | { kind: 'arrows'; from?: SpeciesId; text: L10n; done: L10n }
  /** Touch every producer, every decomposer, or every animal nothing eats. */
  | { kind: 'roles'; pick: Role | 'sommet'; text: L10n; done: L10n }
  /** Remove one named species and watch. */
  | { kind: 'remove'; target: SpeciesId; text: L10n; done: L10n }
  /** Remove one producer so that `victim` has nothing left to eat. */
  | { kind: 'starve'; victim: SpeciesId; text: L10n; done: L10n }

export type Environment = {
  name: L10n
  /** Distance between two rows of the drawing. */
  pitch: number
  /** Every living thing of the web, decomposer excluded. */
  species: SpeciesId[]
  decomposer: SpeciesId
  missions: FoodWebMission[]
}

/** Why an arrow the pupil tried is not drawn. */
export type MissKind = 'reversed' | 'producer' | 'none' | 'already' | 'start'

export type FoodWebState = {
  environment: EnvironmentId
  /** Which challenge of the list is on screen. */
  mission: number
  /** Arrows drawn so far, as "eaten>eater". */
  arrows: string[]
  /** The eaten one, touched first, waiting for its eater. */
  from: SpeciesId | null
  /** The last arrow that was refused. */
  miss: { from: SpeciesId; to: SpeciesId; kind: MissKind } | null
  /** Right answers of a "touch every…" challenge. */
  picks: SpeciesId[]
  wrongPick: SpeciesId | null
  removed: SpeciesId | null
}

export type Point = { x: number; y: number }

export type ArrowShape = {
  /** The shaft, as a path. */
  d: string
  /** The head, as polygon points. */
  head: string
}

export type ArrowTone = 'drawn' | 'given' | 'wrong' | 'faded'

export type ArrowView = ArrowShape & {
  key: string
  tone: ArrowTone
}

export type NodeState =
  | 'idle'
  | 'selected'
  | 'right'
  | 'wrong'
  | 'removed'
  | 'starved'
  | 'hungry'
  | 'freed'

export type NodeView = Point & {
  id: SpeciesId
  name: string
  /** Set for long names, which are squeezed to fit the tile. */
  textLength: number | undefined
  ariaLabel: string
  shapes: KeyedShape[]
  state: NodeState
  isGone: boolean
  /** Absent when touching the tile does nothing in this challenge. */
  onTap?: () => void
}

/** What removing one species does to the others. */
export type RemovalEffects = {
  /** Have nothing left to eat, one after the other. */
  starved: SpeciesId[]
  /** Lost one food but keep another. */
  hungry: SpeciesId[]
  /** Lost an eater. */
  freed: SpeciesId[]
}

export type FoodWebView = {
  viewBox: string
  environment: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  nodes: NodeView[]
  arrows: ArrowView[]
  /** The band at the bottom: remains of living things, and who feeds on them. */
  strip: Point & {
    width: number
    height: number
    label: string
    labelX: number
    labelY: number
    arrow: ArrowShape
  }
  legend: string
  /** The notebook lines, shown while the pupil draws arrows. */
  notes: {
    title: string
    items: { id: SpeciesId; text: string; isDone: boolean }[]
  } | null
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

export type FoodWebSpeciesProps = {
  shapes: KeyedShape[]
}
