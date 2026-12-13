import {
  BALANCE_CM,
  BALANCE_HALF_CM,
  BOTTLE,
  BOWL,
  CLOCK_RADIUS,
  COIN,
  GLASS,
  GROUND_SLANT,
  SHADOW_TRACES,
  SUN_RAY,
  TORCH_HEAD_X,
  WRAP_BAND,
} from '@/lib/experiments/scene/constants'
import type {
  ArrowShape,
  BalanceShape,
  CoinSpot,
  LiquidBand,
  LiquidRect,
  Point,
  RulerShape,
  ScenePartOf,
  ScenePhase,
  SceneView,
  Segment,
  ShadowTrace,
} from '@/lib/experiments/scene/types'
import type { Scene, SceneInk, ScenePart } from '@/lib/experiments/schema'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'

/** One decimal is enough on a 320-wide sheet and keeps the markup short. */
export const round = (value: number) => Math.round(value * 10) / 10

const pointsOf = (points: Point[]) =>
  points.map((point) => `${round(point.x)},${round(point.y)}`).join(' ')

const radians = (degrees: number) => (degrees * Math.PI) / 180

/** Moves, scales and mirrors a part to its place on the sheet. */
export const placeOf = ({
  x,
  y,
  scale = 1,
  flip = false,
}: Pick<ScenePart, 'x' | 'y' | 'scale' | 'flip'>) =>
  `translate(${round(x)} ${round(y)}) scale(${flip ? -scale : scale} ${scale})`

/** A part shows in both drawings unless it is tied to one of them. */
export const isShown = (part: ScenePart, phase: ScenePhase) =>
  part.phase === undefined || part.phase === phase

export const buildSceneView = (
  scene: Scene,
  phase: ScenePhase,
  locale: Locale,
): SceneView => ({
  parts: scene.parts
    .map((part, index) => ({ key: `${index}-${part.kind}`, part }))
    .filter((item) => isShown(item.part, phase)),
  ground: scene.ground,
  description: tx(phase === 'avant' ? scene.before : scene.after, locale),
})

// Glass: the walls lean out, so a band of liquid is a trapezoid.
const glassHalf = (y: number, outset: number) =>
  GLASS.footHalf +
  ((GLASS.rimHalf - GLASS.footHalf) * -y) / GLASS.height +
  outset

const glassY = (share: number) => -1.5 - GLASS.inner * share

const glassBand = (from: number, to: number, outset: number) => {
  const bottom = glassY(from)
  const top = glassY(to)
  return pointsOf([
    { x: -glassHalf(bottom, outset), y: bottom },
    { x: glassHalf(bottom, outset), y: bottom },
    { x: glassHalf(top, outset), y: top },
    { x: -glassHalf(top, outset), y: top },
  ])
}

/** The liquid, the floating layer and the paper wrap of a glass. */
export const glassLayers = (part: ScenePartOf<'glass'>) => {
  const layers: LiquidBand[] = []
  if (part.level > 0)
    layers.push({ ink: part.liquid, points: glassBand(0, part.level, -1.5) })
  if (part.top && part.top.level > part.level)
    layers.push({
      ink: part.top.liquid,
      points: glassBand(part.level, part.top.level, -1.5),
    })
  return {
    layers,
    wrap: part.wrap ? glassBand(WRAP_BAND.from, WRAP_BAND.to, 1.5) : null,
  }
}

const bottleRect = (from: number, to: number, ink: SceneInk): LiquidRect => {
  const bottom = -2 - BOTTLE.inner * from
  const top = -2 - BOTTLE.inner * to
  return { ink, y: round(top), height: round(bottom - top) }
}

/** The liquid and the floating layer of a bottle, as rects in its body. */
export const bottleLayers = (part: ScenePartOf<'bottle'>) => {
  const layers: LiquidRect[] = []
  if (part.level > 0) layers.push(bottleRect(0, part.level, part.liquid))
  if (part.top && part.top.level > part.level)
    layers.push(bottleRect(part.level, part.top.level, part.top.liquid))
  return layers
}

/** The liquid of a bowl: the lower part of an ellipse, cut by the surface. */
export const bowlLiquid = (level: number) => {
  if (level <= 0) return null
  const surface = -2 - BOWL.ry * level
  const height = (surface - BOWL.rim) / BOWL.ry
  const half = round(BOWL.rx * Math.sqrt(Math.max(0, 1 - height * height)))
  return `M${-half} ${round(surface)} A${BOWL.rx} ${BOWL.ry} 0 0 0 ${half} ${round(surface)} Z`
}

/** The dark half of a ball lit from the other side. */
export const ballShade = (r: number, side: 'gauche' | 'droite') =>
  `M0 ${-r} A${r} ${r} 0 0 ${side === 'gauche' ? 0 : 1} 0 ${r} Z`

export const sunRays = (): Segment[] =>
  Array.from({ length: SUN_RAY.count }, (_, index) => {
    const angle = radians((360 / SUN_RAY.count) * index)
    return {
      x1: round(Math.cos(angle) * SUN_RAY.from),
      y1: round(Math.sin(angle) * SUN_RAY.from),
      x2: round(Math.cos(angle) * SUN_RAY.to),
      y2: round(Math.sin(angle) * SUN_RAY.to),
    }
  })

