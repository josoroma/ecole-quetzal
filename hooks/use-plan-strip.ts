import { useEffect, useRef } from 'react'

/** The box of the strip, scrolled so the week on screen stays in view. */
export const usePlanStrip = (week: number) => {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    box.current
      ?.querySelector('[aria-current="step"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [week])

  return box
}
