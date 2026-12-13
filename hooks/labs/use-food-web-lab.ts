import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildFoodWeb, initialFoodWeb } from '@/lib/labs/food-web/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The food web: draw "is eaten by" arrows, name the roles, remove a species. */
export const useFoodWebLab = (spec: LabSpecOf<'food-web'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialFoodWeb())

  return buildFoodWeb(spec, state, locale, setState)
}
