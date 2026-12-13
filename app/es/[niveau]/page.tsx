import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LevelView } from '@/components/course/level-view'
import { allLessonRefs, coursesOfLevel, levelParams } from '@/lib/catalog/utils'
import type { LevelParams } from '@/lib/content/types'
import { LEVELS } from '@/lib/course/constants'
import { isLevelId } from '@/lib/course/utils'
import { tx } from '@/lib/i18n/utils'

export const dynamicParams = false

export const generateStaticParams = () => levelParams()

export const generateMetadata = async ({
  params,
}: LevelParams): Promise<Metadata> => {
  const { niveau } = await params
  if (!isLevelId(niveau)) return {}
  return {
    title: `${LEVELS[niveau].label} · ${tx(LEVELS[niveau].title, 'es')}`,
    description: tx(LEVELS[niveau].summary, 'es'),
  }
}

const LevelPage = async ({ params }: LevelParams) => {
  const { niveau } = await params
  if (!isLevelId(niveau)) notFound()

  return (
    <LevelView
      level={niveau}
      courses={coursesOfLevel(niveau)}
      lessons={allLessonRefs().filter((lesson) => lesson.level === niveau)}
      locale='es'
    />
  )
}

export default LevelPage
