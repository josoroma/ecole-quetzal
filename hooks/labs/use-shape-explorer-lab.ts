import { useState } from 'react'

import { useShapeExplorerDrag } from '@/hooks/labs/use-shape-explorer-drag'
import { useLocale } from '@/hooks/use-locale'
import {
  buildShapeExplorer,
  initialShapeExplorer,
} from '@/lib/labs/shape-explorer/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** Triangles, quadrilaterals and a circle on a grid: drag the points, read the name. */
export const useShapeExplorerLab = (spec: LabSpecOf<'shape-explorer'>) => {
  const locale = useLocale()
  const [state, setState] = useState(() => initialShapeExplorer(spec))
  const view = buildShapeExplorer(spec, state, locale, setState)
  const pointer = useShapeExplorerDrag(view.size, view.drag)

  return { ...view, pointer }
}
