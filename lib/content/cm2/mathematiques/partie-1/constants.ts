import { CM2_MATHS_CALCUL_MENTAL_ET_MULTIPLES } from '@/lib/content/cm2/mathematiques/calcul-mental-et-multiples/constants'
import { CM2_MATHS_FRACTION_D_UNE_QUANTITE } from '@/lib/content/cm2/mathematiques/fraction-d-une-quantite/constants'
import { CM2_MATHS_GRANDS_NOMBRES } from '@/lib/content/cm2/mathematiques/grands-nombres/constants'
import { CM2_MATHS_NOMBRES_DECIMAUX } from '@/lib/content/cm2/mathematiques/nombres-decimaux/constants'
import { CM2_MATHS_RESOUDRE_DES_PROBLEMES } from '@/lib/content/cm2/mathematiques/resoudre-des-problemes/constants'
import type { Chapter } from '@/lib/content/schema'

export const CM2_MATHEMATIQUES_PARTIE_1: Chapter[] = [
  {
    id: 'nombres-entiers-decimaux',
    title: {
      fr: 'Les grands nombres, les décimaux et les fractions',
      es: 'Los números grandes, los decimales y las fracciones',
    },
    lessons: [
      CM2_MATHS_GRANDS_NOMBRES,
      CM2_MATHS_NOMBRES_DECIMAUX,
      CM2_MATHS_FRACTION_D_UNE_QUANTITE,
    ],
  },
  {
    id: 'calcul-mental-et-problemes',
    title: {
      fr: 'Calcul mental et problèmes',
      es: 'Cálculo mental y problemas',
    },
    lessons: [
      CM2_MATHS_CALCUL_MENTAL_ET_MULTIPLES,
      CM2_MATHS_RESOUDRE_DES_PROBLEMES,
    ],
  },
]
