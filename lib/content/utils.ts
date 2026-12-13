import { z } from 'zod'

import { ChapterSchema } from '@/lib/content/schema'
import type { Lesson, SubjectCourse } from '@/lib/content/schema'
import type {
  ContentIssue,
  LessonRef,
  LessonRowView,
  SectionLink,
  SubjectProgressView,
} from '@/lib/content/types'
import type { LevelId, SubjectId } from '@/lib/course/types'
import type { Exercise } from '@/lib/exercises/schema'
import { clozeParts, parseNumber } from '@/lib/exercises/utils'
import { UI } from '@/lib/i18n/constants'
import type { Locale, Txt } from '@/lib/i18n/types'
import { localizePath, tx } from '@/lib/i18n/utils'
import type { LabSpec } from '@/lib/labs/schema'
import { STAR_LABELS } from '@/lib/progress/constants'
import type { Progress } from '@/lib/progress/schema'
import { countDone, lessonStars } from '@/lib/progress/utils'

export const lessonKey = (level: LevelId, subject: SubjectId, slug: string) =>
  `${level}/${subject}/${slug}`

export const subjectPath = (level: LevelId, subject: SubjectId) =>
  `/${level}/${subject}`

export const lessonPath = (level: LevelId, subject: SubjectId, slug: string) =>
  `/${level}/${subject}/${slug}`

/** Every lesson of a list of courses, without its content, in teaching order. */
export const toLessonRefs = (courses: SubjectCourse[]): LessonRef[] =>
  courses.flatMap((course) => {
    let number = 0
    return course.chapters.flatMap((chapter) =>
      chapter.lessons.map((lesson) => {
        number += 1
        return {
          key: lessonKey(course.level, course.subject, lesson.slug),
          level: course.level,
          subject: course.subject,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          slug: lesson.slug,
          title: lesson.title,
          summary: lesson.summary,
          minutes: lesson.minutes,
          path: lessonPath(course.level, course.subject, lesson.slug),
          number,
        }
      }),
    )
  })

export const sectionLinks = (lesson: Lesson, locale: Locale): SectionLink[] =>
  lesson.sections.map((section) => ({
    id: section.id,
    title: tx(section.title, locale),
  }))

/** The table of contents of a lesson page: its sections, then the fixed ones. */
export const lessonToc = (lesson: Lesson, locale: Locale): SectionLink[] => [
  ...sectionLinks(lesson, locale),
  { id: 'a-retenir', title: tx(UI.keyPoints, locale) },
  { id: 'entrainement', title: tx(UI.practice, locale) },
  { id: 'quiz', title: tx(UI.quiz, locale) },
]

export const buildSectionLinks = (sections: SectionLink[], activeId: string) =>
  sections.map((section) => ({
    ...section,
    href: `#${section.id}`,
    isActive: section.id === activeId,
  }))

/** Every exercise of a lesson: inline checks, practice and quiz. */
export const lessonExercises = (lesson: Lesson): Exercise[] => [
  ...lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'check' ? [block.exercise] : [],
    ),
  ),
  ...lesson.practice,
  ...lesson.quiz,
]

export const lessonLabs = (lesson: Lesson): LabSpec[] =>
  lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'lab' ? [block.lab] : [],
    ),
  )

const hasReading = (lesson: Lesson) =>
  lesson.sections.some((section) =>
    section.blocks.some((block) => block.kind === 'reading'),
  )

const duplicates = (ids: string[]) => [
  ...new Set(ids.filter((id, index) => ids.indexOf(id) !== index)),
]

const gapIds = (text: string) =>
  clozeParts(text).flatMap((part) => (part.gapId ? [part.gapId] : []))

const sameGaps = (text: Txt, expected: string[]) =>
  (['fr', 'es'] as const).every((locale) => {
    const found = gapIds(tx(text, locale))
    return (
      found.length === expected.length &&
      expected.every((id) => found.includes(id))
    )
  })

/** What the schema cannot see in one exercise: answers that point nowhere. */
export const exerciseIssues = (exercise: Exercise): string[] => {
  const issues: string[] = []
  if (exercise.kind === 'choice' || exercise.kind === 'multi') {
    const ids = exercise.options.map((option) => option.id)
    if (duplicates(ids).length > 0) issues.push('two options share an id')
    const answers =
      exercise.kind === 'choice' ? [exercise.answer] : exercise.answers
    if (answers.some((answer) => !ids.includes(answer)))
      issues.push('the answer is not one of the options')
    if (exercise.kind === 'multi' && exercise.answers.length === ids.length)
      issues.push('every option is right, so nothing is asked')
  }
  if (exercise.kind === 'input' && exercise.mode === 'number')
    if (exercise.answers.some((answer) => Number.isNaN(parseNumber(answer))))
      issues.push('a number answer does not read as a number')
  if (exercise.kind === 'order')
    if (duplicates(exercise.items.map((item) => item.id)).length > 0)
      issues.push('two items share an id')
  if (exercise.kind === 'match')
    if (duplicates(exercise.pairs.map((pair) => pair.id)).length > 0)
      issues.push('two pairs share an id')
  if (exercise.kind === 'classify') {
    const categories = exercise.categories.map((category) => category.id)
    if (duplicates(exercise.items.map((item) => item.id)).length > 0)
      issues.push('two items share an id')
    if (exercise.items.some((item) => !categories.includes(item.category)))
      issues.push('an item names a category that does not exist')
    if (
      categories.some(
        (id) => !exercise.items.some((item) => item.category === id),
      )
    )
      issues.push('a category has no item')
  }
  if (exercise.kind === 'cloze') {
    const ids = exercise.gaps.map((gap) => gap.id)
    if (duplicates(ids).length > 0) issues.push('two gaps share an id')
    if (!sameGaps(exercise.text, ids))
      issues.push('the gaps in the text do not match the gap list')
    if (exercise.gaps.some((gap) => gap.answer >= gap.options.length))
      issues.push('a gap answer is past the end of its options')
  }
  return issues
}

