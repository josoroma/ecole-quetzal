import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildFranceMap, initialFranceMap } from '@/lib/labs/france-map/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The France map: read cities, rivers, reliefs and neighbours, or find them. */
export const useFranceMapLab = (spec: LabSpecOf<'france-map'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialFranceMap(spec))

  return buildFranceMap(spec, state, locale, setState)
}
