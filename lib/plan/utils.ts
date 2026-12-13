import {
  LEVEL_IDS,
  LEVELS,
  SUBJECT_IDS,
  SUBJECT_STYLES,
  SUBJECTS,
} from '@/lib/course/constants'
import type { LevelId, SubjectId } from '@/lib/course/types'
import { formatMinutes } from '@/lib/format/utils'
import { UI } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { localizePath, tx } from '@/lib/i18n/utils'
import {
  PLAN_CORE_SUBJECTS,
  PLAN_DAY_LESSONS,
  PLAN_DAY_RANK,
  PLAN_DAYS,
  PLAN_GROUPINGS,
  PLAN_PERIOD_ENDS,
  PLAN_RING,
  PLAN_ROUTINES,
  PLAN_STATUSES,
  PLAN_STRIP,
  PLAN_TEXT,
  PLAN_WEEK_LESSON_MINUTES,
  PLAN_WEEKS,
} from '@/lib/plan/constants'
import type { PlanRoutine } from '@/lib/plan/schema'
import type {
  Plan,
  PlanActions,
  PlanFill,
  PlanGrouping,
  PlanGroupView,
  PlanLesson,
  PlannedLesson,
  PlanPeriodView,
  PlanRingView,
  PlanState,
  PlanTask,
  PlanTaskKind,
  PlanTaskView,
  PlanView,
  PlanWeek,
  PlanWeekProgress,
  PlanWeekStatus,
} from '@/lib/plan/types'
import type { Progress } from '@/lib/progress/schema'
import { lessonStars } from '@/lib/progress/utils'

const sumMinutes = (items: { minutes: number }[]) =>
  items.reduce((sum, item) => sum + item.minutes, 0)

const sumLengths = (lists: unknown[][]) =>
  lists.reduce((sum, list) => sum + list.length, 0)

const isCore = (subject: SubjectId) => PLAN_CORE_SUBJECTS.includes(subject)

/** Only what the plan reads, so the page ships a short list to the browser. */
export const toPlanLessons = (lessons: PlanLesson[]): PlanLesson[] =>
  lessons.map(({ key, level, subject, title, minutes, path }) => ({
    key,
    level,
    subject,
    title,
    minutes,
    path,
  }))

/** The period, from 1 to 5, a week belongs to. */
export const periodOf = (week: number) => {
  const index = PLAN_PERIOD_ENDS.findIndex((end) => week <= end)
  return index < 0 ? PLAN_PERIOD_ENDS.length : index + 1
}

export const isPeriodEnd = (week: number) => PLAN_PERIOD_ENDS.includes(week)

/** The first week of a period. */
export const periodStart = (period: number) =>
  (PLAN_PERIOD_ENDS[period - 2] ?? 0) + 1

export const clampWeek = (week: number) =>
  Math.min(PLAN_WEEKS, Math.max(1, Math.round(week)))

/** `cm2:s12:calcul:3`: stable as long as the routines keep their days. */
export const taskId = (
  level: LevelId,
  week: number,
  kind: PlanTaskKind,
  n: number,
) => `${level}:s${week}:${kind}:${n}`

export const routineApplies = (routine: PlanRoutine, week: number) =>
  routine.when === 'weekly' ||
  (routine.when === 'odd' && week % 2 === 1) ||
  (routine.when === 'even' && week % 2 === 0) ||
  (routine.when === 'period-end' && isPeriodEnd(week))

/** The habits of one week, one task per session. */
export const routineTasks = (level: LevelId, week: number): PlanTask[] =>
  PLAN_ROUTINES.filter((routine) => routineApplies(routine, week)).flatMap(
    (routine) =>
      routine.days.map((day, index) => ({
        id: taskId(level, week, routine.kind, index + 1),
        kind: routine.kind,
        week,
        n: index + 1,
        count: routine.days.length,
        day,
        minutes: routine.minutes,
        subject: routine.subject,
        title: routine.title,
        note: routine.note,
        path: routine.path,
        lessonKey: null,
      })),
  )

