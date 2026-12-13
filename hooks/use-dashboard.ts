import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import { useToday } from '@/hooks/use-today'
import type { LessonRef } from '@/lib/content/types'
import { buildBoard } from '@/lib/dashboard/utils'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'

/** What the page shows about the active pupil; null until the date is known. */
export const useDashboard = (lessons: LessonRef[]) => {
  const locale = useLocale()
  const profile = useAtomValue(profileAtom)
  const progress = useAtomValue(progressAtom)
  const today = useToday()

  return {
    locale,
    board: buildBoard(lessons, progress, profile, today, locale),
    onPrint: () => window.print(),
  }
}
