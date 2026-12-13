import { z } from 'zod'

import { TxtSchema } from '@/lib/i18n/schema'

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** The kinds of text the workshop trains, one subject each. */
export const WritingGenreSchema = z.enum([
  'recit',
  'suite',
  'portrait',
  'description',
  'lettre',
  'dialogue',
  'compte-rendu',
  'avis',
  'poeme',
  'resume',
  'journal',
  'consignes',
])

export type WritingGenre = z.infer<typeof WritingGenreSchema>

/**
 * French the pupil may use or imitate, with its meaning in Spanish. The
 * Spanish edition shows both; the French edition shows the French alone.
 */
export const GlossedSchema = z.strictObject({
  fr: z.string().min(1),
  es: z.string().min(1),
})

export type Glossed = z.infer<typeof GlossedSchema>

export const WordGroupSchema = z.strictObject({
  label: TxtSchema,
  words: z.array(GlossedSchema).min(3).max(8),
})

export type WordGroup = z.infer<typeof WordGroupSchema>

export const PlanStepSchema = z.strictObject({
  title: TxtSchema,
  hint: TxtSchema,
})

export type PlanStep = z.infer<typeof PlanStepSchema>

/** One line of the pupil's checklist and of the adult's grid. */
export const CriterionSchema = z.strictObject({
  /** Key of the tick and of the adult's level in the stored draft. */
  id: z.string().regex(ID),
  label: TxtSchema,
})

export type Criterion = z.infer<typeof CriterionSchema>

/** A French text the task starts from: an opening to continue, a text to sum up. */
export const SourceTextSchema = z.strictObject({
  title: z.string().min(1),
  /** Paragraphs separated by a blank line. */
  text: z.string().min(1),
  /** What the text says, in Spanish, for an adult who does not read French. */
  gloss: z.string().min(1),
})

export type SourceText = z.infer<typeof SourceTextSchema>

/** The length asked for, in words. */
export const WordRangeSchema = z.strictObject({
  min: z.number().int().min(20).max(400),
  max: z.number().int().min(30).max(500),
})

export type WordRange = z.infer<typeof WordRangeSchema>

export const WritingSubjectSchema = z.strictObject({
  /** Route segment, in French: /redactions/<slug>. Also the key of the draft. */
  slug: z.string().regex(ID),
  title: TxtSchema,
  level: z.enum(['cm2', '6e']),
  genre: WritingGenreSchema,
  /** One task, stated once. */
  instruction: TxtSchema,
  length: WordRangeSchema,
  source: SourceTextSchema.optional(),
  /** Questions that get a child started. */
  ideas: z.array(TxtSchema).min(4).max(6),
  words: z.array(WordGroupSchema).min(2).max(3),
  plan: z.array(PlanStepSchema).min(3).max(5),
  criteria: z.array(CriterionSchema).min(5).max(6),
  /** Two sentences that show the tone without giving a text to copy. */
  examples: z.array(GlossedSchema).length(2),
})

export type WritingSubject = z.infer<typeof WritingSubjectSchema>
