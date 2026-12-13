'use client'

import { motion } from 'motion/react'

import { Mascot } from '@/components/mascot/mascot'
import { Button } from '@/components/ui/button'
import type { MentalResultProps } from '@/lib/mental/types'
import { POP_IN, SPRING_BOUNCY } from '@/lib/motion/constants'

/** The end of a round: the score, a word from the quetzal and the calculations to look at again. */
export const MentalResult = ({ result }: MentalResultProps) => (
  <motion.div
    initial={POP_IN.initial}
    animate={POP_IN.animate}
    transition={SPRING_BOUNCY}
    className='flex w-full max-w-md flex-col items-center gap-3 text-center'
  >
    <Mascot mood={result.mood} tone={result.tone} className='w-20' />
    <div aria-live='polite' className='flex flex-col items-center gap-1'>
      <p className='font-heading text-5xl font-semibold tracking-tight tabular-nums'>
        {result.score}
        {result.outOf && (
          <span className='text-2xl text-muted-foreground'>
            {' '}
            {result.outOf}
          </span>
        )}
      </p>
      <p className='text-sm text-muted-foreground'>{result.unit}</p>
      <p className='mt-2 max-w-[44ch] text-[1.02rem] leading-7 text-pretty text-foreground/90'>
        {result.message}
      </p>
    </div>
    <Button size='lg' onClick={result.onReplay} className='px-6'>
      {result.replayLabel}
    </Button>
    <div className='mt-2 w-full text-left'>
      <p className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
        {result.missedTitle}
      </p>
      {result.missed.length === 0 ? (
        <p className='mt-2 text-sm leading-6 text-muted-foreground'>
          {result.noMissed}
        </p>
      ) : (
        <ul className='mt-2 grid gap-2 sm:grid-cols-2'>
          {result.missed.map((item) => (
            <li
              key={item.id}
              className='rounded-2xl bg-bad/5 px-3.5 py-2 ring-1 ring-bad/20'
            >
              <span className='block font-medium tabular-nums'>
                {item.solved}
              </span>
              <span className='block text-xs text-muted-foreground'>
                {item.given}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  </motion.div>
)
