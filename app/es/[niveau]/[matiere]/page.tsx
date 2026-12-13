import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SubjectView } from '@/components/course/subject-view'
import { findCourse, lessonRefsOf, subjectParams } from '@/lib/catalog/utils'
import type { SubjectParams } from '@/lib/content/types'
import { LEVELS, SUBJECTS } from '@/lib/course/constants'
import { tx } from '@/lib/i18n/utils'

export const dynamicParams = false

export const generateStaticParams = () => subjectParams()

export const generateMetadata = async ({
  params,
}: SubjectParams): Promise<Metadata> => {
  const { niveau, matiere } = await params
  const course = findCourse(niveau, matiere)
  if (!course) return {}
  return {
    title: `${tx(SUBJECTS[course.subject].title, 'es')} · ${LEVELS[course.level].label}`,
    description: tx(course.intro, 'es'),
  }
}

const SubjectPage = async ({ params }: SubjectParams) => {
  const { niveau, matiere } = await params
  const course = findCourse(niveau, matiere)
  if (!course) notFound()

  return (
    <SubjectView
      course={course}
      lessons={lessonRefsOf(course.level, course.subject)}
      locale='es'
    />
  )
}

export default SubjectPage
