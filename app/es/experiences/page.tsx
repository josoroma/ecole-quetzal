import type { Metadata } from 'next'

import { ExperimentIndex } from '@/components/experiments/experiment-index'
import { EXPERIMENTS } from '@/lib/experiments/constants'
import { EXPERIMENTS_TEXT } from '@/lib/experiments/flow/constants'
import { experimentGroups } from '@/lib/experiments/utils'

export const metadata: Metadata = {
  title: EXPERIMENTS_TEXT.title.es,
  description: EXPERIMENTS_TEXT.summary.es,
}

const ExperimentsPage = () => (
  <ExperimentIndex groups={experimentGroups(EXPERIMENTS)} locale='es' />
)

export default ExperimentsPage
