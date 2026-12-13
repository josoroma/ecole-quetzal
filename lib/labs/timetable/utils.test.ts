import { describe, expect, it } from 'vitest'

import {
  BALANCE_LEFT,
  BALANCE_TRACK,
  BALANCE_WIDTH,
  DAY_COUNT,
  SLOTS_PER_DAY,
  TIMETABLE_LAYOUTS,
  TIMETABLE_MISSIONS,
} from '@/lib/labs/timetable/constants'
import type {
  TimetableBlockId,
  TimetableSlot,
  TimetableState,
} from '@/lib/labs/timetable/types'
import {
  buildTimetable,
  checkMission,
  clockText,
  coreShare,
  emptyWeek,
  gridHeight,
  initialTimetable,
  issueText,
  longestRun,
  placeBlock,
  schoolMinutes,
  shareSegments,
  slotIndex,
  slotRect,
  slotStart,
  totalMinutes,
  workRuns,
} from '@/lib/labs/timetable/utils'

/** A week with the given blocks: `[day, slot, block]`. */
const week = (...blocks: [number, number, TimetableBlockId][]) =>
  blocks.reduce<TimetableSlot[]>(
    (slots, [day, slot, block]) =>
      placeBlock(slots, slotIndex(day, slot), block),
    emptyWeek(),
  )

/** French then maths at the start of every day. */
const coreEveryDay = () =>
  week(
    ...[0, 1, 2, 3, 4].flatMap((day): [number, number, TimetableBlockId][] => [
      [day, 0, 'francais'],
      [day, 1, 'maths'],
    ]),
  )

describe('placing blocks', () => {
  it('places the block in hand, empties on a second tap and with the rubber', () => {
    const once = placeBlock(emptyWeek(), 3, 'maths')
    expect(once[3]).toBe('maths')
    expect(placeBlock(once, 3, 'maths')[3]).toBeNull()
    expect(placeBlock(once, 3, 'francais')[3]).toBe('francais')
    expect(placeBlock(once, 3, 'gomme')[3]).toBeNull()
    expect(once.filter((slot) => slot !== null)).toHaveLength(1)
  })

  it('ends a run at a pause, a free slot, the midday meal and the night', () => {
    const slots = week(
      [0, 0, 'francais'],
      [0, 1, 'maths'],
      [0, 2, 'pause'],
      [0, 3, 'sciences'],
      [0, 4, 'langue'],
      [0, 6, 'histoire'],
      [1, 0, 'maths'],
    )
    expect(workRuns(slots).map((run) => run.length)).toEqual([2, 1, 1, 1, 1])
    expect(longestRun(slots)).toBe(2)
    expect(longestRun(emptyWeek())).toBe(0)
  })
})

