import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildPlaceValue,
  initialPlaceValue,
} from '@/lib/labs/place-value/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The place-value chart: write a number, find a digit, count the hundreds. */
export const usePlaceValueLab = (spec: LabSpecOf<'place-value'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialPlaceValue)

  return buildPlaceValue(spec, state, locale, setState)
}
