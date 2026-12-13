import { describe, expect, it } from 'vitest'

import {
  COUNTRIES,
  EUROPE_MISSIONS,
  MAX_YEAR,
  MIN_YEAR,
  TILE_PITCH,
  TILE_SIZE,
} from '@/lib/labs/europe-union/constants'
import type { EuropeState } from '@/lib/labs/europe-union/types'
import {
  buildEurope,
  clampYear,
  euroCount,
  initialEurope,
  isFormer,
  isMember,
  latestEvent,
  namesIn,
  memberCount,
  tilePosition,
  tileStatus,
} from '@/lib/labs/europe-union/utils'

const find = (id: string) => {
  const country = COUNTRIES.find((item) => item.id === id)
  if (!country) throw new Error(`no country ${id}`)
  return country
}

const build = (state: EuropeState, locale: 'fr' | 'es' = 'fr') => {
  let latest = state
  const model = buildEurope({ id: 'europe-union' }, state, locale, (change) => {
    latest = change(latest)
  })
  return { model, get: () => latest }
}

describe('Europe data', () => {
  it('lists 27 members and the United Kingdom', () => {
    expect(COUNTRIES).toHaveLength(28)
    expect(
      COUNTRIES.filter((country) => isMember(country, MAX_YEAR)),
    ).toHaveLength(27)
    expect(isFormer(find('gb'), MAX_YEAR)).toBe(true)
  })

  it('counts the members the way the history goes', () => {
    const counts: Record<number, number> = {
      1957: 0,
      1958: 6,
      1973: 9,
      1981: 10,
      1986: 12,
      1995: 15,
      2004: 25,
      2007: 27,
      2013: 28,
      2019: 28,
      2020: 27,
      2026: 27,
    }
    for (const [year, count] of Object.entries(counts)) {
      expect(memberCount(Number(year))).toBe(count)
    }
  })

  it('knows the euro years, with Croatia in 2023 and Bulgaria in 2026', () => {
    expect(find('hr').euro).toBe(2023)
    expect(find('bg').euro).toBe(2026)
    expect(euroCount(1998)).toBe(0)
    expect(euroCount(1999)).toBe(11)
    expect(euroCount(2025)).toBe(20)
    expect(euroCount(2026)).toBe(21)
    expect(COUNTRIES.filter((country) => country.euro === null)).toHaveLength(7)
  })

  it('puts every country on its own tile inside the viewBox', () => {
    const cells = new Set(
      COUNTRIES.map((country) => `${country.col},${country.row}`),
    )
    expect(cells.size).toBe(COUNTRIES.length)
    for (const country of COUNTRIES) {
      const { x, y } = tilePosition(country)
      expect(x).toBeGreaterThanOrEqual(0)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(x + TILE_SIZE).toBeLessThanOrEqual(360)
      expect(y + TILE_SIZE).toBeLessThanOrEqual(360)
    }
    expect(TILE_PITCH).toBeGreaterThan(TILE_SIZE)
  })

  it('keeps every mission valid', () => {
    for (const mission of EUROPE_MISSIONS) {
      if (mission.kind === 'find') {
        expect(COUNTRIES.some((country) => country.id === mission.id)).toBe(
          true,
        )
      } else {
        const years = Array.from(
          { length: MAX_YEAR - MIN_YEAR + 1 },
          (_unused, index) => MIN_YEAR + index,
        )
        expect(years.some((year) => memberCount(year) === mission.target)).toBe(
          true,
        )
      }
    }
  })
})

describe('Europe lab rules', () => {
  it('colours a tile by its status', () => {
    expect(tileStatus(find('fr'), 1950, 'membres')).toBe('future')
    expect(tileStatus(find('fr'), 1957, 'membres')).toBe('future')
    expect(tileStatus(find('fr'), 1958, 'membres')).toBe('member')
    expect(tileStatus(find('fr'), 2000, 'euro')).toBe('euro')
    expect(tileStatus(find('pl'), 2010, 'euro')).toBe('other')
    expect(tileStatus(find('gb'), 2019, 'membres')).toBe('member')
    expect(tileStatus(find('gb'), 2020, 'membres')).toBe('former')
  })

  it('clamps the year', () => {
    expect(clampYear(1900)).toBe(MIN_YEAR)
    expect(clampYear(3000)).toBe(MAX_YEAR)
  })

  it('finds the latest event not after the year', () => {
    const events = [{ year: 1 }, { year: 5 }, { year: 9 }]
    expect(latestEvent(events, 6)?.year).toBe(5)
    expect(latestEvent(events, 0)).toBeUndefined()
  })

  it('shows the country sheet with capital, entry and euro', () => {
    const { model } = build({ ...initialEurope(), selected: 'hr', year: 2026 })
    expect(model.panel?.facts.map((fact) => fact.value)).toEqual([
      'Zagreb',
      '2013',
      'depuis 2023',
      'membre',
    ])
    const uk = build({ ...initialEurope(), selected: 'gb', year: 2026 }).model
    expect(uk.panel?.facts[3].value).toContain('1973–2020')
  })

  it('names West Germany and Bonn before 1990, Germany and Berlin after', () => {
    const before = build({ ...initialEurope(), selected: 'de', year: 1975 })
    expect(before.model.panel?.title).toContain('Allemagne de l’Ouest')
    expect(before.model.panel?.facts[0].value).toBe('Bonn')
    expect(before.model.mission.doneText).toContain('Bonn')
    const after = build({ ...initialEurope(), selected: 'de', year: 1990 })
    expect(after.model.panel?.title).toBe('Allemagne (DE)')
    expect(after.model.panel?.facts[0].value).toBe('Berlin')
    expect(namesIn(find('fr'), 1960).capital).toEqual(find('fr').capital)
  })

  it('completes a find challenge only on the right tile and says what is touched otherwise', () => {
    const wrong = build({ ...initialEurope(), selected: 'fr' }).model
    expect(wrong.mission.isDone).toBe(false)
    expect(wrong.mission.text).toContain('France')
    const right = build({ ...initialEurope(), selected: 'de' }).model
    expect(right.mission.isDone).toBe(true)
  })

  it('completes a counting challenge only after the slider moved', () => {
    const state = { ...initialEurope(), mission: 1, year: 1973 }
    expect(build(state).model.mission.isDone).toBe(false)
    expect(build({ ...state, moved: true }).model.mission.isDone).toBe(true)
    expect(
      build({ ...state, year: 1957, moved: true }).model.mission.text,
    ).toContain('Avance')
  })

  it('moves the year from the buttons and the slider', () => {
    const lab = build(initialEurope())
    lab.model.jumps[2].onPick()
    expect(lab.get().year).toBe(1981)
    lab.model.slider.onChange([1995])
    expect(lab.get()).toMatchObject({ year: 1995, moved: true })
  })

  it('switches layer and language', () => {
    const lab = build(initialEurope(), 'es')
    lab.model.layer.onChange(['euro'])
    expect(lab.get().layer).toBe('euro')
    expect(lab.model.mission.text).toContain('Alemania')
  })
})
