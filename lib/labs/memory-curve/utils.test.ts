import { describe, expect, it } from 'vitest'

import {
  BASE_STABILITY,
  CHART_HEIGHT,
  CHART_WIDTH,
  HORIZON,
  MARKER_RADIUS,
  MEMORY_MISSIONS,
  PLOT_BOTTOM,
  PLOT_LEFT,
  PLOT_RIGHT,
  PLOT_TOP,
  SAMPLES_PER_DAY,
} from '@/lib/labs/memory-curve/constants'
import type { MemoryCurveState } from '@/lib/labs/memory-curve/types'
import {
  buildMemoryCurve,
  checkMission,
  curvePath,
  curvePoints,
  dayList,
  daysAbove,
  dipSpans,
  firstDip,
  freeDay,
  gapsOf,
  initialMemoryCurve,
  keptAt,
  moveSelected,
  removeSelected,
  retention,
  sessionsOf,
  strengthen,
  tapDay,
  xOfDay,
  yOfKept,
} from '@/lib/labs/memory-curve/utils'

/** Each review on the last day the curve is still above the line: what a careful pupil ends up doing. */
const latestPlan = (
  line: number,
  until: number,
  max: number,
  reviews: number[] = [],
): number[] => {
  const dip = firstDip(reviews, line, until)
  if (dip === null || reviews.length >= max) return reviews
  return latestPlan(line, until, max, [...reviews, dip - 1])
}

const at = (mission: number, reviews: number[] = []): MemoryCurveState => ({
  mission,
  reviews,
  selected: null,
})

describe('the model', () => {
  it('forgets from 100 % down, more slowly when the memory is more stable', () => {
    expect(retention(0, BASE_STABILITY)).toBe(1)
    expect(retention(2, BASE_STABILITY)).toBeGreaterThan(
      retention(3, BASE_STABILITY),
    )
    expect(retention(5, 10)).toBeGreaterThan(retention(5, 3))
  })

  it('strengthens most when about half is left', () => {
    expect(strengthen(3, 0.5)).toBeCloseTo(9)
    expect(strengthen(3, 0.5)).toBeGreaterThan(strengthen(3, 0.9))
    expect(strengthen(3, 0.5)).toBeGreaterThan(strengthen(3, 0.1))
    expect(strengthen(3, 0.98)).toBeGreaterThan(3)
    expect(strengthen(3, 0.98)).toBeLessThan(3.1)
  })

  it('jumps back to 100 % at a review and falls more slowly after it', () => {
    const sessions = sessionsOf([2, 8])
    expect(sessions.map((session) => session.day)).toEqual([0, 2, 8])
    expect(sessions[1].stability).toBeGreaterThan(sessions[0].stability)
    expect(sessions[2].stability).toBeGreaterThan(sessions[1].stability)
    expect(keptAt(sessions, 2)).toBeCloseTo(Math.exp(-2 / 3))
    expect(keptAt(sessions, 2, true)).toBe(1)
    expect(keptAt(sessions, 0)).toBe(1)
    const dropBefore = 1 - keptAt(sessions, 1)
    const dropAfter = 1 - keptAt(sessions, 3)
    expect(dropAfter).toBeLessThan(dropBefore)
  })

  it('loses a lesson learned once, and keeps one reviewed at growing gaps', () => {
    expect(firstDip([], 0.5, HORIZON)).toBe(3)
    expect(retention(HORIZON, BASE_STABILITY)).toBeLessThan(0.01)
    expect(firstDip([2, 8, 26], 0.5, HORIZON)).toBeNull()
    expect(daysAbove([2, 8, 26], 0.5, HORIZON)).toBe(HORIZON)
    expect(gapsOf([2, 8, 26])).toEqual([2, 6, 18])
  })

  it('rewards spacing: four reviews packed on days 1 to 4 do not hold the month', () => {
    const packed = firstDip([1, 2, 3, 4], 0.5, HORIZON)
    expect(packed).not.toBeNull()
    expect(packed).toBeGreaterThan(8)
    expect(packed).toBeLessThan(25)
    expect(firstDip([1, 4, 10, 20], 0.5, HORIZON)).toBeNull()
    const end = (reviews: number[]) => keptAt(sessionsOf(reviews), HORIZON)
    expect(end([1, 4, 10, 20])).toBeGreaterThan(end([1, 2, 3, 4]) + 0.3)
  })
})

