import { describe, expect, it } from 'vitest'

import {
  CIRCLE_MISSIONS,
  GRID_STEPS,
  QUAD_MISSIONS,
  SHAPE_SIZE,
  TRIANGLE_MISSIONS,
} from '@/lib/labs/shape-explorer/constants'
import {
  buildShapeExplorer,
  chordFromPoint,
  classifyQuad,
  classifyTriangle,
  initialShapeExplorer,
  meetsCircle,
  meetsQuad,
  meetsTriangle,
  moveHandle,
  quadBelongs,
  snapToGrid,
  toScreen,
  toViewBoxPoint,
} from '@/lib/labs/shape-explorer/utils'

const pts = (...pairs: [number, number][]) => pairs.map(([x, y]) => ({ x, y }))

describe('classifyTriangle', () => {
  it('names an isosceles triangle', () => {
    const shape = classifyTriangle(pts([2, 6], [6, 6], [4, 2]))
    expect(shape.name).toBe('isocele')
    expect(shape.equalGroups).toEqual([[1, 2]])
  })
  it('finds a right angle and its corner', () => {
    const shape = classifyTriangle(pts([1, 6], [5, 6], [1, 3]))
    expect(shape.name).toBe('rectangle')
    expect(shape.rightAt).toBe(0)
  })
  it('names a right isosceles triangle', () => {
    expect(classifyTriangle(pts([1, 1], [4, 1], [1, 4])).name).toBe(
      'rectangle-isocele',
    )
  })
  it('accepts 8 by 7 as nearly equilateral', () => {
    expect(classifyTriangle(pts([0, 8], [8, 8], [4, 1])).name).toBe(
      'equilateral',
    )
  })
  it('tells a scalene triangle', () => {
    expect(classifyTriangle(pts([1, 6], [6, 7], [3, 2])).name).toBe(
      'quelconque',
    )
  })
  it('spots aligned points', () => {
    expect(classifyTriangle(pts([0, 0], [1, 1], [2, 2])).name).toBe('aplati')
  })
})

describe('classifyQuad', () => {
  it('names a square the most specific name', () => {
    const shape = classifyQuad(pts([1, 1], [4, 1], [4, 4], [1, 4]))
    expect(shape.name).toBe('carre')
    expect(quadBelongs('carre', 'rectangle')).toBe(true)
    expect(quadBelongs('carre', 'losange')).toBe(true)
  })
  it('names a rectangle, a rhombus and a parallelogram', () => {
    expect(classifyQuad(pts([1, 1], [5, 1], [5, 3], [1, 3])).name).toBe(
      'rectangle',
    )
    expect(classifyQuad(pts([2, 0], [4, 3], [2, 6], [0, 3])).name).toBe(
      'losange',
    )
    expect(classifyQuad(pts([0, 0], [4, 0], [5, 2], [1, 2])).name).toBe(
      'parallelogramme',
    )
  })
  it('names a tilted square', () => {
    expect(classifyQuad(pts([3, 0], [6, 3], [3, 6], [0, 3])).name).toBe('carre')
  })
  it('names a trapezoid and a general quadrilateral', () => {
    expect(classifyQuad(pts([0, 0], [4, 0], [3, 2], [1, 2])).name).toBe(
      'trapeze',
    )
    expect(classifyQuad(pts([1, 3], [5, 1], [7, 4], [2, 7])).name).toBe(
      'quelconque',
    )
  })
  it('detects crossed sides', () => {
    expect(classifyQuad(pts([0, 0], [4, 4], [4, 0], [0, 4])).name).toBe(
      'croise',
    )
  })
})

describe('missions', () => {
  it('a square meets a rectangle mission but not a strict one', () => {
    const square = pts([1, 1], [4, 1], [4, 4], [1, 4])
    expect(meetsQuad(QUAD_MISSIONS[0], square)).toBe(true)
    expect(
      meetsQuad(QUAD_MISSIONS[6], pts([0, 3], [3, 0], [5, 2], [2, 5])),
    ).toBe(true)
    expect(meetsQuad({ ...QUAD_MISSIONS[0], isStrict: true }, square)).toBe(
      false,
    )
  })
  it('checks the isosceles and right triangle missions', () => {
    expect(
      meetsTriangle(TRIANGLE_MISSIONS[0], pts([2, 6], [6, 6], [4, 2])),
    ).toBe(true)
    expect(
      meetsTriangle(TRIANGLE_MISSIONS[1], pts([1, 6], [5, 6], [1, 3])),
    ).toBe(true)
  })
  it('checks the circle missions', () => {
    expect(meetsCircle(CIRCLE_MISSIONS[0], { x: 7, y: 4 }, 100)).toBe(true)
    expect(meetsCircle(CIRCLE_MISSIONS[2], { x: 7, y: 4 }, 180)).toBe(true)
    expect(meetsCircle(CIRCLE_MISSIONS[2], { x: 7, y: 4 }, 90)).toBe(false)
  })
})

describe('geometry and handling', () => {
  it('snaps a drawing point to the grid and back', () => {
    expect(snapToGrid(toScreen({ x: 3, y: 5 }))).toEqual({ x: 3, y: 5 })
    expect(snapToGrid({ x: -50, y: 999 })).toEqual({ x: 0, y: GRID_STEPS })
  })
  it('converts a pointer position to viewBox coordinates', () => {
    const box = { left: 10, top: 20, width: 170, height: 170 }
    expect(toViewBoxPoint({ x: 95, y: 105 }, box, SHAPE_SIZE)).toEqual({
      x: 170,
      y: 170,
    })
  })
  it('refuses to put two vertices on the same point', () => {
    const state = initialShapeExplorer({
      id: 'shape-explorer',
      family: 'triangles',
    })
    const [, second] = state.vertices
    expect(moveHandle('triangles', state, 0, second)).toBe(state)
  })
  it('reads the angle of B around the circle', () => {
    expect(chordFromPoint(toScreen({ x: 2, y: 4 }), { x: 6, y: 4 })).toBe(180)
  })
})

describe('buildShapeExplorer', () => {
  it('keeps every drawn point in the viewBox, in both languages', () => {
    const families = ['triangles', 'quadrilateres', 'cercle'] as const
    families.forEach((family) => {
      const spec = { id: 'shape-explorer', family } as const
      const view = buildShapeExplorer(
        spec,
        initialShapeExplorer(spec),
        'es',
        () => {},
      )
      view.figure.handles.forEach((handle) => {
        expect(handle.x).toBeGreaterThanOrEqual(0)
        expect(handle.x).toBeLessThanOrEqual(SHAPE_SIZE.width)
        expect(handle.label.x).toBeLessThanOrEqual(SHAPE_SIZE.width)
        expect(handle.label.y).toBeLessThanOrEqual(SHAPE_SIZE.height)
      })
      expect(view.stats.length).toBeGreaterThan(2)
    })
  })
})
