'use client'

import { motion } from 'motion/react'

import { RichInline } from '@/components/lesson/rich-inline'
import { Button } from '@/components/ui/button'
import { VisualView } from '@/components/visuals/visual-view'
import { useSteps } from '@/hooks/use-steps'
import type { StepsBlockProps } from '@/lib/content/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'
import { FADE_UP, SPRING } from '@/lib/motion/constants'

/** A worked example the pupil uncovers one step at a time. */
export const StepsBlock = ({ block, locale }: StepsBlockProps) => {
  const steps = useSteps(block.steps.length)

  return (
    <div className='flex flex-col gap-4 px-5 pb-5'>
      <ol className='flex flex-col gap-3'>
        {block.steps.slice(0, steps.shown).map((step, index) => (
          <motion.li
            key={`s${index}`}
            {...FADE_UP}
            transition={SPRING}
            className='flex gap-3'
          >
            <span className='mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-signal/12 font-mono text-sm text-signal'>
              {index + 1}
            </span>
            <div className='flex min-w-0 flex-1 flex-col gap-3'>
              <p className='max-w-[62ch] text-[1.02rem] leading-7'>
                <RichInline text={tx(step.text, locale)} />
              </p>
              {step.visual && (
                <VisualView
                  visual={step.visual}
                  locale={locale}
                  className='justify-start'
                />
              )}
            </div>
          </motion.li>
        ))}
      </ol>
      <div className='flex gap-2'>
        {steps.isDone ? (
          <Button variant='ghost' onClick={steps.onRestart}>
            {tx(UI.restart, locale)}
          </Button>
        ) : (
          <Button onClick={steps.onNext}>{tx(UI.nextStep, locale)}</Button>
        )}
      </div>
    </div>
  )
}
