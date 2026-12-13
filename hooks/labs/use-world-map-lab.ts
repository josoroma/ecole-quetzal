import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
import { buildWorldMap, initialWorldMap } from '@/lib/labs/world-map/utils'

/** The world map: read the continents and oceans, or find them. */
export const useWorldMapLab = (spec: LabSpecOf<'world-map'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialWorldMap)

  return buildWorldMap(spec, state, locale, setState)
}
