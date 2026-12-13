import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  AREA_GRID_TEXT,
  COMPOSE_CHALLENGES,
  GRID_BOTTOM,
  GRID_CELL,
  GRID_COLS,
  GRID_CUTS,
  GRID_KEY_STEPS,
  GRID_LEFT,
  GRID_RIGHT_ANGLE,
  GRID_ROWS,
  GRID_STARTS,
  GRID_STEPPERS,
  GRID_VIEW_HEIGHT,
  GRID_VIEW_WIDTH,
  RECTANGLE_CHALLENGES,
  TRIANGLE_CHALLENGES,
} from '@/lib/labs/area-grid/constants'
import type {
  AreaGridMode,
  AreaGridState,
  AreaGridView,
  GridBounds,
  GridCellTone,
  GridCellView,
  GridChallenge,
  GridCut,
  GridGrip,
  GridHandleId,
  GridKey,
  GridLabelView,
  GridMeasures,
  GridPiece,
  GridPoint,
  GridPointer,
  GridShape,
  GridShapeView,
  GridSize,
} from '@/lib/labs/area-grid/types'
import type { LabSpecOf } from '@/lib/labs/types'

type TextKey = keyof typeof AREA_GRID_TEXT

const NBSP = '\u00a0'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

/** "24 cm²", "7,5 cm²": a measure and its unit, kept on one line. */
export const withUnit = (value: number, unit: string, locale: Locale) =>
  `${formatNumber(value, locale)}${NBSP}${unit}`

/** "1 rangée", "4 rangées". */
export const countNoun = (count: number, one: string, many: string) =>
  `${count}${NBSP}${count >= 2 ? many : one}`

export const challengesOf = (mode: AreaGridMode): GridChallenge[] =>
  mode === 'triangle'
    ? TRIANGLE_CHALLENGES
    : mode === 'compose'
      ? COMPOSE_CHALLENGES
      : RECTANGLE_CHALLENGES

export const challengeAt = (mode: AreaGridMode, mission: number) => {
  const list = challengesOf(mode)
  return list[mission % list.length]
}

export const rectanglePerimeter = ({ width, height }: GridSize) =>
  2 * (width + height)

/** The two rectangles the L-shape is cut into: A, then B. */
export const cutPieces = (
  { width, height, stem, foot }: GridShape,
  cut: GridCut,
): [GridPiece, GridPiece] =>
  cut === 'vertical'
    ? [
        { x: 0, y: 0, width: stem, height },
        { x: stem, y: 0, width: width - stem, height: foot },
      ]
    : [
        { x: 0, y: foot, width: stem, height: height - foot },
        { x: 0, y: 0, width, height: foot },
      ]

/** The six sides of the L-shape, walking round it from the bottom side. */
export const lShapeSides = ({ width, height, stem, foot }: GridShape) => [
  width,
  foot,
  width - stem,
  height - foot,
  stem,
  height,
]

export const lShapeCorners = ({
  width,
  height,
  stem,
  foot,
}: GridShape): GridPoint[] => [
  { x: 0, y: 0 },
  { x: width, y: 0 },
  { x: width, y: foot },
  { x: stem, y: foot },
  { x: stem, y: height },
  { x: 0, y: height },
]

/** Area in squares and length of the outline in sides of a square. */
export const measureShape = (
  mode: AreaGridMode,
  { width, height, stem, foot }: GridShape,
): GridMeasures => {
  if (mode === 'triangle')
    return {
      area: (width * height) / 2,
      perimeter: width + height + Math.hypot(width, height),
    }
  if (mode === 'compose')
    return {
      area: stem * height + (width - stem) * foot,
      perimeter: 2 * (width + height),
    }
  return { area: width * height, perimeter: 2 * (width + height) }
}

export const handlesOf = (mode: AreaGridMode): GridHandleId[] =>
  mode === 'compose' ? ['stem', 'foot'] : ['corner']

