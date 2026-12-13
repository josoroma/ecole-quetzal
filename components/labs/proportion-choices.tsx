'use client'

import type { ProportionChoicesProps } from '@/lib/labs/proportion/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The answers to pick from when a challenge asks for a missing value. */
export const ProportionChoices = ({
  label,
  choices,
}: ProportionChoicesProps) => (
  <div
    role='group'
    aria-label={label}
    className='mx-auto grid w-full max-w-md grid-cols-2 gap-2 px-5 pt-3 pb-1'
  >
    {choices.map((choice) => (
      <button
        key={choice.value}
        type='button'
        onClick={choice.onPick}
        className={cn(
          'flex min-h-12 items-center justify-center rounded-2xl px-3 py-2 font-mono text-base font-semibold ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
          ITEM_STYLES[choice.state],
        )}
      >
        {choice.label}
      </button>
    ))}
  </div>
)
