import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ANGLE_ARM,
  ANGLE_SIZE,
  BARS_HEIGHT,
  BARS_PADDING,
  BARS_WIDTH,
  CUBE_UNIT,
  FRACTION_GAP,
  FRACTION_RADIUS,
  FRACTION_SIZE,
  LINE_PADDING,
  LINE_WIDTH,
} from '@/lib/visuals/constants'
import type {
  AxisTick,
  BarView,
  CubeFace,
  FractionLayout,
  FractionPart,
  LineMark,
  LineTick,
  Point,
  VisualOf,
} from '@/lib/visuals/types'

const BAR_WIDTH = 240
const BAR_HEIGHT = 40
const BAR_GAP = 10

/** Rounds away the noise of decimal arithmetic (0.1 + 0.2). */
export const tidy = (value: number) => Math.round(value * 1e6) / 1e6

/** A point on a circle; 0° points right and angles turn anticlockwise. */
export const polar = (
  centerX: number,
  centerY: number,
  radius: number,
  degrees: number,
): Point => ({
  x: tidy(centerX + radius * Math.cos((degrees * Math.PI) / 180)),
  y: tidy(centerY - radius * Math.sin((degrees * Math.PI) / 180)),
})

const wedgePath = (index: number, denominator: number) => {
  const center = FRACTION_SIZE / 2
  if (denominator === 1)
    return `M ${center - FRACTION_RADIUS} ${center} a ${FRACTION_RADIUS} ${FRACTION_RADIUS} 0 1 0 ${FRACTION_RADIUS * 2} 0 a ${FRACTION_RADIUS} ${FRACTION_RADIUS} 0 1 0 ${-FRACTION_RADIUS * 2} 0 Z`
  const from = polar(
    center,
    center,
    FRACTION_RADIUS,
    90 - (index * 360) / denominator,
  )
  const to = polar(
    center,
    center,
    FRACTION_RADIUS,
    90 - ((index + 1) * 360) / denominator,
  )
  const isLarge = 360 / denominator > 180 ? 1 : 0
  return `M ${center} ${center} L ${from.x} ${from.y} A ${FRACTION_RADIUS} ${FRACTION_RADIUS} 0 ${isLarge} 1 ${to.x} ${to.y} Z`
}

const cellPath = (index: number, denominator: number) => {
  const width = BAR_WIDTH / denominator
  return `M ${tidy(index * width)} 0 h ${tidy(width)} v ${BAR_HEIGHT} h ${tidy(-width)} Z`
}

/**
 * The discs or bars that draw a fraction. A numerator above the denominator
 * adds wholes: 7/4 is one full disc and three quarters of a second one.
 */
export const fractionLayout = (
  numerator: number,
  denominator: number,
  shape: 'disque' | 'barre',
): FractionLayout => {
  const count = Math.max(1, Math.ceil(numerator / denominator))
  const wholes = Array.from({ length: count }, (_unused, whole) => {
    const parts: FractionPart[] = Array.from(
      { length: denominator },
      (_other, index) => ({
        key: `${whole}-${index}`,
        path:
          shape === 'disque'
            ? wedgePath(index, denominator)
            : cellPath(index, denominator),
        isFilled: whole * denominator + index < numerator,
      }),
    )
    return {
      key: `w${whole}`,
      x: shape === 'disque' ? whole * (FRACTION_SIZE + FRACTION_GAP) : 0,
      y: shape === 'disque' ? 0 : whole * (BAR_HEIGHT + BAR_GAP),
      parts,
    }
  })
  return shape === 'disque'
    ? {
        width: count * FRACTION_SIZE + (count - 1) * FRACTION_GAP,
        height: FRACTION_SIZE,
        wholes,
      }
    : {
        width: BAR_WIDTH,
        height: count * BAR_HEIGHT + (count - 1) * BAR_GAP,
        wholes,
      }
}

/** Where a value sits on a number line drawn from min to max. */
export const lineX = (value: number, min: number, max: number) =>
  tidy(
    LINE_PADDING +
      ((value - min) / (max - min)) * (LINE_WIDTH - 2 * LINE_PADDING),
  )

/** The value under a horizontal position, snapped to the nearest step. */
export const lineValue = (
  x: number,
  min: number,
  max: number,
  step: number,
) => {
  const raw =
    min + ((x - LINE_PADDING) / (LINE_WIDTH - 2 * LINE_PADDING)) * (max - min)
  const snapped = min + Math.round((raw - min) / step) * step
  return tidy(Math.min(max, Math.max(min, snapped)))
}

export const lineTicks = (
  min: number,
  max: number,
  step: number,
  labelEvery: number | undefined,
  locale: Locale,
): LineTick[] => {
  const count = Math.min(200, Math.round((max - min) / step))
  const every = labelEvery ?? Math.max(1, Math.ceil(count / 10))
  return Array.from({ length: count + 1 }, (_unused, index) => {
    const value = tidy(min + index * step)
    const isMajor = index % every === 0
    return {
      key: `t${index}`,
      x: lineX(value, min, max),
      isMajor,
      label: isMajor ? formatNumber(value, locale) : '',
    }
  })
}

export const lineMarks = (
  visual: VisualOf<'number-line'>,
  locale: Locale,
): LineMark[] =>
  (visual.marks ?? []).map((mark, index) => ({
    key: `m${index}`,
    x: lineX(mark.value, visual.min, visual.max),
    label: mark.label ?? formatNumber(mark.value, locale),
  }))

