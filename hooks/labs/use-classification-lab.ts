import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildClassification,
  initialClassification,
} from '@/lib/labs/classification/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** Animals, what each one has, and the nested boxes built from the ticks. */
export const useClassificationLab = (spec: LabSpecOf<'classification'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialClassification)

  return buildClassification(spec, state, locale, setState)
}
