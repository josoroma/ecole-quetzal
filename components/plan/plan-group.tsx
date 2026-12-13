import { PlanTaskRow } from '@/components/plan/plan-task-row'
import type { PlanGroupProps } from '@/lib/plan/types'
import { cn } from '@/lib/utils'

/** A day or a subject, with its tasks. */
export const PlanGroup = ({ group }: PlanGroupProps) => (
  <section className='overflow-hidden rounded-3xl bg-card ring-1 ring-foreground/5 dark:ring-foreground/10'>
    <h3 className='flex items-center gap-3 px-5 pt-4 pb-1 font-heading text-lg font-semibold'>
      <span
        aria-hidden
        className={cn('h-5 w-1.5 rounded-full', group.accent)}
      />
      <span className='flex-1'>{group.title}</span>
      <span className='font-mono text-xs font-normal text-muted-foreground'>
        {group.meta}
      </span>
    </h3>
    <ul className='divide-y divide-foreground/5 px-2 pb-2'>
      {group.tasks.map((task) => (
        <PlanTaskRow key={task.id} task={task} />
      ))}
    </ul>
  </section>
)
