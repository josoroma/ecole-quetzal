import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildAreaGrid, initialAreaGrid } from '@/lib/labs/area-grid/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The square grid: stretch a rectangle, halve it into a triangle, cut an L-shape. */
export const useAreaGridLab = (spec: LabSpecOf<'area-grid'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialAreaGrid(spec.mode))

  return buildAreaGrid(spec, state, locale, setState)
}
