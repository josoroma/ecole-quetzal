'use client'

import Link from 'next/link'

import { useWritingList } from '@/hooks/use-writing-list'
import { cn } from '@/lib/utils'
import type { WritingListProps } from '@/lib/writing/types'
import { STATUS_STYLES } from '@/lib/writing/workshop/constants'

/** The subjects of each level, each with the state of the pupil's draft. */
export const WritingList = ({ subjects }: WritingListProps) => {
  const groups = useWritingList(subjects)

  return (
    <div className='flex flex-col gap-10'>
      {groups.map((group) => (
        <section key={group.level}>
          <h2 className='font-heading text-2xl font-semibold text-balance'>
            {group.heading}
          </h2>
          <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
            {group.rows.map((row) => (
              <li key={row.slug}>
                <Link
                  href={row.href}
                  className='flex h-full flex-col gap-1.5 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
                >
                  <span className='font-mono text-xs tracking-widest text-francais uppercase'>
                    {row.genre}
                  </span>
                  <span className='font-heading text-lg font-semibold text-balance'>
                    {row.title}
                  </span>
                  <span className='mt-auto flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-sm text-muted-foreground'>
                    <span>{row.lengthLabel}</span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-xs font-medium',
                        STATUS_STYLES[row.status],
                      )}
                    >
                      {row.statusLabel}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
