import type { Metadata } from 'next'

import { DashboardView } from '@/components/dashboard/dashboard-view'
import { allLessonRefs } from '@/lib/catalog/utils'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'

export const metadata: Metadata = {
  title: DASHBOARD_TEXT.eyebrow.es,
  description: DASHBOARD_TEXT.summary.es,
}

const ProgressPage = () => (
  <DashboardView lessons={allLessonRefs()} locale='es' />
)

export default ProgressPage
