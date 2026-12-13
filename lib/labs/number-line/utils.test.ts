import { describe, expect, it } from 'vitest'

import { LINE_X0, LINE_X1, VIEW_WIDTH } from '@/lib/labs/number-line/constants'
import {
  buildNumberLine,
  buildTicks,
  decimalsOf,
  formatUnits,
  initialNumberLine,
  isCloseEnough,
  placeMarker,
  tickSize,
  toUnits,
  unitsFor,
  windowLength,
  zoomIn,
  zoomOut,
} from '@/lib/labs/number-line/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const tenths: LabSpecOf<'number-line'> = {
  id: 'number-line',
  min: 0,
  max: 2,
  step: 0.1,
  labelEvery: 10,
  targets: [0.5, 1.3],
}

describe('units', () => {
  it('counts decimals and keeps whole numbers', () => {
    expect(decimalsOf(0.25)).toBe(2)
    expect(decimalsOf(5000000)).toBe(0)
    const units = unitsFor(tenths)
    expect(Number.isInteger(units.step)).toBe(true)
    expect(units.count).toBe(20)
    // 0,1 + 0,2 is exactly 0,3 in units
    expect(toUnits(units, 0.1) + toUnits(units, 0.2)).toBe(toUnits(units, 0.3))
  })

  it('handles big numbers and quarters', () => {
    const big = unitsFor({
      id: 'number-line',
      min: 0,
      max: 10000000,
      step: 500000,
    })
    expect(big.count).toBe(20)
    expect(Number.isSafeInteger(big.max)).toBe(true)
    const quarters = unitsFor({
      id: 'number-line',
      min: 0,
      max: 3,
      step: 0.25,
    })
    expect(quarters.count).toBe(12)
    expect(formatUnits(quarters, toUnits(quarters, 2.25), 'fr')).toBe('2,25')
  })
})

describe('placing and zooming', () => {
  const units = unitsFor(tenths)

  it('snaps the marker to a graduation', () => {
    const state = placeMarker(units, initialNumberLine(tenths), 0.5)
    expect(state.marker).toBe(toUnits(units, 1))
    expect(state.placed).toBe(true)
    expect(placeMarker(units, state, 5).marker).toBe(toUnits(units, 2))
    expect(placeMarker(units, state, -1).marker).toBe(0)
  })

  it('zooms into the tenth under the marker and back', () => {
    const placed = placeMarker(units, initialNumberLine(tenths), 0.65)
    expect(placed.marker).toBe(toUnits(units, 1.3))
    const zoomed = zoomIn(units, placed)
    expect(zoomed.zoom).toBe(1)
    expect(zoomed.lo).toBe(toUnits(units, 1.3))
    expect(windowLength(units, 1)).toBe(toUnits(units, 0.1))
    expect(tickSize(units, 1)).toBe(toUnits(units, 0.01))
    const finer = placeMarker(units, zoomed, 0.5)
    expect(finer.marker).toBe(toUnits(units, 1.35))
    expect(formatUnits(units, finer.marker, 'fr')).toBe('1,35')
    const back = zoomOut(units, finer)
    expect(back.zoom).toBe(0)
    expect(back.lo).toBe(0)
    expect(back.marker).toBe(toUnits(units, 1.4))
  })

  it('stops zooming at three levels', () => {
    let state = placeMarker(units, initialNumberLine(tenths), 0.5)
    for (let index = 0; index < 6; index += 1) state = zoomIn(units, state)
    expect(state.zoom).toBe(3)
    expect(Number.isInteger(state.marker)).toBe(true)
  })

  it('accepts a target within half a graduation', () => {
    expect(isCloseEnough(units, toUnits(units, 0.5), toUnits(units, 0.5))).toBe(
      true,
    )
    expect(isCloseEnough(units, toUnits(units, 0.6), toUnits(units, 0.5))).toBe(
      false,
    )
  })
})

describe('drawing', () => {
  it('keeps ticks inside the line and labels the majors', () => {
    const units = unitsFor(tenths)
    const ticks = buildTicks(tenths, units, initialNumberLine(tenths), 'fr')
    expect(ticks).toHaveLength(21)
    expect(ticks[0].x).toBe(LINE_X0)
    expect(ticks[20].x).toBe(LINE_X1)
    expect(LINE_X1).toBeLessThan(VIEW_WIDTH)
    expect(
      ticks.filter((tick) => tick.label).map((tick) => tick.label),
    ).toEqual(['0', '1', '2'])
  })

  it('writes decimal commas on a fine line', () => {
    const spec: LabSpecOf<'number-line'> = {
      id: 'number-line',
      min: 3,
      max: 3.2,
      step: 0.01,
      labelEvery: 10,
      targets: [3.05],
    }
    const units = unitsFor(spec)
    const labels = buildTicks(spec, units, initialNumberLine(spec), 'es')
      .map((tick) => tick.label)
      .filter(Boolean)
    expect(labels).toEqual(['3', '3,1', '3,2'])
  })

  it('runs a challenge to its end', () => {
    let state = initialNumberLine(tenths)
    const update = (change: (current: typeof state) => typeof state) => {
      state = change(state)
    }
    let view = buildNumberLine(tenths, state, 'fr', update)
    expect(view.mission.text).toContain('0,5')
    expect(view.mission.isDone).toBe(false)
    update((current) => placeMarker(unitsFor(tenths), current, 0.2))
    view = buildNumberLine(tenths, state, 'fr', update)
    expect(view.mission.isDone).toBe(false)
    expect(view.reading).toContain('droite')
    update((current) => placeMarker(unitsFor(tenths), current, 0.25))
    view = buildNumberLine(tenths, state, 'fr', update)
    expect(view.mission.isDone).toBe(true)
    view.mission.onNext()
    view = buildNumberLine(tenths, state, 'fr', update)
    expect(view.mission.text).toContain('1,3')
    expect(view.mission.isDone).toBe(false)
  })

  it('is done in free mode after a zoom', () => {
    const free: LabSpecOf<'number-line'> = {
      id: 'number-line',
      min: 0,
      max: 1,
      step: 0.1,
    }
    const units = unitsFor(free)
    let state = placeMarker(units, initialNumberLine(free), 0.5)
    const update = (change: (current: typeof state) => typeof state) => {
      state = change(state)
    }
    expect(buildNumberLine(free, state, 'es', update).mission.isDone).toBe(
      false,
    )
    state = zoomIn(units, state)
    expect(buildNumberLine(free, state, 'es', update).mission.isDone).toBe(true)
  })
})
