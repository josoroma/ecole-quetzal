import { CM2_SCIENCES_CIRCUITS_ELECTRIQUES } from '@/lib/content/cm2/sciences/circuits-electriques/constants'
import { CM2_SCIENCES_ETATS_DE_L_EAU } from '@/lib/content/cm2/sciences/etats-de-l-eau/constants'
import { CM2_SCIENCES_L_ENERGIE } from '@/lib/content/cm2/sciences/l-energie/constants'
import { CM2_SCIENCES_MELANGES_ET_SOLUTIONS } from '@/lib/content/cm2/sciences/melanges-et-solutions/constants'
import { CM2_SCIENCES_OBJETS_TECHNIQUES_ET_PROGRAMMATION } from '@/lib/content/cm2/sciences/objets-techniques-et-programmation/constants'
import type { Chapter } from '@/lib/content/schema'

/** Matter, energy and technology: the first half of the CM2 science course. */
export const CM2_SCIENCES_PARTIE_1: Chapter[] = [
  {
    id: 'matiere-et-energie',
    title: { fr: 'La matière et l’énergie', es: 'La materia y la energía' },
    lessons: [
      CM2_SCIENCES_ETATS_DE_L_EAU,
      CM2_SCIENCES_MELANGES_ET_SOLUTIONS,
      CM2_SCIENCES_L_ENERGIE,
    ],
  },
  {
    id: 'technique-circuits-et-objets',
    title: {
      fr: 'Les circuits et les objets techniques',
      es: 'Los circuitos y los objetos técnicos',
    },
    lessons: [
      CM2_SCIENCES_CIRCUITS_ELECTRIQUES,
      CM2_SCIENCES_OBJETS_TECHNIQUES_ET_PROGRAMMATION,
    ],
  },
]
