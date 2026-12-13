import type { PlanSwitchProps } from '@/lib/plan/types'
import { cn } from '@/lib/utils'

/** A small row of exclusive choices: the level, or how tasks are grouped. */
export const PlanSwitch = ({ label, options }: PlanSwitchProps) => (
  <div
    role='group'
    aria-label={label}
    className='inline-flex rounded-full bg-muted p-1'
  >
    {options.map((option) => (
      <button
        key={option.value}
        type='button'
        aria-pressed={option.isActive}
        onClick={option.onPick}
        className={cn(
          'min-h-11 rounded-full px-5 text-sm font-medium transition-colors',
          option.isActive
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        {option.label}
      </button>
    ))}
  </div>
)
