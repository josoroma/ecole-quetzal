import {
  DEFAULT_PROFILE,
  EMPTY_PROGRESS,
  MASTERY_SHARE,
  PASS_SHARE,
} from '@/lib/progress/constants'
import type {
  Attempt,
  LessonProgress,
  Profile,
  Progress,
  Vault,
} from '@/lib/progress/schema'

/** The local calendar day of a date as YYYY-MM-DD. */
export const isoDay = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

/** The ISO day a number of days after another (negative goes back). */
export const addDays = (day: string, count: number) => {
  const [year, month, date] = day.split('-').map(Number)
  return isoDay(new Date(year, month - 1, date + count))
}

/** Whole days from one ISO day to another. */
export const daysBetween = (from: string, to: string) => {
  const [fromYear, fromMonth, fromDate] = from.split('-').map(Number)
  const [toYear, toMonth, toDate] = to.split('-').map(Number)
  return Math.round(
    (Date.UTC(toYear, toMonth - 1, toDate) -
      Date.UTC(fromYear, fromMonth - 1, fromDate)) /
      86_400_000,
  )
}

export const activeProfile = (vault: Vault): Profile =>
  vault.profiles.find((profile) => profile.id === vault.activeId) ??
  vault.profiles[0] ??
  DEFAULT_PROFILE

export const activeProgress = (vault: Vault): Progress => ({
  ...EMPTY_PROGRESS,
  ...vault.data[activeProfile(vault).id],
})

/** Applies a change to the active pupil's progress. */
export const withProgress = (
  vault: Vault,
  update: (current: Progress) => Progress,
): Vault => {
  const { id } = activeProfile(vault)
  return {
    ...vault,
    data: { ...vault.data, [id]: update(activeProgress(vault)) },
  }
}

export const addProfile = (vault: Vault, profile: Profile): Vault => ({
  ...vault,
  activeId: profile.id,
  profiles: [...vault.profiles, profile],
})

export const updateProfile = (
  vault: Vault,
  id: string,
  change: Partial<Omit<Profile, 'id'>>,
): Vault => ({
  ...vault,
  profiles: vault.profiles.map((profile) =>
    profile.id === id ? { ...profile, ...change } : profile,
  ),
})

/** Removes a pupil and their progress. The last profile cannot be removed. */
export const removeProfile = (vault: Vault, id: string): Vault => {
  if (vault.profiles.length < 2) return vault
  const profiles = vault.profiles.filter((profile) => profile.id !== id)
  const data = Object.fromEntries(
    Object.entries(vault.data).filter(([key]) => key !== id),
  )
  return {
    ...vault,
    profiles,
    data,
    activeId: vault.activeId === id ? profiles[0].id : vault.activeId,
  }
}

export const emptyLesson = (day: string): LessonProgress => ({
  practice: {},
  quizBest: null,
  quizTries: 0,
  done: false,
  updated: day,
})

const logAnswer = (
  progress: Progress,
  day: string,
  isCorrect: boolean,
): Progress['days'] => {
  const log = progress.days[day] ?? { answers: 0, correct: 0 }
  return {
    ...progress.days,
    [day]: {
      answers: log.answers + 1,
      correct: log.correct + (isCorrect ? 1 : 0),
    },
  }
}

/** One practice answer: remembered per exercise and counted in the day's log. */
export const recordPractice = (
  progress: Progress,
  lessonKey: string,
  exerciseId: string,
  isCorrect: boolean,
  day: string,
): Progress => {
  const lesson = progress.lessons[lessonKey] ?? emptyLesson(day)
  return {
    ...progress,
    days: logAnswer(progress, day, isCorrect),
    lessons: {
      ...progress.lessons,
      [lessonKey]: {
        ...lesson,
        practice: { ...lesson.practice, [exerciseId]: isCorrect },
        updated: day,
      },
    },
  }
}

/** One answer outside a lesson (evaluation, mental maths): only the day's log. */
export const recordAnswer = (
  progress: Progress,
  isCorrect: boolean,
  day: string,
): Progress => ({ ...progress, days: logAnswer(progress, day, isCorrect) })

