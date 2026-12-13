import { z } from 'zod'

/** Word classes (nature) and functions a lesson can colour in a sentence. */
export const GrammarTagSchema = z.enum([
  'nom',
  'determinant',
  'adjectif',
  'verbe',
  'pronom',
  'adverbe',
  'preposition',
  'conjonction',
  'sujet',
  'cod',
  'coi',
  'attribut',
  'cc',
  'cc-lieu',
  'cc-temps',
  'cc-maniere',
  'complement-du-nom',
  'gn',
])

export type GrammarTag = z.infer<typeof GrammarTagSchema>

export const TenseSchema = z.enum([
  'present',
  'imparfait',
  'futur',
  'passe-compose',
  'passe-simple',
  'plus-que-parfait',
  'conditionnel',
  'imperatif',
])

export type Tense = z.infer<typeof TenseSchema>
