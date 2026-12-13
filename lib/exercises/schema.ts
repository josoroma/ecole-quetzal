import { z } from 'zod'

import { TxtSchema } from '@/lib/i18n/schema'
import { VisualSchema } from '@/lib/visuals/schema'

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const base = {
  /** Unique inside its lesson; progress is stored under it. */
  id: z.string().regex(ID),
  prompt: TxtSchema,
  /** Shown on request, before the answer. Points at the method, not the result. */
  hint: TxtSchema.optional(),
  /** Shown after the answer, right or wrong. Says why. */
  explanation: TxtSchema,
  visual: VisualSchema.optional(),
}

export const ExerciseOptionSchema = z.strictObject({
  id: z.string().regex(ID),
  text: TxtSchema,
})

export type ExerciseOption = z.infer<typeof ExerciseOptionSchema>

/** One right answer among two to six options. */
export const ChoiceExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('choice'),
  options: z.array(ExerciseOptionSchema).min(2).max(6),
  answer: z.string(),
})

/** Every right option must be ticked, and no wrong one. */
export const MultiExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('multi'),
  options: z.array(ExerciseOptionSchema).min(3).max(6),
  answers: z.array(z.string()).min(1),
})

export const TrueFalseExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('truefalse'),
  answer: z.boolean(),
})

/**
 * A typed answer. `number` accepts a comma or a point and ignores spaces;
 * `text` ignores case and extra spaces but keeps accents; `exact` keeps case
 * too (for capital letters in spelling).
 */
export const InputExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('input'),
  mode: z.enum(['number', 'text', 'exact']),
  answers: z.array(z.string().min(1)).min(1).max(6),
  /** A unit printed after the field: "cm", "€". */
  suffix: TxtSchema.optional(),
})

/** Items are listed in the right order; the page deals them shuffled. */
export const OrderExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('order'),
  layout: z.enum(['liste', 'ligne']).optional(),
  items: z.array(ExerciseOptionSchema).min(3).max(8),
})

export const MatchExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('match'),
  pairs: z
    .array(
      z.strictObject({
        id: z.string().regex(ID),
        left: TxtSchema,
        right: TxtSchema,
      }),
    )
    .min(3)
    .max(6),
})

export const ClassifyExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('classify'),
  categories: z
    .array(z.strictObject({ id: z.string().regex(ID), label: TxtSchema }))
    .min(2)
    .max(4),
  items: z
    .array(
      z.strictObject({
        id: z.string().regex(ID),
        text: TxtSchema,
        category: z.string(),
      }),
    )
    .min(4)
    .max(10),
})

/** A text with gaps written {1}, {2}…; each gap is filled from its own options. */
export const ClozeExerciseSchema = z.strictObject({
  ...base,
  kind: z.literal('cloze'),
  text: TxtSchema,
  gaps: z
    .array(
      z.strictObject({
        id: z.string().regex(/^[1-9]$/),
        options: z.array(TxtSchema).min(2).max(5),
        /** Index of the right option. */
        answer: z.number().int().min(0),
      }),
    )
    .min(1)
    .max(5),
})

export const ExerciseSchema = z.discriminatedUnion('kind', [
  ChoiceExerciseSchema,
  MultiExerciseSchema,
  TrueFalseExerciseSchema,
  InputExerciseSchema,
  OrderExerciseSchema,
  MatchExerciseSchema,
  ClassifyExerciseSchema,
  ClozeExerciseSchema,
])

export type Exercise = z.infer<typeof ExerciseSchema>
