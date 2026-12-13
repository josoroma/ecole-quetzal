'use client'

import { motion } from 'motion/react'

import { ListenButton } from '@/components/lesson/listen-button'
import { Button } from '@/components/ui/button'
import {
  BUBBLE_STATE_STYLES,
  SPEAKER_NAME_STYLES,
  SPEAKER_STYLES,
} from '@/lib/labs/dialogue/constants'
import type { DialogueBubbleProps } from '@/lib/labs/dialogue/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** One line of the dialogue as a speech bubble: speaker, text, listen and translate buttons. */
export const DialogueBubble = ({ bubble, language }: DialogueBubbleProps) => (
  <motion.li
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={SPRING}
    className={cn('flex', bubble.side === 1 ? 'justify-end' : 'justify-start')}
  >
    <div
      className={cn(
        'flex max-w-[88%] min-w-0 flex-col gap-1.5 rounded-2xl px-4 py-3 ring-1 transition-colors duration-300',
        SPEAKER_STYLES[bubble.side],
        BUBBLE_STATE_STYLES[bubble.state],
      )}
    >
      <p
        className={cn(
          'text-xs font-semibold tracking-wide uppercase',
          SPEAKER_NAME_STYLES[bubble.side],
        )}
      >
        {bubble.speaker}
      </p>
      {bubble.text ? (
        <p lang={language} className='text-lg leading-7 text-pretty'>
          {bubble.text}
        </p>
      ) : (
        <p className='text-base leading-6 text-pretty text-muted-foreground italic'>
          {bubble.cue}
        </p>
      )}
      {bubble.translation && (
        <p className='text-sm leading-5 text-pretty text-muted-foreground'>
          {bubble.translation}
        </p>
      )}
      {(bubble.listen || bubble.translate) && (
        <div className='flex flex-wrap items-center gap-2 pt-0.5'>
          {bubble.listen && (
            <ListenButton
              label={bubble.listen.label}
              stopLabel={bubble.listen.label}
              isSpeaking={bubble.listen.isSpeaking}
              onClick={bubble.listen.onClick}
            />
          )}
          {bubble.translate && (
            <Button
              variant='ghost'
              size='sm'
              aria-pressed={bubble.translate.isOn}
              onClick={bubble.translate.onClick}
            >
              {bubble.translate.label}
            </Button>
          )}
        </div>
      )}
    </div>
  </motion.li>
)
