import type { L10n } from '@/lib/i18n/types'
import type {
  Planet,
  PlanetId,
  SkyPoint,
  SolarMission,
  SolarSpeed,
  SolarView,
} from '@/lib/labs/solar-system/types'

export const ORBITS_SIZE = 360
export const ORBITS_VIEW_BOX = '0 0 360 360'
export const ORBITS_CENTRE = 180
export const SUN_RADIUS = 13

export const SIZES_WIDTH = 360
export const SIZES_HEIGHT = 192
export const SIZES_VIEW_BOX = '0 0 360 192'
/** Radius of the Earth in the size view; every other body follows from it. */
export const SIZE_UNIT = 3.6
/** The Sun is 109 times as wide as the Earth. */
export const SUN_WIDTH = 109
/** How much of the Sun shows at the left of the size view. */
export const SUN_DEPTH = 18
/** Saturn's bright rings, from their inner to their outer edge, in radii of the planet. */
export const RING_INNER = 1.24
export const RING_OUTER = 2.27
/** How open the rings look: height over width. */
export const RING_TILT = 0.28
/** Gap between a body and its name. */
export const SIZE_LABEL_GAP = 16

/** Longest step taken at once, so that a hidden tab does not make the planets jump. */
export const MAX_STEP_SECONDS = 0.1

/** Earth years that go by in one second. */
export const SPEED_RATES: Record<SolarSpeed, number> = {
  pause: 0,
  lent: 1 / 12,
  normal: 1 / 4,
  rapide: 1,
}

export const SOLAR_SPEEDS: readonly SolarSpeed[] = [
  'pause',
  'lent',
  'normal',
  'rapide',
]

export const SOLAR_VIEWS: readonly SolarView[] = ['orbites', 'tailles']

/**
 * The eight planets, from the Sun outwards. `period` uses the rounded lengths
 * of the cards, so that Jupiter ends a turn when the counter shows 12 years.
 */
export const PLANETS: Planet[] = [
  {
    id: 'mercure',
    name: { fr: 'Mercure', es: 'Mercurio' },
    full: { fr: 'Mercure', es: 'Mercurio' },
    kind: 'rocheuse',
    period: 88 / 365,
    year: { fr: '88 jours', es: '88 días' },
    moons: 0,
    diameter: 0.383,
    width: 0.4,
    orbit: 24,
    radius: 3.5,
    start: 20,
    tone: 'fill-stone',
  },
  {
    id: 'venus',
    name: { fr: 'Vénus', es: 'Venus' },
    full: { fr: 'Vénus', es: 'Venus' },
    kind: 'rocheuse',
    period: 225 / 365,
    year: { fr: '225 jours', es: '225 días' },
    moons: 0,
    diameter: 0.949,
    width: 0.95,
    orbit: 37,
    radius: 5,
    start: 140,
    tone: 'fill-warn',
  },
  {
    id: 'terre',
    name: { fr: 'Terre', es: 'Tierra' },
    full: { fr: 'la Terre', es: 'la Tierra' },
    kind: 'rocheuse',
    period: 1,
    year: { fr: '365 jours', es: '365 días' },
    moons: 1,
    diameter: 1,
    width: 1,
    orbit: 52,
    radius: 5.5,
    start: 250,
    tone: 'fill-water',
  },
  {
    id: 'mars',
    name: { fr: 'Mars', es: 'Marte' },
    full: { fr: 'Mars', es: 'Marte' },
    kind: 'rocheuse',
    period: 687 / 365,
    year: { fr: '687 jours', es: '687 días' },
    moons: 2,
    diameter: 0.532,
    width: 0.5,
    orbit: 66,
    radius: 4.5,
    start: 60,
    tone: 'fill-ruby',
  },
  {
    id: 'jupiter',
    name: { fr: 'Jupiter', es: 'Júpiter' },
    full: { fr: 'Jupiter', es: 'Júpiter' },
    kind: 'gazeuse',
    period: 12,
    year: { fr: '≈ 12 ans', es: '≈ 12 años' },
    moons: null,
    diameter: 11.21,
    width: 11,
    orbit: 89,
    radius: 11,
    start: 310,
    tone: 'fill-soil',
  },
  {
    id: 'saturne',
    name: { fr: 'Saturne', es: 'Saturno' },
    full: { fr: 'Saturne', es: 'Saturno' },
    kind: 'gazeuse',
    period: 29,
    year: { fr: '≈ 29 ans', es: '≈ 29 años' },
    moons: null,
    diameter: 9.45,
    width: 9.5,
    orbit: 115,
    radius: 9,
    start: 190,
    tone: 'fill-sun/80',
  },
  {
    id: 'uranus',
    name: { fr: 'Uranus', es: 'Urano' },
    full: { fr: 'Uranus', es: 'Urano' },
    kind: 'glaces',
    period: 84,
    year: { fr: '84 ans', es: '84 años' },
    moons: null,
    diameter: 4.01,
    width: 4,
    orbit: 139,
    radius: 7,
    start: 100,
    tone: 'fill-jade',
  },
  {
    id: 'neptune',
    name: { fr: 'Neptune', es: 'Neptuno' },
    full: { fr: 'Neptune', es: 'Neptuno' },
    kind: 'glaces',
    period: 165,
    year: { fr: '165 ans', es: '165 años' },
    moons: null,
    diameter: 3.88,
    width: 3.9,
    orbit: 158,
    radius: 7,
    start: 0,
    tone: 'fill-maths',
  },
]