/** Maths and French get their own lesson every week once they have 36. */
const isWeekly = (lessons: PlanLesson[]) =>
  isCore(lessons[0].subject) && lessons.length >= PLAN_WEEKS

/**
 * The week each lesson of one level would go to if every week had room.
 * A subject with a lesson a week keeps its own even pace. The others share
 * one queue: each lesson sits at its place in its subject's year, a little
 * later for each subject so they come in turn, and the queue is cut into 36
 * equal parts. Catalogue order is kept inside a subject, and the result is
 * sorted by week, then by place in the year, so no subject is served first.
 */
export const spreadLessons = (lessons: PlanLesson[]): PlannedLesson[] => {
  const subjects = SUBJECT_IDS.map((subject) =>
    lessons.filter((lesson) => lesson.subject === subject),
  ).filter((list) => list.length > 0)
  const turning = subjects.filter((list) => !isWeekly(list))
  const total = sumLengths(turning)
  const weekly = subjects.filter(isWeekly).flatMap((list) =>
    list.map((lesson, index) => ({
      lesson,
      at: index / list.length,
      week: Math.floor((index * PLAN_WEEKS) / list.length) + 1,
    })),
  )
  const queue = turning
    .flatMap((list, turn) =>
      list.map((lesson, index) => ({
        lesson,
        at: (index + turn / turning.length) / list.length,
      })),
    )
    .sort((left, right) => left.at - right.at)
    .map((item, rank) => ({
      ...item,
      week: Math.floor((rank * PLAN_WEEKS) / total) + 1,
    }))

  return [...weekly, ...queue].sort(
    (left, right) => left.week - right.week || left.at - right.at,
  )
}

/** An empty week takes any lesson; after that the week's limits apply. */
const weekHasRoom = (lessons: PlanLesson[], lesson: PlanLesson) =>
  lessons.length === 0 ||
  (lessons.length < PLAN_DAYS.length * PLAN_DAY_LESSONS &&
    sumMinutes(lessons) + lesson.minutes <= PLAN_WEEK_LESSON_MINUTES)

/**
 * The lessons of one level week by week. A lesson goes to its week, or to the
 * next one with room, and never before the previous lesson of its subject.
 * What still has no week after the 36th is returned in `overflow`.
 */
export const fillWeeks = (lessons: PlanLesson[]): PlanFill => {
  const weeks = Array.from({ length: PLAN_WEEKS }, (): PlanLesson[] => [])
  const last = new Map<SubjectId, number>()
  const overflow: PlanLesson[] = []

  for (const { lesson, week } of spreadLessons(lessons)) {
    const from = Math.max(week, last.get(lesson.subject) ?? 1)
    const isCut = overflow.some((item) => item.subject === lesson.subject)
    const index = isCut
      ? -1
      : weeks.findIndex(
          (list, at) => at + 1 >= from && weekHasRoom(list, lesson),
        )
    if (index < 0) {
      overflow.push(lesson)
      continue
    }
    weeks[index].push(lesson)
    last.set(lesson.subject, index + 1)
  }

  return { weeks, overflow }
}

/** Planned minutes of one day of a week. */
export const dayMinutes = (tasks: PlanTask[], day: number) =>
  sumMinutes(tasks.filter((task) => task.day === day))

const lightest = (days: number[], load: number[]) =>
  days.reduce((best, day) => (load[day - 1] < load[best - 1] ? day : best))

/**
 * A day for each lesson of a week, in the order given. Each lesson goes to the
 * lightest day that has fewer than two lessons, on a day without its subject
 * when there is one. Lessons of one subject then keep their order over the days.
 */