describe('challenges', () => {
  it('opens every challenge unsolved and leaves it solvable', () => {
    for (const mission of MEMORY_MISSIONS) {
      expect(checkMission(mission, mission.preset).isDone).toBe(false)
      const plan = latestPlan(mission.line, mission.until, mission.reviews)
      expect(plan.length).toBeLessThanOrEqual(mission.reviews)
      expect(checkMission(mission, plan).isDone).toBe(true)
    }
  })

  it('needs every review it allows, except where the reviews start packed', () => {
    for (const mission of MEMORY_MISSIONS) {
      if (mission.preset.length > 0) continue
      const short = latestPlan(mission.line, mission.until, mission.reviews - 1)
      expect(checkMission(mission, short).isDone).toBe(false)
    }
  })

  it('says which reviews to look at', () => {
    const [first, twoWeeks, packed] = MEMORY_MISSIONS
    expect(checkMission(first, []).issue).toBeNull()
    expect(checkMission(first, [4]).issue).toEqual({ kind: 'early', day: 3 })
    expect(checkMission(twoWeeks, [2]).issue).toMatchObject({
      kind: 'tail-add',
    })
    expect(checkMission(twoWeeks, [2, 13]).issue).toMatchObject({
      kind: 'gap',
      from: 2,
      to: 13,
    })
    expect(checkMission(packed, [1, 2, 3, 4]).issue).toMatchObject({
      kind: 'tail-full',
    })
    expect(checkMission(twoWeeks, [2, 6]).isDone).toBe(true)
  })
})

describe('placing reviews', () => {
  it('adds a review, picks a neighbour, and moves the picked one when all are placed', () => {
    const one = tapDay(at(1), 6, 2)
    expect(one.reviews).toEqual([6])
    expect(one.selected).toBe(6)

    const near = tapDay({ ...one, selected: null }, 7, 2)
    expect(near.reviews).toEqual([6])
    expect(near.selected).toBe(6)

    const two = tapDay(one, 2, 2)
    expect(two.reviews).toEqual([2, 6])
    expect(two.selected).toBe(2)

    const moved = tapDay(two, 12, 2)
    expect(moved.reviews).toEqual([6, 12])
    expect(moved.selected).toBe(12)

    const nearest = tapDay({ ...two, selected: null }, 20, 2)
    expect(nearest.reviews).toEqual([2, 20])
  })

  it('steps a review day by day, over the days already taken, without leaving the axis', () => {
    const state = { mission: 2, reviews: [1, 2, 3, 4], selected: 2 }
    expect(moveSelected(state, 1).reviews).toEqual([1, 3, 4, 5])
    expect(moveSelected(state, 1).selected).toBe(5)
    expect(moveSelected(state, -1)).toEqual(state)
    expect(freeDay([1, 2], 1, -1)).toBeNull()
    expect(freeDay([HORIZON], HORIZON, 1)).toBeNull()
    expect(freeDay([5], 5, -1)).toBe(4)
    expect(removeSelected(state)).toEqual({
      mission: 2,
      reviews: [1, 3, 4],
      selected: null,
    })
  })
})

