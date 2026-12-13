import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  CHORD_MAX,
  CHORD_MIN,
  CHORD_STEP,
  CIRCLE_CENTRE,
  CIRCLE_LETTERS,
  CIRCLE_MISSIONS,
  CIRCLE_START,
  EQUILATERAL_TOLERANCE,
  EXACT,
  GRID_MARGIN,
  GRID_STEP,
  GRID_STEPS,
  HANDLE_GRAB_RADIUS,
  LABEL_PADDING,
  LENGTH_OFFSET,
  LETTER_OFFSET,
  MAX_RADIUS,
  MIN_RADIUS,
  QUAD_FAMILIES,
  QUAD_MISSIONS,
  QUAD_NAMES,
  QUAD_START,
  RIGHT_MARK_SIZE,
  SHAPE_EXPLORER_TEXT,
  SHAPE_LETTERS,
  SHAPE_SIZE,
  SHAPE_TONES,
  TICK_GAP,
  TICK_HALF,
  TRIANGLE_MISSIONS,
  TRIANGLE_NAMES,
  TRIANGLE_START,
} from '@/lib/labs/shape-explorer/constants'
import type {
  CircleMission,
  Point,
  QuadFamily,
  QuadMission,
  QuadName,
  QuadShape,
  ScreenBox,
  ShapeExplorerState,
  ShapeExplorerView,
  ShapeFamily,
  ShapeHandle,
  ShapeLine,
  ShapeParts,
  ShapeStepper,
  ShapeTextKey,
  Size,
  TriangleMission,
  TriangleName,
  TriangleShape,
  TriangleSides,
} from '@/lib/labs/shape-explorer/types'
import type { LabSpecOf } from '@/lib/labs/types'

const round = (value: number) => Math.round(value * 100) / 100

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const sub = (left: Point, right: Point): Point => ({
  x: left.x - right.x,
  y: left.y - right.y,
})

const dot = (left: Point, right: Point) => left.x * right.x + left.y * right.y

const cross = (left: Point, right: Point) => left.x * right.y - left.y * right.x

const unit = (vector: Point): Point => {
  const length = Math.hypot(vector.x, vector.y)
  return length === 0
    ? { x: 0, y: -1 }
    : { x: vector.x / length, y: vector.y / length }
}

const shift = (from: Point, direction: Point, by: number): Point => ({
  x: from.x + direction.x * by,
  y: from.y + direction.y * by,
})

const middle = (left: Point, right: Point): Point => ({
  x: (left.x + right.x) / 2,
  y: (left.y + right.y) / 2,
})

const centroid = (points: Point[]): Point => ({
  x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
  y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
})

const within = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value))

/** Keeps a letter or a number inside the drawing. */
const labelSpot = (point: Point): Point => ({
  x: round(within(point.x, LABEL_PADDING, SHAPE_SIZE.width - LABEL_PADDING)),
  y: round(within(point.y, LABEL_PADDING, SHAPE_SIZE.height - LABEL_PADDING)),
})

const place = (point: Point) => `${round(point.x)} ${round(point.y)}`

/**
 * A pointer position on screen as a point of the viewBox. The drawing keeps
 * its proportions and is centred in its box, like the SVG default.
 */
export const toViewBoxPoint = (
  client: Point,
  box: ScreenBox,
  size: Size,
): Point => {
  const scale = Math.min(box.width / size.width, box.height / size.height) || 1
  return {
    x: (client.x - box.left - (box.width - size.width * scale) / 2) / scale,
    y: (client.y - box.top - (box.height - size.height * scale) / 2) / scale,
  }
}

/** A grid point in the drawing. */
export const toScreen = (node: Point): Point => ({
  x: GRID_MARGIN + node.x * GRID_STEP,
  y: GRID_MARGIN + node.y * GRID_STEP,
})

/** The grid point nearest to a point of the drawing, kept on the grid. */
export const snapToGrid = (point: Point): Point => ({
  x: within(Math.round((point.x - GRID_MARGIN) / GRID_STEP), 0, GRID_STEPS),
  y: within(Math.round((point.y - GRID_MARGIN) / GRID_STEP), 0, GRID_STEPS),
})

export const distance = (left: Point, right: Point) =>
  Math.hypot(left.x - right.x, left.y - right.y)

/** Two lengths are equal when they differ by less than `tolerance` of the longer one. */
export const sameLength = (left: number, right: number, tolerance = EXACT) =>
  Math.abs(left - right) <= tolerance * Math.max(left, right)

