import type { LessonRef } from '@/lib/content/types'
import {
  lessonRows,
  lessonsOfLevel,
  lessonsOfSubject,
  subjectPath,
  subjectProgress,
} from '@/lib/content/utils'
import {
  LEVEL_IDS,
  LEVELS,
  SUBJECT_IDS,
  SUBJECT_STYLES,
  SUBJECTS,
} from '@/lib/course/constants'
import type { SubjectId } from '@/lib/course/types'
import {
  ACTIVITY_STEPS,
  AVATAR_NAMES,
  BACKUP_FILE_PREFIX,
  CHART_BOTTOM,
  CHART_HEIGHT,
  CHART_INSET,
  CHART_LEFT,
  CHART_RIGHT,
  CHART_TICKS,
  CHART_TOP,
  CHART_WIDTH,
  DASHBOARD_TEXT,
  DASHBOARD_WORDS,
  GRID_CELL,
  GRID_GAP,
  GRID_TOP,
  GRID_WEEKS,
  MARKS_SHOWN,
  MENTAL_LABELS,
  NAME_MAX,
  NEXT_ACTIONS,
  PANEL_IDLE,
  PROFILE_LIMIT,
  REPORT_SOURCES,
  SCALE_LEVELS,
  TOOL_CARDS,
} from '@/lib/dashboard/constants'
import type {
  ActivityGridView,
  AdultReportView,
  BackupActions,
  BackupState,
  BackupStep,
  BackupView,
  BoardView,
  MarkRow,
  MarksChartView,
  NextLookKind,
  NextLookView,
  NoticeView,
  PanelSetter,
  ProfileDraft,
  ProfileFormView,
  ProfilePanel,
  ProfilesView,
  PupilSummaryView,
  ScaleRowView,
  SubjectBarView,
  TextValues,
  ToolCardId,
  ToolCardView,
  VaultSetter,
  WeekSummary,
} from '@/lib/dashboard/types'
import {
  formatDate,
  formatGrade,
  formatNumber,
  formatPercent,
  weekdayShort,
} from '@/lib/format/utils'
import { UI } from '@/lib/i18n/constants'
import type { L10n, Locale } from '@/lib/i18n/types'
import { localizePath, tx } from '@/lib/i18n/utils'
import {
  AVATARS,
  EMPTY_PROGRESS,
  MASTERY_SHARE,
  PASS_SHARE,
} from '@/lib/progress/constants'
import { VaultSchema } from '@/lib/progress/schema'
import type { Attempt, Profile, Progress, Vault } from '@/lib/progress/schema'
import {
  activeProfile,
  addDays,
  addProfile,
  daysBetween,
  firstOpen,
  lessonStars,
  recentDays,
  removeProfile,
  streak,
  updateProfile,
} from '@/lib/progress/utils'

const fill = (template: string, values: TextValues) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )

const sum = (numbers: number[]) =>
  numbers.reduce((total, value) => total + value, 0)

/** A sentence of the page in the reader's language, with its values put in. */
export const say = (text: L10n, locale: Locale, values: TextValues = {}) =>
  tx(fill(text[locale], values), locale)

/**
 * "3 jours", "1 jour": a count with its word. French keeps the singular for
 * zero ("0 jour"); Spanish does not ("0 días").
 */
export const countOf = (
  count: number,
  word: keyof typeof DASHBOARD_WORDS,
  locale: Locale,
) => {
  const isSingular = count === 1 || (locale === 'fr' && count === 0)
  const [one, many] = DASHBOARD_WORDS[word][locale]
  return `${formatNumber(count, locale)} ${isSingular ? one : many}`
}

/** A mark as the page writes it: one decimal at most, out of 20. */
export const gradeText = (score: number, locale: Locale) =>
  formatGrade(Math.round(score * 10) / 10, locale)

/** The Monday of the week a day belongs to. */
export const weekStart = (day: string) => {
  const [year, month, date] = day.split('-').map(Number)
  const weekday = new Date(year, month - 1, date).getDay()
  return addDays(day, -((weekday + 6) % 7))
}

