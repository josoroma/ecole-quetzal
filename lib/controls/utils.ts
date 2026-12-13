import type { SliderValue } from '@/lib/controls/types'

/** Base UI sliders report a number or a list; a single thumb needs the first. */
export const firstValue = (value: SliderValue) =>
  typeof value === 'number' ? value : value[0]

/** Base UI toggle groups report a list; a single choice keeps the last pressed, or the current one. */
export const pickedValue = <Value extends string>(
  next: string[],
  current: Value,
  allowed: readonly Value[],
) => allowed.find((value) => value === next[next.length - 1]) ?? current

/** For elements that act as buttons: runs the action on Enter or Space only. */
export const keyActivate =
  (action: (() => void) | undefined) =>
  (event: { key: string; preventDefault: () => void }) => {
    if (!action || (event.key !== 'Enter' && event.key !== ' ')) return
    event.preventDefault()
    action()
  }