/** The crossing of the grid a handle sits on. */
export const handleCorner = (
  { width, height, stem, foot }: GridShape,
  id: GridHandleId,
): GridPoint =>
  id === 'stem'
    ? { x: stem, y: height }
    : id === 'foot'
      ? { x: width, y: foot }
      : { x: width, y: height }

/** How far a handle may go: inside the grid, and the L-shape stays an L. */
export const handleBounds = (
  { width, height, stem, foot }: GridShape,
  id: GridHandleId,
): GridBounds =>
  id === 'stem'
    ? { minX: 1, maxX: width - 1, minY: foot + 1, maxY: GRID_ROWS }
    : id === 'foot'
      ? { minX: stem + 1, maxX: GRID_COLS, minY: 1, maxY: height - 1 }
      : { minX: 1, maxX: GRID_COLS, minY: 1, maxY: GRID_ROWS }

/** Puts a handle on a crossing of the grid, as near to the one asked as the shape allows. */
export const moveHandle = (
  state: AreaGridState,
  id: GridHandleId,
  x: number,
  y: number,
): AreaGridState => {
  const bounds = handleBounds(state, id)
  const from = handleCorner(state, id)
  const nextX = clamp(x, bounds.minX, bounds.maxX)
  const nextY = clamp(y, bounds.minY, bounds.maxY)
  if (nextX === from.x && nextY === from.y) return state
  if (id === 'stem') return { ...state, stem: nextX, height: nextY }
  if (id === 'foot') return { ...state, width: nextX, foot: nextY }
  return { ...state, width: nextX, height: nextY }
}

/** In a challenge with two rectangles, the first one with the right area stays on the grid. */
export const keepFirst = (
  state: AreaGridState,
  mode: AreaGridMode,
): AreaGridState => {
  const challenge = challengeAt(mode, state.mission)
  const isFirst =
    mode === 'rectangle' &&
    challenge.kind === 'twin' &&
    state.kept === null &&
    state.width * state.height === challenge.area
  return isFirst
    ? { ...state, kept: { width: state.width, height: state.height } }
    : state
}

/** One square with a stepper or an arrow key. */
export const stepHandle = (
  state: AreaGridState,
  mode: AreaGridMode,
  id: GridHandleId,
  dx: number,
  dy: number,
): AreaGridState => {
  const from = handleCorner(state, id)
  return keepFirst(moveHandle(state, id, from.x + dx, from.y + dy), mode)
}

/** Where the finger lands, and how many pixels one square measures on this screen. */
export const gripOf = (pointer: GridPointer): GridGrip => {
  const box = pointer.currentTarget.parentElement?.getBoundingClientRect()
  return {
    clientX: pointer.clientX,
    clientY: pointer.clientY,
    cell:
      box && box.width > 0
        ? (box.width / GRID_VIEW_WIDTH) * GRID_CELL
        : GRID_CELL,
  }
}

export const grabHandle = (
  state: AreaGridState,
  id: GridHandleId,
  grip: GridGrip,
): AreaGridState => ({
  ...state,
  drag: { ...grip, handle: id, corner: handleCorner(state, id) },
})

/**
 * Follows the finger from where it landed, in whole squares. Counting the
 * distance travelled, not the position on the page, keeps the corner steady
 * when the text above the drawing changes height during the move.
 */
export const dragHandle = (
  state: AreaGridState,
  id: GridHandleId,
  clientX: number,
  clientY: number,
): AreaGridState => {
  const drag = state.drag
  if (drag === null || drag.handle !== id) return state
  return moveHandle(
    state,
    id,
    drag.corner.x + Math.round((clientX - drag.clientX) / drag.cell),
    drag.corner.y - Math.round((clientY - drag.clientY) / drag.cell),
  )
}

export const releaseHandle = (
  state: AreaGridState,
  mode: AreaGridMode,
): AreaGridState =>
  state.drag === null ? state : { ...keepFirst(state, mode), drag: null }

