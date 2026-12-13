'use client'

import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { Stars } from '@/components/lesson/stars'
import { useLessonRows } from '@/hooks/use-lesson-rows'
import type { LessonListProps } from '@/lib/content/types'
import { formatMinutes } from '@/lib/format/utils'
import { tx } from '@/lib/i18n/utils'

/** The lessons of a chapter, each with its stars. */
export const LessonList = ({ lessons, locale }: LessonListProps) => {
  const list = useLessonRows(lessons)

  return (
    <ol className='flex flex-col gap-2.5'>
      {list.rows.map((row) => (
        <li key={row.key}>
          <Link
            href={row.href}
            className='group flex items-center gap-4 rounded-3xl bg-card px-4 py-3.5 ring-1 ring-foreground/5 transition-shadow hover:shadow-md sm:px-5 dark:ring-foreground/10'
          >
            <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-sm text-muted-foreground tabular-nums'>
              {row.number}
            </span>
            <span className='min-w-0 flex-1'>
              <span className='block font-heading text-[1.05rem] font-semibold text-balance'>
                {row.label}
              </span>
              <span className='mt-0.5 line-clamp-2 block text-sm leading-5 text-muted-foreground'>
                {tx(row.summary, locale)}
              </span>
            </span>
            <span className='flex shrink-0 flex-col items-end gap-1 text-xs text-muted-foreground'>
              <Stars count={row.stars} label={row.starsLabel} />
              <span className='max-sm:hidden'>
                {formatMinutes(row.minutes)}
              </span>
            </span>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              className='size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 max-sm:hidden'
            />
          </Link>
        </li>
      ))}
    </ol>
  )
}