export const isPerpendicular = (left: Point, right: Point, tolerance = EXACT) =>
  Math.abs(dot(left, right)) <=
  tolerance * Math.hypot(left.x, left.y) * Math.hypot(right.x, right.y)

export const isParallel = (left: Point, right: Point, tolerance = EXACT) =>
  Math.abs(cross(left, right)) <=
  tolerance * Math.hypot(left.x, left.y) * Math.hypot(right.x, right.y)

/** Side `i` joins vertex `i` to the next one, the last side closes the figure. */
export const sideLengths = (vertices: Point[]) =>
  vertices.map((vertex, index) =>
    distance(vertex, vertices[(index + 1) % vertices.length]),
  )

/** The sides that share a length, as lists of side numbers. A side alone is left out. */
export const equalGroups = (lengths: number[], tolerance = EXACT) => {
  const groups: number[][] = []
  lengths.forEach((length, index) => {
    const group = groups.find((members) =>
      sameLength(lengths[members[0]], length, tolerance),
    )
    if (group) group.push(index)
    else groups.push([index])
  })
  return groups.filter((group) => group.length > 1)
}

const triangleName = (sides: TriangleSides, isRight: boolean): TriangleName => {
  if (sides === 'equilateral') return 'equilateral'
  if (isRight) return sides === 'isocele' ? 'rectangle-isocele' : 'rectangle'
  return sides
}

/**
 * Names a triangle from its three vertices. Equal sides and the right angle
 * are tested exactly; only "equilateral" has a tolerance, because no triangle
 * on a square grid has three equal sides.
 */
export const classifyTriangle = (vertices: Point[]): TriangleShape => {
  const lengths = sideLengths(vertices)
  const isFlat = isParallel(
    sub(vertices[1], vertices[0]),
    sub(vertices[2], vertices[0]),
  )
  if (isFlat)
    return {
      isFlat,
      lengths,
      equalGroups: [],
      rightAt: null,
      sides: 'quelconque',
      name: 'aplati',
    }
  const corner = vertices.findIndex((vertex, index) =>
    isPerpendicular(
      sub(vertices[(index + 1) % 3], vertex),
      sub(vertices[(index + 2) % 3], vertex),
    ),
  )
  const isAlmostEqual = sameLength(
    Math.max(...lengths),
    Math.min(...lengths),
    EQUILATERAL_TOLERANCE,
  )
  const groups = isAlmostEqual ? [[0, 1, 2]] : equalGroups(lengths)
  const sides: TriangleSides = isAlmostEqual
    ? 'equilateral'
    : groups.length > 0
      ? 'isocele'
      : 'quelconque'
  return {
    isFlat,
    lengths,
    equalGroups: groups,
    rightAt: corner < 0 ? null : corner,
    sides,
    name: triangleName(sides, corner >= 0),
  }
}

const turnOf = (from: Point, to: Point, target: Point) =>
  Math.sign(cross(sub(to, from), sub(target, from)))

/** True when the segments [pq] and [rs] cut each other. */
const cuts = (p: Point, q: Point, r: Point, s: Point) =>
  turnOf(p, q, r) * turnOf(p, q, s) < 0 && turnOf(r, s, p) * turnOf(r, s, q) < 0

const quadName = (
  parallel: [boolean, boolean],
  groups: number[][],
  rightAngles: number[],
): QuadName => {
  const hasFourRightAngles = rightAngles.length === 4
  const hasFourEqualSides = groups.some((group) => group.length === 4)
  if (hasFourRightAngles && hasFourEqualSides) return 'carre'
  if (hasFourRightAngles) return 'rectangle'
  if (hasFourEqualSides) return 'losange'
  if (parallel[0] && parallel[1]) return 'parallelogramme'
  return parallel[0] || parallel[1] ? 'trapeze' : 'quelconque'
}

/**
 * Names a quadrilateral from its four vertices taken in order: the most
 * specific name wins (a square is not called a rectangle). Three vertices in
 * line or two sides that cross give no quadrilateral to name.
 */
export const classifyQuad = (vertices: Point[]): QuadShape => {
  const lengths = sideLengths(vertices)
  const sides = vertices.map((vertex, index) =>
    sub(vertices[(index + 1) % 4], vertex),
  )
  const broken = (name: QuadName): QuadShape => ({
    lengths,
    parallel: [false, false],
    equalGroups: [],
    rightAngles: [],
    name,
  })
  if (sides.some((side, index) => isParallel(sides[(index + 3) % 4], side)))
    return broken('aplati')
  const [a, b, c, d] = vertices
  if (cuts(a, b, c, d) || cuts(b, c, d, a)) return broken('croise')
  const parallel: [boolean, boolean] = [
    isParallel(sides[0], sides[2]),
    isParallel(sides[1], sides[3]),
  ]
  const groups = equalGroups(lengths)
  const rightAngles = sides
    .map((_side, index) => index)
    .filter((index) => isPerpendicular(sides[(index + 3) % 4], sides[index]))
  return {
    lengths,
    parallel,
    equalGroups: groups,
    rightAngles,
    name: quadName(parallel, groups, rightAngles),
  }
}

