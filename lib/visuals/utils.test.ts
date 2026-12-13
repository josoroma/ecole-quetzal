import { describe, expect, it } from 'vitest'

import {
  angleKind,
  clockAngles,
  cubeFaces,
  fractionLayout,
  gridCells,
  lineTicks,
  lineValue,
  lineX,
  niceMax,
  polar,
  yearShare,
} from '@/lib/visuals/utils'

describe('fractionLayout', () => {
  it('fills the numerator and adds wholes past one', () => {
    const layout = fractionLayout(7, 4, 'disque')
    expect(layout.wholes).toHaveLength(2)
    const filled = layout.wholes.flatMap((whole) =>
      whole.parts.filter((part) => part.isFilled),
    )
    expect(filled).toHaveLength(7)
  })

  it('draws one empty whole for zero', () => {
    const layout = fractionLayout(0, 3, 'barre')
    expect(layout.wholes).toHaveLength(1)
    expect(layout.wholes[0].parts.every((part) => !part.isFilled)).toBe(true)
  })
})

describe('number line', () => {
  it('spreads ticks between the paddings and labels the major ones', () => {
    const ticks = lineTicks(0, 1, 0.1, 5, 'fr')
    expect(ticks).toHaveLength(11)
    expect(ticks[0].x).toBe(lineX(0, 0, 1))
    expect(
      ticks.filter((tick) => tick.isMajor).map((tick) => tick.label),
    ).toEqual(['0', '0,5', '1'])
  })

  it('snaps a position to the nearest step and stays on the line', () => {
    expect(lineValue(lineX(0.42, 0, 1), 0, 1, 0.1)).toBe(0.4)
    expect(lineValue(-50, 0, 1, 0.1)).toBe(0)
    expect(lineValue(9999, 0, 1, 0.1)).toBe(1)
  })
})

describe('angles and clocks', () => {
  it('names an angle by its size', () => {
    expect(angleKind(35)).toBe('aigu')
    expect(angleKind(90)).toBe('droit')
    expect(angleKind(120)).toBe('obtus')
    expect(angleKind(180)).toBe('plat')
  })

  it('turns anticlockwise from the right', () => {
    expect(polar(0, 0, 10, 90)).toEqual({ x: 0, y: -10 })
  })

  it('moves the hour hand with the minutes', () => {
    expect(clockAngles(3, 0)).toEqual({ hour: 90, minute: 0 })
    expect(clockAngles(15, 30)).toEqual({ hour: 105, minute: 180 })
  })
})

describe('cubes, bars and grids', () => {
  it('draws only the three visible sides', () => {
    expect(cubeFaces(3, 2, 4)).toHaveLength(3 * 2 + 3 * 4 + 2 * 4)
  })

  it('rounds an axis up to a round number', () => {
    expect(niceMax(37)).toBe(50)
    expect(niceMax(180)).toBe(200)
    expect(niceMax(8)).toBe(10)
    expect(niceMax(0.7)).toBe(1)
  })

  it('fills a grid row by row', () => {
    const cells = gridCells(2, 5, 7)
    expect(cells.filter((cell) => cell.isFilled)).toHaveLength(7)
    expect(cells[6]).toMatchObject({ row: 1, col: 1, isFilled: true })
  })

  it('places a year along a timeline', () => {
    expect(yearShare(1850, 1800, 1900)).toBe(50)
  })
})
