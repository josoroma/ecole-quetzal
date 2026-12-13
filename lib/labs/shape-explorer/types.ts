import type { PointerEvent } from 'react'

import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'
import type { SHAPE_EXPLORER_TEXT } from '@/lib/labs/shape-explorer/constants'
import type { LabSpecOf } from '@/lib/labs/types'

export type ShapeFamily = LabSpecOf<'shape-explorer'>['family']

export type ShapeTextKey = keyof typeof SHAPE_EXPLORER_TEXT

/** A point of the grid (whole numbers, y going down) or of the drawing. */
export type Point = { x: number; y: number }

export type Size = { width: number; height: number }

/** Where the drawing sits on screen, as `getBoundingClientRect` reports it. */
export type ScreenBox = {
  left: number
  top: number
  width: number
  height: number
}

export type TriangleSides = 'quelconque' | 'isocele' | 'equilateral'

export type TriangleName =
  | 'quelconque'
  | 'isocele'
  | 'equilateral'
  | 'rectangle'
  | 'rectangle-isocele'
  | 'aplati'

export type QuadFamily =
  'carre' | 'rectangle' | 'losange' | 'parallelogramme' | 'trapeze'

export type QuadName = QuadFamily | 'quelconque' | 'croise' | 'aplati'

/** A triangle read from its vertices. Side `i` joins vertex `i` to the next one. */
export type TriangleShape = {
  isFlat: boolean
  lengths: number[]
  /** Sides of equal length, as lists of side numbers. */
  equalGroups: number[][]
  /** The vertex that carries the right angle. */
  rightAt: number | null
  sides: TriangleSides
  name: TriangleName
}

/** A quadrilateral read from its vertices, taken in order around the figure. */
export type QuadShape = {
  lengths: number[]
  /** Side 0 parallel to side 2, side 1 parallel to side 3. */
  parallel: [boolean, boolean]
  equalGroups: number[][]
  /** The vertices that carry a right angle. */
  rightAngles: number[]
  name: QuadName
}

export type TriangleMission = {
  id: string
  text: L10n
  /** `isocele` also accepts three equal sides. */
  sides?: TriangleSides
  isRight?: boolean
  /** `sides`: no side along the grid. `legs`: the right angle is not along the grid. */
  tilt?: 'sides' | 'legs'
  start?: Point[]
}

export type QuadMission = {
  id: string
  text: L10n
  family: QuadFamily
  /** The most specific name must be the family itself: a square is refused as a rectangle. */
  isStrict?: boolean
  /** No side along the grid. */
  isTilted?: boolean
}

export type CircleMission = {
  id: string
  text: L10n
  done: L10n
  radius?: number
  /** The angle AOB to reach, in degrees, on either side of A. */
  chord?: number
}

export type ShapeExplorerState = {
  /** Which challenge of the list is on screen. */
  mission: number
  /** Grid points: the vertices of the polygon, or the point A of the circle. */
  vertices: Point[]
  /** Circle only: the angle AOB, in degrees. */
  chord: number
  /** The point the buttons move. */
  selected: number
  /** The point under the finger. */
  grabbed: number | null
}

export type ShapeLine = {
  key: string
  x1: number
  y1: number
  x2: number
  y2: number
}

export type ShapeSegment = ShapeLine & {
  tone: string
  width: number
}

export type ShapeLabel = {
  key: string
  x: number
  y: number
  text: string
}

export type ShapeMark = {
  key: string
  path: string
}

export type ShapeHandle = {
  key: string
  letter: string
  x: number
  y: number
  /** Where the letter is written. */
  label: Point
  isSelected: boolean
  isGrabbed: boolean
  ariaLabel: string
  onSelect: () => void
}

export type ShapeLegendItem = {
  key: string
  swatch: string
  text: string
}

export type ShapeStepper = {
  id: string
  label: string
  display: string
  canDecrease: boolean
  canIncrease: boolean
  onDecrease: () => void
  onIncrease: () => void
}

/** What the pointer does to the points, in viewBox coordinates. */
export type ShapeDrag = {
  /** True when the point is close to a handle, so the drag starts. */
  onGrab: (point: Point) => boolean
  onMove: (point: Point) => void
  onRelease: () => void
}

export type ShapePointer = {
  onPointerDown: (event: PointerEvent<SVGSVGElement>) => void
  onPointerMove: (event: PointerEvent<SVGSVGElement>) => void
  onPointerUp: (event: PointerEvent<SVGSVGElement>) => void
  onPointerCancel: (event: PointerEvent<SVGSVGElement>) => void
}

/** The challenge strip, before its button is bound. */
export type ShapeMission = {
  text: string
  doneText: string
  isDone: boolean
  nextLabel: string
}

/** The drawing itself: everything inside the SVG. */
export type ShapeFigure = {
  viewBox: string
  gridLines: ShapeLine[]
  outline: { points: string; tone: string } | null
  circle: { cx: number; cy: number; r: number } | null
  centre: { x: number; y: number; label: Point } | null
  segments: ShapeSegment[]
  lengths: ShapeLabel[]
  ticks: ShapeMark[]
  rightMarks: ShapeMark[]
  handles: ShapeHandle[]
}

export type ShapeExplorerView = {
  size: Size
  figure: ShapeFigure
  /** Colour key under the drawing; null for a family that has none. */
  legend: ShapeLegendItem[] | null
  drag: ShapeDrag
  picker: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  steppers: ShapeStepper[]
  mission: ShapeMission & { onNext: () => void }
  stats: StatItem[]
  reading: string
}

export type ShapeExplorerFigureProps = {
  figure: ShapeFigure
  pointer: ShapePointer
}

/** What a family adds to the common drawing: its figure, texts and numbers. */
export type ShapeParts = {
  figure: Omit<ShapeFigure, 'viewBox' | 'gridLines' | 'handles'>
  legend: ShapeLegendItem[] | null
  mission: ShapeMission
  stats: StatItem[]
  reading: string
}