/** A square belongs to the rectangles, the rhombuses and the parallelograms. */
export const quadBelongs = (name: QuadName, family: QuadFamily) =>
  QUAD_FAMILIES[family].includes(name)

const isAlongGrid = (from: Point, to: Point) =>
  from.x === to.x || from.y === to.y

/** True when a side follows a line of the grid. */
export const hasGridSide = (vertices: Point[]) =>
  vertices.some((vertex, index) =>
    isAlongGrid(vertex, vertices[(index + 1) % vertices.length]),
  )

export const meetsTriangle = (mission: TriangleMission, vertices: Point[]) => {
  const shape = classifyTriangle(vertices)
  if (shape.isFlat) return false
  if (mission.sides === 'isocele' && shape.sides === 'quelconque') return false
  if (mission.sides === 'equilateral' && shape.sides !== 'equilateral')
    return false
  if (mission.sides === 'quelconque' && shape.sides !== 'quelconque')
    return false
  if (
    mission.isRight !== undefined &&
    mission.isRight !== (shape.rightAt !== null)
  )
    return false
  if (mission.tilt === 'sides' && hasGridSide(vertices)) return false
  return !(
    mission.tilt === 'legs' &&
    shape.rightAt !== null &&
    isAlongGrid(vertices[shape.rightAt], vertices[(shape.rightAt + 1) % 3])
  )
}

export const meetsQuad = (mission: QuadMission, vertices: Point[]) => {
  const { name } = classifyQuad(vertices)
  const isNamed = mission.isStrict
    ? name === mission.family
    : quadBelongs(name, mission.family)
  return isNamed && !(mission.isTilted && hasGridSide(vertices))
}

/** The radius of the circle through the grid point `a`, in squares. */
export const circleRadius = (a: Point) => distance(a, CIRCLE_CENTRE)

/** The length of the chord [AB] when the angle AOB is `chord` degrees. */
export const chordLength = (a: Point, chord: number) =>
  2 * circleRadius(a) * Math.sin((chord * Math.PI) / 360)

export const meetsCircle = (mission: CircleMission, a: Point, chord: number) =>
  (mission.radius === undefined ||
    sameLength(circleRadius(a), mission.radius)) &&
  (mission.chord === undefined ||
    chord === mission.chord ||
    chord === 360 - mission.chord)

/** Where B is drawn: A turned around the centre by `chord` degrees. */
export const chordPoint = (a: Point, chord: number): Point => {
  const centre = toScreen(CIRCLE_CENTRE)
  const arm = sub(toScreen(a), centre)
  const radians = (chord * Math.PI) / 180
  return {
    x: round(centre.x + arm.x * Math.cos(radians) - arm.y * Math.sin(radians)),
    y: round(centre.y + arm.x * Math.sin(radians) + arm.y * Math.cos(radians)),
  }
}

export const clampChord = (chord: number) => within(chord, CHORD_MIN, CHORD_MAX)

/** The angle AOB that puts B under a finger, in steps of 5°. */
export const chordFromPoint = (point: Point, a: Point) => {
  const centre = toScreen(CIRCLE_CENTRE)
  const bearing = (target: Point) =>
    (Math.atan2(target.y - centre.y, target.x - centre.x) * 180) / Math.PI
  const turn = (((bearing(point) - bearing(toScreen(a))) % 360) + 360) % 360
  return clampChord(Math.round(turn / CHORD_STEP) * CHORD_STEP)
}

/** Where the points a finger can take are drawn. */
export const handlePoints = (
  family: ShapeFamily,
  state: ShapeExplorerState,
): Point[] =>
  family === 'cercle'
    ? [toScreen(state.vertices[0]), chordPoint(state.vertices[0], state.chord)]
    : state.vertices.map(toScreen)

/** The handle a finger at `point` takes: the nearest one within reach. */
export const nearestHandle = (
  handles: Point[],
  point: Point,
  reach = HANDLE_GRAB_RADIUS,
) => {
  const [nearest] = handles
    .map((handle, index) => ({ index, gap: distance(handle, point) }))
    .filter((handle) => handle.gap <= reach)
    .sort((left, right) => left.gap - right.gap)
  return nearest ? nearest.index : null
}

