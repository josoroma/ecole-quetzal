import { describe, expect, it } from 'vitest'

import { SUBJECT_IDS } from '@/lib/course/constants'
import type { LevelId, SubjectId } from '@/lib/course/types'
import {
  PLAN_CORE_SUBJECTS,
  PLAN_DAY_LESSONS,
  PLAN_DAY_MINUTES,
  PLAN_DAYS,
  PLAN_INITIAL_STATE,
  PLAN_PERIOD_ENDS,
  PLAN_ROUTINES,
  PLAN_WEEK_LESSON_MINUTES,
  PLAN_WEEKS,
} from '@/lib/plan/constants'
import { PlanRoutineSchema } from '@/lib/plan/schema'
import type {
  Plan,
  PlanLesson,
  PlanState,
  PlanTask,
  PlanWeek,
} from '@/lib/plan/types'
import {
  buildPlan,
  buildPlanView,
  clampWeek,
  currentWeek,
  dayMinutes,
  dotX,
  isTaskDone,
  lessonDays,
  periodOf,
  periodStart,
  ringDash,
  routineTasks,
  spreadLessons,
  stripWidth,
  taskId,
  toggleTask,
  toPlanLessons,
  weekProgress,
  weekStatus,
} from '@/lib/plan/utils'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'
import type { Progress } from '@/lib/progress/schema'
import { recordQuiz, toggleDone } from '@/lib/progress/utils'

const TODAY = '2026-12-12'

/** A made-up subject course: `count` lessons in catalogue order. */
const fake = (
  level: LevelId,
  subject: SubjectId,
  count: number,
  minutes = 40,
): PlanLesson[] =>
  Array.from({ length: count }, (_unused, index) => ({
    key: `${level}/${subject}/l${index + 1}`,
    level,
    subject,
    title: { fr: `Leçon ${index + 1}`, es: `Lección ${index + 1}` },
    minutes,
    path: `/${level}/${subject}/l${index + 1}`,
  }))

/** Twelve lessons in maths and French, five in each other subject. */
const REALISTIC: PlanLesson[] = [
  ...fake('cm2', 'mathematiques', 12),
  ...fake('cm2', 'francais', 12),
  ...fake('cm2', 'histoire-geo', 5),
  ...fake('cm2', 'sciences', 5),
  ...fake('cm2', 'anglais', 5),
  ...fake('cm2', 'methodologie', 5),
]

/** A lesson a week in maths and French, nine in each other subject. */
const FULL: PlanLesson[] = [
  ...fake('cm2', 'mathematiques', 36),
  ...fake('cm2', 'francais', 36),
  ...fake('cm2', 'histoire-geo', 9),
  ...fake('cm2', 'sciences', 9),
  ...fake('cm2', 'anglais', 9),
  ...fake('cm2', 'methodologie', 9),
]

/** Far more than a year can hold, in one-hour lessons. */
const HUGE: PlanLesson[] = [
  ...fake('cm2', 'mathematiques', 200, 60),
  ...fake('cm2', 'francais', 200, 60),
  ...fake('cm2', 'histoire-geo', 50, 60),
  ...fake('cm2', 'sciences', 50, 60),
  ...fake('cm2', 'anglais', 50, 60),
  ...fake('cm2', 'methodologie', 50, 60),
]

const CATALOGUES = [[], fake('cm2', 'sciences', 1), REALISTIC, FULL, HUGE]

const lessonsOf = (week: PlanWeek) =>
  week.tasks.filter((task) => task.kind === 'lecon')

const allLessons = (plan: Plan) => plan.weeks.flatMap(lessonsOf)

const weeksOf = (plan: Plan, subject: SubjectId) =>
  allLessons(plan)
    .filter((task) => task.subject === subject)
    .map((task) => task.week)

/** The number in a fake lesson key: its place in the catalogue. */
const place = (task: PlanTask) => Number(task.lessonKey?.split('/l')[1])

const done = (progress: Progress, tasks: PlanTask[]) =>
  tasks.reduce(
    (current, task) =>
      task.lessonKey === null
        ? toggleTask(current, task.id)
        : toggleDone(current, task.lessonKey, TODAY),
    progress,
  )

