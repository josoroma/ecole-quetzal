import { CM2_MATHS_ADDITION_SOUSTRACTION_DECIMAUX } from '@/lib/content/cm2/mathematiques/addition-soustraction-decimaux/constants'
import { CM2_MATHS_DIVISION } from '@/lib/content/cm2/mathematiques/division/constants'
import { CM2_MATHS_DONNEES_ET_PROBABILITES } from '@/lib/content/cm2/mathematiques/donnees-et-probabilites/constants'
import { CM2_MATHS_MULTIPLICATION } from '@/lib/content/cm2/mathematiques/multiplication/constants'
import { CM2_MATHS_PROPORTIONNALITE } from '@/lib/content/cm2/mathematiques/proportionnalite/constants'
import type { Chapter } from '@/lib/content/schema'

/** The four operations, then the problems that use them: proportionality and data. */
export const CM2_MATHEMATIQUES_PARTIE_2: Chapter[] = [
  {
    id: 'operations-calcul',
    title: {
      fr: 'Calculer avec les quatre opérations',
      es: 'Calcular con las cuatro operaciones',
    },
    lessons: [
      CM2_MATHS_ADDITION_SOUSTRACTION_DECIMAUX,
      CM2_MATHS_MULTIPLICATION,
      CM2_MATHS_DIVISION,
    ],
  },
  {
    id: 'operations-proportionnalite-donnees',
    title: {
      fr: 'Proportionnalité, données et hasard',
      es: 'Proporcionalidad, datos y azar',
    },
    lessons: [CM2_MATHS_PROPORTIONNALITE, CM2_MATHS_DONNEES_ET_PROBABILITES],
  },
]
