import { useAtomValue, useSetAtom } from 'jotai'
import { useMemo, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { PLAN_INITIAL_STATE } from '@/lib/plan/constants'
import type { PlanLesson, PlanState } from '@/lib/plan/types'
import { buildPlan, buildPlanView } from '@/lib/plan/utils'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'

/** The plan screen for the pupil's level, or the level they switched to. */
export const usePlan = (lessons: PlanLesson[]) => {
  const locale = useLocale()
  const profile = useAtomValue(profileAtom)
  const progress = useAtomValue(progressAtom)
  const setProgress = useSetAtom(progressAtom)
  const [state, setState] = useState<PlanState>(PLAN_INITIAL_STATE)
  const level = state.level ?? profile.level
  const plan = useMemo(() => buildPlan(lessons, level), [lessons, level])

  return buildPlanView(plan, progress, state, locale, {
    setState,
    setProgress,
    onPrint: () => window.print(),
  })
}
