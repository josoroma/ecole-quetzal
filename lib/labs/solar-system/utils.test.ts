import { describe, expect, it } from 'vitest'

import {
  ORBITS_CENTRE,
  PLANETS,
  SIZES_HEIGHT,
  SIZES_WIDTH,
  SIZE_SPOTS,
  SOLAR_MISSIONS,
} from '@/lib/labs/solar-system/constants'
import {
  advanceYears,
  buildSolarSystem,
  buildSizes,
  effectiveRate,
  initialSolarSystem,
  isMissionDone,
  pickPlanet,
  planetAngle,
  planetById,
  planetPoint,
  planetRank,
  ringPaths,
  sizeRadius,
  sunEdgePath,
  yearsLabel,
} from '@/lib/labs/solar-system/utils'

describe('planets', () => {
  it('lists the eight planets in the order from the Sun', () => {
    expect(PLANETS.map((planet) => planet.name.fr)).toEqual([
      'Mercure',
      'Vénus',
      'Terre',
      'Mars',
      'Jupiter',
      'Saturne',
      'Uranus',
      'Neptune',
    ])
    expect(planetRank('mars')).toBe(4)
  })

  it('gives the years and moons that the course states', () => {
    expect(planetById('mercure').period).toBeCloseTo(88 / 365)
    expect(planetById('uranus').period).toBe(84)
    expect(planetById('terre').moons).toBe(1)
    expect(planetById('mars').moons).toBe(2)
    expect(planetById('venus').moons).toBe(0)
    expect(planetById('jupiter').moons).toBeNull()
  })

  it('keeps the orbits growing outwards, inside the drawing', () => {
    const orbits = PLANETS.map((planet) => planet.orbit)
    expect([...orbits].sort((a, b) => a - b)).toEqual(orbits)
    PLANETS.forEach((planet) =>
      expect(planet.orbit + planet.radius).toBeLessThan(ORBITS_CENTRE),
    )
  })
})

describe('positions', () => {
  it('brings the Earth back to its start after one year', () => {
    const earth = planetById('terre')
    expect(planetAngle(earth, 1)).toBeCloseTo(planetAngle(earth, 0))
    expect(planetAngle(earth, 0.5)).toBeCloseTo((earth.start + 180) % 360)
  })

  it('makes Jupiter turn once in twelve years and Mercury four times in 352 days', () => {
    const jupiter = planetById('jupiter')
    expect(planetAngle(jupiter, 12)).toBeCloseTo(jupiter.start)
    const mercury = planetById('mercure')
    expect(planetAngle(mercury, (4 * 88) / 365)).toBeCloseTo(mercury.start)
  })

  it('keeps every planet on its orbit and inside the viewBox', () => {
    for (const years of [0, 0.3, 7, 100.5]) {
      for (const planet of PLANETS) {
        const { x, y } = planetPoint(planet, years)
        const distance = Math.hypot(x - ORBITS_CENTRE, y - ORBITS_CENTRE)
        expect(distance).toBeCloseTo(planet.orbit, 1)
        expect(x).toBeGreaterThan(0)
        expect(x).toBeLessThan(2 * ORBITS_CENTRE)
        expect(y).toBeGreaterThan(0)
        expect(y).toBeLessThan(2 * ORBITS_CENTRE)
      }
    }
  })
})

describe('speed', () => {
  it('stops at pause and runs faster when asked', () => {
    expect(advanceYears(2, 1, effectiveRate('pause', true, false))).toBe(2)
    expect(advanceYears(0, 1, effectiveRate('rapide', false, false))).toBe(1)
    expect(effectiveRate('lent', false, false)).toBeLessThan(
      effectiveRate('normal', false, false),
    )
  })

  it('keeps still under reduced motion until the pupil chooses a speed', () => {
    expect(effectiveRate('normal', false, true)).toBe(0)
    expect(effectiveRate('normal', true, true)).toBeGreaterThan(0)
  })

  it('writes the counter in whole years', () => {
    expect(yearsLabel(0.9, 'fr')).toBe('0 an')
    expect(yearsLabel(3.7, 'fr')).toBe('3 ans')
    expect(yearsLabel(1.2, 'es')).toBe('1 año')
    expect(yearsLabel(0.5, 'es')).toBe('0 años')
  })
})

