import { pickedValue } from '@/lib/controls/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  CELL_SIZE,
  FOLD_ANGLES,
  FOLD_SECONDS,
  GRID_CELLS,
  GRID_MARGIN,
  SYMMETRY_DONE,
  SYMMETRY_FIGURES,
  SYMMETRY_MISSIONS,
  SYMMETRY_SIZE,
  SYMMETRY_TEXT,
  SYMMETRY_TONES,
} from '@/lib/labs/symmetry/constants'
import type {
  CellSide,
  SymmetryAxis,
  SymmetryCell,
  SymmetryCellView,
  SymmetryCheck,
  SymmetryState,
  SymmetryTextKey,
  SymmetryView,
} from '@/lib/labs/symmetry/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const HALF = GRID_CELLS / 2
const LAST = GRID_CELLS - 1
const GRID_PIXELS = GRID_CELLS * CELL_SIZE
const CENTRE = GRID_MARGIN + GRID_PIXELS / 2

/** The cell that faces `cell` across the axis, at the same distance from it. */
export const mirrorCell = (
  axis: SymmetryAxis,
  cell: { col: number; row: number },
) => {
  if (axis === 'vertical') return { col: LAST - cell.col, row: cell.row }
  if (axis === 'horizontal') return { col: cell.col, row: LAST - cell.row }
  return { col: cell.row, row: cell.col }
}

/** The figure's side, the side the pupil fills, or the axis itself. */
export const sideOf = (
  axis: SymmetryAxis,
  cell: { col: number; row: number },
): CellSide => {
  if (axis === 'vertical') return cell.col < HALF ? 'figure' : 'mirror'
  if (axis === 'horizontal') return cell.row < HALF ? 'figure' : 'mirror'
  if (cell.row === cell.col) return 'axis'
  return cell.row > cell.col ? 'figure' : 'mirror'
}

const TONE_LETTERS = ['a', 'b', 'c']

/** The coloured cells of a figure, read from its rows of letters. */
export const figureCells = (
  axis: SymmetryAxis,
  mission: number,
): SymmetryCell[] => {
  const figures = SYMMETRY_FIGURES[axis]
  return figures[mission % figures.length].flatMap((line, row) =>
    line
      .split('')
      .map((letter, col) => ({ col, row, tone: TONE_LETTERS.indexOf(letter) }))
      .filter((cell) => cell.tone >= 0),
  )
}

/** What the pupil has to colour: the mirror image of the figure. Axis cells are their own image. */
export const expectedCells = (
  axis: SymmetryAxis,
  mission: number,
): SymmetryCell[] =>
  figureCells(axis, mission)
    .filter((cell) => sideOf(axis, cell) === 'figure')
    .map((cell) => ({ ...mirrorCell(axis, cell), tone: cell.tone }))

const findCell = (cells: SymmetryCell[], target: SymmetryCell) =>
  cells.find((cell) => cell.col === target.col && cell.row === target.row)

export const checkSymmetry = (
  axis: SymmetryAxis,
  mission: number,
  painted: SymmetryCell[],
): SymmetryCheck => {
  const expected = expectedCells(axis, mission)
  const missing = expected.filter((cell) => !findCell(painted, cell))
  const wrongTone = painted.filter((cell) => {
    const twin = findCell(expected, cell)
    return twin !== undefined && twin.tone !== cell.tone
  })
  const extra = painted.filter((cell) => !findCell(expected, cell))
  return {
    missing,
    extra,
    wrongTone,
    placed: expected.length - missing.length - wrongTone.length,
    total: expected.length,
    isComplete:
      missing.length === 0 && extra.length === 0 && wrongTone.length === 0,
  }
}

/** Colours a cell with the pencil; the same colour again rubs it out. */
export const paintCell = (
  state: SymmetryState,
  axis: SymmetryAxis,
  cell: { col: number; row: number },
): SymmetryState => {
  if (state.isFolded || sideOf(axis, cell) !== 'mirror') return state
  const current = findCell(state.painted, { ...cell, tone: state.brush })
  const others = state.painted.filter((painted) => painted !== current)
  return {
    ...state,
    painted:
      current && current.tone === state.brush
        ? others
        : [...others, { ...cell, tone: state.brush }],
  }
}