/** A finished quiz: keeps the best share and marks the lesson done once passed. */
export const recordQuiz = (
  progress: Progress,
  lessonKey: string,
  share: number,
  day: string,
): Progress => {
  const lesson = progress.lessons[lessonKey] ?? emptyLesson(day)
  const quizBest = Math.max(lesson.quizBest ?? 0, share)
  return {
    ...progress,
    lessons: {
      ...progress.lessons,
      [lessonKey]: {
        ...lesson,
        quizBest,
        quizTries: lesson.quizTries + 1,
        done: lesson.done || quizBest >= PASS_SHARE,
        updated: day,
      },
    },
  }
}

export const toggleDone = (
  progress: Progress,
  lessonKey: string,
  day: string,
): Progress => {
  const lesson = progress.lessons[lessonKey] ?? emptyLesson(day)
  return {
    ...progress,
    lessons: {
      ...progress.lessons,
      [lessonKey]: { ...lesson, done: !lesson.done, updated: day },
    },
  }
}

/** 0 not started, 1 started, 2 quiz passed, 3 quiz mastered. */
export const lessonStars = (lesson: LessonProgress | undefined) => {
  if (!lesson) return 0
  if ((lesson.quizBest ?? 0) >= MASTERY_SHARE) return 3
  if ((lesson.quizBest ?? 0) >= PASS_SHARE) return 2
  const hasStarted =
    lesson.done ||
    lesson.quizTries > 0 ||
    Object.keys(lesson.practice).length > 0
  return hasStarted ? 1 : 0
}

/** Days in a row with at least one answer, ending today or yesterday. */
export const streak = (days: Progress['days'], today: string) => {
  const isActive = (day: string) => (days[day]?.answers ?? 0) > 0
  let cursor = isActive(today) ? today : addDays(today, -1)
  let count = 0
  while (isActive(cursor)) {
    count += 1
    cursor = addDays(cursor, -1)
  }
  return count
}

/** The last `count` days ending today, oldest first, with their answer counts. */
export const recentDays = (
  days: Progress['days'],
  today: string,
  count: number,
) =>
  Array.from({ length: count }, (_unused, index) => {
    const day = addDays(today, index - count + 1)
    return { day, ...(days[day] ?? { answers: 0, correct: 0 }) }
  })

export const addAttempt = (
  attempts: Record<string, Attempt[]>,
  id: string,
  attempt: Attempt,
): Record<string, Attempt[]> => ({
  ...attempts,
  [id]: [...(attempts[id] ?? []), attempt].slice(-20),
})

export const bestScore = (attempts: Attempt[] | undefined) =>
  attempts && attempts.length > 0
    ? Math.max(...attempts.map((attempt) => attempt.score))
    : null

export const lastScore = (attempts: Attempt[] | undefined) =>
  attempts && attempts.length > 0 ? attempts[attempts.length - 1].score : null

export const totalAnswers = (days: Progress['days']) =>
  Object.values(days).reduce((sum, log) => sum + log.answers, 0)

export const totalCorrect = (days: Progress['days']) =>
  Object.values(days).reduce((sum, log) => sum + log.correct, 0)

/** Today's local date. Only for event handlers and client stores, never render. */
export const readToday = () => isoDay(new Date())

/** How many of these lessons are done or passed. */
export const countDone = (progress: Progress, keys: string[]) =>
  keys.filter((key) => {
    const lesson = progress.lessons[key]
    return lesson !== undefined && (lesson.done || lessonStars(lesson) >= 2)
  }).length

/** The first lesson of the list that is not done yet, or null when all are. */
export const firstOpen = <Item extends { key: string }>(
  progress: Progress,
  lessons: Item[],
) =>
  lessons.find((item) => {
    const lesson = progress.lessons[item.key]
    return lesson === undefined || !(lesson.done || lessonStars(lesson) >= 2)
  }) ?? null
