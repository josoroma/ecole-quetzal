import type { Metadata } from 'next'

import { PlanPage } from '@/components/plan/plan-page'
import { allLessonRefs } from '@/lib/catalog/utils'
import { PLAN_TEXT } from '@/lib/plan/constants'

export const metadata: Metadata = {
  title: PLAN_TEXT.eyebrow.fr,
  description: PLAN_TEXT.summary.fr,
}

const PlanRoutePage = () => <PlanPage lessons={allLessonRefs()} locale='fr' />

export default PlanRoutePage