/** The first day of the activity grid: the Monday four weeks before this one. */
export const gridStart = (today: string) =>
  addDays(weekStart(today), -7 * (GRID_WEEKS - 1))

/** True once the pupil has done anything at all. */
export const hasAnyWork = (progress: Progress) =>
  Object.values(progress).some((record) => Object.keys(record).length > 0)

export const weekSummary = (progress: Progress, today: string): WeekSummary => {
  const start = weekStart(today)
  const days = recentDays(progress.days, today, daysBetween(start, today) + 1)
  return {
    answers: sum(days.map((day) => day.answers)),
    correct: sum(days.map((day) => day.correct)),
    activeDays: days.filter((day) => day.answers > 0).length,
    lessons: Object.values(progress.lessons).filter(
      (lesson) => lesson.updated >= start && lesson.updated <= today,
    ).length,
  }
}

/** What the mascot says: the week in plain numbers, or a first step. */
export const weekSentences = (
  week: WeekSummary,
  isNew: boolean,
  locale: Locale,
): string[] => {
  if (isNew) return [say(DASHBOARD_TEXT.welcome, locale)]
  const lessons = { lessons: countOf(week.lessons, 'lesson', locale) }
  if (week.answers === 0)
    return [
      week.lessons > 0
        ? say(DASHBOARD_TEXT.weekLessonsOnly, locale, lessons)
        : say(DASHBOARD_TEXT.weekEmpty, locale),
    ]
  const values = {
    days: countOf(week.activeDays, 'day', locale),
    answers: countOf(week.answers, 'question', locale),
    right: countOf(week.correct, 'right', locale),
  }
  return [
    say(
      week.correct > 0 ? DASHBOARD_TEXT.weekFull : DASHBOARD_TEXT.weekPlain,
      locale,
      values,
    ),
    ...(week.lessons > 0
      ? [say(DASHBOARD_TEXT.weekLessons, locale, lessons)]
      : []),
  ]
}

export const pupilSummary = (
  lessons: LessonRef[],
  progress: Progress,
  profile: Profile,
  today: string,
  locale: Locale,
): PupilSummaryView => {
  const week = weekSummary(progress, today)
  const isNew = !hasAnyWork(progress)
  const isIdle = week.answers === 0 && week.lessons === 0
  const run = streak(progress.days, today)
  const next = firstOpen(progress, lessonsOfLevel(lessons, profile.level))
  return {
    greeting: say(DASHBOARD_TEXT.greeting, locale, { name: profile.name }),
    avatar: profile.avatar,
    mood: isIdle ? 'calme' : 'content',
    sentences: weekSentences(week, isNew, locale),
    streak:
      run > 0
        ? `${run} ${tx(run === 1 ? UI.streakOne : UI.streak, locale)}`
        : say(DASHBOARD_TEXT.streakNone, locale),
    hasStreak: run > 0,
    next:
      isIdle && next
        ? {
            href: localizePath(next.path, locale),
            label: tx(isNew ? UI.startHere : UI.continueLesson, locale),
            title: tx(next.title, locale),
          }
        : null,
  }
}

/** 0 for a day without answers, up to 4 for a very full one. */
export const activityLevel = (answers: number) =>
  ACTIVITY_STEPS.filter((step) => answers >= step).length

