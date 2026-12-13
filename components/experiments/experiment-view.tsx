import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { ExperimentFacts } from '@/components/experiments/experiment-facts'
import { ExperimentFlow } from '@/components/experiments/experiment-flow'
import { PageHero } from '@/components/lesson/page-hero'
import { EXPERIMENTS_TEXT } from '@/lib/experiments/flow/constants'
import type { ExperimentViewProps } from '@/lib/experiments/types'
import { experimentEyebrow } from '@/lib/experiments/utils'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The page of one experiment: its question, its facts and the approach. */
export const ExperimentView = ({
  experiment,
  labPath,
  locale,
}: ExperimentViewProps) => (
  <div className='mx-auto max-w-3xl pb-16'>
    <Link
      href={localizePath('/experiences', locale)}
      className='mt-6 inline-flex min-h-10 items-center gap-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'
    >
      <HugeiconsIcon
        icon={ArrowLeft01Icon}
        strokeWidth={2}
        className='size-4'
      />
      {tx(EXPERIMENTS_TEXT.back, locale)}
    </Link>
    <PageHero
      eyebrow={experimentEyebrow(experiment, locale)}
      title={tx(experiment.title, locale)}
      summary={tx(experiment.question, locale)}
    >
      <div className='mt-5'>
        <ExperimentFacts experiment={experiment} locale={locale} />
      </div>
    </PageHero>
    <ExperimentFlow experiment={experiment} labPath={labPath} />
  </div>
)
