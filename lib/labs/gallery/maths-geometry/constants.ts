import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_GEOMETRY_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'angle-explorer',
      mode: 'explorer',
    },
    title: {
      fr: 'Ouvre et ferme l’angle',
      es: 'Abre y cierra el ángulo',
    },
    summary: {
      fr: 'Fais tourner un côté de l’angle : aigu, droit, obtus, plat. Puis estime sans regarder la mesure.',
      es: 'Gira un lado del ángulo: agudo, recto, obtuso, llano. Luego estima sin mirar la medida.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'angle-explorer',
      mode: 'estimer',
    },
    title: {
      fr: 'Estime avant de mesurer',
      es: 'Estima antes de medir',
    },
    summary: {
      fr: 'Fais tourner un côté de l’angle : aigu, droit, obtus, plat. Puis estime sans regarder la mesure.',
      es: 'Gira un lado del ángulo: agudo, recto, obtuso, llano. Luego estima sin mirar la medida.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
]
