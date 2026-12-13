'use client'

import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import { SPRING_BOUNCY } from '@/lib/motion/constants'
import type { WorldMapCanvasProps } from '@/lib/labs/world-map/types'
import { cn } from '@/lib/utils'

/** The flat world: land, oceans, imaginary lines, cities, and the finger's marker. */
export const WorldMapCanvas = ({ lab }: WorldMapCanvasProps) => (
  <svg
    viewBox={lab.surface.viewBox}
    onClick={lab.surface.onTap}
    className='h-auto w-full max-w-3xl cursor-pointer touch-manipulation overflow-hidden rounded-xl'
  >
    <rect
      width={lab.surface.width}
      height={lab.surface.height}
      className='fill-water/15'
    />
    {lab.gridLines.map((line) => (
      <g key={line.key} className='pointer-events-none'>
        <line
          x1={0}
          x2={line.x2}
          y1={line.y}
          y2={line.y}
          strokeWidth={line.isPicked ? 2.5 : 1}
          strokeDasharray='5 4'
          className={cn(
            'transition-all duration-300',
            line.isPicked ? 'stroke-sun' : 'stroke-foreground/30',
          )}
        />
        <text
          x={4}
          y={line.y - 3}
          className='fill-muted-foreground font-mono text-[9px]'
        >
          {line.degrees}
        </text>
      </g>
    ))}
    {lab.shapes.map((shape) => (
      <path
        key={shape.key}
        d={shape.d}
        role={shape.isMain ? 'button' : undefined}
        tabIndex={shape.isMain ? 0 : undefined}
        aria-label={shape.isMain ? shape.ariaLabel : undefined}
        aria-hidden={shape.isMain ? undefined : true}
        onKeyDown={shape.isMain ? keyActivate(shape.onPick) : undefined}
        strokeWidth={shape.isPicked || shape.isTarget ? 2.2 : 0.7}
        strokeLinejoin='round'
        className={cn(
          'transition-all duration-300 outline-none focus-visible:stroke-signal focus-visible:stroke-[3px]',
          shape.fill,
          shape.isPicked || shape.isTarget
            ? 'stroke-foreground'
            : 'stroke-foreground/45',
        )}
      />
    ))}
    {lab.route && (
      <path
        d={lab.route}
        fill='none'
        strokeWidth={2}
        strokeDasharray='6 5'
        strokeLinecap='round'
        className='anim-dash pointer-events-none stroke-sun'
      />
    )}
    {lab.oceanSpots.map((spot) => (
      <circle
        key={spot.key}
        cx={spot.x}
        cy={spot.y}
        r={11}
        role='button'
        tabIndex={0}
        aria-label={spot.ariaLabel}
        onKeyDown={keyActivate(spot.onPick)}
        strokeWidth={2}
        className={cn(
          'fill-transparent outline-none focus-visible:stroke-signal',
          spot.isPicked ? 'stroke-foreground/50' : 'stroke-transparent',
        )}
      />
    ))}
    {lab.places.map((place) => (
      <g
        key={place.key}
        role='button'
        tabIndex={0}
        aria-label={place.ariaLabel}
        onKeyDown={keyActivate(place.onPick)}
        className='outline-none focus-visible:[&_circle]:stroke-signal'
      >
        <circle
          cx={place.x}
          cy={place.y}
          r={place.isPicked ? 6 : 4.5}
          strokeWidth={2}
          className='fill-ruby stroke-background transition-all duration-300'
        />
        <text
          x={place.x + 8}
          y={place.y + 4}
          strokeWidth={3}
          className='pointer-events-none fill-foreground stroke-background text-[12px] font-semibold [paint-order:stroke]'
        >
          {place.text}
        </text>
      </g>
    ))}
    {lab.labels.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor='middle'
        strokeWidth={3.5}
        className={cn(
          'pointer-events-none stroke-background [paint-order:stroke]',
          label.tone === 'continent' && 'fill-foreground text-[16px] font-bold',
          label.tone === 'ocean' && 'fill-water text-[14px] font-medium italic',
          label.tone === 'sea' && 'fill-water text-[10px] font-medium italic',
        )}
      >
        {label.text}
      </text>
    ))}
    {lab.marker && (
      <motion.g
        key={`${lab.marker.x}-${lab.marker.y}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={SPRING_BOUNCY}
        className='pointer-events-none origin-center [transform-box:fill-box]'
      >
        <circle
          cx={lab.marker.x}
          cy={lab.marker.y}
          r={8}
          strokeWidth={3}
          className={cn(
            'stroke-background',
            lab.marker.isRight ? 'fill-good' : 'fill-bad',
          )}
        />
      </motion.g>
    )}
  </svg>
)
