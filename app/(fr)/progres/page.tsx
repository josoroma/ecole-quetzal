import type { Metadata } from 'next'

import { DashboardView } from '@/components/dashboard/dashboard-view'
import { allLessonRefs } from '@/lib/catalog/utils'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'

export const metadata: Metadata = {
  title: DASHBOARD_TEXT.eyebrow.fr,
  description: DASHBOARD_TEXT.summary.fr,
}

const ProgressPage = () => (
  <DashboardView lessons={allLessonRefs()} locale='fr' />
)

export default ProgressPage
