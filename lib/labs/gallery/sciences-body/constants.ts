import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const SCIENCES_BODY_GALLERY: LabGalleryItem[] = [
  {
    spec: { id: 'body', system: 'digestion' },
    title: {
      fr: 'Le trajet des aliments',
      es: 'El viaje de los alimentos',
    },
    summary: {
      fr: 'Suis une bouchée de la bouche au rectum, puis nomme les organes de la digestion.',
      es: 'Sigue un bocado de la boca al recto y nombra los órganos de la digestión.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'body', system: 'respiration' },
    title: {
      fr: 'Le trajet de l’air',
      es: 'El viaje del aire',
    },
    summary: {
      fr: 'Suis l’air du nez jusqu’aux alvéoles, où le sang prend du dioxygène et rejette du dioxyde de carbone.',
      es: 'Sigue el aire de la nariz a los alvéolos, donde la sangre toma oxígeno y suelta dióxido de carbono.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'body', system: 'circulation' },
    title: {
      fr: 'Le cœur et la circulation du sang',
      es: 'El corazón y la circulación de la sangre',
    },
    summary: {
      fr: 'Suis le sang dans ses deux boucles, nomme les vaisseaux et compte ton pouls pendant 15 secondes.',
      es: 'Sigue la sangre en sus dos vueltas, nombra los vasos y cuenta tu pulso durante 15 segundos.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
]
