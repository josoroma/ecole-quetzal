'use client'

import type { BodyChipsProps } from '@/lib/labs/body/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The names to choose from when the pupil has to name the marked part. */
export const BodyChips = ({ chips }: BodyChipsProps) => (
  <div className='flex flex-wrap justify-center gap-2 px-5 pt-4'>
    {chips.map((chip) => (
      <button
        key={chip.key}
        type='button'
        onClick={chip.onPick}
        className={cn(
          'min-h-11 rounded-2xl px-4 text-[0.95rem] font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
          ITEM_STYLES[chip.state],
        )}
      >
        {chip.label}
      </button>
    ))}
  </div>
)
