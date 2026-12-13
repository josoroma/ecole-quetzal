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
  {
    spec: { id: 'division', dividend: 395, divisor: 6 },
    title: {
      fr: 'Pose 395 ÷ 6',
      es: 'Resuelve 395 ÷ 6',
    },
    summary: {
      fr: 'Pose la division avec la potence et trouve le quotient chiffre par chiffre, jusqu’au reste.',
      es: 'Coloca la división en la caja y encuentra el cociente cifra por cifra, hasta el residuo.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
  {
    spec: { id: 'division', dividend: 27, divisor: 4, decimals: 2 },
    title: {
      fr: 'Un quotient décimal : 27 ÷ 4',
      es: 'Un cociente decimal: 27 ÷ 4',
    },
    summary: {
      fr: 'Continue la division après la virgule jusqu’à un reste nul.',
      es: 'Sigue la división después de la coma hasta que el residuo sea cero.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'proportion', scenario: 'recette' },
    title: {
      fr: 'Adapte une recette',
      es: 'Adapta una receta',
    },
    summary: {
      fr: 'Change le nombre de personnes : la farine change dans la même proportion.',
      es: 'Cambia el número de personas: la harina cambia en la misma proporción.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
  {
    spec: { id: 'proportion', scenario: 'prix' },
    title: {
      fr: 'Le prix des cahiers',
      es: 'El precio de los cuadernos',
    },
    summary: {
      fr: 'Trouve le prix en passant par l’unité, sur un tableau et une double droite graduée.',
      es: 'Encuentra el precio pasando por la unidad, en una tabla y una recta numérica doble.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: { id: 'proportion', scenario: 'vitesse' },
    title: {
      fr: 'Vitesse constante',
      es: 'Velocidad constante',
    },
    summary: {
      fr: 'Relie la durée et la distance parcourue à vitesse constante.',
      es: 'Relaciona la duración y la distancia recorrida a velocidad constante.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: { id: 'proportion', scenario: 'echelle' },
    title: {
      fr: 'Lire une carte',
      es: 'Leer un mapa',
    },
    summary: {
      fr: 'Passe de la distance sur la carte à la distance réelle avec l’échelle.',
      es: 'Pasa de la distancia en el mapa a la distancia real con la escala.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: { id: 'proportion', scenario: 'pourcentage' },
    title: {
      fr: 'Un pourcentage',
      es: 'Un porcentaje',
    },
    summary: {
      fr: 'Calcule une réduction de 25 % sur différents prix.',
      es: 'Calcula un descuento del 25 % sobre distintos precios.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
]
