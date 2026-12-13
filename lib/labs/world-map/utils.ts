import type { MouseEvent } from 'react'

import { formatNumber } from '@/lib/format/utils'
import type { L10n, Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  COMPASS,
  DIRECTION_TEXT,
  WORLD_COAST_REACH,
  WORLD_CONTINENTS,
  WORLD_EXPLORE_MISSIONS,
  WORLD_FIND_IDS,
  WORLD_LINES,
  WORLD_MAP_TEXT,
  WORLD_OCEANS,
  WORLD_PLACE_RADIUS,
  WORLD_PLACES,
  WORLD_VIEW,
} from '@/lib/labs/world-map/constants'
import type {
  Direction,
  LonLat,
  MapMission,
  MapMode,
  MapState,
  MapView,
  WorldHit,
  WorldMapView,
  XY,
} from '@/lib/labs/world-map/types'
import type { LabSpecOf } from '@/lib/labs/types'

type WorldSpec = LabSpecOf<'world-map'>

type WorldEntryKind = 'continent' | 'ocean' | 'sea' | 'line' | 'place'

/** One thing a pupil can touch, whatever its kind. */
type WorldEntry = {
  id: string
  kind: WorldEntryKind
  name: L10n
  fact: L10n
  anchor: LonLat
}

const roundTo = (value: number, digits: number) => {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

/** Longitude/latitude to a point of the drawing. */
export const projectPoint = (view: MapView, [lon, lat]: LonLat): XY => ({
  x: (lon - view.lonMin) * view.cosLat * view.scale,
  y: (view.latMax - lat) * view.scale,
})

/** A point of the drawing back to longitude/latitude. */
export const unprojectPoint = (view: MapView, point: XY): LonLat => [
  point.x / (view.cosLat * view.scale) + view.lonMin,
  view.latMax - point.y / view.scale,
]

export const mapSize = (view: MapView) => ({
  width: roundTo((view.lonMax - view.lonMin) * view.cosLat * view.scale, 1),
  height: roundTo((view.latMax - view.latMin) * view.scale, 1),
})

/** An SVG path through the points; closed for an outline, open for a river. */
export const pointsPath = (
  view: MapView,
  points: LonLat[],
  isClosed = true,
) => {
  const steps = points.map((point, index) => {
    const { x, y } = projectPoint(view, point)
    return `${index === 0 ? 'M' : 'L'}${roundTo(x, 1)} ${roundTo(y, 1)}`
  })
  return `${steps.join(' ')}${isClosed ? ' Z' : ''}`
}

/** Ray casting: is the point inside the outline? Works in any flat plane. */
export const pointInPolygon = (point: LonLat, polygon: LonLat[]) => {
  const [px, py] = point
  let inside = false
  for (
    let index = 0, previous = polygon.length - 1;
    index < polygon.length;
    previous = index, index += 1
  ) {
    const [ax, ay] = polygon[index]
    const [bx, by] = polygon[previous]
    const crosses = ay > py !== by > py
    if (crosses && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) {
      inside = !inside
    }
  }
  return inside
}

export const distanceBetween = (a: XY, b: XY) =>
  Math.hypot(a.x - b.x, a.y - b.y)

export const distanceToSegment = (point: XY, a: XY, b: XY) => {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const lengthSquared = dx * dx + dy * dy
  if (lengthSquared === 0) return distanceBetween(point, a)
  const share = Math.max(
    0,
    Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared),
  )
  return distanceBetween(point, { x: a.x + share * dx, y: a.y + share * dy })
}

export const distanceToPolyline = (point: XY, line: XY[]) =>
  Math.min(
    ...line
      .slice(1)
      .map((end, index) => distanceToSegment(point, line[index], end)),
  )

/** 0 inside the outline, else the distance to its nearest edge. */
export const distanceToPolygon = (point: XY, polygon: XY[]) => {
  const flat = polygon.map(({ x, y }): LonLat => [x, y])
  if (pointInPolygon([point.x, point.y], flat)) return 0
  return distanceToPolyline(point, [...polygon, polygon[0]])
}