/** Where each body sits in the size view: rocky planets above, giants below. */
export const SIZE_SPOTS: Record<PlanetId, SkyPoint> = {
  mercure: { x: 80, y: 24 },
  venus: { x: 150, y: 24 },
  terre: { x: 220, y: 24 },
  mars: { x: 290, y: 24 },
  jupiter: { x: 70, y: 120 },
  saturne: { x: 196, y: 120 },
  uranus: { x: 296, y: 120 },
  neptune: { x: 332, y: 120 },
}

/** The name buttons, in alphabetical order so that they do not give the answer away. */
export const CHIP_ORDER: PlanetId[] = [
  'jupiter',
  'mars',
  'mercure',
  'neptune',
  'saturne',
  'terre',
  'uranus',
  'venus',
]

export const PLANET_RANKS: Record<'fr' | 'es', string[]> = {
  fr: ['1re', '2e', '3e', '4e', '5e', '6e', '7e', '8e'],
  es: ['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º', '8.º'],
}

export const SOLAR_MISSIONS: SolarMission[] = [
  {
    id: 'order',
    targets: [
      'mercure',
      'venus',
      'terre',
      'mars',
      'jupiter',
      'saturne',
      'uranus',
      'neptune',
    ],
    isOrdered: true,
    text: {
      fr: 'Range les huit planètes : touche leurs noms dans l’ordre, de la plus proche du Soleil à la plus éloignée.',
      es: 'Ordena los ocho planetas: toca sus nombres en orden, del más cercano al Sol al más lejano.',
    },
    done: {
      fr: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune : les huit planètes sont dans l’ordre.',
      es: 'Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno: los ocho planetas están en orden.',
    },
    hint: {
      fr: '{name} ne vient pas maintenant. Touche les planètes du dessin, en partant du Soleil, pour lire leur nom.',
      es: '{name} no va ahora. Toca los planetas del dibujo, empezando por el Sol, para leer su nombre.',
    },
  },
  {
    id: 'year-88',
    targets: ['mercure'],
    isOrdered: false,
    text: {
      fr: 'Quelle planète fait le tour du Soleil en 88 jours ? Touche son nom.',
      es: '¿Qué planeta da la vuelta al Sol en 88 días? Toca su nombre.',
    },
    done: {
      fr: 'Mercure fait le tour du Soleil en 88 jours. Elle est la plus proche du Soleil : son année est la plus courte.',
      es: 'Mercurio da la vuelta al Sol en 88 días. Es el más cercano al Sol: su año es el más corto.',
    },
    hint: {
      fr: 'L’année de {name} dure {year}. Une année courte, c’est un petit tour : cherche plus près du Soleil.',
      es: 'El año de {name} dura {year}. Un año corto es una vuelta pequeña: busca más cerca del Sol.',
    },
  },
  {
    id: 'rocky',
    targets: ['mercure', 'venus', 'terre', 'mars'],
    isOrdered: false,
    text: {
      fr: 'Touche le nom des quatre planètes rocheuses.',
      es: 'Toca el nombre de los cuatro planetas rocosos.',
    },
    done: {
      fr: 'Mercure, Vénus, la Terre et Mars sont rocheuses : elles ont un sol solide. Ce sont les quatre plus proches du Soleil.',
      es: 'Mercurio, Venus, la Tierra y Marte son rocosos: tienen un suelo sólido. Son los cuatro más cercanos al Sol.',
    },
    hint: {
      fr: '{name} est une planète géante, sans sol solide. Les planètes rocheuses sont plus petites : compare-les dans la vue « Tailles ».',
      es: '{name} es un planeta gigante, sin suelo sólido. Los planetas rocosos son más pequeños: compáralos en la vista «Tamaños».',
    },
  },
  {
    id: 'biggest',
    targets: ['jupiter'],
    isOrdered: false,
    text: {
      fr: 'Quelle est la plus grosse planète ? Touche son nom.',
      es: '¿Cuál es el planeta más grande? Toca su nombre.',
    },
    done: {
      fr: 'Jupiter est la plus grosse planète : elle est environ 11 fois plus large que la Terre.',
      es: 'Júpiter es el planeta más grande: es unas 11 veces más ancho que la Tierra.',
    },
    hint: {
      fr: '{name} n’est pas la plus grosse. Passe à la vue « Tailles » : laquelle prend le plus de place ?',
      es: '{name} no es el más grande. Pasa a la vista «Tamaños»: ¿cuál ocupa más lugar?',
    },
  },
  {
    id: 'no-moon',
    targets: ['mercure', 'venus'],
    isOrdered: false,
    text: {
      fr: 'Deux planètes n’ont aucune lune. Touche leurs noms.',
      es: 'Dos planetas no tienen ninguna luna. Toca sus nombres.',
    },
    done: {
      fr: 'Mercure et Vénus n’ont aucune lune. La Terre en a une, Mars en a deux.',
      es: 'Mercurio y Venus no tienen ninguna luna. La Tierra tiene una y Marte tiene dos.',
    },
    hint: {
      fr: '{name} a au moins une lune. Lis la ligne « Lunes » dans la fiche de chaque planète.',
      es: '{name} tiene al menos una luna. Lee la línea «Lunas» en la ficha de cada planeta.',
    },
  },
  {
    id: 'year-165',
    targets: ['neptune'],
    isOrdered: false,
    text: {
      fr: 'Quelle planète met 165 ans à faire le tour du Soleil ? Touche son nom.',
      es: '¿Qué planeta tarda 165 años en dar la vuelta al Sol? Toca su nombre.',
    },
    done: {
      fr: 'Neptune met 165 ans à faire un seul tour. C’est la planète la plus éloignée du Soleil.',
      es: 'Neptuno tarda 165 años en dar una sola vuelta. Es el planeta más lejano del Sol.',
    },
    hint: {
      fr: 'L’année de {name} dure {year}. Une année très longue, c’est un très grand tour : cherche plus loin du Soleil.',
      es: 'El año de {name} dura {year}. Un año muy largo es una vuelta muy grande: busca más lejos del Sol.',
    },
  },
  {
    id: 'giants',
    targets: ['jupiter', 'saturne', 'uranus', 'neptune'],
    isOrdered: true,
    text: {
      fr: 'Range les quatre planètes géantes : touche leurs noms, de la plus grosse à la plus petite.',
      es: 'Ordena los cuatro planetas gigantes: toca sus nombres, del más grande al más pequeño.',
    },
    done: {
      fr: 'Jupiter, Saturne, Uranus, Neptune : les géantes sont rangées de la plus grosse à la plus petite.',
      es: 'Júpiter, Saturno, Urano, Neptuno: los gigantes están ordenados del más grande al más pequeño.',
    },
    hint: {
      fr: '{name} ne vient pas maintenant. Compare les tailles dans la vue « Tailles ».',
      es: '{name} no va ahora. Compara los tamaños en la vista «Tamaños».',
    },
  },
]

