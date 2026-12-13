import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DictationRunner } from '@/components/dictations/dictation-runner'
import { PageHero } from '@/components/lesson/page-hero'
import { DICTATIONS, DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationParams } from '@/lib/dictations/types'
import { tx } from '@/lib/i18n/utils'

export const dynamicParams = false

export const generateStaticParams = () =>
  DICTATIONS.map((dictation) => ({ dictee: dictation.slug }))

export const generateMetadata = async ({
  params,
}: DictationParams): Promise<Metadata> => {
  const { dictee } = await params
  const dictation = DICTATIONS.find((item) => item.slug === dictee)
  return dictation ? { title: dictation.title } : {}
}

const DictationPage = async ({ params }: DictationParams) => {
  const { dictee } = await params
  const dictation = DICTATIONS.find((item) => item.slug === dictee)
  if (!dictation) notFound()

  return (
    <div className='mx-auto max-w-3xl pb-16'>
      <PageHero
        eyebrow={tx(DICTATION_TEXT.eyebrow, 'fr')}
        title={dictation.title}
        summary={tx(DICTATION_TEXT.textIsFrench, 'fr')}
      />
      <DictationRunner dictation={dictation} />
    </div>
  )
}

export default DictationPage
