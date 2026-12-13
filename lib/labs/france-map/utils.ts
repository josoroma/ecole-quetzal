import type { MouseEvent } from 'react'

import { pickedValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { L10n, Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  FRANCE_CITIES,
  FRANCE_CORSICA,
  FRANCE_EAST_NEIGHBOURS,
  FRANCE_EXPLORE_MISSIONS,
  FRANCE_FIND_IDS,
  FRANCE_ISLAND_NEIGHBOUR,
  FRANCE_LAYERS,
  FRANCE_MAP_TEXT,
  FRANCE_NEIGHBOURS,
  FRANCE_OUTLINE,
  FRANCE_REACH,
  FRANCE_RELIEFS,
  FRANCE_RIVERS,
  FRANCE_SPAIN,
  FRANCE_VIEW,
} from '@/lib/labs/france-map/constants'
import type {
  FranceLayer,
  FranceMapMission,
  FranceMapView,
  FranceShape,
  FranceState,
} from '@/lib/labs/france-map/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { DIRECTION_TEXT, WORLD_MAP_TEXT } from '@/lib/labs/world-map/constants'
import type { LonLat, MapMode, XY } from '@/lib/labs/world-map/types'
import {
  clientToView,
  directionBetween,
  distanceBetween,
  distanceToPolygon,
  distanceToPolyline,
  initialMap,
  isMissionDone,
  mapSize,
  missionIndex,
  nearestIndex,
  pointInPolygon,
  pointsPath,
  projectPoint,
  tapState,
  unprojectPoint,
} from '@/lib/labs/world-map/utils'

type FranceSpec = LabSpecOf<'france-map'>

type FranceEntry = {
  id: string
  kind: 'ville' | 'fleuve' | 'relief' | 'pays' | 'mer'
  name: L10n
  fact: L10n
  anchor: LonLat
}

const LAYER_TEXT: Record<FranceLayer, L10n> = {
  villes: FRANCE_MAP_TEXT.layerVilles,
  fleuves: FRANCE_MAP_TEXT.layerFleuves,
  reliefs: FRANCE_MAP_TEXT.layerReliefs,
  voisins: FRANCE_MAP_TEXT.layerVoisins,
}

const KIND_TEXT: Record<FranceEntry['kind'], L10n> = {
  ville: FRANCE_MAP_TEXT.kindVille,
  fleuve: FRANCE_MAP_TEXT.kindFleuve,
  relief: FRANCE_MAP_TEXT.kindRelief,
  pays: FRANCE_MAP_TEXT.kindPays,
  mer: FRANCE_MAP_TEXT.kindMer,
}

const READ_TEXT: Record<FranceLayer, L10n> = {
  villes: FRANCE_MAP_TEXT.readVilles,
  fleuves: FRANCE_MAP_TEXT.readFleuves,
  reliefs: FRANCE_MAP_TEXT.readReliefs,
  voisins: FRANCE_MAP_TEXT.readVoisins,
}

export const initialFranceMap = (spec: FranceSpec): FranceState => ({
  ...initialMap(),
  layer: spec.layer,
})

/** Every item of one layer, with the spot where its name is written. */
export const franceEntries = (layer: FranceLayer): FranceEntry[] => {
  if (layer === 'villes') {
    return FRANCE_CITIES.map((item) => ({
      id: item.id,
      kind: 'ville',
      name: item.name,
      fact: item.fact,
      anchor: item.at,
    }))
  }
  if (layer === 'fleuves') {
    return FRANCE_RIVERS.map((item) => ({
      id: item.id,
      kind: 'fleuve',
      name: item.name,
      fact: item.fact,
      anchor: item.label,
    }))
  }
  if (layer === 'reliefs') {
    return FRANCE_RELIEFS.map((item) => ({
      id: item.id,
      kind: 'relief',
      name: item.name,
      fact: item.fact,
      anchor: item.label,
    }))
  }
  return FRANCE_NEIGHBOURS.map((item) => ({
    id: item.id,
    kind: item.kind === 'mer' ? 'mer' : 'pays',
    name: item.name,
    fact: item.fact,
    anchor: item.at,
  }))
}

const toPlane = (points: LonLat[]): XY[] =>
  points.map((point) => projectPoint(FRANCE_VIEW, point))

/** Is the point on the map inside metropolitan France (mainland or Corsica)? */
export const isInFrance = (point: LonLat) =>
  pointInPolygon(point, FRANCE_OUTLINE) || pointInPolygon(point, FRANCE_CORSICA)

/**
 * What a touch at this spot of the map lands on in one layer: the nearest
 * item. In the explorer, a touch too far from everything lands on nothing.
 */
export const franceHit = (
  layer: FranceLayer,
  point: LonLat,
  mode: MapMode,
): string | null => {
  const xy = projectPoint(FRANCE_VIEW, point)
  const reach = mode === 'explorer' ? FRANCE_REACH[layer] : Infinity
  let distances: { id: string; distance: number }[]

  if (layer === 'villes') {
    distances = FRANCE_CITIES.map((item) => ({
      id: item.id,
      distance: distanceBetween(xy, projectPoint(FRANCE_VIEW, item.at)),
    }))
  } else if (layer === 'fleuves') {
    distances = FRANCE_RIVERS.map((item) => ({
      id: item.id,
      distance: distanceToPolyline(xy, toPlane(item.points)),
    }))
  } else if (layer === 'reliefs') {
    distances = FRANCE_RELIEFS.map((item) => ({
      id: item.id,
      distance: distanceToPolygon(xy, toPlane(item.points)),
    }))
  } else {
    if (isInFrance(point)) return 'france'
    const others = FRANCE_NEIGHBOURS.filter((item) => item.id !== 'france')
    const nearest =
      others[
        nearestIndex(
          xy,
          others.map((item) => projectPoint(FRANCE_VIEW, item.at)),
        )
      ]
    return nearest.id
  }

  const best = distances.reduce((low, item) =>
    item.distance < low.distance ? item : low,
  )
  return best.distance <= reach ? best.id : null
}

const nextFranceMission = (state: FranceState): FranceState => ({
  ...initialMap(),
  mission: state.mission + 1,
  layer: state.layer,
})

/** The missions of a layer in this mode, with the game's one-item missions. */
export const franceMissions = (
  layer: FranceLayer,
  mode: MapMode,
): FranceMapMission[] =>
  mode === 'explorer'
    ? FRANCE_EXPLORE_MISSIONS[layer]
    : FRANCE_FIND_IDS[layer].map((id) => ({
        ids: [id],
        text: WORLD_MAP_TEXT.ask,
      }))

/** The France map's view-model: outline, shapes of the chosen layer, panel, challenge. */
export const buildFranceMap = (
  spec: FranceSpec,
  state: FranceState,
  locale: Locale,
  update: (change: (current: FranceState) => FranceState) => void,
): FranceMapView => {
  const view = FRANCE_VIEW
  const size = mapSize(view)
  const { mode } = spec
  const { layer } = state
  const text = (key: keyof typeof FRANCE_MAP_TEXT) =>
    tx(FRANCE_MAP_TEXT[key], locale)
  const shared = (key: keyof typeof WORLD_MAP_TEXT) =>
    tx(WORLD_MAP_TEXT[key], locale)
  const entries = franceEntries(layer)
  const entryOf = (id: string | null) =>
    entries.find((entry) => entry.id === id) ?? null
  const nameOf = (id: string) => tx(entryOf(id)?.name ?? '', locale)

  const missions = franceMissions(layer, mode)
  const index = missionIndex(state, missions.length)
  const mission = missions[index]
  const isDone = isMissionDone(mission, state.touched)
  const target = mode === 'trouver' ? mission.ids[0] : null
  const picked = entryOf(state.picked)

  const touch = (id: string, at: LonLat) => (current: FranceState) => ({
    ...tapState(current, { id, related: [] }, at, mode, mission),
    layer: current.layer,
  })
  const choose = (id: string, at: LonLat) => () => update(touch(id, at))

  const onTap = (event: MouseEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const point = unprojectPoint(
      view,
      clientToView(rect, size, event.clientX, event.clientY),
    )
    const id = franceHit(layer, point, mode)
    if (id === null) return
    update(touch(id, point))
  }

  const showName = (id: string) =>
    mode === 'explorer' || (isDone && target === id)

  const base = (id: string, position: number) => ({
    key: `${layer}-${id}`,
    isPicked: state.picked === id,
    isTarget: isDone && target === id,
    ariaLabel:
      mode === 'explorer' ? nameOf(id) : `${shared('zone')} ${position + 1}`,
    showText: showName(id),
  })

  const shapes: FranceShape[] = (() => {
    if (layer === 'villes') {
      return FRANCE_CITIES.map((item, position) => ({
        ...base(item.id, position),
        kind: 'point' as const,
        tone: 'city' as const,
        d: '',
        ...projectPoint(view, item.at),
        text: tx(item.name, locale),
        align: item.align,
        onPick: choose(item.id, item.at),
      }))
    }
    if (layer === 'fleuves') {
      return FRANCE_RIVERS.map((item, position) => ({
        ...base(item.id, position),
        kind: 'line' as const,
        tone: 'river' as const,
        d: pointsPath(view, item.points, false),
        ...projectPoint(view, item.label),
        text: tx(item.name, locale),
        align: item.align,
        onPick: choose(item.id, item.points[1]),
      }))
    }
    if (layer === 'reliefs') {
      return FRANCE_RELIEFS.map((item, position) => ({
        ...base(item.id, position),
        kind: 'area' as const,
        tone: 'relief' as const,
        d: pointsPath(view, item.points),
        ...projectPoint(view, item.label),
        text: tx(item.name, locale),
        align: 'middle' as const,
        onPick: choose(item.id, item.label),
      }))
    }
    return FRANCE_NEIGHBOURS.map((item, position) => ({
      ...base(item.id, position),
      kind: 'label' as const,
      tone: item.kind === 'mer' ? ('sea' as const) : ('country' as const),
      d: '',
      ...projectPoint(view, item.at),
      text: tx(item.name, locale),
      align: item.align,
      onPick: choose(item.id, item.at),
    }))
  })()

  let missionText = tx(mission.text, locale)
  let doneText = shared('doneExplorer')
  if (target) {
    const hint = (() => {
      if (isDone || !picked || !state.tap) return ''
      const from = projectPoint(view, state.tap)
      const to = projectPoint(view, entryOf(target)?.anchor ?? state.tap)
      const direction = tx(DIRECTION_TEXT[directionBetween(from, to)], locale)
      return ` ${shared('miss')} ${tx(picked.name, locale)}. ${shared('look')} ${direction}.`
    })()
    missionText = `${shared('ask')} ${nameOf(target)}.${hint}`
    doneText = `${shared('doneFind')} ${nameOf(target)}. ${tx(entryOf(target)?.fact ?? '', locale)}`
  }

  const touchedCount = mission.ids.filter((id) =>
    state.touched.includes(id),
  ).length
  const showPanel = picked && (mode === 'explorer' || isDone)
  const lead =
    mode === 'explorer' ? tx(READ_TEXT[layer], locale) : text('readFind')

  return {
    surface: {
      width: size.width,
      height: size.height,
      viewBox: `0 0 ${size.width} ${size.height}`,
      onTap,
    },
    land: {
      france: pointsPath(view, FRANCE_OUTLINE),
      corsica: pointsPath(view, FRANCE_CORSICA),
      spain: pointsPath(view, FRANCE_SPAIN),
      east: pointsPath(view, FRANCE_EAST_NEIGHBOURS),
      island: pointsPath(view, FRANCE_ISLAND_NEIGHBOUR),
    },
    areas: shapes.filter((shape) => shape.kind === 'area'),
    lines: shapes.filter((shape) => shape.kind === 'line'),
    points: shapes.filter((shape) => shape.kind === 'point'),
    labels: shapes.filter((shape) => shape.kind === 'label'),
    texts: shapes.filter((shape) => shape.showText),
    marker:
      mode === 'trouver' && state.tap
        ? { ...projectPoint(view, state.tap), isRight: isDone }
        : null,
    layer,
    layers: FRANCE_LAYERS.map((item) => ({
      value: item,
      label: tx(LAYER_TEXT[item], locale),
    })),
    layersLabel: text('layersLabel'),
    onLayer: (next) => {
      const chosen = pickedValue(next, layer, FRANCE_LAYERS)
      update(() => ({ ...initialMap(), layer: chosen }))
    },
    panel:
      showPanel && picked
        ? {
            title: tx(picked.name, locale),
            kind: tx(KIND_TEXT[picked.kind], locale),
            detail: tx(picked.fact, locale),
          }
        : null,
    panelHint: mode === 'explorer' ? text('hintExplorer') : text('hintFind'),
    mission: {
      text: missionText,
      doneText,
      isDone,
      nextLabel: shared(isDone ? 'next' : 'skip'),
      onNext: () => update(nextFranceMission),
    },
    stats: [
      {
        id: 'mission',
        label: shared('statMission'),
        value: `${formatNumber(index + 1, locale)} / ${formatNumber(missions.length, locale)}`,
      },
      mode === 'explorer'
        ? {
            id: 'touched',
            label: shared('statTouched'),
            value: `${formatNumber(touchedCount, locale)} / ${formatNumber(mission.ids.length, locale)}`,
          }
        : {
            id: 'tries',
            label: shared('statTries'),
            value: formatNumber(state.tries, locale),
          },
    ],
    reading: `${lead} ${text('note')}`,
  }
}
