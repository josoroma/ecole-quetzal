import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { NAV_GROUPS, TOOL_NOTES } from '@/lib/course/constants'
import type { LocaleOnlyProps } from '@/lib/course/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** Everything that is not a lesson: training tools, follow-up, the adults' corner. */
export const ToolGrid = ({ locale }: LocaleOnlyProps) => (
  <div className='flex flex-col gap-10'>
    {NAV_GROUPS.slice(1).map((group) => (
      <section key={group.id} aria-labelledby={`g-${group.id}`}>
        <h2
          id={`g-${group.id}`}
          className='mb-4 font-heading text-2xl font-semibold tracking-tight'
        >
          {tx(group.title, locale)}
        </h2>
        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
          {group.items.map((item) => (
            <Link
              key={item.id}
              href={localizePath(item.path, locale)}
              className='flex gap-3.5 rounded-3xl bg-card p-4 ring-1 ring-foreground/5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:ring-foreground/10'
            >
              <span className='flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary'>
                <HugeiconsIcon
                  icon={item.icon}
                  strokeWidth={2}
                  className='size-5'
                />
              </span>
              <span className='min-w-0'>
                <span className='block font-heading font-semibold'>
                  {tx(item.title, locale)}
                </span>
                <span className='mt-0.5 block text-sm leading-5 text-muted-foreground'>
                  {TOOL_NOTES[item.id] ? tx(TOOL_NOTES[item.id], locale) : ''}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    ))}
  </div>
)
