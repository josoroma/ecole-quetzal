import { describe, expect, it } from 'vitest'

import {
  MATTER_COUNT,
  MATTER_JAR,
  MATTER_MAX,
  MATTER_MIN,
  MATTER_MISSIONS,
  MATTER_RADIUS,
  MATTER_VIEW_HEIGHT,
} from '@/lib/labs/states-of-matter/constants'
import type { StatesOfMatterState } from '@/lib/labs/states-of-matter/types'
import {
  agitationOf,
  buildStatesOfMatter,
  crossings,
  escapedCount,
  initialStatesOfMatter,
  isMissionDone,
  isOffTrack,
  particles,
  particleSpot,
  phaseOf,
  temperatureText,
  thermometerY,
  warm,
  zoneOf,
} from '@/lib/labs/states-of-matter/utils'

const TEMPERATURES = Array.from(
  { length: MATTER_MAX - MATTER_MIN + 1 },
  (_unused, index) => MATTER_MIN + index,
)

const INDEXES = Array.from({ length: MATTER_COUNT }, (_unused, index) => index)

const view = (state: StatesOfMatterState, locale: 'fr' | 'es' = 'fr') =>
  buildStatesOfMatter({ id: 'states-of-matter' }, state, locale, () => {})

describe('states of water', () => {
  it('is ice below 0 °C, liquid up to 100 °C and a gas above', () => {
    expect(zoneOf(-1)).toBe('solid')
    expect(zoneOf(0)).toBe('melting')
    expect(zoneOf(1)).toBe('liquid')
    expect(zoneOf(99)).toBe('liquid')
    expect(zoneOf(100)).toBe('boiling')
    expect(zoneOf(101)).toBe('gas')
  })

  it('names the change of state crossed in each direction', () => {
    expect(crossings(-5, 5)).toEqual(['fusion'])
    expect(crossings(5, -5)).toEqual(['solidification'])
    expect(crossings(95, 105)).toEqual(['vaporisation'])
    expect(crossings(105, 95)).toEqual(['liquefaction'])
    expect(crossings(20, 80)).toEqual([])
    expect(crossings(40, 40)).toEqual([])
  })

  it('names both changes, in order, on a long jump', () => {
    expect(crossings(-20, 120)).toEqual(['fusion', 'vaporisation'])
    expect(crossings(120, -20)).toEqual(['liquefaction', 'solidification'])
  })

  it('starts a change when the limit itself is reached', () => {
    expect(crossings(-1, 0)).toEqual(['fusion'])
    expect(crossings(0, 1)).toEqual(['fusion'])
    expect(crossings(101, 100)).toEqual(['liquefaction'])
  })

  it('keeps the last change while the temperature moves inside a state', () => {
    const melted = warm({ mission: 0, temperature: -10, changes: [] }, 10)
    expect(melted.changes).toEqual(['fusion'])
    expect(warm(melted, 30).changes).toEqual(['fusion'])
    expect(warm(melted, 400).temperature).toBe(MATTER_MAX)
  })
})

describe('particles', () => {
  it('never change in number', () => {
    for (const temperature of [-20, 0, 37, 100, 120])
      expect(particles(temperature)).toHaveLength(MATTER_COUNT)
  })

  it('stay inside the closed jar at every temperature, agitation included', () => {
    for (const temperature of TEMPERATURES)
      for (const index of INDEXES) {
        const spot = particleSpot(index, temperature)
        const { reach } = agitationOf(phaseOf(index, temperature), temperature)
        const margin = MATTER_RADIUS + reach
        expect(spot.x - margin).toBeGreaterThanOrEqual(MATTER_JAR.x)
        expect(spot.x + margin).toBeLessThanOrEqual(
          MATTER_JAR.x + MATTER_JAR.width,
        )
        expect(spot.y - margin).toBeGreaterThanOrEqual(MATTER_JAR.y)
        expect(spot.y + margin).toBeLessThanOrEqual(
          MATTER_JAR.y + MATTER_JAR.height,
        )
      }
  })

  it('are placed the same way on every call', () => {
    expect(particleSpot(7, 42)).toEqual(particleSpot(7, 42))
    expect(particles(110)).toEqual(particles(110))
  })

  it('are ordered in ice and spread through the jar as a gas', () => {
    const rows = (temperature: number) =>
      new Set(INDEXES.map((index) => particleSpot(index, temperature).y)).size
    expect(rows(-10)).toBe(5)
    expect(rows(110)).toBeGreaterThan(20)
    const top = Math.min(...INDEXES.map((index) => particleSpot(index, 110).y))
    expect(top).toBeLessThan(MATTER_JAR.y + MATTER_JAR.height / 4)
  })

  it('move more when the water is hotter', () => {
    expect(agitationOf('solid', -1).reach).toBeGreaterThan(
      agitationOf('solid', -20).reach,
    )
    expect(agitationOf('liquid', 90).reach).toBeGreaterThan(
      agitationOf('liquid', 10).reach,
    )
    expect(agitationOf('gas', 120).reach).toBeGreaterThan(
      agitationOf('liquid', 99).reach,
    )
  })

  it('mix two phases at exactly 0 °C and 100 °C', () => {
    const phases = (temperature: number) =>
      new Set(INDEXES.map((index) => phaseOf(index, temperature)))
    expect(phases(0)).toEqual(new Set(['solid', 'liquid']))
    expect(phases(100)).toEqual(new Set(['liquid', 'gas']))
    expect(phases(-5)).toEqual(new Set(['solid']))
    expect(phases(115)).toEqual(new Set(['gas']))
  })

  it('evaporate a little at any temperature of the liquid, never from ice', () => {
    expect(escapedCount(-5)).toBe(0)
    expect(escapedCount(1)).toBe(1)
    expect(escapedCount(50)).toBe(2)
    expect(escapedCount(99)).toBe(3)
    expect(escapedCount(110)).toBe(0)
  })
})

