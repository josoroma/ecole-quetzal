import { z } from 'zod'

import { TxtSchema } from '@/lib/i18n/schema'

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Where a part sits in the 320 × 200 drawing, and when it is shown. */
const PLACED = {
  x: z.number().min(0).max(320),
  y: z.number().min(0).max(200),
  scale: z.number().min(0.3).max(2).optional(),
  /** Mirrors the part left to right. */
  flip: z.boolean().optional(),
  /** `avant`: only in the set-up drawing. `apres`: only in the result. */
  phase: z.enum(['avant', 'apres']).optional(),
}

const SHARE = z.number().min(0).max(1)

export const ExperimentThemeSchema = z.enum([
  'matiere',
  'energie',
  'vivant',
  'terre',
  'objets',
])

export type ExperimentTheme = z.infer<typeof ExperimentThemeSchema>

/** The colours a drawing may use: liquids first, then the theme inks. */
export const SceneInkSchema = z.enum([
  'water',
  'oil',
  'vinegar',
  'dough',
  'mud',
  'snow',
  'night',
  'sun',
  'leaf',
  'ruby',
  'stone',
  'soil',
])

export type SceneInk = z.infer<typeof SceneInkSchema>

export const SceneToneSchema = z.enum(['encre', 'soleil', 'eau', 'accent'])

export type SceneTone = z.infer<typeof SceneToneSchema>

const LAYER = z.strictObject({ level: SHARE, liquid: SceneInkSchema })

/** One piece of a drawing. Containers sit on `y`; the rest is centred on it. */
export const ScenePartSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('sun'),
    ...PLACED,
    /** Crosses the sky: how far sideways and how high, in drawing units. */
    travel: z.strictObject({ dx: z.number(), rise: z.number() }).optional(),
  }),
  z.strictObject({
    kind: z.literal('glass'),
    ...PLACED,
    level: SHARE,
    liquid: SceneInkSchema,
    /** A second liquid floating on the first. */
    top: LAYER.optional(),
    /** Paper wrapped around the glass. */
    wrap: z.enum(['noir', 'blanc']).optional(),
  }),
  z.strictObject({
    kind: z.literal('bottle'),
    ...PLACED,
    level: SHARE,
    liquid: SceneInkSchema,
    top: LAYER.optional(),
    cap: z.boolean().optional(),
  }),
  z.strictObject({
    kind: z.literal('bowl'),
    ...PLACED,
    level: SHARE,
    liquid: SceneInkSchema,
  }),
  z.strictObject({
    kind: z.literal('saucer'),
    ...PLACED,
    content: z.enum(['vide', 'eau', 'cristaux', 'coton']),
  }),
  z.strictObject({
    kind: z.literal('sprout'),
    ...PLACED,
    stage: z.enum(['graine', 'pousse', 'pale']),
  }),
  z.strictObject({
    kind: z.literal('ball'),
    ...PLACED,
    ink: SceneInkSchema,
    r: z.number().min(4).max(30).optional(),
    /** The half that receives no light. */
    shade: z.enum(['gauche', 'droite']).optional(),
  }),
  z.strictObject({
    kind: z.literal('torch'),
    ...PLACED,
    /** Length of the light cone; no cone when absent. */
    beam: z.number().min(10).max(200).optional(),
  }),
  z.strictObject({
    kind: z.literal('balloon'),
    ...PLACED,
    state: z.enum(['plat', 'gonfle']),
    inflate: z.boolean().optional(),
  }),
  z.strictObject({ kind: z.literal('spoon'), ...PLACED }),
  z.strictObject({
    kind: z.literal('drop'),
    ...PLACED,
    ink: SceneInkSchema.optional(),
    fall: z.boolean().optional(),
  }),
  z.strictObject({ kind: z.literal('vapour'), ...PLACED }),
  z.strictObject({
    kind: z.literal('bubbles'),
    ...PLACED,
    tone: z.enum(['gaz', 'huile']),
    still: z.boolean().optional(),
  }),
  z.strictObject({
    kind: z.literal('arrow'),
    ...PLACED,
    dx: z.number(),
    dy: z.number(),
    /** How far the line bows away from straight. */
    bend: z.number().optional(),
    /** `false` draws a plain line: a string, a wire, a film. */
    head: z.boolean().optional(),
    dashed: z.boolean().optional(),
    /** Dashes that travel along the line. */
    flow: z.boolean().optional(),
    tone: SceneToneSchema.optional(),
  }),
  z.strictObject({
    kind: z.literal('label'),
    ...PLACED,
    text: TxtSchema,
    anchor: z.enum(['start', 'middle', 'end']).optional(),
    tone: SceneToneSchema.optional(),
  }),
  z.strictObject({
    kind: z.literal('stick'),
    ...PLACED,
    /** Length of the shadow and the direction it points to, in degrees. */
    shadow: z.number().min(10).max(110),
    angle: z.number().min(0).max(360),
    /** The shadows of the whole day, with a pebble at each tip. */
    traces: z.boolean().optional(),
  }),
  z.strictObject({
    kind: z.literal('heart'),
    ...PLACED,
    beat: z.boolean().optional(),
  }),
  z.strictObject({ kind: z.literal('clock'), ...PLACED }),
  z.strictObject({ kind: z.literal('cup'), ...PLACED }),
  z.strictObject({ kind: z.literal('waves'), ...PLACED }),
  z.strictObject({
    kind: z.literal('balance'),
    ...PLACED,
    /** Coins on each side: how many, and how many centimetres from the pivot. */
    left: z.strictObject({
      count: z.number().int().min(1).max(6),
      at: z.number().min(1).max(14),
    }),
    right: z.strictObject({
      count: z.number().int().min(1).max(6),
      at: z.number().min(1).max(14),
    }),
    /** Degrees; positive tips the right side down. */
    tilt: z.number().min(-12).max(12).optional(),
  }),
  z.strictObject({
    kind: z.literal('box'),
    ...PLACED,
    width: z.number().min(10).max(300),
    height: z.number().min(10).max(190),
  }),
  z.strictObject({
    kind: z.literal('ring'),
    ...PLACED,
    r: z.number().min(10).max(100),
    flow: z.boolean().optional(),
  }),
  z.strictObject({
    kind: z.literal('ruler'),
    ...PLACED,
    length: z.number().min(20).max(180),
    /** Stands upward from its anchor instead of lying flat. */
    vertical: z.boolean().optional(),
  }),
  /** The top of a cut bottle, upside down, with cotton in the neck. */
  z.strictObject({ kind: z.literal('funnel'), ...PLACED }),
])

