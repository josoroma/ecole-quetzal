import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { ChoiceBodyProps } from '@/lib/exercises/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** One button per option; several can be ticked when the question says so. */
export const ChoiceBody = ({ view }: ChoiceBodyProps) => (
  <div
    role={view.isMulti ? 'group' : 'radiogroup'}
    className='grid gap-2.5 sm:grid-cols-2'
  >
    {view.options.map((option) => (
      <button
        key={option.id}
        type='button'
        role={view.isMulti ? 'checkbox' : 'radio'}
        aria-checked={option.isChecked}
        disabled={option.isDisabled}
        onClick={option.onSelect}
        className={cn(
          'flex min-h-12 items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-[1.02rem] leading-6 ring-1 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:cursor-default',
          ITEM_STYLES[option.state],
        )}
      >
        <span
          className={cn(
            'flex size-5 shrink-0 items-center justify-center ring-1 ring-foreground/30',
            view.isMulti ? 'rounded-md' : 'rounded-full',
            option.isChecked && 'bg-foreground text-background ring-foreground',
          )}
        >
          {option.isChecked && (
            <HugeiconsIcon
              icon={CheckmarkCircle02Icon}
              strokeWidth={2.5}
              className='size-4'
            />
          )}
        </span>
        <span className='min-w-0 flex-1'>{option.text}</span>
      </button>
    ))}
  </div>
)
