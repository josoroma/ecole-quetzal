import { CM2_FRANCAIS_COMPRENDRE_UN_RECIT } from '@/lib/content/cm2/francais/comprendre-un-recit/constants'
import { CM2_FRANCAIS_ECRIRE_UN_RECIT } from '@/lib/content/cm2/francais/ecrire-un-recit/constants'
import { CM2_FRANCAIS_FAMILLES_DE_MOTS } from '@/lib/content/cm2/francais/familles-de-mots/constants'
import { CM2_FRANCAIS_LIRE_UN_DOCUMENTAIRE } from '@/lib/content/cm2/francais/lire-un-documentaire/constants'
import { CM2_FRANCAIS_SENS_DES_MOTS } from '@/lib/content/cm2/francais/sens-des-mots/constants'
import type { Chapter } from '@/lib/content/schema'

/** Vocabulary, reading and writing: the third part of CM2 French. */
export const CM2_FRANCAIS_PARTIE_3: Chapter[] = [
  {
    id: 'vocabulaire-familles-et-sens',
    title: {
      fr: 'Vocabulaire : familles et sens des mots',
      es: 'Vocabulario: familias y sentido de las palabras',
    },
    lessons: [CM2_FRANCAIS_FAMILLES_DE_MOTS, CM2_FRANCAIS_SENS_DES_MOTS],
  },
  {
    id: 'lecture-et-ecriture',
    title: {
      fr: 'Lire et écrire des textes',
      es: 'Leer y escribir textos',
    },
    lessons: [
      CM2_FRANCAIS_COMPRENDRE_UN_RECIT,
      CM2_FRANCAIS_LIRE_UN_DOCUMENTAIRE,
      CM2_FRANCAIS_ECRIRE_UN_RECIT,
    ],
  },
]
