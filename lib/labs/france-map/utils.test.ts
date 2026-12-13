import { describe, expect, it } from 'vitest'

import {
  FRANCE_CITIES,
  FRANCE_CORSICA,
  FRANCE_EXPLORE_MISSIONS,
  FRANCE_FIND_IDS,
  FRANCE_LAYERS,
  FRANCE_NEIGHBOURS,
  FRANCE_OUTLINE,
  FRANCE_RELIEFS,
  FRANCE_RIVERS,
  FRANCE_SPAIN,
  FRANCE_VIEW,
} from '@/lib/labs/france-map/constants'
import type { FranceLayer, FranceState } from '@/lib/labs/france-map/types'
import {
  buildFranceMap,
  franceEntries,
  franceHit,
  initialFranceMap,
  isInFrance,
} from '@/lib/labs/france-map/utils'
import {
  distanceToPolygon,
  mapSize,
  pointInPolygon,
  projectPoint,
  unprojectPoint,
} from '@/lib/labs/world-map/utils'

const build = (
  layer: FranceLayer,
  mode: 'explorer' | 'trouver',
  patch: Partial<FranceState> = {},
) => {
  const spec = { id: 'france-map' as const, layer, mode }
  let latest: FranceState = { ...initialFranceMap(spec), ...patch }
  const view = buildFranceMap(spec, latest, 'fr', (change) => {
    latest = change(latest)
  })
  return { view, read: () => latest }
}

describe('projection', () => {
  it('shrinks longitudes by the cosine of the middle latitude', () => {
    expect(FRANCE_VIEW.cosLat).toBeCloseTo(Math.cos((46.5 * Math.PI) / 180), 4)
    const west = projectPoint(FRANCE_VIEW, [0, 46])
    const east = projectPoint(FRANCE_VIEW, [1, 46])
    expect(east.x - west.x).toBeCloseTo(
      FRANCE_VIEW.scale * FRANCE_VIEW.cosLat,
      6,
    )
    const north = projectPoint(FRANCE_VIEW, [0, 47])
    expect(west.y - north.y).toBeCloseTo(FRANCE_VIEW.scale, 6)
  })

  it('round-trips a city', () => {
    const [lon, lat] = unprojectPoint(
      FRANCE_VIEW,
      projectPoint(FRANCE_VIEW, [2.35, 48.86]),
    )
    expect(lon).toBeCloseTo(2.35, 6)
    expect(lat).toBeCloseTo(48.86, 6)
  })

  it('keeps the whole outline inside the drawing', () => {
    const { width, height } = mapSize(FRANCE_VIEW)
    ;[...FRANCE_OUTLINE, ...FRANCE_CORSICA].forEach((point) => {
      const { x, y } = projectPoint(FRANCE_VIEW, point)
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThanOrEqual(width)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThanOrEqual(height)
    })
  })
})

describe('data', () => {
  it('has every city inside France', () => {
    FRANCE_CITIES.forEach((city) => {
      expect(isInFrance(city.at), city.id).toBe(true)
    })
  })

  it('has Ajaccio on the island and Paris on the mainland', () => {
    const ajaccio = FRANCE_CITIES.find((city) => city.id === 'ajaccio')
    const paris = FRANCE_CITIES.find((city) => city.id === 'paris')
    expect(pointInPolygon(ajaccio?.at ?? [0, 0], FRANCE_CORSICA)).toBe(true)
    expect(pointInPolygon(paris?.at ?? [0, 0], FRANCE_OUTLINE)).toBe(true)
  })

  it('keeps rivers on France or on its edge', () => {
    const plane = FRANCE_OUTLINE.map((point) =>
      projectPoint(FRANCE_VIEW, point),
    )
    FRANCE_RIVERS.forEach((river) => {
      expect(river.points.length).toBeGreaterThanOrEqual(3)
      river.points.forEach((point) => {
        const distance = distanceToPolygon(
          projectPoint(FRANCE_VIEW, point),
          plane,
        )
        expect(distance, river.id).toBeLessThan(10)
      })
    })
  })

  it('writes relief names inside France', () => {
    FRANCE_RELIEFS.forEach((relief) => {
      expect(isInFrance(relief.label), relief.id).toBe(true)
    })
  })

  it('puts neighbours outside France and Spain inside Spain', () => {
    FRANCE_NEIGHBOURS.filter((item) => item.id !== 'france').forEach((item) => {
      expect(isInFrance(item.at), item.id).toBe(false)
    })
    const spain = FRANCE_NEIGHBOURS.find((item) => item.id === 'espagne')
    expect(pointInPolygon(spain?.at ?? [0, 0], FRANCE_SPAIN)).toBe(true)
  })

  it('has every challenge id in its layer', () => {
    FRANCE_LAYERS.forEach((layer) => {
      const ids = franceEntries(layer).map((entry) => entry.id)
      FRANCE_FIND_IDS[layer].forEach((id) => expect(ids).toContain(id))
      FRANCE_EXPLORE_MISSIONS[layer].forEach((mission) =>
        mission.ids.forEach((id) => expect(ids).toContain(id)),
      )
    })
  })
})

