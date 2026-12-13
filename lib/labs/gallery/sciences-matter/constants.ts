import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const SCIENCES_MATTER_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'states-of-matter',
    },
    title: {
      fr: 'Les états de l’eau',
      es: 'Los estados del agua',
    },
    summary: {
      fr: 'Chauffe ou refroidis l’eau et regarde ses particules : glace, eau liquide, vapeur.',
      es: 'Calienta o enfría el agua y mira sus partículas: hielo, agua líquida, vapor.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'water-cycle',
    },
    title: {
      fr: 'Le cycle de l’eau',
      es: 'El ciclo del agua',
    },
    summary: {
      fr: 'Suis une goutte d’eau de la mer au nuage, à la pluie, à la rivière et au sol.',
      es: 'Sigue una gota de agua del mar a la nube, a la lluvia, al río y al suelo.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'mixtures',
    },
    title: {
      fr: 'Les mélanges et leur séparation',
      es: 'Las mezclas y su separación',
    },
    summary: {
      fr: 'Mélange deux choses, puis essaie de les séparer : filtre, décantation, évaporation, tamis ou aimant.',
      es: 'Mezcla dos cosas y prueba a separarlas: filtro, decantación, evaporación, tamiz o imán.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
]
