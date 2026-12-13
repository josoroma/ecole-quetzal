import { useAtomValue } from 'jotai'

import { useToday } from '@/hooks/use-today'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'
import { streak } from '@/lib/progress/utils'

/** The active pupil, and how many days in a row they have worked. */
export const useProfile = () => {
  const profile = useAtomValue(profileAtom)
  const progress = useAtomValue(progressAtom)
  const today = useToday()

  return {
    profile,
    streak: today === '' ? 0 : streak(progress.days, today),
    isReady: today !== '',
  }
}
