import { Add01Icon, Remove01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { StepperFieldProps } from '@/lib/controls/types'

/** A small whole number changed with a minus and a plus button. */
export const StepperField = ({
  label,
  display,
  canDecrease,
  canIncrease,
  onDecrease,
  onIncrease,
}: StepperFieldProps) => (
  <div className='flex items-center justify-between gap-3'>
    <span className='text-sm text-muted-foreground'>{label}</span>
    <span className='flex items-center gap-2'>
      <button
        type='button'
        aria-label={`${label} −`}
        disabled={!canDecrease}
        onClick={onDecrease}
        className='flex size-10 items-center justify-center rounded-2xl bg-muted transition-colors outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-35'
      >
        <HugeiconsIcon
          icon={Remove01Icon}
          strokeWidth={2.5}
          className='size-4'
        />
      </button>
      <span
        aria-live='polite'
        className='min-w-10 text-center font-mono text-lg tabular-nums'
      >
        {display}
      </span>
      <button
        type='button'
        aria-label={`${label} +`}
        disabled={!canIncrease}
        onClick={onIncrease}
        className='flex size-10 items-center justify-center rounded-2xl bg-muted transition-colors outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-35'
      >
        <HugeiconsIcon icon={Add01Icon} strokeWidth={2.5} className='size-4' />
      </button>
    </span>
  </div>
)
