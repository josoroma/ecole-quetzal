import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildTimetable, initialTimetable } from '@/lib/labs/timetable/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A week of study at home: subject blocks placed slot by slot, and five challenges. */
export const useTimetableLab = (spec: LabSpecOf<'timetable'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialTimetable)

  return buildTimetable(spec, state, locale, setState)
}
