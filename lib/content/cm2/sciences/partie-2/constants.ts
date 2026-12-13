import { CM2_SCIENCES_CHAINES_ET_RESEAUX_ALIMENTAIRES } from '@/lib/content/cm2/sciences/chaines-et-reseaux-alimentaires/constants'
import { CM2_SCIENCES_CLASSER_LES_ETRES_VIVANTS } from '@/lib/content/cm2/sciences/classer-les-etres-vivants/constants'
import { CM2_SCIENCES_LA_TERRE_ET_LE_SOLEIL } from '@/lib/content/cm2/sciences/la-terre-et-le-soleil/constants'
import { CM2_SCIENCES_LA_VIE_DES_PLANTES } from '@/lib/content/cm2/sciences/la-vie-des-plantes/constants'
import { CM2_SCIENCES_LE_CORPS_HUMAIN } from '@/lib/content/cm2/sciences/le-corps-humain/constants'
import type { Chapter } from '@/lib/content/schema'

/** Living things and the Earth: the second half of the CM2 science course. */
export const CM2_SCIENCES_PARTIE_2: Chapter[] = [
  {
    id: 'vivant-diversite-et-fonctions',
    title: {
      fr: 'Le vivant, sa diversité et son fonctionnement',
      es: 'Los seres vivos, su diversidad y su funcionamiento',
    },
    lessons: [
      CM2_SCIENCES_CLASSER_LES_ETRES_VIVANTS,
      CM2_SCIENCES_CHAINES_ET_RESEAUX_ALIMENTAIRES,
      CM2_SCIENCES_LE_CORPS_HUMAIN,
      CM2_SCIENCES_LA_VIE_DES_PLANTES,
    ],
  },
  {
    id: 'terre-dans-le-systeme-solaire',
    title: {
      fr: 'La Terre dans le système solaire',
      es: 'La Tierra en el sistema solar',
    },
    lessons: [CM2_SCIENCES_LA_TERRE_ET_LE_SOLEIL],
  },
]
