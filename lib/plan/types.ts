import type { LessonRef } from '@/lib/content/types'
import type { LevelId, SubjectId } from '@/lib/course/types'
import type { Locale, Txt } from '@/lib/i18n/types'
import type { PlanRoutine } from '@/lib/plan/schema'
import type { Progress } from '@/lib/progress/schema'

/** What the plan needs from a lesson. A `LessonRef` fits. */
export type PlanLesson = Pick<
  LessonRef,
  'key' | 'level' | 'subject' | 'title' | 'minutes' | 'path'
>

export type PlanTaskKind = 'lecon' | PlanRoutine['kind']

export type PlanTask = {
  /** `<level>:s<week>:<kind>:<n>`: the key of a routine in `progress.tasks`. */
  id: string
  kind: PlanTaskKind
  week: number
  /** Place among the tasks of its kind in the week, from 1. */
  n: number
  /** How many tasks of its kind the week holds. */
  count: number
  /** The suggested day, from 1 to 5. */
  day: number
  minutes: number
  subject: SubjectId
  title: Txt
  note: Txt
  /** French path of the lesson or the tool; null when there is nothing to open. */
  path: string | null
  /** Progress key of the lesson; null for a routine, which the pupil ticks. */
  lessonKey: string | null
}

export type PlanWeek = {
  /** From 1 to 36. */
  number: number
  /** From 1 to 5. */
  period: number
  /** Sorted by day, then in the order of the day. */
  tasks: PlanTask[]
}

export type Plan = {
  level: LevelId
  weeks: PlanWeek[]
  /** Lessons placed in the 36 weeks. */
  lessonCount: number
  /** Lessons that did not fit without overloading a week, in catalogue order. */
  overflow: PlanLesson[]
}

/** A lesson and the week (from 1) it would go to if every week had room. */
export type PlannedLesson = {
  lesson: PlanLesson
  week: number
  /** Its place in its subject's year, from 0 to 1. */
  at: number
}

/** The lessons of each week (index 0 is week 1) and those left without a week. */
export type PlanFill = {
  weeks: PlanLesson[][]
  overflow: PlanLesson[]
}

export type PlanWeekStatus = 'done' | 'current' | 'coming'

export type PlanGrouping = 'jour' | 'matiere'

export type PlanState = {
  /** Null follows the profile's level. */
  level: LevelId | null
  /** Null follows the pupil's current week. */
  week: number | null
  grouping: PlanGrouping
}

export type PlanActions = {
  setState: (update: (current: PlanState) => PlanState) => void
  setProgress: (update: (current: Progress) => Progress) => void
  onPrint: () => void
}

export type PlanWeekProgress = {
  done: number
  total: number
  /** From 0 to 1. */
  share: number
}

export type PlanOption = {
  value: string
  label: string
  isActive: boolean
  onPick: () => void
}

export type PlanTaskView = {
  id: string
  title: string
  /** "2/4" for a routine with several sessions, otherwise empty. */
  counter: string
  note: string
  minutes: string
  /** The subject when tasks are grouped by day, the day when by subject. */
  tag: string
  tagClass: string
  isDone: boolean
  /** Read by assistive tech on the box: what it is and whether it is done. */
  checkLabel: string
  href: string | null
  openLabel: string
  /** Missing on a lesson: its box fills when the lesson is done. */
  onToggle?: () => void
}

export type PlanGroupView = {
  id: string
  title: string
  /** Planned time of the group. */
  meta: string
  /** Background class of the small colour bar. */
  accent: string
  tasks: PlanTaskView[]
}

export type PlanDotView = {
  week: number
  x: number
  label: string
  status: PlanWeekStatus
  isSelected: boolean
  onPick: () => void
}

export type PlanPeriodView = {
  id: number
  label: string
  x: number
  width: number
}

export type PlanStripView = {
  label: string
  viewBox: string
  /** The week on screen: the strip keeps it in view. */
  week: number
  periods: PlanPeriodView[]
  dots: PlanDotView[]
  legend: PlanLegendItem[]
}

export type PlanLegendItem = {
  status: PlanWeekStatus
  label: string
}

export type PlanRingView = {
  viewBox: string
  center: number
  radius: number
  /** `stroke-dasharray` of the arc already done. */
  dash: string
  /** "8/14". */
  text: string
  /** "8 / 14 tâches faites". */
  label: string
}

export type PlanWeekView = {
  /** "CM2 · Période 2". */
  eyebrow: string
  /** "Semaine 12". */
  title: string
  status: PlanWeekStatus
  statusLabel: string
  isDone: boolean
  ring: PlanRingView
  /** "Temps prévu : 5 h 10". */
  time: string
  groupings: PlanOption[]
  groups: PlanGroupView[]
  /** Undefined at the first and the last week. */
  onPrevious?: () => void
  onNext?: () => void
  /** Undefined when the week on screen is the pupil's current week. */
  onMyWeek?: () => void
}

export type PlanSheetView = {
  title: string
  /** "CM2 · Semaine 12 · Période 2". */
  subtitle: string
  hint: string
  days: PlanGroupView[]
}

/** Everything the plan screen shows, ready to render. */
export type PlanView = {
  locale: Locale
  levels: PlanOption[]
  isEmpty: boolean
  /** A sentence when some lessons did not fit in the year, otherwise empty. */
  overflowNote: string
  week: PlanWeekView
  strip: PlanStripView
  sheet: PlanSheetView
  onPrint: () => void
}

export type PlanViewProps = {
  lessons: LessonRef[]
  locale: Locale
}

export type PlanBoardProps = {
  lessons: PlanLesson[]
}

export type PlanSwitchProps = {
  /** Read by assistive tech; not shown. */
  label: string
  options: PlanOption[]
}

export type PlanStripProps = {
  strip: PlanStripView
}

export type PlanRingProps = {
  ring: PlanRingView
}

export type PlanWeekCardProps = {
  week: PlanWeekView
  locale: Locale
}

export type PlanGroupProps = {
  group: PlanGroupView
}

export type PlanTaskRowProps = {
  task: PlanTaskView
}

export type PlanSheetProps = {
  sheet: PlanSheetView
}

export type PlanEmptyProps = {
  text: string
}
