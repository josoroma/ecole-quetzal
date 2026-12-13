'use client'

import { motion } from 'motion/react'

import { CircuitBulb } from '@/components/labs/circuit-bulb'
import { CircuitObject } from '@/components/labs/circuit-object'
import { keyActivate } from '@/lib/controls/utils'
import {
  BATTERY_SPOT,
  GAP_SPOT,
  PLUG_SPOT,
  SWITCH_SPOT,
} from '@/lib/labs/circuit/constants'
import type { CircuitBoardProps } from '@/lib/labs/circuit/types'
import { SPRING, SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The circuit itself: wires, battery, bulbs, and the parts the pupil handles. */
export const CircuitBoard = ({ board }: CircuitBoardProps) => (
  <svg viewBox={board.viewBox} className='h-auto w-full max-w-xl'>
    {board.wires.map((wire) => (
      <path
        key={wire.key}
        d={wire.d}
        fill='none'
        strokeWidth={3}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='stroke-foreground/55'
      />
    ))}
    {board.flows.map((flow) => (
      <path
        key={flow.key}
        d={flow.d}
        fill='none'
        strokeWidth={3}
        strokeDasharray='5 7'
        strokeLinecap='round'
        strokeLinejoin='round'
        className='anim-dash pointer-events-none stroke-fire'
      />
    ))}
    {board.nodes.map((node) => (
      <circle
        key={node.key}
        cx={node.x}
        cy={node.y}
        r={4}
        className='fill-foreground'
      />
    ))}
    {board.labels.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor={label.anchor}
        className='pointer-events-none fill-muted-foreground text-[10px]'
      >
        {label.text}
      </text>
    ))}
    <g transform={`translate(${BATTERY_SPOT.x} ${BATTERY_SPOT.y})`}>
      <motion.g
        initial={false}
        animate={{ rotate: board.battery.isFlipped ? 180 : 0 }}
        transition={SPRING}
        role={board.battery.onFlip ? 'button' : undefined}
        tabIndex={board.battery.onFlip ? 0 : undefined}
        aria-label={board.battery.onFlip ? board.battery.label : undefined}
        onClick={board.battery.onFlip}
        onKeyDown={keyActivate(board.battery.onFlip)}
        className={cn(
          'group outline-none',
          board.battery.onFlip && 'cursor-pointer',
        )}
      >
        {/* Unpainted, as tall below as the cap is above: the turn stays centred. */}
        <rect x={-6} y={-33} width={12} height={66} fill='none' />
        <rect
          x={-6}
          y={-33}
          width={12}
          height={8}
          rx={1.5}
          strokeWidth={1.25}
          className='fill-stone stroke-foreground/60'
        />
        <rect
          x={-14}
          y={-27}
          width={28}
          height={54}
          rx={4}
          strokeWidth={1.25}
          className='fill-stone stroke-foreground/60 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]'
        />
        <rect
          x={-13}
          y={-26}
          width={26}
          height={23}
          rx={3}
          className='fill-fire'
        />
        <text
          y={-14}
          textAnchor='middle'
          dominantBaseline='central'
          className='pointer-events-none fill-night font-mono text-[15px] font-bold'
        >
          +
        </text>
        <text
          y={13}
          textAnchor='middle'
          dominantBaseline='central'
          className='pointer-events-none fill-night font-mono text-[15px] font-bold'
        >
          −
        </text>
      </motion.g>
    </g>
    {board.toggle && (
      <g
        role='button'
        tabIndex={0}
        aria-label={board.toggle.label}
        onClick={board.toggle.onToggle}
        onKeyDown={keyActivate(board.toggle.onToggle)}
        className='group cursor-pointer outline-none'
      >
        <rect
          x={SWITCH_SPOT.hit.x}
          y={SWITCH_SPOT.hit.y}
          width={SWITCH_SPOT.hit.width}
          height={SWITCH_SPOT.hit.height}
          rx={10}
          strokeWidth={2}
          className='fill-transparent stroke-transparent group-focus-visible:stroke-ring'
        />
        <motion.line
          x1={SWITCH_SPOT.hinge.x}
          y1={SWITCH_SPOT.hinge.y}
          initial={false}
          animate={{ x2: board.toggle.tip.x, y2: board.toggle.tip.y }}
          transition={SPRING}
          strokeWidth={4}
          strokeLinecap='round'
          className='stroke-foreground'
        />
        <circle
          cx={SWITCH_SPOT.hinge.x}
          cy={SWITCH_SPOT.hinge.y}
          r={4.5}
          className='fill-foreground'
        />
        <circle
          cx={SWITCH_SPOT.contact.x}
          cy={SWITCH_SPOT.contact.y}
          r={4.5}
          className='fill-foreground'
        />
      </g>
    )}
    {board.plug && (
      <g
        role='button'
        tabIndex={0}
        aria-label={board.plug.label}
        onClick={board.plug.onToggle}
        onKeyDown={keyActivate(board.plug.onToggle)}
        className='group cursor-pointer outline-none'
      >
        <rect
          x={PLUG_SPOT.hit.x}
          y={PLUG_SPOT.hit.y}
          width={PLUG_SPOT.hit.width}
          height={PLUG_SPOT.hit.height}
          rx={10}
          strokeWidth={2}
          className='fill-transparent stroke-transparent group-focus-visible:stroke-ring'
        />
        <circle
          cx={PLUG_SPOT.socket.x}
          cy={PLUG_SPOT.socket.y}
          r={5}
          strokeWidth={2}
          className='fill-background stroke-foreground/70'
        />
        <motion.line
          x1={PLUG_SPOT.from.x}
          y1={PLUG_SPOT.from.y}
          initial={false}
          animate={{ x2: board.plug.tip.x, y2: board.plug.tip.y }}
          transition={SPRING}
          strokeWidth={3}
          strokeLinecap='round'
          className='stroke-ruby'
        />
        <motion.circle
          r={5.5}
          initial={false}
          animate={{ cx: board.plug.tip.x, cy: board.plug.tip.y }}
          transition={SPRING}
          strokeWidth={1.25}
          className='fill-ruby stroke-foreground/50'
        />
      </g>
    )}
    {board.gap && (
      <g>
        <motion.line
          x1={GAP_SPOT.left}
          y1={GAP_SPOT.y}
          y2={GAP_SPOT.y}
          initial={false}
          animate={{ x2: board.gap.leftTip }}
          transition={SPRING}
          strokeWidth={3}
          strokeLinecap='round'
          className='stroke-ruby'
        />
        <motion.line
          x1={GAP_SPOT.right}
          y1={GAP_SPOT.y}
          y2={GAP_SPOT.y}
          initial={false}
          animate={{ x2: board.gap.rightTip }}
          transition={SPRING}
          strokeWidth={3}
          strokeLinecap='round'
          className='stroke-ruby'
        />
        <circle
          cx={GAP_SPOT.left}
          cy={GAP_SPOT.y}
          r={4.5}
          className='fill-foreground'
        />
        <circle
          cx={GAP_SPOT.right}
          cy={GAP_SPOT.y}
          r={4.5}
          className='fill-foreground'
        />
        <motion.g
          key={board.gap.object}
          initial={false}
          animate={{ x: GAP_SPOT.middle, y: board.gap.y }}
          transition={SPRING_BOUNCY}
        >
          <CircuitObject id={board.gap.object} />
        </motion.g>
      </g>
    )}
    {board.bulbs.map((bulb) => (
      <CircuitBulb key={bulb.id} bulb={bulb} />
    ))}
  </svg>
)