/** The arc that marks an angle at the centre of the drawing. */
export const angleArc = (degrees: number, radius: number) => {
  const center = ANGLE_SIZE / 2
  const from = polar(center, center, radius, 0)
  const to = polar(center, center, radius, degrees)
  const isLarge = degrees > 180 ? 1 : 0
  return `M ${from.x} ${from.y} A ${radius} ${radius} 0 ${isLarge} 0 ${to.x} ${to.y}`
}

export const angleArm = (degrees: number) =>
  polar(ANGLE_SIZE / 2, ANGLE_SIZE / 2, ANGLE_ARM, degrees)

/** The little square that marks a right angle. */
export const rightAngleMark = (size: number) => {
  const center = ANGLE_SIZE / 2
  return `M ${center + size} ${center} v ${-size} h ${-size}`
}

/** Angle names used at school, by size. */
export const angleKind = (degrees: number) => {
  if (degrees === 0) return 'nul'
  if (degrees < 90) return 'aigu'
  if (degrees === 90) return 'droit'
  if (degrees < 180) return 'obtus'
  if (degrees === 180) return 'plat'
  return 'rentrant'
}

/** Degrees of the two hands of a clock, clockwise from 12. */
export const clockAngles = (hour: number, minute: number) => ({
  hour: ((hour % 12) + minute / 60) * 30,
  minute: minute * 6,
})

const project = (x: number, y: number, z: number): Point => ({
  x: tidy((x - y) * CUBE_UNIT * 0.866),
  y: tidy((x + y) * CUBE_UNIT * 0.5 - z * CUBE_UNIT),
})

const facePoints = (corners: Point[]) =>
  corners.map((corner) => `${corner.x},${corner.y}`).join(' ')

/** The visible faces of a block of unit cubes, drawn in isometric view. */
export const cubeFaces = (
  length: number,
  width: number,
  height: number,
): CubeFace[] => {
  const faces: CubeFace[] = []
  for (let x = 0; x < length; x += 1)
    for (let y = 0; y < width; y += 1)
      faces.push({
        key: `t-${x}-${y}`,
        face: 'top',
        points: facePoints([
          project(x, y, height),
          project(x + 1, y, height),
          project(x + 1, y + 1, height),
          project(x, y + 1, height),
        ]),
      })
  for (let x = 0; x < length; x += 1)
    for (let z = 0; z < height; z += 1)
      faces.push({
        key: `l-${x}-${z}`,
        face: 'left',
        points: facePoints([
          project(x, width, z),
          project(x + 1, width, z),
          project(x + 1, width, z + 1),
          project(x, width, z + 1),
        ]),
      })
  for (let y = 0; y < width; y += 1)
    for (let z = 0; z < height; z += 1)
      faces.push({
        key: `r-${y}-${z}`,
        face: 'right',
        points: facePoints([
          project(length, y, z),
          project(length, y + 1, z),
          project(length, y + 1, z + 1),
          project(length, y, z + 1),
        ]),
      })
  return faces
}

/** The viewBox that holds a block of cubes with a little air around it. */
export const cubeViewBox = (length: number, width: number, height: number) => {
  const left = -width * CUBE_UNIT * 0.866 - 4
  const top = -height * CUBE_UNIT - 4
  const boxWidth = (length + width) * CUBE_UNIT * 0.866 + 8
  const boxHeight = (length + width) * CUBE_UNIT * 0.5 + height * CUBE_UNIT + 8
  return `${tidy(left)} ${tidy(top)} ${tidy(boxWidth)} ${tidy(boxHeight)}`
}

/** A round number just above the largest value: 37 → 40, 180 → 200. */
export const niceMax = (value: number) => {
  if (value <= 0) return 1
  const magnitude = 10 ** Math.floor(Math.log10(value))
  const scaled = value / magnitude
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10
  return tidy(step * magnitude)
}

export const barsAxis = (
  values: number[],
  locale: Locale,
): { top: number; ticks: AxisTick[] } => {
  const top = niceMax(Math.max(...values))
  const plot = BARS_HEIGHT - BARS_PADDING.top - BARS_PADDING.bottom
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((share) => ({
    key: `a${share}`,
    y: tidy(BARS_PADDING.top + plot * (1 - share)),
    label: formatNumber(tidy(top * share), locale),
  }))
  return { top, ticks }
}

export const barsLayout = (
  visual: VisualOf<'bars'>,
  locale: Locale,
): BarView[] => {
  const { top } = barsAxis(
    visual.data.map((item) => item.value),
    locale,
  )
  const plotWidth = BARS_WIDTH - BARS_PADDING.left - BARS_PADDING.right
  const plotHeight = BARS_HEIGHT - BARS_PADDING.top - BARS_PADDING.bottom
  const slot = plotWidth / visual.data.length
  return visual.data.map((item, index) => {
    const height = tidy((item.value / top) * plotHeight)
    return {
      key: `b${index}`,
      x: tidy(BARS_PADDING.left + index * slot + slot * 0.18),
      y: tidy(BARS_PADDING.top + plotHeight - height),
      width: tidy(slot * 0.64),
      height,
      label: tx(item.label, locale),
      value: formatNumber(item.value, locale),
    }
  })
}

/** Where a year sits on a timeline drawn across `width`, as a percentage. */
export const yearShare = (year: number, start: number, end: number) =>
  tidy(((year - start) / (end - start)) * 100)

/** The first `filled` cells of a grid, row by row. */
export const gridCells = (rows: number, cols: number, filled: number) =>
  Array.from({ length: rows * cols }, (_unused, index) => ({
    key: `c${index}`,
    row: Math.floor(index / cols),
    col: index % cols,
    isFilled: index < filled,
  }))
