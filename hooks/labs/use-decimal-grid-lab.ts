import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildDecimalGrid,
  initialDecimalGrid,
} from '@/lib/labs/decimal-grid/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A 10 × 10 square of hundredths: colour it and read the number. */
export const useDecimalGridLab = (spec: LabSpecOf<'decimal-grid'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialDecimalGrid)

  return buildDecimalGrid(spec, state, locale, setState)
}
