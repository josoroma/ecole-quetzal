import { useState } from 'react'

import { useSolarSystemClock } from '@/hooks/labs/use-solar-system-clock'
import { useLocale } from '@/hooks/use-locale'
import {
  buildSolarSystem,
  initialSolarSystem,
} from '@/lib/labs/solar-system/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The Sun and its eight planets: orbits that turn, sizes to scale, a challenge. */
export const useSolarSystemLab = (spec: LabSpecOf<'solar-system'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialSolarSystem)
  useSolarSystemClock(state, setState)

  return buildSolarSystem(spec, state, locale, setState)
}
