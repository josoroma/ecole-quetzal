import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LessonView } from '@/components/lesson/lesson-view'
import { findLesson, lessonParams } from '@/lib/catalog/utils'
import type { LessonParams } from '@/lib/content/types'
import { tx } from '@/lib/i18n/utils'
import { sourcesFor } from '@/lib/sources/utils'

export const dynamicParams = false

export const generateStaticParams = () => lessonParams()

export const generateMetadata = async ({
  params,
}: LessonParams): Promise<Metadata> => {
  const { niveau, matiere, lecon } = await params
  const location = findLesson(niveau, matiere, lecon)
  if (!location) return {}
  return {
    title: tx(location.lesson.title, 'es'),
    description: tx(location.lesson.summary, 'es'),
  }
}

const LessonPage = async ({ params }: LessonParams) => {
  const { niveau, matiere, lecon } = await params
  const location = findLesson(niveau, matiere, lecon)
  if (!location) notFound()

  return (
    <LessonView
      location={location}
      sources={sourcesFor(location.lesson.programme)}
      locale='es'
    />
  )
}

export default LessonPage
