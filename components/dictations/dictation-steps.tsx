import type { DictationStepsProps } from '@/lib/dictations/types'

/** The five stages of a dictation, with the current one marked. */
export const DictationSteps = ({ steps }: DictationStepsProps) => (
  <ol className='flex flex-wrap gap-2 font-mono text-xs tracking-wide'>
    {steps.map((step, index) => (
      <li
        key={step.id}
        aria-current={step.isCurrent ? 'step' : undefined}
        className={
          step.isCurrent
            ? 'rounded-full bg-francais px-3 py-1.5 text-white'
            : step.isDone
              ? 'rounded-full bg-francais/15 px-3 py-1.5 text-francais'
              : 'rounded-full bg-muted px-3 py-1.5 text-muted-foreground'
        }
      >
        {index + 1}. {step.label}
      </li>
    ))}
  </ol>
)