describe('challenges', () => {
  it('accepts a Monday morning of three work blocks cut by a pause', () => {
    const good = week(
      [0, 0, 'francais'],
      [0, 1, 'maths'],
      [0, 2, 'pause'],
      [0, 3, 'sciences'],
    )
    expect(checkMission('matin', good).isDone).toBe(true)

    const packed = week(
      [0, 0, 'francais'],
      [0, 1, 'maths'],
      [0, 2, 'sciences'],
      [0, 3, 'pause'],
    )
    const check = checkMission('matin', packed)
    expect(check.isDone).toBe(false)
    expect(check.issue).toMatchObject({ kind: 'run', day: 0, length: 3 })
    expect(check.flagged).toEqual([0, 1, 2])
  })

  it('gives no hint while the week is empty', () => {
    for (const mission of TIMETABLE_MISSIONS) {
      const check = checkMission(mission.id, emptyWeek())
      expect(check.isDone).toBe(false)
      expect(check.issue).toBeNull()
      expect(check.flaggedDays).toEqual([])
    }
  })

  it('names the first day without French or maths', () => {
    const slots = week([0, 0, 'francais'], [0, 1, 'maths'], [1, 0, 'francais'])
    const check = checkMission('chaque-jour', slots)
    expect(check.issue).toEqual({
      kind: 'missing-core',
      day: 1,
      blocks: ['maths'],
    })
    expect(check.flaggedDays).toEqual([1, 2, 3, 4])
    expect(issueText(check.issue ?? { kind: 'no-pause' }, 'fr')).toContain(
      'mardi',
    )
    expect(checkMission('chaque-jour', coreEveryDay()).isDone).toBe(true)
  })

  it('asks for French and maths between half and two thirds of the week', () => {
    const onlyCore = placeBlock(
      placeBlock(coreEveryDay(), slotIndex(0, 3), 'francais'),
      slotIndex(1, 3),
      'maths',
    )
    expect(checkMission('moitie', onlyCore).issue?.kind).toBe('share-high')

    const mixed = [0, 1, 2, 3, 4].reduce(
      (slots, day) => placeBlock(slots, slotIndex(day, 3), 'sciences'),
      coreEveryDay(),
    )
    expect(checkMission('moitie', coreEveryDay()).issue?.kind).toBe('count')
    expect(checkMission('moitie', mixed).isDone).toBe(true)

    const thin = [0, 1, 2, 3, 4].reduce(
      (slots, day) =>
        placeBlock(
          placeBlock(
            placeBlock(slots, slotIndex(day, 4), 'histoire'),
            slotIndex(day, 5),
            'langue',
          ),
          slotIndex(day, 6),
          'sport-arts',
        ),
      mixed,
    )
    expect(checkMission('moitie', thin).issue?.kind).toBe('share-low')
  })

  it('needs enough work without three blocks in a row', () => {
    expect(checkMission('pauses', coreEveryDay()).issue).toEqual({
      kind: 'count',
      count: 10,
      needed: 15,
    })

    const rhythm = [0, 1, 2, 3, 4].reduce(
      (slots, day) => placeBlock(slots, slotIndex(day, 3), 'sciences'),
      coreEveryDay(),
    )
    expect(checkMission('pauses', rhythm).isDone).toBe(true)

    const packed = placeBlock(rhythm, slotIndex(2, 2), 'sport-arts')
    const check = checkMission('pauses', packed)
    expect(check.isDone).toBe(false)
    expect(check.issue).toMatchObject({ kind: 'run', day: 2, half: 'matin' })
    expect(check.flagged).toEqual([14, 15, 16, 17])
    expect(check.flaggedDays).toEqual([2])
    expect(issueText(check.issue ?? { kind: 'no-pause' }, 'es')).toContain(
      'miércoles por la mañana',
    )
  })

  it('wants every subject in a complete week', () => {
    const almost = week(
      ...[0, 1, 2, 3, 4].flatMap(
        (day): [number, number, TimetableBlockId][] => [
          [day, 0, 'francais'],
          [day, 1, 'maths'],
        ],
      ),
      [0, 3, 'histoire'],
      [1, 3, 'sciences'],
      [2, 3, 'langue'],
    )
    expect(checkMission('complete', almost).issue).toEqual({
      kind: 'missing-subject',
      block: 'sport-arts',
    })
    expect(
      checkMission(
        'complete',
        placeBlock(almost, slotIndex(3, 3), 'sport-arts'),
      ).isDone,
    ).toBe(true)
  })
})

