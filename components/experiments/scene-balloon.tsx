import { motion } from 'motion/react'

import { INFLATE_MOTION, NO_MOTION } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** A balloon on a bottle neck: flat, or full of gas; `inflate` makes it grow. */
export const SceneBalloon = ({ part }: ScenePartProps<'balloon'>) => (
  <g transform={placeOf(part)}>
    {part.state === 'plat' && (
      <path
        d='M-5 0 L-4 -5 Q-12 -9 -10 -20 Q-3 -18 4 -5 L5 0 Z'
        strokeWidth={1.2}
        strokeLinejoin='round'
        className='fill-ruby/80 stroke-foreground/40'
      />
    )}
    {part.state === 'gonfle' && (
      <motion.g {...(part.inflate ? INFLATE_MOTION : NO_MOTION)}>
        <path d='M-5 0 L-4 -6 L4 -6 L5 0 Z' className='fill-ruby' />
        <ellipse
          cx={0}
          cy={-30}
          rx={21}
          ry={25}
          strokeWidth={1.2}
          className='fill-ruby/80 stroke-foreground/40'
        />
        <ellipse cx={-8} cy={-38} rx={4} ry={7} className='fill-snow/40' />
      </motion.g>
    )}
  </g>
)
