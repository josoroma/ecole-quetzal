import { PageHero } from '@/components/lesson/page-hero'
import { WritingLimits } from '@/components/writing/writing-limits'
import { WritingList } from '@/components/writing/writing-list'
import { tx } from '@/lib/i18n/utils'
import type { WritingHubProps } from '@/lib/writing/types'
import {
  MOMENT_TEXT,
  WRITING_MOMENTS,
  WRITING_TEXT,
} from '@/lib/writing/workshop/constants'

/** The writing workshop: the four moments of a text, then every subject. */
export const WritingHub = ({ subjects, locale }: WritingHubProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(WRITING_TEXT.eyebrow, locale)}
      title={tx(WRITING_TEXT.title, locale)}
      summary={tx(WRITING_TEXT.summary, locale)}
    >
      <h2 className='mt-6 text-sm font-semibold'>
        {tx(WRITING_TEXT.momentsTitle, locale)}
      </h2>
      <ol className='mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4'>
        {WRITING_MOMENTS.map((moment, index) => (
          <li
            key={moment}
            className='flex items-center gap-3 rounded-2xl bg-card px-3 py-2.5 ring-1 ring-foreground/5 dark:ring-foreground/10'
          >
            <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-francais/12 font-mono text-sm text-francais tabular-nums'>
              {index + 1}
            </span>
            <span className='min-w-0'>
              <span className='block leading-tight font-semibold'>
                {tx(MOMENT_TEXT[moment].label, locale)}
              </span>
              <span className='block text-xs text-muted-foreground'>
                {tx(MOMENT_TEXT[moment].hint, locale)}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p className='mt-4 text-sm text-muted-foreground'>
        {tx(WRITING_TEXT.inFrench, locale)}
      </p>
    </PageHero>
    <WritingList subjects={subjects} />
    <WritingLimits locale={locale} />
  </div>
)
