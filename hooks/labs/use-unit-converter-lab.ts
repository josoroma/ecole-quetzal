import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  buildUnitConverter,
  initialUnitConverter,
} from '@/lib/labs/unit-converter/utils'

/** The conversion chart: a measure, the unit it is in, the unit wanted. */
export const useUnitConverterLab = (spec: LabSpecOf<'unit-converter'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialUnitConverter(spec))

  return buildUnitConverter(spec, state, locale, setState)
}