/** A tiny stand-in for the hook: keeps the state and the progress. */
const makeStore = (plan: Plan, initial = EMPTY_PROGRESS) => {
  const store = { state: PLAN_INITIAL_STATE, progress: initial, prints: 0 }
  const view = (locale: 'fr' | 'es' = 'fr') =>
    buildPlanView(plan, store.progress, store.state, locale, {
      setState: (update: (current: PlanState) => PlanState) => {
        store.state = update(store.state)
      },
      setProgress: (update: (current: Progress) => Progress) => {
        store.progress = update(store.progress)
      },
      onPrint: () => {
        store.prints += 1
      },
    })
  return { store, view }
}

describe('the frame of the year', () => {
  it('has 36 weeks in five periods', () => {
    expect(PLAN_PERIOD_ENDS).toEqual([7, 14, 21, 28, 36])
    expect(PLAN_PERIOD_ENDS.at(-1)).toBe(PLAN_WEEKS)
    expect(periodOf(1)).toBe(1)
    expect(periodOf(7)).toBe(1)
    expect(periodOf(8)).toBe(2)
    expect(periodOf(29)).toBe(5)
    expect(periodOf(36)).toBe(5)
    expect(periodStart(1)).toBe(1)
    expect(periodStart(5)).toBe(29)
  })

  it('keeps a week number inside the year', () => {
    expect(clampWeek(0)).toBe(1)
    expect(clampWeek(12)).toBe(12)
    expect(clampWeek(99)).toBe(36)
  })

  it('builds stable task ids', () => {
    expect(taskId('cm2', 12, 'calcul', 3)).toBe('cm2:s12:calcul:3')
    expect(taskId('6e', 1, 'lecon', 1)).toBe('6e:s1:lecon:1')
  })
})

describe('routines', () => {
  it('are valid data', () => {
    for (const routine of PLAN_ROUTINES)
      expect(PlanRoutineSchema.safeParse(routine).success).toBe(true)
    expect(new Set(PLAN_ROUTINES.map((routine) => routine.kind)).size).toBe(
      PLAN_ROUTINES.length,
    )
  })

  it('gives every week its sessions', () => {
    for (let week = 1; week <= PLAN_WEEKS; week += 1) {
      const kinds = routineTasks('cm2', week).map((task) => task.kind)
      const count = (kind: string) =>
        kinds.filter((item) => item === kind).length
      expect(count('calcul')).toBe(4)
      expect(count('dictee')).toBe(1)
      expect(count('lecture')).toBe(5)
      expect(count('cartes')).toBe(3)
      expect(count('redaction') + count('experience')).toBe(1)
      expect(count('redaction')).toBe(week % 2 === 1 ? 1 : 0)
      expect(count('bilan')).toBe(PLAN_PERIOD_ENDS.includes(week) ? 1 : 0)
    }
  })

  it('links each routine to its tool and the review to the evaluations', () => {
    const tasks = routineTasks('6e', 14)
    const pathOf = (kind: string) =>
      tasks.find((task) => task.kind === kind)?.path
    expect(pathOf('calcul')).toBe('/calcul-mental')
    expect(pathOf('dictee')).toBe('/dictees')
    expect(pathOf('cartes')).toBe('/revisions')
    expect(pathOf('experience')).toBe('/experiences')
    expect(pathOf('bilan')).toBe('/evaluations')
    expect(pathOf('lecture')).toBeNull()
    expect(routineTasks('6e', 13).some((task) => task.kind === 'bilan')).toBe(
      false,
    )
    expect(
      routineTasks('6e', 13).find((task) => task.kind === 'redaction')?.path,
    ).toBe('/redactions')
  })

  it('numbers the sessions in the task id', () => {
    const ids = routineTasks('cm2', 3).map((task) => task.id)
    expect(ids).toContain('cm2:s3:calcul:1')
    expect(ids).toContain('cm2:s3:calcul:4')
    expect(ids).toContain('cm2:s3:lecture:5')
    expect(ids).toContain('cm2:s3:redaction:1')
  })
})

