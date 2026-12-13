'use client'

import { cn } from '@/lib/utils'
import type { WritingMomentsProps } from '@/lib/writing/types'
import { MOMENT_STYLES } from '@/lib/writing/workshop/constants'

/** The four moments of the workshop as tabs. The pupil may go back to any. */
export const WritingMoments = ({
  label,
  moments,
  topRef,
}: WritingMomentsProps) => (
  <div ref={topRef} className='scroll-mt-20'>
    <nav aria-label={label}>
      <ol className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
        {moments.map((moment) => (
          <li key={moment.id}>
            <button
              type='button'
              onClick={moment.onPick}
              aria-current={moment.isCurrent ? 'step' : undefined}
              className={cn(
                'flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition',
                MOMENT_STYLES[moment.isCurrent ? 'current' : 'other'],
              )}
            >
              <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-francais/12 font-mono text-sm text-francais tabular-nums'>
                {moment.number}
              </span>
              <span className='min-w-0'>
                <span className='block leading-tight font-semibold'>
                  {moment.label}
                </span>
                <span className='block text-xs text-muted-foreground'>
                  {moment.hint}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  </div>
)
