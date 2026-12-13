import { useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'

import {
  ARM_LENGTH,
  GRIP_FROM,
  KNOB_DISTANCE,
} from '@/lib/labs/angle-explorer/constants'
import { arcPath, armPoint, sectorPath } from '@/lib/labs/angle-explorer/utils'
import { SPRING } from '@/lib/motion/constants'

/**
 * The arm as the eye sees it: one sprung angle, and every moving coordinate
 * derived from it, so the arm, its grip and the coloured slice turn together.
 * Under a finger the angle follows at once; after a button it glides.
 */
export const useAngleExplorerMotion = (degrees: number, isGrabbed: boolean) => {
  const angle = useSpring(degrees, {
    stiffness: SPRING.stiffness,
    damping: SPRING.damping,
  })

  useEffect(() => {
    if (isGrabbed) angle.jump(degrees)
    else angle.set(degrees)
  }, [angle, degrees, isGrabbed])

  return {
    tipX: useTransform(angle, (value) => armPoint(value, ARM_LENGTH).x),
    tipY: useTransform(angle, (value) => armPoint(value, ARM_LENGTH).y),
    knobX: useTransform(angle, (value) => armPoint(value, KNOB_DISTANCE).x),
    knobY: useTransform(angle, (value) => armPoint(value, KNOB_DISTANCE).y),
    gripX: useTransform(angle, (value) => armPoint(value, GRIP_FROM).x),
    gripY: useTransform(angle, (value) => armPoint(value, GRIP_FROM).y),
    sector: useTransform(angle, sectorPath),
    arc: useTransform(angle, arcPath),
  }
}