export const SOLAR_SYSTEM_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  view: { fr: 'Vue', es: 'Vista' },
  orbites: { fr: 'Orbites', es: 'Órbitas' },
  tailles: { fr: 'Tailles', es: 'Tamaños' },
  speed: { fr: 'Vitesse', es: 'Velocidad' },
  pause: { fr: 'Pause', es: 'Pausa' },
  lent: { fr: 'Lent', es: 'Lento' },
  normal: { fr: 'Normal', es: 'Normal' },
  rapide: { fr: 'Rapide', es: 'Rápido' },
  names: { fr: 'Noms des planètes', es: 'Nombres de los planetas' },
  sun: { fr: 'Soleil', es: 'Sol' },
  yearOne: { fr: '{n} an', es: '{n} año' },
  yearMany: { fr: '{n} ans', es: '{n} años' },
  planet: { fr: 'Planète', es: 'Planeta' },
  rank: { fr: 'Place depuis le Soleil', es: 'Lugar desde el Sol' },
  kind: { fr: 'Type', es: 'Tipo' },
  rocheuse: { fr: 'rocheuse', es: 'rocoso' },
  gazeuse: { fr: 'gazeuse', es: 'gaseoso' },
  ice: { fr: 'géante de glaces', es: 'gigante de hielo' },
  touch: { fr: 'Touche une planète', es: 'Toca un planeta' },
  rockyHint: { fr: 'sol solide', es: 'suelo sólido' },
  gasHint: {
    fr: 'géante, sans sol solide',
    es: 'gigante, sin suelo sólido',
  },
  iceHint: {
    fr: 'géante, dite aussi « de glaces »',
    es: 'gigante, también llamado «de hielo»',
  },
  year: { fr: 'Durée de son année', es: 'Duración de su año' },
  yearHint: { fr: 'un tour du Soleil', es: 'una vuelta al Sol' },
  moons: { fr: 'Lunes', es: 'Lunas' },
  moonsNone: { fr: 'aucune lune', es: 'ninguna luna' },
  moonsMany: { fr: 'beaucoup', es: 'muchas' },
  moonsManyHint: {
    fr: 'on en découvre encore',
    es: 'aún se descubren más',
  },
  width: { fr: 'Largeur (Terre = 1)', es: 'Ancho (Tierra = 1)' },
  readOrbits: {
    fr: 'Touche une planète pour lire sa fiche. Plus une planète est loin du Soleil, plus son tour est long. Les tailles et les distances ne sont pas à l’échelle ; les durées des tours le sont. Le compteur avance d’un an à chaque tour de la Terre.',
    es: 'Toca un planeta para leer su ficha. Cuanto más lejos del Sol está un planeta, más larga es su vuelta. Los tamaños y las distancias no están a escala; las duraciones de las vueltas sí. El contador avanza un año con cada vuelta de la Tierra.',
  },
  readSizes: {
    fr: 'Ici, les tailles sont à l’échelle, mais pas les distances. Le bord jaune, à gauche, est un morceau du Soleil : il est 109 fois plus large que la Terre.',
    es: 'Aquí los tamaños están a escala, pero no las distancias. El borde amarillo, a la izquierda, es un pedazo del Sol: es 109 veces más ancho que la Tierra.',
  },
} satisfies Record<string, L10n>
