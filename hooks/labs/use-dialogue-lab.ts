import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { useSpeech } from '@/hooks/use-speech'
import { buildDialogue, initialDialogue } from '@/lib/labs/dialogue/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A dialogue: listen to the lines, play a role, put the lines back in order. */
export const useDialogueLab = (spec: LabSpecOf<'dialogue'>) => {
  const locale = useLocale()
  const speech = useSpeech(spec.language)
  const [state, setState] = useState(initialDialogue)

  return buildDialogue(spec, state, locale, setState, speech)
}