export const isChallengeMet = (
  mode: AreaGridMode,
  challenge: GridChallenge,
  state: AreaGridState,
) => {
  const { area, perimeter } = measureShape(mode, state)
  if (challenge.kind === 'area') return area === challenge.area
  if (challenge.kind === 'perimeter') return perimeter === challenge.perimeter
  if (challenge.kind === 'both')
    return area === challenge.area && perimeter === challenge.perimeter
  if (challenge.kind === 'base')
    return state.width === challenge.base && area === challenge.area
  return (
    state.kept !== null &&
    area === challenge.area &&
    perimeter !== rectanglePerimeter(state.kept)
  )
}

export const gridX = (column: number) => GRID_LEFT + column * GRID_CELL

/** Rows are counted from the bottom of the grid, like the height of the shape. */
export const gridY = (row: number) => GRID_BOTTOM - row * GRID_CELL

export const gridPoints = (corners: GridPoint[]) =>
  corners.map((corner) => `${gridX(corner.x)},${gridY(corner.y)}`).join(' ')

const percent = (value: number, total: number) =>
  `${Math.round((value / total) * 10000) / 100}%`

const inPiece = (piece: GridPiece, column: number, row: number) =>
  column >= piece.x &&
  column < piece.x + piece.width &&
  row >= piece.y &&
  row < piece.y + piece.height

export const cellTone = (
  mode: AreaGridMode,
  shape: GridShape,
  cut: GridCut,
  column: number,
  row: number,
): GridCellTone => {
  if (mode === 'compose') {
    const [first, second] = cutPieces(shape, cut)
    if (inPiece(first, column, row)) return 'first'
    return inPiece(second, column, row) ? 'second' : 'empty'
  }
  if (column >= shape.width || row >= shape.height) return 'empty'
  if (mode === 'triangle') return 'frame'
  return row === 0 ? 'row' : 'inside'
}

/** Every square of the grid, from the bottom row up. */
export const gridCells = (
  mode: AreaGridMode,
  shape: GridShape,
  cut: GridCut,
): GridCellView[] =>
  Array.from({ length: GRID_COLS * GRID_ROWS }, (_unused, index) => {
    const column = index % GRID_COLS
    const row = Math.floor(index / GRID_COLS)
    return {
      key: `c${column}-${row}`,
      x: gridX(column),
      y: gridY(row + 1),
      tone: cellTone(mode, shape, cut, column, row),
    }
  })

const rectangleCorners = ({ width, height }: GridSize): GridPoint[] => [
  { x: 0, y: 0 },
  { x: width, y: 0 },
  { x: width, y: height },
  { x: 0, y: height },
]

/** The outlines drawn over the squares, from back to front. */
export const gridShapes = (
  mode: AreaGridMode,
  state: AreaGridState,
  isMet: boolean,
): GridShapeView[] => {
  const { width, height } = state
  if (mode === 'triangle')
    return [
      {
        key: 'half',
        points: gridPoints([
          { x: width, y: 0 },
          { x: width, y: height },
          { x: 0, y: height },
        ]),
        tone: 'half',
        isDashed: true,
      },
      {
        key: 'triangle',
        points: gridPoints([
          { x: 0, y: 0 },
          { x: width, y: 0 },
          { x: 0, y: height },
        ]),
        tone: isMet ? 'triangleMet' : 'triangle',
        isDashed: false,
      },
      {
        key: 'corner',
        points: gridPoints(
          rectangleCorners({
            width: GRID_RIGHT_ANGLE,
            height: GRID_RIGHT_ANGLE,
          }),
        ),
        tone: 'corner',
        isDashed: false,
      },
    ]
  const outline: GridShapeView = {
    key: 'outline',
    points: gridPoints(
      mode === 'compose' ? lShapeCorners(state) : rectangleCorners(state),
    ),
    tone: isMet ? 'outlineMet' : 'outline',
    isDashed: false,
  }
  if (state.kept === null) return [outline]
  return [
    outline,
    {
      key: 'ghost',
      points: gridPoints(rectangleCorners(state.kept)),
      tone: 'ghost',
      isDashed: true,
    },
  ]
}

