import type { KeyboardEvent, PointerEvent } from 'react'

import type { StatItem } from '@/lib/controls/types'

/** Every position is a whole number of the finest unit (see `unitsFor`). */
export type NumberLineState = {
  /** Which target of the list is asked. */
  mission: number
  /** 0 is the whole line; each level cuts the interval under the marker in ten. */
  zoom: number
  /** Left edge of the visible window. */
  lo: number
  marker: number
  /** True once the pupil has moved the marker. */
  placed: boolean
}

/** The integers behind a line: the finest unit and the sizes of its steps. */
export type LineUnits = {
  /** Finest units in 1. */
  scale: number
  min: number
  max: number
  step: number
  /** Number of steps from min to max. */
  count: number
}

export type TickView = {
  key: string
  x: number
  isMajor: boolean
  label: string | null
}

export type NumberLineView = {
  viewBox: string
  ticks: TickView[]
  markerX: number
  markerLabel: string
  isRight: boolean
  onPointerDown: (event: PointerEvent<SVGSVGElement>) => void
  onPointerMove: (event: PointerEvent<SVGSVGElement>) => void
  onKeyDown: (event: KeyboardEvent<SVGSVGElement>) => void
  zoom: number
  zoomStepper: {
    label: string
    display: string
    canDecrease: boolean
    canIncrease: boolean
    onDecrease: () => void
    onIncrease: () => void
  }
  markerStepper: {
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
