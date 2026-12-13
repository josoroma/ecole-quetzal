'use client'

import { motion } from 'motion/react'

import { BodyInset } from '@/components/labs/body-inset'
import { keyActivate } from '@/lib/controls/utils'
import {
  BODY_EYES,
  BODY_LABEL_STYLES,
  BODY_ORGAN_STYLES,
  BODY_OUTLINE_STYLES,
  BODY_PULSE_LABEL_X,
  BODY_SILHOUETTE,
  BODY_SMILE,
} from '@/lib/labs/body/constants'
import type { BodyFigureProps } from '@/lib/labs/body/types'
import { cn } from '@/lib/utils'

/** The schematic body: outline, organs, names, the marker that travels and the magnifier. */
export const BodyFigure = ({ figure }: BodyFigureProps) => (
  <svg
    viewBox={figure.viewBox}
    role='group'
    aria-label={figure.title}
    className='h-auto w-full max-w-md'
  >
    <path
      d={BODY_SILHOUETTE}
      strokeWidth={2}
      strokeLinejoin='round'
      className='fill-muted/40 stroke-foreground/40'
    />
    {BODY_EYES.map((eye) => (
      <circle
        key={eye.x}
        cx={eye.x}
        cy={eye.y}
        r={3}
        className='fill-foreground/70'
      />
    ))}
    {figure.hasSmile && (
      <path
        d={BODY_SMILE}
        fill='none'
        strokeWidth={2}
        strokeLinecap='round'
        className='stroke-foreground/60'
      />
    )}
    {figure.trail && (
      <path
        d={figure.trail}
        fill='none'
        strokeWidth={3}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeDasharray='2 7'
        className='stroke-foreground/35'
      />
    )}
    {figure.organs.map((organ) => (
      <g
        key={organ.id}
        className={cn(
          'transition-all duration-500',
          BODY_ORGAN_STYLES[organ.state],
          organ.pose,
        )}
      >
        {organ.parts.map((part) => (
          <g key={part.key}>
            {part.kind === 'fill' && (
              <path
                d={part.d}
                strokeWidth={part.stroke}
                strokeLinejoin='round'
                className={cn(
                  'transition-colors duration-300',
                  part.tone,
                  BODY_OUTLINE_STYLES[organ.state],
                )}
              />
            )}
            {part.kind === 'tube' && (
              <>
                <path
                  d={part.d}
                  fill='none'
                  strokeWidth={part.casing}
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className={cn(
                    'transition-colors duration-300',
                    BODY_OUTLINE_STYLES[organ.state],
                  )}
                />
                <path
                  d={part.d}
                  fill='none'
                  strokeWidth={part.stroke}
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className={part.tone}
                />
              </>
            )}
            {part.kind === 'line' && (
              <path
                d={part.d}
                fill='none'
                strokeWidth={part.stroke}
                strokeLinecap='round'
                className={part.tone}
              />
            )}
          </g>
        ))}
      </g>
    ))}
    {figure.labels.map((label) => (
      <g key={label.id}>
        <line
          x1={label.pin.x}
          y1={label.pin.y}
          x2={label.lineX}
          y2={label.pin.y}
          strokeWidth={1.25}
          className='stroke-foreground/60'
        />
        <circle
          cx={label.pin.x}
          cy={label.pin.y}
          r={2.5}
          className='fill-foreground'
        />
        {label.lines.map((line) => (
          <text
            key={line.key}
            x={label.x}
            y={line.y}
            textAnchor={label.anchor}
            strokeWidth={3}
            className={cn(
              'stroke-background [paint-order:stroke]',
              BODY_LABEL_STYLES[label.tone],
            )}
          >
            {line.text}
          </text>
        ))}
      </g>
    ))}
    {figure.spot && (
      <g>
        <circle
          cx={figure.spot.x}
          cy={figure.spot.y}
          r={8}
          strokeWidth={2}
          className='anim-pulse-soft fill-signal/35 stroke-signal'
        />
        <line
          x1={figure.spot.x + 8}
          y1={figure.spot.y}
          x2={BODY_PULSE_LABEL_X - 4}
          y2={figure.spot.y}
          strokeWidth={1.25}
          className='stroke-foreground/60'
        />
        <text
          x={BODY_PULSE_LABEL_X}
          y={figure.spot.y + 4.5}
          className='fill-foreground text-[13px] font-medium'
        >
          {figure.spotLabel}
        </text>
      </g>
    )}
    {figure.marker && (
      <motion.circle
        key={figure.marker.key}
        r={7}
        strokeWidth={2.5}
        initial={{ cx: figure.marker.xs[0], cy: figure.marker.ys[0] }}
        animate={{ cx: figure.marker.xs, cy: figure.marker.ys }}
        transition={{
          duration: figure.marker.duration,
          times: figure.marker.times,
          ease: 'linear',
        }}
        className={cn('stroke-background', figure.marker.tone)}
      />
    )}
    {figure.inset && <BodyInset inset={figure.inset} />}
    {figure.organs.map(
      (organ) =>
        organ.onPick && (
          <g
            key={organ.id}
            role='button'
            tabIndex={0}
            aria-label={organ.ariaLabel}
            onClick={organ.onPick}
            onKeyDown={keyActivate(organ.onPick)}
            className='cursor-pointer outline-none focus-visible:*:stroke-ring'
          >
            {organ.hits.map((hit) => (
              <path
                key={hit.key}
                d={hit.d}
                strokeWidth={hit.width}
                strokeLinecap='round'
                strokeLinejoin='round'
                fill={hit.isFilled ? 'transparent' : 'none'}
                pointerEvents='all'
                className='stroke-transparent'
              />
            ))}
          </g>
        ),
    )}
  </svg>
)