describe('lessons over the year', () => {
  it('gives 36 weeks of routines to an empty catalogue', () => {
    const plan = buildPlan([], 'cm2')
    expect(plan.weeks).toHaveLength(36)
    expect(plan.lessonCount).toBe(0)
    expect(plan.overflow).toEqual([])
    expect(plan.weeks.every((week) => week.tasks.length >= 14)).toBe(true)
  })

  it('puts a single lesson in the first week', () => {
    const plan = buildPlan(fake('cm2', 'mathematiques', 1), 'cm2')
    expect(plan.lessonCount).toBe(1)
    expect(weeksOf(plan, 'mathematiques')).toEqual([1])
    expect(lessonsOf(plan.weeks[0])[0]).toMatchObject({
      id: 'cm2:s1:lecon:1',
      path: '/cm2/mathematiques/l1',
      lessonKey: 'cm2/mathematiques/l1',
      minutes: 40,
    })
  })

  it('ignores the other level', () => {
    const lessons = [
      ...fake('cm2', 'francais', 3),
      ...fake('6e', 'francais', 2),
    ]
    expect(buildPlan(lessons, 'cm2').lessonCount).toBe(3)
    expect(buildPlan(lessons, '6e').lessonCount).toBe(2)
    expect(
      allLessons(buildPlan(lessons, '6e')).every((task) =>
        task.id.startsWith('6e:'),
      ),
    ).toBe(true)
  })

  it('spreads one lesson per subject over the whole year, in turn', () => {
    const plan = buildPlan(
      SUBJECT_IDS.flatMap((subject) => fake('cm2', subject, 1)),
      'cm2',
    )
    expect(allLessons(plan).map((task) => task.week)).toEqual([
      1, 7, 13, 19, 25, 31,
    ])
    expect(allLessons(plan).map((task) => task.subject)).toEqual(SUBJECT_IDS)
  })

  it('spreads one subject evenly', () => {
    expect(weeksOf(buildPlan(fake('cm2', 'anglais', 4), 'cm2'), 'anglais'))
      // every ninth week
      .toEqual([1, 10, 19, 28])
    expect(
      weeksOf(buildPlan(fake('cm2', 'anglais', 18), 'cm2'), 'anglais'),
    ).toEqual(Array.from({ length: 18 }, (_unused, index) => 2 * index + 1))
  })

  it('places every lesson once, in catalogue order inside its subject', () => {
    for (const catalogue of [REALISTIC, FULL]) {
      const plan = buildPlan(catalogue, 'cm2')
      const keys = allLessons(plan).map((task) => task.lessonKey)
      expect(keys).toHaveLength(catalogue.length)
      expect(new Set(keys).size).toBe(catalogue.length)
      expect(plan.overflow).toEqual([])
      for (const subject of SUBJECT_IDS) {
        const tasks = allLessons(plan).filter(
          (task) => task.subject === subject,
        )
        const order = [...tasks].sort(
          (left, right) => left.week - right.week || left.day - right.day,
        )
        expect(order.map(place)).toEqual(tasks.map((_task, at) => at + 1))
      }
    }
  })

  it('gives a realistic catalogue one or two lessons every week', () => {
    const plan = buildPlan(REALISTIC, 'cm2')
    const counts = plan.weeks.map((week) => lessonsOf(week).length)
    expect(Math.min(...counts)).toBe(1)
    expect(Math.max(...counts)).toBe(2)
    for (const subject of SUBJECT_IDS) {
      const weeks = weeksOf(plan, subject)
      const stride = PLAN_WEEKS / weeks.length
      const gaps = weeks.slice(1).map((week, at) => week - weeks[at])
      // A subject comes back at its own pace, give or take two weeks.
      expect(Math.min(...gaps)).toBeGreaterThanOrEqual(Math.floor(stride) - 2)
      expect(Math.max(...gaps)).toBeLessThanOrEqual(Math.ceil(stride) + 2)
      expect(weeks[0]).toBeLessThanOrEqual(Math.ceil(stride))
    }
  })

  it('gives maths and French a lesson every week when they have 36', () => {
    const plan = buildPlan(FULL, 'cm2')
    const others = SUBJECT_IDS.filter(
      (subject) => !PLAN_CORE_SUBJECTS.includes(subject),
    )
    for (const week of plan.weeks) {
      const subjects = lessonsOf(week).map((task) => task.subject)
      expect(subjects).toHaveLength(3)
      expect(subjects).toContain('mathematiques')
      expect(subjects).toContain('francais')
      // The other subjects take turns, in the order of the menu.
      expect(subjects).toContain(others[(week.number - 1) % others.length])
    }
  })

  it('shares the weeks in proportion to what each subject has', () => {
    const plan = buildPlan(
      [...fake('cm2', 'mathematiques', 72), ...fake('cm2', 'sciences', 6)],
      'cm2',
    )
    for (const week of plan.weeks)
      expect(
        lessonsOf(week).filter((task) => task.subject === 'mathematiques'),
      ).toHaveLength(2)
    expect(weeksOf(plan, 'sciences')).toEqual([1, 7, 13, 19, 25, 31])
  })

  it('never plans more new lessons than a week can hold', () => {
    const plan = buildPlan(HUGE, 'cm2')
    for (const week of plan.weeks) {
      const minutes = lessonsOf(week).reduce(
        (sum, task) => sum + task.minutes,
        0,
      )
      expect(minutes).toBeLessThanOrEqual(PLAN_WEEK_LESSON_MINUTES)
      expect(lessonsOf(week).length).toBeGreaterThan(0)
    }
    expect(plan.lessonCount + plan.overflow.length).toBe(HUGE.length)
    expect(plan.overflow.length).toBeGreaterThan(0)
    for (const subject of SUBJECT_IDS) {
      const placed = allLessons(plan)
        .filter((task) => task.subject === subject)
        .map(place)
      // Every subject gets its share, and what is planned is the start of it.
      expect(placed.length).toBeGreaterThan(0)
      expect(placed).toEqual(placed.map((_place, at) => at + 1))
    }
  })

  it('takes a lesson longer than the weekly budget when the week is empty', () => {
    const plan = buildPlan(fake('cm2', 'sciences', 2, 400), 'cm2')
    expect(weeksOf(plan, 'sciences')).toEqual([1, 19])
  })

  it('gives unique ids to all tasks of the year', () => {
    for (const catalogue of CATALOGUES) {
      const ids = buildPlan(catalogue, 'cm2').weeks.flatMap((week) =>
        week.tasks.map((task) => task.id),
      )
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids.every((id) => /^cm2:s\d+:[a-z]+:\d+$/.test(id))).toBe(true)
    }
  })

  it('keeps the same plan for the same catalogue', () => {
    expect(buildPlan(REALISTIC, 'cm2')).toEqual(buildPlan(REALISTIC, 'cm2'))
  })

  it('starts each subject at its place in the queue', () => {
    const planned = spreadLessons(REALISTIC)
    expect(planned).toHaveLength(REALISTIC.length)
    expect(planned[0].lesson.key).toBe('cm2/mathematiques/l1')
    expect(planned.map((item) => item.week)).toEqual(
      [...planned.map((item) => item.week)].sort((left, right) => left - right),
    )
  })
})