/** The Sun's path across the sky, from the left horizon to the right one. */
export const sunPath = (travel: ScenePartOf<'sun'>['travel']) =>
  travel
    ? `M${-travel.dx} ${travel.rise} Q0 ${-travel.rise} ${travel.dx} ${travel.rise}`
    : null

/** The light cone of a torch pointing right. */
export const torchBeam = (beam: number | undefined) =>
  beam
    ? pointsOf([
        { x: TORCH_HEAD_X, y: -8 },
        { x: TORCH_HEAD_X + beam, y: -8 - beam * 0.3 },
        { x: TORCH_HEAD_X + beam, y: 8 + beam * 0.3 },
        { x: TORCH_HEAD_X, y: 8 },
      ])
    : null

/** A straight or bowed line from the anchor, with its head at the far end. */
export const arrowShape = (part: ScenePartOf<'arrow'>): ArrowShape => {
  const { dx, dy, bend = 0, head = true } = part
  const length = Math.hypot(dx, dy) || 1
  const control = {
    x: dx / 2 + (-dy / length) * bend,
    y: dy / 2 + (dx / length) * bend,
  }
  const d = `M0 0 Q${round(control.x)} ${round(control.y)} ${round(dx)} ${round(dy)}`
  if (!head) return { d, head: null }
  const tangent = { x: dx - control.x, y: dy - control.y }
  const size = Math.hypot(tangent.x, tangent.y) || 1
  const unit = { x: tangent.x / size, y: tangent.y / size }
  const base = { x: dx - unit.x * 8, y: dy - unit.y * 8 }
  return {
    d,
    head: pointsOf([
      { x: dx, y: dy },
      { x: base.x - unit.y * 4.5, y: base.y + unit.x * 4.5 },
      { x: base.x + unit.y * 4.5, y: base.y - unit.x * 4.5 },
    ]),
  }
}

/** Where a shadow on slanted ground ends: 0° points right, 90° away from us. */
export const shadowTip = (length: number, angle: number): Point => ({
  x: round(Math.cos(radians(angle)) * length),
  y: round(-Math.sin(radians(angle)) * length * GROUND_SLANT),
})

export const stickShadow = (
  part: ScenePartOf<'stick'>,
): { shadow: Segment; traces: ShadowTrace[] } => {
  const tip = shadowTip(part.shadow, part.angle)
  return {
    shadow: { x1: 0, y1: 0, x2: tip.x, y2: tip.y },
    traces: part.traces
      ? SHADOW_TRACES.map((trace) => {
          const end = shadowTip(trace.length, trace.angle)
          return {
            segment: { x1: 0, y1: 0, x2: end.x, y2: end.y },
            pebble: end,
          }
        })
      : [],
  }
}

const coinStack = (side: 'g' | 'd', count: number, at: number): CoinSpot[] =>
  Array.from({ length: count }, (_, index) => ({
    key: `${side}-${index}`,
    x: round((side === 'g' ? -at : at) * BALANCE_CM - COIN.width / 2),
    y: round(-2 - COIN.height * (index + 1)),
  }))

/** The ruler of the balance, its tilt and the coins piled on it. */
export const balanceShape = (part: ScenePartOf<'balance'>): BalanceShape => ({
  rotate: `rotate(${part.tilt ?? 0})`,
  beam: {
    x: -BALANCE_HALF_CM * BALANCE_CM - 4,
    width: BALANCE_HALF_CM * BALANCE_CM * 2 + 8,
  },
  coins: [
    ...coinStack('g', part.left.count, part.left.at),
    ...coinStack('d', part.right.count, part.right.at),
  ],
  ticks: [-15, -10, -5, 5, 10, 15]
    .filter((cm) => Math.abs(cm) <= BALANCE_HALF_CM)
    .map((cm) => ({
      x1: cm * BALANCE_CM,
      y1: -2,
      x2: cm * BALANCE_CM,
      y2: 2,
    })),
})

/** A box standing on its anchor, centred on it. */
export const boxRect = (part: ScenePartOf<'box'>) => ({
  x: -part.width / 2,
  y: -part.height,
  width: part.width,
  height: part.height,
})

/** A full circle drawn anticlockwise, so moving dashes turn the way the Moon does. */
export const ringPath = (r: number) =>
  `M${r} 0 A${r} ${r} 0 1 0 ${-r} 0 A${r} ${r} 0 1 0 ${r} 0`

export const clockTicks = (): Segment[] =>
  Array.from({ length: 12 }, (_, index) => {
    const angle = radians(30 * index)
    const inner = index % 3 === 0 ? CLOCK_RADIUS - 5 : CLOCK_RADIUS - 3
    return {
      x1: round(Math.cos(angle) * inner),
      y1: round(Math.sin(angle) * inner),
      x2: round(Math.cos(angle) * (CLOCK_RADIUS - 1)),
      y2: round(Math.sin(angle) * (CLOCK_RADIUS - 1)),
    }
  })

/** Ticks every twentieth of the length; a vertical ruler stands up from its foot. */
export const rulerShape = (part: ScenePartOf<'ruler'>): RulerShape => ({
  transform: part.vertical ? `${placeOf(part)} rotate(-90)` : placeOf(part),
  ticks: Array.from({ length: 21 }, (_, index) => ({
    x1: round((part.length * index) / 20),
    y1: -6,
    x2: round((part.length * index) / 20),
    y2: index % 2 === 0 ? -1 : -3.5,
  })),
})
