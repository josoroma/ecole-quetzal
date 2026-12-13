import type { L10n } from '@/lib/i18n/types'
import type {
  CircleMission,
  Point,
  QuadFamily,
  QuadMission,
  QuadName,
  TriangleMission,
  TriangleName,
} from '@/lib/labs/shape-explorer/types'

/** The grid has 8 squares a side, so 9 points a side for the vertices. */
export const GRID_STEPS = 8
export const GRID_STEP = 36
export const GRID_MARGIN = 26
export const SHAPE_SIZE = { width: 340, height: 340 }
export const HANDLE_RADIUS = 9
/** How close a finger must land to take a point. Also the radius of its touch area. */
export const HANDLE_GRAB_RADIUS = 24
export const LETTER_OFFSET = 18
export const LENGTH_OFFSET = 15
/** Letters and lengths stay this far from the edge of the drawing. */
export const LABEL_PADDING = 10
export const TICK_HALF = 6
export const TICK_GAP = 5
export const RIGHT_MARK_SIZE = 11

/** On the grid, lengths and angles are compared exactly, up to rounding in the machine. */
export const EXACT = 1e-9
/**
 * No triangle with its three vertices on a square grid is exactly equilateral.
 * The lab accepts three sides that differ by less than 1 % and says so.
 */
export const EQUILATERAL_TOLERANCE = 0.01

export const CIRCLE_CENTRE: Point = { x: 4, y: 4 }
export const MIN_RADIUS = 1
export const MAX_RADIUS = 4
export const CHORD_STEP = 5
export const CHORD_MIN = 10
export const CHORD_MAX = 350

export const SHAPE_LETTERS = ['A', 'B', 'C', 'D']
export const CIRCLE_LETTERS = ['A', 'B']

/** Three different lengths and no right angle. */
export const TRIANGLE_START: Point[] = [
  { x: 1, y: 6 },
  { x: 6, y: 7 },
  { x: 3, y: 2 },
]

export const TRIANGLE_ISOSCELES_START: Point[] = [
  { x: 2, y: 6 },
  { x: 6, y: 6 },
  { x: 4, y: 2 },
]

/** No parallel sides, no equal sides, no right angle. */
export const QUAD_START: Point[] = [
  { x: 1, y: 3 },
  { x: 5, y: 1 },
  { x: 7, y: 4 },
  { x: 2, y: 7 },
]

export const CIRCLE_START: { a: Point; chord: number } = {
  a: { x: 6, y: 5 },
  chord: 100,
}

export const TRIANGLE_MISSIONS: TriangleMission[] = [
  {
    id: 'isocele',
    sides: 'isocele',
    text: {
      fr: 'Fais un triangle isocèle : deux côtés de même longueur.',
      es: 'Haz un triángulo isósceles: dos lados de la misma longitud.',
    },
  },
  {
    id: 'rectangle',
    isRight: true,
    text: {
      fr: 'Fais un triangle rectangle : un de ses angles est droit.',
      es: 'Haz un triángulo rectángulo: uno de sus ángulos es recto.',
    },
  },
  {
    id: 'rectangle-isocele',
    sides: 'isocele',
    isRight: true,
    text: {
      fr: 'Fais un triangle à la fois rectangle et isocèle.',
      es: 'Haz un triángulo a la vez rectángulo e isósceles.',
    },
  },
  {
    id: 'quelconque',
    sides: 'quelconque',
    isRight: false,
    start: TRIANGLE_ISOSCELES_START,
    text: {
      fr: 'Change ce triangle isocèle en triangle quelconque : trois longueurs différentes, aucun angle droit.',
      es: 'Cambia este triángulo isósceles en un triángulo escaleno: tres longitudes distintas, ningún ángulo recto.',
    },
  },
  {
    id: 'isocele-penche',
    sides: 'isocele',
    tilt: 'sides',
    text: {
      fr: 'Fais un triangle isocèle dont aucun côté ne suit une ligne du quadrillage.',
      es: 'Haz un triángulo isósceles sin ningún lado sobre una línea de la cuadrícula.',
    },
  },
  {
    id: 'rectangle-penche',
    isRight: true,
    tilt: 'legs',
    text: {
      fr: 'Fais un triangle rectangle penché : les deux côtés de l’angle droit ne suivent pas le quadrillage.',
      es: 'Haz un triángulo rectángulo inclinado: los dos lados del ángulo recto no siguen la cuadrícula.',
    },
  },
  {
    id: 'equilateral',
    sides: 'equilateral',
    text: {
      fr: 'Fais un triangle presque équilatéral : 8 carreaux de base, 7 de haut.',
      es: 'Haz un triángulo casi equilátero: 8 cuadros de base, 7 de alto.',
    },
  },
]

