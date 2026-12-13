import { SIXIEME_FRANCAIS_ECRIRE_ET_AMELIORER_SON_TEXTE } from '@/lib/content/6e/francais/ecrire-et-ameliorer-son-texte/constants'
import { SIXIEME_FRANCAIS_LA_FABLE } from '@/lib/content/6e/francais/la-fable/constants'
import { SIXIEME_FRANCAIS_LE_CONTE_ET_SES_MONSTRES } from '@/lib/content/6e/francais/le-conte-et-ses-monstres/constants'
import { SIXIEME_FRANCAIS_LE_RECIT_D_AVENTURES } from '@/lib/content/6e/francais/le-recit-d-aventures/constants'
import type { Chapter } from '@/lib/content/schema'

/** Reading and writing: tales, fables, adventure stories, then rewriting one's own text. */
export const SIXIEME_FRANCAIS_PARTIE_2: Chapter[] = [
  {
    id: 'lecture-recits',
    title: {
      fr: 'Lire des contes, des fables et des aventures',
      es: 'Leer cuentos, fábulas y aventuras',
    },
    lessons: [
      SIXIEME_FRANCAIS_LE_CONTE_ET_SES_MONSTRES,
      SIXIEME_FRANCAIS_LA_FABLE,
      SIXIEME_FRANCAIS_LE_RECIT_D_AVENTURES,
    ],
  },
  {
    id: 'ecriture-reecrire',
    title: {
      fr: 'Écrire et réécrire',
      es: 'Escribir y reescribir',
    },
    lessons: [SIXIEME_FRANCAIS_ECRIRE_ET_AMELIORER_SON_TEXTE],
  },
]
