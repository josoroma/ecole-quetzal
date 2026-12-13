import Link from 'next/link'

import { Mascot } from '@/components/mascot/mascot'
import type { PupilSummaryProps } from '@/lib/dashboard/types'

/** The mascot, this week in a few sentences, and the run of days. */
export const PupilSummary = ({ summary }: PupilSummaryProps) => (
  <div className='flex items-center gap-4 rounded-4xl bg-card p-5 shadow-md ring-1 ring-foreground/5 sm:gap-6 sm:p-6 dark:ring-foreground/10'>
    <Mascot
      mood={summary.mood}
      tone={summary.avatar}
      className='w-20 shrink-0 sm:w-28'
    />
    <div className='min-w-0 flex-1'>
      <p className='font-heading text-2xl font-semibold text-balance'>
        {summary.greeting}
      </p>
      {summary.sentences.map((sentence) => (
        <p key={sentence} className='mt-1.5 leading-7 text-pretty'>
          {sentence}
        </p>
      ))}
      <p className='mt-2 font-mono text-sm text-muted-foreground'>
        {summary.streak}
      </p>
      {summary.next && (
        <Link
          href={summary.next.href}
          className='mt-3 inline-flex min-h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/80'
        >
          {summary.next.label} : {summary.next.title}
        </Link>
      )}
    </div>
  </div>
)
