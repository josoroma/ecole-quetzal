import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildFractionBars,
  initialFractionBars,
} from '@/lib/labs/fraction-bars/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The fraction bars: build, compare, find an equal fraction, add. */
export const useFractionBarsLab = (spec: LabSpecOf<'fraction-bars'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialFractionBars)

  return buildFractionBars(spec, state, locale, setState)
}
