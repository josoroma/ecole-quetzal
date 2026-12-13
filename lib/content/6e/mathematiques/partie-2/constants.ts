import { SIXIEME_MATHS_AIRES_ET_VOLUMES } from '@/lib/content/6e/mathematiques/aires-et-volumes/constants'
import { SIXIEME_MATHS_ANGLES_ET_RAPPORTEUR } from '@/lib/content/6e/mathematiques/angles-et-rapporteur/constants'
import { SIXIEME_MATHS_DONNEES_ET_HASARD } from '@/lib/content/6e/mathematiques/donnees-et-hasard/constants'
import { SIXIEME_MATHS_DROITES_TRIANGLES_ET_CERCLES } from '@/lib/content/6e/mathematiques/droites-triangles-et-cercles/constants'
import type { Chapter } from '@/lib/content/schema'

export const SIXIEME_MATHEMATIQUES_PARTIE_2: Chapter[] = [
  {
    id: 'geometrie-angles-figures-et-mesures',
    title: {
      fr: 'Angles, figures et mesures',
      es: 'Ángulos, figuras y medidas',
    },
    lessons: [
      SIXIEME_MATHS_ANGLES_ET_RAPPORTEUR,
      SIXIEME_MATHS_DROITES_TRIANGLES_ET_CERCLES,
      SIXIEME_MATHS_AIRES_ET_VOLUMES,
    ],
  },
  {
    id: 'donnees-et-hasard',
    title: { fr: 'Données et hasard', es: 'Datos y azar' },
    lessons: [SIXIEME_MATHS_DONNEES_ET_HASARD],
  },
]
