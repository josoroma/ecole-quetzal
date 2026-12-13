import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { ToolCardsProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'

/** Records and work done in the practice tools, or the first step. */
export const ToolCards = ({ cards, locale }: ToolCardsProps) => (
  <section aria-label={tx(DASHBOARD_TEXT.toolsTitle, locale)}>
    <h3 className='mb-4 font-heading text-xl font-semibold text-balance'>
      {tx(DASHBOARD_TEXT.toolsTitle, locale)}
    </h3>
    <ul className='grid gap-3 sm:grid-cols-2'>
      {cards.map((card) => (
        <li
          key={card.id}
          className='flex flex-col rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 dark:ring-foreground/10'
        >
          <p className='flex items-center gap-2 font-semibold'>
            <HugeiconsIcon
              icon={card.icon}
              strokeWidth={2}
              className='size-5 text-signal'
            />
            {card.title}
          </p>
          <ul className='mt-2 flex-1 space-y-1 text-sm leading-6 text-muted-foreground'>
            {card.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Link
            href={card.link.href}
            className='mt-3 inline-flex min-h-10 items-center text-sm font-medium text-primary underline-offset-4 hover:underline'
          >
            {card.link.label}
          </Link>
        </li>
      ))}
    </ul>
  </section>
)