/** The dotted line that cuts the L-shape in two, in drawing units. */
export const cutLine = ({ stem, foot }: GridShape, cut: GridCut) =>
  cut === 'vertical'
    ? { x1: gridX(stem), y1: gridY(0), x2: gridX(stem), y2: gridY(foot) }
    : { x1: gridX(0), y1: gridY(foot), x2: gridX(stem), y2: gridY(foot) }

const pieceLabel = (
  key: string,
  text: string,
  piece: GridPiece,
): GridLabelView => ({
  key,
  x: gridX(piece.x + piece.width / 2),
  y: gridY(piece.y + piece.height / 2) + 5,
  text,
  anchor: 'middle',
})

/** The lengths of the two outer sides, and the names of the two pieces of an L-shape. */
export const gridLabels = (
  mode: AreaGridMode,
  state: AreaGridState,
  locale: Locale,
): GridLabelView[] => {
  const sides: GridLabelView[] = [
    {
      key: 'width',
      x: gridX(state.width / 2),
      y: GRID_BOTTOM + 17,
      text: withUnit(state.width, 'cm', locale),
      anchor: 'middle',
    },
    {
      key: 'height',
      x: GRID_LEFT - 6,
      y: gridY(state.height / 2) + 4,
      text: withUnit(state.height, 'cm', locale),
      anchor: 'end',
    },
  ]
  if (mode !== 'compose') return sides
  const [first, second] = cutPieces(state, state.cut)
  return [...sides, pieceLabel('a', 'A', first), pieceLabel('b', 'B', second)]
}

const askKey = (mode: AreaGridMode, kind: GridChallenge['kind']): TextKey => {
  if (mode === 'triangle')
    return kind === 'base' ? 'askTriangleBase' : 'askTriangleArea'
  if (mode === 'compose')
    return kind === 'both' ? 'askComposeBoth' : 'askComposeArea'
  if (kind === 'perimeter') return 'askRectanglePerimeter'
  if (kind === 'both') return 'askRectangleBoth'
  return kind === 'twin' ? 'askRectangleTwin' : 'askRectangleArea'
}

/** The challenge as a sentence: "Construis un rectangle d'aire 24 cm²." */
export const gridAsk = (
  mode: AreaGridMode,
  challenge: GridChallenge,
  locale: Locale,
) =>
  fill(tx(AREA_GRID_TEXT[askKey(mode, challenge.kind)], locale), {
    area: 'area' in challenge ? withUnit(challenge.area, 'cm²', locale) : '',
    perimeter:
      'perimeter' in challenge
        ? withUnit(challenge.perimeter, 'cm', locale)
        : '',
    base: 'base' in challenge ? withUnit(challenge.base, 'cm', locale) : '',
  })

/**
 * What to look at while the challenge is not met: which measure is off and by
 * how much. Empty once it is met, except during a drag, when it says to let go.
 */
