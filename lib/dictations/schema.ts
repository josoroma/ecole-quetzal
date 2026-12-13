import { z } from 'zod'

import { TxtSchema } from '@/lib/i18n/schema'

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** What a dictation trains. The labels are in DICTATION_POINTS. */
export const DictationPointSchema = z.enum([
  'accord-groupe-nominal',
  'accord-sujet-verbe',
  'present',
  'imparfait',
  'passe-simple',
  'participes-passes',
  'infinitif-participe',
  'conditionnel',
  'imperatif',
  'homophones-a',
  'homophones-et-est',
  'homophones-on-ont',
  'homophones-son-sont',
  'homophones-ou',
  'homophones-ce-se',
  'homophones-cest-sest',
  'homophones-la',
  'pluriels-en-x',
  'mots-invariables',
])

export type DictationPoint = z.infer<typeof DictationPointSchema>

/** A word to learn before the dictation. */
export const DictationWordSchema = z.strictObject({
  /** Written as in the text, without a sentence capital. Always French. */
  word: z.string().min(1),
  /** One line: why it is written that way. */
  reason: TxtSchema,
})

export type DictationWord = z.infer<typeof DictationWordSchema>

export const DictationRuleSchema = z.strictObject({
  title: TxtSchema,
  /** Its examples are not taken from the text: the pupil must not read it. */
  text: TxtSchema,
})

export type DictationRule = z.infer<typeof DictationRuleSchema>

/**
 * One dictation. The text is French in both editions; only the help around it
 * is translated.
 */
export const DictationSchema = z.strictObject({
  /** Route segment, in French: /dictees/<slug>. */
  slug: z.string().regex(ID),
  /** The title of the French text. */
  title: z.string().min(1),
  level: z.enum(['cm2', '6e']),
  points: z.array(DictationPointSchema).min(1).max(4),
  /** First names of the text, given as a teacher writes them on the board. */
  names: z.array(z.string().min(1)).max(4),
  words: z.array(DictationWordSchema).min(3).max(6),
  rule: DictationRuleSchema,
  /** The text cut into the short groups of words a teacher would dictate. */
  groups: z.array(z.string().min(1)).min(6).max(40),
  /**
   * Other correct spellings of a word of the text (1990 spelling, two
   * dictionary forms): the key is the word as the text writes it.
   */
  variants: z
    .record(z.string().min(1), z.array(z.string().min(1)).min(1).max(4))
    .optional(),
})

export type Dictation = z.infer<typeof DictationSchema>