describe('drawing', () => {
  it('keeps every slot inside its drawing, without overlap', () => {
    for (const layout of Object.values(TIMETABLE_LAYOUTS)) {
      const height = gridHeight(layout)
      for (let column = 0; column < layout.columns; column += 1) {
        for (let slot = 0; slot < SLOTS_PER_DAY; slot += 1) {
          const rect = slotRect(layout, column, slot)
          expect(rect.x).toBeGreaterThanOrEqual(layout.gutter)
          expect(rect.x + rect.width).toBeLessThanOrEqual(layout.width)
          expect(rect.y).toBeGreaterThanOrEqual(layout.header)
          expect(rect.y + rect.height).toBeLessThanOrEqual(height)
          expect(rect.width).toBeGreaterThan(90)
          if (slot > 0) {
            const above = slotRect(layout, column, slot - 1)
            expect(rect.y).toBeGreaterThanOrEqual(above.y + above.height)
          }
          if (column > 0) {
            const left = slotRect(layout, column - 1, slot)
            expect(rect.x).toBeGreaterThanOrEqual(left.x + left.width)
          }
        }
      }
    }
  })

  it('writes the start of each block as a clock time', () => {
    expect(clockText(slotStart(0), 'es')).toBe('8:30')
    expect(clockText(slotStart(2), 'es')).toBe('10:00')
    expect(clockText(slotStart(4), 'es')).toBe('13:30')
    expect(clockText(slotStart(6), 'fr').replace(/\u00a0/g, ' ')).toBe('15 h')
    expect(clockText(slotStart(1), 'fr').replace(/\u00a0/g, ' ')).toBe('9 h 15')
  })

  it('cuts the school week of 24 hours into its official parts', () => {
    const school = schoolMinutes()
    expect(totalMinutes(school)).toBe(24 * 60)
    expect(school.francais).toBe(8 * 60)
    expect(school.maths).toBe(5 * 60)
    expect(coreShare(school)).toBeCloseTo(13 / 24)

    const segments = shareSegments(school)
    expect(segments[0].share).toBeCloseTo(1 / 3)
    expect(segments[0].x).toBe(BALANCE_LEFT)
    const end = segments[segments.length - 1]
    expect(end.x + end.width).toBeCloseTo(BALANCE_LEFT + BALANCE_TRACK)
    expect(end.x + end.width).toBeLessThanOrEqual(BALANCE_WIDTH)
    segments.slice(1).forEach((segment, index) => {
      expect(segment.x).toBeCloseTo(segments[index].x + segments[index].width)
    })
  })

  it('draws an empty bar for an empty week', () => {
    const segments = shareSegments({
      francais: 0,
      maths: 0,
      histoire: 0,
      sciences: 0,
      langue: 0,
      'sport-arts': 0,
    })
    expect(segments.every((segment) => segment.width === 0)).toBe(true)
  })
})

describe('the lab', () => {
  /** Runs handlers against a state held by the test, as the hook does with React. */
  const play = (locale: 'fr' | 'es' = 'fr') => {
    const held = { state: initialTimetable() }
    const update = (change: (current: TimetableState) => TimetableState) => {
      held.state = change(held.state)
    }
    const view = () =>
      buildTimetable({ id: 'timetable' }, held.state, locale, update)
    return { held, view }
  }

  it('places the chosen block where the pupil taps, in both drawings', () => {
    const { held, view } = play()
    expect(view().weekGrid.slots).toHaveLength(DAY_COUNT * SLOTS_PER_DAY)
    expect(view().dayGrid.slots).toHaveLength(SLOTS_PER_DAY)

    view().weekGrid.slots[slotIndex(2, 1)].onPlace()
    expect(held.state.slots[slotIndex(2, 1)]).toBe('francais')

    view().tools[1].onPick()
    view().days[2].onPick()
    view().dayGrid.slots[0].onPlace()
    expect(held.state.slots[slotIndex(2, 0)]).toBe('maths')
    expect(view().dayGrid.slots[0].label).toBe('Maths')
    expect(view().dayGrid.slots[0].ariaLabel).toContain('Mercredi')
  })

  it('goes through the challenges and wipes the week when the list restarts', () => {
    const { held, view } = play('es')
    const steps = [0, 1, 3].map((slot) => view().weekGrid.slots[slot])
    steps.forEach((slot) => slot.onPlace())
    view().tools[6].onPick()
    view().weekGrid.slots[2].onPlace()
    expect(view().mission.isDone).toBe(true)
    expect(view().mission.nextLabel).toBe('Siguiente reto')
    expect(view().stats[0].value.replace(/\u00a0/g, ' ')).toBe('2 h 15')

    TIMETABLE_MISSIONS.slice(1).forEach(() => view().mission.onNext())
    expect(held.state.slots[0]).toBe('francais')
    view().mission.onNext()
    expect(held.state.slots.every((slot) => slot === null)).toBe(true)
    expect(view().mission.text).toContain('Lunes')
  })

  it('says what to look at once the pupil has started', () => {
    const { view } = play()
    expect(view().hint).toBeNull()
    view().weekGrid.slots[0].onPlace()
    expect(view().hint).toContain('trois blocs de travail')
    expect(view().days[0].isFlagged).toBe(true)
    view().clear.onClear()
    expect(view().hint).toBeNull()
    expect(view().clear.isDisabled).toBe(true)
  })
})
