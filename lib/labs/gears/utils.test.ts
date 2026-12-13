import { describe, expect, it } from 'vitest'

import {
  GEARS_HEIGHT,
  GEARS_MISSIONS,
  GEARS_WIDTH,
  MAX_TEETH,
  MIN_TEETH,
  TEETH_STEP,
} from '@/lib/labs/gears/constants'
import type { GearCount, GearPoint } from '@/lib/labs/gears/types'
import {
  buildGears,
  changeTeeth,
  factorText,
  gearOutline,
  gearPolygon,
  gearRadii,
  initialGears,
  layoutGears,
  missionHint,
  missionMet,
  turnArrow,
} from '@/lib/labs/gears/utils'

const SIZES = Array.from(
  { length: (MAX_TEETH - MIN_TEETH) / TEETH_STEP + 1 },
  (_unused, index) => MIN_TEETH + index * TEETH_STEP,
)

const side = (from: GearPoint, to: GearPoint, point: GearPoint) =>
  (to.x - from.x) * (point.y - from.y) - (to.y - from.y) * (point.x - from.x)

const edgesCross = (
  first: GearPoint,
  second: GearPoint,
  third: GearPoint,
  fourth: GearPoint,
) =>
  side(first, second, third) * side(first, second, fourth) < 0 &&
  side(third, fourth, first) * side(third, fourth, second) < 0

/** Whether the outlines of two wheels cut each other anywhere. */
const outlinesCross = (left: GearPoint[], right: GearPoint[]) =>
  left.some((point, index) =>
    right.some((other, position) =>
      edgesCross(
        point,
        left[(index + 1) % left.length],
        other,
        right[(position + 1) % right.length],
      ),
    ),
  )

/** Trains to try: every pair of sizes, and some threes. */
const TRAINS: { count: GearCount; teeth: number[] }[] = [
  ...SIZES.flatMap((first) =>
    SIZES.map((second) => ({
      count: 2 as const,
      teeth: [first, second, MIN_TEETH],
    })),
  ),
  { count: 3, teeth: [8, 8, 8] },
  { count: 3, teeth: [24, 24, 24] },
  { count: 3, teeth: [16, 10, 8] },
  { count: 3, teeth: [8, 14, 24] },
  { count: 3, teeth: [12, 22, 18] },
]