export const gridHint = (
  mode: AreaGridMode,
  challenge: GridChallenge,
  state: AreaGridState,
  locale: Locale,
) => {
  const text = (key: TextKey) => tx(AREA_GRID_TEXT[key], locale)
  const cm = (value: number) => withUnit(value, 'cm', locale)
  const cm2 = (value: number) => withUnit(value, 'cm²', locale)
  const { area, perimeter } = measureShape(mode, state)
  const areaHint = (target: number) =>
    fill(text(area < target ? 'areaLow' : 'areaHigh'), {
      area: cm2(area),
      diff: cm2(Math.abs(target - area)),
    })

  if (isChallengeMet(mode, challenge, state))
    return state.drag === null ? '' : text('release')
  if (challenge.kind === 'perimeter')
    return fill(
      text(perimeter < challenge.perimeter ? 'perimeterLow' : 'perimeterHigh'),
      {
        perimeter: cm(perimeter),
        diff: cm(Math.abs(challenge.perimeter - perimeter)),
      },
    )
  if (challenge.kind === 'base')
    return state.width === challenge.base
      ? areaHint(challenge.area)
      : fill(text('baseOff'), {
          base: cm(challenge.base),
          width: cm(state.width),
        })
  if (challenge.kind === 'both') {
    if (area === challenge.area)
      return fill(text('perimeterOff'), { perimeter: cm(perimeter) })
    if (perimeter === challenge.perimeter)
      return fill(text(mode === 'compose' ? 'areaOffCompose' : 'areaOff'), {
        area: cm2(area),
      })
    return areaHint(challenge.area)
  }
  if (challenge.kind === 'area') return areaHint(challenge.area)

  const kept = state.kept
  if (kept === null)
    return area === challenge.area
      ? fill(text('twinRelease'), { area: cm2(area) })
      : `${text('twinFirst')} ${areaHint(challenge.area)}`
  if (kept.width === state.width && kept.height === state.height)
    return fill(text('twinKept'), {
      width: kept.width,
      height: kept.height,
      perimeter: cm(rectanglePerimeter(kept)),
    })
  if (kept.width === state.height && kept.height === state.width)
    return fill(text('twinTurned'), {
      perimeter: cm(rectanglePerimeter(kept)),
    })
  return `${fill(text('twinSecond'), { area: cm2(challenge.area) })} ${areaHint(challenge.area)}`
}

/** The sentence that says why the challenge is met, with the pupil's own numbers. */
export const gridDoneText = (
  mode: AreaGridMode,
  challenge: GridChallenge,
  state: AreaGridState,
  locale: Locale,
) => {
  const text = (key: TextKey) => tx(AREA_GRID_TEXT[key], locale)
  const cm = (value: number) => withUnit(value, 'cm', locale)
  const cm2 = (value: number) => withUnit(value, 'cm²', locale)
  const { width, height } = state
  const { area, perimeter } = measureShape(mode, state)
  const values = { width, height, area: cm2(area), perimeter: cm(perimeter) }

  if (mode === 'triangle')
    return fill(text('doneTriangle'), { ...values, whole: cm2(width * height) })
  if (mode === 'compose') {
    const [first, second] = cutPieces(state, state.cut)
    return fill(
      text(challenge.kind === 'both' ? 'doneComposeBoth' : 'doneCompose'),
      {
        ...values,
        first: first.width * first.height,
        second: second.width * second.height,
      },
    )
  }
  if (challenge.kind === 'twin')
    return fill(text('doneTwin'), {
      area: cm2(area),
      first: cm(state.kept ? rectanglePerimeter(state.kept) : perimeter),
      second: cm(perimeter),
    })
  if (challenge.kind === 'perimeter')
    return fill(text('doneRectanglePerimeter'), values)
  if (challenge.kind === 'both') return fill(text('doneRectangleBoth'), values)
  return fill(text('doneRectangleArea'), {
    ...values,
    rows: countNoun(height, text('rowOne'), text('rowMany')),
    squares: countNoun(width, text('squareOne'), text('squareMany')),
  })
}

