import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildMemoryCurve,
  initialMemoryCurve,
} from '@/lib/labs/memory-curve/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A simplified forgetting curve over 30 days, with reviews the pupil places. */
export const useMemoryCurveLab = (spec: LabSpecOf<'memory-curve'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialMemoryCurve)

  return buildMemoryCurve(spec, state, locale, setState)
}
