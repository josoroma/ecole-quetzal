import { CM2_MATHS_ANGLES_ET_FIGURES } from '@/lib/content/cm2/mathematiques/angles-et-figures/constants'
import { CM2_MATHS_DUREES } from '@/lib/content/cm2/mathematiques/durees/constants'
import { CM2_MATHS_LONGUEURS_MASSES_CONTENANCES } from '@/lib/content/cm2/mathematiques/longueurs-masses-contenances/constants'
import { CM2_MATHS_PERIMETRES_ET_AIRES } from '@/lib/content/cm2/mathematiques/perimetres-et-aires/constants'
import { CM2_MATHS_SYMETRIE_ET_SOLIDES } from '@/lib/content/cm2/mathematiques/symetrie-et-solides/constants'
import type { Chapter } from '@/lib/content/schema'

/** Measures first, then plane and solid geometry. */
export const CM2_MATHEMATIQUES_PARTIE_3: Chapter[] = [
  {
    id: 'mesures-grandeurs',
    title: {
      fr: 'Mesurer : longueurs, masses, durées et aires',
      es: 'Medir: longitudes, masas, duraciones y áreas',
    },
    lessons: [
      CM2_MATHS_LONGUEURS_MASSES_CONTENANCES,
      CM2_MATHS_DUREES,
      CM2_MATHS_PERIMETRES_ET_AIRES,
    ],
  },
  {
    id: 'geometrie-figures-solides',
    title: {
      fr: 'Figures, symétrie et solides',
      es: 'Figuras, simetría y sólidos',
    },
    lessons: [CM2_MATHS_ANGLES_ET_FIGURES, CM2_MATHS_SYMETRIE_ET_SOLIDES],
  },
]
