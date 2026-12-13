import { z } from 'zod'

/** Text for both editions: one string shared by both, or one per language. */
export const TxtSchema = z.union([
  z.string().min(1),
  z.strictObject({ fr: z.string().min(1), es: z.string().min(1) }),
])