describe('the five days', () => {
  it('never makes a day longer than a school half-day', () => {
    for (const catalogue of CATALOGUES)
      for (const week of buildPlan(catalogue, 'cm2').weeks)
        for (const day of PLAN_DAYS) {
          expect(dayMinutes(week.tasks, day)).toBeLessThanOrEqual(
            PLAN_DAY_MINUTES,
          )
          expect(
            lessonsOf(week).filter((task) => task.day === day).length,
          ).toBeLessThanOrEqual(PLAN_DAY_LESSONS)
        }
  })

  it('gives every task a day from 1 to 5 and work to every day', () => {
    for (const catalogue of CATALOGUES)
      for (const week of buildPlan(catalogue, 'cm2').weeks) {
        expect(week.tasks.every((task) => PLAN_DAYS.includes(task.day))).toBe(
          true,
        )
        for (const day of PLAN_DAYS)
          expect(dayMinutes(week.tasks, day)).toBeGreaterThan(0)
      }
  })

  it('balances the days of a realistic week', () => {
    for (const week of buildPlan(REALISTIC, 'cm2').weeks) {
      const loads = PLAN_DAYS.map((day) => dayMinutes(week.tasks, day))
      // Under an hour and a half a day, and no day twice as long as needed.
      expect(Math.max(...loads)).toBeLessThanOrEqual(90)
      expect(Math.max(...loads) - Math.min(...loads)).toBeLessThanOrEqual(45)
    }
  })

  it('puts new lessons on the lightest days first', () => {
    const routines = routineTasks('cm2', 1)
    const lessons = [
      ...fake('cm2', 'mathematiques', 1),
      ...fake('cm2', 'sciences', 1),
    ]
    // Day 3 has only reading and cards; days 1 and 5 come next.
    expect(lessonDays(routines, lessons)).toEqual([3, 1])
  })

  it('keeps two lessons of a subject on different days, in order', () => {
    const routines = routineTasks('cm2', 1)
    const days = lessonDays(routines, fake('cm2', 'mathematiques', 5))
    expect([...days].sort()).toEqual([1, 2, 3, 4, 5])
    expect(days).toEqual([...days].sort())
    for (const week of buildPlan(FULL, 'cm2').weeks)
      expect(new Set(lessonsOf(week).map((task) => task.day)).size).toBe(3)
  })

  it('puts French and maths first in each day', () => {
    for (const catalogue of [REALISTIC, FULL, HUGE])
      for (const week of buildPlan(catalogue, 'cm2').weeks)
        for (const day of PLAN_DAYS) {
          const core = week.tasks
            .filter((task) => task.day === day)
            .map((task) => PLAN_CORE_SUBJECTS.includes(task.subject))
          expect(core).toEqual([...core].sort().reverse())
        }
  })

  it('sorts the tasks of a week by day', () => {
    for (const week of buildPlan(FULL, 'cm2').weeks) {
      const days = week.tasks.map((task) => task.day)
      expect(days).toEqual([...days].sort())
    }
  })
})

