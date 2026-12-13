import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import { progressAtom } from '@/lib/progress/atoms'
import type { WritingRef } from '@/lib/writing/types'
import { buildWritingList } from '@/lib/writing/utils'

/** The subjects of each level with the state of the pupil's draft. */
export const useWritingList = (subjects: WritingRef[]) => {
  const locale = useLocale()
  const progress = useAtomValue(progressAtom)

  return buildWritingList(subjects, progress, locale)
}
