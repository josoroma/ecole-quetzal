import { HugeiconsIcon } from '@hugeicons/react'

import { LabCard } from '@/components/laboratory/lab-card'
import { SUBJECTS, SUBJECT_STYLES } from '@/lib/course/constants'
import { tx } from '@/lib/i18n/utils'
import { LABORATORY_TEXT } from '@/lib/laboratory/constants'
import type { LabShelfProps } from '@/lib/laboratory/types'
import { cn } from '@/lib/utils'

/** The labs of one subject. Draws nothing while the subject has none. */
export const LabShelf = ({ subject, entries, locale }: LabShelfProps) => (
  <>
    {entries.length > 0 && (
      <section aria-labelledby={`labo-${subject}`}>
        <h2
          id={`labo-${subject}`}
          className='mb-4 flex items-center gap-3 font-heading text-2xl font-semibold tracking-tight'
        >
          <span
            className={cn(
              'flex size-9 items-center justify-center rounded-xl text-background',
              SUBJECT_STYLES[subject].bg,
            )}
          >
            <HugeiconsIcon
              icon={SUBJECTS[subject].icon}
              strokeWidth={2}
              className='size-5'
            />
          </span>
          {tx(SUBJECTS[subject].title, locale)}
          <span className='font-mono text-xs font-normal text-muted-foreground'>
            {entries.length} {tx(LABORATORY_TEXT.count, locale)}
          </span>
        </h2>
        <ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
          {entries.map((entry) => (
            <li key={entry.slug}>
              <LabCard entry={entry} locale={locale} />
            </li>
          ))}
        </ul>
      </section>
    )}
  </>
)
