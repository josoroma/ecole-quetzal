import { COURSES } from '@/lib/catalog/constants'
import type { SubjectCourse } from '@/lib/content/schema'
import type { LessonLocation, LessonRef } from '@/lib/content/types'
import { toLessonRefs } from '@/lib/content/utils'
import { LEVEL_IDS, SUBJECT_IDS } from '@/lib/course/constants'
import type { LevelId, SubjectId } from '@/lib/course/types'

/** Every lesson of the course without its content, in menu order. */
export const allLessonRefs = (): LessonRef[] => toLessonRefs(COURSES)

export const coursesOfLevel = (level: LevelId): SubjectCourse[] =>
  SUBJECT_IDS.flatMap((subject) =>
    COURSES.filter(
      (course) => course.level === level && course.subject === subject,
    ),
  )

export const findCourse = (level: string, subject: string) =>
  COURSES.find(
    (course) => course.level === level && course.subject === subject,
  ) ?? null

export const lessonRefsOf = (level: LevelId, subject: SubjectId) =>
  allLessonRefs().filter(
    (lesson) => lesson.level === level && lesson.subject === subject,
  )

/** A lesson with its chapter, its neighbours and its place in the course. */
export const findLesson = (
  level: string,
  subject: string,
  slug: string,
): LessonLocation | null => {
  const course = findCourse(level, subject)
  if (!course) return null
  const refs = toLessonRefs([course])
  const index = refs.findIndex((ref) => ref.slug === slug)
  const chapter = course.chapters.find((item) =>
    item.lessons.some((lesson) => lesson.slug === slug),
  )
  const lesson = chapter?.lessons.find((item) => item.slug === slug)
  if (index < 0 || !chapter || !lesson) return null
  return {
    course,
    chapter,
    lesson,
    ref: refs[index],
    previous: refs[index - 1] ?? null,
    next: refs[index + 1] ?? null,
  }
}

/** Route params of every level: /cm2, /6e. */
export const levelParams = () => LEVEL_IDS.map((niveau) => ({ niveau }))

/** Route params of every subject that has lessons. */
export const subjectParams = () =>
  COURSES.map((course) => ({ niveau: course.level, matiere: course.subject }))

/** Route params of every lesson. */
export const lessonParams = () =>
  allLessonRefs().map((lesson) => ({
    niveau: lesson.level,
    matiere: lesson.subject,
    lecon: lesson.slug,
  }))
