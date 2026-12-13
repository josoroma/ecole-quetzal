import { describe, expect, it, vi } from 'vitest'

import {
  GRID_COLS,
  GRID_ROWS,
  GRID_VIEW_HEIGHT,
  GRID_VIEW_WIDTH,
} from '@/lib/labs/area-grid/constants'
import type {
  AreaGridMode,
  AreaGridState,
  AreaGridView,
  GridShape,
} from '@/lib/labs/area-grid/types'
import {
  buildAreaGrid,
  challengesOf,
  countNoun,
  cutPieces,
  dragHandle,
  grabHandle,
  gridCells,
  gridHint,
  handleBounds,
  initialAreaGrid,
  isChallengeMet,
  lShapeSides,
  measureShape,
  moveHandle,
  nextGridMission,
  releaseHandle,
  stepHandle,
  withUnit,
} from '@/lib/labs/area-grid/utils'

const MODES: AreaGridMode[] = ['rectangle', 'triangle', 'compose']

/** Every shape the handles can make in a mode. */
const everyShape = (mode: AreaGridMode): GridShape[] => {
  const shapes: GridShape[] = []
  for (let width = 1; width <= GRID_COLS; width += 1)
    for (let height = 1; height <= GRID_ROWS; height += 1) {
      if (mode !== 'compose') {
        shapes.push({ width, height, stem: 1, foot: 1 })
        continue
      }
      for (let stem = 1; stem < width; stem += 1)
        for (let foot = 1; foot < height; foot += 1)
          shapes.push({ width, height, stem, foot })
    }
  return shapes
}

const withShape = (mode: AreaGridMode, mission: number, shape: GridShape) => ({
  ...initialAreaGrid(mode),
  ...shape,
  mission,
})

/** Builds the view, lets the test use one handler, and returns the state it leaves. */
const act = (
  mode: AreaGridMode,
  state: AreaGridState,
  apply: (view: AreaGridView) => void,
) => {
  let next = state
  apply(
    buildAreaGrid({ id: 'area-grid', mode }, state, 'fr', (change) => {
      next = change(next)
    }),
  )
  return next
}

const numbersOf = (points: string) =>
  points.split(' ').map((pair) => pair.split(',').map(Number))

describe('area-grid: the measures', () => {
  it('counts a rectangle as rows of squares and measures its outline', () => {
    const shape = { width: 6, height: 4, stem: 1, foot: 1 }
    expect(measureShape('rectangle', shape)).toEqual({
      area: 24,
      perimeter: 20,
    })
    const rows = gridCells('rectangle', shape, 'vertical')
    expect(rows.filter((cell) => cell.tone === 'row')).toHaveLength(6)
    expect(rows.filter((cell) => cell.tone !== 'empty')).toHaveLength(24)
  })

  it('gives a right triangle half the area of its rectangle', () => {
    for (const shape of everyShape('triangle'))
      expect(measureShape('triangle', shape).area * 2).toBe(
        measureShape('rectangle', shape).area,
      )
    expect(
      measureShape('triangle', { width: 3, height: 5, stem: 1, foot: 1 }).area,
    ).toBe(7.5)
  })

  it('finds the same area for an L-shape whichever way it is cut', () => {
    for (const shape of everyShape('compose')) {
      const { area, perimeter } = measureShape('compose', shape)
      for (const cut of ['vertical', 'horizontal'] as const) {
        const [first, second] = cutPieces(shape, cut)
        expect(first.width * first.height + second.width * second.height).toBe(
          area,
        )
      }
      expect(lShapeSides(shape).reduce((sum, side) => sum + side, 0)).toBe(
        perimeter,
      )
    }
    const cells = gridCells(
      'compose',
      { width: 6, height: 5, stem: 2, foot: 2 },
      'horizontal',
    )
    expect(cells.filter((cell) => cell.tone === 'first')).toHaveLength(6)
    expect(cells.filter((cell) => cell.tone === 'second')).toHaveLength(12)
  })

  it('writes measures and counts for a reader', () => {
    expect(withUnit(7.5, 'cm²', 'fr')).toBe('7,5 cm²')
    expect(countNoun(1, 'rangée', 'rangées')).toBe('1 rangée')
    expect(countNoun(4, 'fila', 'filas')).toBe('4 filas')
  })
})

