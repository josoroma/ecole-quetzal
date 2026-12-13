import { describe, expect, it } from 'vitest'

import {
  DAY_EARTH,
  EARTH_SUN_MISSIONS,
  INSET,
  MONTH_DAYS,
  ORBIT,
} from '@/lib/labs/earth-sun/constants'
import type { EarthSunState } from '@/lib/labs/earth-sun/types'
import {
  advanceEarthSun,
  buildDay,
  buildEarthSun,
  buildSeasons,
  clockLabel,
  dayAt,
  dayLength,
  declination,
  earthSunAt,
  effectiveRate,
  hourGap,
  initialEarthSun,
  isDaytime,
  markerAngle,
  missionsOf,
  monthIndex,
  noonHeight,
  orbitAngle,
  seasonOf,
  setHour,
  setMonth,
} from '@/lib/labs/earth-sun/utils'

const night = initialEarthSun({ id: 'earth-sun', view: 'jour-nuit' })
const seasons = initialEarthSun({ id: 'earth-sun', view: 'saisons' })
const noop = () => undefined

const withMission = (state: EarthSunState, id: string) => {
  const index = missionsOf(state.mode).findIndex((m) => m.id === id)
  return earthSunAt(state, index)
}

describe('day and night', () => {
  it('turns the marker to face the Sun at noon and away at midnight', () => {
    expect(markerAngle(12)).toBe(180)
    expect(markerAngle(0)).toBe(0)
    expect(markerAngle(6)).toBe(90)
    expect(markerAngle(18)).toBe(270)
  })

  it('makes it day from 6 h to 18 h and night otherwise', () => {
    expect(isDaytime(6)).toBe(true)
    expect(isDaytime(12)).toBe(true)
    expect(isDaytime(18)).toBe(false)
    expect(isDaytime(23.5)).toBe(false)
    expect(isDaytime(0)).toBe(false)
  })

  it('writes the hour and measures gaps round the clock', () => {
    expect(clockLabel(14.5)).toBe('14 h 30')
    expect(clockLabel(24)).toBe('0 h 00')
    expect(hourGap(23, 1)).toBe(2)
    expect(hourGap(12, 0)).toBe(12)
  })

  it('puts the two markers on opposite sides, one in day and one in night', () => {
    const view = buildDay({ ...night, hour: 15 }, 'fr')
    const [home, away] = view.markers
    expect(home.isDay).toBe(true)
    expect(away.isDay).toBe(false)
    expect(home.x + away.x).toBeCloseTo(2 * DAY_EARTH.x, 1)
    expect(home.y + away.y).toBeCloseTo(2 * DAY_EARTH.y, 1)
  })

  it('keeps the globe, the markers and the names inside the viewBox', () => {
    for (const hour of [0, 3, 6, 9, 12, 15, 18, 21]) {
      const view = buildDay({ ...night, hour }, 'es')
      for (const marker of view.markers) {
        expect(marker.labelX).toBeGreaterThan(0)
        expect(marker.labelX).toBeLessThan(360)
        expect(marker.y).toBeGreaterThan(0)
        expect(marker.y).toBeLessThan(224)
      }
      expect(view.earth.x + view.earth.radius).toBeLessThan(360)
      expect(view.turn.head).not.toContain('NaN')
      expect(view.night).not.toContain('NaN')
    }
  })

  it('stops the rays before the Earth', () => {
    for (const ray of buildDay(night, 'fr').rays)
      expect(ray.x2).toBeLessThan(
        DAY_EARTH.x -
          Math.sqrt(DAY_EARTH.radius ** 2 - (ray.y - DAY_EARTH.y) ** 2),
      )
  })
})

