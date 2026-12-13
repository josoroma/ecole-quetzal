import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ExperimentView } from '@/components/experiments/experiment-view'
import type { ExperimentParams } from '@/lib/experiments/types'
import {
  experimentLabPath,
  experimentParams,
  findExperiment,
} from '@/lib/experiments/utils'
import { tx } from '@/lib/i18n/utils'
import { labEntries } from '@/lib/laboratory/utils'

export const dynamicParams = false

export const generateStaticParams = () => experimentParams()

export const generateMetadata = async ({
  params,
}: ExperimentParams): Promise<Metadata> => {
  const { experience } = await params
  const experiment = findExperiment(experience)
  if (!experiment) return {}
  return {
    title: tx(experiment.title, 'fr'),
    description: tx(experiment.question, 'fr'),
  }
}

const ExperimentPage = async ({ params }: ExperimentParams) => {
  const { experience } = await params
  const experiment = findExperiment(experience)
  if (!experiment) notFound()

  return (
    <ExperimentView
      experiment={experiment}
      labPath={experimentLabPath(experiment, labEntries())}
      locale='fr'
    />
  )
}

export default ExperimentPage
