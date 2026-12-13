import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildTagger, initialTagger } from '@/lib/labs/tagger/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The tagger: put a class or a function on the words of a sentence. */
export const useTaggerLab = (spec: LabSpecOf<'tagger'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialTagger)

  return buildTagger(spec, state, locale, setState)
}
