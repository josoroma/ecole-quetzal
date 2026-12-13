'use client'

import {
  CheckmarkCircle02Icon,
  HelpCircleIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'

import { RichInline } from '@/components/lesson/rich-inline'
import { useLocale } from '@/hooks/use-locale'
import type { FeedbackPanelProps } from '@/lib/exercises/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'
import { FADE_UP, SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** What the pupil reads after pressing "check": right or not, and why. */
export const FeedbackPanel = ({
  status,
  feedback,
  canRetry,
  hint,
}: FeedbackPanelProps) => {
  const locale = useLocale()

  return (
    <motion.div
      {...FADE_UP}
      transition={SPRING}
      role='status'
      aria-live='polite'
      className={cn(
        'rounded-3xl border px-4 py-3.5 text-[1rem] leading-7',
        status === 'correct'
          ? 'border-good/35 bg-good/8'
          : 'border-warn/40 bg-warn/8',
      )}
    >
      <p
        className={cn(
          'flex items-center gap-2 font-medium',
          status === 'correct' ? 'text-good' : 'text-warn',
        )}
      >
        <HugeiconsIcon
          icon={status === 'correct' ? CheckmarkCircle02Icon : HelpCircleIcon}
          strokeWidth={2}
          className='size-5'
        />
        {tx(status === 'correct' ? UI.correct : UI.wrong, locale)}
      </p>
      {canRetry ? (
        <p className='mt-1 text-foreground/90'>
          <RichInline text={hint === '' ? tx(UI.lookAgain, locale) : hint} />
        </p>
      ) : (
        <>
          {status === 'wrong' && (
            <p className='mt-1'>
              <span className='text-muted-foreground'>
                {tx(UI.answerWas, locale)}{' '}
              </span>
              <strong>{feedback.answer}</strong>
            </p>
          )}
          <p className='mt-1 text-foreground/90'>
            <RichInline text={feedback.explanation} />
          </p>
        </>
      )}
    </motion.div>
  )
}
