'use client'

import { motion } from 'motion/react'

import { ROBOT_CELL } from '@/lib/labs/robot/constants'
import type { RobotGridProps } from '@/lib/labs/robot/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The grid: cells, walls, the star, the trail and the robot. */
export const RobotGrid = ({ grid }: RobotGridProps) => (
  <svg
    viewBox={grid.viewBox}
    role='img'
    aria-label={grid.label}
    className='h-auto w-full max-w-sm'
  >
    {grid.cells.map((cell) => (
      <rect
        key={cell.key}
        x={cell.x}
        y={cell.y}
        width={cell.size}
        height={cell.size}
        strokeWidth={1}
        className={cn(
          'stroke-foreground/20',
          cell.isWall ? 'fill-stone' : 'fill-card',
        )}
      />
    ))}
    <polygon
      points={grid.star}
      strokeWidth={2}
      strokeLinejoin='round'
      className='fill-sun stroke-warn'
    />
    <polyline
      points={grid.trail}
      fill='none'
      strokeWidth={3}
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeDasharray='2 7'
      className='stroke-sciences/60'
    />
    {grid.bump && (
      <path
        d={grid.bump}
        fill='none'
        strokeWidth={3}
        strokeLinecap='round'
        className='stroke-bad'
      />
    )}
    <motion.g
      key={grid.robot.key}
      initial={false}
      animate={{ x: grid.robot.x, y: grid.robot.y, rotate: grid.robot.rotate }}
      transition={SPRING}
      className='pointer-events-none'
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      <circle
        r={ROBOT_CELL * 0.36}
        strokeWidth={2}
        className={cn(
          'stroke-background transition-[fill] duration-300',
          grid.robot.tone,
        )}
      />
      <path d='M0 -17 L7 -6 L-7 -6 Z' className='fill-background' />
      <circle cx={-6} cy={3} r={2.4} className='fill-background' />
      <circle cx={6} cy={3} r={2.4} className='fill-background' />
    </motion.g>
  </svg>
)