/** Five weeks of days, Monday to Sunday, ending with the current week. */
export const activityGrid = (
  days: Progress['days'],
  today: string,
  locale: Locale,
): ActivityGridView => {
  const start = gridStart(today)
  const step = GRID_CELL + GRID_GAP
  const cells = Array.from({ length: GRID_WEEKS * 7 }, (_unused, index) => {
    const day = addDays(start, index)
    const answers = days[day]?.answers ?? 0
    const date = formatDate(day, locale)
    const label = say(DASHBOARD_TEXT.gridCell, locale, {
      date,
      answers: countOf(answers, 'answer', locale),
    })
    return {
      day,
      x: (index % 7) * step,
      y: GRID_TOP + Math.floor(index / 7) * step,
      level: activityLevel(answers),
      isToday: day === today,
      isFuture: day > today,
      label:
        day > today
          ? date
          : day === today
            ? say(DASHBOARD_TEXT.gridToday, locale, { label })
            : label,
    }
  })
  const active = recentDays(days, today, daysBetween(start, today) + 1).filter(
    (day) => day.answers > 0,
  )
  return {
    width: 7 * step - GRID_GAP,
    height: GRID_TOP + GRID_WEEKS * step - GRID_GAP,
    size: GRID_CELL,
    headings: cells.slice(0, 7).map((cell) => ({
      x: cell.x + GRID_CELL / 2,
      label: weekdayShort(cell.day, locale),
    })),
    cells,
    rows: active.reverse().map((day) => ({
      day: day.day,
      date: formatDate(day.day, locale),
      answers: formatNumber(day.answers, locale),
      correct: formatNumber(day.correct, locale),
    })),
    summary: say(DASHBOARD_TEXT.gridSummary, locale, {
      days: countOf(active.length, 'workDay', locale),
      answers: countOf(sum(active.map((day) => day.answers)), 'answer', locale),
    }),
    isEmpty: active.length === 0,
  }
}

/** One bar per subject of the level that has lessons, in menu order. */
export const subjectBars = (
  lessons: LessonRef[],
  progress: Progress,
  level: Profile['level'],
  locale: Locale,
): SubjectBarView[] =>
  SUBJECT_IDS.flatMap((subject) => {
    const mine = lessonsOfSubject(lessonsOfLevel(lessons, level), subject)
    if (mine.length === 0) return []
    const summary = subjectProgress(mine, progress, locale)
    const earned = sum(
      mine.map((lesson) => lessonStars(progress.lessons[lesson.key])),
    )
    return [
      {
        id: subject,
        title: tx(SUBJECTS[subject].title, locale),
        href: localizePath(subjectPath(level, subject), locale),
        icon: SUBJECTS[subject].icon,
        style: SUBJECT_STYLES[subject],
        width: `${Math.round(summary.share * 100)}%`,
        doneLabel: summary.label,
        starsLabel: say(DASHBOARD_TEXT.starsOf, locale, {
          earned: countOf(earned, 'star', locale),
          max: mine.length * 3,
        }),
      },
    ]
  })

/** Every attempt of every evaluation (or dictation), oldest first. */
export const allMarks = (attempts: Record<string, Attempt[]>): Attempt[] =>
  Object.values(attempts)
    .flat()
    .sort((left, right) =>
      left.day < right.day ? -1 : left.day > right.day ? 1 : 0,
    )

/** The last `count` marks, oldest first. */
export const recentMarks = (
  attempts: Record<string, Attempt[]>,
  count: number,
): Attempt[] => allMarks(attempts).slice(-count)

const shortDay = (day: string) => {
  const [, month, date] = day.split('-').map(Number)
  return `${date}/${month}`
}

const markRows = (marks: Attempt[], locale: Locale): MarkRow[] =>
  marks.map((mark, index) => ({
    key: `${mark.day}-${index}`,
    date: formatDate(mark.day, locale),
    mark: gradeText(mark.score, locale),
  }))

