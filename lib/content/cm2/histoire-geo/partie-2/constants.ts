import { CM2_HISTOIRE_GEO_COMMUNIQUER_AVEC_INTERNET } from '@/lib/content/cm2/histoire-geo/communiquer-avec-internet/constants'
import { CM2_HISTOIRE_GEO_LA_REPUBLIQUE_ET_SES_VALEURS } from '@/lib/content/cm2/histoire-geo/la-republique-et-ses-valeurs/constants'
import { CM2_HISTOIRE_GEO_MIEUX_HABITER } from '@/lib/content/cm2/histoire-geo/mieux-habiter/constants'
import { CM2_HISTOIRE_GEO_SE_DEPLACER } from '@/lib/content/cm2/histoire-geo/se-deplacer/constants'
import { CM2_HISTOIRE_GEO_VIVRE_ENSEMBLE_ET_S_INFORMER } from '@/lib/content/cm2/histoire-geo/vivre-ensemble-et-s-informer/constants'
import type { Chapter } from '@/lib/content/schema'

/** Geography (cycle 3 text of 2023) and EMC (2024 programme, « Vivre en République »). */
export const CM2_HISTOIRE_GEO_PARTIE_2: Chapter[] = [
  {
    id: 'geographie-se-deplacer-communiquer-habiter',
    title: {
      fr: 'Géographie : se déplacer, communiquer, mieux habiter',
      es: 'Geografía: desplazarse, comunicarse, habitar mejor',
    },
    lessons: [
      CM2_HISTOIRE_GEO_SE_DEPLACER,
      CM2_HISTOIRE_GEO_COMMUNIQUER_AVEC_INTERNET,
      CM2_HISTOIRE_GEO_MIEUX_HABITER,
    ],
  },
  {
    id: 'emc-vivre-en-republique',
    title: {
      fr: 'Enseignement moral et civique : vivre en République',
      es: 'Educación moral y cívica: vivir en la República',
    },
    lessons: [
      CM2_HISTOIRE_GEO_LA_REPUBLIQUE_ET_SES_VALEURS,
      CM2_HISTOIRE_GEO_VIVRE_ENSEMBLE_ET_S_INFORMER,
    ],
  },
]
