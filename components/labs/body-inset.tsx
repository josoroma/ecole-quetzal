'use client'

import { motion } from 'motion/react'

import type { BodyInsetProps } from '@/lib/labs/body/types'

/** A magnifier that shows what crosses a thin wall: nutrients, or the two gases of the air. */
export const BodyInset = ({ inset }: BodyInsetProps) => (
  <motion.g
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.4 }}
  >
    <line
      x1={inset.link.x1}
      y1={inset.link.y1}
      x2={inset.link.x2}
      y2={inset.link.y2}
      strokeWidth={1.5}
      strokeDasharray='3 4'
      className='stroke-foreground/50'
    />
    <clipPath id='body-inset-clip'>
      <circle cx={inset.center.x} cy={inset.center.y} r={inset.radius} />
    </clipPath>
    <path d={inset.topD} className='fill-ruby/30' />
    <path d={inset.bottomD} className={inset.bottomTone} />
    <line
      x1={inset.wall.x1}
      x2={inset.wall.x2}
      y1={inset.wall.y}
      y2={inset.wall.y}
      strokeWidth={2}
      className='stroke-foreground/70'
    />
    <g clipPath='url(#body-inset-clip)'>
      {inset.dots.map((dot) => (
        <circle
          key={dot.key}
          cx={dot.x}
          cy={dot.y}
          r={3.2}
          className={dot.tone}
        />
      ))}
    </g>
    {inset.arrows.map((arrow) => (
      <path
        key={arrow.key}
        d={arrow.d}
        fill='none'
        strokeWidth={2.25}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={arrow.tone}
      />
    ))}
    <circle
      cx={inset.center.x}
      cy={inset.center.y}
      r={inset.radius}
      fill='none'
      strokeWidth={2.5}
      className='stroke-foreground'
    />
    <text
      x={inset.center.x}
      y={inset.top.y}
      textAnchor='middle'
      className='fill-foreground text-[11px] font-semibold'
    >
      {inset.top.text}
    </text>
    <text
      x={inset.center.x}
      y={inset.bottom.y}
      textAnchor='middle'
      className='fill-foreground text-[11px] font-semibold'
    >
      {inset.bottom.text}
    </text>
  </motion.g>
)