/**
 * A point may go to a grid point that is free. On the circle, A must also
 * stay at a distance that keeps the circle inside the drawing.
 */
export const canPlace = (
  family: ShapeFamily,
  vertices: Point[],
  index: number,
  target: Point,
) => {
  const isOnGrid =
    target.x >= 0 &&
    target.x <= GRID_STEPS &&
    target.y >= 0 &&
    target.y <= GRID_STEPS
  if (!isOnGrid) return false
  if (family === 'cercle') {
    const radius = circleRadius(target)
    return radius >= MIN_RADIUS && radius <= MAX_RADIUS
  }
  return vertices.every(
    (vertex, other) =>
      other === index || vertex.x !== target.x || vertex.y !== target.y,
  )
}

export const moveHandle = (
  family: ShapeFamily,
  state: ShapeExplorerState,
  index: number,
  target: Point,
): ShapeExplorerState => {
  const vertex = state.vertices[index]
  if (!vertex || (vertex.x === target.x && vertex.y === target.y)) return state
  if (!canPlace(family, state.vertices, index, target)) return state
  return {
    ...state,
    vertices: state.vertices.map((current, other) =>
      other === index ? target : current,
    ),
  }
}

export const turnChord = (
  state: ShapeExplorerState,
  chord: number,
): ShapeExplorerState => {
  const next = clampChord(chord)
  return next === state.chord ? state : { ...state, chord: next }
}

/** The held point follows the finger: to the nearest grid point, or around the circle. */
export const dragHandle = (
  family: ShapeFamily,
  state: ShapeExplorerState,
  point: Point,
): ShapeExplorerState => {
  if (state.grabbed === null) return state
  if (family === 'cercle' && state.grabbed === 1)
    return turnChord(state, chordFromPoint(point, state.vertices[0]))
  return moveHandle(family, state, state.grabbed, snapToGrid(point))
}

/** Small strokes across the middle of a side: sides with the same count are equal. */
export const tickPath = (from: Point, to: Point, count: number) => {
  const along = unit(sub(to, from))
  const across = { x: -along.y, y: along.x }
  const centre = middle(from, to)
  return Array.from({ length: count }, (_unused, index) => {
    const spot = shift(centre, along, (index - (count - 1) / 2) * TICK_GAP)
    return `M${place(shift(spot, across, TICK_HALF))}L${place(shift(spot, across, -TICK_HALF))}`
  }).join('')
}

/** The small square in a right angle, between the two sides that leave `corner`. */
export const rightMarkPath = (corner: Point, before: Point, after: Point) => {
  const first = shift(corner, unit(sub(before, corner)), RIGHT_MARK_SIZE)
  const second = shift(corner, unit(sub(after, corner)), RIGHT_MARK_SIZE)
  const far = {
    x: first.x + second.x - corner.x,
    y: first.y + second.y - corner.y,
  }
  return `M${place(first)}L${place(far)}L${place(second)}`
}

export const gridLines = (): ShapeLine[] =>
  Array.from({ length: GRID_STEPS + 1 }, (_unused, index) => {
    const at = GRID_MARGIN + index * GRID_STEP
    const end = GRID_MARGIN + GRID_STEPS * GRID_STEP
    return [
      { key: `v${index}`, x1: at, y1: GRID_MARGIN, x2: at, y2: end },
      { key: `h${index}`, x1: GRID_MARGIN, y1: at, x2: end, y2: at },
    ]
  }).flat()

const startOf = (
  family: ShapeFamily,
  mission: number,
): Pick<ShapeExplorerState, 'vertices' | 'chord'> => {
  if (family === 'cercle')
    return { vertices: [CIRCLE_START.a], chord: CIRCLE_START.chord }
  if (family === 'quadrilateres')
    return { vertices: QUAD_START, chord: CIRCLE_START.chord }
  return {
    vertices:
      TRIANGLE_MISSIONS[mission % TRIANGLE_MISSIONS.length].start ??
      TRIANGLE_START,
    chord: CIRCLE_START.chord,
  }
}

export const initialShapeExplorer = (
  spec: LabSpecOf<'shape-explorer'>,
): ShapeExplorerState => ({
  mission: 0,
  ...startOf(spec.family, 0),
  selected: 0,
  grabbed: null,
})

/** Each challenge starts from a figure that does not meet it yet. */
export const nextShapeMission = (
  family: ShapeFamily,
  state: ShapeExplorerState,
): ShapeExplorerState => ({
  mission: state.mission + 1,
  ...startOf(family, state.mission + 1),
  selected: 0,
  grabbed: null,
})

