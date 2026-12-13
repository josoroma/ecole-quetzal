import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_NUMBER_GALLERY: LabGalleryItem[] = [
  {
    spec: { id: 'fraction-bars', mode: 'construire' },
    title: { fr: 'Les barres de fractions', es: 'Las barras de fracciones' },
    summary: {
      fr: 'Coupe l’unité en parts égales et colorie la fraction demandée.',
      es: 'Corta la unidad en partes iguales y colorea la fracción pedida.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'fraction-bars', mode: 'comparer' },
    title: { fr: 'Comparer deux fractions', es: 'Comparar dos fracciones' },
    summary: {
      fr: 'Deux barres, une même unité : laquelle colorie la plus grande longueur ?',
      es: 'Dos barras, una misma unidad: ¿cuál colorea la mayor longitud?',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'fraction-bars', mode: 'equivalentes' },
    title: { fr: 'Fractions égales', es: 'Fracciones iguales' },
    summary: {
      fr: 'Recoupe les parts et trouve une autre écriture du même nombre.',
      es: 'Vuelve a cortar las partes y encuentra otra escritura del mismo número.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'fraction-bars', mode: 'additionner' },
    title: { fr: 'Additionner des fractions', es: 'Sumar fracciones' },
    summary: {
      fr: 'Montre la somme de deux fractions qui ont le même dénominateur.',
      es: 'Muestra la suma de dos fracciones que tienen el mismo denominador.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'place-value',
      decimals: true,
      start: 47.5,
    },
    title: {
      fr: 'Le tableau de numération avec la virgule',
      es: 'La tabla de valor posicional con coma',
    },
    summary: {
      fr: 'Ajoute et retire des jetons dans le tableau de numération : dix jetons d’une colonne font un jeton de la colonne voisine.',
      es: 'Agrega y quita fichas en la tabla de valor posicional: diez fichas de una columna forman una ficha de la columna vecina.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'place-value',
      start: 3507200,
    },
    title: {
      fr: 'Change un chiffre et lis le nombre',
      es: 'Cambia una cifra y lee el número',
    },
    summary: {
      fr: 'Ajoute et retire des jetons dans le tableau de numération : dix jetons d’une colonne font un jeton de la colonne voisine.',
      es: 'Agrega y quita fichas en la tabla de valor posicional: diez fichas de una columna forman una ficha de la columna vecina.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
]