describe('area-grid: the challenges', () => {
  it('can all be met on the grid, and none is met by the starting shape', () => {
    for (const mode of MODES)
      challengesOf(mode).forEach((challenge, mission) => {
        expect(
          isChallengeMet(mode, challenge, {
            ...initialAreaGrid(mode),
            mission,
          }),
        ).toBe(false)
        const answers = everyShape(mode).filter((shape) =>
          challenge.kind === 'twin'
            ? shape.width * shape.height === challenge.area
            : isChallengeMet(mode, challenge, withShape(mode, mission, shape)),
        )
        expect(answers.length).toBeGreaterThan(0)
        if (challenge.kind === 'twin')
          expect(
            new Set(answers.map((shape) => shape.width + shape.height)).size,
          ).toBeGreaterThan(1)
      })
  })

  it('starts the next challenge from the small shape and keeps the cut', () => {
    const state = {
      ...withShape('compose', 0, { width: 9, height: 7, stem: 4, foot: 3 }),
      cut: 'horizontal' as const,
    }
    expect(nextGridMission(state, 'compose')).toEqual({
      ...initialAreaGrid('compose'),
      mission: 1,
      cut: 'horizontal',
    })
  })

  it('says which measure is off, and by how much', () => {
    const [area] = challengesOf('rectangle')
    const low = withShape('rectangle', 0, {
      width: 5,
      height: 2,
      stem: 1,
      foot: 1,
    })
    expect(gridHint('rectangle', area, low, 'fr')).toContain('il manque 2')
    expect(gridHint('rectangle', area, { ...low, height: 3 }, 'es')).toContain(
      'sobran 3',
    )
    // Area 20 and perimeter 18 wanted: 10 × 2 has the area, 6 × 3 the perimeter.
    const both = challengesOf('rectangle')[4]
    expect(
      gridHint('rectangle', both, { ...low, width: 10, mission: 4 }, 'fr'),
    ).toContain('L’aire est bonne')
    expect(
      gridHint(
        'rectangle',
        both,
        { ...low, width: 6, height: 3, mission: 4 },
        'fr',
      ),
    ).toContain('Le périmètre est bon')
    // A triangle with a set base: the base comes first.
    const base = challengesOf('triangle')[3]
    expect(gridHint('triangle', base, { ...low, mission: 3 }, 'fr')).toContain(
      'La base doit mesurer 8',
    )
  })

  it('asks for two rectangles with one area and two perimeters', () => {
    const mission = 3
    const twin = challengesOf('rectangle')[mission]
    expect(twin).toEqual({ kind: 'twin', area: 12 })
    const start = { ...initialAreaGrid('rectangle'), mission }

    // Under the finger nothing is kept; letting go keeps the first rectangle.
    const held = dragHandle(
      grabHandle(start, 'corner', { clientX: 0, clientY: 0, cell: 20 }),
      'corner',
      20,
      -20,
    )
    expect([held.width, held.height, held.kept]).toEqual([4, 3, null])
    expect(gridHint('rectangle', twin, held, 'fr')).toContain('Lâche')
    const first = releaseHandle(held, 'rectangle')
    expect(first.kept).toEqual({ width: 4, height: 3 })
    expect(first.drag).toBeNull()
    expect(isChallengeMet('rectangle', twin, first)).toBe(false)

    // The same rectangle turned has the same perimeter.
    const turned = moveHandle(first, 'corner', 3, 4)
    expect(isChallengeMet('rectangle', twin, turned)).toBe(false)
    expect(gridHint('rectangle', twin, turned, 'fr')).toContain('tourné')

    const second = moveHandle(first, 'corner', 6, 2)
    expect(isChallengeMet('rectangle', twin, second)).toBe(true)
    const view = buildAreaGrid(
      { id: 'area-grid', mode: 'rectangle' },
      second,
      'fr',
      () => {},
    )
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.doneText).toContain('14 cm et 16 cm')
    expect(view.shapes.map((shape) => shape.tone)).toEqual([
      'outlineMet',
      'ghost',
    ])

    // With a stepper there is no finger to lift: the rectangle is kept at once.
    const stepped = stepHandle(
      { ...start, width: 5, height: 2 },
      'rectangle',
      'corner',
      1,
      0,
    )
    expect(stepped.kept).toEqual({ width: 6, height: 2 })
  })
})

