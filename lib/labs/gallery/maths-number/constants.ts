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
  {
    spec: {
      id: 'number-line',
      min: 0,
      max: 2,
      step: 0.1,
      labelEvery: 10,
      targets: [0.5, 1.3, 0.9, 1.8],
    },
    title: {
      fr: 'Place les décimaux sur la droite',
      es: 'Coloca los decimales en la recta',
    },
    summary: {
      fr: 'Compte les graduations et pose le repère sur le nombre demandé.',
      es: 'Cuenta las marcas y pon la marca en el número pedido.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
  {
    spec: {
      id: 'number-line',
      min: 0,
      max: 3,
      step: 0.25,
      labelEvery: 4,
      targets: [0.75, 1.5, 2.25, 1.25, 2.75],
    },
    title: {
      fr: 'Les quarts sur la droite graduée',
      es: 'Los cuartos en la recta numérica',
    },
    summary: {
      fr: 'Chaque graduation vaut un quart : place les fractions et leurs écritures décimales.',
      es: 'Cada marca vale un cuarto: coloca las fracciones y sus escrituras decimales.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: { id: 'number-line', min: 0, max: 1, step: 0.1 },
    title: { fr: 'Zoome entre deux nombres', es: 'Haz zoom entre dos números' },
    summary: {
      fr: 'Coupe un intervalle en dix, encore et encore : il y a toujours un nombre entre deux nombres.',
      es: 'Corta un intervalo en diez, una y otra vez: siempre hay un número entre dos números.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'decimal-grid', mode: 'decimal' },
    title: {
      fr: 'Le carré des centièmes',
      es: 'El cuadrado de los centésimos',
    },
    summary: {
      fr: 'Colorie des cases et lis la fraction, les dixièmes, les centièmes et le nombre décimal.',
      es: 'Colorea casillas y lee la fracción, los décimos, los centésimos y el número decimal.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'decimal-grid', mode: 'pourcentage' },
    title: {
      fr: 'Les pourcentages en cases',
      es: 'Los porcentajes en casillas',
    },
    summary: {
      fr: 'Un pourcentage, c’est un nombre de cases sur 100 : colorie et lis-le de trois façons.',
      es: 'Un porcentaje es un número de casillas de 100: colorea y léelo de tres maneras.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
]
