import type { RunStepsProps } from '@/lib/exercises/types'
import { RUN_STEP_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** One small bar per question: grey to do, blue now, green right, red missed. */
export const RunSteps = ({ steps }: RunStepsProps) => (
  <ol aria-hidden className='flex gap-1.5'>
    {steps.map((step) => (
      <li
        key={step.id}
        className={cn(
          'h-1.5 flex-1 rounded-full transition-colors duration-300',
          RUN_STEP_STYLES[step.state],
        )}
      />
    ))}
  </ol>
)
