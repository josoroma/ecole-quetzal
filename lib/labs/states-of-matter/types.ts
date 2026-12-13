import type { SliderValue, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

/** What the jar holds at a temperature. `melting` is exactly 0 °C, `boiling` exactly 100 °C. */
export type MatterZone = 'solid' | 'melting' | 'liquid' | 'boiling' | 'gas'

/** How one particle behaves: in a mixed zone, some are in one phase and some in the other. */
export type MatterPhase = 'solid' | 'liquid' | 'gas'

export type MatterChange =
  'fusion' | 'solidification' | 'vaporisation' | 'liquefaction'

export type MatterPoint = { x: number; y: number }

export type MatterThreshold = {
  at: number
  heating: MatterChange
  cooling: MatterChange
}

export type MatterMission = {
  /** Temperature the jar starts at. */
  start: number
  goal: MatterZone
  text: L10n
  done: L10n
}

export type StatesOfMatterState = {
  /** Which challenge of the list is on screen. */
  mission: number
  temperature: number
  /** The changes of state crossed by the last move that crossed one. */
  changes: MatterChange[]
}

export type ParticleView = {
  key: string
  x: number
  y: number
  /** Keyframes of the agitation around the resting place. */
  wiggle: { x: number[]; y: number[] }
  loop: { duration: number; repeat: number; ease: 'easeInOut' }
}

export type ThermometerMark = {
  key: string
  y: number
  /** Empty when a tappable mark sits at this height. */
  label: string
}

export type ThermometerPreset = {
  key: string
  y: number
  label: string
  ariaLabel: string
  isActive: boolean
  onPick: () => void
}

export type ThermometerView = {
  display: string
  /** Share of the column that is filled, from 0 to 1. */
  fill: number
  marks: ThermometerMark[]
  presets: ThermometerPreset[]
}

export type StatesOfMatterThermometerProps = {
  thermometer: ThermometerView
}

export type StatesOfMatterView = {
  viewBox: string
  stateLabel: string
  jarTone: string
  plateTone: string
  isBoiling: boolean
  particles: ParticleView[]
  change: { key: string; label: string } | null
  thermometer: ThermometerView
  slider: {
    label: string
    display: string
    value: number
    min: number
    max: number
    step: number
    onChange: (value: SliderValue) => void
  }
  stepper: {
    label: string
    display: string
    canDecrease: boolean
    canIncrease: boolean
    onDecrease: () => void
    onIncrease: () => void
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