const lengthText = (length: number, locale: Locale) =>
  formatNumber(round(length), locale)

const lengthList = (lengths: number[], locale: Locale) =>
  tx(
    lengths
      .map((length) => lengthText(length, locale))
      .join(SHAPE_EXPLORER_TEXT.separator[locale]),
    locale,
  )

const withHint = (ask: string, hint: string) =>
  hint === '' ? ask : `${ask} ${hint}`

/** The sides, their lengths and the marks of a polygon drawn on the grid. */
const polygonFigure = (
  vertices: Point[],
  groups: number[][],
  rightAngles: number[],
  tones: string[],
  isBroken: boolean,
  locale: Locale,
): ShapeParts['figure'] => {
  const points = vertices.map(toScreen)
  const count = points.length
  const heart = centroid(points)
  return {
    outline: {
      points: points.map(place).join(' '),
      tone: isBroken ? SHAPE_TONES.brokenFill : SHAPE_TONES.fill,
    },
    circle: null,
    centre: null,
    segments: points.map((point, index) => {
      const next = points[(index + 1) % count]
      return {
        key: `s${index}`,
        x1: point.x,
        y1: point.y,
        x2: next.x,
        y2: next.y,
        tone: tones[index] ?? SHAPE_TONES.side,
        width: 3,
      }
    }),
    lengths: points.map((point, index) => {
      const next = points[(index + 1) % count]
      const centre = middle(point, next)
      const along = unit(sub(next, point))
      const across = { x: -along.y, y: along.x }
      const side = dot(across, sub(centre, heart)) >= 0 ? 1 : -1
      const spot = labelSpot(shift(centre, across, side * LENGTH_OFFSET))
      return {
        key: `n${index}`,
        x: spot.x,
        y: spot.y,
        text: lengthText(
          distance(vertices[index], vertices[(index + 1) % count]),
          locale,
        ),
      }
    }),
    ticks: groups.flatMap((group, order) =>
      group.map((side) => ({
        key: `t${side}`,
        path: tickPath(points[side], points[(side + 1) % count], order + 1),
      })),
    ),
    rightMarks: rightAngles.map((index) => ({
      key: `r${index}`,
      path: rightMarkPath(
        points[index],
        points[(index + count - 1) % count],
        points[(index + 1) % count],
      ),
    })),
  }
}

/** "[AC]" for the side that joins two vertices, letters in order. */
const sideName = (
  side: number,
  count: number,
  text: (key: ShapeTextKey) => string,
) => {
  const [a, b] = [SHAPE_LETTERS[side], SHAPE_LETTERS[(side + 1) % count]].sort()
  return fill(text('side'), { a, b })
}

const triangleHint = (
  mission: TriangleMission,
  shape: TriangleShape,
  locale: Locale,
  text: (key: ShapeTextKey) => string,
) => {
  if (shape.isFlat) return text('hintFlat')
  const lengths = fill(text('hintLengths'), {
    lengths: lengthList(shape.lengths, locale),
  })
  if (mission.sides === 'isocele' && shape.sides === 'quelconque')
    return lengths
  if (mission.sides === 'equilateral' && shape.sides !== 'equilateral')
    return lengths
  if (mission.sides === 'quelconque' && shape.sides !== 'quelconque')
    return text('hintStillEqual')
  if (mission.isRight === true && shape.rightAt === null)
    return text('hintNoRight')
  if (mission.isRight === false && shape.rightAt !== null)
    return text('hintStillRight')
  if (mission.tilt === 'sides') return text('hintTilt')
  return mission.tilt === 'legs' ? text('hintLegs') : ''
}

