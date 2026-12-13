import { z } from 'zod'

const DAY = /^\d{4}-\d{2}-\d{2}$/

export const LessonProgressSchema = z.object({
  /** Exercise id → whether the last answer was right. */
  practice: z.record(z.string(), z.boolean()),
  /** Best quiz result as a share from 0 to 1; null until the first try. */
  quizBest: z.number().min(0).max(1).nullable(),
  quizTries: z.number().int().nonnegative(),
  done: z.boolean(),
  updated: z.string().regex(DAY),
})

export type LessonProgress = z.infer<typeof LessonProgressSchema>

export const DayLogSchema = z.object({
  answers: z.number().int().nonnegative(),
  correct: z.number().int().nonnegative(),
})

export type DayLog = z.infer<typeof DayLogSchema>

/** Leitner box (1 to 5) and the day the card comes back. */
export const CardStateSchema = z.object({
  box: z.number().int().min(1).max(5),
  due: z.string().regex(DAY),
})

export type CardState = z.infer<typeof CardStateSchema>

export const AttemptSchema = z.object({
  day: z.string().regex(DAY),
  /** A mark out of 20. */
  score: z.number().min(0).max(20),
})

export type Attempt = z.infer<typeof AttemptSchema>

export const WritingDraftSchema = z.object({
  text: z.string().max(20000),
  /** Ids of the success criteria the pupil has ticked. */
  checks: z.array(z.string()),
  /** Criterion id → level from 1 to 4, filled in by the adult who reads it. */
  review: z.record(z.string(), z.number().int().min(1).max(4)),
  updated: z.string().regex(DAY),
})

export type WritingDraft = z.infer<typeof WritingDraftSchema>

export const ExperimentLogSchema = z.object({
  prediction: z.string().max(2000),
  observation: z.string().max(4000),
  conclusion: z.string().max(4000),
  done: z.boolean(),
  /** Keys of the ticked material and steps. Optional: older vaults have none. */
  ticks: z.array(z.string().max(12)).max(64).optional(),
})

export type ExperimentLog = z.infer<typeof ExperimentLogSchema>

export const MentalRecordSchema = z.object({
  /** Most right answers in one 60-second round. */
  best: z.number().int().nonnegative(),
  rounds: z.number().int().nonnegative(),
})

export type MentalRecord = z.infer<typeof MentalRecordSchema>

/** Everything one pupil has done, keyed by lesson, card, evaluation… */
export const ProgressSchema = z.object({
  lessons: z.record(z.string(), LessonProgressSchema),
  days: z.record(z.string().regex(DAY), DayLogSchema),
  cards: z.record(z.string(), CardStateSchema),
  evaluations: z.record(z.string(), z.array(AttemptSchema)),
  dictations: z.record(z.string(), z.array(AttemptSchema)),
  mental: z.record(z.string(), MentalRecordSchema),
  writings: z.record(z.string(), WritingDraftSchema),
  experiments: z.record(z.string(), ExperimentLogSchema),
  tasks: z.record(z.string(), z.boolean()),
})

export type Progress = z.infer<typeof ProgressSchema>

export const ProfileSchema = z.object({
  id: z.string().min(1).max(24),
  name: z.string().min(1).max(24),
  avatar: z.enum(['jade', 'ruby', 'sun', 'water', 'anglais']),
  level: z.enum(['cm2', '6e']),
})

export type Profile = z.infer<typeof ProfileSchema>

/** What is kept in the browser, and what a backup file contains. */
export const VaultSchema = z.object({
  version: z.literal(1),
  activeId: z.string(),
  profiles: z.array(ProfileSchema).min(1).max(8),
  data: z.record(z.string(), ProgressSchema),
})

export type Vault = z.infer<typeof VaultSchema>
