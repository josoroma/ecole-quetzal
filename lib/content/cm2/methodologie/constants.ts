import { CM2_METHODOLOGIE_PARTIE_1 } from '@/lib/content/cm2/methodologie/partie-1/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const CM2_METHODOLOGIE: SubjectCourse = {
  level: 'cm2',
  subject: 'methodologie',
  intro: {
    fr: 'Organiser sa semaine, retenir longtemps, apprendre une leçon et préparer une évaluation. Des méthodes simples à essayer dès aujourd’hui.',
    es: 'Organizar la semana, recordar por mucho tiempo, aprender una lección y preparar una evaluación. Métodos sencillos para probar desde hoy.',
  },
  chapters: [...CM2_METHODOLOGIE_PARTIE_1],
}
