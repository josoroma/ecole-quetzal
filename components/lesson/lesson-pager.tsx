import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import type { LessonPagerProps } from '@/lib/content/types'
import { UI } from '@/lib/i18n/constants'
import { localizePath, tx } from '@/lib/i18n/utils'

/** Links to the lesson before and the lesson after. */
export const LessonPager = ({ previous, next, locale }: LessonPagerProps) => (
  <nav
    aria-label={tx(UI.pager, locale)}
    className='no-print grid gap-3 border-t py-10 sm:grid-cols-2'
  >
    {previous ? (
      <Link
        href={localizePath(previous.path, locale)}
        className='group flex flex-col gap-1 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
      >
        <span className='flex items-center gap-1.5 text-xs text-muted-foreground'>
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            strokeWidth={2}
            className='size-3.5 transition-transform group-hover:-translate-x-0.5'
          />
          {tx(UI.previous, locale)}
        </span>
        <span className='font-heading font-semibold text-balance'>
          {tx(previous.title, locale)}
        </span>
      </Link>
    ) : (
      <span />
    )}
    {next && (
      <Link
        href={localizePath(next.path, locale)}
        className='group flex flex-col items-end gap-1 rounded-3xl bg-card px-5 py-4 text-right ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
      >
        <span className='flex items-center gap-1.5 text-xs text-muted-foreground'>
          {tx(UI.next, locale)}
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            className='size-3.5 transition-transform group-hover:translate-x-0.5'
          />
        </span>
        <span className='font-heading font-semibold text-balance'>
          {tx(next.title, locale)}
        </span>
      </Link>
    )}
  </nav>
)
