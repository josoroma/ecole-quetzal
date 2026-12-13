import { describe, expect, it } from 'vitest'

import {
  GOOD_CONDITIONS,
  PLANT_MISSIONS,
} from '@/lib/labs/plant-growth/constants'
import type { Conditions } from '@/lib/labs/plant-growth/types'
import {
  buildPlantGrowth,
  differences,
  isMissionDone,
  plantShapes,
  setupProblem,
  simulatePlant,
  startMission,
} from '@/lib/labs/plant-growth/utils'

const SPEC = { id: 'plant-growth' } as const
const change = (patch: Partial<Conditions>): Conditions => ({
  ...GOOD_CONDITIONS,
  ...patch,
})

describe('simulatePlant', () => {
  it('grows a bean with water, light and a mild temperature', () => {
    expect(simulatePlant(GOOD_CONDITIONS, 0).fate).toBe('seed')
    expect(simulatePlant(GOOD_CONDITIONS, 2).fate).toBe('seed')
    const young = simulatePlant(GOOD_CONDITIONS, 6)
    const older = simulatePlant(GOOD_CONDITIONS, 12)
    expect(young.fate).toBe('green')
    expect(older.height).toBeGreaterThan(young.height)
    expect(older.pairs).toBeGreaterThan(young.pairs)
  })

  it('rots the seed in drowned soil and keeps a dry or cold seed asleep', () => {
    expect(simulatePlant(change({ water: 'flood' }), 6).fate).toBe('rotten')
    expect(simulatePlant(change({ water: 'dry' }), 8).fate).toBe('dry')
    expect(simulatePlant(change({ temp: 'cold' }), 10).fate).toBe('cold')
    expect(simulatePlant(change({ temp: 'hot' }), 6).fate).toBe('burnt')
    expect(simulatePlant(change({ water: 'dry' }), 14).height).toBe(0)
  })

  it('lets a seed in the dark germinate, grow pale and thin, then die', () => {
    const dark = change({ light: 'dark' })
    const alive = simulatePlant(dark, 8)
    const dead = simulatePlant(dark, 12)
    expect(alive.fate).toBe('pale')
    expect(alive.pairs).toBe(0)
    expect(alive.height).toBeGreaterThan(
      simulatePlant(GOOD_CONDITIONS, 8).height,
    )
    expect(dead.fate).toBe('dead')
    expect(simulatePlant(dark, 14).height).toBe(dead.height)
  })

  it('slows the plant with a little water, a little light or a cool room', () => {
    const good = simulatePlant(GOOD_CONDITIONS, 12)
    for (const patch of [
      { water: 'little' },
      { light: 'dim' },
      { temp: 'cool' },
    ] as const) {
      const slow = simulatePlant(change(patch), 12)
      expect(slow.fate).toBe('slow')
      expect(slow.height).toBeLessThan(good.height)
    }
  })
})

describe('fair tests', () => {
  it('counts the differences between the pots', () => {
    expect(differences(GOOD_CONDITIONS, change({ light: 'dark' }))).toEqual([
      'light',
    ])
    expect(
      differences(change({ light: 'dark', temp: 'cold' }), GOOD_CONDITIONS),
    ).toEqual(['light', 'temp'])
  })

  it('asks the pupil to change one thing, and to change the right one', () => {
    const start = { ...startMission(1), days: 10 }
    expect(setupProblem(start).kind).toBe('same')
    const two = {
      ...start,
      pots: { ...start.pots, a: change({ light: 'dark', temp: 'cold' }) },
    }
    expect(setupProblem(two).kind).toBe('many')
    const wrong = {
      ...start,
      pots: { ...start.pots, a: change({ water: 'flood' }) },
    }
    expect(setupProblem(wrong).kind).toBe('wrongFactor')
    expect(isMissionDone(wrong)).toBe(false)
    const right = {
      ...start,
      pots: { ...start.pots, a: change({ light: 'dark' }) },
    }
    expect(isMissionDone(right)).toBe(true)
    expect(isMissionDone({ ...right, days: 4 })).toBe(false)
  })

  it('starts the fair-test challenge with two unfair pots', () => {
    const index = PLANT_MISSIONS.findIndex((mission) => mission.kind === 'fair')
    const state = startMission(index)
    expect(differences(state.pots.a, state.pots.b)).toHaveLength(2)
    expect(isMissionDone({ ...state, days: 8 })).toBe(false)
    const fixed = {
      ...state,
      days: 8,
      pots: { ...state.pots, b: { ...state.pots.b, temp: 'mild' as const } },
    }
    expect(isMissionDone(fixed)).toBe(true)
  })
})

describe('drawing and view', () => {
  it('keeps the plant inside the pot cell', () => {
    for (const days of [0, 4, 8, 14]) {
      for (const light of ['dark', 'dim', 'bright'] as const) {
        const shapes = plantShapes(simulatePlant(change({ light }), days))
        expect(shapes.length).toBeGreaterThan(0)
        for (const shape of shapes) {
          if ('cy' in shape) {
            expect(shape.cy - shape.ry).toBeGreaterThan(50)
            expect(Math.abs(shape.cx) + shape.rx).toBeLessThan(80)
          }
        }
      }
    }
  })

  it('builds a view in both languages with handlers bound', () => {
    let next = startMission(0)
    const view = buildPlantGrowth(SPEC, startMission(0), 'es', (value) => {
      next = value
    })
    expect(view.pots).toHaveLength(2)
    expect(view.mission.text).toContain('tiestos')
    view.days.onChange(5)
    expect(next.days).toBe(5)
    view.controls[1].onChange(['dark'])
    expect(next.pots.a.light).toBe('dark')
    view.pots[1].onSelect()
    expect(next.selected).toBe('b')
  })
})