describe('gears', () => {
  it('draws four corners per tooth between the root and the tip circles', () => {
    const points = gearOutline(12, 5, 0)
    const { outer, root } = gearRadii(12, 5)
    expect(points).toHaveLength(48)
    points.forEach((point) => {
      const distance = Math.hypot(point.x, point.y)
      expect(distance).toBeGreaterThan(root - 0.001)
      expect(distance).toBeLessThan(outer + 0.001)
    })
    expect(Math.hypot(points[1].x, points[1].y)).toBeCloseTo(outer)
    expect(Math.hypot(points[0].x, points[0].y)).toBeCloseTo(root)
  })

  it('places neighbours so that their rolling circles touch', () => {
    const layout = layoutGears([16, 10, 22], 3)
    expect(layout[1].cx - layout[0].cx).toBeCloseTo(
      layout[0].pitch + layout[1].pitch,
    )
    expect(layout[2].cx - layout[1].cx).toBeCloseTo(
      layout[1].pitch + layout[2].pitch,
    )
    expect(layout.map((gear) => gear.role)).toEqual([
      'driver',
      'idler',
      'output',
    ])
  })

  it('turns neighbours in opposite directions, at speeds in inverse ratio of the teeth', () => {
    const layout = layoutGears([16, 8, 24], 3)
    expect(layout.map((gear) => gear.isClockwise)).toEqual([true, false, true])
    expect(layout[1].period).toBeCloseTo(layout[0].period / 2)
    expect(layout[2].period).toBeCloseTo(layout[0].period * 1.5)
    layout.slice(1).forEach((gear, index) => {
      const before = layout[index]
      expect(gear.period * before.teeth).toBeCloseTo(before.period * gear.teeth)
    })
  })

  it('keeps every train inside the drawing, arrows and letters included', () => {
    TRAINS.forEach(({ count, teeth }) => {
      const view = buildGears(
        { id: 'gears' },
        { ...initialGears(), count, teeth },
        'fr',
        () => {},
      )
      view.gears.forEach((gear) => {
        expect(gear.cx - gear.outer).toBeGreaterThan(4)
        expect(gear.cx + gear.outer).toBeLessThan(GEARS_WIDTH - 4)
        expect(gear.cy - gear.outer - 20).toBeGreaterThan(0)
        expect(gear.cy + gear.letterY).toBeLessThan(GEARS_HEIGHT - 4)
        expect(gear.hub).toBeLessThan(gear.root)
      })
    })
  })

  it('meshes without overlap all along the turn', () => {
    TRAINS.forEach(({ count, teeth }) => {
      const layout = layoutGears(teeth, count)
      const toothTime = layout[0].period / layout[0].teeth
      layout.slice(1).forEach((gear, index) => {
        Array.from({ length: 12 }, (_unused, step) => step).forEach((step) => {
          const seconds = 1.7 + (step / 12) * toothTime
          expect(
            outlinesCross(
              gearPolygon(layout[index], count, seconds),
              gearPolygon(gear, count, seconds),
            ),
          ).toBe(false)
        })
      })
    })
  })

  it('puts a tooth of one wheel in a gap of the next where they touch', () => {
    const layout = layoutGears([16, 12, 8], 3)
    const [first, second] = layout
    const contact = { x: first.cx + first.pitch, y: first.cy }
    const nearest = (points: GearPoint[]) =>
      Math.min(
        ...points.map((point) =>
          Math.hypot(point.x - contact.x, point.y - contact.y),
        ),
      )
    // At the start a tooth of A points at B: its tip is past the contact
    // point, and the corners of B stay a gap away from it.
    expect(nearest(gearPolygon(first, 3, 0))).toBeLessThan(
      nearest(gearPolygon(second, 3, 0)),
    )
  })

  it('draws the head of the arrow on the side the wheel turns to', () => {
    const clockwise = turnArrow(-40, true).head.split(' ').map(Number)
    const counter = turnArrow(-40, false).head.split(' ').map(Number)
    expect(clockwise[0]).toBeGreaterThan(0)
    expect(counter[0]).toBeLessThan(0)
    expect(clockwise[1]).toBeCloseTo(counter[1])
  })

  it('writes the speed of the output next to the driving wheel', () => {
    expect(factorText(16, 8, 'fr')).toBe('× 2')
    expect(factorText(8, 24, 'fr')).toBe('÷ 3')
    expect(factorText(12, 8, 'fr')).toBe('× 1,5')
    expect(factorText(16, 16, 'es')).toBe('× 1')
  })

  it('checks the speed and the direction of a challenge', () => {
    const [faster, , sameWay, both] = GEARS_MISSIONS
    expect(missionMet(faster, [16, 8, 16], 2)).toBe(true)
    expect(missionMet(faster, [16, 16, 16], 2)).toBe(false)
    expect(missionMet(sameWay, [16, 16, 16], 3)).toBe(true)
    expect(missionMet(both, [16, 20, 8], 3)).toBe(true)
    expect(missionMet(both, [16, 8, 8], 2)).toBe(false)
    expect(missionHint(faster, [16, 20, 16], 2)).toBe('hintFaster')
    expect(missionHint(faster, [16, 8, 4], 3)).toBe('hintSlower')
    expect(missionHint(both, [16, 8, 16], 2)).toBe('hintSame')
  })

  it('has a solution for every challenge, and none met at the start', () => {
    GEARS_MISSIONS.forEach((mission) => {
      const start = initialGears()
      expect(missionMet(mission, start.teeth, start.count)).toBe(false)
      const solutions = ([2, 3] as const).flatMap((count) =>
        SIZES.flatMap((first) =>
          SIZES.filter((last) =>
            missionMet(mission, [first, last, last], count),
          ),
        ),
      )
      expect(solutions.length).toBeGreaterThan(0)
    })
  })

  it('keeps the teeth between the limits and marks the lab as touched', () => {
    const state = changeTeeth(initialGears(), 1, -100)
    expect(state.teeth[1]).toBe(MIN_TEETH)
    expect(state.isTouched).toBe(true)
    expect(changeTeeth(state, 0, 100).teeth[0]).toBe(MAX_TEETH)
  })

  it('says what to look at once the pupil has tried, and when it is done', () => {
    const tried = buildGears(
      { id: 'gears' },
      { ...initialGears(), teeth: [16, 20, 16], isTouched: true },
      'fr',
      () => {},
    )
    expect(tried.mission.isDone).toBe(false)
    expect(tried.mission.text).toContain('Compare les dents')
    const done = buildGears(
      { id: 'gears' },
      { ...initialGears(), teeth: [16, 8, 16], isTouched: true },
      'fr',
      () => {},
    )
    expect(done.mission.isDone).toBe(true)
    expect(done.mission.doneText).toContain('2 fois plus vite')
    expect(done.stats.map((stat) => stat.value)).toEqual([
      '10',
      '20',
      '× 2',
      'contraire',
    ])
  })
})
