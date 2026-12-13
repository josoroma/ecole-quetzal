import { SIXIEME_ANGLAIS_PARTIE_1 } from '@/lib/content/6e/anglais/partie-1/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const SIXIEME_ANGLAIS: SubjectCourse = {
  level: '6e',
  subject: 'anglais',
  intro: {
    fr: 'Du niveau A1 vers la suite : parler de soi et des autres, du collège, de sa ville, de ce qu’on fait en ce moment et de ce qui s’est passé hier.',
    es: 'Del nivel A1 en adelante: hablar de uno mismo y de los demás, del colegio, de la ciudad, de lo que hacemos ahora y de lo que pasó ayer.',
  },
  chapters: [...SIXIEME_ANGLAIS_PARTIE_1],
}