/** What the schema cannot see in a lab's settings. */
export const labIssues = (lab: LabSpec): string[] => {
  const issues: string[] = []
  if (lab.id === 'number-line') {
    if (lab.max <= lab.min) issues.push('number-line: max must exceed min')
    if (lab.targets?.some((target) => target < lab.min || target > lab.max))
      issues.push('number-line: a target is off the line')
  }
  if (lab.id === 'tagger')
    for (const sentence of lab.sentences) {
      const used = sentence.tokens.flatMap((token) =>
        token.tag ? [token.tag] : [],
      )
      if (used.length === 0)
        issues.push('tagger: a sentence has nothing to tag')
      if (used.some((tag) => !lab.tags.includes(tag)))
        issues.push('tagger: a token uses a tag that is not offered')
    }
  if (lab.id === 'timeline') {
    if (lab.end <= lab.start) issues.push('timeline: end must exceed start')
    if (
      lab.events.some((event) => event.year < lab.start || event.year > lab.end)
    )
      issues.push('timeline: an event is outside the line')
  }
  if (lab.id === 'word-builder')
    for (const base of lab.bases)
      for (const word of base.words) {
        if (word.prefix !== '' && !lab.prefixes.includes(word.prefix))
          issues.push(`word-builder: prefix "${word.prefix}" is not offered`)
        if (word.suffix !== '' && !lab.suffixes.includes(word.suffix))
          issues.push(`word-builder: suffix "${word.suffix}" is not offered`)
      }
  return issues
}

/** Everything wrong with one subject's data that the types do not catch. */
export const courseIssues = (
  course: SubjectCourse,
  sourceIds: string[],
): ContentIssue[] => {
  const issues: ContentIssue[] = []
  const coursePlace = `${course.level}/${course.subject}`
  const lessons = course.chapters.flatMap((chapter) => chapter.lessons)

  for (const id of duplicates(course.chapters.map((chapter) => chapter.id)))
    issues.push({
      where: coursePlace,
      problem: `chapter id "${id}" is repeated`,
    })
  for (const slug of duplicates(lessons.map((lesson) => lesson.slug)))
    issues.push({ where: coursePlace, problem: `slug "${slug}" is repeated` })

  for (const lesson of lessons) {
    const where = `${coursePlace}/${lesson.slug}`
    const exercises = lessonExercises(lesson)

    for (const id of duplicates(lesson.sections.map((section) => section.id)))
      issues.push({ where, problem: `section id "${id}" is repeated` })
    for (const id of duplicates(exercises.map((exercise) => exercise.id)))
      issues.push({ where, problem: `exercise id "${id}" is repeated` })
    for (const id of duplicates(lesson.flashcards.map((card) => card.id)))
      issues.push({ where, problem: `flashcard id "${id}" is repeated` })
    for (const id of lesson.programme)
      if (!sourceIds.includes(id))
        issues.push({ where, problem: `programme source "${id}" is unknown` })
    for (const exercise of exercises)
      for (const problem of exerciseIssues(exercise))
        issues.push({ where: `${where}#${exercise.id}`, problem })
    for (const lab of lessonLabs(lesson))
      for (const problem of labIssues(lab)) issues.push({ where, problem })
    if (lessonLabs(lesson).length === 0 && !hasReading(lesson))
      issues.push({
        where,
        problem: 'the lesson has neither a lab nor a text to read aloud',
      })
  }
  return issues
}

/** The rows of a lesson list, with the pupil's stars on each. */
export const lessonRows = (
  lessons: LessonRef[],
  progress: Progress,
  locale: Locale,
): LessonRowView[] =>
  lessons.map((lesson) => {
    const stars = lessonStars(progress.lessons[lesson.key])
    return {
      ...lesson,
      href: localizePath(lesson.path, locale),
      label: tx(lesson.title, locale),
      stars,
      starsLabel: tx(STAR_LABELS[stars], locale),
    }
  })

export const subjectProgress = (
  lessons: LessonRef[],
  progress: Progress,
  locale: Locale,
): SubjectProgressView => {
  const done = countDone(
    progress,
    lessons.map((lesson) => lesson.key),
  )
  return {
    done,
    total: lessons.length,
    share: lessons.length === 0 ? 0 : done / lessons.length,
    label: `${done} / ${lessons.length} ${tx(UI.doneCount, locale)}`,
  }
}

export const lessonsOfLevel = (lessons: LessonRef[], level: LevelId) =>
  lessons.filter((lesson) => lesson.level === level)

export const lessonsOfSubject = (lessons: LessonRef[], subject: SubjectId) =>
  lessons.filter((lesson) => lesson.subject === subject)

export const lessonsOfChapter = (lessons: LessonRef[], chapterId: string) =>
  lessons.filter((lesson) => lesson.chapterId === chapterId)

/**
 * Checks a list of chapters before it joins a subject: the schema first, then
 * everything `courseIssues` looks for. Used by the test beside each part.
 */
export const partIssues = (
  level: LevelId,
  subject: SubjectId,
  chapters: unknown,
  sourceIds: string[],
): ContentIssue[] => {
  const parsed = z.array(ChapterSchema).safeParse(chapters)
  if (!parsed.success)
    return parsed.error.issues.map((issue) => ({
      where: `${level}/${subject}: ${issue.path.join('.')}`,
      problem: issue.message,
    }))
  return courseIssues(
    { level, subject, intro: '', chapters: parsed.data },
    sourceIds,
  )
}
