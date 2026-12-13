import { SIXIEME_HISTOIRE_GEO_PARTIE_1 } from '@/lib/content/6e/histoire-geo/partie-1/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const SIXIEME_HISTOIRE_GEO: SubjectCourse = {
  level: '6e',
  subject: 'histoire-geo',
  intro: {
    fr: 'Les débuts de l’humanité, les premiers États et les premières écritures, les mondes anciens, et la façon dont les humains habitent la Terre aujourd’hui.',
    es: 'Los comienzos de la humanidad, los primeros Estados y las primeras escrituras, los mundos antiguos y la manera en que los seres humanos habitan la Tierra hoy.',
  },
  chapters: [...SIXIEME_HISTOIRE_GEO_PARTIE_1],
}
