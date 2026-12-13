import { SIXIEME_FRANCAIS_PARTIE_1 } from '@/lib/content/6e/francais/partie-1/constants'
import { SIXIEME_FRANCAIS_PARTIE_2 } from '@/lib/content/6e/francais/partie-2/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS: SubjectCourse = {
  level: '6e',
  subject: 'francais',
  intro: {
    fr: 'Les fonctions dans la phrase, la phrase complexe, les temps du récit et les accords, puis les contes, les fables et les récits d’aventures à lire et à écrire.',
    es: 'Las funciones en la oración, la oración compleja, los tiempos del relato y las concordancias; después, cuentos, fábulas y relatos de aventuras para leer y escribir.',
  },
  chapters: [...SIXIEME_FRANCAIS_PARTIE_1, ...SIXIEME_FRANCAIS_PARTIE_2],
}
