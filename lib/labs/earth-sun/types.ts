import type { ChoiceOption, SliderValue, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'
import type { EARTH_SUN_TEXT } from '@/lib/labs/earth-sun/constants'

export type EarthSunMode = 'jour-nuit' | 'saisons'

export type EarthSunSpeed = 'pause' | 'lent' | 'normal' | 'rapide'

export type EarthSunTextKey = keyof typeof EARTH_SUN_TEXT

export type Hemisphere = 'nord' | 'sud'

export type SeasonId = 'hiver' | 'printemps' | 'ete' | 'automne'

export type PlaceId = 'costa-rica' | 'paris' | 'buenos-aires'

export type Place = {
  id: PlaceId
  name: L10n
  /** Degrees, north positive. */
  latitude: number
  tone: string
}

/** What a challenge asks the pupil to reach. */
export type EarthSunGoal =
  /** The local hour at the marker, within `within` hours. */
  | { kind: 'hour'; at: number; within: number }
  | { kind: 'night' }
  /** Hours the Earth has turned since the challenge appeared. */
  | { kind: 'turn'; hours: number }
  /** The Sun is at least this many degrees north of the equator. */
  | { kind: 'declination'; min: number }
  | { kind: 'season'; hemisphere: Hemisphere; season: SeasonId }
  /** The Sun is within this many degrees of the equator. */
  | { kind: 'equinox'; within: number }
  /** Months from 0 (January) that must all be visited. */
  | { kind: 'visit'; months: number[] }

export type EarthSunMission = {
  id: string
  mode: EarthSunMode
  goal: EarthSunGoal
  /** The hour (day and night) or the month (seasons) the challenge starts from. */
  start: number
  text: L10n
  done: L10n
  hint: L10n
}

export type EarthSunState = {
  mode: EarthSunMode
  /** Which challenge of this mode's list is on screen. */
  mission: number
  /** Local solar hour at the first marker, from 0 to 24. */
  hour: number
  /** Position in the year: 0 is mid-January, 1 mid-February, 11 mid-December. */
  month: number
  speed: EarthSunSpeed
  /** Whether the pupil used the speed control: movement was asked for. */
  hasChosenSpeed: boolean
  /** Hours the Earth has turned since the challenge appeared. */
  turned: number
  /** Months seen since the challenge appeared. */
  visited: number[]
  /** Whether the pupil has changed something since the challenge appeared. */
  hasMoved: boolean
  /** The goal was met at some moment: it stays done while time runs on. */
  isSolved: boolean
}

export type EarthSunUpdate = (
  change: (current: EarthSunState) => EarthSunState,
) => void

export type SkyPoint = { x: number; y: number }

export type DayMarker = SkyPoint & {
  id: string
  label: string
  isDay: boolean
  /** Where its name is written: inside the globe, so that it stays in the picture. */
  labelX: number
  labelY: number
}

export type DayView = {
  viewBox: string
  sun: SkyPoint & { radius: number }
  earth: SkyPoint & { radius: number }
  /** The half of the Earth away from the Sun. */
  night: string
  rays: { y: number; x1: number; x2: number }[]
  /** Lines of the globe that turn with it. */
  meridians: { x: number; y: number }[]
  markers: DayMarker[]
  turn: { arc: string; head: string }
  labels: (SkyPoint & { key: string; text: string })[]
}

export type OrbitMonth = SkyPoint & {
  index: number
  label: string
  labelX: number
  labelY: number
  isCurrent: boolean
  onPick: () => void
}

export type PlaceDot = SkyPoint & {
  id: PlaceId
  label: string
  tone: string
}

export type SeasonsView = {
  viewBox: string
  orbit: { x: number; y: number; rx: number; ry: number }
  sun: SkyPoint & { radius: number }
  earth: SkyPoint & {
    radius: number
    night: string
    /** The two ends of the axis; the first is the North Pole. */
    axis: { north: SkyPoint; south: SkyPoint }
  }
  months: OrbitMonth[]
  /** The Earth seen from the side, with the same light. */
  inset: {
    x: number
    y: number
    radius: number
    night: string
    axis: { north: SkyPoint; south: SkyPoint }
    equator: { from: SkyPoint; to: SkyPoint }
    rays: { y: number; x1: number; x2: number }[]
    places: PlaceDot[]
  }
  labels: (SkyPoint & { key: string; text: string })[]
}

export type EarthSunChoice = {
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

export type EarthSunSlider = {
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: SliderValue) => void
}

export type EarthSunView = {
  mode: EarthSunMode
  day: DayView
  seasons: SeasonsView
  slider: EarthSunSlider
  speeds: EarthSunChoice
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

export type EarthSunDayProps = {
  day: DayView
}

export type EarthSunSeasonsProps = {
  seasons: SeasonsView
}
