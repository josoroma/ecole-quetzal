import type { SubjectCourse } from '@/lib/content/schema'
import { lessonKey, lessonPath } from '@/lib/content/utils'
import {
  LEVEL_IDS,
  LEVELS,
  SUBJECT_IDS,
  SUBJECTS,
} from '@/lib/course/constants'
import type { LevelId, SubjectId } from '@/lib/course/types'
import {
  BILAN_ID,
  BILAN_MIN_CHAPTERS,
  EVALUATIONS_PATH,
  EVALUATIONS_TEXT,
  HISTORY_SHOWN,
  MINUTES_PER_QUESTION,
  PAPER_SIZES,
} from '@/lib/evaluations/constants'
import type {
  AttemptView,
  Evaluation,
  EvaluationKind,
  EvaluationLesson,
  EvaluationListView,
  EvaluationRef,
  EvaluationRow,
  EvaluationRunView,
  MissedLesson,
  PaperProgress,
  PaperQuestion,
} from '@/lib/evaluations/types'
import { gradeOutOf20 } from '@/lib/exercises/utils'
import {
  formatDate,
  formatGrade,
  formatMinutes,
  formatNumber,
} from '@/lib/format/utils'
import { UI } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { localizePath, plural, tx } from '@/lib/i18n/utils'
import type { Attempt, Profile, Progress } from '@/lib/progress/schema'
import { bestScore } from '@/lib/progress/utils'
import { hashString, shuffle } from '@/lib/random/utils'

/** `cm2-mathematiques-fractions`, or `cm2-mathematiques-bilan` for the whole subject. */
export const evaluationId = (
  level: LevelId,
  subject: SubjectId,
  part: string,
) => `${level}-${subject}-${part}`

export const poolSize = (pool: EvaluationLesson[]) =>
  pool.reduce((sum, lesson) => sum + lesson.exercises.length, 0)

/** The questions of one paper: the target of its kind, or the whole pool when it is smaller. */
export const paperSize = (kind: EvaluationKind, pool: EvaluationLesson[]) =>
  Math.min(PAPER_SIZES[kind], poolSize(pool))

/**
 * The evaluations of one subject: one per chapter that has questions, then the
 * end-of-subject paper when at least two chapters do.
 */
export const courseEvaluations = (course: SubjectCourse): Evaluation[] => {
  const chapters = course.chapters.flatMap((chapter) => {
    const pool: EvaluationLesson[] = chapter.lessons.map((lesson) => ({
      key: lessonKey(course.level, course.subject, lesson.slug),
      title: lesson.title,
      path: lessonPath(course.level, course.subject, lesson.slug),
      exercises: lesson.quiz,
    }))
    return poolSize(pool) > 0
      ? [{ id: chapter.id, title: chapter.title, pool }]
      : []
  })
  const toEvaluation = (
    kind: EvaluationKind,
    part: string,
    title: Evaluation['title'],
    pool: EvaluationLesson[],
  ): Evaluation => ({
    id: evaluationId(course.level, course.subject, part),
    kind,
    level: course.level,
    subject: course.subject,
    title,
    questions: paperSize(kind, pool),
    pool,
  })
  // A chapter that happens to be called "bilan" keeps the id for itself.
  const hasBilan =
    chapters.length >= BILAN_MIN_CHAPTERS &&
    chapters.every((chapter) => chapter.id !== BILAN_ID)
  return [
    ...chapters.map((chapter) =>
      toEvaluation('chapter', chapter.id, chapter.title, chapter.pool),
    ),
    ...(hasBilan
      ? [
          toEvaluation(
            'bilan',
            BILAN_ID,
            EVALUATIONS_TEXT.bilanTitle,
            chapters.flatMap((chapter) => chapter.pool),
          ),
        ]
      : []),
  ]
}

export const allEvaluations = (courses: SubjectCourse[]): Evaluation[] =>
  courses.flatMap(courseEvaluations)

/** Every evaluation without its questions, for the index page. */
export const evaluationRefs = (courses: SubjectCourse[]): EvaluationRef[] =>
  allEvaluations(courses).map((evaluation) => ({
    id: evaluation.id,
    kind: evaluation.kind,
    level: evaluation.level,
    subject: evaluation.subject,
    title: evaluation.title,
    questions: evaluation.questions,
  }))

export const findEvaluation = (courses: SubjectCourse[], id: string) =>
  allEvaluations(courses).find((evaluation) => evaluation.id === id) ?? null

/** Route params of every evaluation. */
export const evaluationParams = (courses: SubjectCourse[]) =>
  allEvaluations(courses).map((evaluation) => ({ evaluation: evaluation.id }))

/** The seed of a paper: the same evaluation gives another paper at each new try. */
export const paperSeed = (id: string, attempts: number) =>
  hashString(`${id}:${attempts}`)

