import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { useSpeech } from '@/hooks/use-speech'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  buildVocabCards,
  initialVocabCards,
} from '@/lib/labs/vocab-cards/utils'

/** Vocabulary cards: look and listen, match words and pictures, pick by ear. */
export const useVocabCardsLab = (spec: LabSpecOf<'vocab-cards'>) => {
  const locale = useLocale()
  const speech = useSpeech(spec.language)
  const [state, setState] = useState(initialVocabCards)

  return buildVocabCards(spec, state, locale, setState, speech)
}
