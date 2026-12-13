import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import type { DictationRef } from '@/lib/dictations/types'
import { buildDictationLevels } from '@/lib/dictations/utils'
import { progressAtom } from '@/lib/progress/atoms'

/** The dictations by level, with the pupil's best mark and number of tries. */
export const useDictationList = (dictations: DictationRef[]) => {
  const locale = useLocale()
  const progress = useAtomValue(progressAtom)

  return { locale, levels: buildDictationLevels(dictations, progress, locale) }
}
