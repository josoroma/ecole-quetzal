import { describe, expect, it } from 'vitest'

import {
  WORLD_CONTINENTS,
  WORLD_EXPLORE_MISSIONS,
  WORLD_FIND_IDS,
  WORLD_LINES,
  WORLD_OCEANS,
  WORLD_PLACES,
  WORLD_VIEW,
} from '@/lib/labs/world-map/constants'
import {
  buildWorldMap,
  clientToView,
  directionBetween,
  distanceToPolygon,
  initialWorldMap,
  mapSize,
  pointInPolygon,
  projectPoint,
  tapState,
  unprojectPoint,
  worldHit,
} from '@/lib/labs/world-map/utils'
import type { MapState } from '@/lib/labs/world-map/types'

const build = (mode: 'explorer' | 'trouver', state = initialWorldMap()) => {
  let latest: MapState = state
  const view = buildWorldMap(
    { id: 'world-map', mode },
    state,
    'fr',
    (change) => {
      latest = change(latest)
    },
  )
  return { view, read: () => latest }
}

describe('projection', () => {
  it('puts the corners of the world at the corners of the drawing', () => {
    const size = mapSize(WORLD_VIEW)
    expect(projectPoint(WORLD_VIEW, [-180, 84])).toEqual({ x: 0, y: 0 })
    const far = projectPoint(WORLD_VIEW, [180, -85])
    expect(far.x).toBeCloseTo(size.width, 0)
    expect(far.y).toBeCloseTo(size.height, 0)
  })

  it('goes back to the same longitude and latitude', () => {
    const point = projectPoint(WORLD_VIEW, [2.35, 48.86])
    const [lon, lat] = unprojectPoint(WORLD_VIEW, point)
    expect(lon).toBeCloseTo(2.35, 6)
    expect(lat).toBeCloseTo(48.86, 6)
  })

  it('turns a finger position into a point of the drawing', () => {
    const rect = { left: 10, top: 20, width: 306, height: 150 }
    const point = clientToView(rect, { width: 612, height: 300 }, 163, 95)
    expect(point).toEqual({ x: 306, y: 150 })
  })
})

describe('pointInPolygon', () => {
  const square: [number, number][] = [
    [0, 0],
    [4, 0],
    [4, 4],
    [0, 4],
  ]

  it('tells inside from outside', () => {
    expect(pointInPolygon([2, 2], square)).toBe(true)
    expect(pointInPolygon([5, 2], square)).toBe(false)
    expect(pointInPolygon([-1, 2], square)).toBe(false)
  })

  it('measures the distance to the nearest edge', () => {
    const corners = square.map(([x, y]) => ({ x, y }))
    expect(distanceToPolygon({ x: 2, y: 2 }, corners)).toBe(0)
    expect(distanceToPolygon({ x: 7, y: 2 }, corners)).toBe(3)
  })
})

describe('continents', () => {
  it('writes each name inside its own land', () => {
    WORLD_CONTINENTS.forEach((continent) => {
      continent.parts.forEach((part) => {
        expect(pointInPolygon(part.label, part.points), continent.id).toBe(true)
      })
    })
  })

  it('has between 30 and 80 points on the main outline', () => {
    WORLD_CONTINENTS.forEach((continent) => {
      const total = continent.parts.reduce(
        (sum, part) => sum + part.points.length,
        0,
      )
      expect(total, continent.id).toBeGreaterThanOrEqual(30)
      expect(
        continent.parts[0].points.length,
        continent.id,
      ).toBeLessThanOrEqual(80)
    })
  })

  it('keeps every point on the globe', () => {
    WORLD_CONTINENTS.forEach((continent) => {
      continent.parts.forEach((part) => {
        part.points.forEach(([lon, lat]) => {
          expect(Math.abs(lon)).toBeLessThanOrEqual(180)
          expect(lat).toBeLessThanOrEqual(WORLD_VIEW.latMax)
          expect(lat).toBeGreaterThanOrEqual(WORLD_VIEW.latMin)
        })
      })
    })
  })

  it('puts Paris in Europe and San José in America', () => {
    const inside = (id: string, point: [number, number]) =>
      WORLD_CONTINENTS.find((item) => item.id === id)?.parts.some((part) =>
        pointInPolygon(point, part.points),
      )
    expect(inside('europe', WORLD_PLACES[0].at)).toBe(true)
    expect(inside('amerique', WORLD_PLACES[1].at)).toBe(true)
  })

  it('has names and facts in both languages', () => {
    const named = [...WORLD_CONTINENTS, ...WORLD_OCEANS, ...WORLD_LINES]
    named.forEach((item) => {
      expect(item.name.fr.length).toBeGreaterThan(0)
      expect(item.name.es.length).toBeGreaterThan(0)
      expect(item.fact.es.length).toBeGreaterThan(0)
    })
  })
})

