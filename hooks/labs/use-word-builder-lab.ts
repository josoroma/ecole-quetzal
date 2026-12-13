import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  buildWordBuilder,
  initialWordBuilder,
} from '@/lib/labs/word-builder/utils'

/** The word builder: prefix, base and suffix pieces that make a word family. */
export const useWordBuilderLab = (spec: LabSpecOf<'word-builder'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialWordBuilder)

  return buildWordBuilder(spec, state, locale, setState)
}
