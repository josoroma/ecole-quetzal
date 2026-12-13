import { useEffect, useRef } from 'react'

/**
 * Brings an element back in sight when something starts: the game when a
 * skill is chosen, the question and the pad when the clock starts. Returns the
 * ref to put on that element.
 */
export const useMentalScroll = (
  isActive: boolean,
  block: ScrollLogicalPosition,
) => {
  const targetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isActive) targetRef.current?.scrollIntoView({ block })
  }, [isActive, block])

  return targetRef
}