/** Index of the nearest candidate to a point. */
export const nearestIndex = (point: XY, candidates: XY[]) =>
  candidates.reduce(
    (best, candidate, index) =>
      distanceBetween(point, candidate) <
      distanceBetween(point, candidates[best])
        ? index
        : best,
    0,
  )

/** A finger position on the screen to a point of the drawing. */
export const clientToView = (
  rect: { left: number; top: number; width: number; height: number },
  size: { width: number; height: number },
  clientX: number,
  clientY: number,
): XY => ({
  x: ((clientX - rect.left) / rect.width) * size.width,
  y: ((clientY - rect.top) / rect.height) * size.height,
})

/** The compass direction from one point of the drawing to another. */
export const directionBetween = (from: XY, to: XY): Direction => {
  const angle = Math.atan2(from.y - to.y, to.x - from.x)
  const sector = Math.round(angle / (Math.PI / 4))
  return COMPASS[((sector % 8) + 8) % 8]
}

export const initialMap = (): MapState => ({
  mission: 0,
  picked: null,
  touched: [],
  tries: 0,
  tap: null,
})

export const initialWorldMap = (): MapState => initialMap()

export const nextMissionState = (state: MapState): MapState => ({
  ...initialMap(),
  mission: state.mission + 1,
})

/** Every id of the challenge has been touched. In the game there is one id: the right answer. */
export const isMissionDone = (mission: MapMission, touched: string[]) =>
  mission.ids.every((id) => touched.includes(id))

/** A touch: remembered, unless the game is already won. */
export const tapState = (
  state: MapState,
  hit: { id: string; related: string[] },
  tap: LonLat | null,
  mode: MapMode,
  mission: MapMission,
): MapState => {
  if (mode === 'trouver' && isMissionDone(mission, state.touched)) return state
  const ids = [hit.id, ...hit.related].filter(
    (id) => !state.touched.includes(id),
  )
  return {
    ...state,
    picked: hit.id,
    touched: [...state.touched, ...ids],
    tries: state.tries + 1,
    tap,
  }
}

/** Challenge number, kept inside the list so the lab never runs out. */
export const missionIndex = (state: MapState, count: number) =>
  state.mission % count

const worldEntries = (): WorldEntry[] => [
  ...WORLD_CONTINENTS.map((item): WorldEntry => ({
    id: item.id,
    kind: 'continent',
    name: item.name,
    fact: item.fact,
    anchor: item.parts[0].label,
  })),
  ...WORLD_OCEANS.map((item): WorldEntry => ({
    id: item.id,
    kind: item.isSea ? 'sea' : 'ocean',
    name: item.name,
    fact: item.fact,
    anchor: item.anchors[0],
  })),
  ...WORLD_LINES.map((item): WorldEntry => ({
    id: item.id,
    kind: 'line',
    name: item.name,
    fact: item.fact,
    anchor: [0, item.latitude],
  })),
  ...WORLD_PLACES.map((item): WorldEntry => ({
    id: item.id,
    kind: 'place',
    name: item.name,
    fact: item.fact,
    anchor: item.at,
  })),
]

/** What a touch at this point of the world lands on. */
export const worldHit = (point: LonLat, mode: MapMode): WorldHit => {
  const view = WORLD_VIEW
  const xy = projectPoint(view, point)

  if (mode === 'explorer') {
    const place = WORLD_PLACES.find(
      (item) =>
        distanceBetween(xy, projectPoint(view, item.at)) <= WORLD_PLACE_RADIUS,
    )
    if (place) return { id: place.id, related: [place.continent] }
  }

  const inside = WORLD_CONTINENTS.find((item) =>
    item.parts.some((part) => pointInPolygon(point, part.points)),
  )
  if (inside) return { id: inside.id, related: [] }

  const reach = WORLD_CONTINENTS.map((item) => ({
    id: item.id,
    distance: Math.min(
      ...item.parts.map((part) =>
        distanceToPolygon(
          xy,
          part.points.map((corner) => projectPoint(view, corner)),
        ),
      ),
    ),
  })).reduce((best, item) => (item.distance < best.distance ? item : best))
  if (reach.distance <= WORLD_COAST_REACH) {
    return { id: reach.id, related: [] }
  }

  const anchors = WORLD_OCEANS.flatMap((ocean) =>
    ocean.anchors.map((anchor) => ({
      id: ocean.id,
      xy: projectPoint(view, anchor),
    })),
  )
  const near =
    anchors[
      nearestIndex(
        xy,
        anchors.map((anchor) => anchor.xy),
      )
    ]
  return { id: near.id, related: [] }
}