/** The line chart of marks out of 20: where each point, tick and label goes. */
export const marksChart = (
  marks: Attempt[],
  locale: Locale,
): MarksChartView => {
  const right = CHART_WIDTH - CHART_RIGHT
  const bottom = CHART_HEIGHT - CHART_BOTTOM
  const middle = (CHART_LEFT + right) / 2
  const span = right - CHART_LEFT - 2 * CHART_INSET
  const toY = (score: number) =>
    Math.round((bottom - (score / 20) * (bottom - CHART_TOP)) * 10) / 10
  const toX = (index: number) =>
    marks.length < 2
      ? middle
      : Math.round(
          (CHART_LEFT + CHART_INSET + (index * span) / (marks.length - 1)) * 10,
        ) / 10
  const points = marks.map((mark, index) => ({
    key: `${mark.day}-${index}`,
    x: toX(index),
    y: toY(mark.score),
    labelY: toY(mark.score) - 10,
    label: formatNumber(Math.round(mark.score * 10) / 10, locale),
    date: shortDay(mark.day),
  }))
  const grades = marks.map((mark) => gradeText(mark.score, locale))
  return {
    isEmpty: marks.length === 0,
    width: CHART_WIDTH,
    height: CHART_HEIGHT,
    left: CHART_LEFT,
    right,
    middle,
    tickX: CHART_LEFT - 6,
    dateY: bottom + 16,
    titleY: CHART_HEIGHT - 6,
    ticks: CHART_TICKS.map((tick) => ({
      y: toY(tick),
      labelY: toY(tick) + 3.5,
      label: String(tick),
    })),
    points,
    line: points.map((point) => `${point.x},${point.y}`).join(' '),
    label: say(DASHBOARD_TEXT.marksLabel, locale, { list: grades.join(', ') }),
    caption:
      marks.length === 0
        ? ''
        : say(DASHBOARD_TEXT.marksCaption, locale, {
            last: grades[grades.length - 1],
            best: gradeText(
              Math.max(...marks.map((mark) => mark.score)),
              locale,
            ),
          }),
    rows: markRows(marks, locale),
  }
}

export const countWords = (text: string) =>
  text.trim() === '' ? 0 : text.trim().split(/\s+/).length

const mentalLines = (progress: Progress, locale: Locale) =>
  Object.entries(progress.mental)
    .filter(([, record]) => record.rounds > 0 || record.best > 0)
    .map(([key, record]) =>
      say(DASHBOARD_TEXT.mentalRecord, locale, {
        skill: tx(MENTAL_LABELS[key] ?? key, locale),
        best: countOf(record.best, 'rightAnswer', locale),
        rounds: countOf(record.rounds, 'round', locale),
      }),
    )

const dictationLines = (progress: Progress, locale: Locale) => {
  const marks = allMarks(progress.dictations)
  if (marks.length === 0) return []
  return [
    say(DASHBOARD_TEXT.dictationSummary, locale, {
      count: countOf(marks.length, 'dictation', locale),
      last: gradeText(marks[marks.length - 1].score, locale),
      best: gradeText(Math.max(...marks.map((mark) => mark.score)), locale),
    }),
  ]
}

const writingLines = (progress: Progress, locale: Locale) => {
  const words = Object.values(progress.writings)
    .map((draft) => countWords(draft.text))
    .filter((count) => count > 0)
  if (words.length === 0) return []
  return [
    say(DASHBOARD_TEXT.writingSummary, locale, {
      drafts: countOf(words.length, 'draft', locale),
      words: countOf(sum(words), 'word', locale),
    }),
  ]
}

const experimentLines = (progress: Progress, locale: Locale) => {
  const logs = Object.values(progress.experiments)
  const done = logs.filter((log) => log.done).length
  const open = logs.filter(
    (log) =>
      !log.done &&
      `${log.prediction}${log.observation}${log.conclusion}`.trim() !== '',
  ).length
  return [
    ...(done > 0 ? [`${countOf(done, 'experimentDone', locale)}.`] : []),
    ...(open > 0 ? [`${countOf(open, 'experimentOpen', locale)}.`] : []),
  ]
}

/** What one practice tool has to report; empty when nothing was done yet. */
export const toolLines = (
  id: ToolCardId,
  progress: Progress,
  locale: Locale,
): string[] =>
  id === 'mental'
    ? mentalLines(progress, locale)
    : id === 'dictations'
      ? dictationLines(progress, locale)
      : id === 'writings'
        ? writingLines(progress, locale)
        : experimentLines(progress, locale)

export const toolCards = (progress: Progress, locale: Locale): ToolCardView[] =>
  TOOL_CARDS.map((card) => {
    const lines = toolLines(card.id, progress, locale)
    return {
      id: card.id,
      title: tx(card.title, locale),
      icon: card.icon,
      lines: lines.length > 0 ? lines : [tx(card.empty, locale)],
      isEmpty: lines.length === 0,
      link: {
        href: localizePath(card.path, locale),
        label: tx(card.link, locale),
      },
    }
  })

