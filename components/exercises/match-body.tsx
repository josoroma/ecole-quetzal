import type { MatchBodyProps } from '@/lib/exercises/types'
import { ITEM_STYLES, PAIR_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** Two columns: tap an item on the left, then its partner on the right. */
export const MatchBody = ({ view, help }: MatchBodyProps) => (
  <div className='flex flex-col gap-3'>
    <p className='text-sm text-muted-foreground'>{help}</p>
    <div className='grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-6'>
      <div className='flex flex-col gap-2'>
        {view.left.map((item) => (
          <button
            key={item.id}
            type='button'
            aria-pressed={item.isActive}
            disabled={item.isDisabled}
            onClick={item.onPick}
            className={cn(
              'flex min-h-12 items-center gap-2 rounded-2xl px-3 py-2 text-left leading-5 ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring',
              ITEM_STYLES[item.state],
              item.isActive && 'bg-signal/15 ring-2 ring-signal',
            )}
          >
            <span
              className={cn(
                'flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs',
                PAIR_STYLES[item.pair] ?? PAIR_STYLES[0],
              )}
            >
              {item.pair === 0 ? '·' : item.pair}
            </span>
            <span className='min-w-0 flex-1'>{item.text}</span>
          </button>
        ))}
      </div>
      <div className='flex flex-col gap-2'>
        {view.right.map((item) => (
          <button
            key={item.id}
            type='button'
            disabled={item.isDisabled}
            onClick={item.onPick}
            className={cn(
              'flex min-h-12 items-center gap-2 rounded-2xl px-3 py-2 text-left leading-5 ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default',
              ITEM_STYLES[item.state],
            )}
          >
            <span
              className={cn(
                'flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs',
                PAIR_STYLES[item.pair] ?? PAIR_STYLES[0],
              )}
            >
              {item.pair === 0 ? '·' : item.pair}
            </span>
            <span className='min-w-0 flex-1'>{item.text}</span>
          </button>
        ))}
      </div>
    </div>
  </div>
)
