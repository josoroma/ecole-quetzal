import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const SCIENCES_LIFE_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'classification',
    },
    title: {
      fr: 'Classer les animaux',
      es: 'Clasificar los animales',
    },
    summary: {
      fr: 'Coche ce que chaque animal possède et regarde les groupes emboîtés se former.',
      es: 'Marca lo que tiene cada animal y mira cómo se forman los grupos anidados.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
]