export const QUAD_MISSIONS: QuadMission[] = [
  {
    id: 'rectangle',
    family: 'rectangle',
    text: {
      fr: 'Fais un rectangle : quatre angles droits.',
      es: 'Haz un rectángulo: cuatro ángulos rectos.',
    },
  },
  {
    id: 'carre',
    family: 'carre',
    text: {
      fr: 'Fais un carré : quatre angles droits et quatre côtés égaux.',
      es: 'Haz un cuadrado: cuatro ángulos rectos y cuatro lados iguales.',
    },
  },
  {
    id: 'parallelogramme',
    family: 'parallelogramme',
    isStrict: true,
    text: {
      fr: 'Fais un parallélogramme qui n’est ni un rectangle ni un losange.',
      es: 'Haz un paralelogramo que no sea ni un rectángulo ni un rombo.',
    },
  },
  {
    id: 'losange',
    family: 'losange',
    isStrict: true,
    text: {
      fr: 'Fais un losange qui n’est pas un carré : quatre côtés égaux, aucun angle droit.',
      es: 'Haz un rombo que no sea un cuadrado: cuatro lados iguales, ningún ángulo recto.',
    },
  },
  {
    id: 'trapeze',
    family: 'trapeze',
    isStrict: true,
    text: {
      fr: 'Fais un trapèze : deux côtés parallèles, et les deux autres non.',
      es: 'Haz un trapecio: dos lados paralelos, y los otros dos no.',
    },
  },
  {
    id: 'carre-penche',
    family: 'carre',
    isTilted: true,
    text: {
      fr: 'Fais un carré penché : aucun côté ne suit une ligne du quadrillage.',
      es: 'Haz un cuadrado inclinado: ningún lado sigue una línea de la cuadrícula.',
    },
  },
  {
    id: 'rectangle-penche',
    family: 'rectangle',
    isStrict: true,
    isTilted: true,
    text: {
      fr: 'Fais un rectangle penché qui n’est pas un carré.',
      es: 'Haz un rectángulo inclinado que no sea un cuadrado.',
    },
  },
]

/** `chord` is the angle AOB: 180° puts B opposite A, 60° makes the chord as long as the radius. */
export const CIRCLE_MISSIONS: CircleMission[] = [
  {
    id: 'rayon',
    radius: 3,
    text: {
      fr: 'Déplace A pour faire un cercle de rayon 3 carreaux.',
      es: 'Mueve A para hacer una circunferencia de radio 3 cuadros.',
    },
    done: {
      fr: 'Le rayon [OA] mesure 3 carreaux. Le diamètre mesure le double : 6 carreaux.',
      es: 'El radio OA mide 3 cuadros. El diámetro mide el doble: 6 cuadros.',
    },
  },
  {
    id: 'diametre',
    radius: 2,
    text: {
      fr: 'Fais un cercle de diamètre 4 carreaux.',
      es: 'Haz una circunferencia de diámetro 4 cuadros.',
    },
    done: {
      fr: 'Diamètre 4 carreaux, donc rayon 2 carreaux : le rayon est la moitié du diamètre.',
      es: 'Diámetro 4 cuadros, así que radio 2 cuadros: el radio es la mitad del diámetro.',
    },
  },
  {
    id: 'corde-diametre',
    chord: 180,
    text: {
      fr: 'Déplace B sur le cercle pour que la corde [AB] passe par le centre O.',
      es: 'Mueve B sobre la circunferencia para que la cuerda AB pase por el centro O.',
    },
    done: {
      fr: 'La corde [AB] passe par le centre : c’est un diamètre, la plus longue des cordes.',
      es: 'La cuerda AB pasa por el centro: es un diámetro, la más larga de las cuerdas.',
    },
  },
  {
    id: 'corde-rayon',
    chord: 60,
    text: {
      fr: 'Fais une corde [AB] aussi longue que le rayon.',
      es: 'Haz una cuerda AB tan larga como el radio.',
    },
    done: {
      fr: 'La corde [AB] mesure autant que le rayon : le triangle OAB a trois côtés égaux.',
      es: 'La cuerda AB mide lo mismo que el radio: el triángulo OAB tiene tres lados iguales.',
    },
  },
  {
    id: 'diametre-corde',
    radius: 3,
    chord: 180,
    text: {
      fr: 'Fais un cercle de diamètre 6 carreaux, avec B en face de A.',
      es: 'Haz una circunferencia de diámetro 6 cuadros, con B frente a A.',
    },
    done: {
      fr: '[AB] est un diamètre de 6 carreaux : deux rayons de 3 carreaux bout à bout.',
      es: 'AB es un diámetro de 6 cuadros: dos radios de 3 cuadros, uno tras otro.',
    },
  },
]