/** How many of these lessons sit at 0, 1, 2 and 3 stars. */
export const starCounts = (lessons: LessonRef[], progress: Progress) =>
  SCALE_LEVELS.map(
    (level) =>
      lessons.filter(
        (lesson) => lessonStars(progress.lessons[lesson.key]) === level.stars,
      ).length,
  )

/** The scale table: one row per subject of the level that has lessons. */
export const scaleRows = (
  lessons: LessonRef[],
  progress: Progress,
  locale: Locale,
): ScaleRowView[] =>
  SUBJECT_IDS.flatMap((subject) => {
    const mine = lessonsOfSubject(lessons, subject)
    return mine.length === 0
      ? []
      : [
          {
            id: subject,
            title: tx(SUBJECTS[subject].short, locale),
            counts: starCounts(mine, progress),
          },
        ]
  })

/**
 * The lesson of a subject an adult should look at first: one whose quiz was
 * tried without passing, then one merely started, then the next new one, then
 * one passed but not mastered.
 */
export const nextLook = (
  subject: SubjectId,
  lessons: LessonRef[],
  progress: Progress,
  locale: Locale,
): NextLookView => {
  const rows = lessonRows(lessons, progress, locale)
  const tries = (key: string) => progress.lessons[key]?.quizTries ?? 0
  const tried = rows.find((row) => row.stars === 1 && tries(row.key) > 0)
  const pick =
    tried ??
    rows.find((row) => row.stars === 1) ??
    rows.find((row) => row.stars === 0) ??
    rows.find((row) => row.stars === 2)
  const kind: NextLookKind = !pick
    ? 'none'
    : pick.stars === 1
      ? 'retry'
      : pick.stars === 0
        ? 'start'
        : 'strengthen'
  const best = formatPercent(
    pick ? (progress.lessons[pick.key]?.quizBest ?? 0) : 0,
    locale,
  )
  return {
    id: subject,
    subject: tx(SUBJECTS[subject].short, locale),
    kind,
    action: tx(NEXT_ACTIONS[kind], locale),
    lesson: pick ? { href: pick.href, label: pick.label } : null,
    detail:
      !pick || kind === 'start'
        ? ''
        : kind === 'strengthen'
          ? say(DASHBOARD_TEXT.nextPassed, locale, { best })
          : pick === tried
            ? say(DASHBOARD_TEXT.nextTried, locale, {
                tries: countOf(tries(pick.key), 'time', locale),
                best,
              })
            : say(DASHBOARD_TEXT.nextStarted, locale),
  }
}

/** The adult's part: the scale table, what to look at next, the marks. */
export const adultReport = (
  lessons: LessonRef[],
  progress: Progress,
  profile: Profile,
  today: string,
  locale: Locale,
): AdultReportView => {
  const level = LEVELS[profile.level].label
  const mine = lessonsOfLevel(lessons, profile.level)
  const days = recentDays(
    progress.days,
    today,
    daysBetween(gridStart(today), today) + 1,
  ).filter((day) => day.answers > 0)
  const answers = sum(days.map((day) => day.answers))
  const lists = [
    {
      id: 'evaluations' as const,
      title: tx(DASHBOARD_TEXT.marksKind, locale),
      attempts: progress.evaluations,
    },
    {
      id: 'dictations' as const,
      title: tx(TOOL_CARDS[1].title, locale),
      attempts: progress.dictations,
    },
  ]
  return {
    title: say(DASHBOARD_TEXT.adultTitle, locale, { name: profile.name }),
    heading: `${level} · ${formatDate(today, locale)}`,
    intro: say(DASHBOARD_TEXT.adultIntro, locale, { level }),
    caveat: say(DASHBOARD_TEXT.adultCaveat, locale, {
      pass: formatPercent(PASS_SHARE, locale),
      mastery: formatPercent(MASTERY_SHARE, locale),
    }),
    caption: say(DASHBOARD_TEXT.scaleCaption, locale, { level }),
    levels: SCALE_LEVELS.map((item) => ({
      stars: item.stars,
      report: tx(item.report, locale),
      course: tx(item.course, locale),
    })),
    rows: scaleRows(mine, progress, locale),
    next: SUBJECT_IDS.flatMap((subject) => {
      const ofSubject = lessonsOfSubject(mine, subject)
      return ofSubject.length === 0
        ? []
        : [nextLook(subject, ofSubject, progress, locale)]
    }),
    facts:
      answers === 0
        ? say(DASHBOARD_TEXT.factsEmpty, locale)
        : say(DASHBOARD_TEXT.factsFull, locale, {
            days: countOf(days.length, 'workDay', locale),
            answers: countOf(answers, 'answer', locale),
            share: formatPercent(
              sum(days.map((day) => day.correct)) / answers,
              locale,
            ),
          }),
    marks: lists.flatMap((list) => {
      const marks = recentMarks(list.attempts, MARKS_SHOWN)
      return marks.length === 0
        ? []
        : [
            {
              id: list.id,
              title: list.title,
              items: markRows(marks, locale).reverse(),
            },
          ]
    }),
    sources: REPORT_SOURCES.map((source) => ({
      url: source.url,
      label: tx(source.label, locale),
    })),
  }
}

