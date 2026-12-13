import type { Metadata } from 'next'

import { EvaluationHub } from '@/components/evaluations/evaluation-hub'
import { COURSES } from '@/lib/catalog/constants'
import { EVALUATIONS_TEXT } from '@/lib/evaluations/constants'
import { evaluationRefs } from '@/lib/evaluations/utils'

export const metadata: Metadata = {
  title: EVALUATIONS_TEXT.eyebrow.es,
  description: EVALUATIONS_TEXT.summary.es,
}

const EvaluationsPage = () => (
  <EvaluationHub evaluations={evaluationRefs(COURSES)} locale='es' />
)

export default EvaluationsPage
