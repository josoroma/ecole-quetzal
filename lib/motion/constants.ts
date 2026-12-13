export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** For shapes that follow a slider or a finger: quick, with no overshoot. */
export const SPRING = { type: 'spring', stiffness: 320, damping: 32 } as const

/** For rewards and things that land: a little bounce. */
export const SPRING_BOUNCY = {
  type: 'spring',
  stiffness: 420,
  damping: 18,
} as const

/** For pieces that drift into place (chips into a bin, cards on a line). */
export const SPRING_SOFT = {
  type: 'spring',
  stiffness: 180,
  damping: 24,
} as const

export const FADE_UP = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
} as const

export const POP_IN = {
  initial: { opacity: 0, scale: 0.85 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
} as const