/** The counting idea in words: rows of squares, half a rectangle, two pieces added. */
export const gridReading = (
  mode: AreaGridMode,
  state: AreaGridState,
  locale: Locale,
) => {
  const text = (key: TextKey) => tx(AREA_GRID_TEXT[key], locale)
  const cm2 = (value: number) => withUnit(value, 'cm²', locale)
  const squares = (count: number) =>
    countNoun(count, text('squareOne'), text('squareMany'))
  const { width, height } = state
  const { area, perimeter } = measureShape(mode, state)

  if (mode === 'triangle')
    return fill(text('readTriangle'), {
      total: squares(width * height),
      whole: width * height,
      area: cm2(area),
    })
  if (mode === 'compose') {
    const [first, second] = cutPieces(state, state.cut)
    return fill(text('readCompose'), {
      pieceFirst: cm2(first.width * first.height),
      pieceSecond: cm2(second.width * second.height),
      first: first.width * first.height,
      second: second.width * second.height,
      area: cm2(area),
    })
  }
  return fill(text('readRectangle'), {
    rows: countNoun(height, text('rowOne'), text('rowMany')),
    squares: squares(width),
    width,
    height,
    total: squares(area),
    area: cm2(area),
    perimeter: withUnit(perimeter, 'cm', locale),
  })
}

/** The numbers that change, each with the calculation that gives it. */
export const gridStats = (
  mode: AreaGridMode,
  state: AreaGridState,
  locale: Locale,
): StatItem[] => {
  const text = (key: TextKey) => tx(AREA_GRID_TEXT[key], locale)
  const cm = (value: number) => withUnit(value, 'cm', locale)
  const cm2 = (value: number) => withUnit(value, 'cm²', locale)
  const { width, height } = state
  const { area, perimeter } = measureShape(mode, state)

  if (mode === 'triangle')
    return [
      {
        id: 'whole',
        label: text('wholeRectangle'),
        value: cm2(width * height),
        hint: `${width} × ${height}`,
      },
      {
        id: 'area',
        label: text('triangleRule'),
        value: cm2(area),
        hint: `(${width} × ${height}) ÷ 2`,
        tone: 'accent',
      },
    ]
  if (mode === 'compose') {
    const [first, second] = cutPieces(state, state.cut)
    return [
      {
        id: 'first',
        label: text('pieceFirst'),
        value: cm2(first.width * first.height),
        hint: `${first.width} × ${first.height}`,
      },
      {
        id: 'second',
        label: text('pieceSecond'),
        value: cm2(second.width * second.height),
        hint: `${second.width} × ${second.height}`,
      },
      {
        id: 'area',
        label: text('totalArea'),
        value: cm2(area),
        hint: `${first.width * first.height} + ${second.width * second.height}`,
        tone: 'accent',
      },
      {
        id: 'perimeter',
        label: text('perimeter'),
        value: cm(perimeter),
        hint: lShapeSides(state).join(' + '),
      },
    ]
  }
  const isSquare = width === height
  const long = Math.max(width, height)
  const short = Math.min(width, height)
  return [
    {
      id: 'count',
      label: text('countRule'),
      value: `${height} × ${width}`,
      hint: countNoun(area, text('squareOne'), text('squareMany')),
    },
    {
      id: 'area',
      label: text(isSquare ? 'areaSquareRule' : 'areaRule'),
      value: cm2(area),
      hint: `${long} × ${short}`,
      tone: 'accent',
    },
    {
      id: 'perimeter',
      label: text(isSquare ? 'perimeterSquareRule' : 'perimeterRule'),
      value: cm(perimeter),
      hint: isSquare ? `4 × ${width}` : `2 × (${long} + ${short})`,
    },
  ]
}

export const initialAreaGrid = (mode: AreaGridMode): AreaGridState => ({
  ...GRID_STARTS[mode],
  mission: 0,
  cut: 'vertical',
  kept: null,
  drag: null,
})

/** The next challenge starts from the same small shape, so none is met by leftovers. */
export const nextGridMission = (
  state: AreaGridState,
  mode: AreaGridMode,
): AreaGridState => ({
  ...initialAreaGrid(mode),
  mission: state.mission + 1,
  cut: state.cut,
})

