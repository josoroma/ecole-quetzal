import { CM2_HISTOIRE_GEO_L_AGE_INDUSTRIEL } from '@/lib/content/cm2/histoire-geo/l-age-industriel/constants'
import { CM2_HISTOIRE_GEO_LA_CONSTRUCTION_EUROPEENNE } from '@/lib/content/cm2/histoire-geo/la-construction-europeenne/constants'
import { CM2_HISTOIRE_GEO_LA_PREMIERE_GUERRE_MONDIALE } from '@/lib/content/cm2/histoire-geo/la-premiere-guerre-mondiale/constants'
import { CM2_HISTOIRE_GEO_LA_SECONDE_GUERRE_MONDIALE } from '@/lib/content/cm2/histoire-geo/la-seconde-guerre-mondiale/constants'
import { CM2_HISTOIRE_GEO_LE_TEMPS_DE_LA_REPUBLIQUE } from '@/lib/content/cm2/histoire-geo/le-temps-de-la-republique/constants'
import type { Chapter } from '@/lib/content/schema'

/** CM2 history: the three themes of the consolidated cycle 3 programme, in its order. */
export const CM2_HISTOIRE_GEO_PARTIE_1: Chapter[] = [
  {
    id: 'histoire-temps-de-la-republique',
    title: { fr: 'Le temps de la République', es: 'El tiempo de la República' },
    lessons: [CM2_HISTOIRE_GEO_LE_TEMPS_DE_LA_REPUBLIQUE],
  },
  {
    id: 'histoire-age-industriel',
    title: {
      fr: 'L’âge industriel en France',
      es: 'La era industrial en Francia',
    },
    lessons: [CM2_HISTOIRE_GEO_L_AGE_INDUSTRIEL],
  },
  {
    id: 'histoire-guerres-mondiales-et-europe',
    title: {
      fr: 'La France, des guerres mondiales à l’Union européenne',
      es: 'Francia, de las guerras mundiales a la Unión Europea',
    },
    lessons: [
      CM2_HISTOIRE_GEO_LA_PREMIERE_GUERRE_MONDIALE,
      CM2_HISTOIRE_GEO_LA_SECONDE_GUERRE_MONDIALE,
      CM2_HISTOIRE_GEO_LA_CONSTRUCTION_EUROPEENNE,
    ],
  },
]
