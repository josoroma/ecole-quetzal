import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

import { MAX_STEP_SECONDS } from '@/lib/labs/solar-system/constants'
import { advanceYears, effectiveRate } from '@/lib/labs/solar-system/utils'
import type {
  SolarSystemState,
  SolarSystemUpdate,
} from '@/lib/labs/solar-system/types'

/** Runs the counter of Earth years while the orbit view is on screen and the speed is not paused. */
export const useSolarSystemClock = (
  state: Pick<SolarSystemState, 'view' | 'speed' | 'hasChosenSpeed'>,
  update: SolarSystemUpdate,
) => {
  const isReduced = useReducedMotion() ?? false
  const rate =
    state.view === 'orbites'
      ? effectiveRate(state.speed, state.hasChosenSpeed, isReduced)
      : 0

  useEffect(() => {
    if (rate === 0) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, MAX_STEP_SECONDS)
      last = now
      update((current) => ({
        ...current,
        years: advanceYears(current.years, seconds, rate),
      }))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [rate, update])
}
