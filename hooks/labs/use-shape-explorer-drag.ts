import type { PointerEvent } from 'react'

import type { ShapeDrag, Size } from '@/lib/labs/shape-explorer/types'
import { toViewBoxPoint } from '@/lib/labs/shape-explorer/utils'

/**
 * Pointer handlers for the drawing: each event becomes a point of the viewBox.
 * The pointer is captured while a point is held, so the drag goes on when the
 * finger leaves the drawing.
 */
export const useShapeExplorerDrag = (size: Size, drag: ShapeDrag) => {
  const pointOf = (event: PointerEvent<SVGSVGElement>) =>
    toViewBoxPoint(
      { x: event.clientX, y: event.clientY },
      event.currentTarget.getBoundingClientRect(),
      size,
    )
  const onEnd = (event: PointerEvent<SVGSVGElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
    drag.onRelease()
  }

  return {
    onPointerDown: (event: PointerEvent<SVGSVGElement>) => {
      if (!drag.onGrab(pointOf(event))) return
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event: PointerEvent<SVGSVGElement>) => {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
      drag.onMove(pointOf(event))
    },
    onPointerUp: onEnd,
    onPointerCancel: onEnd,
  }
}