export const initialSymmetry = (): SymmetryState => ({
  mission: 0,
  painted: [],
  brush: 0,
  isFolded: false,
})

export const nextSymmetryMission = (state: SymmetryState): SymmetryState => ({
  ...initialSymmetry(),
  mission: state.mission + 1,
})

export const clearPainted = (state: SymmetryState): SymmetryState =>
  state.painted.length === 0 ? state : { ...state, painted: [] }

export const toggleFold = (state: SymmetryState): SymmetryState => ({
  ...state,
  isFolded: !state.isFolded,
})

/** The colours a figure uses, in order: the pencil offers only these. */
export const missionTones = (axis: SymmetryAxis, mission: number) =>
  Array.from(
    new Set(figureCells(axis, mission).map((cell) => cell.tone)),
  ).sort()

/** Top-left corner of a cell in the drawing. */
export const cellOrigin = (cell: { col: number; row: number }) => ({
  x: GRID_MARGIN + cell.col * CELL_SIZE,
  y: GRID_MARGIN + cell.row * CELL_SIZE,
})

/** The axis as a segment of the drawing, a little longer than the grid. */
export const axisLine = (axis: SymmetryAxis) => {
  const start = GRID_MARGIN
  const end = GRID_MARGIN + GRID_PIXELS
  if (axis === 'vertical')
    return { x1: CENTRE, y1: start - 8, x2: CENTRE, y2: end + 8 }
  if (axis === 'horizontal')
    return { x1: start - 8, y1: CENTRE, x2: end + 8, y2: CENTRE }
  return { x1: start - 6, y1: start - 6, x2: end + 6, y2: end + 6 }
}

/**
 * The turn of the fold, as a CSS transform: the pupil's layer is flipped
 * around the axis. The same functions at both ends, so it can be animated.
 */
export const foldTransform = (axis: SymmetryAxis, isFolded: boolean) => {
  const angle = FOLD_ANGLES[axis]
  return `rotate(${angle}deg) scaleY(${isFolded ? -1 : 1}) rotate(${-angle}deg)`
}

const cellView = (
  cell: { col: number; row: number },
  tone: number | null,
  labelTone: number | null,
  isTappable: boolean,
  text: (key: SymmetryTextKey) => string,
  locale: Locale,
  onTap: () => void,
): SymmetryCellView => {
  const where = fill(text('cell'), { row: cell.row + 1, col: cell.col + 1 })
  const label =
    labelTone === null
      ? `${text('copy')}. ${where}`
      : `${fill(text('painted'), { tone: tx(SYMMETRY_TONES[labelTone].name, locale) })}. ${where}`
  return {
    key: `${cell.col}-${cell.row}`,
    ...cellOrigin(cell),
    size: CELL_SIZE,
    fill: tone === null ? null : SYMMETRY_TONES[tone].fill,
    isTappable,
    ariaLabel: label,
    onTap,
  }
}

const hintOf = (
  check: SymmetryCheck,
  isFolded: boolean,
  text: (key: SymmetryTextKey) => string,
) => {
  if (check.isComplete) return ''
  if (isFolded) return text('hintFolded')
  if (check.wrongTone.length > 0)
    return fill(text('hintTone'), { count: check.wrongTone.length })
  if (check.extra.length > 0)
    return fill(text('hintExtra'), { count: check.extra.length })
  return fill(text('hintMissing'), { count: check.missing.length })
}

