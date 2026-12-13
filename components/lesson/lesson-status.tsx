'use client'

import { Stars } from '@/components/lesson/stars'
import { useLessonStatus } from '@/hooks/use-lesson-status'
import type { LessonStatusProps } from '@/lib/content/types'

/** The stars the pupil has earned on this lesson. */
export const LessonStatus = ({ lessonKey }: LessonStatusProps) => {
  const status = useLessonStatus(lessonKey)

  return (
    <span className='inline-flex items-center gap-2 text-sm text-muted-foreground'>
      <Stars count={status.stars} label={status.starsLabel} />
      {status.starsLabel}
    </span>
  )
}
