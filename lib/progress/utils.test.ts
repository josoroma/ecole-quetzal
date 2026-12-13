import { describe, expect, it } from 'vitest'

import { EMPTY_PROGRESS, EMPTY_VAULT } from '@/lib/progress/constants'
import { VaultSchema } from '@/lib/progress/schema'
import {
  activeProgress,
  addAttempt,
  addDays,
  addProfile,
  bestScore,
  daysBetween,
  isoDay,
  lessonStars,
  recentDays,
  recordPractice,
  recordQuiz,
  removeProfile,
  streak,
  toggleDone,
  withProgress,
} from '@/lib/progress/utils'

const KEY = 'cm2/mathematiques/fractions'

describe('days', () => {
  it('formats a local day', () => {
    expect(isoDay(new Date(2026, 11, 5))).toBe('2026-12-05')
  })

  it('adds days across months and years', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28')
    expect(daysBetween('2026-12-30', '2027-01-02')).toBe(3)
  })
})

describe('lesson progress', () => {
  it('remembers a practice answer and counts it in the day', () => {
    const progress = recordPractice(
      EMPTY_PROGRESS,
      KEY,
      'p1',
      true,
      '2026-12-12',
    )
    expect(progress.lessons[KEY].practice).toEqual({ p1: true })
    expect(progress.days['2026-12-12']).toEqual({ answers: 1, correct: 1 })
    expect(lessonStars(progress.lessons[KEY])).toBe(1)
  })

  it('keeps the best quiz and marks the lesson done once passed', () => {
    const first = recordQuiz(EMPTY_PROGRESS, KEY, 0.4, '2026-12-12')
    expect(first.lessons[KEY].done).toBe(false)
    expect(lessonStars(first.lessons[KEY])).toBe(1)

    const second = recordQuiz(first, KEY, 0.8, '2026-12-13')
    expect(second.lessons[KEY].done).toBe(true)
    expect(second.lessons[KEY].quizTries).toBe(2)
    expect(lessonStars(second.lessons[KEY])).toBe(2)

    const third = recordQuiz(second, KEY, 0.6, '2026-12-14')
    expect(third.lessons[KEY].quizBest).toBe(0.8)
    expect(
      lessonStars(recordQuiz(third, KEY, 1, '2026-12-15').lessons[KEY]),
    ).toBe(3)
  })

  it('toggles a lesson by hand', () => {
    const done = toggleDone(EMPTY_PROGRESS, KEY, '2026-12-12')
    expect(done.lessons[KEY].done).toBe(true)
    expect(toggleDone(done, KEY, '2026-12-12').lessons[KEY].done).toBe(false)
  })

  it('gives no star to an untouched lesson', () => {
    expect(lessonStars(undefined)).toBe(0)
  })
})

describe('streak', () => {
  const days = {
    '2026-12-09': { answers: 4, correct: 3 },
    '2026-12-10': { answers: 2, correct: 2 },
    '2026-12-11': { answers: 6, correct: 4 },
  }

  it('counts days in a row up to today or yesterday', () => {
    expect(streak(days, '2026-12-11')).toBe(3)
    expect(streak(days, '2026-12-12')).toBe(3)
    expect(streak(days, '2026-12-13')).toBe(0)
    expect(streak({}, '2026-12-12')).toBe(0)
  })

  it('lists the last days oldest first', () => {
    expect(recentDays(days, '2026-12-11', 3).map((day) => day.answers)).toEqual(
      [4, 2, 6],
    )
    expect(recentDays(days, '2026-12-12', 2).map((day) => day.day)).toEqual([
      '2026-12-11',
      '2026-12-12',
    ])
  })
})

describe('attempts', () => {
  it('keeps the attempts of one activity and finds the best', () => {
    const one = addAttempt({}, 'bilan', { day: '2026-12-10', score: 12 })
    const two = addAttempt(one, 'bilan', { day: '2026-12-12', score: 15.5 })
    expect(two.bilan).toHaveLength(2)
    expect(bestScore(two.bilan)).toBe(15.5)
    expect(bestScore(undefined)).toBeNull()
  })
})

describe('vault', () => {
  it('starts as a valid backup', () => {
    expect(VaultSchema.safeParse(EMPTY_VAULT).success).toBe(true)
  })

  it('writes progress under the active pupil only', () => {
    const second = addProfile(EMPTY_VAULT, {
      id: 'eleve-2',
      name: 'Lina',
      avatar: 'ruby',
      level: '6e',
    })
    const changed = withProgress(second, (progress) =>
      toggleDone(progress, KEY, '2026-12-12'),
    )
    expect(activeProgress(changed).lessons[KEY].done).toBe(true)
    expect(changed.data['eleve-1']).toBeUndefined()
    expect(VaultSchema.safeParse(changed).success).toBe(true)
  })

  it('removes a pupil with their data but never the last one', () => {
    const two = addProfile(EMPTY_VAULT, {
      id: 'eleve-2',
      name: 'Lina',
      avatar: 'ruby',
      level: '6e',
    })
    const one = removeProfile(two, 'eleve-2')
    expect(one.profiles).toHaveLength(1)
    expect(one.activeId).toBe('eleve-1')
    expect(removeProfile(one, 'eleve-1').profiles).toHaveLength(1)
  })
})