/**
 * Everything the area lab draws, for one mode, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildAreaGrid = (
  spec: LabSpecOf<'area-grid'>,
  state: AreaGridState,
  locale: Locale,
  update: (change: (current: AreaGridState) => AreaGridState) => void,
): AreaGridView => {
  const mode = spec.mode
  const text = (key: TextKey) => tx(AREA_GRID_TEXT[key], locale)
  const challenge = challengeAt(mode, state.mission)
  const { area } = measureShape(mode, state)
  const isMet = isChallengeMet(mode, challenge, state)
  // The verdict waits for the finger to lift: the strip above must not change
  // height, and push the drawing, in the middle of a drag.
  const isDone = isMet && state.drag === null
  const names = {
    width: state.width,
    height: state.height,
    area: withUnit(area, 'cm²', locale),
  }

  return {
    viewBox: `0 0 ${GRID_VIEW_WIDTH} ${GRID_VIEW_HEIGHT}`,
    caption: fill(
      text(
        mode === 'triangle'
          ? 'captionTriangle'
          : mode === 'compose'
            ? 'captionCompose'
            : 'captionRectangle',
      ),
      names,
    ),
    cells: gridCells(mode, state, state.cut),
    shapes: gridShapes(mode, state, isMet),
    cut: mode === 'compose' ? cutLine(state, state.cut) : null,
    labels: gridLabels(mode, state, locale),
    handles: handlesOf(mode).map((id) => {
      const corner = handleCorner(state, id)
      return {
        id,
        left: percent(gridX(corner.x), GRID_VIEW_WIDTH),
        top: percent(gridY(corner.y), GRID_VIEW_HEIGHT),
        label: fill(
          text(
            id === 'stem'
              ? 'handleStem'
              : id === 'foot'
                ? 'handleFoot'
                : 'handleCorner',
          ),
          names,
        ),
        onGrab: (pointer: GridPointer) => {
          const grip = gripOf(pointer)
          pointer.currentTarget.setPointerCapture(pointer.pointerId)
          update((current) => grabHandle(current, id, grip))
        },
        onDrag: (pointer: GridPointer) => {
          const { clientX, clientY } = pointer
          update((current) => dragHandle(current, id, clientX, clientY))
        },
        onRelease: () => update((current) => releaseHandle(current, mode)),
        onKey: (event: GridKey) => {
          const step = GRID_KEY_STEPS[event.key]
          if (!step) return
          event.preventDefault()
          update((current) => stepHandle(current, mode, id, step.x, step.y))
        },
      }
    }),
    cutChoice:
      mode === 'compose'
        ? {
            label: text('cutLabel'),
            options: GRID_CUTS.map((cut) => ({
              value: cut,
              label: text(cut === 'vertical' ? 'cutVertical' : 'cutHorizontal'),
            })),
            value: state.cut,
            onChange: (next: string[]) =>
              update((current) => ({
                ...current,
                cut: pickedValue(next, current.cut, GRID_CUTS),
              })),
          }
        : null,
    steppers: GRID_STEPPERS[mode].map((item) => {
      const corner = handleCorner(state, item.handle)
      const bounds = handleBounds(state, item.handle)
      const isAcross = item.axis === 'x'
      const value = isAcross ? corner.x : corner.y
      const step = (amount: number) => () =>
        update((current) =>
          stepHandle(
            current,
            mode,
            item.handle,
            isAcross ? amount : 0,
            isAcross ? 0 : amount,
          ),
        )
      return {
        id: item.id,
        label: text(item.label),
        display: withUnit(value, 'cm', locale),
        canDecrease: value > (isAcross ? bounds.minX : bounds.minY),
        canIncrease: value < (isAcross ? bounds.maxX : bounds.maxY),
        onDecrease: step(-1),
        onIncrease: step(1),
      }
    }),
    mission: {
      text: gridAsk(mode, challenge, locale),
      doneText: gridDoneText(mode, challenge, state, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update((current) => nextGridMission(current, mode)),
    },
    hint: gridHint(mode, challenge, state, locale),
    stats: gridStats(mode, state, locale),
    reading: gridReading(mode, state, locale),
  }
}
