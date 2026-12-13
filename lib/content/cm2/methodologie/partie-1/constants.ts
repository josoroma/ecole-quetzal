import { CM2_METHODOLOGIE_APPRENDRE_UNE_LECON } from '@/lib/content/cm2/methodologie/apprendre-une-lecon/constants'
import { CM2_METHODOLOGIE_MEMORISER_POUR_LONGTEMPS } from '@/lib/content/cm2/methodologie/memoriser-pour-longtemps/constants'
import { CM2_METHODOLOGIE_ORGANISER_SA_SEMAINE } from '@/lib/content/cm2/methodologie/organiser-sa-semaine/constants'
import { CM2_METHODOLOGIE_REUSSIR_UNE_EVALUATION } from '@/lib/content/cm2/methodologie/reussir-une-evaluation/constants'
import type { Chapter } from '@/lib/content/schema'

export const CM2_METHODOLOGIE_PARTIE_1: Chapter[] = [
  {
    id: 'methode-cm2',
    title: {
      fr: 'Apprendre à travailler seul',
      es: 'Aprender a trabajar solo',
    },
    lessons: [
      CM2_METHODOLOGIE_ORGANISER_SA_SEMAINE,
      CM2_METHODOLOGIE_APPRENDRE_UNE_LECON,
      CM2_METHODOLOGIE_MEMORISER_POUR_LONGTEMPS,
      CM2_METHODOLOGIE_REUSSIR_UNE_EVALUATION,
    ],
  },
]
