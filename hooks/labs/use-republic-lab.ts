import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildRepublic, initialRepublic } from '@/lib/labs/republic/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The Republic: its symbols, and who elects whom. */
export const useRepublicLab = (spec: LabSpecOf<'republic'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialRepublic)

  return buildRepublic(spec, state, locale, setState)
}
