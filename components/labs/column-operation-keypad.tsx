'use client'

import type { DigitKeypadProps } from '@/lib/labs/column-operation/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The ten digits as large keys: the pupil touches the one to write. */
export const ColumnOperationKeypad = ({ label, keys }: DigitKeypadProps) => (
  <div
    role='group'
    aria-label={label}
    className='mx-auto grid w-full max-w-sm grid-cols-5 gap-2 px-5 pt-3 pb-1'
  >
    {keys.map((key) => (
      <button
        key={key.digit}
        type='button'
        disabled={key.isDisabled}
        onClick={key.onPick}
        className={cn(
          'flex h-12 items-center justify-center rounded-2xl font-mono text-xl font-semibold ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-40',
          ITEM_STYLES[key.state],
        )}
      >
        {key.label}
      </button>
    ))}
  </div>
)