describe('franceHit', () => {
  it('finds the nearest city, and none when too far in the explorer', () => {
    expect(franceHit('villes', [4.9, 45.7], 'explorer')).toBe('lyon')
    expect(franceHit('villes', [2.4, 48.8], 'trouver')).toBe('paris')
    expect(franceHit('villes', [0, 49.5], 'explorer')).toBeNull()
    expect(franceHit('villes', [0, 49.5], 'trouver')).not.toBeNull()
  })

  it('finds a river by its line', () => {
    expect(franceHit('fleuves', [2.3, 48.9], 'explorer')).toBe('seine')
    expect(franceHit('fleuves', [4.85, 45.0], 'explorer')).toBe('rhone')
  })

  it('finds a relief inside its area', () => {
    expect(franceHit('reliefs', [6.5, 45.4], 'explorer')).toBe('alpes')
    expect(franceHit('reliefs', [3.0, 45.0], 'explorer')).toBe('massif-central')
  })

  it('finds a neighbour, a sea, or France itself', () => {
    expect(franceHit('voisins', [-2, 42], 'trouver')).toBe('espagne')
    expect(franceHit('voisins', [-1.5, 50.2], 'trouver')).toBe('manche')
    expect(franceHit('voisins', [2.5, 47], 'trouver')).toBe('france')
    expect(franceHit('voisins', [5, 42], 'trouver')).toBe('mediterranee')
  })
})

describe('buildFranceMap', () => {
  it('shows names in the explorer and hides them in the game', () => {
    const explorer = build('villes', 'explorer')
    expect(explorer.view.texts).toHaveLength(FRANCE_CITIES.length)
    const game = build('villes', 'trouver')
    expect(game.view.texts).toHaveLength(0)
    expect(game.view.mission.text).toContain('Paris')
  })

  it('reads the note about the overseas territories', () => {
    expect(build('villes', 'explorer').view.reading).toContain('outre-mer')
  })

  it('tells where to look after a wrong answer, then wins on the right one', () => {
    const wrong = build('villes', 'trouver', {
      picked: 'lille',
      touched: ['lille'],
      tries: 1,
      tap: [3.06, 50.63],
    })
    expect(wrong.view.mission.text).toContain('Lille')
    expect(wrong.view.mission.text).toContain('Cherche vers le sud')
    const right = build('villes', 'trouver', {
      picked: 'paris',
      touched: ['paris'],
      tries: 1,
      tap: [2.35, 48.86],
    })
    expect(right.view.mission.isDone).toBe(true)
    expect(right.view.panel?.title).toBe('Paris')
  })

  it('touching a shape fills the panel, and the layer switch resets the challenge', () => {
    const lab = build('fleuves', 'explorer')
    lab.view.lines[0].onPick()
    expect(lab.read().picked).toBe('seine')
    lab.view.onLayer(['villes'])
    expect(lab.read().layer).toBe('villes')
    expect(lab.read().touched).toEqual([])
  })

  it('goes to the next challenge and keeps the layer', () => {
    const lab = build('reliefs', 'explorer')
    lab.view.mission.onNext()
    expect(lab.read().mission).toBe(1)
    expect(lab.read().layer).toBe('reliefs')
  })
})
