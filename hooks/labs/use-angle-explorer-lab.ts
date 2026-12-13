import { useState } from 'react'

import { useAngleExplorerDrag } from '@/hooks/labs/use-angle-explorer-drag'
import { useAngleExplorerMotion } from '@/hooks/labs/use-angle-explorer-motion'
import { useLocale } from '@/hooks/use-locale'
import {
  buildAngleExplorer,
  initialAngleExplorer,
} from '@/lib/labs/angle-explorer/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** Two arms and the angle between them: explore the names, or estimate a measure. */
export const useAngleExplorerLab = (spec: LabSpecOf<'angle-explorer'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialAngleExplorer(spec))
  const view = buildAngleExplorer(spec, state, locale, setState)
  const pointer = useAngleExplorerDrag(view.size, view.drag)
  const arm = useAngleExplorerMotion(view.degrees, view.isGrabbed)

  return { ...view, pointer, arm }
}
