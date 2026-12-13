import type { Dot } from '@/lib/experiments/scene/types'
import type { SceneInk, SceneTone } from '@/lib/experiments/schema'
import { EASE_OUT } from '@/lib/motion/constants'

/** The sheet every drawing is placed on. */
export const SCENE_BOX = { width: 320, height: 200 } as const

export const SCENE_VIEWBOX = '0 0 320 200'

/** Where the table top or the ground line sits. */
export const GROUND_Y = 172

/** Liquids and solids: full class strings so Tailwind sees them. */
export const INK_FILL: Record<SceneInk, string> = {
  water: 'fill-water/45',
  oil: 'fill-sun/75',
  vinegar: 'fill-sun/25',
  dough: 'fill-soil/25',
  mud: 'fill-soil/70',
  snow: 'fill-snow',
  night: 'fill-night',
  sun: 'fill-sun',
  leaf: 'fill-leaf',
  ruby: 'fill-ruby',
  stone: 'fill-stone',
  soil: 'fill-soil',
}

export const TONE_TEXT: Record<SceneTone, string> = {
  encre: 'fill-foreground/85',
  soleil: 'fill-warn',
  eau: 'fill-water',
  accent: 'fill-sciences',
}

export const TONE_STROKE: Record<SceneTone, string> = {
  encre: 'stroke-foreground/60',
  soleil: 'stroke-sun',
  eau: 'stroke-water',
  accent: 'stroke-sciences',
}

export const TONE_FILL: Record<SceneTone, string> = {
  encre: 'fill-foreground/60',
  soleil: 'fill-sun',
  eau: 'fill-water',
  accent: 'fill-sciences',
}

export const WRAP_STYLES = {
  noir: 'fill-night/85 stroke-night',
  blanc: 'fill-snow stroke-foreground/30',
} as const

/** Outline line of every container. */
export const OUTLINE = 'fill-none stroke-foreground/70'

/** A glass seen from the side: 60 high, 32 wide at the foot, 40 at the rim. */
export const GLASS = {
  height: 60,
  footHalf: 16,
  rimHalf: 20,
  /** Height the liquid can fill. */
  inner: 56,
  path: 'M-20 -60 L-16 0 L16 0 L20 -60',
} as const

/** Paper wrapped around a glass, as shares of its height. */
export const WRAP_BAND = { from: 0.08, to: 0.72 } as const

export const BOTTLE = {
  /** Height the liquid can fill inside the body. */
  inner: 62,
  half: 16,
  path: 'M-7 -96 L-7 -82 Q-18 -76 -18 -64 L-18 -5 Q-18 0 -13 0 L13 0 Q18 0 18 -5 L18 -64 Q18 -76 7 -82 L7 -96',
} as const

export const BOWL = {
  rx: 40,
  ry: 28,
  rim: -30,
  path: 'M-44 -30 L44 -30 M-42 -30 A42 30 0 0 0 42 -30',
} as const

export const SAUCER_COTTON: Dot[] = [
  { cx: -14, cy: -6, r: 6 },
  { cx: -5, cy: -9, r: 7 },
  { cx: 6, cy: -8, r: 7 },
  { cx: 15, cy: -6, r: 6 },
]

export const SAUCER_CRYSTALS: string[] = [
  '-14,-5 -11,-8 -8,-5 -11,-2',
  '-3,-6 0,-9 3,-6 0,-3',
  '8,-5 11,-8 14,-5 11,-2',
]

export const SUN_RAY = { from: 18, to: 24, count: 8 } as const

export const TORCH_HEAD_X = 14

export const BUBBLE_DOTS: { dot: Dot; delay: string }[] = [
  { dot: { cx: -7, cy: 0, r: 2.5 }, delay: '[animation-delay:0s]' },
  { dot: { cx: 4, cy: -8, r: 2 }, delay: '[animation-delay:0.8s]' },
  { dot: { cx: -2, cy: -18, r: 3 }, delay: '[animation-delay:1.6s]' },
  { dot: { cx: 8, cy: -26, r: 2 }, delay: '[animation-delay:2.4s]' },
]

