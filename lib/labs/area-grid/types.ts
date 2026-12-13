import type {
  ChoiceOption,
  StatItem,
  StepperFieldProps,
} from '@/lib/controls/types'
import type { LabSpecOf } from '@/lib/labs/types'

export type AreaGridMode = LabSpecOf<'area-grid'>['mode']

/** How the L-shape is cut into two rectangles. */
export type GridCut = 'vertical' | 'horizontal'

/** `corner` stretches the rectangle; `stem` and `foot` are the two corners of the L-shape. */
export type GridHandleId = 'corner' | 'stem' | 'foot'

/** A position counted in squares from the bottom-left corner of the grid, or in drawing units. */
export type GridPoint = { x: number; y: number }

export type GridSize = { width: number; height: number }

/**
 * Sides in squares. The L-shape is an upright `stem` squares wide and `height`
 * tall, standing on a foot `width` squares long and `foot` tall. The rectangle
 * and the triangle only use `width` and `height`.
 */
export type GridShape = GridSize & {
  stem: number
  foot: number
}

/** A rectangle placed on the grid, counted in squares from the bottom-left corner. */
export type GridPiece = GridPoint & GridSize

export type GridMeasures = { area: number; perimeter: number }

/** Where the finger landed on a handle, and the size of one square on screen, in pixels. */
export type GridGrip = {
  clientX: number
  clientY: number
  cell: number
}

export type GridBounds = {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

export type GridChallenge =
  | { kind: 'area'; area: number }
  | { kind: 'perimeter'; perimeter: number }
  | { kind: 'both'; area: number; perimeter: number }
  /** Two rectangles with this area and different perimeters. */
  | { kind: 'twin'; area: number }
  /** A triangle with a given base and area. */
  | { kind: 'base'; base: number; area: number }

export type AreaGridState = GridShape & {
  /** Which challenge of the list is on screen. */
  mission: number
  cut: GridCut
  /** The first rectangle of a `twin` challenge, left on the grid as a dotted outline. */
  kept: GridSize | null
  /** The handle under the finger, where the finger landed and the crossing the handle was on. */
  drag: (GridGrip & { handle: GridHandleId; corner: GridPoint }) | null
}

export type GridCellTone =
  'empty' | 'inside' | 'row' | 'frame' | 'first' | 'second'

export type GridShapeTone =
  | 'outline'
  | 'outlineMet'
  | 'ghost'
  | 'triangle'
  | 'triangleMet'
  | 'half'
  | 'corner'

export type GridCellView = {
  key: string
  x: number
  y: number
  tone: GridCellTone
}

export type GridShapeView = {
  key: string
  points: string
  tone: GridShapeTone
  isDashed: boolean
}

export type GridLabelView = {
  key: string
  x: number
  y: number
  text: string
  anchor: 'middle' | 'end'
}

/** What the lab reads from a pointer event on a handle. */
export type GridPointer = {
  clientX: number
  clientY: number
  pointerId: number
  currentTarget: {
    setPointerCapture: (pointerId: number) => void
    /** The box that holds the drawing: its width gives the scale of the grid on screen. */
    parentElement: {
      getBoundingClientRect: () => { width: number }
    } | null
  }
}

export type GridKey = {
  key: string
  preventDefault: () => void
}

export type GridHandleView = {
  id: GridHandleId
  /** Position inside the drawing box, as percentages. */
  left: string
  top: string
  label: string
  onGrab: (pointer: GridPointer) => void
  onDrag: (pointer: GridPointer) => void
  onRelease: () => void
  onKey: (event: GridKey) => void
}

export type GridStepperView = StepperFieldProps & { id: string }

/** One stepper of a mode: which handle it moves, and along which axis. */
export type GridStepperSpec<Label extends string = string> = {
  id: string
  handle: GridHandleId
  axis: 'x' | 'y'
  label: Label
}

export type AreaGridView = {
  viewBox: string
  /** What the drawing shows, for assistive tech. */
  caption: string
  cells: GridCellView[]
  shapes: GridShapeView[]
  /** The dotted line that cuts the L-shape in two. */
  cut: { x1: number; y1: number; x2: number; y2: number } | null
  labels: GridLabelView[]
  handles: GridHandleView[]
  cutChoice: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  } | null
  steppers: GridStepperView[]
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  /** What to look at while the challenge is not met. */
  hint: string
  stats: StatItem[]
  reading: string
}

export type AreaGridDrawingProps = {
  view: AreaGridView
}
