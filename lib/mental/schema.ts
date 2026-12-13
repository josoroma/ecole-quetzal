import { z } from 'zod'

/** The families of mental-arithmetic questions the trainer can deal. */
export const MentalSkillSchema = z.enum([
  'tables',
  'complements',
  'doubles-moities',
  'fois-10-100-1000',
  'additions',
  'soustractions',
  'decimaux',
  'fractions',
  'pourcentages',
])

export type MentalSkill = z.infer<typeof MentalSkillSchema>
