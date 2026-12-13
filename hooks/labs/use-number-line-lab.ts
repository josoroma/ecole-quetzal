import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildNumberLine,
  initialNumberLine,
} from '@/lib/labs/number-line/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The graduated line: place numbers, zoom between two graduations. */
export const useNumberLineLab = (spec: LabSpecOf<'number-line'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialNumberLine(spec))

  return buildNumberLine(spec, state, locale, setState)
}
