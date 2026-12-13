import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildPlantGrowth,
  initialPlantGrowth,
} from '@/lib/labs/plant-growth/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A bean in two pots: water, light and temperature, one change at a time. */
export const usePlantGrowthLab = (spec: LabSpecOf<'plant-growth'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialPlantGrowth)

  return buildPlantGrowth(spec, state, locale, setState)
}
