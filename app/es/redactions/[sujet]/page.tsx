import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { WritingView } from '@/components/writing/writing-view'
import { tx } from '@/lib/i18n/utils'
import { WRITING_SUBJECTS } from '@/lib/writing/constants'
import type { WritingParams } from '@/lib/writing/types'
import { findWriting, writingParams } from '@/lib/writing/utils'

export const dynamicParams = false

export const generateStaticParams = () => writingParams(WRITING_SUBJECTS)

export const generateMetadata = async ({
  params,
}: WritingParams): Promise<Metadata> => {
  const { sujet } = await params
  const subject = findWriting(WRITING_SUBJECTS, sujet)
  if (!subject) return {}
  return {
    title: tx(subject.title, 'es'),
    description: tx(subject.instruction, 'es'),
  }
}

const WritingSubjectPage = async ({ params }: WritingParams) => {
  const { sujet } = await params
  const subject = findWriting(WRITING_SUBJECTS, sujet)
  if (!subject) notFound()

  return <WritingView subject={subject} locale='es' />
}

export default WritingSubjectPage
