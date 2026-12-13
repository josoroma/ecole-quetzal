import { useAtomValue } from 'jotai'
import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildMentalTrainer,
  initialMentalTrainer,
} from '@/lib/mental/round/utils'
import { progressAtom } from '@/lib/progress/atoms'

/** The mental-maths page: a mode, a skill chosen from the cards, then a game. */
export const useMentalTrainer = () => {
  const locale = useLocale()
  const progress = useAtomValue(progressAtom)
  const [state, setState] = useState(initialMentalTrainer)

  return buildMentalTrainer(state, progress.mental, locale, setState)
}
