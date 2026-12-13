import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'

export type AnimalId =
  | 'chat'
  | 'chauve-souris'
  | 'colibri'
  | 'grenouille'
  | 'lezard'
  | 'truite'
  | 'fourmi'
  | 'papillon'
  | 'araignee'
  | 'escargot'

/** Something an animal has. Never something it lacks, never where it lives. */
export type AttributeId =
  | 'yeux-bouche'
  | 'squelette'
  | 'membres'
  | 'poils'
  | 'plumes'
  | 'nageoires'
  | 'articule'
  | 'six-pattes'
  | 'huit-pattes'
  | 'coquille'

/** One piece of a drawing: a path, or an ellipse. `tone` holds its classes. */
export type Shape =
  | { tone: string; d: string }
  | { tone: string; cx: number; cy: number; rx: number; ry: number }

export type KeyedShape = Shape & { key: string }

export type Animal = {
  name: L10n
  /** With its article, to end a sentence: "pour le chat". */
  the: L10n
  has: AttributeId[]
  /** Drawn in a box of 48 by 40. */
  shapes: Shape[]
}

export type Attribute = {
  /** On the button the pupil ticks. */
  label: L10n
  /** On the box, inside the drawing. */
  short: L10n
  /** The name scientists give to the animals of the box. */
  group: L10n
  /** How to recognise it, shown after a wrong tick. */
  hint: L10n
}

export type ClassificationMission = {
  animals: AnimalId[]
  attributes: AttributeId[]
  text: L10n
  done: L10n
}

/** What the pupil ticked for each animal, right or wrong. */
export type Ticks = Partial<Record<AnimalId, AttributeId[]>>

export type ClassificationState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The animal whose attributes are being ticked. */
  selected: AnimalId
  ticks: Ticks
  /** False until the pupil ticks something in this challenge. */
  hasMoved: boolean
}

export type Size = { width: number; height: number }

export type Point = { x: number; y: number }

export type PlacedBox = Point & Size & { id: AttributeId }

export type PlacedToken = Point & { id: AnimalId }

/** Boxes and animals laid out, measured from the top-left corner of the whole. */
export type Diagram = Size & {
  boxes: PlacedBox[]
  tokens: PlacedToken[]
}

/** What the layout needs to know: the collection, the ticks, the box labels. */
export type Scene = {
  animals: AnimalId[]
  attributes: AttributeId[]
  ticks: Ticks
  labels: Record<AttributeId, string>
}

export type TokenStatus = 'todo' | 'wrong' | 'done'

export type BoxView = PlacedBox & {
  label: string
  labelX: number
  labelY: number
  tone: string
}

export type TokenView = PlacedToken & {
  name: string
  /** Set for long names, which are squeezed to fit the tile. */
  textLength: number | undefined
  ariaLabel: string
  shapes: KeyedShape[]
  status: TokenStatus
  isSelected: boolean
  onSelect: () => void
}

export type ChipView = {
  id: AttributeId
  label: string
  state: ItemState
  isTicked: boolean
  onToggle: () => void
}

export type ClassificationView = {
  viewBox: string
  boxes: BoxView[]
  tokens: TokenView[]
  panel: { title: string; chips: ChipView[] }
  /** The boxes that are complete, with the name of their group. */
  groups: { id: AttributeId; text: string }[]
  groupsTitle: string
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

export type ClassificationAnimalProps = {
  shapes: KeyedShape[]
}
