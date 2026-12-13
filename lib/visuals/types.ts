import type { Locale } from '@/lib/i18n/types'
import type { Visual } from '@/lib/visuals/schema'

export type VisualOf<Kind extends Visual['kind']> = Extract<
  Visual,
  { kind: Kind }
>

export type VisualViewProps = {
  visual: Visual
  locale: Locale
  className?: string
}

export type FractionVisualProps = {
  numerator: number
  denominator: number
  shape?: 'disque' | 'barre'
  /** Fill class of the coloured parts. */
  tone?: string
  className?: string
}

export type NumberLineVisualProps = {
  visual: VisualOf<'number-line'>
  locale: Locale
}

export type GridVisualProps = {
  rows: number
  cols: number
  filled: number
  className?: string
}

export type AngleVisualProps = {
  degrees: number
  label?: string
  className?: string
}

export type ClockVisualProps = {
  hour: number
  minute: number
  className?: string
}

export type RectangleVisualProps = {
  visual: VisualOf<'rectangle'>
  locale: Locale
}

export type CubesVisualProps = {
  length: number
  width: number
  height: number
  className?: string
}

export type PolygonVisualProps = {
  shape: VisualOf<'polygon'>['shape']
  className?: string
}

export type BarsVisualProps = {
  visual: VisualOf<'bars'>
  locale: Locale
}

export type SentenceVisualProps = {
  visual: VisualOf<'sentence'>
  locale: Locale
}

export type ConjugationVisualProps = {
  visual: VisualOf<'conjugation'>
  locale: Locale
}

export type TimelineVisualProps = {
  visual: VisualOf<'timeline'>
  locale: Locale
}

export type TableVisualProps = {
  visual: VisualOf<'table'>
  locale: Locale
}

/** A wedge of a fraction disc or a cell of a fraction bar. */
export type FractionPart = {
  key: string
  path: string
  isFilled: boolean
}

export type FractionWhole = {
  key: string
  x: number
  y: number
  parts: FractionPart[]
}

export type FractionLayout = {
  width: number
  height: number
  wholes: FractionWhole[]
}

export type LineTick = {
  key: string
  x: number
  isMajor: boolean
  label: string
}

export type LineMark = {
  key: string
  x: number
  label: string
}

export type Point = {
  x: number
  y: number
}

export type CubeFace = {
  key: string
  points: string
  face: 'top' | 'left' | 'right'
}

export type BarView = {
  key: string
  x: number
  y: number
  width: number
  height: number
  label: string
  value: string
}

export type AxisTick = {
  key: string
  y: number
  label: string
}
