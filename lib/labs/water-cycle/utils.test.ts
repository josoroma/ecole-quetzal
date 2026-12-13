import { describe, expect, it } from 'vitest'

import {
  WATER_CYCLE_LABEL_HEIGHT,
  WATER_CYCLE_MISSIONS,
  WATER_CYCLE_PLACES,
  WATER_CYCLE_RAIN,
  WATER_CYCLE_RISING,
  WATER_CYCLE_SEEPS,
  WATER_CYCLE_SPOT_RADIUS,
  WATER_CYCLE_STAGE_IDS,
  WATER_CYCLE_STAGES,
  WATER_CYCLE_VAPOUR,
  WATER_CYCLE_VIEW_HEIGHT,
  WATER_CYCLE_VIEW_WIDTH,
} from '@/lib/labs/water-cycle/constants'
import type {
  CyclePlace,
  CycleStage,
  WaterCycleState,
} from '@/lib/labs/water-cycle/types'
import {
  buildWaterCycle,
  canPlace,
  expectedRank,
  initialWaterCycle,
  orderChoices,
  placeStage,
  stageLabel,
  tapStage,
} from '@/lib/labs/water-cycle/utils'

const PLACE_IDS: CyclePlace[] = ['sea', 'sky', 'cloud', 'ground', 'aquifer']

const at = (mission: number): WaterCycleState => ({
  ...initialWaterCycle(),
  mission,
})

const view = (state: WaterCycleState, locale: 'fr' | 'es' = 'fr') =>
  buildWaterCycle({ id: 'water-cycle' }, state, locale, () => {})

const tapAll = (state: WaterCycleState, stages: CycleStage[]) =>
  stages.reduce(tapStage, state)

const ORDER = WATER_CYCLE_MISSIONS.findIndex(({ kind }) => kind === 'order')
const FOLLOW = WATER_CYCLE_MISSIONS.findIndex(
  (mission) => mission.kind === 'follow' && mission.through === null,
)
const FOLLOW_GROUND = WATER_CYCLE_MISSIONS.findIndex(
  (mission) => mission.kind === 'follow' && mission.through === 'aquifer',
)

describe('landscape', () => {
  it('keeps every button inside the drawing, a finger apart from the others', () => {
    for (const stage of WATER_CYCLE_STAGE_IDS) {
      const { spot } = WATER_CYCLE_STAGES[stage]
      expect(spot.x - WATER_CYCLE_SPOT_RADIUS).toBeGreaterThanOrEqual(0)
      expect(spot.x + WATER_CYCLE_SPOT_RADIUS).toBeLessThanOrEqual(
        WATER_CYCLE_VIEW_WIDTH,
      )
      expect(spot.y - WATER_CYCLE_SPOT_RADIUS).toBeGreaterThanOrEqual(0)
      expect(spot.y + WATER_CYCLE_SPOT_RADIUS).toBeLessThanOrEqual(
        WATER_CYCLE_VIEW_HEIGHT,
      )
      for (const other of WATER_CYCLE_STAGE_IDS) {
        if (other === stage) continue
        const { spot: far } = WATER_CYCLE_STAGES[other]
        expect(Math.hypot(spot.x - far.x, spot.y - far.y)).toBeGreaterThan(
          WATER_CYCLE_SPOT_RADIUS * 2,
        )
      }
    }
  })

  it('keeps every stage name inside the drawing, clear of its own button, in both languages', () => {
    for (const locale of ['fr', 'es'] as const)
      for (const stage of WATER_CYCLE_STAGE_IDS) {
        const label = stageLabel(stage, locale)
        const { spot } = WATER_CYCLE_STAGES[stage]
        expect(label.left).toBeGreaterThanOrEqual(0)
        expect(label.left + label.width).toBeLessThanOrEqual(
          WATER_CYCLE_VIEW_WIDTH,
        )
        expect(label.top).toBeGreaterThanOrEqual(0)
        expect(label.top + label.height).toBeLessThanOrEqual(
          WATER_CYCLE_VIEW_HEIGHT,
        )
        expect(Math.abs(label.y - spot.y)).toBeGreaterThanOrEqual(
          WATER_CYCLE_SPOT_RADIUS + WATER_CYCLE_LABEL_HEIGHT / 2,
        )
      }
  })

  it('keeps the drop inside the drawing and off the buttons at every place', () => {
    for (const id of PLACE_IDS) {
      const place = WATER_CYCLE_PLACES[id]
      expect(place.x).toBeGreaterThan(16)
      expect(place.x).toBeLessThan(WATER_CYCLE_VIEW_WIDTH - 16)
      expect(place.y).toBeGreaterThan(16)
      expect(place.y).toBeLessThan(WATER_CYCLE_VIEW_HEIGHT - 16)
      for (const stage of WATER_CYCLE_STAGE_IDS) {
        const { spot } = WATER_CYCLE_STAGES[stage]
        expect(Math.hypot(place.x - spot.x, place.y - spot.y)).toBeGreaterThan(
          WATER_CYCLE_SPOT_RADIUS + 8,
        )
      }
    }
  })

  it('keeps the moving water inside the drawing', () => {
    for (const puff of [...WATER_CYCLE_VAPOUR, ...WATER_CYCLE_RISING]) {
      expect(puff.x).toBeGreaterThan(4)
      expect(puff.x).toBeLessThan(WATER_CYCLE_VIEW_WIDTH - 4)
      // The rise loop lifts a puff by 46 units.
      expect(puff.y - 46).toBeGreaterThan(4)
    }
    for (const drop of WATER_CYCLE_RAIN)
      // The fall loop drops a line by 40 units.
      expect(drop.y2 + 40).toBeLessThan(WATER_CYCLE_VIEW_HEIGHT)
    for (const seep of WATER_CYCLE_SEEPS) {
      expect(seep.y1).toBeLessThan(seep.y2)
      expect(seep.y2).toBeLessThan(WATER_CYCLE_VIEW_HEIGHT)
    }
  })
})

