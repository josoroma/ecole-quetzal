'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { useLessonRows } from '@/hooks/use-lesson-rows'
import type { SubjectCardProps } from '@/lib/content/types'
import { subjectPath } from '@/lib/content/utils'
import { SUBJECTS, SUBJECT_STYLES } from '@/lib/course/constants'
import { localizePath, tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** One subject of a level: what it covers and how far the pupil is. */
export const SubjectCard = ({
  level,
  subject,
  lessons,
  locale,
}: SubjectCardProps) => {
  const list = useLessonRows(lessons)

  return (
    <Link
      href={localizePath(subjectPath(level, subject), locale)}
      className='group flex flex-col gap-3 rounded-4xl bg-card p-5 ring-1 ring-foreground/5 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:ring-foreground/10'
    >
      <span
        className={cn(
          'flex size-12 items-center justify-center rounded-2xl text-background',
          SUBJECT_STYLES[subject].bg,
        )}
      >
        <HugeiconsIcon
          icon={SUBJECTS[subject].icon}
          strokeWidth={2}
          className='size-6'
        />
      </span>
      <span className='font-heading text-xl font-semibold tracking-tight'>
        {tx(SUBJECTS[subject].title, locale)}
      </span>
      <span className='text-[0.95rem] leading-6 text-muted-foreground'>
        {tx(SUBJECTS[subject].summary, locale)}
      </span>
      <span className='mt-auto flex flex-col gap-1.5 pt-2'>
        <span className='h-2 overflow-hidden rounded-full bg-muted'>
          <span
            className={cn(
              'block h-full rounded-full transition-[width] duration-500',
              SUBJECT_STYLES[subject].bg,
            )}
            style={{ width: `${Math.round(list.summary.share * 100)}%` }}
          />
        </span>
        <span className='text-xs text-muted-foreground'>
          {list.summary.label}
        </span>
      </span>
    </Link>
  )
}