describe('what is done', () => {
  const plan = buildPlan(REALISTIC, 'cm2')
  const [first, second] = plan.weeks

  it('ticks a lesson by itself when the lesson is done', () => {
    const [lesson] = lessonsOf(first)
    expect(isTaskDone(lesson, EMPTY_PROGRESS)).toBe(false)
    const marked = toggleDone(EMPTY_PROGRESS, lesson.lessonKey ?? '', TODAY)
    expect(isTaskDone(lesson, marked)).toBe(true)
    const passed = recordQuiz(
      EMPTY_PROGRESS,
      lesson.lessonKey ?? '',
      0.7,
      TODAY,
    )
    expect(isTaskDone(lesson, passed)).toBe(true)
    const failed = recordQuiz(
      EMPTY_PROGRESS,
      lesson.lessonKey ?? '',
      0.3,
      TODAY,
    )
    expect(isTaskDone(lesson, failed)).toBe(false)
    // Ticking the task id by hand does nothing for a lesson.
    expect(isTaskDone(lesson, toggleTask(EMPTY_PROGRESS, lesson.id))).toBe(
      false,
    )
  })

  it('ticks and unticks a routine in progress.tasks', () => {
    const ticked = toggleTask(EMPTY_PROGRESS, 'cm2:s1:calcul:1')
    expect(ticked.tasks).toEqual({ 'cm2:s1:calcul:1': true })
    expect(isTaskDone(first.tasks[0], ticked)).toBe(
      first.tasks[0].id === 'cm2:s1:calcul:1',
    )
    expect(toggleTask(ticked, 'cm2:s1:calcul:1').tasks).toEqual({})
    expect(EMPTY_PROGRESS.tasks).toEqual({})
  })

  it('counts the tasks of a week', () => {
    expect(weekProgress(first, EMPTY_PROGRESS)).toEqual({
      done: 0,
      total: first.tasks.length,
      share: 0,
    })
    const half = done(EMPTY_PROGRESS, first.tasks.slice(0, 4))
    expect(weekProgress(first, half).done).toBe(4)
    const all = done(EMPTY_PROGRESS, first.tasks)
    expect(weekProgress(first, all).share).toBe(1)
  })

  it('finds the first week with something left to do', () => {
    expect(currentWeek(plan, EMPTY_PROGRESS)).toBe(1)
    const one = done(EMPTY_PROGRESS, first.tasks)
    expect(currentWeek(plan, one)).toBe(2)
    expect(weekStatus(first, 2, one)).toBe('done')
    expect(weekStatus(second, 2, one)).toBe('current')
    expect(weekStatus(plan.weeks[2], 2, one)).toBe('coming')
    // Work done ahead does not move the current week.
    const ahead = done(EMPTY_PROGRESS, plan.weeks[4].tasks)
    expect(currentWeek(plan, ahead)).toBe(1)
    expect(weekStatus(plan.weeks[4], 1, ahead)).toBe('done')
    const year = done(
      EMPTY_PROGRESS,
      plan.weeks.flatMap((week) => week.tasks),
    )
    expect(currentWeek(plan, year)).toBe(36)
    expect(weekStatus(plan.weeks[35], 36, year)).toBe('done')
  })
})

