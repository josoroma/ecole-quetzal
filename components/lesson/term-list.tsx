import type { TermListProps } from '@/lib/content/types'
import { tx } from '@/lib/i18n/utils'

/** The words of the lesson with their meaning. */
export const TermList = ({ terms, locale }: TermListProps) => (
  <dl className='grid max-w-3xl gap-3 sm:grid-cols-2'>
    {terms.map((term) => (
      <div
        key={tx(term.term, locale)}
        className='rounded-2xl bg-card px-4 py-3 ring-1 ring-foreground/5 dark:ring-foreground/10'
      >
        <dt className='font-heading font-semibold'>{tx(term.term, locale)}</dt>
        <dd className='mt-0.5 text-[0.95rem] leading-6 text-muted-foreground'>
          {tx(term.definition, locale)}
        </dd>
      </div>
    ))}
  </dl>
)
