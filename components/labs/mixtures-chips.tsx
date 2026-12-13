import type { MixturesChipsProps } from '@/lib/labs/mixtures/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A row of choices under a short label. */
export const MixturesChips = ({ label, chips }: MixturesChipsProps) => (
  <div className='flex flex-col gap-2'>
    <span className='text-sm text-muted-foreground'>{label}</span>
    <div className='flex flex-wrap gap-2'>
      {chips.map((chip) => (
        <button
          key={chip.id}
          type='button'
          disabled={chip.isDisabled}
          aria-pressed={chip.state !== 'idle'}
          onClick={chip.onPick}
          className={cn(
            'min-h-10 rounded-2xl px-3.5 text-sm font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-40',
            ITEM_STYLES[chip.state],
          )}
        >
          {chip.label}
        </button>
      ))}
    </div>
  </div>
)
