'use client'

import { StopIcon, VolumeHighIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import {
  GAP_POP,
  GAP_REST,
  ROW_STYLES,
  SEGMENT_SPACED,
  SEGMENT_STYLES,
} from '@/lib/labs/conjugator/constants'
import type { ConjugatorRowProps } from '@/lib/labs/conjugator/types'
import { SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** One person of the table: the pronoun, the coloured parts or a gap, and a listen button. */
export const ConjugatorRow = ({ row }: ConjugatorRowProps) => (
  <li
    className={cn(
      'flex min-h-12 items-center gap-2 rounded-2xl py-1 pr-1.5 pl-4 ring-1 transition-colors duration-300',
      ROW_STYLES[row.state],
    )}
  >
    <span
      lang='fr'
      role={row.onSelect ? 'button' : undefined}
      tabIndex={row.onSelect ? 0 : undefined}
      aria-label={row.onSelect ? row.label : undefined}
      onClick={row.onSelect}
      onKeyDown={keyActivate(row.onSelect)}
      className={cn(
        'min-w-0 flex-1 rounded-lg py-1.5 text-lg leading-7 outline-none',
        row.onSelect &&
          'cursor-pointer focus-visible:ring-2 focus-visible:ring-ring',
      )}
    >
      <span
        className={cn('text-muted-foreground', !row.isElided && 'mr-[0.3em]')}
      >
        {row.pronoun}
      </span>
      {row.segments.map((segment) => (
        <motion.span
          key={`${segment.key}-${segment.kind}`}
          initial={segment.isFresh ? GAP_POP : false}
          animate={GAP_REST}
          transition={SPRING_BOUNCY}
          className={cn(
            SEGMENT_STYLES[segment.kind],
            segment.isSpaced && SEGMENT_SPACED,
          )}
        >
          {segment.text}
        </motion.span>
      ))}
    </span>
    {row.listen && (
      <button
        type='button'
        aria-label={
          row.listen.isSpeaking ? row.listen.stopLabel : row.listen.label
        }
        aria-pressed={row.listen.isSpeaking}
        onClick={row.listen.onClick}
        className='flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:text-signal'
      >
        <HugeiconsIcon
          icon={row.listen.isSpeaking ? StopIcon : VolumeHighIcon}
          strokeWidth={2}
          className='size-5'
        />
      </button>
    )}
  </li>
)
