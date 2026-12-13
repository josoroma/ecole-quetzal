'use client'

import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import type { FranceMapCanvasProps } from '@/lib/labs/france-map/types'
import { SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** Simplified metropolitan France with one layer of things to touch. */
export const FranceMapCanvas = ({ lab }: FranceMapCanvasProps) => (
  <svg
    viewBox={lab.surface.viewBox}
    onClick={lab.surface.onTap}
    className='h-auto w-full max-w-xl cursor-pointer touch-manipulation overflow-hidden rounded-xl'
  >
    <defs>
      <clipPath id='france-map-clip'>
        <path d={lab.land.france} />
      </clipPath>
    </defs>
    <rect
      width={lab.surface.width}
      height={lab.surface.height}
      className='fill-water/15'
    />
    {[lab.land.spain, lab.land.east, lab.land.island].map((d) => (
      <path
        key={d}
        d={d}
        strokeWidth={0.8}
        className='pointer-events-none fill-stone/20 stroke-foreground/30'
      />
    ))}
    <path
      d={lab.land.france}
      strokeWidth={1.4}
      strokeLinejoin='round'
      className='pointer-events-none fill-leaf/35 stroke-foreground/60'
    />
    <path
      d={lab.land.corsica}
      strokeWidth={1.4}
      strokeLinejoin='round'
      className='pointer-events-none fill-leaf/35 stroke-foreground/60'
    />
    <g clipPath='url(#france-map-clip)'>
      {lab.areas.map((shape) => (
        <path
          key={shape.key}
          d={shape.d}
          role='button'
          tabIndex={0}
          aria-label={shape.ariaLabel}
          onKeyDown={keyActivate(shape.onPick)}
          strokeWidth={shape.isPicked || shape.isTarget ? 2.5 : 0}
          className={cn(
            'fill-soil/40 transition-all duration-300 outline-none focus-visible:stroke-signal',
            shape.isPicked || shape.isTarget
              ? 'fill-soil/65 stroke-foreground'
              : '',
          )}
        />
      ))}
    </g>
    {lab.lines.map((shape) => (
      <path
        key={shape.key}
        d={shape.d}
        fill='none'
        role='button'
        tabIndex={0}
        aria-label={shape.ariaLabel}
        onKeyDown={keyActivate(shape.onPick)}
        strokeWidth={shape.isPicked || shape.isTarget ? 5 : 3}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn(
          'transition-all duration-300 outline-none focus-visible:stroke-signal',
          shape.isPicked || shape.isTarget ? 'stroke-sky' : 'stroke-water',
        )}
      />
    ))}
    {lab.points.map((shape) => (
      <circle
        key={shape.key}
        cx={shape.x}
        cy={shape.y}
        r={shape.isPicked || shape.isTarget ? 7 : 5}
        role='button'
        tabIndex={0}
        aria-label={shape.ariaLabel}
        onKeyDown={keyActivate(shape.onPick)}
        strokeWidth={2}
        className={cn(
          'stroke-background transition-all duration-300 outline-none focus-visible:stroke-signal',
          shape.isPicked || shape.isTarget ? 'fill-sun' : 'fill-ruby',
        )}
      />
    ))}
    {lab.labels.map((shape) => (
      <rect
        key={shape.key}
        x={shape.x - 30}
        y={shape.y - 12}
        width={60}
        height={18}
        rx={6}
        role='button'
        tabIndex={0}
        aria-label={shape.ariaLabel}
        onKeyDown={keyActivate(shape.onPick)}
        strokeWidth={2}
        className={cn(
          'fill-transparent outline-none focus-visible:stroke-signal',
          shape.isPicked || shape.isTarget
            ? 'stroke-foreground/50'
            : 'stroke-transparent',
        )}
      />
    ))}
    {lab.texts.map((shape) => (
      <text
        key={`text-${shape.key}`}
        x={
          shape.kind === 'point'
            ? shape.x + (shape.align === 'end' ? -9 : 9)
            : shape.x
        }
        y={shape.kind === 'point' ? shape.y + 4 : shape.y}
        textAnchor={shape.align}
        strokeWidth={3}
        className={cn(
          'pointer-events-none stroke-background text-[11px] [paint-order:stroke]',
          shape.tone === 'city' && 'fill-foreground font-semibold',
          shape.tone === 'river' && 'fill-water font-semibold italic',
          shape.tone === 'relief' && 'fill-soil font-semibold',
          shape.tone === 'country' && 'fill-foreground/80 font-bold',
          shape.tone === 'sea' && 'fill-water font-medium italic',
        )}
      >
        {shape.text}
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
          r={7}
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
