import { PlanGroup } from '@/components/plan/plan-group'
import { PlanRing } from '@/components/plan/plan-ring'
import { PlanSwitch } from '@/components/plan/plan-switch'
import { Button } from '@/components/ui/button'
import { tx } from '@/lib/i18n/utils'
import { PLAN_STATUS_STYLES, PLAN_TEXT } from '@/lib/plan/constants'
import type { PlanWeekCardProps } from '@/lib/plan/types'
import { cn } from '@/lib/utils'

/** One week: ring, status, the way to group, the tasks, and the arrows. */
export const PlanWeekCard = ({ week, locale }: PlanWeekCardProps) => (
  <section className='flex flex-col gap-5'>
    <div className='flex items-center gap-4'>
      <PlanRing ring={week.ring} />
      <div className='min-w-0 flex-1'>
        <p className='font-mono text-xs tracking-widest text-muted-foreground uppercase'>
          {week.eyebrow}
        </p>
        <h2 className='font-heading text-3xl font-semibold tracking-tight'>
          {week.title}
        </h2>
        <p className='mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground'>
          <span
            className={cn(
              'rounded-full px-2.5 py-0.5 text-xs font-medium',
              PLAN_STATUS_STYLES[week.status],
            )}
          >
            {week.statusLabel}
          </span>
          {week.time}
        </p>
      </div>
    </div>
    <div className='flex flex-wrap items-center justify-between gap-3'>
      <PlanSwitch
        label={tx(PLAN_TEXT.grouping, locale)}
        options={week.groupings}
      />
      <div className='flex flex-wrap gap-2 print:hidden'>
        <Button
          variant='outline'
          size='lg'
          disabled={!week.onPrevious}
          onClick={week.onPrevious}
          aria-label={tx(PLAN_TEXT.previous, locale)}
        >
          ←
        </Button>
        {week.onMyWeek && (
          <Button variant='secondary' size='lg' onClick={week.onMyWeek}>
            {tx(PLAN_TEXT.myWeek, locale)}
          </Button>
        )}
        <Button
          variant='outline'
          size='lg'
          disabled={!week.onNext}
          onClick={week.onNext}
          aria-label={tx(PLAN_TEXT.next, locale)}
        >
          →
        </Button>
      </div>
    </div>
    {week.isDone && (
      <p className='rounded-2xl bg-good/12 px-4 py-3 text-good'>
        {tx(PLAN_TEXT.weekDone, locale)}
      </p>
    )}
    <div className='flex flex-col gap-4'>
      {week.groups.map((group) => (
        <PlanGroup key={group.id} group={group} />
      ))}
    </div>
  </section>
)
