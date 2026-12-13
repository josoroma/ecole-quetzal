import { SIXIEME_FRANCAIS_ACCORDS_ET_ORTHOGRAPHE } from '@/lib/content/6e/francais/accords-et-orthographe/constants'
import { SIXIEME_FRANCAIS_LES_FONCTIONS_DANS_LA_PHRASE } from '@/lib/content/6e/francais/les-fonctions-dans-la-phrase/constants'
import { SIXIEME_FRANCAIS_LES_TEMPS_DU_RECIT } from '@/lib/content/6e/francais/les-temps-du-recit/constants'
import { SIXIEME_FRANCAIS_PHRASE_SIMPLE_ET_PHRASE_COMPLEXE } from '@/lib/content/6e/francais/phrase-simple-et-phrase-complexe/constants'
import type { Chapter } from '@/lib/content/schema'

/** Étude de la langue: the sentence first, then verbs and agreement. */
export const SIXIEME_FRANCAIS_PARTIE_1: Chapter[] = [
  {
    id: 'grammaire-la-phrase',
    title: {
      fr: 'La phrase et ses fonctions',
      es: 'La oración y sus funciones',
    },
    lessons: [
      SIXIEME_FRANCAIS_LES_FONCTIONS_DANS_LA_PHRASE,
      SIXIEME_FRANCAIS_PHRASE_SIMPLE_ET_PHRASE_COMPLEXE,
    ],
  },
  {
    id: 'orthographe-verbes-et-accords',
    title: {
      fr: 'Les temps du récit et les accords',
      es: 'Los tiempos del relato y las concordancias',
    },
    lessons: [
      SIXIEME_FRANCAIS_LES_TEMPS_DU_RECIT,
      SIXIEME_FRANCAIS_ACCORDS_ET_ORTHOGRAPHE,
    ],
  },
]
