import { SIXIEME_MATHS_EXPRESSIONS_ET_FORMULES } from '@/lib/content/6e/mathematiques/expressions-et-formules/constants'
import { SIXIEME_MATHS_FRACTIONS_ET_QUOTIENTS } from '@/lib/content/6e/mathematiques/fractions-et-quotients/constants'
import { SIXIEME_MATHS_OPERATIONS_SUR_LES_DECIMAUX } from '@/lib/content/6e/mathematiques/operations-sur-les-decimaux/constants'
import { SIXIEME_MATHS_PROPORTIONNALITE_ET_POURCENTAGES } from '@/lib/content/6e/mathematiques/proportionnalite-et-pourcentages/constants'
import type { Chapter } from '@/lib/content/schema'

export const SIXIEME_MATHEMATIQUES_PARTIE_1: Chapter[] = [
  {
    id: 'nombres-fractions-et-decimaux',
    title: {
      fr: 'Fractions et nombres décimaux',
      es: 'Fracciones y números decimales',
    },
    lessons: [
      SIXIEME_MATHS_FRACTIONS_ET_QUOTIENTS,
      SIXIEME_MATHS_OPERATIONS_SUR_LES_DECIMAUX,
    ],
  },
  {
    id: 'calcul-proportions-et-formules',
    title: {
      fr: 'Proportionnalité et formules',
      es: 'Proporcionalidad y fórmulas',
    },
    lessons: [
      SIXIEME_MATHS_PROPORTIONNALITE_ET_POURCENTAGES,
      SIXIEME_MATHS_EXPRESSIONS_ET_FORMULES,
    ],
  },
]
