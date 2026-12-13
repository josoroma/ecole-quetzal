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
  {
    spec: {
      id: 'shape-explorer',
      family: 'triangles',
    },
    title: {
      fr: 'Nomme le triangle',
      es: 'Nombra el triángulo',
    },
    summary: {
      fr: 'Déplace les trois sommets : le laboratoire nomme le triangle et marque les côtés égaux et l’angle droit.',
      es: 'Mueve los tres vértices: el laboratorio nombra el triángulo y marca los lados iguales y el ángulo recto.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'shape-explorer',
      family: 'quadrilateres',
    },
    title: {
      fr: 'Carré, rectangle ou losange ?',
      es: '¿Cuadrado, rectángulo o rombo?',
    },
    summary: {
      fr: 'Déplace les quatre sommets : côtés parallèles, côtés égaux, angles droits. Un carré est un rectangle particulier.',
      es: 'Mueve los cuatro vértices: lados paralelos, lados iguales, ángulos rectos. Un cuadrado es un rectángulo particular.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'shape-explorer',
      family: 'cercle',
    },
    title: {
      fr: 'Rayon, diamètre et corde',
      es: 'Radio, diámetro y cuerda',
    },
    summary: {
      fr: 'Déplace A et B sur un cercle : compare le rayon, le diamètre et la corde.',
      es: 'Mueve A y B sobre una circunferencia: compara el radio, el diámetro y la cuerda.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'symmetry',
      axis: 'vertical',
    },
    title: {
      fr: 'Complète le reflet',
      es: 'Completa el reflejo',
    },
    summary: {
      fr: 'Une figure d’un côté de l’axe : colorie son reflet de l’autre côté, puis plie le papier pour vérifier.',
      es: 'Una figura a un lado del eje: colorea su reflejo al otro lado y dobla el papel para comprobar.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'symmetry',
      axis: 'horizontal',
    },
    title: {
      fr: 'Axe horizontal',
      es: 'Eje horizontal',
    },
    summary: {
      fr: 'Un axe couché : le reflet est de l’autre côté, dans la même colonne. Plie pour vérifier.',
      es: 'Un eje horizontal: el reflejo está al otro lado, en la misma columna. Dobla para comprobar.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'symmetry',
      axis: 'oblique',
    },
    title: {
      fr: 'Axe penché',
      es: 'Eje inclinado',
    },
    summary: {
      fr: 'Avec un axe en diagonale, cherche la case d’en face, à la même distance de l’axe.',
      es: 'Con un eje en diagonal, busca la casilla de enfrente, a la misma distancia del eje.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
]
