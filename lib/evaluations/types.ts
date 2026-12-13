import type { LevelId, SubjectId } from '@/lib/course/types'
import type { Exercise } from '@/lib/exercises/schema'
import type { ExerciseResult, RunStep } from '@/lib/exercises/types'
import type { Locale, Txt } from '@/lib/i18n/types'
import type { Profile } from '@/lib/progress/schema'

/** One chapter, or the end-of-subject paper that covers every chapter. */
export type EvaluationKind = 'chapter' | 'bilan'

/** An evaluation without its questions: enough for the index page. */
export type EvaluationRef = {
  /** `cm2-mathematiques-fractions`: the route segment, and the key the marks are stored under. */
  id: string
  kind: EvaluationKind
  level: LevelId
  subject: SubjectId
  title: Txt
  /** How many questions one paper holds. */
  questions: number
}

/** One lesson an evaluation draws from, with its quiz questions. */
export type EvaluationLesson = {
  key: string
  title: Txt
  /** French path: `/cm2/mathematiques/fractions`. */
  path: string
  exercises: Exercise[]
}

export type Evaluation = EvaluationRef & {
  pool: EvaluationLesson[]
}

/** One question of a paper and the lesson it was taken from. */
export type PaperQuestion = {
  lessonKey: string
  exercise: Exercise
}

/** What the exercise run tells the evaluation about the paper in progress. */
export type PaperProgress = {
  steps: RunStep[]
  correct: number
  total: number
  isStarted: boolean
  isFinished: boolean
  isLast: boolean
}

export type MissedLesson = {
  lesson: EvaluationLesson
  missed: number
}

/** One earlier mark: "14/20" and the day it was earned. */
export type AttemptView = {
  key: string
  grade: string
  date: string
}

/** A lesson to study again after a paper. */
export type ReviewLink = {
  key: string
  href: string
  title: string
  /** "2 questions manquées". */
  missed: string
}

export type EvaluationResultView = {
  avatar: Profile['avatar']
  markLabel: string
  /** The mark without its "/20": "14,5". */
  mark: string
  rightAnswers: string
  reviewTitle: string
  reviewAdvice: string
  review: ReviewLink[]
  noMiss: string
  historyTitle: string
  history: AttemptView[]
  againLabel: string
  backLabel: string
  backHref: string
}

export type EvaluationRunView = {
  phase: 'intro' | 'questions' | 'result'
  steps: RunStep[]
  /** "10 questions". */
  count: string
  rule: string
  startLabel: string
  historyTitle: string
  history: AttemptView[]
  continueLabel: string | undefined
  result: EvaluationResultView
}

/** One evaluation of the index page with what the pupil has done on it. */
export type EvaluationRow = {
  id: string
  href: string
  kind: string
  title: string
  /** "10 questions · environ 20 min". */
  meta: string
  /** "2 essais · Dernier essai le 3 décembre 2026", or "Pas encore faite". */
  status: string
  bestLabel: string
  /** "16/20", or null before the first try. */
  best: string | null
}

export type EvaluationGroup = {
  subject: SubjectId
  title: string
  rows: EvaluationRow[]
}

export type LevelChoice = {
  id: LevelId
  label: string
  isActive: boolean
  onPick: () => void
}

export type EvaluationListView = {
  levelLabel: string
  levels: LevelChoice[]
  groups: EvaluationGroup[]
  emptyText: string
}

export type EvaluationHubProps = {
  evaluations: EvaluationRef[]
  locale: Locale
}

export type EvaluationListProps = {
  evaluations: EvaluationRef[]
}

export type EvaluationViewProps = {
  evaluation: Evaluation
  locale: Locale
}

export type EvaluationGuideProps = {
  locale: Locale
}

export type EvaluationRunProps = {
  evaluation: Evaluation
}

export type EvaluationHistoryProps = {
  title: string
  attempts: AttemptView[]
}

export type EvaluationResultProps = {
  result: EvaluationResultView
  onRestart: () => void
}

export type EvaluationPaperHandlers = {
  onResult: (result: ExerciseResult) => void
  onContinue: () => void
  onStart: () => void
  onRestart: () => void
}

export type EvaluationParams = {
  params: Promise<{ evaluation: string }>
}
