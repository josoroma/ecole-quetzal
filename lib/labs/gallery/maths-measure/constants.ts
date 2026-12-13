import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_MEASURE_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'unit-converter',
      quantity: 'aire',
    },
    title: {
      fr: 'Le tableau de conversion des aires',
      es: 'La tabla de conversión de áreas',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'masse',
    },
    title: {
      fr: 'Convertis des masses',
      es: 'Convierte masas',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'contenance',
    },
    title: {
      fr: 'Convertis des volumes de liquide',
      es: 'Convierte volúmenes de líquido',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'longueur',
    },
    title: {
      fr: 'Convertis des longueurs',
      es: 'Convierte longitudes',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
]
