'use client'

import { motion } from 'motion/react'

import { Stars } from '@/components/lesson/stars'
import { Mascot } from '@/components/mascot/mascot'
import { Button } from '@/components/ui/button'
import { useProfile } from '@/hooks/use-profile'
import { useLocale } from '@/hooks/use-locale'
import type { RunSummaryProps } from '@/lib/exercises/types'
import {
  gradeOutOf20,
  moodForShare,
  runMessage,
  starsForShare,
} from '@/lib/exercises/utils'
import { formatGrade } from '@/lib/format/utils'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'
import { POP_IN, SPRING_BOUNCY } from '@/lib/motion/constants'

/** The end of a series: the mark, the stars and what to do next. */
export const RunSummary = ({
  mode,
  correct,
  total,
  onRestart,
}: RunSummaryProps) => {
  const locale = useLocale()
  const { profile } = useProfile()

  return (
    <motion.div
      {...POP_IN}
      transition={SPRING_BOUNCY}
      className='flex flex-col items-center gap-3 py-4 text-center'
    >
      <Mascot
        mood={moodForShare(correct / total)}
        tone={profile.avatar}
        className='w-20'
      />
      {mode === 'quiz' ? (
        <p className='font-heading text-5xl font-semibold tracking-tight tabular-nums'>
          {formatGrade(gradeOutOf20(correct, total), locale)}
          <span className='text-2xl text-muted-foreground'> / 20</span>
        </p>
      ) : (
        <p className='font-heading text-4xl font-semibold tracking-tight tabular-nums'>
          {correct}
          <span className='text-2xl text-muted-foreground'> / {total}</span>
        </p>
      )}
      <Stars
        count={starsForShare(correct / total)}
        label={`${starsForShare(correct / total)} ${tx(UI.stars, locale)}`}
        className='[&_svg]:size-6'
      />
      <p className='max-w-[48ch] text-[1.02rem] leading-7 text-pretty text-foreground/90'>
        {runMessage(correct / total, locale)}
      </p>
      <Button variant='outline' size='lg' onClick={onRestart}>
        {tx(UI.retry, locale)}
      </Button>
    </motion.div>
  )
}
