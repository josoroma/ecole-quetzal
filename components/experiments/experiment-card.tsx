import Link from 'next/link'

import { ExperimentDoneBadge } from '@/components/experiments/experiment-done-badge'
import { ExperimentFacts } from '@/components/experiments/experiment-facts'
import type { ExperimentCardProps } from '@/lib/experiments/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** One experiment on the index: its title, its question and its facts. */
export const ExperimentCard = ({ experiment, locale }: ExperimentCardProps) => (
  <Link
    href={localizePath(`/experiences/${experiment.slug}`, locale)}
    className='flex h-full flex-col gap-3 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:ring-foreground/10'
  >
    <div className='flex items-start justify-between gap-3'>
      <h3 className='font-heading text-lg leading-snug font-semibold text-balance'>
        {tx(experiment.title, locale)}
      </h3>
      <ExperimentDoneBadge slug={experiment.slug} />
    </div>
    <p className='text-[0.95rem] leading-6 text-muted-foreground'>
      {tx(experiment.question, locale)}
    </p>
    <div className='mt-auto'>
      <ExperimentFacts experiment={experiment} locale={locale} />
    </div>
  </Link>
)