describe('area-grid: the handles', () => {
  it('keeps the corner on the grid and the L-shape an L', () => {
    const rectangle = initialAreaGrid('rectangle')
    expect(moveHandle(rectangle, 'corner', 40, -3)).toMatchObject({
      width: GRID_COLS,
      height: 1,
    })
    expect(moveHandle(rectangle, 'corner', 3, 2)).toBe(rectangle)

    const shape = initialAreaGrid('compose')
    expect(moveHandle(shape, 'stem', 99, 0)).toMatchObject({
      stem: shape.width - 1,
      height: shape.foot + 1,
    })
    expect(moveHandle(shape, 'foot', 0, 99)).toMatchObject({
      width: shape.stem + 1,
      foot: shape.height - 1,
    })
    for (const candidate of everyShape('compose'))
      for (const id of ['stem', 'foot'] as const) {
        const bounds = handleBounds(candidate, id)
        expect(bounds.minX).toBeLessThanOrEqual(bounds.maxX)
        expect(bounds.minY).toBeLessThanOrEqual(bounds.maxY)
      }
  })

  it('follows the finger in whole squares from where it landed', () => {
    const start = initialAreaGrid('rectangle')
    expect(dragHandle(start, 'corner', 500, 500)).toBe(start)

    const grabbed = grabHandle(start, 'corner', {
      clientX: 100,
      clientY: 200,
      cell: 20,
    })
    expect(dragHandle(grabbed, 'corner', 109, 195)).toBe(grabbed)
    expect(dragHandle(grabbed, 'corner', 161, 161)).toMatchObject({
      width: 6,
      height: 4,
    })
    expect(dragHandle(grabbed, 'corner', 5000, -5000)).toMatchObject({
      width: GRID_COLS,
      height: GRID_ROWS,
    })
    expect(dragHandle(grabbed, 'stem', 161, 161)).toBe(grabbed)
    expect(releaseHandle(start, 'rectangle')).toBe(start)
  })

  it('binds pointer, keyboard and stepper moves to the state', () => {
    const start = initialAreaGrid('rectangle')
    const capture = vi.fn()
    const pointer = (clientX: number, clientY: number) => ({
      clientX,
      clientY,
      pointerId: 7,
      currentTarget: {
        setPointerCapture: capture,
        // Drawn at twice its natural size: one square is 52 pixels.
        parentElement: {
          getBoundingClientRect: () => ({ width: GRID_VIEW_WIDTH * 2 }),
        },
      },
    })
    const grabbed = act('rectangle', start, (view) =>
      view.handles[0].onGrab(pointer(300, 300)),
    )
    expect(capture).toHaveBeenCalledWith(7)
    expect(grabbed.drag?.cell).toBe(52)
    const dragged = act('rectangle', grabbed, (view) =>
      view.handles[0].onDrag(pointer(300 + 104, 300 - 52)),
    )
    expect([dragged.width, dragged.height]).toEqual([5, 3])
    const released = act('rectangle', dragged, (view) =>
      view.handles[0].onRelease(),
    )
    expect(released.drag).toBeNull()

    const prevent = vi.fn()
    const raised = act('rectangle', start, (view) =>
      view.handles[0].onKey({ key: 'ArrowUp', preventDefault: prevent }),
    )
    expect(raised.height).toBe(start.height + 1)
    expect(prevent).toHaveBeenCalledTimes(1)
    expect(
      act('rectangle', start, (view) =>
        view.handles[0].onKey({ key: 'a', preventDefault: prevent }),
      ),
    ).toBe(start)

    const wider = act('rectangle', start, (view) =>
      view.steppers[0].onIncrease(),
    )
    expect(wider.width).toBe(start.width + 1)
    const cut = act('compose', initialAreaGrid('compose'), (view) =>
      view.cutChoice?.onChange(['horizontal']),
    )
    expect(cut.cut).toBe('horizontal')
  })
})

