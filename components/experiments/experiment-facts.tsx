import type { ExperimentFactsProps } from '@/lib/experiments/types'
import { experimentFacts } from '@/lib/experiments/utils'
import { cn } from '@/lib/utils'

/** Level, time, and whether an adult must stay: the facts read before starting. */
export const ExperimentFacts = ({
  experiment,
  locale,
}: ExperimentFactsProps) => {
  const facts = experimentFacts(experiment, locale)

  return (
    <ul className='flex flex-wrap gap-1.5'>
      {facts.map((fact) => (
        <li
          key={fact.key}
          className={cn(
            'rounded-full px-2.5 py-1 text-xs leading-4 ring-1',
            fact.isStrong
              ? 'bg-sciences/10 font-semibold text-sciences ring-sciences/25'
              : 'bg-muted/60 text-muted-foreground ring-foreground/10',
          )}
        >
          {fact.text}
        </li>
      ))}
    </ul>
  )
}
