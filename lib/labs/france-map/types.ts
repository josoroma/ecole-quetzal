import type { LabMissionProps, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'
import type { LabSpecOf } from '@/lib/labs/types'
import type {
  LonLat,
  MapMarker,
  MapPanel,
  MapState,
  MapSurface,
} from '@/lib/labs/world-map/types'

export type FranceLayer = LabSpecOf<'france-map'>['layer']

export type FranceState = MapState & { layer: FranceLayer }

export type FranceAlign = 'start' | 'middle' | 'end'

export type FranceCity = {
  id: string
  name: L10n
  fact: L10n
  at: LonLat
  align: FranceAlign
}

export type FranceRiver = {
  id: string
  name: L10n
  fact: L10n
  points: LonLat[]
  label: LonLat
  align: FranceAlign
}

export type FranceRelief = {
  id: string
  name: L10n
  fact: L10n
  points: LonLat[]
  label: LonLat
}

export type FranceNeighbour = {
  id: string
  name: L10n
  fact: L10n
  at: LonLat
  align: FranceAlign
  kind: 'pays' | 'mer'
}

export type FranceMapMission = {
  ids: string[]
  text: L10n
}

export type FranceTone = 'city' | 'river' | 'relief' | 'country' | 'sea'

/** One thing drawn on the layer: a dot, a line, an area or a bare label. */
export type FranceShape = {
  key: string
  kind: 'point' | 'line' | 'area' | 'label'
  tone: FranceTone
  d: string
  x: number
  y: number
  text: string
  align: FranceAlign
  showText: boolean
  isPicked: boolean
  isTarget: boolean
  ariaLabel: string
  onPick: () => void
}

export type FranceLandPaths = {
  france: string
  corsica: string
  spain: string
  east: string
  island: string
}

export type FranceLayerOption = {
  value: string
  label: string
}

export type FranceMapView = {
  surface: MapSurface
  land: FranceLandPaths
  areas: FranceShape[]
  lines: FranceShape[]
  points: FranceShape[]
  labels: FranceShape[]
  /** Shapes whose name is written on the map. */
  texts: FranceShape[]
  marker: MapMarker | null
  layer: string
  layers: FranceLayerOption[]
  layersLabel: string
  onLayer: (next: string[]) => void
  panel: MapPanel | null
  panelHint: string
  mission: LabMissionProps
  stats: StatItem[]
  reading: string
}

export type FranceMapCanvasProps = {
  lab: FranceMapView
}
