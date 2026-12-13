import { motion } from 'motion/react'

import { HEART_BEAT, HEART_PATH } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** A heart; `beat` makes it beat fast, as after running. */
export const SceneHeart = ({ part }: ScenePartProps<'heart'>) => (
  <g transform={placeOf(part)}>
    {part.beat ? (
      <motion.path
        d={HEART_PATH}
        strokeWidth={1.2}
        className='fill-ruby stroke-foreground/30'
        {...HEART_BEAT}
      />
    ) : (
      <path
        d={HEART_PATH}
        strokeWidth={1.2}
        className='fill-ruby stroke-foreground/30'
      />
    )}
  </g>
)
