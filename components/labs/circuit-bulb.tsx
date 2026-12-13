'use client'

import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import { BULB_STYLES } from '@/lib/labs/circuit/constants'
import type { CircuitBulbProps } from '@/lib/labs/circuit/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** One bulb standing on its wire: halo, socket, and a glass that unscrews. */
export const CircuitBulb = ({ bulb }: CircuitBulbProps) => (
  <g transform={`translate(${bulb.x} ${bulb.y})`}>
    <circle
      cy={-28}
      r={30}
      className={cn(
        'pointer-events-none transition-[fill] duration-300',
        BULB_STYLES[bulb.glow].halo,
        bulb.glow !== 'off' && 'anim-pulse-soft',
      )}
    />
    <rect
      x={-10}
      y={-6}
      width={20}
      height={12}
      rx={2}
      strokeWidth={1.25}
      className='fill-stone stroke-foreground/60'
    />
    {bulb.name && (
      <text
        y={0.5}
        textAnchor='middle'
        dominantBaseline='central'
        className='pointer-events-none fill-night text-[9px] font-bold'
      >
        {bulb.name}
      </text>
    )}
    <motion.g
      initial={false}
      animate={{ y: bulb.lift, rotate: bulb.tilt }}
      transition={SPRING}
      role={bulb.onToggle ? 'button' : undefined}
      tabIndex={bulb.onToggle ? 0 : undefined}
      aria-label={bulb.onToggle ? bulb.label : undefined}
      onClick={bulb.onToggle}
      onKeyDown={keyActivate(bulb.onToggle)}
      className={cn('group outline-none', bulb.onToggle && 'cursor-pointer')}
    >
      <rect
        x={-5}
        y={-12}
        width={10}
        height={7}
        strokeWidth={1}
        className='fill-stone stroke-foreground/60'
      />
      <circle
        cy={-28}
        r={20}
        strokeWidth={1.5}
        className={cn(
          'stroke-foreground/60 transition-[fill] duration-300 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
          BULB_STYLES[bulb.glow].glass,
        )}
      />
      <path
        d='M -6 -13 L -4 -27 L 0 -21 L 4 -27 L 6 -13'
        fill='none'
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn(
          'transition-[stroke] duration-300',
          BULB_STYLES[bulb.glow].filament,
        )}
      />
    </motion.g>
  </g>
)
