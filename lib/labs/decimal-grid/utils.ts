import { keyActivate } from '@/lib/controls/utils'
import { formatNumber, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  CELL,
  CELL_COUNT,
  DECIMAL_GRID_TEXT,
  DECIMAL_TARGETS,
  GRID_SIZE,
  GRID_X,
  GRID_Y,
  PERCENT_TARGETS,
  UNIT_WORDS,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from '@/lib/labs/decimal-grid/constants'
import type {
  DecimalGridState,
  DecimalGridView,
} from '@/lib/labs/decimal-grid/types'
import type { LabSpecOf } from '@/lib/labs/types'

type Spec = LabSpecOf<'decimal-grid'>
type Update = (change: (current: DecimalGridState) => DecimalGridState) => void

export const initialDecimalGrid = (): DecimalGridState => ({
  mission: 0,
  cells: Array.from({ length: CELL_COUNT }, () => false),
  drag: null,
})

export const countFilled = (cells: boolean[]) => cells.filter(Boolean).length

/** Whole tenths and the hundredths left over: 35 cells are 3 tenths and 5 hundredths. */
export const splitParts = (count: number) => ({
  tenths: Math.floor(count / GRID_SIZE),
  hundredths: count % GRID_SIZE,
})

/** The cell under a point of the drawing, or null outside the square. */
export const cellAt = (x: number, y: number) => {
  const column = Math.floor((x - GRID_X) / CELL)
  const row = Math.floor((y - GRID_Y) / CELL)
  if (column < 0 || row < 0 || column >= GRID_SIZE || row >= GRID_SIZE) {
    return null
  }
  return row * GRID_SIZE + column
}

export const setCell = (cells: boolean[], index: number, value: boolean) =>
  cells.map((flag, position) => (position === index ? value : flag))

export const toggleCell = (cells: boolean[], index: number) =>
  setCell(cells, index, !cells[index])

export const rowIsFull = (cells: boolean[], row: number) =>
  cells.slice(row * GRID_SIZE, (row + 1) * GRID_SIZE).every(Boolean)

/** A full row is cleared; any other row is filled. */
export const toggleRow = (cells: boolean[], row: number) => {
  const value = !rowIsFull(cells, row)
  return cells.map((flag, index) =>
    Math.floor(index / GRID_SIZE) === row ? value : flag,
  )
}

export const targetsFor = (spec: Spec) =>
  spec.mode === 'pourcentage' ? PERCENT_TARGETS : DECIMAL_TARGETS

const unitsText = (
  count: number,
  unit: 'tenths' | 'hundredths',
  locale: Locale,
) => `${count} ${UNIT_WORDS[locale][unit][count === 1 ? 0 : 1]}`

/** Everything the component draws, with the handlers bound to `update`. */
export const buildDecimalGrid = (
  spec: Spec,
  state: DecimalGridState,
  locale: Locale,
  update: Update,
): DecimalGridView => {
  const count = countFilled(state.cells)
  const targets = targetsFor(spec)
  const target = targets[state.mission % targets.length]
  const isDone = count === target.cells
  const { tenths, hundredths } = splitParts(count)
  const decimal = formatNumber(count / CELL_COUNT, locale)

  const pointFrom = (event: {
    clientX: number
    clientY: number
    currentTarget: SVGSVGElement
  }) => {
    const box = event.currentTarget.getBoundingClientRect()
    if (box.width === 0 || box.height === 0) return null
    return cellAt(
      ((event.clientX - box.left) / box.width) * VIEW_WIDTH,
      ((event.clientY - box.top) / box.height) * VIEW_HEIGHT,
    )
  }

  const stats: DecimalGridView['stats'] = [
    {
      id: 'fraction',
      label: tx(DECIMAL_GRID_TEXT.statFraction, locale),
      value: `${count}/100`,
    },
    spec.mode === 'pourcentage'
      ? {
          id: 'percent',
          label: tx(DECIMAL_GRID_TEXT.statPercent, locale),
          value: formatPercent(count / CELL_COUNT, locale),
          tone: 'accent',
        }
      : {
          id: 'parts',
          label: tx(DECIMAL_GRID_TEXT.statParts, locale),
          value: `${unitsText(tenths, 'tenths', locale)} + ${unitsText(hundredths, 'hundredths', locale)}`,
        },
    {
      id: 'decimal',
      label: tx(DECIMAL_GRID_TEXT.statDecimal, locale),
      value: decimal,
      tone: isDone ? 'good' : 'accent',
    },
  ]

  const wrong = (() => {
    if (count === 0 || isDone) return null
    return count > target.cells
      ? tx(DECIMAL_GRID_TEXT.tooMany, locale)
          .replace('{count}', String(count))
          .replace('{extra}', String(count - target.cells))
      : tx(DECIMAL_GRID_TEXT.tooFew, locale)
          .replace('{count}', String(count))
          .replace('{wanted}', String(target.cells))
          .replace('{missing}', String(target.cells - count))
  })()

  const explanation = tx(
    spec.mode === 'pourcentage'
      ? DECIMAL_GRID_TEXT.readPercent
      : DECIMAL_GRID_TEXT.readDecimal,
    locale,
  )
    .replaceAll('{count}', String(count))
    .replace('{decimal}', decimal)

  return {
    viewBox: `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`,
    cells: state.cells.map((isFilled, index) => ({
      key: `cell-${index}`,
      index,
      x: GRID_X + (index % GRID_SIZE) * CELL,
      y: GRID_Y + Math.floor(index / GRID_SIZE) * CELL,
      isFilled,
      label: tx(DECIMAL_GRID_TEXT.cell, locale).replace(
        '{cell}',
        String(index + 1),
      ),
      onKeyDown: keyActivate(() =>
        update((current) => ({
          ...current,
          cells: toggleCell(current.cells, index),
        })),
      ),
    })),
    rows: Array.from({ length: GRID_SIZE }, (_, row) => {
      const onToggle = () =>
        update((current) => ({
          ...current,
          cells: toggleRow(current.cells, row),
        }))
      return {
        key: `row-${row}`,
        y: GRID_Y + row * CELL,
        label: tx(DECIMAL_GRID_TEXT.row, locale).replace(
          '{row}',
          String(row + 1),
        ),
        isFull: rowIsFull(state.cells, row),
        onToggle,
        onKeyDown: keyActivate(onToggle),
      }
    }),
    onPointerDown: (event) => {
      const index = pointFrom(event)
      if (index === null) return
      event.currentTarget.setPointerCapture(event.pointerId)
      update((current) => {
        const drag = current.cells[index] ? 'erase' : 'fill'
        return {
          ...current,
          drag,
          cells: setCell(current.cells, index, drag === 'fill'),
        }
      })
    },
    onPointerMove: (event) => {
      if (event.buttons === 0) return
      const index = pointFrom(event)
      if (index === null) return
      update((current) =>
        current.drag === null ||
        current.cells[index] === (current.drag === 'fill')
          ? current
          : {
              ...current,
              cells: setCell(current.cells, index, current.drag === 'fill'),
            },
      )
    },
    onPointerUp: () => update((current) => ({ ...current, drag: null })),
    clear: {
      label: tx(DECIMAL_GRID_TEXT.clear, locale),
      isDisabled: count === 0,
      onClear: () =>
        update((current) => ({
          ...current,
          cells: initialDecimalGrid().cells,
        })),
    },
    mission: {
      text: tx(target.text, locale),
      doneText: tx(target.done, locale),
      isDone,
      nextLabel: tx(DECIMAL_GRID_TEXT.next, locale),
      onNext: () =>
        update((current) => ({
          ...initialDecimalGrid(),
          mission: current.mission + 1,
        })),
    },
    stats,
    reading:
      wrong ??
      (count === 0 ? tx(DECIMAL_GRID_TEXT.readEmpty, locale) : explanation),
  }
}