describe('the screen', () => {
  const plan = buildPlan(REALISTIC, 'cm2')

  it('opens on the current week, grouped by day', () => {
    const { view } = makeStore(plan)
    const screen = view()
    expect(screen.isEmpty).toBe(false)
    expect(screen.week.title).toBe('Semaine 1')
    expect(screen.week.eyebrow).toBe('CM2 · Période 1')
    expect(screen.week.status).toBe('current')
    expect(screen.week.onMyWeek).toBeUndefined()
    expect(screen.week.onPrevious).toBeUndefined()
    expect(screen.week.groups.map((group) => group.title)).toEqual([
      'Jour 1',
      'Jour 2',
      'Jour 3',
      'Jour 4',
      'Jour 5',
    ])
    expect(screen.week.ring.text).toBe(`0/${plan.weeks[0].tasks.length}`)
    expect(screen.levels.map((level) => [level.label, level.isActive])).toEqual(
      [
        ['CM2', true],
        ['6e', false],
      ],
    )
  })

  it('follows the pupil to the first unfinished week', () => {
    const { view } = makeStore(plan, done(EMPTY_PROGRESS, plan.weeks[0].tasks))
    expect(view().week.title).toBe('Semaine 2')
    expect(view().strip.dots[0].status).toBe('done')
    expect(view().strip.dots[1].status).toBe('current')
    expect(view().strip.dots[1].isSelected).toBe(true)
  })

  it('moves freely and comes back with "ma semaine"', () => {
    const { store, view } = makeStore(plan)
    view().week.onNext?.()
    view().week.onNext?.()
    expect(view().week.title).toBe('Semaine 3')
    view().week.onPrevious?.()
    expect(view().week.title).toBe('Semaine 2')
    view().strip.dots[35].onPick()
    expect(view().week.title).toBe('Semaine 36')
    expect(view().week.eyebrow).toBe('CM2 · Période 5')
    expect(view().week.onNext).toBeUndefined()
    view().week.onMyWeek?.()
    expect(store.state.week).toBeNull()
    expect(view().week.title).toBe('Semaine 1')
  })

  it('ticks a routine and keeps the finished week on screen', () => {
    const { store, view } = makeStore(plan)
    const lessonKeys = lessonsOf(plan.weeks[0]).map(
      (task) => task.lessonKey ?? '',
    )
    store.progress = lessonKeys.reduce(
      (progress, key) => toggleDone(progress, key, TODAY),
      store.progress,
    )
    const tick = () =>
      view()
        .week.groups.flatMap((group) => group.tasks)
        .find((task) => !task.isDone)
        ?.onToggle?.()
    for (let count = 0; count < plan.weeks[0].tasks.length; count += 1) tick()
    expect(Object.keys(store.progress.tasks)).toHaveLength(
      plan.weeks[0].tasks.length - lessonKeys.length,
    )
    expect(currentWeek(plan, store.progress)).toBe(2)
    // Still week 1, now done, with a way to the pupil's new week.
    expect(view().week.title).toBe('Semaine 1')
    expect(view().week.isDone).toBe(true)
    expect(view().week.ring.dash.split(' ')[0]).toBe(
      view().week.ring.dash.split(' ')[1],
    )
    view().week.onMyWeek?.()
    expect(view().week.title).toBe('Semaine 2')
  })

  it('lets the pupil untick a routine but not a lesson', () => {
    const { store, view } = makeStore(plan)
    const tasks = () => view().week.groups.flatMap((group) => group.tasks)
    const lesson = tasks().find((task) => task.id.includes(':lecon:'))
    const routine = tasks().find((task) => task.id.includes(':calcul:'))
    expect(lesson?.onToggle).toBeUndefined()
    routine?.onToggle?.()
    expect(store.progress.tasks[routine?.id ?? '']).toBe(true)
    tasks()
      .find((task) => task.id === routine?.id)
      ?.onToggle?.()
    expect(store.progress.tasks).toEqual({})
  })

  it('groups by subject when asked', () => {
    const { view } = makeStore(plan)
    view()
      .week.groupings.find((option) => option.value === 'matiere')
      ?.onPick()
    const screen = view()
    expect(screen.week.groupings.map((option) => option.isActive)).toEqual([
      false,
      true,
    ])
    expect(screen.week.groups.map((group) => group.id)).toEqual([
      'mathematiques',
      'francais',
      'methodologie',
    ])
    const total = screen.week.groups.flatMap((group) => group.tasks).length
    expect(total).toBe(plan.weeks[0].tasks.length)
    expect(screen.week.groups[0].tasks[0].tag).toMatch(/^Jour \d$/)
  })

  it('switches level and goes back to that level’s current week', () => {
    const lessons = [...REALISTIC, ...fake('6e', 'francais', 2)]
    const store = { state: PLAN_INITIAL_STATE }
    const actions = {
      setState: (update: (current: PlanState) => PlanState) => {
        store.state = update(store.state)
      },
      setProgress: () => {},
      onPrint: () => {},
    }
    const view = (level: LevelId) =>
      buildPlanView(
        buildPlan(lessons, store.state.level ?? level),
        EMPTY_PROGRESS,
        store.state,
        'fr',
        actions,
      )
    view('cm2').week.onNext?.()
    expect(store.state.week).toBe(2)
    view('cm2')
      .levels.find((level) => level.value === '6e')
      ?.onPick()
    expect(store.state).toMatchObject({ level: '6e', week: null })
    expect(view('cm2').week.eyebrow).toBe('6e · Période 1')
    expect(view('cm2').levels.map((level) => level.isActive)).toEqual([
      false,
      true,
    ])
  })

  it('says when a level has no lesson yet', () => {
    const { view } = makeStore(buildPlan(REALISTIC, '6e'))
    expect(view().isEmpty).toBe(true)
    expect(view().overflowNote).toBe('')
  })

  it('writes both editions and localises the links', () => {
    const { view } = makeStore(plan)
    const french = view('fr')
    const spanish = view('es')
    expect(spanish.week.title).toBe('Semana 1')
    expect(spanish.week.groups[0].title).toBe('Día 1')
    expect(spanish.sheet.subtitle).toBe('CM2 · Semana 1 · Periodo 1')
    const hrefs = (screen: typeof french) =>
      screen.week.groups.flatMap((group) =>
        group.tasks.map((task) => task.href),
      )
    expect(hrefs(french)).toContain('/calcul-mental')
    expect(hrefs(spanish)).toContain('/es/calcul-mental')
    expect(hrefs(spanish)).toContain('/es/cm2/mathematiques/l1')
    expect(hrefs(french).filter((href) => href === null)).toHaveLength(5)
    expect(french.week.time).toMatch(/^Temps prévu : \d/)
    expect(spanish.week.time).toMatch(/^Tiempo previsto: \d/)
  })

  it('numbers the sessions of a routine and labels the boxes', () => {
    const { view } = makeStore(plan)
    const tasks = view().week.groups.flatMap((group) => group.tasks)
    const calcul = tasks.filter((task) => task.id.includes(':calcul:'))
    expect(calcul.map((task) => task.counter)).toEqual([
      '1/4',
      '2/4',
      '3/4',
      '4/4',
    ])
    expect(calcul[0].checkLabel).toBe('Calcul mental 1/4')
    expect(calcul[0].minutes).toBe('5 min')
    const dictee = tasks.find((task) => task.id.includes(':dictee:'))
    expect(dictee?.counter).toBe('')
    const lesson = tasks.find((task) => task.id.includes(':lecon:'))
    expect(lesson?.checkLabel).toBe('Leçon 1, Leçon à faire')
    expect(lesson?.note).toBe('Nouvelle leçon')
  })

  it('draws 36 dots in five groups, left to right', () => {
    const { view } = makeStore(plan)
    const { strip } = view()
    expect(strip.dots).toHaveLength(36)
    expect(strip.periods).toHaveLength(5)
    expect(strip.viewBox).toBe(`0 0 ${stripWidth()} 64`)
    const xs = strip.dots.map((dot) => dot.x)
    expect(xs).toEqual([...xs].sort((left, right) => left - right))
    expect(dotX(8) - dotX(7)).toBeGreaterThan(dotX(7) - dotX(6))
    expect(xs[35]).toBeLessThan(stripWidth())
    expect(strip.dots[0].label).toBe('Semaine 1, tu en es ici')
    expect(strip.dots[1].label).toBe('Semaine 2, à venir')
    expect(strip.legend.map((item) => item.label)).toEqual([
      'Terminée',
      'Tu en es ici',
      'À venir',
    ])
    const last = strip.periods[4]
    expect(last.x + last.width).toBeLessThanOrEqual(stripWidth())
  })

  it('prepares the sheet to print, always by day', () => {
    const { store, view } = makeStore(plan)
    view()
      .week.groupings.find((option) => option.value === 'matiere')
      ?.onPick()
    const { sheet, onPrint } = view()
    expect(sheet.subtitle).toBe('CM2 · Semaine 1 · Période 1')
    expect(sheet.days.map((day) => day.title)).toEqual([
      'Jour 1',
      'Jour 2',
      'Jour 3',
      'Jour 4',
      'Jour 5',
    ])
    expect(sheet.days.flatMap((day) => day.tasks)).toHaveLength(
      plan.weeks[0].tasks.length,
    )
    onPrint()
    expect(store.prints).toBe(1)
  })

  it('tells how many lessons did not fit', () => {
    const { view } = makeStore(buildPlan(HUGE, 'cm2'))
    expect(view().overflowNote).toMatch(/^\d+ leçons ne tiennent pas/)
    expect(view('es').overflowNote).toMatch(/^\d+ lecciones no caben/)
  })
})

describe('geometry', () => {
  it('fills the ring in proportion', () => {
    expect(ringDash(0, 30)).toBe('0 188.5')
    expect(ringDash(0.5, 30)).toBe('94.25 188.5')
    expect(ringDash(1, 30)).toBe('188.5 188.5')
    expect(ringDash(2, 30)).toBe('188.5 188.5')
  })
})

describe('the list sent to the browser', () => {
  it('keeps only what the plan reads', () => {
    const [lesson] = toPlanLessons([
      {
        ...fake('cm2', 'anglais', 1)[0],
        summary: 'x',
        number: 1,
      } as PlanLesson,
    ])
    expect(Object.keys(lesson).sort()).toEqual([
      'key',
      'level',
      'minutes',
      'path',
      'subject',
      'title',
    ])
  })
})
