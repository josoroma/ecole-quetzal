import type { Scene, ScenePart } from '@/lib/experiments/schema'
import type { Locale } from '@/lib/i18n/types'

/** The set-up drawing, or the result drawing. */
export type ScenePhase = 'avant' | 'apres'

export type ScenePartKind = ScenePart['kind']

export type ScenePartOf<Kind extends ScenePartKind> = Extract<
  ScenePart,
  { kind: Kind }
>

export type ScenePartProps<Kind extends ScenePartKind> = {
  part: ScenePartOf<Kind>
}

export type SceneLabelProps = {
  part: ScenePartOf<'label'>
  locale: Locale
}

export type ScenePartViewProps = {
  part: ScenePart
  locale: Locale
}

export type ExperimentSceneProps = {
  scene: Scene
  phase: ScenePhase
  locale: Locale
}

/** A part of the drawing with a stable React key. */
export type KeyedPart = {
  key: string
  part: ScenePart
}

export type SceneView = {
  parts: KeyedPart[]
  ground: Scene['ground']
  /** What the drawing shows, for readers who cannot see it. */
  description: string
}

export type Point = { x: number; y: number }

export type Segment = { x1: number; y1: number; x2: number; y2: number }

export type Dot = { cx: number; cy: number; r: number }

/** A horizontal band of liquid inside a container, as polygon points or a rect. */
export type LiquidBand = {
  ink: ScenePartOf<'glass'>['liquid']
  points: string
}

export type LiquidRect = {
  ink: ScenePartOf<'bottle'>['liquid']
  y: number
  height: number
}

export type ArrowShape = {
  d: string
  /** Polygon points of the head, or null for a plain line. */
  head: string | null
}

export type ShadowTrace = {
  segment: Segment
  pebble: Point
}

export type CoinSpot = { key: string; x: number; y: number }

export type BalanceShape = {
  rotate: string
  beam: { x: number; width: number }
  coins: CoinSpot[]
  ticks: Segment[]
}

export type RulerShape = {
  transform: string
  ticks: Segment[]
}
