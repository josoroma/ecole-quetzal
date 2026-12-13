'use client'

import { motion } from 'motion/react'

import { Button } from '@/components/ui/button'
import { BODY_DOT_STYLES } from '@/lib/labs/body/constants'
import type { BodyTourPanelProps } from '@/lib/labs/body/types'
import { FADE_UP } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The words of the tour: what this step shows, and the buttons to go back and on. */
export const BodyTourPanel = ({ tour }: BodyTourPanelProps) => (
  <div className='flex flex-col gap-3 px-5 pt-4 pb-2'>
    <div className='flex items-center justify-between gap-3'>
      <span className='flex items-center gap-1.5' aria-hidden>
        {tour.dots.map((dot) => (
          <span
            key={dot.key}
            className={cn(
              'size-2.5 rounded-full transition-colors',
              BODY_DOT_STYLES[dot.state],
            )}
          />
        ))}
      </span>
      <span className='text-sm text-muted-foreground'>{tour.count}</span>
    </div>
    <motion.div
      key={tour.title}
      initial={FADE_UP.initial}
      animate={FADE_UP.animate}
      aria-live='polite'
      className='flex flex-col gap-1.5'
    >
      <h3 className='text-lg font-semibold'>{tour.title}</h3>
      <p className='leading-7 text-pretty'>{tour.text}</p>
    </motion.div>
    {tour.breath && (
      <p className='rounded-2xl bg-sky/15 px-3 py-2 text-sm'>
        <span className='text-muted-foreground'>{tour.breath.label} : </span>
        <span className='font-semibold'>{tour.breath.value}</span>
        <span className='text-muted-foreground'> ({tour.breath.hint})</span>
      </p>
    )}
    <div className='flex gap-2'>
      <Button
        variant='outline'
        size='lg'
        disabled={!tour.canBack}
        onClick={tour.onBack}
      >
        {tour.backLabel}
      </Button>
      <Button size='lg' onClick={tour.onForward}>
        {tour.forwardLabel}
      </Button>
    </div>
  </div>
)
