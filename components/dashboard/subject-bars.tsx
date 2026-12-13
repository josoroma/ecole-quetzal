import { StarIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { SubjectBarsProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** One bar of lessons done per subject, with the stars earned. */
export const SubjectBars = ({ title, bars, locale }: SubjectBarsProps) => (
  <section aria-label={title}>
    <h3 className='font-heading text-xl font-semibold text-balance'>{title}</h3>
    <p className='mt-1 mb-4 max-w-[66ch] text-sm leading-6 text-muted-foreground'>
      {tx(DASHBOARD_TEXT.subjectsHelp, locale)}
    </p>
    {bars.length === 0 ? (
      <p>{tx(DASHBOARD_TEXT.subjectsEmpty, locale)}</p>
    ) : (
      <ul className='grid gap-3 sm:grid-cols-2'>
        {bars.map((bar) => (
          <li key={bar.id}>
            <Link
              href={bar.href}
              className='block min-h-10 rounded-3xl bg-card px-4 py-3 ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
            >
              <span className='flex items-center gap-2'>
                <HugeiconsIcon
                  icon={bar.icon}
                  strokeWidth={2}
                  className={cn('size-5', bar.style.text)}
                />
                <span className='flex-1 font-semibold'>{bar.title}</span>
                <span className='flex items-center gap-1 font-mono text-xs text-muted-foreground'>
                  <HugeiconsIcon
                    icon={StarIcon}
                    strokeWidth={2}
                    className='size-4 fill-warn text-warn'
                  />
                  {bar.starsLabel}
                </span>
              </span>
              <span
                aria-hidden
                className={cn(
                  'mt-2 block h-3 overflow-hidden rounded-full',
                  bar.style.soft,
                )}
              >
                <span
                  className={cn('block h-full rounded-full', bar.style.bg)}
                  style={{ width: bar.width }}
                />
              </span>
              <span className='mt-1.5 block text-sm text-muted-foreground'>
                {bar.doneLabel}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    )}
  </section>
)
