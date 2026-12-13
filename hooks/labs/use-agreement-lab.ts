import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { buildAgreement, initialAgreement } from '@/lib/labs/agreement/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The noun group: switch its gender and number, then build a form yourself. */
export const useAgreementLab = (spec: LabSpecOf<'agreement'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialAgreement)

  return buildAgreement(spec, state, locale, setState)
}
