import type { PlanEmptyProps } from '@/lib/plan/types'

/** A level whose lessons are not online yet. */
export const PlanEmpty = ({ text }: PlanEmptyProps) => (
  <p className='mt-6 max-w-[62ch] rounded-3xl bg-card px-5 py-6 text-lg leading-8 text-muted-foreground ring-1 ring-foreground/5 dark:ring-foreground/10'>
    {text}
  </p>
)
