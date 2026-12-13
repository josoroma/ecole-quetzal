import type { StatItem } from '@/lib/controls/types'
import type { LabSpecOf } from '@/lib/labs/types'

/** The three places of a built word. */
export type BuilderSlot = 'prefix' | 'base' | 'suffix'

export type BuilderSpec = LabSpecOf<'word-builder'>

/** One real word of a family, as the lesson wrote it. */
export type BuilderWord = BuilderSpec['bases'][number]['words'][number]

export type WordBuilderState = {
  /** Which base of the spec is on the table. */
  base: number
  /** The prefix and suffix tiles in place; '' means none. */
  prefix: string
  suffix: string
  /** Keys of the words already built (see `wordKey`). */
  found: string[]
}

export type WordBuilderUpdate = (
  change: (current: WordBuilderState) => WordBuilderState,
) => void

export type BuilderSelection = Pick<
  WordBuilderState,
  'base' | 'prefix' | 'suffix'
>

/** A piece before layout: its text, and whether its place is still empty. */
export type PieceInput = {
  slot: BuilderSlot
  text: string
  isGhost: boolean
}

export type PieceBox = {
  slot: BuilderSlot
  x: number
  width: number
  /** Set only when a very long tile has to be squeezed into its piece. */
  textLength: number | undefined
}

export type PieceLayout = {
  fontSize: number
  boxes: PieceBox[]
}

/** Empty place, piece on its own, piece locked into a real word. */
export type PieceState = 'ghost' | 'loose' | 'joined'

export type PieceView = PieceBox & {
  state: PieceState
  /** Outline of the puzzle piece, from its own left edge. */
  path: string
  text: string
  textX: number
  textY: number
  fontSize: number
  /** "préfixe", "radical", "suffixe" */
  caption: string
  captionX: number
}

/** A real word cut where its prefix ends and its suffix starts. */
export type WordParts = {
  start: string
  middle: string
  end: string
}

export type ResultKind = 'word' | 'bare' | 'none'

export type BuilderResult = {
  kind: ResultKind
  /** Changes with each word, so the word can pop in. */
  key: string
  parts: WordParts | null
  /** The meaning of the word, or what to try next. */
  text: string
}

export type TileView = {
  key: string
  label: string
  isActive: boolean
  /** The "no prefix" or "no suffix" tile. */
  isNone: boolean
  onPick: () => void
}

export type TileRowView = {
  slot: BuilderSlot
  label: string
  tiles: TileView[]
}

export type FamilyWordState = 'hidden' | 'found' | 'current'

export type FamilyWordView = {
  key: string
  /** The word once found; "?" before. */
  word: string
  meaning: string
  state: FamilyWordState
}

export type WordBuilderView = {
  viewBox: string
  stageLabel: string
  pieces: PieceView[]
  result: BuilderResult
  rows: TileRowView[]
  family: { title: string; words: FamilyWordView[] }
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