/** The hit of an item chosen with the keyboard or a button. */
const hitOfId = (id: string): WorldHit => {
  const place = WORLD_PLACES.find((item) => item.id === id)
  return { id, related: place ? [place.continent] : [] }
}

const KIND_TEXT = {
  continent: WORLD_MAP_TEXT.kindContinent,
  ocean: WORLD_MAP_TEXT.kindOcean,
  sea: WORLD_MAP_TEXT.kindSea,
  line: WORLD_MAP_TEXT.kindLine,
  place: WORLD_MAP_TEXT.kindPlace,
}

const READ_KEY = {
  continent: 'readContinent',
  ocean: 'readOcean',
  sea: 'readOcean',
  line: 'readLine',
  place: 'readPlace',
} as const

/** The map lab's view-model: shapes, labels, panel, challenge, handlers. */
export const buildWorldMap = (
  spec: WorldSpec,
  state: MapState,
  locale: Locale,
  update: (change: (current: MapState) => MapState) => void,
): WorldMapView => {
  const view = WORLD_VIEW
  const size = mapSize(view)
  const { mode } = spec
  const text = (key: keyof typeof WORLD_MAP_TEXT) =>
    tx(WORLD_MAP_TEXT[key], locale)
  const entries = worldEntries()
  const entryOf = (id: string | null) =>
    entries.find((entry) => entry.id === id) ?? null
  const nameOf = (id: string) => tx(entryOf(id)?.name ?? '', locale)

  const missions: MapMission[] =
    mode === 'explorer'
      ? WORLD_EXPLORE_MISSIONS
      : WORLD_FIND_IDS.map((id) => ({ ids: [id], text: WORLD_MAP_TEXT.ask }))
  const index = missionIndex(state, missions.length)
  const mission = missions[index]
  const isDone = isMissionDone(mission, state.touched)
  const target = mode === 'trouver' ? mission.ids[0] : null
  const picked = entryOf(state.picked)

  const choose = (id: string, at: LonLat) => () =>
    update((current) => tapState(current, hitOfId(id), at, mode, mission))
  const zoneName = (position: number) => `${text('zone')} ${position}`

  const onTap = (event: MouseEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const point = unprojectPoint(
      view,
      clientToView(rect, size, event.clientX, event.clientY),
    )
    update((current) =>
      tapState(current, worldHit(point, mode), point, mode, mission),
    )
  }

  const shapes = WORLD_CONTINENTS.flatMap((continent) =>
    continent.parts.map((part, partIndex) => ({
      key: `${continent.id}-${partIndex}`,
      d: pointsPath(view, part.points),
      fill: continent.fill,
      isPicked: state.picked === continent.id,
      isTarget: isDone && target === continent.id,
      ariaLabel: mode === 'explorer' ? nameOf(continent.id) : '',
      onPick: choose(continent.id, part.label),
      isMain: part.title !== undefined,
    })),
  )

  const showName = (id: string) =>
    mode === 'explorer' || (isDone && target === id)

  const continentLabels = WORLD_CONTINENTS.flatMap((continent) =>
    continent.parts
      .filter((part) => part.title !== undefined && showName(continent.id))
      .map((part) => ({
        key: `label-${continent.id}-${part.label.join(',')}`,
        ...projectPoint(view, part.label),
        text: tx(part.title ?? '', locale),
        tone: 'continent' as const,
        isPicked: state.picked === continent.id,
      })),
  )
  const oceanLabels = WORLD_OCEANS.filter((ocean) => showName(ocean.id)).map(
    (ocean) => ({
      key: `label-${ocean.id}`,
      ...projectPoint(view, ocean.anchors[0]),
      text: tx(ocean.name, locale),
      tone: ocean.isSea ? ('sea' as const) : ('ocean' as const),
      isPicked: state.picked === ocean.id,
    }),
  )

  const oceanSpots = WORLD_OCEANS.map((ocean, position) => ({
    key: `spot-${ocean.id}`,
    ...projectPoint(view, ocean.anchors[0]),
    text: '',
    ariaLabel: mode === 'explorer' ? nameOf(ocean.id) : zoneName(position + 1),
    isPicked: state.picked === ocean.id,
    onPick: choose(ocean.id, ocean.anchors[0]),
  }))

  const places =
    mode === 'explorer'
      ? WORLD_PLACES.map((place) => ({
          key: `place-${place.id}`,
          ...projectPoint(view, place.at),
          text: tx(place.name, locale),
          ariaLabel: tx(place.name, locale),
          isPicked: state.picked === place.id,
          onPick: choose(place.id, place.at),
        }))
      : []

  const paris = projectPoint(view, WORLD_PLACES[0].at)
  const sanJose = projectPoint(view, WORLD_PLACES[1].at)
  const route =
    mode === 'explorer'
      ? `M${roundTo(sanJose.x, 1)} ${roundTo(sanJose.y, 1)} Q${roundTo((paris.x + sanJose.x) / 2, 1)} ${roundTo(Math.min(paris.y, sanJose.y) - 40, 1)} ${roundTo(paris.x, 1)} ${roundTo(paris.y, 1)}`
      : null

  const marker =
    mode === 'trouver' && state.tap
      ? { ...projectPoint(view, state.tap), isRight: isDone }
      : null

  let missionText = tx(mission.text, locale)
  let doneText = text('doneExplorer')
  if (target) {
    const ask = `${text('ask')} ${nameOf(target)}`
    const hint = (() => {
      if (isDone || !picked || !state.tap) return ''
      const from = projectPoint(view, state.tap)
      const to = projectPoint(view, entryOf(target)?.anchor ?? state.tap)
      const direction = tx(DIRECTION_TEXT[directionBetween(from, to)], locale)
      return ` ${text('miss')} ${tx(picked.name, locale)}. ${text('look')} ${direction}.`
    })()
    missionText = `${ask}.${hint}`
    doneText = `${text('doneFind')} ${nameOf(target)}. ${tx(entryOf(target)?.fact ?? '', locale)}`
  }

  const touchedCount = mission.ids.filter((id) =>
    state.touched.includes(id),
  ).length

  const readText = (() => {
    if (mode === 'trouver') return text('readFind')
    return picked ? text(READ_KEY[picked.kind]) : text('readStart')
  })()

  const showPanel = picked && (mode === 'explorer' || isDone)

  return {
    surface: {
      width: size.width,
      height: size.height,
      viewBox: `0 0 ${size.width} ${size.height}`,
      onTap,
    },
    shapes,
    gridLines: WORLD_LINES.map((line) => ({
      key: `line-${line.id}`,
      y: roundTo(projectPoint(view, [0, line.latitude]).y, 1),
      x2: size.width,
      degrees: line.degrees,
      isPicked: state.picked === line.id,
    })),
    labels: [...continentLabels, ...oceanLabels],
    places,
    oceanSpots,
    route,
    marker,
    chips:
      mode === 'explorer'
        ? WORLD_LINES.map((line) => ({
            key: `chip-${line.id}`,
            label: tx(line.name, locale),
            isPicked: state.picked === line.id,
            onPick: choose(line.id, [0, line.latitude]),
          }))
        : [],
    chipsLabel: text('chipsLabel'),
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
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMissionState),
    },
    stats: [
      {
        id: 'mission',
        label: text('statMission'),
        value: `${formatNumber(index + 1, locale)} / ${formatNumber(missions.length, locale)}`,
      },
      mode === 'explorer'
        ? {
            id: 'touched',
            label: text('statTouched'),
            value: `${formatNumber(touchedCount, locale)} / ${formatNumber(mission.ids.length, locale)}`,
          }
        : {
            id: 'tries',
            label: text('statTries'),
            value: formatNumber(state.tries, locale),
          },
    ],
    reading: readText,
  }
}
