import type { Profile } from '@/lib/progress/schema'

/** How the quetzal feels: resting, pleased, celebrating, or sorry for a miss. */
export type MascotMood = 'calme' | 'content' | 'bravo' | 'oups'

export type MascotProps = {
  mood?: MascotMood
  tone?: Profile['avatar']
  /** Read by screen readers; leave empty when the bird is decoration. */
  label?: string
  className?: string
}
