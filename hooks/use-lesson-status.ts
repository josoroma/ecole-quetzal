import { useAtom } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'
import { progressAtom } from '@/lib/progress/atoms'
import { STAR_LABELS } from '@/lib/progress/constants'
import { lessonStars, readToday, toggleDone } from '@/lib/progress/utils'

/** What the pupil has done on one lesson, and the button that marks it done. */
export const useLessonStatus = (lessonKey: string) => {
  const locale = useLocale()
  const [progress, setProgress] = useAtom(progressAtom)
  const lesson = progress.lessons[lessonKey]
  const stars = lessonStars(lesson)

  return {
    locale,
    stars,
    starsLabel: tx(STAR_LABELS[stars], locale),
    isDone: lesson?.done ?? false,
    doneLabel: tx(lesson?.done ? UI.lessonDone : UI.markDone, locale),
    onToggle: () =>
      setProgress((current) => toggleDone(current, lessonKey, readToday())),
  }
}
