import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { ExperimentChecklistProps } from '@/lib/experiments/types'
import { cn } from '@/lib/utils'

/** Things to gather or steps to do, each ticked with a tap. */
export const ExperimentChecklist = ({
  title,
  items,
  counter,
}: ExperimentChecklistProps) => (
  <div>
    <div className='mb-2 flex items-baseline justify-between gap-3'>
      <h3 className='font-heading text-lg font-semibold'>{title}</h3>
      {counter && (
        <p className='font-mono text-xs text-muted-foreground tabular-nums'>
          {counter}
        </p>
      )}
    </div>
    <ul className='flex flex-col gap-2'>
      {items.map((item) => (
        <li key={item.key}>
          <button
            type='button'
            role='checkbox'
            aria-checked={item.isDone}
            onClick={item.onToggle}
            className={cn(
              'flex min-h-11 w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
              item.isDone
                ? 'bg-good/8 ring-good/25'
                : 'bg-background ring-foreground/10 hover:bg-muted/60',
            )}
          >
            <span
              className={cn(
                'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border font-mono text-xs tabular-nums',
                item.isDone
                  ? 'border-good bg-good text-white'
                  : 'border-foreground/25 text-muted-foreground',
              )}
            >
              {item.isDone ? (
                <HugeiconsIcon
                  icon={Tick02Icon}
                  strokeWidth={2.5}
                  className='size-4'
                />
              ) : (
                item.marker
              )}
            </span>
            <span className='min-w-0 flex-1 text-[1rem] leading-7'>
              {item.text}
              {item.detail && (
                <span className='block text-sm leading-6 text-muted-foreground'>
                  {item.detail}
                </span>
              )}
            </span>
          </button>
        </li>
      ))}
    </ul>
  </div>
)
