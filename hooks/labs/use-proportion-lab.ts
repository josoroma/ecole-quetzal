import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildProportion, initialProportion } from '@/lib/labs/proportion/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A table of proportionality and a double number line that move together. */
export const useProportionLab = (spec: LabSpecOf<'proportion'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialProportion(spec))

  return buildProportion(spec, state, locale, setState)
}
