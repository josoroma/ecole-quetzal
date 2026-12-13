import { useEffect, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { ROBOT_STEP_MS } from '@/lib/labs/robot/constants'
import {
  buildRobot,
  initialRobot,
  robotLevel,
  stepRobot,
} from '@/lib/labs/robot/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The robot lab: a program of blocks run step by step on a grid. */
export const useRobotLab = (spec: LabSpecOf<'robot'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialRobot)
  const level = robotLevel(spec.level)

  useEffect(() => {
    if (!state.isPlaying) return
    const timer = window.setTimeout(
      () => setState((current) => stepRobot(level, current)),
      ROBOT_STEP_MS,
    )
    return () => window.clearTimeout(timer)
  }, [state.isPlaying, state.frame, level])

  return buildRobot(spec, state, locale, setState)
}
