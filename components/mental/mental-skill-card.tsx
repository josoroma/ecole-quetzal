'use client'

import type { MentalSkillCardProps } from '@/lib/mental/types'
import { cn } from '@/lib/utils'

/** One family of calculations to choose, with the pupil's record on it. */
export const MentalSkillCard = ({ card }: MentalSkillCardProps) => (
  <button
    type='button'
    onClick={card.onPick}
    className='flex h-full w-full gap-4 rounded-3xl bg-card px-5 py-4 text-left ring-1 ring-foreground/5 transition-shadow outline-none hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring dark:ring-foreground/10'
  >
    <span className='flex size-11 shrink-0 items-center justify-center rounded-2xl bg-maths/12 font-mono text-sm font-semibold whitespace-nowrap text-maths'>
      {card.symbol}
    </span>
    <span className='min-w-0 flex-1'>
      <span className='block font-heading text-lg font-semibold text-balance'>
        {card.title}
      </span>
      <span className='mt-0.5 block text-[0.95rem] leading-6 text-muted-foreground'>
        {card.summary}
      </span>
      <span className='mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs'>
        <span
          className={cn(card.hasRecord ? 'text-good' : 'text-muted-foreground')}
        >
          {card.recordText}
        </span>
        {card.roundsText && (
          <span className='text-muted-foreground'>{card.roundsText}</span>
        )}
      </span>
    </span>
  </button>
)
