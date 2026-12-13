import type { L10n } from '@/lib/i18n/types'

export type SourceId = 'sun' | 'wind' | 'water' | 'coal' | 'battery' | 'food'

export type ConverterId =
  'panel' | 'dynamo' | 'alternator' | 'bulb' | 'muscles' | 'motor'

export type FormId = 'electric' | 'light' | 'heat' | 'motion'

export type EnergyItemId = SourceId | ConverterId | FormId

/** The three links of a chain, from left to right. */
export type LinkId = 'source' | 'converter' | 'useful'

export type LinkState = 'empty' | 'right' | 'wrong'

/** One stroke or one filled shape of a pictogram, drawn in a 48 × 48 box. */
export type EnergyShape = {
  d: string
  tone: string
  width?: number
}

export type EnergyItem = {
  /** With its article, for buttons and sentences: "le panneau solaire". */
  label: L10n
  /** One word, written inside the drawing. */
  short: L10n
  icon: EnergyShape[]
}

export type EnergySource = {
  isRenewable: boolean
  why: L10n
}

export type EnergySituation = {
  id: string
  title: L10n
  goal: L10n
  answers: { source: SourceId; converter: ConverterId; useful: FormId }
  /** The sources and the converters offered, the right one among them. */
  sources: SourceId[]
  converters: ConverterId[]
  /** What to look at after a wrong choice, link by link. */
  hints: Record<LinkId, L10n>
  /** The chain told in one or two sentences, shown once it is complete. */
  story: L10n
  /** Where some energy leaves as heat nobody uses. */
  loss: L10n
}

export type EnergyChainState = {
  /** Which situation of the list is on screen. */
  mission: number
  /** The link the next choice fills. */
  active: LinkId
  picks: Record<LinkId, EnergyItemId | null>
}

export type EnergyBox = {
  x: number
  y: number
  width: number
  height: number
}

export type EnergySlotView = EnergyBox & {
  id: LinkId
  title: string
  state: LinkState
  isActive: boolean
  tone: string
  /** The outline drawn around the link being filled. */
  ring: EnergyBox
  centre: number
  /** Key of the picked item, so a new pick pops in. */
  item: string
  label: string
  icon: EnergyShape[]
  iconTransform: string
  ariaLabel: string
  onSelect: () => void
}

export type EnergyArrowView = {
  key: string
  d: string
  head: string
  /** Energy flows once the links on both sides are right. */
  isFlowing: boolean
}

export type EnergyOptionView = {
  id: EnergyItemId
  label: string
  state: 'idle' | 'right' | 'wrong'
  onPick: () => void
}

export type EnergyChainView = {
  viewBox: string
  title: { x: number; y: number; text: string }
  slots: EnergySlotView[]
  arrows: EnergyArrowView[]
  /** Under the source, once found: renewable or not. */
  badge: (EnergyBox & { text: string; tone: string; centre: number }) | null
  /** Under the converter, once the chain is complete: the heat that is lost. */
  loss: { d: string; head: string; x: number; y: number; label: string } | null
  question: string
  options: EnergyOptionView[]
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  reading: string
}
