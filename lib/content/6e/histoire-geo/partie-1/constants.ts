import { SIXIEME_HISTOIRE_GEO_HABITER_UN_ESPACE_CONTRAIGNANT } from '@/lib/content/6e/histoire-geo/habiter-un-espace-contraignant/constants'
import { SIXIEME_HISTOIRE_GEO_HABITER_UNE_METROPOLE } from '@/lib/content/6e/histoire-geo/habiter-une-metropole/constants'
import { SIXIEME_HISTOIRE_GEO_MONDE_GREC } from '@/lib/content/6e/histoire-geo/monde-grec/constants'
import { SIXIEME_HISTOIRE_GEO_PALEOLITHIQUE_NEOLITHIQUE } from '@/lib/content/6e/histoire-geo/paleolithique-neolithique/constants'
import { SIXIEME_HISTOIRE_GEO_PREMIERS_ETATS_PREMIERES_ECRITURES } from '@/lib/content/6e/histoire-geo/premiers-etats-premieres-ecritures/constants'
import type { Chapter } from '@/lib/content/schema'

/** History from the first humans to the Greek world, then two geography themes of "habiter le monde". */
export const SIXIEME_HISTOIRE_GEO_PARTIE_1: Chapter[] = [
  {
    id: 'histoire-6e',
    title: {
      fr: 'Histoire : des premiers humains au monde grec',
      es: 'Historia: de los primeros humanos al mundo griego',
    },
    lessons: [
      SIXIEME_HISTOIRE_GEO_PALEOLITHIQUE_NEOLITHIQUE,
      SIXIEME_HISTOIRE_GEO_PREMIERS_ETATS_PREMIERES_ECRITURES,
      SIXIEME_HISTOIRE_GEO_MONDE_GREC,
    ],
  },
  {
    id: 'geographie-6e',
    title: {
      fr: 'Géographie : habiter le monde',
      es: 'Geografía: habitar el mundo',
    },
    lessons: [
      SIXIEME_HISTOIRE_GEO_HABITER_UNE_METROPOLE,
      SIXIEME_HISTOIRE_GEO_HABITER_UN_ESPACE_CONTRAIGNANT,
    ],
  },
]
