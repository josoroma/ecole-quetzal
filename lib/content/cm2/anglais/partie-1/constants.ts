import { CM2_ANGLAIS_FOOD_AND_LIKES } from '@/lib/content/cm2/anglais/food-and-likes/constants'
import { CM2_ANGLAIS_HELLO } from '@/lib/content/cm2/anglais/hello/constants'
import { CM2_ANGLAIS_MY_DAY } from '@/lib/content/cm2/anglais/my-day/constants'
import { CM2_ANGLAIS_MY_FAMILY } from '@/lib/content/cm2/anglais/my-family/constants'
import { CM2_ANGLAIS_NUMBERS_AND_COLOURS } from '@/lib/content/cm2/anglais/numbers-and-colours/constants'
import type { Chapter } from '@/lib/content/schema'

export const CM2_ANGLAIS_PARTIE_1: Chapter[] = [
  {
    id: 'anglais-me-presenter',
    title: {
      fr: 'Me présenter et présenter les miens',
      es: 'Presentarme y presentar a los míos',
    },
    lessons: [
      CM2_ANGLAIS_HELLO,
      CM2_ANGLAIS_NUMBERS_AND_COLOURS,
      CM2_ANGLAIS_MY_FAMILY,
    ],
  },
  {
    id: 'anglais-ma-vie-de-tous-les-jours',
    title: {
      fr: 'Ma journée et mes goûts',
      es: 'Mi día y mis gustos',
    },
    lessons: [CM2_ANGLAIS_MY_DAY, CM2_ANGLAIS_FOOD_AND_LIKES],
  },
]
