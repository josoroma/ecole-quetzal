import { describe, expect, it } from 'vitest'

import { COURSES } from '@/lib/catalog/constants'
import { allLessonRefs, findLesson } from '@/lib/catalog/utils'
import { SubjectCourseSchema } from '@/lib/content/schema'
import { courseIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('course data', () => {
  it.each(
    COURSES.map((course) => [`${course.level}/${course.subject}`, course]),
  )('%s fits the schema', (_name, course) => {
    const parsed = SubjectCourseSchema.safeParse(course)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it.each(
    COURSES.map((course) => [`${course.level}/${course.subject}`, course]),
  )('%s has no dangling answer, lab setting or source', (_name, course) => {
    expect(courseIssues(course, sourceIds())).toEqual([])
  })

  it('gives every lesson its own address', () => {
    const paths = allLessonRefs().map((lesson) => lesson.path)
    expect(new Set(paths).size).toBe(paths.length)
  })

  it('finds a lesson with its neighbours', () => {
    const [first] = allLessonRefs()
    const location = findLesson(first.level, first.subject, first.slug)
    expect(location?.lesson.slug).toBe(first.slug)
    expect(location?.previous).toBeNull()
  })
})