/** The names a mission accepts: a square is also a rectangle, a rhombus and a parallelogram. */
export const QUAD_FAMILIES: Record<QuadFamily, QuadName[]> = {
  carre: ['carre'],
  rectangle: ['rectangle', 'carre'],
  losange: ['losange', 'carre'],
  parallelogramme: ['parallelogramme', 'rectangle', 'losange', 'carre'],
  trapeze: ['trapeze'],
}

export const TRIANGLE_NAMES: Record<
  TriangleName,
  { name: L10n; reading: L10n }
> = {
  quelconque: {
    name: { fr: 'quelconque', es: 'escaleno' },
    reading: {
      fr: 'Un triangle quelconque n’a ni côtés égaux ni angle droit. Les nombres donnent les longueurs en carreaux.',
      es: 'Un triángulo escaleno no tiene lados iguales. Este tampoco tiene ángulo recto. Los números dan las longitudes en cuadros.',
    },
  },
  isocele: {
    name: { fr: 'isocèle', es: 'isósceles' },
    reading: {
      fr: 'Un triangle isocèle a deux côtés de même longueur. Les petits traits marquent les côtés égaux.',
      es: 'Un triángulo isósceles tiene dos lados de la misma longitud. Las rayitas marcan los lados iguales.',
    },
  },
  equilateral: {
    name: { fr: 'équilatéral', es: 'equilátero' },
    reading: {
      fr: 'Un triangle équilatéral a trois côtés égaux. Avec des sommets sur un quadrillage, on s’en approche sans y arriver : ici, les côtés diffèrent de moins de 1 %.',
      es: 'Un triángulo equilátero tiene tres lados iguales. Con los vértices sobre una cuadrícula, uno se acerca sin llegar: aquí, los lados difieren en menos del 1 %.',
    },
  },
  rectangle: {
    name: { fr: 'rectangle', es: 'rectángulo' },
    reading: {
      fr: 'Un triangle rectangle a un angle droit. Le petit carré le marque.',
      es: 'Un triángulo rectángulo tiene un ángulo recto. El cuadrado pequeño lo marca.',
    },
  },
  'rectangle-isocele': {
    name: { fr: 'rectangle isocèle', es: 'rectángulo isósceles' },
    reading: {
      fr: 'Ce triangle est rectangle (un angle droit) et isocèle (deux côtés égaux). Les deux côtés égaux sont ceux de l’angle droit.',
      es: 'Este triángulo es rectángulo (un ángulo recto) e isósceles (dos lados iguales). Los dos lados iguales son los del ángulo recto.',
    },
  },
  aplati: {
    name: { fr: 'points alignés', es: 'puntos alineados' },
    reading: {
      fr: 'Les trois points sont alignés : il n’y a plus de triangle. Déplace un sommet.',
      es: 'Los tres puntos están alineados: ya no hay triángulo. Mueve un vértice.',
    },
  },
}

export const QUAD_NAMES: Record<QuadName, { name: L10n; reading: L10n }> = {
  carre: {
    name: { fr: 'carré', es: 'cuadrado' },
    reading: {
      fr: 'Un carré a quatre angles droits et quatre côtés égaux. C’est un rectangle particulier et aussi un losange particulier.',
      es: 'Un cuadrado tiene cuatro ángulos rectos y cuatro lados iguales. Es un rectángulo particular y también un rombo particular.',
    },
  },
  rectangle: {
    name: { fr: 'rectangle', es: 'rectángulo' },
    reading: {
      fr: 'Un rectangle a quatre angles droits. Ses côtés opposés sont parallèles et de même longueur.',
      es: 'Un rectángulo tiene cuatro ángulos rectos. Sus lados opuestos son paralelos y de la misma longitud.',
    },
  },
  losange: {
    name: { fr: 'losange', es: 'rombo' },
    reading: {
      fr: 'Un losange a quatre côtés égaux. Ses côtés opposés sont parallèles.',
      es: 'Un rombo tiene cuatro lados iguales. Sus lados opuestos son paralelos.',
    },
  },
  parallelogramme: {
    name: { fr: 'parallélogramme', es: 'paralelogramo' },
    reading: {
      fr: 'Un parallélogramme a ses côtés opposés parallèles et de même longueur. Deux côtés de la même couleur sont parallèles.',
      es: 'Un paralelogramo tiene los lados opuestos paralelos y de la misma longitud. Dos lados del mismo color son paralelos.',
    },
  },
  trapeze: {
    name: { fr: 'trapèze', es: 'trapecio' },
    reading: {
      fr: 'Ce trapèze a deux côtés parallèles, de la même couleur. Les deux autres ne sont pas parallèles.',
      es: 'Este trapecio tiene dos lados paralelos, del mismo color. Los otros dos no son paralelos.',
    },
  },
  quelconque: {
    name: { fr: 'quelconque', es: 'cualquiera' },
    reading: {
      fr: 'Ce quadrilatère n’a pas de côtés parallèles : on dit qu’il est quelconque.',
      es: 'Este cuadrilátero no tiene lados paralelos: se dice que es un cuadrilátero cualquiera.',
    },
  },
  croise: {
    name: { fr: 'croisé', es: 'cruzado' },
    reading: {
      fr: 'Deux côtés se croisent. Déplace un sommet pour que les quatre côtés fassent le tour de la figure.',
      es: 'Dos lados se cruzan. Mueve un vértice para que los cuatro lados den la vuelta a la figura.',
    },
  },
  aplati: {
    name: { fr: 'sommets alignés', es: 'vértices alineados' },
    reading: {
      fr: 'Trois sommets sont alignés : la figure n’a plus quatre côtés. Déplace un sommet.',
      es: 'Tres vértices están alineados: la figura ya no tiene cuatro lados. Mueve un vértice.',
    },
  },
}

