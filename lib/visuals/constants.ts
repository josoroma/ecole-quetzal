/** Geometry shared by the small drawings. All in SVG user units. */
export const FRACTION_SIZE = 96
export const FRACTION_GAP = 12
export const FRACTION_RADIUS = 44

export const LINE_WIDTH = 520
export const LINE_HEIGHT = 96
export const LINE_PADDING = 28
export const LINE_Y = 44

export const GRID_CELL = 18

export const ANGLE_SIZE = 200
export const ANGLE_ARM = 78

export const CLOCK_SIZE = 160

export const CUBE_UNIT = 22

export const BARS_WIDTH = 440
export const BARS_HEIGHT = 220
export const BARS_PADDING = { top: 18, right: 12, bottom: 34, left: 40 }

export const POLYGON_SIZE = 180

/** Corner points of each named shape inside a 180 × 180 box. */
export const POLYGON_POINTS: Record<string, string> = {
  'triangle-equilateral': '90,24 162,149 18,149',
  'triangle-isocele': '90,18 140,156 40,156',
  'triangle-rectangle': '34,150 34,36 156,150',
  'triangle-quelconque': '26,146 70,34 162,124',
  carre: '38,38 142,38 142,142 38,142',
  rectangle: '20,52 160,52 160,128 20,128',
  losange: '90,18 150,90 90,162 30,90',
  parallelogramme: '52,52 164,52 128,128 16,128',
  trapeze: '58,52 122,52 162,128 18,128',
}

export const CLOCK_HOURS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export const RECT_UNIT = 22

/** Three tints of one colour give the cubes their volume. */
export const CUBE_FACE_STYLES: Record<'top' | 'left' | 'right', string> = {
  top: 'fill-maths/55',
  left: 'fill-maths/80',
  right: 'fill-maths',
}
