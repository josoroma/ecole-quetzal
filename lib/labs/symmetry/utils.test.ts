import { describe, expect, it } from 'vitest'

import {
  GRID_CELLS,
  SYMMETRY_FIGURES,
  SYMMETRY_SIZE,
  SYMMETRY_TONES,
} from '@/lib/labs/symmetry/constants'
import type { SymmetryAxis } from '@/lib/labs/symmetry/types'
import {
  buildSymmetry,
  checkSymmetry,
  expectedCells,
  figureCells,
  foldTransform,
  initialSymmetry,
  mirrorCell,
  paintCell,
  sideOf,
} from '@/lib/labs/symmetry/utils'

const AXES: SymmetryAxis[] = ['vertical', 'horizontal', 'oblique']

describe('mirrorCell', () => {
  it('reflects across each axis', () => {
    expect(mirrorCell('vertical', { col: 1, row: 2 })).toEqual({
      col: 6,
      row: 2,
    })
    expect(mirrorCell('horizontal', { col: 1, row: 2 })).toEqual({
      col: 1,
      row: 5,
    })
    expect(mirrorCell('oblique', { col: 1, row: 2 })).toEqual({
      col: 2,
      row: 1,
    })
  })
  it('is its own inverse and swaps the sides', () => {
    AXES.forEach((axis) => {
      const cell = figureCells(axis, 2).find(
        (item) => sideOf(axis, item) === 'figure',
      )!
      const twin = mirrorCell(axis, cell)
      expect(sideOf(axis, twin)).toBe('mirror')
      expect(mirrorCell(axis, twin)).toEqual({ col: cell.col, row: cell.row })
    })
  })
})

describe('figures', () => {
  it('are 8 by 8, use known colours and stay on their side', () => {
    AXES.forEach((axis) => {
      expect(SYMMETRY_FIGURES[axis]).toHaveLength(4)
      SYMMETRY_FIGURES[axis].forEach((rows, mission) => {
        expect(rows).toHaveLength(GRID_CELLS)
        rows.forEach((line) => expect(line).toHaveLength(GRID_CELLS))
        const cells = figureCells(axis, mission)
        expect(cells.length).toBeGreaterThan(3)
        cells.forEach((cell) => {
          expect(sideOf(axis, cell)).not.toBe('mirror')
          expect(cell.tone).toBeLessThan(SYMMETRY_TONES.length)
        })
      })
    })
  })
})

describe('checkSymmetry', () => {
  it('accepts the exact mirror image', () => {
    AXES.forEach((axis) => {
      const check = checkSymmetry(axis, 1, expectedCells(axis, 1))
      expect(check.isComplete).toBe(true)
      expect(check.placed).toBe(check.total)
    })
  })
  it('reports missing, extra and wrong-colour cells', () => {
    const [first, ...rest] = expectedCells('vertical', 1)
    const wrong = { ...rest[0], tone: (rest[0].tone + 1) % 3 }
    const check = checkSymmetry('vertical', 1, [
      wrong,
      ...rest.slice(1),
      { col: 7, row: 7, tone: 0 },
    ])
    expect(check.missing).toContainEqual(first)
    expect(check.wrongTone).toHaveLength(1)
    expect(check.extra).toHaveLength(1)
    expect(check.isComplete).toBe(false)
  })
})

describe('paintCell', () => {
  it('paints on the mirror side, rubs out with the same colour', () => {
    const state = initialSymmetry()
    const painted = paintCell(state, 'vertical', { col: 6, row: 3 })
    expect(painted.painted).toHaveLength(1)
    expect(paintCell(painted, 'vertical', { col: 6, row: 3 }).painted).toEqual(
      [],
    )
  })
  it('replaces a different colour and ignores the figure side or a fold', () => {
    const base = paintCell(initialSymmetry(), 'vertical', { col: 5, row: 1 })
    const other = paintCell({ ...base, brush: 1 }, 'vertical', {
      col: 5,
      row: 1,
    })
    expect(other.painted).toEqual([{ col: 5, row: 1, tone: 1 }])
    expect(paintCell(base, 'vertical', { col: 1, row: 1 })).toBe(base)
    expect(
      paintCell({ ...base, isFolded: true }, 'vertical', { col: 6, row: 1 }),
    ).toEqual({ ...base, isFolded: true })
  })
})

describe('buildSymmetry', () => {
  it('marks the lab done when the mirror image is complete', () => {
    const spec = { id: 'symmetry', axis: 'oblique' } as const
    const state = { ...initialSymmetry(), painted: expectedCells('oblique', 0) }
    const view = buildSymmetry(spec, state, 'fr', () => {})
    expect(view.mission.isDone).toBe(true)
    expect(view.brush).toBeNull()
  })
  it('keeps the cells inside the viewBox and builds the fold turn', () => {
    AXES.forEach((axis) => {
      const view = buildSymmetry(
        { id: 'symmetry', axis },
        { ...initialSymmetry(), isFolded: true },
        'es',
        () => {},
      )
      view.cells.forEach((cell) => {
        expect(cell.x + cell.size).toBeLessThanOrEqual(SYMMETRY_SIZE.width)
        expect(cell.y + cell.size).toBeLessThanOrEqual(SYMMETRY_SIZE.height)
      })
      expect(view.fold.transform).toContain('scaleY(-1)')
      expect(view.fold.marks.length).toBeGreaterThan(0)
    })
    expect(foldTransform('vertical', false)).toContain('scaleY(1)')
  })
})