export const lessonDays = (
  routines: PlanTask[],
  lessons: PlanLesson[],
): number[] => {
  const load = PLAN_DAYS.map((day) => dayMinutes(routines, day))
  const taken = PLAN_DAYS.map((): SubjectId[] => [])
  const days = lessons.map((lesson) => {
    const open = PLAN_DAYS.filter(
      (day) => taken[day - 1].length < PLAN_DAY_LESSONS,
    )
    const fresh = open.filter((day) => !taken[day - 1].includes(lesson.subject))
    const day = lightest(
      fresh.length > 0 ? fresh : open.length > 0 ? open : PLAN_DAYS,
      load,
    )
    load[day - 1] += lesson.minutes
    taken[day - 1].push(lesson.subject)
    return day
  })

  return lessons.map((lesson, index) => {
    const mine = lessons.flatMap((item, at) =>
      item.subject === lesson.subject ? [at] : [],
    )
    const sorted = mine
      .map((at) => days[at])
      .sort((left, right) => left - right)
    return sorted[mine.indexOf(index)]
  })
}

/** By day; inside a day French and maths first, then the order of the day. */
const compareTasks = (left: PlanTask, right: PlanTask) =>
  left.day - right.day ||
  Number(isCore(right.subject)) - Number(isCore(left.subject)) ||
  PLAN_DAY_RANK[left.kind] - PLAN_DAY_RANK[right.kind] ||
  left.n - right.n

/** The tasks of one week: its routines and its lessons, sorted for the screen. */
export const weekTasks = (
  level: LevelId,
  week: number,
  lessons: PlanLesson[],
): PlanTask[] => {
  const routines = routineTasks(level, week)
  const days = lessonDays(routines, lessons)

  return [
    ...routines,
    ...lessons.map((lesson, index): PlanTask => ({
      id: taskId(level, week, 'lecon', index + 1),
      kind: 'lecon',
      week,
      n: index + 1,
      count: lessons.length,
      day: days[index],
      minutes: lesson.minutes,
      subject: lesson.subject,
      title: lesson.title,
      note: PLAN_TEXT.lessonNote,
      path: lesson.path,
      lessonKey: lesson.key,
    })),
  ].sort(compareTasks)
}

/** The 36 weeks of one level, from every lesson of the catalogue. */
export const buildPlan = (lessons: PlanLesson[], level: LevelId): Plan => {
  const { weeks, overflow } = fillWeeks(
    lessons.filter((lesson) => lesson.level === level),
  )

  return {
    level,
    lessonCount: sumLengths(weeks),
    overflow,
    weeks: weeks.map((list, index) => ({
      number: index + 1,
      period: periodOf(index + 1),
      tasks: weekTasks(level, index + 1, list),
    })),
  }
}

/** Done by hand on the lesson page, or by passing its quiz. */
export const isLessonDone = (progress: Progress, key: string) => {
  const lesson = progress.lessons[key]
  return lesson !== undefined && (lesson.done || lessonStars(lesson) >= 2)
}

/** A lesson ticks itself; a routine is ticked by the pupil. */
export const isTaskDone = (task: PlanTask, progress: Progress) =>
  task.lessonKey === null
    ? progress.tasks[task.id] === true
    : isLessonDone(progress, task.lessonKey)

export const weekProgress = (
  week: PlanWeek,
  progress: Progress,
): PlanWeekProgress => {
  const total = week.tasks.length
  const done = week.tasks.filter((task) => isTaskDone(task, progress)).length
  return { done, total, share: total === 0 ? 0 : done / total }
}

/** The first week with something left to do; the last one once all is done. */
export const currentWeek = (plan: Plan, progress: Progress) =>
  plan.weeks.find((week) =>
    week.tasks.some((task) => !isTaskDone(task, progress)),
  )?.number ?? PLAN_WEEKS

export const weekStatus = (
  week: PlanWeek,
  current: number,
  progress: Progress,
): PlanWeekStatus =>
  week.tasks.every((task) => isTaskDone(task, progress))
    ? 'done'
    : week.number === current
      ? 'current'
      : 'coming'

/** Ticks a routine, or unticks it. Only ticked tasks are kept. */
export const toggleTask = (progress: Progress, id: string): Progress => {
  const { [id]: wasDone, ...others } = progress.tasks
  return { ...progress, tasks: wasDone ? others : { ...others, [id]: true } }
}

/** `stroke-dasharray` of a ring filled up to a share from 0 to 1. */
export const ringDash = (share: number, radius: number) => {
  const around = 2 * Math.PI * radius
  const filled = Math.min(1, Math.max(0, share)) * around
  return `${Math.round(filled * 100) / 100} ${Math.round(around * 100) / 100}`
}

