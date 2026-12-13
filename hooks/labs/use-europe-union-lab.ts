import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
import { buildEurope, initialEurope } from '@/lib/labs/europe-union/utils'

/** The European Union as a tile map, with a slider through the years. */
export const useEuropeUnionLab = (spec: LabSpecOf<'europe-union'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialEurope)

  return buildEurope(spec, state, locale, setState)
}
