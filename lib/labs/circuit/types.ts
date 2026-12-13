import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'
import type { CIRCUIT_TEXT } from '@/lib/labs/circuit/constants'

export type CircuitLayout = 'serie' | 'derivation'

export type CircuitTextKey = keyof typeof CIRCUIT_TEXT

/** How brightly a bulb shines. Two bulbs in series share the battery: `dim`. */
export type BulbGlow = 'off' | 'dim' | 'full'

export type CircuitGuess = 'conducteur' | 'isolant'

export type TestObjectId =
  | 'cle'
  | 'regle'
  | 'piece'
  | 'cuillere'
  | 'ficelle'
  | 'aluminium'
  | 'mine'

/** An object the pupil puts in the gap of the circuit. */
export type TestObject = {
  id: TestObjectId
  /** With its article: "la clé en métal". */
  name: L10n
  /** One word for the tray. */
  short: L10n
  material: L10n
  isConductor: boolean
  /** Half of its drawn width: where the two clips grip it. */
  halfWidth: number
  /** What the bulb showed, and why. */
  why: L10n
}

/** `lit`: the bulb shines. `off-closed`: dark with the switch closed. `flipped`: shines with the battery turned round. */
export type SimpleGoal = 'lit' | 'off-closed' | 'flipped'

export type SimpleMission = {
  id: string
  start: { isClosed: boolean; isPlugged: boolean }
  goal: SimpleGoal
  text: L10n
  done: L10n
}

/** What the two-bulb board must show: how many bulbs shine and how many are unscrewed. */
export type PairGoal = {
  layout?: CircuitLayout
  lit: number
  out: number
}

export type PairMission = {
  id: string
  start: CircuitLayout
  goal: PairGoal
  text: L10n
  done: L10n
}

export type CircuitState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** The switch. */
  isClosed: boolean
  /** The red wire. */
  isPlugged: boolean
  /** The battery turned round. */
  isFlipped: boolean
  guess: CircuitGuess | null
  /** Objects already classed right. */
  found: TestObjectId[]
  layout: CircuitLayout
  /** For each of the two bulbs: unscrewed or not. */
  isOut: boolean[]
  /** Whether the pupil has changed something since the challenge appeared. */
  hasMoved: boolean
}

export type CircuitUpdate = (
  change: (current: CircuitState) => CircuitState,
) => void

export type BoardPoint = { x: number; y: number }

export type BoardPath = { key: string; d: string }

export type BoardLabel = BoardPoint & {
  key: string
  text: string
  anchor: 'start' | 'middle' | 'end'
}

export type BulbView = BoardPoint & {
  id: string
  glow: BulbGlow
  /** How far the glass is lifted out of its socket, and tilted. */
  lift: number
  tilt: number
  /** "1" or "2" when there are two bulbs. */
  name: string
  label: string
  onToggle?: () => void
}

export type BoardHandle = {
  /** Where the moving end is now. */
  tip: BoardPoint
  label: string
  onToggle: () => void
}

export type BoardGap = {
  object: TestObjectId
  y: number
  /** Where the two clips end: on the object, or short of it. */
  leftTip: number
  rightTip: number
}

export type CircuitBoardView = {
  viewBox: string
  wires: BoardPath[]
  /** The stretches of wire where the current runs. */
  flows: BoardPath[]
  nodes: (BoardPoint & { key: string })[]
  labels: BoardLabel[]
  battery: { isFlipped: boolean; label: string; onFlip?: () => void }
  bulbs: BulbView[]
  toggle: BoardHandle | null
  plug: BoardHandle | null
  gap: BoardGap | null
}

export type GuessChoice = {
  guess: CircuitGuess
  label: string
  state: ItemState
  onPick: () => void
}

export type TrayChip = {
  id: TestObjectId
  label: string
  tone: 'idle' | 'current' | 'found'
  onPick: () => void
}

/** The objects classed so far, as one line of text. */
export type TrayBin = {
  id: CircuitGuess
  label: string
  names: string
}

export type CircuitView = {
  board: CircuitBoardView
  guesses: GuessChoice[]
  tray: TrayChip[]
  bins: TrayBin[]
  layouts: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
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

export type CircuitBoardProps = {
  board: CircuitBoardView
}

export type CircuitBulbProps = {
  bulb: BulbView
}

export type CircuitObjectProps = {
  id: TestObjectId
}
