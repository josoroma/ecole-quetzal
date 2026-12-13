import { HugeiconsIcon } from '@hugeicons/react'

import { ExperimentCard } from '@/components/experiments/experiment-card'
import { Callout } from '@/components/lesson/callout'
import { PageHero } from '@/components/lesson/page-hero'
import { THEMES } from '@/lib/experiments/constants'
import { EXPERIMENTS_TEXT } from '@/lib/experiments/flow/constants'
import type { ExperimentIndexProps } from '@/lib/experiments/types'
import { tx } from '@/lib/i18n/utils'

/** Every home experiment, grouped by theme, with a word for the adult. */
export const ExperimentIndex = ({ groups, locale }: ExperimentIndexProps) => (
  <div className='mx-auto max-w-5xl pb-16'>
    <PageHero
      eyebrow={tx(EXPERIMENTS_TEXT.eyebrow, locale)}
      title={tx(EXPERIMENTS_TEXT.title, locale)}
      summary={tx(EXPERIMENTS_TEXT.summary, locale)}
    />
    <Callout tone='methode' title={tx(EXPERIMENTS_TEXT.adultTitle, locale)}>
      <p>{tx(EXPERIMENTS_TEXT.adultNote, locale)}</p>
      <p>{tx(EXPERIMENTS_TEXT.adultSafety, locale)}</p>
    </Callout>
    <div className='mt-10 flex flex-col gap-10'>
      {groups.map((group) => (
        <section key={group.theme} aria-labelledby={group.anchor}>
          <h2
            id={group.anchor}
            className='mb-4 flex items-center gap-2.5 font-heading text-2xl font-semibold tracking-tight'
          >
            <span className='flex size-9 items-center justify-center rounded-full bg-sciences/12 text-sciences'>
              <HugeiconsIcon
                icon={THEMES[group.theme].icon}
                strokeWidth={2}
                className='size-5'
              />
            </span>
            {tx(group.title, locale)}
          </h2>
          <ul className='grid gap-3 sm:grid-cols-2'>
            {group.experiments.map((experiment) => (
              <li key={experiment.slug}>
                <ExperimentCard experiment={experiment} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </div>
)
