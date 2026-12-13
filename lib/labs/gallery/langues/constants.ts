import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const LANGUES_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'conjugator',
      verbs: ['chanter', 'finir', 'partir', 'prendre', 'dire', 'mettre'],
      tenses: ['futur'],
    },
    title: {
      fr: 'Conjugue au futur simple',
      es: 'Conjuga en futur simple',
    },
    summary: {
      fr: 'Choisis un verbe et un temps : le radical et la terminaison s’affichent en deux couleurs, puis à toi de conjuguer.',
      es: 'Elige un verbo y un tiempo: la raíz y la terminación aparecen en dos colores; luego te toca conjugar.',
    },
    subject: 'francais',
    levels: ['cm2'],
  },
  {
    spec: {
      id: 'conjugator',
      verbs: ['jouer', 'crier', 'oublier', 'nettoyer'],
      tenses: ['futur'],
    },
    title: {
      fr: 'Garde le e de l’infinitif',
      es: 'Conserva la e del infinitivo',
    },
    summary: {
      fr: 'Choisis un verbe et un temps : le radical et la terminaison s’affichent en deux couleurs, puis à toi de conjuguer.',
      es: 'Elige un verbo y un tiempo: la raíz y la terminación aparecen en dos colores; luego te toca conjugar.',
    },
    subject: 'francais',
    levels: ['cm2'],
  },
]
