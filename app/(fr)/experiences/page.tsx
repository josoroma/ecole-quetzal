import type { Metadata } from 'next'

import { ExperimentIndex } from '@/components/experiments/experiment-index'
import { EXPERIMENTS } from '@/lib/experiments/constants'
import { EXPERIMENTS_TEXT } from '@/lib/experiments/flow/constants'
import { experimentGroups } from '@/lib/experiments/utils'

export const metadata: Metadata = {
  title: EXPERIMENTS_TEXT.title.fr,
  description: EXPERIMENTS_TEXT.summary.fr,
}

const ExperimentsPage = () => (
  <ExperimentIndex groups={experimentGroups(EXPERIMENTS)} locale='fr' />
)

export default ExperimentsPage