/**
 * The try a new paper is drawn for. It follows the number of marks kept, and
 * still moves on once the list of marks is full and stops growing.
 */
export const nextRound = (current: number | null, attempts: number) =>
  Math.max(attempts, (current ?? -1) + 1)

/**
 * A paper of `size` questions spread across the lessons. The lessons are dealt
 * in a seeded order and give one question each in turn until the paper is
 * full, so no lesson gives two questions before every lesson has given one.
 * The questions come out in teaching order, and each takes an id that is
 * unique across lessons.
 */
export const drawPaper = (
  pool: EvaluationLesson[],
  size: number,
  seed: number,
): PaperQuestion[] => {
  const decks = shuffle(
    pool.map((lesson, order) => ({ lesson, order })),
    seed,
  ).map(({ lesson, order }) => ({
    order,
    lessonKey: lesson.key,
    exercises: shuffle(lesson.exercises, hashString(`${seed}:${lesson.key}`)),
  }))
  const turns = Math.max(0, ...decks.map((deck) => deck.exercises.length))
  const dealt = Array.from({ length: turns }, (_unused, turn) =>
    decks.flatMap((deck) =>
      turn < deck.exercises.length
        ? [{ ...deck, turn, exercise: deck.exercises[turn] }]
        : [],
    ),
  )
    .flat()
    .slice(0, Math.max(0, size))
  return dealt
    .sort((left, right) => left.order - right.order || left.turn - right.turn)
    .map(({ lessonKey: key, exercise }) => ({
      lessonKey: key,
      exercise: { ...exercise, id: `${key}#${exercise.id}` },
    }))
}

/** The lessons of the missed questions, in teaching order, with how many were missed in each. */
export const missedLessons = (
  pool: EvaluationLesson[],
  paper: PaperQuestion[],
  missedIds: string[],
): MissedLesson[] =>
  pool.flatMap((lesson) => {
    const missed = paper.filter(
      (question) =>
        question.lessonKey === lesson.key &&
        missedIds.includes(question.exercise.id),
    ).length
    return missed > 0 ? [{ lesson, missed }] : []
  })

/** The last marks, most recent first. */
export const attemptViews = (
  attempts: Attempt[],
  locale: Locale,
): AttemptView[] =>
  attempts
    .map((attempt, index) => ({
      key: `${index}-${attempt.day}`,
      grade: formatGrade(attempt.score, locale),
      date: formatDate(attempt.day, locale),
    }))
    .reverse()
    .slice(0, HISTORY_SHOWN)

/** "10 questions · environ 20 min". */
export const paperMeta = (questions: number, locale: Locale) =>
  [
    plural(
      questions,
      tx(EVALUATIONS_TEXT.question, locale),
      tx(EVALUATIONS_TEXT.questions, locale),
    ),
    `${tx(EVALUATIONS_TEXT.about, locale)} ${formatMinutes(questions * MINUTES_PER_QUESTION)}`,
  ].join(' · ')

/** "Évaluation · CM2 · Maths", above the title of a paper. */
export const evaluationEyebrow = (evaluation: EvaluationRef, locale: Locale) =>
  [
    tx(EVALUATIONS_TEXT.kind, locale),
    LEVELS[evaluation.level].label,
    tx(SUBJECTS[evaluation.subject].short, locale),
  ].join(' · ')

/** The browser title of a paper: "Les fractions · Maths · CM2". */
export const evaluationHeading = (evaluation: EvaluationRef, locale: Locale) =>
  [
    tx(evaluation.title, locale),
    tx(SUBJECTS[evaluation.subject].short, locale),
    LEVELS[evaluation.level].label,
  ].join(' · ')

/** "10 questions tirées des leçons de ce chapitre. Compte environ 20 min." */
export const evaluationSummary = (evaluation: EvaluationRef, locale: Locale) =>
  `${plural(
    evaluation.questions,
    tx(EVALUATIONS_TEXT.question, locale),
    tx(EVALUATIONS_TEXT.questions, locale),
  )} ${tx(
    evaluation.kind === 'bilan'
      ? EVALUATIONS_TEXT.fromSubject
      : EVALUATIONS_TEXT.fromChapter,
    locale,
  )}. ${tx(EVALUATIONS_TEXT.countTime, locale)} ${formatMinutes(
    evaluation.questions * MINUTES_PER_QUESTION,
  )}.`

export const evaluationPath = (id: string) => `${EVALUATIONS_PATH}/${id}`

