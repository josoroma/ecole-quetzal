import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildClock, initialClock } from '@/lib/labs/clock/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The clock: set a time, read a time, or find a duration. */
export const useClockLab = (spec: LabSpecOf<'clock'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialClock(spec))

  return buildClock(spec, state, locale, setState)
}
