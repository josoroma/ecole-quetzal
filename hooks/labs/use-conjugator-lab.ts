import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { useSpeech } from '@/hooks/use-speech'
import { buildConjugator, initialConjugator } from '@/lib/labs/conjugator/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The conjugation table: observe a verb in a tense, hear it, then complete it. */
export const useConjugatorLab = (spec: LabSpecOf<'conjugator'>) => {
  const locale = useLocale()
  const speech = useSpeech('fr')
  const [state, setState] = useState(initialConjugator)

  return buildConjugator(spec, state, locale, setState, speech)
}
