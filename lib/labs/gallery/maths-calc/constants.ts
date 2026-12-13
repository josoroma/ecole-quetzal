import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_CALC_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'column-operation',
      operation: 'multiplication',
      a: 2.4,
      b: 1.5,
    },
    title: {
      fr: 'Pose 2,4 × 1,5',
      es: 'Resuelve 2,4 × 1,5',
    },
    summary: {
      fr: 'Pose l’opération en colonnes et trouve le résultat chiffre par chiffre, avec les retenues.',
      es: 'Coloca la operación en columnas y encuentra el resultado cifra por cifra, con lo que se lleva.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'column-operation',
      operation: 'addition',
      a: 24.75,
      b: 7.5,
    },
    title: {
      fr: 'Pose une addition',
      es: 'Resuelve una suma en columnas',
    },
    summary: {
      fr: 'Pose l’opération en colonnes et trouve le résultat chiffre par chiffre, avec les retenues.',
      es: 'Coloca la operación en columnas y encuentra el resultado cifra por cifra, con lo que se lleva.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
  {
    spec: {
      id: 'column-operation',
      operation: 'soustraction',
      a: 20.5,
      b: 8.25,
    },
    title: {
      fr: 'Pose une soustraction',
      es: 'Resuelve una resta en columnas',
    },
    summary: {
      fr: 'Pose l’opération en colonnes et trouve le résultat chiffre par chiffre, avec les retenues.',
      es: 'Coloca la operación en columnas y encuentra el resultado cifra por cifra, con lo que se lleva.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
]