/** The centre of a week's dot on the strip, in SVG units. */
export const dotX = (week: number) =>
  PLAN_STRIP.pad +
  (week - 0.5) * PLAN_STRIP.step +
  (periodOf(week) - 1) * PLAN_STRIP.gap

export const stripWidth = () =>
  2 * PLAN_STRIP.pad +
  PLAN_WEEKS * PLAN_STRIP.step +
  (PLAN_PERIOD_ENDS.length - 1) * PLAN_STRIP.gap

export const taskView = (
  task: PlanTask,
  progress: Progress,
  grouping: PlanGrouping,
  locale: Locale,
  onToggle?: () => void,
): PlanTaskView => {
  const isDone = isTaskDone(task, progress)
  const title = tx(task.title, locale)
  const counter =
    task.lessonKey === null && task.count > 1 ? `${task.n}/${task.count}` : ''
  const state = tx(isDone ? UI.lessonDone : PLAN_TEXT.lessonToDo, locale)

  return {
    id: task.id,
    title,
    counter,
    note: tx(task.note, locale),
    minutes: formatMinutes(task.minutes),
    tag:
      grouping === 'jour'
        ? tx(SUBJECTS[task.subject].short, locale)
        : `${tx(PLAN_TEXT.day, locale)} ${task.day}`,
    tagClass:
      grouping === 'jour'
        ? SUBJECT_STYLES[task.subject].text
        : 'text-muted-foreground',
    isDone,
    checkLabel:
      task.lessonKey === null
        ? [title, counter].filter(Boolean).join(' ')
        : `${title}, ${state}`,
    href: task.path === null ? null : localizePath(task.path, locale),
    openLabel: `${tx(UI.open, locale)} ${title}`,
    onToggle,
  }
}

/** The tasks of a week by day ("Jour 1"…) or by subject, without empty groups. */
export const groupTasks = (
  week: PlanWeek,
  progress: Progress,
  grouping: PlanGrouping,
  locale: Locale,
  toggleOf?: (task: PlanTask) => (() => void) | undefined,
): PlanGroupView[] => {
  const groups =
    grouping === 'jour'
      ? PLAN_DAYS.map((day) => ({
          id: `jour-${day}`,
          title: `${tx(PLAN_TEXT.day, locale)} ${day}`,
          accent: 'bg-signal',
          tasks: week.tasks.filter((task) => task.day === day),
        }))
      : SUBJECT_IDS.map((subject) => ({
          id: subject,
          title: tx(SUBJECTS[subject].title, locale),
          accent: SUBJECT_STYLES[subject].bg,
          tasks: week.tasks.filter((task) => task.subject === subject),
        }))

  return groups
    .filter((group) => group.tasks.length > 0)
    .map((group) => ({
      ...group,
      meta: formatMinutes(sumMinutes(group.tasks)),
      tasks: group.tasks.map((task) =>
        taskView(task, progress, grouping, locale, toggleOf?.(task)),
      ),
    }))
}

export const ringView = (
  done: PlanWeekProgress,
  locale: Locale,
): PlanRingView => ({
  viewBox: `0 0 ${PLAN_RING.size} ${PLAN_RING.size}`,
  center: PLAN_RING.size / 2,
  radius: PLAN_RING.radius,
  dash: ringDash(done.share, PLAN_RING.radius),
  text: `${done.done}/${done.total}`,
  label: `${done.done} / ${done.total} ${tx(PLAN_TEXT.tasksDone, locale)}`,
})

/** The five rounded boxes behind the dots, one per period. */
export const stripPeriods = (locale: Locale): PlanPeriodView[] =>
  PLAN_PERIOD_ENDS.map((end, index) => {
    const start = periodStart(index + 1)
    return {
      id: index + 1,
      label: `${tx(PLAN_TEXT.period, locale)} ${index + 1}`,
      x: dotX(start) - PLAN_STRIP.step / 2,
      width: (end - start + 1) * PLAN_STRIP.step,
    }
  })

