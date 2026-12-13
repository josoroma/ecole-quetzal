import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildTimeline, initialTimeline } from '@/lib/labs/timeline/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The time line: read events and periods, or put them back at their date. */
export const useTimelineLab = (spec: LabSpecOf<'timeline'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialTimeline)

  return buildTimeline(spec, state, locale, setState)
}
