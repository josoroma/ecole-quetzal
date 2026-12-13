import { CM2_MATHEMATIQUES_PARTIE_0 } from '@/lib/content/cm2/mathematiques/partie-0/constants'
import { CM2_MATHEMATIQUES_PARTIE_1 } from '@/lib/content/cm2/mathematiques/partie-1/constants'
import { CM2_MATHEMATIQUES_PARTIE_2 } from '@/lib/content/cm2/mathematiques/partie-2/constants'
import { CM2_MATHEMATIQUES_PARTIE_3 } from '@/lib/content/cm2/mathematiques/partie-3/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const CM2_MATHEMATIQUES: SubjectCourse = {
  level: 'cm2',
  subject: 'mathematiques',
  intro: {
    fr: 'Les grands nombres, les fractions et les décimaux, les quatre opérations, les mesures et la géométrie. Chaque leçon commence par une situation, continue avec un laboratoire et se termine par des exercices.',
    es: 'Los números grandes, las fracciones y los decimales, las cuatro operaciones, las medidas y la geometría. Cada lección empieza con una situación, sigue con un laboratorio y termina con ejercicios.',
  },
  chapters: [
    ...CM2_MATHEMATIQUES_PARTIE_1,
    ...CM2_MATHEMATIQUES_PARTIE_0,
    ...CM2_MATHEMATIQUES_PARTIE_2,
    ...CM2_MATHEMATIQUES_PARTIE_3,
  ],
}
