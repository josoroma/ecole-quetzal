import { useState } from 'react'

import { useBodyPulse } from '@/hooks/labs/use-body-pulse'
import { useLocale } from '@/hooks/use-locale'
import { buildBody, initialBody } from '@/lib/labs/body/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** The body: follow food, air or blood, name the organs, say what each one does. */
export const useBodyLab = (spec: LabSpecOf<'body'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialBody)

  useBodyPulse(state.pulse.phase === 'counting', setState)

  return buildBody(spec, state, locale, setState)
}
