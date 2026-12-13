import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildStatesOfMatter,
  initialStatesOfMatter,
} from '@/lib/labs/states-of-matter/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** Water particles in a closed jar, from ice to vapour. */
export const useStatesOfMatterLab = (spec: LabSpecOf<'states-of-matter'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialStatesOfMatter)

  return buildStatesOfMatter(spec, state, locale, setState)
}