export type ScenePart = z.infer<typeof ScenePartSchema>

/** The drawing of an experiment, described as parts placed on a 320 × 200 sheet. */
export const SceneSchema = z.strictObject({
  ground: z.enum(['table', 'sol', 'aucun']),
  /** What the set-up drawing shows, for readers who cannot see it. */
  before: TxtSchema,
  /** What the result drawing shows. */
  after: TxtSchema,
  parts: z.array(ScenePartSchema).min(3).max(24),
})

export type Scene = z.infer<typeof SceneSchema>

export const MaterialSchema = z.strictObject({
  item: TxtSchema,
  /** What to use when the family does not have the item. */
  alternative: TxtSchema.optional(),
})

export type Material = z.infer<typeof MaterialSchema>

/** A grid the pupil fills in: `columns[0]` heads the row labels. */
export const ExperimentTableSchema = z.strictObject({
  columns: z.array(TxtSchema).min(2).max(4),
  rows: z.array(TxtSchema).min(2).max(6),
})

export type ExperimentTable = z.infer<typeof ExperimentTableSchema>

/** A home experiment: one question, cheap material, and the scientific approach. */
export const ExperimentSchema = z.strictObject({
  /** Route segment, in French: /experiences/<slug>. Also the key of the pupil's log. */
  slug: z.string().regex(ID),
  title: TxtSchema,
  theme: ExperimentThemeSchema,
  level: z.enum(['cm2', '6e']),
  /** Minutes spent doing, not waiting. */
  minutes: z.number().int().min(5).max(60),
  /** The waiting time, when there is one: "puis 2 jours d'attente". */
  wait: TxtSchema.optional(),
  /** Needs something a family may not own; the material says what replaces it. */
  optional: z.boolean(),
  /** An adult must stay next to the child. */
  adult: z.boolean(),
  question: TxtSchema,
  material: z.array(MaterialSchema).min(2).max(8),
  safety: TxtSchema,
  steps: z.array(TxtSchema).min(3).max(8),
  /** What to predict before starting. */
  predict: TxtSchema,
  /** What to look at or measure. */
  observe: TxtSchema,
  table: ExperimentTableSchema.optional(),
  /** "Ce qui se passe", at the pupil's level. Blank lines separate paragraphs. */
  explanation: TxtSchema,
  /** The usual mistake, and what is true instead. */
  misconception: TxtSchema,
  further: TxtSchema,
  /** The lab of the app on the same idea, when there is one. */
  lab: z.strictObject({ id: z.string().regex(ID), name: TxtSchema }).optional(),
  scene: SceneSchema,
})

export type Experiment = z.infer<typeof ExperimentSchema>
