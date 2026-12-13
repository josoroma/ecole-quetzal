import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildMixtures, initialMixtures } from '@/lib/labs/mixtures/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The mixtures lab: mix two things, then try to separate them. */
export const useMixturesLab = (spec: LabSpecOf<'mixtures'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialMixtures)

  return buildMixtures(spec, state, locale, setState)
}