/**
 * Everything the page shows about the active pupil, or null while the date is
 * unknown: the server render and the first client render stay identical.
 */
export const buildBoard = (
  lessons: LessonRef[],
  progress: Progress,
  profile: Profile,
  today: string,
  locale: Locale,
): BoardView | null =>
  today === ''
    ? null
    : {
        summary: pupilSummary(lessons, progress, profile, today, locale),
        grid: activityGrid(progress.days, today, locale),
        subjectsTitle: say(DASHBOARD_TEXT.subjectsTitle, locale, {
          level: LEVELS[profile.level].label,
        }),
        subjects: subjectBars(lessons, progress, profile.level, locale),
        marks: marksChart(
          recentMarks(progress.evaluations, MARKS_SHOWN),
          locale,
        ),
        tools: toolCards(progress, locale),
        report: adultReport(lessons, progress, profile, today, locale),
      }

/** A typed name made safe to keep: single spaces, no edges, 24 characters. */
export const cleanName = (raw: string) =>
  raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX).trim()

/** The first `eleve-<n>` no pupil of the device uses. */
export const nextProfileId = (profiles: Profile[]) => {
  const taken = profiles.map((profile) => profile.id)
  const candidates = Array.from(
    { length: profiles.length + 1 },
    (_unused, index) => `eleve-${index + 1}`,
  )
  return candidates.find((id) => !taken.includes(id)) ?? candidates[0]
}

/** The first avatar colour nobody has yet, so siblings start out different. */
export const freeAvatar = (profiles: Profile[]): Profile['avatar'] =>
  AVATARS.find(
    (avatar) => !profiles.some((profile) => profile.avatar === avatar),
  ) ?? AVATARS[0]

export const switchProfile = (vault: Vault, id: string): Vault =>
  vault.profiles.some((profile) => profile.id === id)
    ? { ...vault, activeId: id }
    : vault

/** Adds a pupil with a fresh id and nothing done, and makes them active. */
export const createProfile = (vault: Vault, draft: ProfileDraft): Vault => {
  const name = cleanName(draft.name)
  if (name === '' || vault.profiles.length >= PROFILE_LIMIT) return vault
  const id = nextProfileId(vault.profiles)
  const added = addProfile(vault, { ...draft, id, name })
  return {
    ...added,
    data: Object.fromEntries(
      Object.entries(added.data).filter(([key]) => key !== id),
    ),
  }
}

/** Renames a pupil or changes their avatar or level; an empty name is ignored. */
export const saveProfile = (
  vault: Vault,
  id: string,
  draft: ProfileDraft,
): Vault => {
  const name = cleanName(draft.name)
  return name === '' ? vault : updateProfile(vault, id, { ...draft, name })
}

