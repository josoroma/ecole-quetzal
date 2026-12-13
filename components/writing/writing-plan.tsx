import { tx } from '@/lib/i18n/utils'
import type { WritingPlanProps } from '@/lib/writing/types'

/** The steps of the plan, each with its hint. */
export const WritingPlan = ({ plan, locale }: WritingPlanProps) => (
  <ol className='flex flex-col gap-3'>
    {plan.map((step, index) => (
      <li key={tx(step.title, 'fr')} className='flex gap-3'>
        <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-francais/12 font-mono text-sm text-francais tabular-nums'>
          {index + 1}
        </span>
        <span className='min-w-0 pt-0.5'>
          <span className='block font-semibold'>{tx(step.title, locale)}</span>
          <span className='block text-[0.95rem] leading-6 text-muted-foreground'>
            {tx(step.hint, locale)}
          </span>
        </span>
      </li>
    ))}
  </ol>
)
