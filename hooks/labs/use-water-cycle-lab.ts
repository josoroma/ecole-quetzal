import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  buildWaterCycle,
  initialWaterCycle,
} from '@/lib/labs/water-cycle/utils'

/** The water cycle in a landscape: find the stages, order them, follow a drop. */
export const useWaterCycleLab = (spec: LabSpecOf<'water-cycle'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialWaterCycle)

  return buildWaterCycle(spec, state, locale, setState)
}