const profileForm = (
  draft: ProfileDraft,
  labels: { title: string; save: string },
  locale: Locale,
  onDraft: (draft: ProfileDraft) => void,
  onSave: () => void,
  onCancel: () => void,
): ProfileFormView => ({
  title: labels.title,
  name: draft.name,
  canSave: cleanName(draft.name) !== '',
  saveLabel: labels.save,
  avatars: AVATARS.map((avatar) => ({
    id: avatar,
    label: tx(AVATAR_NAMES[avatar], locale),
    isPicked: draft.avatar === avatar,
    onPick: () => onDraft({ ...draft, avatar }),
  })),
  levels: LEVEL_IDS.map((level) => ({
    id: level,
    label: LEVELS[level].label,
    isPicked: draft.level === level,
    onPick: () => onDraft({ ...draft, level }),
  })),
  onName: (event) =>
    onDraft({ ...draft, name: event.target.value.slice(0, NAME_MAX) }),
  onSubmit: (event) => {
    event.preventDefault()
    if (cleanName(draft.name) !== '') onSave()
  },
  onCancel,
})

/** The pupils of the device with everything the list can do to them. */
export const buildProfiles = (
  vault: Vault,
  panel: ProfilePanel,
  locale: Locale,
  setVault: VaultSetter,
  setPanel: PanelSetter,
): ProfilesView => {
  const active = activeProfile(vault)
  const canAdd = vault.profiles.length < PROFILE_LIMIT
  const canRemove = vault.profiles.length > 1
  const limit = { max: PROFILE_LIMIT }
  const close = () => setPanel(PANEL_IDLE)

  return {
    intro: say(DASHBOARD_TEXT.profilesIntro, locale, limit),
    rows: vault.profiles.map((profile) => {
      const { id, name, avatar, level } = profile
      const values = { name }
      return {
        id,
        name,
        avatar,
        level: LEVELS[level].label,
        isActive: id === active.id,
        canRemove,
        switchLabel: say(DASHBOARD_TEXT.profileSwitchName, locale, values),
        editLabel: say(DASHBOARD_TEXT.profileEditName, locale, values),
        removeLabel: say(DASHBOARD_TEXT.profileRemoveName, locale, values),
        form:
          panel.kind === 'edit' && panel.id === id
            ? profileForm(
                panel.draft,
                {
                  title: say(DASHBOARD_TEXT.profileEditName, locale, values),
                  save: tx(DASHBOARD_TEXT.formSave, locale),
                },
                locale,
                (draft) => setPanel({ kind: 'edit', id, draft }),
                () => {
                  setVault((current) => saveProfile(current, id, panel.draft))
                  close()
                },
                close,
              )
            : null,
        removal:
          panel.kind === 'remove' && panel.id === id && canRemove
            ? {
                question: say(DASHBOARD_TEXT.profileRemoveAsk, locale, values),
                confirmLabel: say(
                  DASHBOARD_TEXT.profileRemoveYes,
                  locale,
                  values,
                ),
                onConfirm: () => {
                  setVault((current) => removeProfile(current, id))
                  close()
                },
                onCancel: close,
              }
            : null,
        onSwitch: () => {
          setVault((current) => switchProfile(current, id))
          close()
        },
        onEdit: () =>
          setPanel({ kind: 'edit', id, draft: { name, avatar, level } }),
        onAskRemove: () => setPanel({ kind: 'remove', id }),
      }
    }),
    addForm:
      panel.kind === 'add' && canAdd
        ? profileForm(
            panel.draft,
            {
              title: tx(DASHBOARD_TEXT.formAdd, locale),
              save: tx(DASHBOARD_TEXT.formCreate, locale),
            },
            locale,
            (draft) => setPanel({ kind: 'add', draft }),
            () => {
              setVault((current) => createProfile(current, panel.draft))
              close()
            },
            close,
          )
        : null,
    canAdd,
    notes: [
      ...(canAdd ? [] : [say(DASHBOARD_TEXT.profileFull, locale, limit)]),
      ...(canRemove ? [] : [say(DASHBOARD_TEXT.profileLast, locale)]),
    ],
    onAdd: () =>
      setPanel({
        kind: 'add',
        draft: {
          name: '',
          avatar: freeAvatar(vault.profiles),
          level: active.level,
        },
      }),
  }
}

