import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import {
  buildColumnOperation,
  initialColumnOperation,
} from '@/lib/labs/column-operation/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** An operation set out in columns, filled digit by digit from the right. */
export const useColumnOperationLab = (spec: LabSpecOf<'column-operation'>) => {
  const locale = useLocale()
  const [state, setState] = useState(initialColumnOperation)

  return buildColumnOperation(spec, state, locale, setState)
}
