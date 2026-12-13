'use client'

import { PlanEmpty } from '@/components/plan/plan-empty'
import { PlanSheet } from '@/components/plan/plan-sheet'
import { PlanStrip } from '@/components/plan/plan-strip'
import { PlanSwitch } from '@/components/plan/plan-switch'
import { PlanWeekCard } from '@/components/plan/plan-week-card'
import { Callout } from '@/components/lesson/callout'
import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/use-plan'
import { tx } from '@/lib/i18n/utils'
import { PLAN_ADULT_NOTE, PLAN_TEXT } from '@/lib/plan/constants'
import type { PlanBoardProps } from '@/lib/plan/types'

/** The whole plan screen: level, week, strip, and the note for the adult. */
export const PlanBoard = ({ lessons }: PlanBoardProps) => {
  const view = usePlan(lessons)

  return (
    <div>
      <div className='print:hidden'>
        <PlanSwitch
          label={tx(PLAN_TEXT.levelSwitch, view.locale)}
          options={view.levels}
        />
        {view.isEmpty ? (
          <PlanEmpty text={tx(PLAN_TEXT.empty, view.locale)} />
        ) : (
          <div className='mt-6 flex flex-col gap-6'>
            <PlanStrip strip={view.strip} />
            <PlanWeekCard week={view.week} locale={view.locale} />
            <div>
              <Button variant='outline' size='lg' onClick={view.onPrint}>
                {tx(PLAN_TEXT.print, view.locale)}
              </Button>
            </div>
            {view.overflowNote !== '' && (
              <p className='max-w-[66ch] text-sm leading-6 text-muted-foreground'>
                <div>
                  <Button variant='outline' size='lg' onClick={view.onPrint}>
                    {tx(PLAN_TEXT.print, view.locale)}
                  </Button>
                </div>
                {view.overflowNote}
              </p>
            )}
          </div>
        )}
        <div className='mt-10'>
          <Callout tone='idee' title={tx(PLAN_TEXT.adultTitle, view.locale)}>
            {PLAN_ADULT_NOTE.map((note) => (
              <p key={note.fr}>{tx(note, view.locale)}</p>
            ))}
          </Callout>
        </div>
      </div>
      {!view.isEmpty && <PlanSheet sheet={view.sheet} />}
    </div>
  )
}