describe('drawing', () => {
  it('keeps the curve inside the plot, with the same number of points for any plan', () => {
    for (const reviews of [[], [1, 2, 3, 4], [2, 8, 26], [HORIZON]]) {
      const points = curvePoints(reviews)
      expect(points).toHaveLength(HORIZON * (SAMPLES_PER_DAY + 1))
      for (const point of points) {
        expect(point.x).toBeGreaterThanOrEqual(PLOT_LEFT)
        expect(point.x).toBeLessThanOrEqual(PLOT_RIGHT)
        expect(point.y).toBeGreaterThanOrEqual(PLOT_TOP)
        expect(point.y).toBeLessThanOrEqual(PLOT_BOTTOM)
      }
      expect(curvePath(reviews).split('L')).toHaveLength(points.length)
    }
    expect(xOfDay(0)).toBe(PLOT_LEFT)
    expect(xOfDay(HORIZON)).toBe(PLOT_RIGHT)
    expect(yOfKept(1)).toBe(PLOT_TOP)
    expect(yOfKept(0)).toBe(PLOT_BOTTOM)
  })

  it('shades the days under the line, up to the goal only', () => {
    const [span] = dipSpans([], 0.5, 5)
    expect(span.from).toBeCloseTo(3 * Math.log(2))
    expect(span.to).toBe(5)
    expect(dipSpans([2, 8, 26], 0.5, HORIZON)).toEqual([])
  })

  it('places markers, tap columns and the goal inside the drawing', () => {
    const view = buildMemoryCurve(
      { id: 'memory-curve' },
      at(2, [1, 2, 3, 4]),
      'fr',
      () => {},
    )
    const { markers, strips, goal, yTicks, alert } = view.chart
    expect(view.chart.viewBox).toBe(`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`)
    expect(strips).toHaveLength(HORIZON)
    expect(strips[0].x).toBeGreaterThan(PLOT_LEFT)
    const lastStrip = strips[strips.length - 1]
    expect(lastStrip.x + lastStrip.width).toBeLessThanOrEqual(CHART_WIDTH)
    for (const marker of markers) {
      expect(marker.cy - MARKER_RADIUS).toBeGreaterThanOrEqual(0)
      expect(marker.cy + MARKER_RADIUS).toBeLessThanOrEqual(PLOT_TOP)
    }
    markers.slice(1).forEach((marker, index) => {
      const distance = Math.hypot(
        marker.x - markers[index].x,
        marker.cy - markers[index].cy,
      )
      expect(distance).toBeGreaterThan(2 * MARKER_RADIUS)
    })
    expect(goal.x + 9).toBeLessThanOrEqual(CHART_WIDTH)
    expect(goal.shadeWidth).toBe(0)
    expect(yTicks.map((tick) => tick.isLine)).toEqual([false, true, false])
    expect(alert?.y).toBeGreaterThan(yOfKept(0.5))
  })
})

describe('the lab', () => {
  /** Runs handlers against a state held by the test, as the hook does with React. */
  const play = (locale: 'fr' | 'es' = 'fr') => {
    const held = { state: initialMemoryCurve() }
    const update = (
      change: (current: MemoryCurveState) => MemoryCurveState,
    ) => {
      held.state = change(held.state)
    }
    const view = () =>
      buildMemoryCurve({ id: 'memory-curve' }, held.state, locale, update)
    return { held, view }
  }

  it('solves the first challenge with a tap, then a step back', () => {
    const { held, view } = play()
    expect(view().mission.isDone).toBe(false)
    expect(view().hint).toBeNull()
    expect(view().stepper).toBeNull()
    expect(view().spares).toHaveLength(1)

    view().chart.strips[3].onTap()
    expect(held.state.reviews).toEqual([4])
    expect(view().hint).toContain('jour 3')
    expect(view().chart.alert).not.toBeNull()

    view().stepper?.onDecrease()
    view().stepper?.onDecrease()
    expect(held.state.reviews).toEqual([2])
    expect(view().mission.isDone).toBe(true)
    expect(view().mission.doneText).toContain('le jour 2')
    expect(view().chart.alert).toBeNull()
    expect(view().spares).toHaveLength(0)

    view().remove?.onRemove()
    expect(held.state.reviews).toEqual([])
  })

  it('opens the third challenge with its packed reviews, in Spanish too', () => {
    const { held, view } = play('es')
    view().mission.onNext()
    view().mission.onNext()
    expect(held.state.reviews).toEqual([1, 2, 3, 4])
    expect(view().chips.map((chip) => chip.label)).toEqual([
      'día 1',
      'día 2',
      'día 3',
      'día 4',
    ])
    expect(view().reading).toContain('Cepeda')
    expect(view().reading).toContain('no mide tu memoria')
    expect(view().caption).toContain('Modelo simplificado')

    view().chips[3].onSelect()
    view().chart.strips[19].onTap()
    view().chips[2].onSelect()
    view().chart.strips[9].onTap()
    view().chips[1].onSelect()
    view().chart.strips[4].onTap()
    expect(held.state.reviews).toEqual([1, 5, 10, 20])
    expect(view().mission.isDone).toBe(true)
    expect(view().mission.doneText).toContain('1, 5, 10 y 20')

    view().clear.onClear()
    expect(held.state.reviews).toEqual([])
    MEMORY_MISSIONS.slice(2).forEach(() => view().mission.onNext())
    expect(held.state.mission % MEMORY_MISSIONS.length).toBe(0)
  })

  it('lists days the way each language does', () => {
    expect(dayList([2], 'fr')).toBe('2')
    expect(dayList([2, 8], 'fr')).toBe('2 et 8')
    expect(dayList([2, 8, 26], 'es')).toBe('2, 8 y 26')
  })
})
