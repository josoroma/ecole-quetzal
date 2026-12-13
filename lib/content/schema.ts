import { z } from 'zod'

import { ExerciseSchema } from '@/lib/exercises/schema'
import { TxtSchema } from '@/lib/i18n/schema'
import { LabSpecSchema } from '@/lib/labs/schema'
import { VisualSchema } from '@/lib/visuals/schema'

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** What a lesson section is made of. */
export const BlockSchema = z.discriminatedUnion('kind', [
  /** Paragraphs separated by a blank line. **gras** and *italique* are understood. */
  z.strictObject({ kind: z.literal('text'), body: TxtSchema }),
  z.strictObject({
    kind: z.literal('list'),
    ordered: z.boolean().optional(),
    items: z.array(TxtSchema).min(2).max(8),
  }),
  z.strictObject({
    kind: z.literal('callout'),
    tone: z.enum([
      'idee',
      'attention',
      'astuce',
      'methode',
      'exemple',
      'culture',
    ]),
    title: TxtSchema,
    body: TxtSchema,
  }),
  /** A worked example revealed one step at a time. */
  z.strictObject({
    kind: z.literal('steps'),
    title: TxtSchema,
    steps: z
      .array(
        z.strictObject({ text: TxtSchema, visual: VisualSchema.optional() }),
      )
      .min(2)
      .max(8),
  }),
  z.strictObject({
    kind: z.literal('table'),
    caption: TxtSchema,
    headers: z.array(TxtSchema).min(2).max(6),
    rows: z.array(z.array(TxtSchema).min(2).max(6)).min(1).max(10),
  }),
  z.strictObject({
    kind: z.literal('visual'),
    title: TxtSchema,
    visual: VisualSchema,
    caption: TxtSchema.optional(),
  }),
  z.strictObject({
    kind: z.literal('lab'),
    title: TxtSchema,
    lab: LabSpecSchema,
    caption: TxtSchema.optional(),
  }),
  /** One question in the middle of a section, answered before reading on. */
  z.strictObject({ kind: z.literal('check'), exercise: ExerciseSchema }),
  /** A text to read (and hear) in the language being studied. */
  z.strictObject({
    kind: z.literal('reading'),
    language: z.enum(['fr', 'en']),
    title: z.string().min(1),
    credit: TxtSchema.optional(),
    paragraphs: z.array(z.string().min(1)).min(1).max(12),
    glossary: z
      .array(z.strictObject({ word: z.string().min(1), meaning: TxtSchema }))
      .max(10)
      .optional(),
  }),
])

export type Block = z.infer<typeof BlockSchema>

export const SectionSchema = z.strictObject({
  id: z.string().regex(ID),
  title: TxtSchema,
  blocks: z.array(BlockSchema).min(1).max(10),
})

export type Section = z.infer<typeof SectionSchema>

/** A question and its answer, reviewed again after 1, 2, 4, 8 and 16 days. */
export const FlashcardSchema = z.strictObject({
  id: z.string().regex(ID),
  front: TxtSchema,
  back: TxtSchema,
})

export type Flashcard = z.infer<typeof FlashcardSchema>

export const TermSchema = z.strictObject({
  term: TxtSchema,
  definition: TxtSchema,
})

export type Term = z.infer<typeof TermSchema>

export const LessonSchema = z.strictObject({
  /** Route segment, in French: /cm2/mathematiques/<slug>. */
  slug: z.string().regex(ID),
  title: TxtSchema,
  summary: TxtSchema,
  minutes: z.number().int().min(10).max(60),
  /** "Je sais…" statements: what the pupil can do at the end. */
  objectives: z.array(TxtSchema).min(2).max(5),
  /** Ids of the official texts this lesson follows (lib/sources). */
  programme: z.array(z.string().regex(ID)).min(1).max(4),
  sections: z.array(SectionSchema).min(3).max(7),
  keyPoints: z.array(TxtSchema).min(3).max(6),
  terms: z.array(TermSchema).max(10).optional(),
  practice: z.array(ExerciseSchema).min(6).max(14),
  quiz: z.array(ExerciseSchema).min(5).max(8),
  flashcards: z.array(FlashcardSchema).min(4).max(8),
})

export type Lesson = z.infer<typeof LessonSchema>

export const ChapterSchema = z.strictObject({
  id: z.string().regex(ID),
  title: TxtSchema,
  lessons: z.array(LessonSchema).min(1).max(12),
})

export type Chapter = z.infer<typeof ChapterSchema>

/** One subject at one level: its chapters, in teaching order. */
export const SubjectCourseSchema = z.strictObject({
  level: z.enum(['cm2', '6e']),
  subject: z.enum([
    'mathematiques',
    'francais',
    'histoire-geo',
    'sciences',
    'anglais',
    'methodologie',
  ]),
  intro: TxtSchema,
  chapters: z.array(ChapterSchema).min(1).max(10),
})

export type SubjectCourse = z.infer<typeof SubjectCourseSchema>
