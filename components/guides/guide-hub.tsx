import Link from 'next/link'

import { PageHero } from '@/components/lesson/page-hero'
import { GUIDES_TEXT } from '@/lib/guides/constants'
import type { GuideHubProps } from '@/lib/guides/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The adults' corner: every guide, in reading order. */
export const GuideHub = ({ guides, locale }: GuideHubProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(GUIDES_TEXT.eyebrow, locale)}
      title={tx(GUIDES_TEXT.title, locale)}
      summary={tx(GUIDES_TEXT.summary, locale)}
    />
    <ol className='flex flex-col gap-3'>
      {guides.map((guide, index) => (
        <li key={guide.slug}>
          <Link
            href={localizePath(`/parents/${guide.slug}`, locale)}
            className='flex gap-4 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
          >
            <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-methodo/12 font-mono text-sm text-methodo tabular-nums'>
              {index + 1}
            </span>
            <span className='min-w-0 flex-1'>
              <span className='block font-heading text-lg font-semibold text-balance'>
                {tx(guide.title, locale)}
              </span>
              <span className='mt-0.5 block text-[0.95rem] leading-6 text-muted-foreground'>
                {tx(guide.summary, locale)}
              </span>
              <span className='mt-1 block font-mono text-xs text-muted-foreground'>
                {guide.minutes} {tx(GUIDES_TEXT.minutes, locale)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
    <p className='mt-8 max-w-[66ch] text-sm leading-6 text-muted-foreground'>
      {tx(GUIDES_TEXT.notAdvice, locale)}
    </p>
  </div>
)
