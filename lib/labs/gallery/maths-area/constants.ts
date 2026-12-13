import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_AREA_GALLERY: LabGalleryItem[] = [
  {
    spec: { id: 'area-grid', mode: 'rectangle' },
    title: {
      fr: 'Aire et périmètre du rectangle',
      es: 'Área y perímetro del rectángulo',
    },
    summary: {
      fr: 'Étire un rectangle sur le quadrillage et compte ses carreaux pour trouver son aire et son périmètre.',
      es: 'Estira un rectángulo sobre la cuadrícula y cuenta sus cuadrados para hallar su área y su perímetro.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'area-grid', mode: 'triangle' },
    title: {
      fr: 'L’aire du triangle rectangle',
      es: 'El área del triángulo rectángulo',
    },
    summary: {
      fr: 'Un triangle rectangle est la moitié d’un rectangle : vérifie-le en comptant les carreaux.',
      es: 'Un triángulo rectángulo es la mitad de un rectángulo: compruébalo contando los cuadrados.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'area-grid', mode: 'compose' },
    title: {
      fr: 'L’aire d’une figure en L',
      es: 'El área de una figura en L',
    },
    summary: {
      fr: 'Coupe une figure en L en deux rectangles et additionne leurs aires.',
      es: 'Corta una figura en L en dos rectángulos y suma sus áreas.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'volume-cubes' },
    title: {
      fr: 'Le volume du pavé droit',
      es: 'El volumen del prisma rectangular',
    },
    summary: {
      fr: 'Empile des cubes de 1 cm³, écarte les couches et compte le volume du pavé.',
      es: 'Apila cubos de 1 cm³, separa las capas y cuenta el volumen del prisma.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
]
