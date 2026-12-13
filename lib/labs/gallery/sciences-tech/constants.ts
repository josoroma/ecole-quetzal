import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const SCIENCES_TECH_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'energy-chain',
    },
    title: {
      fr: 'La chaîne d’énergie',
      es: 'La cadena de energía',
    },
    summary: {
      fr: 'Construis la chaîne d’énergie d’un objet : la source, la conversion, ce qui est utile et ce qui est perdu.',
      es: 'Construye la cadena de energía de un objeto: la fuente, la conversión, lo útil y lo que se pierde.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'gears',
    },
    title: {
      fr: 'Les engrenages',
      es: 'Los engranajes',
    },
    summary: {
      fr: 'Fais tourner des engrenages : dans quel sens tourne chaque roue, et à quelle vitesse ?',
      es: 'Haz girar engranajes: ¿en qué sentido gira cada rueda y a qué velocidad?',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'robot',
      level: 1,
    },
    title: {
      fr: 'Le robot : premiers programmes',
      es: 'El robot: primeros programas',
    },
    summary: {
      fr: 'Assemble des blocs pour guider le robot jusqu’à l’étoile, pas à pas.',
      es: 'Junta bloques para guiar al robot hasta la estrella, paso a paso.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'robot',
      level: 3,
    },
    title: {
      fr: 'Le robot : les boucles',
      es: 'El robot: los bucles',
    },
    summary: {
      fr: 'Avec peu de blocs, le bloc « répéter » t’aide à mener le robot jusqu’à l’étoile.',
      es: 'Con pocos bloques, el bloque «repetir» te ayuda a llevar el robot a la estrella.',
    },
    subject: 'sciences',
    levels: ['cm2', '6e'],
  },
]
