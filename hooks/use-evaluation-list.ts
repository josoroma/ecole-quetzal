import { useAtomValue } from 'jotai'
import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LevelId } from '@/lib/course/types'
import type { EvaluationRef } from '@/lib/evaluations/types'
import { buildEvaluationList } from '@/lib/evaluations/utils'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'

/** The evaluations of one level with the pupil's marks. Opens on the pupil's own level. */
export const useEvaluationList = (evaluations: EvaluationRef[]) => {
  const locale = useLocale()
  const profile = useAtomValue(profileAtom)
  const progress = useAtomValue(progressAtom)
  const [picked, setPicked] = useState<LevelId | null>(null)

  return buildEvaluationList(
    evaluations,
    progress,
    picked ?? profile.level,
    locale,
    setPicked,
  )
}
