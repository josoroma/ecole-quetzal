import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { useMentalRound } from '@/hooks/use-mental-round'
import { buildMentalMath } from '@/lib/labs/mental-math/utils'
import type { LabSpecOf } from '@/lib/labs/types'
import type { MentalMode } from '@/lib/mental/types'

/** One skill of mental calculation in a lesson: rounds, a challenge, a record. */
export const useMentalMathLab = (spec: LabSpecOf<'mental-math'>) => {
  const locale = useLocale()
  const [mode, setMode] = useState<MentalMode>('chrono')
  const round = useMentalRound(spec.skill, mode)

  return buildMentalMath(spec, round, locale, setMode)
}
