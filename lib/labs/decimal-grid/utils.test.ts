import { describe, expect, it } from 'vitest'

import {
  CELL,
  CELL_COUNT,
  DECIMAL_TARGETS,
  GRID_SIDE,
  GRID_X,
  GRID_Y,
  PERCENT_TARGETS,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from '@/lib/labs/decimal-grid/constants'
import {
  buildDecimalGrid,
  cellAt,
  countFilled,
  initialDecimalGrid,
  rowIsFull,
  splitParts,
  toggleCell,
  toggleRow,
} from '@/lib/labs/decimal-grid/utils'
import type { DecimalGridState } from '@/lib/labs/decimal-grid/types'
import type { LabSpecOf } from '@/lib/labs/types'

const decimalSpec: LabSpecOf<'decimal-grid'> = {
  id: 'decimal-grid',
  mode: 'decimal',
}
const percentSpec: LabSpecOf<'decimal-grid'> = {
  id: 'decimal-grid',
  mode: 'pourcentage',
}

const filled = (count: number): DecimalGridState => ({
  ...initialDecimalGrid(),
  cells: Array.from({ length: CELL_COUNT }, (_, index) => index < count),
})

describe('grid rules', () => {
  it('splits a count into tenths and hundredths', () => {
    expect(splitParts(35)).toEqual({ tenths: 3, hundredths: 5 })
    expect(splitParts(7)).toEqual({ tenths: 0, hundredths: 7 })
    expect(splitParts(100)).toEqual({ tenths: 10, hundredths: 0 })
  })

  it('finds the cell under a point and nothing outside', () => {
    expect(cellAt(GRID_X + 1, GRID_Y + 1)).toBe(0)
    expect(cellAt(GRID_X + CELL * 3 + 5, GRID_Y + CELL * 2 + 5)).toBe(23)
    expect(cellAt(GRID_X + GRID_SIDE - 1, GRID_Y + GRID_SIDE - 1)).toBe(99)
    expect(cellAt(GRID_X - 1, GRID_Y + 5)).toBeNull()
    expect(cellAt(GRID_X + GRID_SIDE + 1, GRID_Y + 5)).toBeNull()
  })

  it('toggles cells and rows', () => {
    const cells = initialDecimalGrid().cells
    expect(countFilled(toggleCell(cells, 4))).toBe(1)
    const row = toggleRow(cells, 2)
    expect(countFilled(row)).toBe(10)
    expect(rowIsFull(row, 2)).toBe(true)
    expect(countFilled(toggleRow(row, 2))).toBe(0)
    expect(countFilled(toggleRow(toggleCell(cells, 21), 2))).toBe(10)
  })

  it('keeps the grid inside its drawing', () => {
    expect(GRID_X + GRID_SIDE).toBeLessThanOrEqual(VIEW_WIDTH)
    expect(GRID_Y + GRID_SIDE).toBeLessThanOrEqual(VIEW_HEIGHT)
  })
})

describe('view', () => {
  it('writes the colouring in every form', () => {
    const view = buildDecimalGrid(decimalSpec, filled(35), 'fr', () => {})
    expect(view.stats.map((stat) => stat.value)).toEqual([
      '35/100',
      '3 dixièmes + 5 centièmes',
      '0,35',
    ])
    expect(view.cells).toHaveLength(100)
    expect(view.rows).toHaveLength(10)
  })

  it('shows the percentage in percent mode only', () => {
    const view = buildDecimalGrid(percentSpec, filled(25), 'es', () => {})
    expect(view.stats.map((stat) => stat.id)).toEqual([
      'fraction',
      'percent',
      'decimal',
    ])
    expect(view.stats[1].value).toContain('25')
    expect(view.stats[2].value).toBe('0,25')
  })

  it('completes a challenge and moves to the next', () => {
    let state = initialDecimalGrid()
    const update = (
      change: (current: DecimalGridState) => DecimalGridState,
    ) => {
      state = change(state)
    }
    expect(
      buildDecimalGrid(decimalSpec, state, 'fr', update).mission.isDone,
    ).toBe(false)
    state = filled(DECIMAL_TARGETS[0].cells)
    const view = buildDecimalGrid(decimalSpec, state, 'fr', update)
    expect(view.mission.isDone).toBe(true)
    view.mission.onNext()
    const next = buildDecimalGrid(decimalSpec, state, 'fr', update)
    expect(next.mission.text).toContain('3/10')
    expect(countFilled(state.cells)).toBe(0)
  })

  it('says what to look at when the count is wrong', () => {
    const few = buildDecimalGrid(decimalSpec, filled(30), 'fr', () => {})
    expect(few.mission.isDone).toBe(false)
    expect(few.reading).toContain('5')
    const many = buildDecimalGrid(percentSpec, filled(40), 'fr', () => {})
    expect(many.reading).toContain('15')
    expect(PERCENT_TARGETS[0].cells).toBe(25)
  })

  it('paints a drag with the mode of its first cell', () => {
    let state = initialDecimalGrid()
    const update = (
      change: (current: DecimalGridState) => DecimalGridState,
    ) => {
      state = change(state)
    }
    const box = {
      left: 0,
      top: 0,
      width: VIEW_WIDTH,
      height: VIEW_HEIGHT,
    }
    const target = { getBoundingClientRect: () => box, setPointerCapture() {} }
    const view = buildDecimalGrid(decimalSpec, state, 'fr', update)
    view.onPointerDown({
      clientX: GRID_X + 5,
      clientY: GRID_Y + 5,
      pointerId: 1,
      currentTarget: target,
    } as never)
    const moving = buildDecimalGrid(decimalSpec, state, 'fr', update)
    moving.onPointerMove({
      clientX: GRID_X + CELL + 5,
      clientY: GRID_Y + 5,
      buttons: 1,
      currentTarget: target,
    } as never)
    expect(countFilled(state.cells)).toBe(2)
    moving.onPointerUp()
    expect(state.drag).toBeNull()
  })
})
