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
  {
    spec: {
      id: 'food-web',
    },
    title: {
      fr: 'Réseau alimentaire',
      es: 'Red alimentaria',
    },
    summary: {
      fr: 'Trace les flèches « est mangé par » dans une mare ou en lisière de forêt tropicale, puis retire une espèce.',
      es: 'Traza las flechas «es comido por» en una charca o en el borde de un bosque tropical y retira una especie.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'plant-growth',
    },
    title: {
      fr: 'Le haricot et ses besoins',
      es: 'El frijol y lo que necesita',
    },
    summary: {
      fr: 'Fais varier l’eau, la lumière et la température d’un pot de haricot et compare-le avec un pot témoin.',
      es: 'Cambia el agua, la luz y la temperatura de una maceta de frijol y compárala con una maceta testigo.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
]
