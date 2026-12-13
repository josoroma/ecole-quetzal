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
  {
    spec: {
      id: 'solar-system',
    },
    title: {
      fr: 'Le Soleil et ses huit planètes',
      es: 'El Sol y sus ocho planetas',
    },
    summary: {
      fr: 'Regarde les planètes tourner autour du Soleil, touche-en une pour lire sa fiche et compare leurs tailles.',
      es: 'Mira los planetas girar alrededor del Sol, toca uno para leer su ficha y compara sus tamaños.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'earth-sun',
      view: 'jour-nuit',
    },
    title: {
      fr: 'Le jour et la nuit',
      es: 'El día y la noche',
    },
    summary: {
      fr: 'Fais tourner la Terre devant le Soleil et regarde quand il fait jour ou nuit au Costa Rica.',
      es: 'Haz girar la Tierra frente al Sol y mira cuándo es de día o de noche en Costa Rica.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'earth-sun',
      view: 'saisons',
    },
    title: {
      fr: 'Les saisons',
      es: 'Las estaciones',
    },
    summary: {
      fr: 'Choisis un mois sur l’orbite : l’axe incliné de la Terre explique les saisons et la durée du jour.',
      es: 'Elige un mes en la órbita: el eje inclinado de la Tierra explica las estaciones y la duración del día.',
    },
    subject: 'sciences',
    levels: ['6e'],
  },
]
