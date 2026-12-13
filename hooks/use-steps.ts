import { useState } from 'react'

/** A worked example shown one step at a time. */
export const useSteps = (total: number) => {
  const [shown, setShown] = useState(1)

  return {
    shown,
    isDone: shown >= total,
    onNext: () => setShown((current) => Math.min(total, current + 1)),
    onRestart: () => setShown(1),
  }
}
