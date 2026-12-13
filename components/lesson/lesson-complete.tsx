'use client'

import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { Stars } from '@/components/lesson/stars'
import { Button } from '@/components/ui/button'
import { useLessonStatus } from '@/hooks/use-lesson-status'
import type { LessonCompleteProps } from '@/lib/content/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** The end of a lesson: mark it done, see the stars, go back to the subject. */
export const LessonComplete = ({
  lessonKey,
  subjectHref,
}: LessonCompleteProps) => {
  const status = useLessonStatus(lessonKey)

  return (
    <div className='no-print flex flex-col items-start gap-4 border-t py-10'>
      <div className='flex flex-wrap items-center gap-3'>
        <Button
          size='lg'
          variant={status.isDone ? 'secondary' : 'default'}
          aria-pressed={status.isDone}
          onClick={status.onToggle}
        >
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            strokeWidth={2}
            data-icon='inline-start'
          />
          {status.doneLabel}
        </Button>
        <Stars
          count={status.stars}
          label={status.starsLabel}
          className='[&_svg]:size-5'
        />
        <span className='text-sm text-muted-foreground'>
          {status.starsLabel}
        </span>
      </div>
      <p className='text-sm text-muted-foreground'>
        {tx(UI.progressNote, status.locale)}{' '}
        <Link
          href={subjectHref}
          className='text-signal underline underline-offset-4'
        >
          {tx(UI.backToSubject, status.locale)}
        </Link>
      </p>
    </div>
  )
}