describe('worldHit', () => {
  it('finds the land under the finger', () => {
    expect(worldHit([20, 3], 'trouver').id).toBe('afrique')
    expect(worldHit([90, 45], 'trouver').id).toBe('asie')
    expect(worldHit([-100, 45], 'trouver').id).toBe('amerique')
    expect(worldHit([-60, -12], 'trouver').id).toBe('amerique')
    expect(worldHit([134, -25], 'trouver').id).toBe('oceanie')
    expect(worldHit([0, -80], 'trouver').id).toBe('antarctique')
  })

  it('finds the nearest ocean for water', () => {
    expect(worldHit([-140, -8], 'trouver').id).toBe('pacifique')
    expect(worldHit([-35, 22], 'trouver').id).toBe('atlantique')
    expect(worldHit([78, -18], 'trouver').id).toBe('indien')
    expect(worldHit([-135, 76], 'trouver').id).toBe('arctique')
  })

  it('reads a city only in the explorer, and counts its continent too', () => {
    const [paris] = WORLD_PLACES
    expect(worldHit(paris.at, 'explorer')).toEqual({
      id: 'paris',
      related: ['europe'],
    })
    expect(worldHit(paris.at, 'trouver').id).toBe('europe')
  })
})

describe('directionBetween', () => {
  it('reads the compass on a drawing where y grows downward', () => {
    const origin = { x: 100, y: 100 }
    expect(directionBetween(origin, { x: 200, y: 100 })).toBe('e')
    expect(directionBetween(origin, { x: 100, y: 0 })).toBe('n')
    expect(directionBetween(origin, { x: 0, y: 200 })).toBe('sw')
    expect(directionBetween(origin, { x: 200, y: 0 })).toBe('ne')
    expect(directionBetween(origin, { x: 0, y: 100 })).toBe('w')
  })
})

describe('tapState', () => {
  const mission = { ids: ['europe', 'atlantique'], text: { fr: '', es: '' } }

  it('collects what was touched, once each', () => {
    let state = initialWorldMap()
    state = tapState(
      state,
      { id: 'europe', related: [] },
      [0, 0],
      'explorer',
      mission,
    )
    state = tapState(
      state,
      { id: 'europe', related: [] },
      [0, 0],
      'explorer',
      mission,
    )
    expect(state.touched).toEqual(['europe'])
    expect(state.tries).toBe(2)
  })

  it('freezes the game once the answer is found', () => {
    const single = { ids: ['asie'], text: { fr: '', es: '' } }
    const won = tapState(
      initialWorldMap(),
      { id: 'asie', related: [] },
      [90, 45],
      'trouver',
      single,
    )
    const after = tapState(
      won,
      { id: 'afrique', related: [] },
      [20, 3],
      'trouver',
      single,
    )
    expect(after).toBe(won)
  })
})

describe('buildWorldMap', () => {
  it('asks for the first continent in the game, and says where to look when wrong', () => {
    const start = build('trouver')
    expect(start.view.mission.text).toContain(WORLD_CONTINENTS[0].name.fr)
    expect(start.view.mission.isDone).toBe(false)
    const wrong = build('trouver', {
      ...initialWorldMap(),
      picked: 'afrique',
      touched: ['afrique'],
      tries: 1,
      tap: [20, 3],
    })
    expect(wrong.view.mission.text).toContain('Afrique')
    expect(wrong.view.mission.text).toContain('Cherche vers le')
    expect(wrong.view.panel).toBeNull()
  })

  it('is done when the right place was touched', () => {
    const won = build('trouver', {
      ...initialWorldMap(),
      picked: 'europe',
      touched: ['europe'],
      tries: 1,
      tap: [15, 49],
    })
    expect(WORLD_FIND_IDS[0]).toBe('europe')
    expect(won.view.mission.isDone).toBe(true)
    expect(won.view.panel?.title).toBe('Europe')
    expect(won.view.marker?.isRight).toBe(true)
  })

  it('moves on to the next challenge and wraps around', () => {
    const start = build('explorer')
    start.view.mission.onNext()
    expect(start.read().mission).toBe(1)
    const last = build('explorer', {
      ...initialWorldMap(),
      mission: WORLD_EXPLORE_MISSIONS.length,
    })
    expect(last.view.stats[0].value).toBe(
      `1 / ${WORLD_EXPLORE_MISSIONS.length}`,
    )
  })

  it('keeps every label and dot inside the drawing', () => {
    const { view } = build('explorer')
    const { width, height } = view.surface
    ;[...view.labels, ...view.places, ...view.oceanSpots].forEach((item) => {
      expect(item.x).toBeGreaterThan(0)
      expect(item.x).toBeLessThan(width)
      expect(item.y).toBeGreaterThan(0)
      expect(item.y).toBeLessThan(height)
    })
  })

  it('touching a city fills the panel and ticks the continent', () => {
    const lab = build('explorer')
    lab.view.places[0].onPick()
    expect(lab.read().touched).toEqual(['paris', 'europe'])
    const after = build('explorer', lab.read())
    expect(after.view.panel?.title).toBe('Paris')
  })
})