const triangleParts = (
  state: ShapeExplorerState,
  locale: Locale,
  text: (key: ShapeTextKey) => string,
): ShapeParts => {
  const mission = TRIANGLE_MISSIONS[state.mission % TRIANGLE_MISSIONS.length]
  const shape = classifyTriangle(state.vertices)
  const isHeld = state.grabbed !== null
  const isDone = !isHeld && meetsTriangle(mission, state.vertices)
  const name = tx(TRIANGLE_NAMES[shape.name].name, locale)
  const corner = shape.rightAt === null ? null : SHAPE_LETTERS[shape.rightAt]
  const [pair] = shape.equalGroups
  const equalText =
    shape.sides === 'equilateral'
      ? fill(text('equalThree'), { lengths: lengthList(shape.lengths, locale) })
      : pair
        ? fill(text('equalTwo'), {
            a: sideName(pair[0], 3, text),
            b: sideName(pair[1], 3, text),
          })
        : ''
  const cornerText =
    corner === null ? '' : fill(text('rightAtDone'), { letter: corner })
  const equalCount =
    shape.sides === 'equilateral' ? '3' : pair ? '2' : text('none')
  return {
    figure: polygonFigure(
      state.vertices,
      shape.equalGroups,
      shape.rightAt === null ? [] : [shape.rightAt],
      [],
      shape.isFlat,
      locale,
    ),
    legend: null,
    mission: {
      text: withHint(
        tx(mission.text, locale),
        isHeld || isDone ? '' : triangleHint(mission, shape, locale, text),
      ),
      doneText: withHint(
        withHint(fill(text('triangleDone'), { name }), equalText),
        cornerText,
      ),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
    },
    stats: [
      { id: 'name', label: text('name'), value: name, tone: 'accent' },
      {
        id: 'equal',
        label: text('equalSides'),
        value: equalCount,
        hint: shape.sides === 'equilateral' ? text('almost') : undefined,
      },
      {
        id: 'right',
        label: text('rightAngle'),
        value:
          corner === null
            ? text('none')
            : fill(text('rightAt'), { letter: corner }),
      },
    ],
    reading: tx(TRIANGLE_NAMES[shape.name].reading, locale),
  }
}

const quadHint = (
  mission: QuadMission,
  vertices: Point[],
  shape: QuadShape,
  locale: Locale,
  text: (key: ShapeTextKey) => string,
) => {
  if (shape.name === 'croise') return text('hintCrossed')
  if (shape.name === 'aplati') return text('hintQuadFlat')
  const pairs = shape.parallel.filter(Boolean).length
  if (quadBelongs(shape.name, mission.family)) {
    if (mission.isStrict && shape.name !== mission.family)
      return fill(text('hintStillSpecial'), {
        name: tx(QUAD_NAMES[shape.name].name, locale),
      })
    return mission.isTilted && hasGridSide(vertices) ? text('hintTilt') : ''
  }
  if (mission.family === 'trapeze')
    return text(pairs === 2 ? 'hintOnePair' : 'hintNoParallel')
  if (mission.family === 'parallelogramme')
    return fill(text('hintParallelCount'), { count: pairs })
  if (mission.family === 'losange')
    return fill(text('hintLengths'), {
      lengths: lengthList(shape.lengths, locale),
    })
  if (mission.family === 'carre' && shape.name === 'rectangle')
    return text('hintSquareSides')
  if (mission.family === 'carre' && shape.name === 'losange')
    return text('hintSquareAngles')
  return fill(text('hintRightCount'), { count: shape.rightAngles.length })
}

const quadParts = (
  state: ShapeExplorerState,
  locale: Locale,
  text: (key: ShapeTextKey) => string,
): ShapeParts => {
  const mission = QUAD_MISSIONS[state.mission % QUAD_MISSIONS.length]
  const shape = classifyQuad(state.vertices)
  const isHeld = state.grabbed !== null
  const isDone = !isHeld && meetsQuad(mission, state.vertices)
  const name = tx(QUAD_NAMES[shape.name].name, locale)
  const pairs = shape.parallel.filter(Boolean).length
  const [first, second] = shape.parallel
  const firstTone = first ? SHAPE_TONES.firstPair : SHAPE_TONES.side
  const secondTone = second ? SHAPE_TONES.secondPair : SHAPE_TONES.side
  const lineName = (a: string, b: string) => fill(text('side'), { a, b })
  const legend = [
    {
      key: 'first',
      isShown: first,
      swatch: SHAPE_TONES.firstSwatch,
      text: fill(text('parallelLegend'), {
        a: lineName('A', 'B').replace(/[[\]]/g, ''),
        b: lineName('D', 'C').replace(/[[\]]/g, ''),
      }),
    },
    {
      key: 'second',
      isShown: second,
      swatch: SHAPE_TONES.secondSwatch,
      text: fill(text('parallelLegend'), {
        a: lineName('B', 'C').replace(/[[\]]/g, ''),
        b: lineName('A', 'D').replace(/[[\]]/g, ''),
      }),
    },
  ]
  return {
    figure: polygonFigure(
      state.vertices,
      shape.equalGroups,
      shape.rightAngles,
      [firstTone, secondTone, firstTone, secondTone],
      shape.name === 'croise' || shape.name === 'aplati',
      locale,
    ),
    legend: legend
      .filter((item) => item.isShown)
      .map((item) => ({ key: item.key, swatch: item.swatch, text: item.text })),
    mission: {
      text: withHint(
        tx(mission.text, locale),
        isHeld || isDone
          ? ''
          : quadHint(mission, state.vertices, shape, locale, text),
      ),
      doneText:
        shape.name === 'carre' && mission.family === 'rectangle'
          ? text('squareAsRectangle')
          : fill(text('quadDone'), { name }),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
    },
    stats: [
      { id: 'name', label: text('name'), value: name, tone: 'accent' },
      {
        id: 'parallel',
        label: text('parallels'),
        value: text(
          pairs === 2 ? 'twoPairs' : pairs === 1 ? 'onePair' : 'none',
        ),
      },
      {
        id: 'equal',
        label: text('equalSides'),
        value:
          shape.equalGroups.length === 0
            ? text('none')
            : shape.equalGroups
                .map((group) => group.length)
                .join(SHAPE_EXPLORER_TEXT.and[locale]),
      },
      {
        id: 'right',
        label: text('rightAngles'),
        value: `${shape.rightAngles.length}`,
      },
    ],
    reading: tx(QUAD_NAMES[shape.name].reading, locale),
  }
}