describe('find a stage', () => {
  it('plays the tapped stage and accepts only the one asked for', () => {
    const wrong = tapStage(at(0), 'condensation')
    expect(wrong.active).toBe('condensation')
    expect(wrong.isSolved).toBe(false)
    expect(view(wrong).plays.condensation).toBe(true)
    expect(view(wrong).mission.text).toContain('Condensation')
    expect(view(wrong).mission.text).toContain('Soleil')

    const right = tapStage(wrong, 'evaporation')
    expect(right.isSolved).toBe(true)
    expect(view(right).mission.isDone).toBe(true)
    expect(view(right).spots[0].state).toBe('right')
  })

  it('names the stage in the drawing and explains it below', () => {
    const played = view(tapStage(at(0), 'runoff'), 'es')
    expect(played.label?.text).toBe('Escorrentía')
    expect(played.reading).toContain('escorrentía')
    expect(view(at(0)).label).toBeNull()
  })

  it('does not give the stage away in the names of the buttons', () => {
    for (const locale of ['fr', 'es'] as const)
      for (const spot of view(at(0), locale).spots) {
        expect(spot.ariaLabel.length).toBeGreaterThan(0)
        expect(spot.ariaLabel.toLowerCase()).not.toContain(
          stageLabel(spot.id, locale).text.toLowerCase(),
        )
      }
  })
})

describe('put the stages in order', () => {
  it('starts with evaporation and lets runoff and infiltration come in either order', () => {
    expect(canPlace([], 'evaporation')).toBe(true)
    expect(canPlace([], 'condensation')).toBe(false)
    const three: CycleStage[] = ['evaporation', 'condensation', 'precipitation']
    expect(canPlace(three, 'runoff')).toBe(true)
    expect(canPlace(three, 'infiltration')).toBe(true)
    expect(canPlace([...three, 'infiltration'], 'runoff')).toBe(true)
    expect(canPlace(three, 'evaporation')).toBe(false)
  })

  it('knows which rank comes next', () => {
    expect(expectedRank([])).toBe(1)
    expect(expectedRank(['evaporation', 'condensation'])).toBe(3)
    expect(expectedRank(WATER_CYCLE_STAGE_IDS)).toBe(0)
  })

  it('refuses a stage that comes too early and says what to think about', () => {
    const early = placeStage(at(ORDER), 'precipitation')
    expect(early.placed).toEqual([])
    expect(early.miss).toBe('precipitation')
    expect(view(early).mission.text).toContain('mer')
    expect(
      view(early).chips.find(({ id }) => id === 'precipitation')?.state,
    ).toBe('wrong')
  })

  it('is solved once the five stages are placed', () => {
    const done = [
      'evaporation',
      'condensation',
      'precipitation',
      'infiltration',
      'runoff',
    ].reduce(
      (state, stage) => placeStage(state, stage as CycleStage),
      at(ORDER),
    )
    expect(done.isSolved).toBe(true)
    expect(view(done).spots.map(({ badge }) => badge)).toEqual([
      '1',
      '2',
      '3',
      '5',
      '4',
    ])
  })

  it('never shows the names already in order', () => {
    expect(orderChoices(ORDER)).not.toEqual(WATER_CYCLE_STAGE_IDS)
    expect([...orderChoices(ORDER)].sort()).toEqual(
      [...WATER_CYCLE_STAGE_IDS].sort(),
    )
    expect(view(at(ORDER)).chips).toHaveLength(5)
    expect(view(at(0)).chips).toHaveLength(0)
  })
})

