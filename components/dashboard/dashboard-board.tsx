'use client'

import { ActivityGrid } from '@/components/dashboard/activity-grid'
import { AdultReport } from '@/components/dashboard/adult-report'
import { MarksChart } from '@/components/dashboard/marks-chart'
import { PupilSummary } from '@/components/dashboard/pupil-summary'
import { SectionTitle } from '@/components/dashboard/section-title'
import { SubjectBars } from '@/components/dashboard/subject-bars'
import { ToolCards } from '@/components/dashboard/tool-cards'
import { useDashboard } from '@/hooks/use-dashboard'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { DashboardBoardProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'

/** The pupil's progress and the adult's report, once the date is known. */
export const DashboardBoard = ({ lessons }: DashboardBoardProps) => {
  const { locale, board, onPrint } = useDashboard(lessons)

  return board === null ? (
    <p className='py-10 text-muted-foreground'>
      {tx(DASHBOARD_TEXT.loading, locale)}
    </p>
  ) : (
    <>
      <section aria-labelledby='eleve' className='space-y-6 print:hidden'>
        <SectionTitle id='eleve' title={tx(DASHBOARD_TEXT.eyebrow, locale)} />
        <PupilSummary summary={board.summary} />
        <ActivityGrid grid={board.grid} locale={locale} />
        <SubjectBars
          title={board.subjectsTitle}
          bars={board.subjects}
          locale={locale}
        />
        <MarksChart chart={board.marks} locale={locale} />
        <ToolCards cards={board.tools} locale={locale} />
      </section>
      <section className='mt-14'>
        <AdultReport report={board.report} locale={locale} onPrint={onPrint} />
      </section>
    </>
  )
}