describe('sizes', () => {
  it('scales the planets from the Earth', () => {
    const earth = sizeRadius(planetById('terre'))
    expect(sizeRadius(planetById('jupiter')) / earth).toBeCloseTo(11.21, 1)
    expect(sizeRadius(planetById('mercure'))).toBeLessThan(earth)
  })

  it('keeps bodies and names inside the drawing without overlap in each row', () => {
    const view = buildSizes(initialSolarSystem(), 'fr', () => undefined)
    for (const planet of view.planets) {
      expect(planet.x - planet.radius).toBeGreaterThan(0)
      expect(planet.x + planet.radius).toBeLessThan(SIZES_WIDTH)
      expect(planet.y - planet.radius).toBeGreaterThan(0)
      expect(planet.labelY).toBeLessThan(SIZES_HEIGHT)
    }
    const giants = view.planets.filter((planet) => planet.y > 100)
    const sorted = [...giants].sort((a, b) => a.x - b.x)
    sorted.slice(1).forEach((planet, index) => {
      expect(planet.x - planet.radius).toBeGreaterThan(
        sorted[index].x + sorted[index].radius,
      )
    })
    expect(SIZE_SPOTS.saturne.x).toBeGreaterThan(SIZE_SPOTS.jupiter.x)
  })

  it('draws a slice of the Sun and Saturn rings in two halves', () => {
    expect(sunEdgePath()).toMatch(
      /^M 0 [\d.]+ A [\d.]+ [\d.]+ 0 0 1 0 [\d.]+ Z$/,
    )
    const rings = ringPaths({ x: 100, y: 100 }, 10)
    expect(rings.back).not.toBe(rings.front)
  })
})

describe('challenges', () => {
  it('asks for the order, and accepts only the next planet', () => {
    const order = SOLAR_MISSIONS.findIndex((mission) => mission.id === 'order')
    expect(pickPlanet(order, [], 'venus')).toEqual({
      picked: [],
      wrong: 'venus',
    })
    const first = pickPlanet(order, [], 'mercure')
    expect(first).toEqual({ picked: ['mercure'], wrong: null })
    expect(pickPlanet(order, first.picked, 'venus').picked).toEqual([
      'mercure',
      'venus',
    ])
  })

  it('accepts the right planets in any order when the order does not count', () => {
    const rocky = SOLAR_MISSIONS.findIndex((mission) => mission.id === 'rocky')
    const picked = ['mars', 'mercure', 'terre', 'venus'] as const
    let current: ReturnType<typeof pickPlanet> = { picked: [], wrong: null }
    for (const id of picked) current = pickPlanet(rocky, current.picked, id)
    expect(isMissionDone(rocky, current.picked)).toBe(true)
    expect(pickPlanet(rocky, [], 'jupiter').wrong).toBe('jupiter')
  })

  it('has one single planet for the year of 88 days and of 165 years', () => {
    const find = (id: string) =>
      SOLAR_MISSIONS.findIndex((mission) => mission.id === id)
    expect(pickPlanet(find('year-88'), [], 'mercure').picked).toEqual([
      'mercure',
    ])
    expect(pickPlanet(find('year-165'), [], 'uranus').wrong).toBe('uranus')
  })

  it('names the planet and its year in a hint', () => {
    const state = {
      ...initialSolarSystem(),
      mission: SOLAR_MISSIONS.findIndex((mission) => mission.id === 'year-88'),
      wrong: 'neptune' as const,
    }
    const view = buildSolarSystem({ id: 'solar-system' }, state, 'fr', () => {})
    expect(view.mission.text).toContain('165 ans')
    expect(view.mission.isDone).toBe(false)
    expect(view.chips.find((chip) => chip.id === 'neptune')?.state).toBe(
      'wrong',
    )
  })
})

describe('view-model', () => {
  it('offers the speed control in the orbit view only', () => {
    const base = initialSolarSystem()
    const spec = { id: 'solar-system' } as const
    expect(buildSolarSystem(spec, base, 'es', () => {}).speeds).not.toBeNull()
    expect(
      buildSolarSystem(spec, { ...base, view: 'tailles' }, 'es', () => {})
        .speeds,
    ).toBeNull()
  })

  it('shows the card of the chosen planet, with moons only when certain', () => {
    const spec = { id: 'solar-system' } as const
    const state = { ...initialSolarSystem(), selected: 'jupiter' as const }
    const stats = buildSolarSystem(spec, state, 'fr', () => {}).stats
    expect(stats.find((stat) => stat.id === 'moons')?.value).toBe('beaucoup')
    expect(stats.find((stat) => stat.id === 'rank')?.value).toBe('5e')
  })
})
