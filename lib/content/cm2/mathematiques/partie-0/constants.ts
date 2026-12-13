import { CM2_MATHS_FRACTIONS } from '@/lib/content/cm2/mathematiques/fractions/constants'
import type { Chapter } from '@/lib/content/schema'

/** The reference lesson, kept in a part of its own so other parts can be written around it. */
export const CM2_MATHEMATIQUES_PARTIE_0: Chapter[] = [
  {
    id: 'fractions',
    title: { fr: 'Les fractions', es: 'Las fracciones' },
    lessons: [CM2_MATHS_FRACTIONS],
  },
]