describe('thermometer', () => {
  it('rises with the temperature and stays inside the drawing', () => {
    expect(thermometerY(MATTER_MAX)).toBeLessThan(thermometerY(MATTER_MIN))
    expect(thermometerY(MATTER_MAX)).toBeGreaterThan(0)
    expect(thermometerY(MATTER_MIN)).toBeLessThan(MATTER_VIEW_HEIGHT)
    expect(view(initialStatesOfMatter()).thermometer.fill).toBeGreaterThan(0)
    expect(
      view({ mission: 0, temperature: MATTER_MAX, changes: [] }).thermometer
        .fill,
    ).toBeLessThanOrEqual(1)
  })

  it('writes negative temperatures with a minus sign', () => {
    const gap = String.fromCharCode(160)
    expect(temperatureText(-10)).toBe(`−10${gap}°C`)
    expect(temperatureText(100)).toBe(`100${gap}°C`)
  })
})

describe('challenges', () => {
  it('all start away from their goal', () => {
    for (const [mission] of MATTER_MISSIONS.entries())
      expect(
        isMissionDone({
          mission,
          temperature: MATTER_MISSIONS[mission].start,
          changes: [],
        }),
      ).toBe(false)
  })

  it('melts the ice of the first challenge', () => {
    const start = initialStatesOfMatter()
    expect(view(start).mission.isDone).toBe(false)
    const melted = view(warm(start, 15))
    expect(melted.mission.isDone).toBe(true)
    expect(melted.change?.label).toContain('fusion')
    expect(melted.stats[1].value).toBe('liquide')
  })

  it('says what to look at when the pupil overshoots or sets off the wrong way', () => {
    const start = initialStatesOfMatter()
    expect(isOffTrack(start)).toBe(false)
    expect(isOffTrack(warm(start, -4))).toBe(false)
    expect(isOffTrack(warm(start, -15))).toBe(true)
    const overshoot = view(warm(start, 110))
    expect(overshoot.mission.isDone).toBe(false)
    expect(overshoot.mission.text).toContain('trop chaud')
    expect(overshoot.mission.text).toContain('thermomètre')
  })

  it('asks for the exact boiling and melting temperatures', () => {
    expect(isMissionDone({ mission: 4, temperature: 100, changes: [] })).toBe(
      true,
    )
    expect(isMissionDone({ mission: 4, temperature: 99, changes: [] })).toBe(
      false,
    )
    expect(isMissionDone({ mission: 5, temperature: 0, changes: [] })).toBe(
      true,
    )
  })

  it('moves to the next challenge at its own starting temperature', () => {
    let state = initialStatesOfMatter()
    buildStatesOfMatter({ id: 'states-of-matter' }, state, 'fr', (change) => {
      state = change(state)
    }).mission.onNext()
    expect(state.mission).toBe(1)
    expect(state.temperature).toBe(MATTER_MISSIONS[1].start)
    expect(state.changes).toEqual([])
  })

  it('binds the thermometer marks and the stepper', () => {
    let state = initialStatesOfMatter()
    const bound = () =>
      buildStatesOfMatter({ id: 'states-of-matter' }, state, 'es', (change) => {
        state = change(state)
      })
    bound().thermometer.presets[1].onPick()
    expect(state.temperature).toBe(100)
    expect(state.changes).toEqual(['fusion', 'vaporisation'])
    bound().stepper.onIncrease()
    expect(state.temperature).toBe(101)
    expect(bound().stateLabel).toBe('gas')
    expect(bound().reading).toContain('30')
  })
})
