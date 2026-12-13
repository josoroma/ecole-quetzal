import { useEffect } from 'react'

import { BODY_PULSE_TICK_MS } from '@/lib/labs/body/constants'
import type { BodyUpdate } from '@/lib/labs/body/types'
import { tickPulse } from '@/lib/labs/body/utils'

/** One second at a time while the pupil counts; the pupil started it. */
export const useBodyPulse = (isCounting: boolean, update: BodyUpdate) => {
  useEffect(() => {
    if (!isCounting) return
    const timer = setInterval(
      () => update((state) => ({ ...state, pulse: tickPulse(state.pulse) })),
      BODY_PULSE_TICK_MS,
    )
    return () => clearInterval(timer)
  }, [isCounting, update])
}
