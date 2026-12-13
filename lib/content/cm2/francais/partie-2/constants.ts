import { CM2_FRANCAIS_ACCORDS_ET_HOMOPHONES } from '@/lib/content/cm2/francais/accords-et-homophones/constants'
import { CM2_FRANCAIS_FUTUR_SIMPLE } from '@/lib/content/cm2/francais/futur-simple/constants'
import { CM2_FRANCAIS_IMPARFAIT_ET_PASSE_SIMPLE } from '@/lib/content/cm2/francais/imparfait-et-passe-simple/constants'
import { CM2_FRANCAIS_PASSE_COMPOSE_ET_PLUS_QUE_PARFAIT } from '@/lib/content/cm2/francais/passe-compose-et-plus-que-parfait/constants'
import { CM2_FRANCAIS_PRESENT_DE_L_INDICATIF } from '@/lib/content/cm2/francais/present-de-l-indicatif/constants'
import type { Chapter } from '@/lib/content/schema'

/** Conjugation and spelling: simple tenses, then compound tenses and agreement. */
export const CM2_FRANCAIS_PARTIE_2: Chapter[] = [
  {
    id: 'conjugaison-temps-simples',
    title: {
      fr: 'Conjugaison : les temps simples',
      es: 'Conjugación: los tiempos simples',
    },
    lessons: [
      CM2_FRANCAIS_PRESENT_DE_L_INDICATIF,
      CM2_FRANCAIS_IMPARFAIT_ET_PASSE_SIMPLE,
      CM2_FRANCAIS_FUTUR_SIMPLE,
    ],
  },
  {
    id: 'conjugaison-temps-composes-et-accords',
    title: {
      fr: 'Conjugaison et orthographe : temps composés, accords, homophones',
      es: 'Conjugación y ortografía: tiempos compuestos, concordancias, homófonos',
    },
    lessons: [
      CM2_FRANCAIS_PASSE_COMPOSE_ET_PLUS_QUE_PARFAIT,
      CM2_FRANCAIS_ACCORDS_ET_HOMOPHONES,
    ],
  },
]
