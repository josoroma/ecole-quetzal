import { CM2_SCIENCES_PARTIE_1 } from '@/lib/content/cm2/sciences/partie-1/constants'
import { CM2_SCIENCES_PARTIE_2 } from '@/lib/content/cm2/sciences/partie-2/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const CM2_SCIENCES: SubjectCourse = {
  level: 'cm2',
  subject: 'sciences',
  intro: {
    fr: 'La matière, l’énergie, les objets techniques, le vivant et la Terre dans l’espace. Dans chaque leçon : une question, une idée à tester, une expérience à faire à la maison.',
    es: 'La materia, la energía, los objetos técnicos, los seres vivos y la Tierra en el espacio. En cada lección: una pregunta, una idea que poner a prueba y un experimento para hacer en casa.',
  },
  chapters: [...CM2_SCIENCES_PARTIE_1, ...CM2_SCIENCES_PARTIE_2],
}
