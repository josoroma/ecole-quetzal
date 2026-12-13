import { useState } from 'react'

import { useEarthSunClock } from '@/hooks/labs/use-earth-sun-clock'
import { useLocale } from '@/hooks/use-locale'
import { buildEarthSun, initialEarthSun } from '@/lib/labs/earth-sun/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The Earth turning in front of the Sun, and going round it with a tilted axis. */
export const useEarthSunLab = (spec: LabSpecOf<'earth-sun'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialEarthSun(spec))
  useEarthSunClock(state, setState)

  return buildEarthSun(spec, state, locale, setState)
}
