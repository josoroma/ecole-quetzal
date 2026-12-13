import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const SCIENCES_PHYSICS_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'circuit',
      mode: 'simple',
    },
    title: {
      fr: 'Allume la lampe',
      es: 'Enciende la lámpara',
    },
    summary: {
      fr: 'Ferme le circuit pour allumer l’ampoule, teste des objets, compare le montage en série et en dérivation.',
      es: 'Cierra el circuito para encender el bombillo, prueba objetos y compara el montaje en serie y en paralelo.',
    },
    subject: 'sciences',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'circuit',
      mode: 'conducteurs',
    },
    title: {
      fr: "Teste d'autres matériaux à l'écran",
      es: 'Prueba otros materiales en la pantalla',
    },
    summary: {
      fr: 'Ferme le circuit pour allumer l’ampoule, teste des objets, compare le montage en série et en dérivation.',
      es: 'Cierra el circuito para encender el bombillo, prueba objetos y compara el montaje en serie y en paralelo.',
    },
    subject: 'sciences',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'circuit',
      mode: 'serie-derivation',
    },
    title: {
      fr: 'Compare deux montages',
      es: 'Compara dos montajes',
    },
    summary: {
      fr: 'Ferme le circuit pour allumer l’ampoule, teste des objets, compare le montage en série et en dérivation.',
      es: 'Cierra el circuito para encender el bombillo, prueba objetos y compara el montaje en serie y en paralelo.',
    },
    subject: 'sciences',
    levels: ['cm2'],
  },
]
