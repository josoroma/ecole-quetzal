import { SquareLock02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { ExperimentStageProps } from '@/lib/experiments/types'
import { cn } from '@/lib/utils'

/** One step of the scientific approach; closed until the step before is done. */
export const ExperimentStage = ({ stage, children }: ExperimentStageProps) => (
  <section
    aria-labelledby={stage.id}
    className={cn(
      'rounded-4xl bg-card px-5 py-5 ring-1 ring-foreground/5 sm:px-7 dark:ring-foreground/10',
      stage.isOpen ? 'shadow-md' : 'opacity-80',
    )}
  >
    <h2
      id={stage.id}
      className='flex items-center gap-3 font-heading text-xl font-semibold tracking-tight'
    >
      <span
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-sm tabular-nums',
          stage.isOpen
            ? 'bg-sciences text-white'
            : 'bg-muted text-muted-foreground',
        )}
      >
        {stage.number}
      </span>
      {stage.title}
    </h2>
    {stage.isOpen ? (
      <div className='mt-4 flex flex-col gap-4'>{children}</div>
    ) : (
      <p className='mt-3 flex items-center gap-2 text-sm text-muted-foreground'>
        <HugeiconsIcon
          icon={SquareLock02Icon}
          strokeWidth={2}
          className='size-4 shrink-0'
        />
        {stage.lockedText}
      </p>
    )}
  </section>
)
