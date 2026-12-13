'use client'

import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'
import Link from 'next/link'

import { EvaluationHistory } from '@/components/evaluations/evaluation-history'
import { Mascot } from '@/components/mascot/mascot'
import { Button, buttonVariants } from '@/components/ui/button'
import type { EvaluationResultProps } from '@/lib/evaluations/types'
import { FADE_UP, SPRING_SOFT } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The end of a paper: the mark, the lessons to study again, the earlier marks. */
export const EvaluationResult = ({
  result,
  onRestart,
}: EvaluationResultProps) => (
  <motion.div
    {...FADE_UP}
    transition={SPRING_SOFT}
    className='flex flex-col gap-6 py-2'
  >
    <div className='flex items-center gap-4'>
      <Mascot mood='content' tone={result.avatar} className='w-16 shrink-0' />
      <div>
        <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          {result.markLabel}
        </p>
        <p className='font-heading text-5xl font-semibold tracking-tight tabular-nums'>
          {result.mark}
          <span className='text-2xl text-muted-foreground'>/20</span>
        </p>
        <p className='mt-1 text-sm text-muted-foreground'>
          {result.rightAnswers}
        </p>
      </div>
    </div>
    {result.review.length > 0 ? (
      <section className='flex flex-col gap-3'>
        <h3 className='font-heading text-lg font-semibold tracking-tight'>
          {result.reviewTitle}
        </h3>
        <ul className='flex flex-col gap-2'>
          {result.review.map((lesson) => (
            <li key={lesson.key}>
              <Link
                href={lesson.href}
                className='group flex min-h-12 items-center gap-3 rounded-2xl bg-muted/60 px-4 py-2.5 transition-colors hover:bg-muted'
              >
                <span className='min-w-0 flex-1'>
                  <span className='block font-medium text-balance'>
                    {lesson.title}
                  </span>
                  <span className='block text-sm text-muted-foreground'>
                    {lesson.missed}
                  </span>
                </span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  strokeWidth={2}
                  className='size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5'
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className='max-w-[58ch] text-[0.98rem] leading-7 text-foreground/90'>
          {result.reviewAdvice}
        </p>
      </section>
    ) : (
      <p className='max-w-[58ch] text-[1.02rem] leading-7 text-foreground/90'>
        {result.noMiss}
      </p>
    )}
    {result.history.length > 0 && (
      <EvaluationHistory
        title={result.historyTitle}
        attempts={result.history}
      />
    )}
    <div className='flex flex-wrap gap-2'>
      <Button size='lg' className='h-12 px-5 text-base' onClick={onRestart}>
        {result.againLabel}
      </Button>
      <Link
        href={result.backHref}
        className={cn(
          buttonVariants({ variant: 'outline', size: 'lg' }),
          'h-12 px-5 text-base',
        )}
      >
        {result.backLabel}
      </Link>
    </div>
  </motion.div>
)
