import type { MouseEvent } from 'react'

import type { LabMissionProps, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

/** [longitude, latitude] in degrees: east and north are positive. */
export type LonLat = [number, number]

/** A point of the drawing, in viewBox units. */
export type XY = { x: number; y: number }

/** The window of the Earth a map shows, and how it is flattened. */
export type MapView = {
  lonMin: number
  lonMax: number
  latMin: number
  latMax: number
  /** viewBox units per degree of latitude. */
  scale: number
  /** Shrinks the longitudes: 1 for the world, cos(46.5°) for France. */
  cosLat: number
}

export type MapMode = 'explorer' | 'trouver'

export type Direction = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'

/** A challenge: touch all these items (explorer), or find the first one (trouver). */
export type MapMission = {
  ids: string[]
  text: L10n
}

/** What both map labs remember. */
export type MapState = {
  mission: number
  /** The item shown in the panel: the last one touched. */
  picked: string | null
  /** Items touched during this challenge. */
  touched: string[]
  tries: number
  /** Where the finger landed last, for the marker and the hint. */
  tap: LonLat | null
}

export type MapPanel = {
  title: string
  kind: string
  detail: string
}

export type MapMarker = {
  x: number
  y: number
  isRight: boolean
}

export type MapMissionView = LabMissionProps

export type MapSurface = {
  width: number
  height: number
  viewBox: string
  onTap: (event: MouseEvent<SVGSVGElement>) => void
}

export type WorldPart = {
  points: LonLat[]
  /** Where the name is written; inside the part. */
  label: LonLat
  /** The name written on the map, when this part carries one. */
  title?: L10n
}

export type WorldContinent = {
  id: string
  name: L10n
  fact: L10n
  fill: string
  parts: WorldPart[]
}

export type WorldOcean = {
  id: string
  name: L10n
  fact: L10n
  /** The first one is where the name is written; a tap goes to the nearest. */
  anchors: LonLat[]
  isSea: boolean
}

export type WorldLine = {
  id: string
  name: L10n
  fact: L10n
  latitude: number
  degrees: string
}

export type WorldPlace = {
  id: string
  name: L10n
  fact: L10n
  at: LonLat
  continent: string
}

export type WorldHit = {
  id: string
  /** Other items touched at the same time (the continent of a city). */
  related: string[]
}

export type WorldShape = {
  key: string
  d: string
  fill: string
  isPicked: boolean
  isTarget: boolean
  ariaLabel: string
  onPick: () => void
  /** Only the main part of a continent takes a tab stop; islands do not. */
  isMain: boolean
}

export type WorldLabel = {
  key: string
  x: number
  y: number
  text: string
  tone: 'continent' | 'ocean' | 'sea'
  isPicked: boolean
}

export type WorldGridLine = {
  key: string
  y: number
  x2: number
  degrees: string
  isPicked: boolean
}

export type WorldSpot = {
  key: string
  x: number
  y: number
  text: string
  ariaLabel: string
  isPicked: boolean
  onPick: () => void
}

export type WorldChip = {
  key: string
  label: string
  isPicked: boolean
  onPick: () => void
}

export type WorldMapView = {
  surface: MapSurface
  shapes: WorldShape[]
  gridLines: WorldGridLine[]
  labels: WorldLabel[]
  /** Dots of the cities, and invisible buttons for the oceans. */
  places: WorldSpot[]
  oceanSpots: WorldSpot[]
  route: string | null
  marker: MapMarker | null
  chips: WorldChip[]
  chipsLabel: string
  panel: MapPanel | null
  panelHint: string
  mission: MapMissionView
  stats: StatItem[]
  reading: string
}

export type WorldMapCanvasProps = {
  lab: WorldMapView
}