const circleHint = (
  mission: CircleMission,
  a: Point,
  chord: number,
  locale: Locale,
  text: (key: ShapeTextKey) => string,
) => {
  const radius = lengthText(circleRadius(a), locale)
  if (
    mission.radius !== undefined &&
    !sameLength(circleRadius(a), mission.radius)
  )
    return fill(text('hintRadius'), { radius })
  return mission.chord === 180
    ? text('hintThrough')
    : fill(text('hintChord'), {
        chord: lengthText(chordLength(a, chord), locale),
        radius,
      })
}

const circleParts = (
  state: ShapeExplorerState,
  locale: Locale,
  text: (key: ShapeTextKey) => string,
): ShapeParts => {
  const mission = CIRCLE_MISSIONS[state.mission % CIRCLE_MISSIONS.length]
  const [a] = state.vertices
  const centre = toScreen(CIRCLE_CENTRE)
  const start = toScreen(a)
  const end = chordPoint(a, state.chord)
  const opposite = { x: 2 * centre.x - start.x, y: 2 * centre.y - start.y }
  const radius = circleRadius(a)
  const arm = unit(sub(start, centre))
  const isHeld = state.grabbed !== null
  const isDone = !isHeld && meetsCircle(mission, a, state.chord)
  const isDiameter = state.chord === 180
  return {
    figure: {
      outline: null,
      circle: { cx: centre.x, cy: centre.y, r: round(radius * GRID_STEP) },
      centre: {
        x: centre.x,
        y: centre.y,
        label: labelSpot(shift(centre, { x: -arm.y, y: arm.x }, 15)),
      },
      segments: [
        {
          key: 'diameter',
          x1: start.x,
          y1: start.y,
          x2: opposite.x,
          y2: opposite.y,
          tone: SHAPE_TONES.diameter,
          width: 9,
        },
        {
          key: 'chord',
          x1: start.x,
          y1: start.y,
          x2: end.x,
          y2: end.y,
          tone: SHAPE_TONES.chord,
          width: 3.5,
        },
        {
          key: 'radius',
          x1: centre.x,
          y1: centre.y,
          x2: start.x,
          y2: start.y,
          tone: SHAPE_TONES.radius,
          width: 3.5,
        },
      ],
      lengths: [],
      ticks: [],
      rightMarks: [],
    },
    legend: [
      {
        key: 'radius',
        swatch: SHAPE_TONES.radiusSwatch,
        text: text('legendRadius'),
      },
      {
        key: 'diameter',
        swatch: SHAPE_TONES.diameterSwatch,
        text: text('legendDiameter'),
      },
      {
        key: 'chord',
        swatch: SHAPE_TONES.chordSwatch,
        text: text('legendChord'),
      },
    ],
    mission: {
      text: withHint(
        tx(mission.text, locale),
        isHeld || isDone
          ? ''
          : circleHint(mission, a, state.chord, locale, text),
      ),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
    },
    stats: [
      {
        id: 'radius',
        label: text('radius'),
        value: lengthText(radius, locale),
        hint: text('squares'),
        tone: 'accent',
      },
      {
        id: 'diameter',
        label: text('diameter'),
        value: lengthText(2 * radius, locale),
        hint: text('twice'),
      },
      {
        id: 'chord',
        label: text('chord'),
        value: lengthText(chordLength(a, state.chord), locale),
        hint: text(isDiameter ? 'isDiameter' : 'squares'),
        tone: isDiameter ? 'good' : 'default',
      },
    ] satisfies StatItem[],
    reading: text(isDiameter ? 'readDiameter' : 'readCircle'),
  }
}