/** "2 essais · Dernier essai le 3 décembre 2026", or "Pas encore faite". */
export const attemptStatus = (
  attempts: Attempt[] | undefined,
  locale: Locale,
) => {
  const last = attempts?.[attempts.length - 1]
  if (!attempts || !last) return tx(EVALUATIONS_TEXT.notTaken, locale)
  return [
    plural(
      attempts.length,
      tx(EVALUATIONS_TEXT.tryOne, locale),
      tx(EVALUATIONS_TEXT.tryMany, locale),
    ),
    `${tx(EVALUATIONS_TEXT.lastTry, locale)} ${formatDate(last.day, locale)}`,
  ].join(' · ')
}

export const evaluationRow = (
  evaluation: EvaluationRef,
  attempts: Attempt[] | undefined,
  locale: Locale,
): EvaluationRow => {
  const best = bestScore(attempts)
  return {
    id: evaluation.id,
    href: localizePath(evaluationPath(evaluation.id), locale),
    kind: tx(
      evaluation.kind === 'bilan'
        ? EVALUATIONS_TEXT.kindBilan
        : EVALUATIONS_TEXT.kindChapter,
      locale,
    ),
    title: tx(evaluation.title, locale),
    meta: paperMeta(evaluation.questions, locale),
    status: attemptStatus(attempts, locale),
    bestLabel: tx(EVALUATIONS_TEXT.best, locale),
    best: best === null ? null : formatGrade(best, locale),
  }
}

/** The index page: the evaluations of one level by subject, with the pupil's marks. */
export const buildEvaluationList = (
  evaluations: EvaluationRef[],
  progress: Progress,
  level: LevelId,
  locale: Locale,
  onLevel: (level: LevelId) => void,
): EvaluationListView => ({
  levelLabel: tx(EVALUATIONS_TEXT.levelLabel, locale),
  levels: LEVEL_IDS.map((id) => ({
    id,
    label: LEVELS[id].label,
    isActive: id === level,
    onPick: () => onLevel(id),
  })),
  groups: SUBJECT_IDS.flatMap((subject) => {
    const rows = evaluations
      .filter((item) => item.level === level && item.subject === subject)
      .map((item) => evaluationRow(item, progress.evaluations[item.id], locale))
    return rows.length > 0
      ? [{ subject, title: tx(SUBJECTS[subject].title, locale), rows }]
      : []
  }),
  emptyText: tx(EVALUATIONS_TEXT.emptyLevel, locale),
})

/**
 * What the paper shows at each moment: the rule and earlier marks before the
 * start, then the result with the lessons of the missed questions.
 */
export const buildEvaluationRun = (
  evaluation: Evaluation,
  paper: PaperQuestion[],
  attempts: Attempt[],
  run: PaperProgress,
  avatar: Profile['avatar'],
  locale: Locale,
): EvaluationRunView => {
  const missedIds = run.steps
    .filter((step) => step.state === 'wrong')
    .map((step) => step.id)
  // The mark of a finished paper is already the last of the list.
  const earlier = run.isFinished ? attempts.slice(0, -1) : attempts
  const history = attemptViews(earlier, locale)
  const historyTitle = tx(EVALUATIONS_TEXT.earlier, locale)
  return {
    phase: !run.isStarted ? 'intro' : run.isFinished ? 'result' : 'questions',
    steps: run.steps,
    count: plural(
      run.total,
      tx(EVALUATIONS_TEXT.question, locale),
      tx(EVALUATIONS_TEXT.questions, locale),
    ),
    rule: tx(EVALUATIONS_TEXT.rule, locale),
    startLabel: tx(UI.start, locale),
    historyTitle,
    history,
    continueLabel: run.isLast ? tx(UI.seeResult, locale) : undefined,
    result: {
      avatar,
      markLabel: tx(EVALUATIONS_TEXT.mark, locale),
      mark: formatNumber(gradeOutOf20(run.correct, run.total), locale),
      rightAnswers: `${run.correct} ${tx(UI.rightAnswers, locale)} ${tx(UI.of, locale)} ${run.total}`,
      reviewTitle: tx(EVALUATIONS_TEXT.reviewTitle, locale),
      reviewAdvice: tx(EVALUATIONS_TEXT.reviewAdvice, locale),
      review: missedLessons(evaluation.pool, paper, missedIds).map(
        ({ lesson, missed }) => ({
          key: lesson.key,
          href: localizePath(lesson.path, locale),
          title: tx(lesson.title, locale),
          missed: plural(
            missed,
            tx(EVALUATIONS_TEXT.missedOne, locale),
            tx(EVALUATIONS_TEXT.missedMany, locale),
          ),
        }),
      ),
      noMiss: tx(EVALUATIONS_TEXT.noMiss, locale),
      historyTitle,
      history,
      againLabel: tx(EVALUATIONS_TEXT.again, locale),
      backLabel: tx(EVALUATIONS_TEXT.back, locale),
      backHref: localizePath(EVALUATIONS_PATH, locale),
    },
  }
}