describe('the year', () => {
  it('has the Sun above the Tropic of Cancer in June and of Capricorn in December', () => {
    expect(declination(dayAt(5))).toBeGreaterThan(22)
    expect(declination(dayAt(11))).toBeLessThan(-22)
    expect(Math.abs(declination(dayAt(2)))).toBeLessThan(5)
    expect(Math.abs(declination(dayAt(8)))).toBeLessThan(5)
  })

  it('places the Earth left of the Sun in June, right in December, top in March', () => {
    expect(orbitAngle(172)).toBeCloseTo(180, 0)
    expect(orbitAngle(355)).toBeCloseTo(0, 0)
    expect(Math.abs(orbitAngle(79) - 90)).toBeLessThan(3)
    const june = buildSeasons(setMonth(seasons, 5), 'fr', noop).earth
    const december = buildSeasons(setMonth(seasons, 11), 'fr', noop).earth
    const march = buildSeasons(setMonth(seasons, 2), 'fr', noop).earth
    expect(june.x).toBeLessThan(ORBIT.x)
    expect(december.x).toBeGreaterThan(ORBIT.x)
    expect(march.y).toBeLessThan(ORBIT.y)
  })

  it('leans the north pole towards the Sun in June only', () => {
    const june = buildSeasons(setMonth(seasons, 5), 'fr', noop)
    const december = buildSeasons(setMonth(seasons, 11), 'fr', noop)
    // The axis leans right; the Sun is to the right of the Earth in June.
    expect(june.earth.axis.north.x).toBeGreaterThan(june.earth.x)
    expect(june.earth.x).toBeLessThan(june.sun.x)
    expect(december.earth.x).toBeGreaterThan(december.sun.x)
    // In the side view the pole leans left, towards the rays, in June.
    expect(june.inset.axis.north.x).toBeLessThan(INSET.x)
    expect(december.inset.axis.north.x).toBeGreaterThan(INSET.x)
  })

  it('gives opposite seasons in the two hemispheres', () => {
    for (let month = 0; month < 12; month += 1)
      expect(seasonOf(month, 'nord')).not.toBe(seasonOf(month, 'sud'))
    expect(seasonOf(0, 'nord')).toBe('hiver')
    expect(seasonOf(0, 'sud')).toBe('ete')
    expect(seasonOf(7, 'nord')).toBe('ete')
    expect(seasonOf(7, 'sud')).toBe('hiver')
  })

  it('keeps the day of the Costa Rica almost the same all year, but not Paris', () => {
    const june = declination(dayAt(5))
    const december = declination(dayAt(11))
    const costaRica = dayLength(10, june) - dayLength(10, december)
    const paris = dayLength(49, june) - dayLength(49, december)
    expect(costaRica).toBeGreaterThan(0.5)
    expect(costaRica).toBeLessThan(2)
    expect(paris).toBeGreaterThan(7)
    expect(dayLength(0, june)).toBeCloseTo(12, 5)
    expect(dayLength(49, 0)).toBeCloseTo(12, 5)
  })

  it('hits the ground more directly where the Sun is overhead', () => {
    expect(noonHeight(10, 10)).toBe(90)
    expect(noonHeight(49, 23)).toBeGreaterThan(noonHeight(49, -23))
  })

  it('keeps every month label, dot and place inside the viewBox', () => {
    for (let month = 0; month < 12; month += 1) {
      const view = buildSeasons(setMonth(seasons, month), 'es', noop)
      for (const point of view.months) {
        expect(point.labelX).toBeGreaterThan(8)
        expect(point.labelX).toBeLessThan(352)
        expect(point.labelY).toBeGreaterThan(0)
      }
      for (const place of view.inset.places) {
        expect(place.x).toBeGreaterThan(INSET.x - INSET.radius - 1)
        expect(place.x).toBeLessThanOrEqual(INSET.x)
        expect(place.y).toBeGreaterThan(INSET.y - INSET.radius - 1)
        expect(place.y).toBeLessThan(INSET.y + INSET.radius + 1)
      }
      expect(view.earth.night).not.toContain('NaN')
    }
    expect(MONTH_DAYS).toHaveLength(12)
    expect(monthIndex(11.6)).toBe(0)
  })
})

describe('time and speed', () => {
  it('stops at pause and keeps still under reduced motion until the pupil chooses', () => {
    expect(effectiveRate('jour-nuit', 'pause', true, false)).toBe(0)
    expect(effectiveRate('saisons', 'normal', false, true)).toBe(0)
    expect(effectiveRate('saisons', 'normal', true, true)).toBeGreaterThan(0)
    expect(effectiveRate('jour-nuit', 'rapide', false, false)).toBeGreaterThan(
      effectiveRate('jour-nuit', 'lent', false, false),
    )
  })

  it('turns the Earth by hours and wraps after 24', () => {
    const next = advanceEarthSun({ ...night, hour: 23.95 }, 0.1, 3)
    expect(next.hour).toBeCloseTo(0.25, 5)
    expect(next.turned).toBeCloseTo(0.3, 5)
  })

  it('moves along the year and wraps after December', () => {
    const next = advanceEarthSun({ ...seasons, month: 11.9 }, 0.1, 2)
    expect(next.month).toBeCloseTo(0.1, 5)
  })
})

