import { z } from 'zod'

const L10N = z.strictObject({ fr: z.string().min(1), es: z.string().min(1) })

/** One habit of the week: what it is, how long a session lasts, on which days. */
export const PlanRoutineSchema = z.strictObject({
  kind: z.enum([
    'calcul',
    'dictee',
    'lecture',
    'cartes',
    'redaction',
    'experience',
    'bilan',
  ]),
  /** The subject it is filed under when the week is shown by subject. */
  subject: z.enum([
    'mathematiques',
    'francais',
    'histoire-geo',
    'sciences',
    'anglais',
    'methodologie',
  ]),
  title: L10N,
  /** One line for the pupil: what to do. */
  note: L10N,
  /** Length of one session. */
  minutes: z.number().int().min(5).max(60),
  /** The days of the week, from 1 to 5, that have a session. */
  days: z.array(z.number().int().min(1).max(5)).min(1).max(5),
  /** French path of the tool to open; null when there is none (a paper book). */
  path: z.string().startsWith('/').nullable(),
  /** Every week, every second week, or the last week of a period. */
  when: z.enum(['weekly', 'odd', 'even', 'period-end']),
})

export type PlanRoutine = z.infer<typeof PlanRoutineSchema>
