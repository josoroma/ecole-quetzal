import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import { useProfile } from '@/hooks/use-profile'
import type { LessonRef } from '@/lib/content/types'
import { SUBJECTS } from '@/lib/course/constants'
import { UI } from '@/lib/i18n/constants'
import { localizePath, tx } from '@/lib/i18n/utils'
import { progressAtom } from '@/lib/progress/atoms'
import { countDone, firstOpen } from '@/lib/progress/utils'

/** What the home page says to the pupil: the streak and the next lesson. */
export const useHomeResume = (lessons: LessonRef[]) => {
  const locale = useLocale()
  const { profile, streak, isReady } = useProfile()
  const progress = useAtomValue(progressAtom)
  const mine = lessons.filter((lesson) => lesson.level === profile.level)
  const done = countDone(
    progress,
    mine.map((lesson) => lesson.key),
  )
  const next = firstOpen(progress, mine)

  return {
    locale,
    isReady,
    name: profile.name,
    avatar: profile.avatar,
    streak,
    streakLabel: tx(streak === 1 ? UI.streakOne : UI.streak, locale),
    doneLabel: `${done} / ${mine.length} ${tx(UI.doneCount, locale)}`,
    hasStarted: done > 0 || streak > 0,
    next: next
      ? {
          href: localizePath(next.path, locale),
          title: tx(next.title, locale),
          subject: tx(SUBJECTS[next.subject].short, locale),
        }
      : null,
  }
}
