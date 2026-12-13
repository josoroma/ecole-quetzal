import { SIXIEME_SCIENCES_PARTIE_1 } from '@/lib/content/6e/sciences/partie-1/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const SIXIEME_SCIENCES: SubjectCourse = {
  level: '6e',
  subject: 'sciences',
  intro: {
    fr: 'On reprend les thèmes du CM2 et on va un pas plus loin : on mesure, on trace un graphique, on ne change qu’une chose à la fois, et on discute les limites d’un modèle.',
    es: 'Retomamos los temas de CM2 y damos un paso más: medimos, trazamos un gráfico, cambiamos una sola cosa a la vez y discutimos los límites de un modelo.',
  },
  chapters: [...SIXIEME_SCIENCES_PARTIE_1],
}