describe('challenges', () => {
  it('has several challenges for each view, none done at the start', () => {
    for (const mode of ['jour-nuit', 'saisons'] as const) {
      const list = missionsOf(mode)
      expect(list.length).toBeGreaterThanOrEqual(5)
      list.forEach((_, index) => {
        const state = earthSunAt(
          initialEarthSun({ id: 'earth-sun', view: mode }),
          index,
        )
        expect(state.isSolved).toBe(false)
      })
    }
    expect(EARTH_SUN_MISSIONS.every((m) => m.text.fr && m.text.es)).toBe(true)
  })

  it('solves the noon, night and opposite challenges', () => {
    const noon = withMission(night, 'noon')
    expect(setHour(noon, 12).isSolved).toBe(true)
    expect(setHour(noon, 9).isSolved).toBe(false)
    expect(setHour(withMission(night, 'night'), 22).isSolved).toBe(true)
    expect(setHour(withMission(night, 'opposite'), 0).isSolved).toBe(true)
    expect(setHour(withMission(night, 'sunrise'), 6).isSolved).toBe(true)
  })

  it('keeps a solved challenge solved while time runs on', () => {
    const solved = setHour(withMission(night, 'noon'), 12)
    expect(advanceEarthSun(solved, 0.1, 8).isSolved).toBe(true)
  })

  it('counts a full turn at the speed of the clock', () => {
    let state = withMission(night, 'turn')
    for (let step = 0; step < 240; step += 1)
      state = advanceEarthSun(state, 0.1, 4)
    expect(state.turned).toBeCloseTo(96, 3)
    expect(state.isSolved).toBe(true)
    expect(setHour(withMission(night, 'turn'), 6).isSolved).toBe(false)
  })

  it('solves the season challenges with the right months', () => {
    expect(setMonth(withMission(seasons, 'north-summer'), 6).isSolved).toBe(
      true,
    )
    expect(setMonth(withMission(seasons, 'north-winter'), 0).isSolved).toBe(
      true,
    )
    expect(setMonth(withMission(seasons, 'south-summer'), 11).isSolved).toBe(
      true,
    )
    expect(setMonth(withMission(seasons, 'south-summer'), 5).isSolved).toBe(
      false,
    )
    expect(setMonth(withMission(seasons, 'equinox'), 8).isSolved).toBe(true)
    expect(setMonth(withMission(seasons, 'north-autumn'), 9).isSolved).toBe(
      true,
    )
  })

  it('asks for both June and December in the day-length challenge', () => {
    const start = withMission(seasons, 'equator')
    const june = setMonth(start, 5)
    expect(june.isSolved).toBe(false)
    expect(setMonth(june, 11).isSolved).toBe(true)
  })

  it('shows the hint only after the pupil moved and missed', () => {
    const spec = { id: 'earth-sun', view: 'jour-nuit' } as const
    const start = withMission(night, 'noon')
    const quiet = buildEarthSun(spec, start, 'fr', noop)
    const missed = buildEarthSun(spec, setHour(start, 9), 'fr', noop)
    expect(missed.mission.text.length).toBeGreaterThan(
      quiet.mission.text.length,
    )
    expect(missed.mission.isDone).toBe(false)
    expect(
      buildEarthSun(spec, setHour(start, 12), 'fr', noop).mission.isDone,
    ).toBe(true)
  })
})

describe('view-model', () => {
  it('shows the day length of three places, in both languages', () => {
    const spec = { id: 'earth-sun', view: 'saisons' } as const
    for (const locale of ['fr', 'es'] as const) {
      const stats = buildEarthSun(
        spec,
        setMonth(seasons, 5),
        locale,
        noop,
      ).stats
      expect(stats.map((stat) => stat.id)).toEqual([
        'month',
        'north',
        'south',
        'costa-rica',
        'paris',
        'buenos-aires',
      ])
    }
    const fr = buildEarthSun(spec, setMonth(seasons, 5), 'fr', noop).stats
    expect(fr[1].value).toBe('été')
    expect(fr[2].value).toBe('hiver')
  })
})
