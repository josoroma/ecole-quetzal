import Link from 'next/link'

import { LabHost } from '@/components/labs/lab-host'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { PageHero } from '@/components/lesson/page-hero'
import { SUBJECTS } from '@/lib/course/constants'
import { localizePath, tx } from '@/lib/i18n/utils'
import { LABORATORY_TEXT } from '@/lib/laboratory/constants'
import type { LabPageViewProps } from '@/lib/laboratory/types'

/** One lab on a page of its own, out of any lesson. */
export const LabPageView = ({
  entry,
  previous,
  next,
  locale,
}: LabPageViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={`${tx(LABORATORY_TEXT.eyebrow, locale)} · ${tx(SUBJECTS[entry.subject].title, locale)}`}
      title={tx(entry.title, locale)}
      summary={tx(entry.summary, locale)}
    >
      <p className='mt-4 text-sm'>
        <Link
          href={localizePath('/laboratoire', locale)}
          className='text-signal underline underline-offset-4'
        >
          ← {tx(LABORATORY_TEXT.back, locale)}
        </Link>
      </p>
    </PageHero>
    <FigureFrame
      kind={tx(LABORATORY_TEXT.eyebrow, locale)}
      title={tx(entry.title, locale)}
      subject={entry.subject}
    >
      <LabHost spec={entry.spec} />
    </FigureFrame>
    <nav
      aria-label={tx(LABORATORY_TEXT.back, locale)}
      className='mt-8 grid gap-3 sm:grid-cols-2'
    >
      {previous && (
        <Link
          href={localizePath(`/laboratoire/${previous.slug}`, locale)}
          className='rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
        >
          <span className='block font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
            ← {tx(LABORATORY_TEXT.previous, locale)}
          </span>
          <span className='mt-1 block font-heading font-semibold'>
            {tx(previous.title, locale)}
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={localizePath(`/laboratoire/${next.slug}`, locale)}
          className='rounded-3xl bg-card px-5 py-4 text-right ring-1 ring-foreground/5 transition-shadow hover:shadow-md sm:col-start-2 dark:ring-foreground/10'
        >
          <span className='block font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
            {tx(LABORATORY_TEXT.next, locale)} →
          </span>
          <span className='mt-1 block font-heading font-semibold'>
            {tx(next.title, locale)}
          </span>
        </Link>
      )}
    </nav>
  </div>
)