/** Full class names, so Tailwind sees them. */
export const SHAPE_TONES = {
  side: 'stroke-foreground/75',
  firstPair: 'stroke-water',
  secondPair: 'stroke-fire',
  firstSwatch: 'bg-water',
  secondSwatch: 'bg-fire',
  fill: 'fill-maths/15',
  brokenFill: 'fill-warn/25',
  radius: 'stroke-maths',
  radiusSwatch: 'bg-maths',
  diameter: 'stroke-fire/45',
  diameterSwatch: 'bg-fire/45',
  chord: 'stroke-leaf',
  chordSwatch: 'bg-leaf',
}

export const SHAPE_EXPLORER_TEXT = {
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  picker: {
    fr: 'Point que les boutons déplacent',
    es: 'Punto que mueven los botones',
  },
  handle: { fr: 'Point {letter}', es: 'Punto {letter}' },
  moveX: {
    fr: '{letter} : vers la gauche ou la droite',
    es: '{letter}: hacia la izquierda o la derecha',
  },
  moveY: {
    fr: '{letter} : vers le bas ou le haut',
    es: '{letter}: hacia abajo o hacia arriba',
  },
  turn: {
    fr: 'B : tourner sur le cercle',
    es: 'B: girar sobre la circunferencia',
  },
  side: { fr: '[{a}{b}]', es: '{a}{b}' },
  separator: { fr: ' ; ', es: '; ' },
  name: { fr: 'Nom', es: 'Nombre' },
  equalSides: { fr: 'Côtés égaux', es: 'Lados iguales' },
  rightAngle: { fr: 'Angle droit', es: 'Ángulo recto' },
  rightAngles: { fr: 'Angles droits', es: 'Ángulos rectos' },
  parallels: { fr: 'Côtés parallèles', es: 'Lados paralelos' },
  none: { fr: 'aucun', es: 'ninguno' },
  rightAt: { fr: 'en {letter}', es: 'en {letter}' },
  almost: {
    fr: 'à moins de 1 % près',
    es: 'con menos del 1 % de diferencia',
  },
  onePair: { fr: '1 paire', es: '1 par' },
  twoPairs: { fr: '2 paires', es: '2 pares' },
  and: { fr: ' et ', es: ' y ' },
  radius: { fr: 'Rayon [OA]', es: 'Radio OA' },
  diameter: { fr: 'Diamètre', es: 'Diámetro' },
  chord: { fr: 'Corde [AB]', es: 'Cuerda AB' },
  squares: { fr: 'carreaux', es: 'cuadros' },
  twice: { fr: '2 × le rayon', es: '2 × el radio' },
  isDiameter: { fr: 'c’est un diamètre', es: 'es un diámetro' },
  legendRadius: { fr: 'rayon', es: 'radio' },
  legendDiameter: { fr: 'diamètre', es: 'diámetro' },
  legendChord: { fr: 'corde', es: 'cuerda' },
  parallelLegend: { fr: '({a}) // ({b})', es: '{a} // {b}' },
  hintFlat: {
    fr: 'Les trois points sont alignés : déplace un sommet.',
    es: 'Los tres puntos están alineados: mueve un vértice.',
  },
  hintCrossed: {
    fr: 'Deux côtés se croisent : déplace un sommet.',
    es: 'Dos lados se cruzan: mueve un vértice.',
  },
  hintQuadFlat: {
    fr: 'Trois sommets sont alignés : déplace-en un.',
    es: 'Tres vértices están alineados: mueve uno.',
  },
  hintLengths: {
    fr: 'Longueurs pour l’instant : {lengths}.',
    es: 'Longitudes por ahora: {lengths}.',
  },
  hintNoRight: {
    fr: 'Aucun angle n’est droit pour l’instant.',
    es: 'Ningún ángulo es recto por ahora.',
  },
  hintStillEqual: {
    fr: 'Il reste des côtés égaux.',
    es: 'Todavía hay lados iguales.',
  },
  hintStillRight: {
    fr: 'Il reste un angle droit.',
    es: 'Todavía hay un ángulo recto.',
  },
  hintTilt: {
    fr: 'Il reste un côté posé sur une ligne du quadrillage.',
    es: 'Todavía hay un lado sobre una línea de la cuadrícula.',
  },
  hintLegs: {
    fr: 'L’angle droit suit encore les lignes du quadrillage.',
    es: 'El ángulo recto todavía sigue las líneas de la cuadrícula.',
  },
  hintRightCount: {
    fr: 'Angles droits pour l’instant : {count} sur 4.',
    es: 'Ángulos rectos por ahora: {count} de 4.',
  },
  hintSquareSides: {
    fr: 'C’est un rectangle : il manque quatre côtés égaux.',
    es: 'Es un rectángulo: faltan cuatro lados iguales.',
  },
  hintSquareAngles: {
    fr: 'C’est un losange : il manque les angles droits.',
    es: 'Es un rombo: faltan los ángulos rectos.',
  },
  hintParallelCount: {
    fr: 'Paires de côtés parallèles pour l’instant : {count} sur 2.',
    es: 'Pares de lados paralelos por ahora: {count} de 2.',
  },
  hintNoParallel: {
    fr: 'Aucun côté n’est parallèle à un autre pour l’instant.',
    es: 'Ningún lado es paralelo a otro por ahora.',
  },
  hintOnePair: {
    fr: 'Il y a deux paires de côtés parallèles : n’en garde qu’une.',
    es: 'Hay dos pares de lados paralelos: deja solo uno.',
  },
  hintStillSpecial: {
    fr: 'Pour l’instant, c’est un {name}.',
    es: 'Por ahora, es un {name}.',
  },
  hintRadius: {
    fr: 'Rayon pour l’instant : {radius} carreaux.',
    es: 'Radio por ahora: {radius} cuadros.',
  },
  hintThrough: {
    fr: 'La corde ne passe pas encore par O.',
    es: 'La cuerda todavía no pasa por O.',
  },
  hintChord: {
    fr: 'La corde mesure {chord} carreaux et le rayon {radius}.',
    es: 'La cuerda mide {chord} cuadros y el radio {radius}.',
  },
  triangleDone: {
    fr: 'C’est un triangle {name}.',
    es: 'Es un triángulo {name}.',
  },
  equalTwo: {
    fr: 'Les côtés {a} et {b} ont la même longueur.',
    es: 'Los lados {a} y {b} tienen la misma longitud.',
  },
  equalThree: {
    fr: 'Ses trois côtés mesurent {lengths} carreaux : presque la même longueur.',
    es: 'Sus tres lados miden {lengths} cuadros: casi la misma longitud.',
  },
  rightAtDone: {
    fr: 'L’angle en {letter} est droit.',
    es: 'El ángulo en {letter} es recto.',
  },
  quadDone: { fr: 'C’est un {name}.', es: 'Es un {name}.' },
  squareAsRectangle: {
    fr: 'C’est un carré : un rectangle particulier, dont les quatre côtés sont égaux.',
    es: 'Es un cuadrado: un rectángulo particular, con los cuatro lados iguales.',
  },
  readCircle: {
    fr: 'Tous les points du cercle sont à la même distance du centre O : le rayon. Une corde joint deux points du cercle. Un diamètre est une corde qui passe par le centre.',
    es: 'Todos los puntos de la circunferencia están a la misma distancia del centro O: el radio. Una cuerda une dos puntos de la circunferencia. Un diámetro es una cuerda que pasa por el centro.',
  },
  readDiameter: {
    fr: 'La corde [AB] passe par le centre O : c’est un diamètre. Il mesure deux rayons, et aucune corde n’est plus longue.',
    es: 'La cuerda AB pasa por el centro O: es un diámetro. Mide dos radios, y ninguna cuerda es más larga.',
  },
} satisfies Record<string, L10n>
