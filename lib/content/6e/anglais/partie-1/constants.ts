import { SIXIEME_ANGLAIS_ALL_ABOUT_ME } from '@/lib/content/6e/anglais/all-about-me/constants'
import { SIXIEME_ANGLAIS_MY_TOWN } from '@/lib/content/6e/anglais/my-town/constants'
import { SIXIEME_ANGLAIS_RIGHT_NOW_AND_YESTERDAY } from '@/lib/content/6e/anglais/right-now-and-yesterday/constants'
import { SIXIEME_ANGLAIS_SCHOOL_LIFE } from '@/lib/content/6e/anglais/school-life/constants'
import type { Chapter } from '@/lib/content/schema'

export const SIXIEME_ANGLAIS_PARTIE_1: Chapter[] = [
  {
    id: 'anglais-6e-me-and-my-day',
    title: {
      fr: 'Me présenter et raconter ma journée',
      es: 'Presentarme y contar mi día',
    },
    lessons: [SIXIEME_ANGLAIS_ALL_ABOUT_ME, SIXIEME_ANGLAIS_SCHOOL_LIFE],
  },
  {
    id: 'anglais-6e-my-town-now-and-yesterday',
    title: {
      fr: 'Ma ville, maintenant et hier',
      es: 'Mi ciudad, ahora y ayer',
    },
    lessons: [SIXIEME_ANGLAIS_MY_TOWN, SIXIEME_ANGLAIS_RIGHT_NOW_AND_YESTERDAY],
  },
]
