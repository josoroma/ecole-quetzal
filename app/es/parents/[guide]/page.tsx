import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { GuideView } from '@/components/guides/guide-view'
import type { GuideParams } from '@/lib/guides/types'
import { findGuide, guideParams } from '@/lib/guides/utils'
import { tx } from '@/lib/i18n/utils'
import { sourcesFor } from '@/lib/sources/utils'

export const dynamicParams = false

export const generateStaticParams = () => guideParams()

export const generateMetadata = async ({
  params,
}: GuideParams): Promise<Metadata> => {
  const { guide: slug } = await params
  const guide = findGuide(slug)
  if (!guide) return {}
  return {
    title: tx(guide.title, 'es'),
    description: tx(guide.summary, 'es'),
  }
}

const GuidePage = async ({ params }: GuideParams) => {
  const { guide: slug } = await params
  const guide = findGuide(slug)
  if (!guide) notFound()

  return (
    <GuideView guide={guide} sources={sourcesFor(guide.sources)} locale='es' />
  )
}

export default GuidePage