const shapeSteppers = (
  family: ShapeFamily,
  state: ShapeExplorerState,
  letters: string[],
  text: (key: ShapeTextKey) => string,
  update: (change: (current: ShapeExplorerState) => ShapeExplorerState) => void,
): ShapeStepper[] => {
  const index = state.selected
  const vertex = state.vertices[index]
  if (!vertex)
    return [
      {
        id: 'turn',
        label: text('turn'),
        display: `${state.chord}°`,
        canDecrease: state.chord > CHORD_MIN,
        canIncrease: state.chord < CHORD_MAX,
        onDecrease: () =>
          update((current) => turnChord(current, current.chord - CHORD_STEP)),
        onIncrease: () =>
          update((current) => turnChord(current, current.chord + CHORD_STEP)),
      },
    ]
  const along = (
    id: string,
    key: ShapeTextKey,
    display: string,
    back: Point,
    forth: Point,
  ): ShapeStepper => ({
    id,
    label: fill(text(key), { letter: letters[index] }),
    display,
    canDecrease: canPlace(family, state.vertices, index, back),
    canIncrease: canPlace(family, state.vertices, index, forth),
    onDecrease: () =>
      update((current) => moveHandle(family, current, index, back)),
    onIncrease: () =>
      update((current) => moveHandle(family, current, index, forth)),
  })
  return [
    along(
      'x',
      'moveX',
      `${vertex.x}`,
      { x: vertex.x - 1, y: vertex.y },
      { x: vertex.x + 1, y: vertex.y },
    ),
    // Rows are counted from the bottom, as on squared paper: "+" goes up.
    along(
      'y',
      'moveY',
      `${GRID_STEPS - vertex.y}`,
      { x: vertex.x, y: vertex.y + 1 },
      { x: vertex.x, y: vertex.y - 1 },
    ),
  ]
}

/**
 * Everything the shape lab draws, for one family, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildShapeExplorer = (
  spec: LabSpecOf<'shape-explorer'>,
  state: ShapeExplorerState,
  locale: Locale,
  update: (change: (current: ShapeExplorerState) => ShapeExplorerState) => void,
): ShapeExplorerView => {
  const text = (key: ShapeTextKey) => tx(SHAPE_EXPLORER_TEXT[key], locale)
  const { family } = spec
  const letters =
    family === 'cercle'
      ? CIRCLE_LETTERS
      : SHAPE_LETTERS.slice(0, state.vertices.length)
  const parts =
    family === 'triangles'
      ? triangleParts(state, locale, text)
      : family === 'quadrilateres'
        ? quadParts(state, locale, text)
        : circleParts(state, locale, text)
  const points = handlePoints(family, state)
  const origin =
    family === 'cercle' ? toScreen(CIRCLE_CENTRE) : centroid(points)
  const handles: ShapeHandle[] = points.map((point, index) => ({
    key: letters[index],
    letter: letters[index],
    x: point.x,
    y: point.y,
    label: labelSpot(shift(point, unit(sub(point, origin)), LETTER_OFFSET)),
    isSelected: state.selected === index,
    isGrabbed: state.grabbed === index,
    ariaLabel: fill(text('handle'), { letter: letters[index] }),
    onSelect: () =>
      update((current) =>
        current.selected === index ? current : { ...current, selected: index },
      ),
  }))

  return {
    size: SHAPE_SIZE,
    figure: {
      viewBox: `0 0 ${SHAPE_SIZE.width} ${SHAPE_SIZE.height}`,
      gridLines: gridLines(),
      ...parts.figure,
      handles,
    },
    legend: parts.legend,
    drag: {
      onGrab: (point) => {
        const index = nearestHandle(points, point)
        if (index === null) return false
        update((current) => ({ ...current, grabbed: index, selected: index }))
        return true
      },
      onMove: (point) =>
        update((current) => dragHandle(family, current, point)),
      onRelease: () =>
        update((current) =>
          current.grabbed === null ? current : { ...current, grabbed: null },
        ),
    },
    picker: {
      label: text('picker'),
      options: letters.map((letter) => ({ value: letter, label: letter })),
      value: letters[state.selected] ?? letters[0],
      onChange: (next) =>
        update((current) => {
          const selected = letters.indexOf(
            pickedValue(next, letters[current.selected] ?? letters[0], letters),
          )
          return selected === current.selected
            ? current
            : { ...current, selected }
        }),
    },
    steppers: shapeSteppers(family, state, letters, text, update),
    mission: {
      ...parts.mission,
      onNext: () => update((current) => nextShapeMission(family, current)),
    },
    stats: parts.stats,
    reading: parts.reading,
  }
}
