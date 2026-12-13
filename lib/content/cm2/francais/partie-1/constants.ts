import { CM2_FRANCAIS_ATTRIBUT_DU_SUJET } from '@/lib/content/cm2/francais/attribut-du-sujet/constants'
import { CM2_FRANCAIS_CLASSES_DE_MOTS } from '@/lib/content/cm2/francais/classes-de-mots/constants'
import { CM2_FRANCAIS_GROUPE_NOMINAL_ET_ACCORDS } from '@/lib/content/cm2/francais/groupe-nominal-et-accords/constants'
import { CM2_FRANCAIS_SUJET_VERBE_COMPLEMENTS } from '@/lib/content/cm2/francais/sujet-verbe-complements/constants'
import { CM2_FRANCAIS_TYPES_ET_FORMES_DE_PHRASES } from '@/lib/content/cm2/francais/types-et-formes-de-phrases/constants'
import type { Chapter } from '@/lib/content/schema'

/** Grammar: word classes and functions, then the noun group and the sentence. */
export const CM2_FRANCAIS_PARTIE_1: Chapter[] = [
  {
    id: 'grammaire-mots-et-fonctions',
    title: {
      fr: 'Grammaire : les mots et leurs fonctions',
      es: 'Gramática: las palabras y sus funciones',
    },
    lessons: [
      CM2_FRANCAIS_CLASSES_DE_MOTS,
      CM2_FRANCAIS_SUJET_VERBE_COMPLEMENTS,
      CM2_FRANCAIS_ATTRIBUT_DU_SUJET,
    ],
  },
  {
    id: 'grammaire-groupe-nominal-et-phrase',
    title: {
      fr: 'Grammaire : le groupe nominal et la phrase',
      es: 'Gramática: el grupo nominal y la oración',
    },
    lessons: [
      CM2_FRANCAIS_GROUPE_NOMINAL_ET_ACCORDS,
      CM2_FRANCAIS_TYPES_ET_FORMES_DE_PHRASES,
    ],
  },
]
