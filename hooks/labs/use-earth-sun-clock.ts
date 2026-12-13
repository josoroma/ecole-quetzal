import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

import { MAX_STEP_SECONDS } from '@/lib/labs/earth-sun/constants'
import type { EarthSunState, EarthSunUpdate } from '@/lib/labs/earth-sun/types'
import { advanceEarthSun, effectiveRate } from '@/lib/labs/earth-sun/utils'

/** Lets the hours (or the months) run while a speed other than pause is chosen. */
export const useEarthSunClock = (
  state: Pick<EarthSunState, 'mode' | 'speed' | 'hasChosenSpeed'>,
  update: EarthSunUpdate,
) => {
  const isReduced = useReducedMotion() ?? false
  const rate = effectiveRate(
    state.mode,
    state.speed,
    state.hasChosenSpeed,
    isReduced,
  )

  useEffect(() => {
    if (rate === 0) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, MAX_STEP_SECONDS)
      last = now
      update((current) => advanceEarthSun(current, seconds, rate))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [rate, update])
}
