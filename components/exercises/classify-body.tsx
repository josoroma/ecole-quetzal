import { keyActivate } from '@/lib/controls/utils'
import type { ClassifyBodyProps } from '@/lib/exercises/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** Labels to sort: tap one, then tap the box it belongs to. */
export const ClassifyBody = ({ view, help }: ClassifyBodyProps) => (
  <div className='flex flex-col gap-3'>
    <p className='text-sm text-muted-foreground'>{help}</p>
    <div className='flex min-h-11 flex-wrap gap-2'>
      {view.pool.map((chip) => (
        <button
          key={chip.id}
          type='button'
          aria-pressed={chip.isActive}
          disabled={chip.isDisabled}
          onClick={chip.onPick}
          className={cn(
            'rounded-xl px-3 py-1.5 text-[1.02rem] ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring',
            ITEM_STYLES[chip.state],
            chip.isActive && 'bg-signal/15 ring-2 ring-signal',
          )}
        >
          {chip.text}
        </button>
      ))}
    </div>
    <div className='grid gap-3 sm:grid-cols-2'>
      {view.bins.map((bin) => (
        <div
          key={bin.id}
          role='button'
          tabIndex={bin.isTarget ? 0 : -1}
          onClick={bin.onDrop}
          onKeyDown={keyActivate(bin.onDrop)}
          className={cn(
            'flex min-h-28 flex-col gap-2 rounded-3xl border-2 border-dashed p-3 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
            bin.isTarget
              ? 'cursor-pointer border-signal/60 bg-signal/5'
              : 'border-foreground/15',
          )}
        >
          <p className='font-mono text-xs tracking-widest text-muted-foreground uppercase'>
            {bin.label}
          </p>
          <div className='flex flex-wrap gap-2'>
            {bin.chips.map((chip) => (
              <button
                key={chip.id}
                type='button'
                aria-pressed={chip.isActive}
                disabled={chip.isDisabled}
                onClick={chip.onPick}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-[1.02rem] ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  ITEM_STYLES[chip.state === 'idle' ? 'checked' : chip.state],
                  chip.isActive && 'bg-signal/15 ring-2 ring-signal',
                )}
              >
                {chip.text}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)
