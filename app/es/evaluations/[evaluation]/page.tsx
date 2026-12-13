import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EvaluationView } from '@/components/evaluations/evaluation-view'
import { COURSES } from '@/lib/catalog/constants'
import type { EvaluationParams } from '@/lib/evaluations/types'
import {
  evaluationHeading,
  evaluationParams,
  evaluationSummary,
  findEvaluation,
} from '@/lib/evaluations/utils'

export const dynamicParams = false

export const generateStaticParams = () => evaluationParams(COURSES)

export const generateMetadata = async ({
  params,
}: EvaluationParams): Promise<Metadata> => {
  const { evaluation: id } = await params
  const evaluation = findEvaluation(COURSES, id)
  if (!evaluation) return {}
  return {
    title: evaluationHeading(evaluation, 'es'),
    description: evaluationSummary(evaluation, 'es'),
  }
}

const EvaluationPage = async ({ params }: EvaluationParams) => {
  const { evaluation: id } = await params
  const evaluation = findEvaluation(COURSES, id)
  if (!evaluation) notFound()

  return <EvaluationView evaluation={evaluation} locale='es' />
}

export default EvaluationPage
