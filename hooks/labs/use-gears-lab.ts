import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildGears, initialGears } from '@/lib/labs/gears/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** Two or three toothed wheels: their directions and their speeds. */
export const useGearsLab = (spec: LabSpecOf<'gears'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialGears)

  return buildGears(spec, state, locale, setState)
}
