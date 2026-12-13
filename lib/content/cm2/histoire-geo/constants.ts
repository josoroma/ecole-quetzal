import { CM2_HISTOIRE_GEO_PARTIE_1 } from '@/lib/content/cm2/histoire-geo/partie-1/constants'
import { CM2_HISTOIRE_GEO_PARTIE_2 } from '@/lib/content/cm2/histoire-geo/partie-2/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO: SubjectCourse = {
  level: 'cm2',
  subject: 'histoire-geo',
  intro: {
    fr: 'La France de la République, de l’âge industriel et des deux guerres mondiales, puis l’Europe d’aujourd’hui. En géographie : se déplacer, communiquer, mieux habiter. Et la vie en République.',
    es: 'La Francia de la República, de la era industrial y de las dos guerras mundiales, y luego la Europa de hoy. En geografía: desplazarse, comunicarse, habitar mejor. Y la vida en la República.',
  },
  chapters: [...CM2_HISTOIRE_GEO_PARTIE_1, ...CM2_HISTOIRE_GEO_PARTIE_2],
}