/** Everything the symmetry lab draws, with the handlers bound to `update`. */
export const buildSymmetry = (
  spec: LabSpecOf<'symmetry'>,
  state: SymmetryState,
  locale: Locale,
  update: (change: (current: SymmetryState) => SymmetryState) => void,
): SymmetryView => {
  const { axis } = spec
  const text = (key: SymmetryTextKey) => tx(SYMMETRY_TEXT[key], locale)
  const check = checkSymmetry(axis, state.mission, state.painted)
  const figure = figureCells(axis, state.mission)
  const tones = missionTones(axis, state.mission)
  const brush = tones.includes(state.brush) ? state.brush : tones[0]
  const nothing = () => {}
  const cells: SymmetryCellView[] = Array.from(
    { length: GRID_CELLS * GRID_CELLS },
    (_unused, index) => {
      const cell = {
        col: index % GRID_CELLS,
        row: Math.floor(index / GRID_CELLS),
      }
      const own = findCell(figure, { ...cell, tone: 0 })
      const isMirror = sideOf(axis, cell) === 'mirror'
      const mine = findCell(state.painted, { ...cell, tone: 0 })
      return cellView(
        cell,
        own ? own.tone : null,
        own ? own.tone : mine ? mine.tone : null,
        isMirror,
        text,
        locale,
        isMirror
          ? () => update((current) => paintCell(current, axis, cell))
          : nothing,
      )
    },
  )
  const origin = `${CENTRE}px ${CENTRE}px`
  const marks = state.isFolded
    ? [
        ...check.missing.map((cell) => mirrorCell(axis, cell)),
        ...check.wrongTone.map((cell) => mirrorCell(axis, cell)),
        ...check.extra.map((cell) => mirrorCell(axis, cell)),
      ].map((cell) => ({
        key: `${cell.col}-${cell.row}`,
        ...cellOrigin(cell),
        size: CELL_SIZE,
      }))
    : []
  const mistakes =
    check.missing.length + check.extra.length + check.wrongTone.length
  const done = check.isComplete && state.painted.length > 0

  return {
    viewBox: `0 0 ${SYMMETRY_SIZE.width} ${SYMMETRY_SIZE.height}`,
    gridSize: GRID_PIXELS,
    cells,
    painted: state.painted.map((cell) =>
      cellView(cell, cell.tone, cell.tone, false, text, locale, nothing),
    ),
    axis: axisLine(axis),
    fold: {
      transform: foldTransform(axis, state.isFolded),
      origin,
      seconds: FOLD_SECONDS,
      marks,
    },
    brush:
      tones.length > 1
        ? {
            label: text('brush'),
            options: tones.map((tone) => ({
              value: `${tone}`,
              label: tx(SYMMETRY_TONES[tone].name, locale),
            })),
            value: `${brush}`,
            onChange: (next) =>
              update((current) => ({
                ...current,
                brush: Number(
                  pickedValue(
                    next,
                    `${current.brush}`,
                    tones.map((tone) => `${tone}`),
                  ),
                ),
              })),
          }
        : null,
    actions: {
      fold: {
        label: text(state.isFolded ? 'unfold' : 'fold'),
        onClick: () => update(toggleFold),
      },
      clear: {
        label: text('clear'),
        isDisabled: state.painted.length === 0 || state.isFolded,
        onClick: () => update(clearPainted),
      },
    },
    mission: {
      text: [
        tx(SYMMETRY_MISSIONS[state.mission % SYMMETRY_MISSIONS.length], locale),
        state.painted.length === 0 ? '' : hintOf(check, state.isFolded, text),
      ]
        .filter((part) => part !== '')
        .join(' '),
      doneText: tx(SYMMETRY_DONE[axis], locale),
      isDone: done,
      nextLabel: text(done ? 'next' : 'skip'),
      onNext: () => update(nextSymmetryMission),
    },
    stats: [
      {
        id: 'total',
        label: text('toCopy'),
        value: `${check.total}`,
      },
      {
        id: 'placed',
        label: text('placed'),
        value: `${check.placed}`,
        tone: done ? 'good' : 'accent',
      },
      {
        id: 'fix',
        label: text('toFix'),
        value: `${mistakes}`,
        tone: mistakes === 0 ? 'default' : 'bad',
      },
    ],
    reading: state.isFolded
      ? text(done ? 'readFoldedDone' : 'readFolded')
      : text('readStart'),
  }
}
