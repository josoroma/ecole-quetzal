'use client'

import { motion } from 'motion/react'

import {
  BADGE_HEIGHT,
  BADGE_TOP,
  CAPTION_STYLES,
  CARD_CAPTION_Y,
  CARD_HEIGHT,
  CARD_STYLES,
  CARD_TEXT_STYLES,
  CARD_TOP,
  MARK_STYLES,
} from '@/lib/labs/agreement/constants'
import type { AgreementGroupProps } from '@/lib/labs/agreement/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/**
 * The noun group as three cards. The badge over the noun carries its gender
 * and number, and the arrows take them to the determiner and the adjective.
 */
export const AgreementGroup = ({
  viewBox,
  stageLabel,
  cards,
  arcs,
  badge,
  stemX,
}: AgreementGroupProps) => (
  <svg
    viewBox={viewBox}
    role='img'
    aria-label={stageLabel}
    className='h-auto w-full max-w-lg'
  >
    {arcs.map((arc) => (
      <g key={arc.key}>
        <path
          d={arc.path}
          fill='none'
          strokeWidth={1.5}
          strokeLinecap='round'
          strokeDasharray='6 6'
          className='anim-dash stroke-foreground/45'
        />
        <polygon points={arc.head} className='fill-foreground/45' />
      </g>
    ))}
    <line
      x1={stemX}
      y1={BADGE_TOP + BADGE_HEIGHT}
      x2={stemX}
      y2={CARD_TOP}
      strokeWidth={1.5}
      className='stroke-maths/50'
    />
    <rect
      x={badge.x}
      y={BADGE_TOP}
      width={badge.width}
      height={BADGE_HEIGHT}
      rx={BADGE_HEIGHT / 2}
      strokeWidth={1.25}
      className='fill-background stroke-maths/50'
    />
    <text
      x={badge.centre}
      y={BADGE_TOP + 15}
      textAnchor='middle'
      className='fill-maths text-[11px] font-semibold'
    >
      {badge.text}
    </text>
    {cards.map((card) => (
      <g key={card.key}>
        <rect
          x={card.x}
          y={CARD_TOP}
          width={card.width}
          height={CARD_HEIGHT}
          rx={12}
          strokeWidth={1.5}
          className={cn(
            'transition-colors duration-300',
            CARD_STYLES[card.state],
          )}
        />
        <motion.g
          key={card.wordKey}
          initial={{ y: 4, opacity: 0.6 }}
          animate={{ y: 0, opacity: 1 }}
          transition={SPRING}
        >
          <text
            lang='fr'
            x={card.centre}
            y={card.textY}
            textAnchor='middle'
            fontSize={card.fontSize}
            textLength={card.textLength}
            lengthAdjust='spacingAndGlyphs'
            className={cn(
              'font-heading font-semibold',
              CARD_TEXT_STYLES[card.state],
            )}
          >
            <tspan>{card.segments.stem}</tspan>
            <tspan className={MARK_STYLES.gender}>{card.segments.gender}</tspan>
            <tspan className={MARK_STYLES.number}>{card.segments.number}</tspan>
          </text>
        </motion.g>
        <text
          x={card.centre}
          y={CARD_CAPTION_Y}
          textAnchor='middle'
          className={cn('text-[11px] font-medium', CAPTION_STYLES[card.key])}
        >
          {card.caption}
        </text>
      </g>
    ))}
  </svg>
)
