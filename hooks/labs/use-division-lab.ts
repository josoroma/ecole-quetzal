import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildDivision, initialDivision } from '@/lib/labs/division/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A long division set out step by step: the pupil finds each digit of the quotient. */
export const useDivisionLab = (spec: LabSpecOf<'division'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialDivision)

  return buildDivision(spec, state, locale, setState)
}
