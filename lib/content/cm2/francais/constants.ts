import { CM2_FRANCAIS_PARTIE_1 } from '@/lib/content/cm2/francais/partie-1/constants'
import { CM2_FRANCAIS_PARTIE_2 } from '@/lib/content/cm2/francais/partie-2/constants'
import { CM2_FRANCAIS_PARTIE_3 } from '@/lib/content/cm2/francais/partie-3/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const CM2_FRANCAIS: SubjectCourse = {
  level: 'cm2',
  subject: 'francais',
  intro: {
    fr: 'La grammaire, la conjugaison, l’orthographe, le vocabulaire, la lecture et l’écriture. Tu observes des phrases, tu manipules les mots, puis tu lis et tu écris des textes entiers.',
    es: 'La gramática, la conjugación, la ortografía, el vocabulario, la lectura y la escritura del francés. Observas frases, manipulas las palabras y luego lees y escribes textos completos.',
  },
  chapters: [
    ...CM2_FRANCAIS_PARTIE_1,
    ...CM2_FRANCAIS_PARTIE_2,
    ...CM2_FRANCAIS_PARTIE_3,
  ],
}
