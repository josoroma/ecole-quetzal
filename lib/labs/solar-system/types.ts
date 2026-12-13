import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'
import type { SOLAR_SYSTEM_TEXT } from '@/lib/labs/solar-system/constants'

export type PlanetId =
  | 'mercure'
  | 'venus'
  | 'terre'
  | 'mars'
  | 'jupiter'
  | 'saturne'
  | 'uranus'
  | 'neptune'

export type SolarView = 'orbites' | 'tailles'

export type SolarSpeed = 'pause' | 'lent' | 'normal' | 'rapide'

/** `glaces`: a giant that astronomers also call an ice giant. */
export type PlanetKind = 'rocheuse' | 'gazeuse' | 'glaces'

export type SolarSystemTextKey = keyof typeof SOLAR_SYSTEM_TEXT

export type Planet = {
  id: PlanetId
  name: L10n
  /** As it reads inside a sentence: "la Terre". */
  full: L10n
  kind: PlanetKind
  /** Earth years for one turn round the Sun, as the card rounds it. */
  period: number
  /** The length of its year as the card writes it. */
  year: L10n
  /** `null`: many, and more are still being found. */
  moons: number | null
  /** Diameter, the Earth's being 1. */
  diameter: number
  /** The same, rounded for the card. */
  width: number
  /** In the orbit view, which is not to scale: radius of the orbit and of the disc. */
  orbit: number
  radius: number
  /** Where it is on its orbit when the lab opens, in degrees. */
  start: number
  tone: string
}

export type SolarMission = {
  id: string
  /** The planets to touch: all of them, in this order when `isOrdered`. */
  targets: PlanetId[]
  isOrdered: boolean
  text: L10n
  done: L10n
  hint: L10n
}

export type SolarSystemState = {
  /** Which challenge of the list is on screen. */
  mission: number
  view: SolarView
  speed: SolarSpeed
  /** Whether the pupil has used the speed control: movement was asked for. */
  hasChosenSpeed: boolean
  /** Earth years gone by since the lab opened. */
  years: number
  selected: PlanetId | null
  /** Right answers so far, in the order given. */
  picked: PlanetId[]
  wrong: PlanetId | null
}

export type SolarSystemUpdate = (
  change: (current: SolarSystemState) => SolarSystemState,
) => void

export type SkyPoint = { x: number; y: number }

export type PlanetSpot = SkyPoint & {
  id: PlanetId
  name: string
  radius: number
  /** Radius of the area that takes a finger. */
  hit: number
  tone: string
  isSelected: boolean
  onSelect: () => void
}

export type OrbitRing = {
  id: PlanetId
  radius: number
  isSelected: boolean
}

export type OrbitsView = {
  viewBox: string
  centre: number
  sunRadius: number
  rings: OrbitRing[]
  /** Outermost first, so the small inner planets stay on top. */
  planets: PlanetSpot[]
  /** The name of the chosen planet, beside it. */
  tag: (SkyPoint & { text: string }) | null
  /** "3 ans". */
  clock: string
}

export type SizeSpot = PlanetSpot & {
  labelY: number
  /** Saturn's rings, behind and in front of the planet. */
  rings: { back: string; front: string } | null
}

export type SizesView = {
  viewBox: string
  /** The edge of the Sun, at the same scale. */
  sun: string
  planets: SizeSpot[]
}

export type PlanetChip = {
  id: PlanetId
  label: string
  /** Its rank among the answers, when the order counts. */
  badge: string
  state: ItemState
  onPick: () => void
}

export type SolarChoice = {
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

export type SolarSystemView = {
  view: SolarView
  orbits: OrbitsView
  sizes: SizesView
  views: SolarChoice
  speeds: SolarChoice | null
  chipsLabel: string
  chips: PlanetChip[]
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

export type SolarSystemOrbitsProps = {
  orbits: OrbitsView
}

export type SolarSystemSizesProps = {
  sizes: SizesView
}

export type PickResult = { picked: PlanetId[]; wrong: PlanetId | null }