/** "3 leçons ne tiennent pas…", or nothing when every lesson has its week. */
export const overflowNote = (count: number, locale: Locale) =>
  count === 0
    ? ''
    : `${count} ${tx(count === 1 ? PLAN_TEXT.overflowOne : PLAN_TEXT.overflow, locale)}`

/**
 * The whole screen from the plan, the pupil's progress and what is chosen on
 * screen. Ticking a task pins the week on screen, so finishing a week does not
 * swap it for the next one under the pupil's finger.
 */
export const buildPlanView = (
  plan: Plan,
  progress: Progress,
  state: PlanState,
  locale: Locale,
  actions: PlanActions,
): PlanView => {
  const current = currentWeek(plan, progress)
  const number = clampWeek(state.week ?? current)
  const week = plan.weeks[number - 1]
  const status = weekStatus(week, current, progress)
  const level = LEVELS[plan.level].label
  const title = `${tx(PLAN_TEXT.week, locale)} ${number}`
  const period = `${tx(PLAN_TEXT.period, locale)} ${week.period}`
  const goTo = (target: number | null) => () =>
    actions.setState((now) => ({ ...now, week: target }))
  const toggleOf = (task: PlanTask) =>
    task.lessonKey === null
      ? () => {
          actions.setProgress((now) => toggleTask(now, task.id))
          actions.setState((now) => ({ ...now, week: number }))
        }
      : undefined

  return {
    locale,
    isEmpty: plan.lessonCount === 0,
    overflowNote: overflowNote(plan.overflow.length, locale),
    levels: LEVEL_IDS.map((id) => ({
      value: id,
      label: LEVELS[id].label,
      isActive: id === plan.level,
      onPick: () =>
        actions.setState((now) => ({ ...now, level: id, week: null })),
    })),
    week: {
      eyebrow: `${level} · ${period}`,
      title,
      status,
      statusLabel: tx(PLAN_TEXT[status], locale),
      isDone: status === 'done',
      ring: ringView(weekProgress(week, progress), locale),
      time: `${tx(PLAN_TEXT.time, locale)} ${formatMinutes(sumMinutes(week.tasks))}`,
      groupings: PLAN_GROUPINGS.map((grouping) => ({
        value: grouping,
        label: tx(PLAN_TEXT[grouping], locale),
        isActive: grouping === state.grouping,
        onPick: () => actions.setState((now) => ({ ...now, grouping })),
      })),
      groups: groupTasks(week, progress, state.grouping, locale, toggleOf),
      onPrevious: number > 1 ? goTo(number - 1) : undefined,
      onNext: number < PLAN_WEEKS ? goTo(number + 1) : undefined,
      onMyWeek: number === current ? undefined : goTo(null),
    },
    strip: {
      label: tx(PLAN_TEXT.strip, locale),
      viewBox: `0 0 ${stripWidth()} ${PLAN_STRIP.height}`,
      week: number,
      periods: stripPeriods(locale),
      dots: plan.weeks.map((item) => {
        const itemStatus = weekStatus(item, current, progress)
        const itemLabel = tx(PLAN_TEXT[itemStatus], locale).toLowerCase()
        return {
          week: item.number,
          x: dotX(item.number),
          label: `${tx(PLAN_TEXT.week, locale)} ${item.number}, ${itemLabel}`,
          status: itemStatus,
          isSelected: item.number === number,
          onPick: goTo(item.number),
        }
      }),
      legend: PLAN_STATUSES.map((item) => ({
        status: item,
        label: tx(PLAN_TEXT[item], locale),
      })),
    },
    sheet: {
      title: tx(PLAN_TEXT.sheetTitle, locale),
      subtitle: `${level} · ${title} · ${period}`,
      hint: tx(PLAN_TEXT.sheetHint, locale),
      days: groupTasks(week, progress, 'jour', locale),
    },
    onPrint: actions.onPrint,
  }
}

/** Enter and Space pick a dot, as they do on a button. */
export const dotKeyHandler =
  (onPick: () => void) =>
  (event: { key: string; preventDefault: () => void }) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onPick()
    }
  }
