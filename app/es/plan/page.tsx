import type { Metadata } from 'next'

import { PlanPage } from '@/components/plan/plan-page'
import { allLessonRefs } from '@/lib/catalog/utils'
import { PLAN_TEXT } from '@/lib/plan/constants'

export const metadata: Metadata = {
  title: PLAN_TEXT.eyebrow.es,
  description: PLAN_TEXT.summary.es,
}

const PlanRoutePage = () => <PlanPage lessons={allLessonRefs()} locale='es' />

export default PlanRoutePage
