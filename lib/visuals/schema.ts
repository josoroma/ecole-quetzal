import { z } from 'zod'

import { GrammarTagSchema } from '@/lib/grammar/schema'
import { TxtSchema } from '@/lib/i18n/schema'

/**
 * Small drawings a lesson or an exercise can show without any state: a
 * fraction, a number line, a clock. Each one is rendered from this data alone.
 */
export const VisualSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('fraction'),
    numerator: z.number().int().min(0).max(48),
    denominator: z.number().int().min(1).max(12),
    shape: z.enum(['disque', 'barre']).optional(),
  }),
  z.strictObject({
    kind: z.literal('number-line'),
    min: z.number(),
    max: z.number(),
    step: z.number().positive(),
    labelEvery: z.number().int().positive().optional(),
    marks: z
      .array(
        z.strictObject({ value: z.number(), label: z.string().optional() }),
      )
      .max(6)
      .optional(),
  }),
  z.strictObject({
    kind: z.literal('grid'),
    rows: z.number().int().min(1).max(10),
    cols: z.number().int().min(1).max(10),
    filled: z.number().int().min(0).max(100),
  }),
  z.strictObject({
    kind: z.literal('angle'),
    degrees: z.number().min(0).max(360),
    label: z.string().optional(),
  }),
  z.strictObject({
    kind: z.literal('clock'),
    hour: z.number().int().min(0).max(23),
    minute: z.number().int().min(0).max(59),
  }),
  z.strictObject({
    kind: z.literal('rectangle'),
    width: z.number().positive().max(20),
    height: z.number().positive().max(20),
    unit: z.string().optional(),
    grid: z.boolean().optional(),
  }),
  z.strictObject({
    kind: z.literal('cubes'),
    length: z.number().int().min(1).max(6),
    width: z.number().int().min(1).max(6),
    height: z.number().int().min(1).max(6),
  }),
  z.strictObject({
    kind: z.literal('polygon'),
    shape: z.enum([
      'triangle-equilateral',
      'triangle-isocele',
      'triangle-rectangle',
      'triangle-quelconque',
      'carre',
      'rectangle',
      'losange',
      'parallelogramme',
      'trapeze',
      'cercle',
    ]),
  }),
  z.strictObject({
    kind: z.literal('bars'),
    unit: TxtSchema.optional(),
    data: z
      .array(
        z.strictObject({ label: TxtSchema, value: z.number().nonnegative() }),
      )
      .min(2)
      .max(8),
  }),
  z.strictObject({
    kind: z.literal('picture'),
    /** One emoji used as a picture: '🐶'. Pictures only, never in running text. */
    glyph: z.string().min(1).max(8),
    label: TxtSchema.optional(),
  }),
  z.strictObject({
    kind: z.literal('sentence'),
    /** The sentence cut into groups; a tag colours and names a group. */
    parts: z
      .array(
        z.strictObject({
          text: z.string().min(1),
          tag: GrammarTagSchema.optional(),
        }),
      )
      .min(1)
      .max(12),
  }),
  z.strictObject({
    kind: z.literal('conjugation'),
    verb: z.string().min(1),
    tense: TxtSchema,
    forms: z
      .array(
        z.strictObject({
          pronoun: z.string(),
          stem: z.string(),
          ending: z.string(),
        }),
      )
      .min(1)
      .max(9),
  }),
  z.strictObject({
    kind: z.literal('timeline'),
    start: z.number().int(),
    end: z.number().int(),
    events: z
      .array(z.strictObject({ year: z.number().int(), label: TxtSchema }))
      .min(1)
      .max(8),
  }),
  z.strictObject({
    kind: z.literal('table'),
    headers: z.array(TxtSchema).min(1).max(6).optional(),
    rows: z.array(z.array(TxtSchema).min(1).max(6)).min(1).max(6),
  }),
])

export type Visual = z.infer<typeof VisualSchema>
