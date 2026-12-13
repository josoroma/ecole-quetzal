import { SIXIEME_MATHEMATIQUES_PARTIE_1 } from '@/lib/content/6e/mathematiques/partie-1/constants'
import { SIXIEME_MATHEMATIQUES_PARTIE_2 } from '@/lib/content/6e/mathematiques/partie-2/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const SIXIEME_MATHEMATIQUES: SubjectCourse = {
  level: '6e',
  subject: 'mathematiques',
  intro: {
    fr: 'La suite du CM2 : les fractions comme quotients, les opérations sur les décimaux, la proportionnalité et les pourcentages, les angles, les aires, les volumes et les données.',
    es: 'La continuación de CM2: las fracciones como cocientes, las operaciones con decimales, la proporcionalidad y los porcentajes, los ángulos, las áreas, los volúmenes y los datos.',
  },
  chapters: [
    ...SIXIEME_MATHEMATIQUES_PARTIE_1,
    ...SIXIEME_MATHEMATIQUES_PARTIE_2,
  ],
}