/** `quetzal-sauvegarde-2026-12-12.json`. */
export const backupFileName = (day: string) =>
  `${BACKUP_FILE_PREFIX}-${day}.json`

/**
 * The text of a backup file: the vault with every pupil's data complete, so
 * the file always passes `VaultSchema` when it comes back.
 */
export const serializeVault = (vault: Vault) =>
  JSON.stringify(
    {
      ...vault,
      data: Object.fromEntries(
        vault.profiles.map((profile) => [
          profile.id,
          { ...EMPTY_PROGRESS, ...vault.data[profile.id] },
        ]),
      ),
    },
    null,
    2,
  )

/**
 * Reads the text of a backup file. Null when it is not JSON, does not fit
 * `VaultSchema`, or names the same pupil twice. Data without a pupil is
 * dropped and the active pupil is always one of the file's.
 */
export const parseBackup = (text: string): Vault | null => {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return null
  }
  const parsed = VaultSchema.safeParse(raw)
  if (!parsed.success) return null
  const vault = parsed.data
  const ids = vault.profiles.map((profile) => profile.id)
  if (new Set(ids).size !== ids.length) return null
  return {
    ...vault,
    activeId: ids.includes(vault.activeId) ? vault.activeId : ids[0],
    data: Object.fromEntries(
      Object.entries(vault.data).filter(([id]) => ids.includes(id)),
    ),
  }
}

/** "Lina (CM2), Tomás (6e)". */
export const pupilList = (vault: Vault) =>
  vault.profiles
    .map((profile) => `${profile.name} (${LEVELS[profile.level].label})`)
    .join(', ')

/** The backup section: its messages and the questions asked before a change. */
export const buildBackup = (
  vault: Vault,
  state: BackupState,
  locale: Locale,
  actions: BackupActions,
): BackupView => {
  const { name } = activeProfile(vault)
  const pupils = countOf(vault.profiles.length, 'pupil', locale)
  const notices: Partial<Record<BackupStep, NoticeView>> = {
    downloaded: {
      tone: 'done',
      text: say(DASHBOARD_TEXT.backupDownloaded, locale, {
        file: state.file,
        pupils,
      }),
    },
    invalid: {
      tone: 'problem',
      text: say(DASHBOARD_TEXT.backupInvalid, locale),
    },
    restored: {
      tone: 'done',
      text: say(DASHBOARD_TEXT.backupRestored, locale, { pupils }),
    },
    resetDone: {
      tone: 'done',
      text: say(DASHBOARD_TEXT.resetDone, locale, { name }),
    },
  }
  return {
    notice: notices[state.step] ?? null,
    restore:
      state.step === 'restore' && state.incoming
        ? {
            question: say(DASHBOARD_TEXT.backupRestoreAsk, locale, {
              incoming: countOf(
                state.incoming.profiles.length,
                'pupil',
                locale,
              ),
              names: pupilList(state.incoming),
              current: pupils,
              currentNames: pupilList(vault),
            }),
            confirmLabel: tx(DASHBOARD_TEXT.backupRestoreYes, locale),
            onConfirm: actions.onRestore,
            onCancel: actions.onCancel,
          }
        : null,
    reset:
      state.step === 'reset'
        ? {
            question: say(DASHBOARD_TEXT.resetAsk, locale, { name }),
            confirmLabel: say(DASHBOARD_TEXT.resetYes, locale, { name }),
            onConfirm: actions.onReset,
            onCancel: actions.onCancel,
          }
        : null,
    resetTitle: say(DASHBOARD_TEXT.resetTitle, locale, { name }),
    resetHelp: say(DASHBOARD_TEXT.resetHelp, locale, { name }),
    onDownload: actions.onDownload,
    onFile: actions.onFile,
    onAskReset: actions.onAskReset,
  }
}