export const VAPOUR_WISPS: { d: string; delay: string }[] = [
  { d: 'M-9 0 q4 -6 0 -12 q-4 -6 0 -12', delay: '[animation-delay:0s]' },
  { d: 'M0 0 q4 -6 0 -12 q-4 -6 0 -12', delay: '[animation-delay:1.1s]' },
  { d: 'M9 0 q4 -6 0 -12 q-4 -6 0 -12', delay: '[animation-delay:2.2s]' },
]

export const WAVE_ARCS: { d: string; delay: string }[] = [
  { d: 'M0 -6 Q6 0 0 6', delay: '[animation-delay:0s]' },
  { d: 'M6 -12 Q15 0 6 12', delay: '[animation-delay:0.4s]' },
  { d: 'M12 -18 Q24 0 12 18', delay: '[animation-delay:0.8s]' },
]

export const DROP_PATH =
  'M0 -8 C2 -4 5 -1 5 2 A5 5 0 0 1 -5 2 C-5 -1 -2 -4 0 -8 Z'

export const HEART_PATH =
  'M0 15 C-22 0 -19 -17 -9 -17 C-4 -17 -1 -14 0 -10 C1 -14 4 -17 9 -17 C19 -17 22 0 0 15 Z'

export const STICK_HEIGHT = 48

/** Ground seen at a slant: depth is drawn this much shorter than width. */
export const GROUND_SLANT = 0.4

/** The tips of the shadow from morning to evening, east on the left. */
export const SHADOW_TRACES: { angle: number; length: number }[] = [
  { angle: 0, length: 104 },
  { angle: 22, length: 58 },
  { angle: 90, length: 18 },
  { angle: 158, length: 58 },
  { angle: 180, length: 104 },
]

/** Drawing units for one centimetre of the balance ruler. */
export const BALANCE_CM = 8

export const BALANCE_HALF_CM = 15

export const COIN = { width: 14, height: 3.5 } as const

export const CLOCK_RADIUS = 16

export const SPOON_HANDLE = { x2: 22, y2: -44 } as const

/** A shoot grown in the light, and one grown in the dark: long, thin and pale. */
export const SPROUT_SHAPES = {
  pousse: {
    stem: 'M0 -2 C3 -12 -3 -22 0 -32',
    stemWidth: 3,
    stemClass: 'fill-none stroke-leaf',
    leaves: 'translate(0 -32)',
    leaf: { rx: 8, ry: 4 },
    leafClass: 'fill-leaf',
  },
  pale: {
    stem: 'M0 -2 C4 -20 -4 -40 1 -60',
    stemWidth: 2,
    stemClass: 'fill-none stroke-sun/60',
    leaves: 'translate(1 -60)',
    leaf: { rx: 4, ry: 2 },
    leafClass: 'fill-sun/35',
  },
} as const

export const FUNNEL_PATH = 'M-24 -20 L24 -20 L6 4 L6 16 L-6 16 L-6 4 Z'

export const FUNNEL_COTTON: Dot[] = [
  { cx: -4, cy: 2, r: 4.5 },
  { cx: 4, cy: 1, r: 4.5 },
  { cx: 0, cy: -3, r: 4.5 },
]

/** The balloon grows from its knot when the result drawing scrolls in. */
export const INFLATE_MOTION = {
  initial: { scale: 0.35 },
  whileInView: { scale: 1 },
  viewport: { once: true },
  transition: { duration: 1.8, ease: EASE_OUT },
  style: { originX: 0.5, originY: 1 },
} as const

/** A balloon drawn already full. */
export const NO_MOTION = { initial: false } as const

export const HEART_BEAT = {
  animate: { scale: [1, 1.14, 1] },
  transition: {
    duration: 0.45,
    repeat: Infinity,
    repeatDelay: 0.25,
    ease: 'easeInOut' as const,
  },
}