describe('area-grid: the drawing', () => {
  it('keeps every shape, label and handle inside the viewBox', () => {
    for (const mode of MODES)
      for (const shape of everyShape(mode)) {
        const view = buildAreaGrid(
          { id: 'area-grid', mode },
          { ...withShape(mode, 0, shape), kept: { width: 12, height: 8 } },
          'fr',
          () => {},
        )
        for (const drawn of view.shapes)
          for (const [x, y] of numbersOf(drawn.points)) {
            expect(x).toBeGreaterThanOrEqual(0)
            expect(x).toBeLessThanOrEqual(GRID_VIEW_WIDTH)
            expect(y).toBeGreaterThanOrEqual(0)
            expect(y).toBeLessThanOrEqual(GRID_VIEW_HEIGHT)
          }
        for (const label of view.labels) {
          // A character of the 12px mono face is about 7.3 units wide.
          const reach = label.text.length * 7.3
          const left =
            label.anchor === 'end' ? label.x - reach : label.x - reach / 2
          expect(left).toBeGreaterThanOrEqual(0)
          expect(left + reach).toBeLessThanOrEqual(GRID_VIEW_WIDTH)
          expect(label.y).toBeGreaterThan(10)
          expect(label.y).toBeLessThan(GRID_VIEW_HEIGHT - 4)
        }
        for (const handle of view.handles) {
          expect(Number.parseFloat(handle.left)).toBeGreaterThan(0)
          expect(Number.parseFloat(handle.left)).toBeLessThan(100)
          expect(Number.parseFloat(handle.top)).toBeGreaterThan(0)
          expect(Number.parseFloat(handle.top)).toBeLessThan(100)
        }
      }
    const cells = gridCells(
      'rectangle',
      initialAreaGrid('rectangle'),
      'vertical',
    )
    expect(cells).toHaveLength(GRID_COLS * GRID_ROWS)
    expect(new Set(cells.map((cell) => cell.key)).size).toBe(cells.length)
  })

  it('leaves no gap in a sentence, in French or in Spanish', () => {
    for (const mode of MODES)
      for (const locale of ['fr', 'es'] as const)
        challengesOf(mode).forEach((_challenge, mission) => {
          for (const shape of everyShape(mode).filter(
            (_shape, index) => index % 7 === 0,
          )) {
            const view = buildAreaGrid(
              { id: 'area-grid', mode },
              withShape(mode, mission, shape),
              locale,
              () => {},
            )
            const sentences = [
              view.caption,
              view.mission.text,
              view.mission.doneText,
              view.hint,
              view.reading,
              ...view.handles.map((handle) => handle.label),
              ...view.stats.map((stat) => `${stat.label} ${stat.value}`),
            ]
            for (const sentence of sentences) {
              expect(sentence).not.toMatch(/[{}]|undefined|NaN/)
            }
            expect(view.mission.text.length).toBeGreaterThan(10)
            expect(view.mission.isDone || view.hint.length > 10).toBe(true)
          }
        })
  })

  it('shows the counting before the formula', () => {
    const view = buildAreaGrid(
      { id: 'area-grid', mode: 'rectangle' },
      withShape('rectangle', 1, { width: 6, height: 4, stem: 1, foot: 1 }),
      'fr',
      () => {},
    )
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.doneText).toContain('4 rangées de 6 carreaux')
    expect(view.reading).toContain('4 × 6 = 24 carreaux')
    expect(view.stats.map((stat) => [stat.value, stat.hint])).toEqual([
      ['4 × 6', '24 carreaux'],
      ['24 cm²', '6 × 4'],
      ['20 cm', '2 × (6 + 4)'],
    ])
    const triangle = buildAreaGrid(
      { id: 'area-grid', mode: 'triangle' },
      withShape('triangle', 0, { width: 4, height: 3, stem: 1, foot: 1 }),
      'es',
      () => {},
    )
    expect(triangle.mission.isDone).toBe(true)
    expect(triangle.reading).toContain('12 ÷ 2 = 6 cm²')
  })
})
