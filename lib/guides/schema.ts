import { z } from 'zod'

import { SectionSchema } from '@/lib/content/schema'
import { TxtSchema } from '@/lib/i18n/schema'

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * A page for the adults: how to organise the year, how children learn, what
 * the rules are. Built from the same blocks as a lesson, without exercises.
 */
export const GuideSchema = z.strictObject({
  /** Route segment, in French: /parents/<slug>. */
  slug: z.string().regex(ID),
  title: TxtSchema,
  summary: TxtSchema,
  minutes: z.number().int().min(2).max(30),
  /** The day the facts of the guide were last checked (ISO). */
  reviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Ids from lib/sources: every rule, figure and study the guide states. */
  sources: z.array(z.string().regex(ID)).max(24),
  sections: z.array(SectionSchema).min(2).max(9),
  /** What to do this week, in a few lines. */
  actions: z.array(TxtSchema).min(2).max(7),
})

export type Guide = z.infer<typeof GuideSchema>
