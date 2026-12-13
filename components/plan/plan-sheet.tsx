import type { PlanSheetProps } from '@/lib/plan/types'

/** The week on paper: shown only when printing, with empty boxes to tick. */
export const PlanSheet = ({ sheet }: PlanSheetProps) => (
  <section className='hidden print:block'>
    <h1 className='font-heading text-2xl font-semibold'>{sheet.title}</h1>
    <p className='text-sm'>{sheet.subtitle}</p>
    <p className='mb-4 text-sm'>{sheet.hint}</p>
    {sheet.days.map((day) => (
      <div key={day.id} className='mb-3 break-inside-avoid'>
        <h2 className='border-b border-black font-semibold'>
          {day.title} <span className='font-normal'>({day.meta})</span>
        </h2>
        <ul>
          {day.tasks.map((task) => (
            <li key={task.id} className='flex items-center gap-3 py-1'>
              <span
                aria-hidden
                className='size-4 shrink-0 border border-black'
              />
              <span className='flex-1'>
                {task.title} {task.counter}
              </span>
              <span className='text-sm'>{task.minutes}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
)
