import { PageHero } from '@/components/lesson/page-hero'
import { PlanBoard } from '@/components/plan/plan-board'
import { tx } from '@/lib/i18n/utils'
import { PLAN_TEXT } from '@/lib/plan/constants'
import type { PlanViewProps } from '@/lib/plan/types'
import { toPlanLessons } from '@/lib/plan/utils'

/** The work plan page of both editions. */
export const PlanPage = ({ lessons, locale }: PlanViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <div className='print:hidden'>
      <PageHero
        eyebrow={tx(PLAN_TEXT.eyebrow, locale)}
        title={tx(PLAN_TEXT.title, locale)}
        summary={tx(PLAN_TEXT.summary, locale)}
      />
    </div>
    <PlanBoard lessons={toPlanLessons(lessons)} />
  </div>
)
