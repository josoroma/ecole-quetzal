'use client'

import { CheckmarkCircle02Icon, Target02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'

import { Button } from '@/components/ui/button'
import type { LabMissionProps } from '@/lib/controls/types'
import { SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The challenge strip of a lab: what to do now, and a way to the next one. */
export const LabMission = ({
  text,
  doneText,
  isDone,
  nextLabel,
  onNext,
}: LabMissionProps) => (
  <div
    aria-live='polite'
    className={cn(
      'flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3 text-[0.98rem] leading-6 transition-colors duration-300',
      isDone ? 'bg-good/10' : 'bg-signal/6',
    )}
  >
    <motion.span
      key={isDone ? 'done' : 'todo'}
      initial={{ scale: 0.6 }}
      animate={{ scale: 1 }}
      transition={SPRING_BOUNCY}
      className={cn('shrink-0', isDone ? 'text-good' : 'text-signal')}
    >
      <HugeiconsIcon
        icon={isDone ? CheckmarkCircle02Icon : Target02Icon}
        strokeWidth={2}
        className='size-5'
      />
    </motion.span>
    <p className='min-w-0 flex-1 basis-48 font-medium text-pretty'>
      {isDone ? doneText : text}
    </p>
    <Button variant={isDone ? 'default' : 'ghost'} size='sm' onClick={onNext}>
      {nextLabel}
    </Button>
  </div>
)
