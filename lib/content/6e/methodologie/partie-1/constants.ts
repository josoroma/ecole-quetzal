import { SIXIEME_METHODOLOGIE_BIENVENUE_AU_COLLEGE } from '@/lib/content/6e/methodologie/bienvenue-au-college/constants'
import { SIXIEME_METHODOLOGIE_TRAVAILLER_EN_AUTONOMIE } from '@/lib/content/6e/methodologie/travailler-en-autonomie/constants'
import type { Chapter } from '@/lib/content/schema'

export const SIXIEME_METHODOLOGIE_PARTIE_1: Chapter[] = [
  {
    id: 'methode-6e',
    title: {
      fr: 'Trouver ta place au collège',
      es: 'Encontrar tu lugar en el colegio',
    },
    lessons: [
      SIXIEME_METHODOLOGIE_BIENVENUE_AU_COLLEGE,
      SIXIEME_METHODOLOGIE_TRAVAILLER_EN_AUTONOMIE,
    ],
  },
]
