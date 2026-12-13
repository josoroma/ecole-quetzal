import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import type { LessonRef } from '@/lib/content/types'
import { lessonRows, subjectProgress } from '@/lib/content/utils'
import { progressAtom } from '@/lib/progress/atoms'

/** A list of lessons with the pupil's stars, and how far the list is done. */
export const useLessonRows = (lessons: LessonRef[]) => {
  const locale = useLocale()
  const progress = useAtomValue(progressAtom)

  return {
    locale,
    rows: lessonRows(lessons, progress, locale),
    summary: subjectProgress(lessons, progress, locale),
  }
}
