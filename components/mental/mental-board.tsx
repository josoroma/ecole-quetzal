'use client'

import { Cancel01Icon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'

import { MentalRing } from '@/components/mental/mental-ring'
import { Button } from '@/components/ui/button'
import { MENTAL_FEEDBACK_STYLES } from '@/lib/mental/constants'
import type { MentalBoardProps } from '@/lib/mental/types'
import { FADE_UP, POP_IN, SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The top of a round: the clock, the count of right answers, the question and what is typed. */
export const MentalBoard = ({ board }: MentalBoardProps) => (
  <div className='flex w-full max-w-md flex-col items-center gap-2'>
    <div className='flex w-full items-center gap-3'>
      <MentalRing ring={board.ring} />
      <div className='min-w-0 flex-1'>
        <p className='flex items-baseline gap-2 text-sm text-muted-foreground'>
          {board.scoreLabel}
          <span className='font-heading text-3xl leading-8 font-semibold text-good tabular-nums'>
            {board.score}
          </span>
        </p>
        <p className='h-4 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          {board.caption}
        </p>
      </div>
      <Button
        variant='ghost'
        size='lg'
        disabled={!board.isRunning}
        onClick={board.onStop}
        className={cn(!board.isRunning && 'invisible')}
      >
        {board.stopLabel}
      </Button>
    </div>
    <div
      aria-live='polite'
      className='flex min-h-16 w-full items-center justify-center sm:min-h-18'
    >
      <motion.p
        key={board.promptKey}
        initial={POP_IN.initial}
        animate={POP_IN.animate}
        transition={SPRING}
        className={cn(
          'text-center font-heading text-2xl font-semibold tracking-tight text-balance tabular-nums sm:text-3xl',
          !board.isRunning && 'text-muted-foreground',
        )}
      >
        {board.prompt}
      </motion.p>
    </div>
    <p
      className={cn(
        'flex h-12 w-full max-w-56 items-center justify-center rounded-2xl bg-card font-mono text-3xl tabular-nums ring-1 transition-shadow duration-300',
        board.isRunning ? 'ring-2 ring-signal/60' : 'ring-foreground/12',
      )}
    >
      <span className='sr-only'>{board.answerLabel}</span>
      {board.answer === '' ? (
        <span aria-hidden className='text-muted-foreground/50'>
          ?
        </span>
      ) : (
        board.answer
      )}
    </p>
    <div
      aria-live='polite'
      className='flex min-h-12 w-full items-center justify-center text-center'
    >
      {board.feedback && (
        <motion.p
          key={board.feedback.id}
          initial={FADE_UP.initial}
          animate={FADE_UP.animate}
          transition={SPRING}
          className={cn(
            'flex flex-wrap items-center justify-center gap-x-2 leading-6 font-medium',
            MENTAL_FEEDBACK_STYLES[board.feedback.state],
          )}
        >
          <HugeiconsIcon
            icon={
              board.feedback.state === 'right'
                ? CheckmarkCircle02Icon
                : Cancel01Icon
            }
            strokeWidth={2}
            className='size-5 shrink-0'
          />
          <span className='text-foreground tabular-nums'>
            {board.feedback.solved}
          </span>
          {board.feedback.detail && (
            <span className='basis-full text-sm font-normal text-muted-foreground'>
              {board.feedback.detail}
            </span>
          )}
        </motion.p>
      )}
      {board.hint && (
        <p className='max-w-[44ch] text-sm leading-6 text-pretty text-muted-foreground'>
          {board.hint}
        </p>
      )}
    </div>
  </div>
)
