import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildSymmetry, initialSymmetry } from '@/lib/labs/symmetry/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** A figure on one side of an axis: colour the mirror image on the other side. */
export const useSymmetryLab = (spec: LabSpecOf<'symmetry'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialSymmetry)

  return buildSymmetry(spec, state, locale, setState)
}
