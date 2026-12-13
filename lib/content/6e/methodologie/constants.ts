import { SIXIEME_METHODOLOGIE_PARTIE_1 } from '@/lib/content/6e/methodologie/partie-1/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const SIXIEME_METHODOLOGIE: SubjectCourse = {
  level: '6e',
  subject: 'methodologie',
  intro: {
    fr: 'Ce qui change au collège et comment s’organiser seul : l’emploi du temps, l’agenda, les contrôles dans plusieurs matières.',
    es: 'Lo que cambia en el collège y cómo organizarse solo: el horario, la agenda, las pruebas en varias materias.',
  },
  chapters: [...SIXIEME_METHODOLOGIE_PARTIE_1],
}