describe('follow a drop', () => {
  it('moves the drop only through a stage that starts where it is', () => {
    const stuck = tapStage(at(FOLLOW), 'precipitation')
    expect(stuck.place).toBe('sea')
    expect(stuck.miss).toBe('precipitation')
    expect(view(stuck).mission.text).toContain('Précipitations')

    const risen = tapStage(stuck, 'evaporation')
    expect(risen.place).toBe('sky')
    expect(risen.miss).toBeNull()
    expect(view(risen).drop?.isVapour).toBe(true)
  })

  it('brings the drop back to the sea along the river', () => {
    const lap = tapAll(at(FOLLOW), [
      'evaporation',
      'condensation',
      'precipitation',
      'runoff',
    ])
    expect(lap.place).toBe('sea')
    expect(lap.isSolved).toBe(true)
    expect(lap.trail).toEqual(['sky', 'cloud', 'ground', 'sea'])
  })

  it('asks for another lap when the drop skipped the ground', () => {
    const surface = tapAll(at(FOLLOW_GROUND), [
      'evaporation',
      'condensation',
      'precipitation',
      'runoff',
    ])
    expect(surface.isSolved).toBe(false)
    expect(surface.isRetry).toBe(true)
    expect(surface.trail).toEqual([])
    expect(view(surface).mission.text).toContain('sol')

    const under = tapAll(surface, [
      'evaporation',
      'condensation',
      'precipitation',
      'infiltration',
      'runoff',
    ])
    expect(under.isSolved).toBe(true)
    expect(under.trail).toContain('aquifer')
  })

  it('leaves the drop where it is once the challenge is met', () => {
    const lap = tapAll(at(FOLLOW), [
      'evaporation',
      'condensation',
      'precipitation',
      'runoff',
    ])
    const after = tapStage(lap, 'evaporation')
    expect(after.place).toBe('sea')
    expect(after.active).toBe('evaporation')
    expect(after.isSolved).toBe(true)
  })
})

describe('challenges', () => {
  it('start clean and come back to the first after the last', () => {
    let state = tapStage(at(WATER_CYCLE_MISSIONS.length - 1), 'evaporation')
    buildWaterCycle({ id: 'water-cycle' }, state, 'fr', (change) => {
      state = change(state)
    }).mission.onNext()
    expect(state).toEqual(at(WATER_CYCLE_MISSIONS.length))
    expect(view(state).stats.at(-1)?.value).toBe(
      `1/${WATER_CYCLE_MISSIONS.length}`,
    )
  })

  it('binds the buttons of the landscape and of the list', () => {
    let state = at(ORDER)
    const bound = () =>
      buildWaterCycle({ id: 'water-cycle' }, state, 'es', (change) => {
        state = change(state)
      })
    bound().spots[2].onPick()
    expect(state.active).toBe('precipitation')
    expect(state.placed).toEqual([])
    bound()
      .chips.find(({ id }) => id === 'evaporation')
      ?.onPick()
    expect(state.placed).toEqual(['evaporation'])
    expect(bound().chips.find(({ id }) => id === 'evaporation')?.label).toBe(
      '1. Evaporación',
    )
  })
})
