import type { L10n } from '@/lib/i18n/types'
import type {
  AreaGridMode,
  GridCellTone,
  GridChallenge,
  GridCut,
  GridPoint,
  GridShape,
  GridShapeTone,
  GridStepperSpec,
} from '@/lib/labs/area-grid/types'

export const GRID_COLS = 12
export const GRID_ROWS = 8
/** Side of one square in drawing units. One square stands for 1 cm². */
export const GRID_CELL = 26
/** Room on the left for the length of the vertical side. */
export const GRID_LEFT = 36
/** Room above and on the right for a handle sitting on the edge of the grid. */
export const GRID_TOP = 26
export const GRID_BOTTOM = GRID_TOP + GRID_ROWS * GRID_CELL
export const GRID_VIEW_WIDTH = GRID_LEFT + GRID_COLS * GRID_CELL + 26
export const GRID_VIEW_HEIGHT = GRID_BOTTOM + 26

/** Side of the little square that marks the right angle of the triangle, in squares. */
export const GRID_RIGHT_ANGLE = 0.4

/** The little square of the legend, under the right end of the grid. */
export const GRID_LEGEND = {
  x: GRID_LEFT + GRID_COLS * GRID_CELL - 62,
  y: GRID_BOTTOM + 8,
  size: 11,
  textX: GRID_LEFT + GRID_COLS * GRID_CELL - 46,
  textY: GRID_BOTTOM + 18,
  text: '= 1 cm²',
}

/** The shape on screen when a challenge starts. No challenge accepts it as it is. */
export const GRID_STARTS: Record<AreaGridMode, GridShape> = {
  rectangle: { width: 3, height: 2, stem: 1, foot: 1 },
  triangle: { width: 3, height: 2, stem: 1, foot: 1 },
  compose: { width: 6, height: 5, stem: 2, foot: 2 },
}

export const GRID_CUTS: readonly GridCut[] = ['vertical', 'horizontal']

export const GRID_KEY_STEPS: Partial<Record<string, GridPoint>> = {
  ArrowRight: { x: 1, y: 0 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowUp: { x: 0, y: 1 },
  ArrowDown: { x: 0, y: -1 },
}

/** From one target to two, then to pairs of rectangles that share an area. */
export const RECTANGLE_CHALLENGES: GridChallenge[] = [
  { kind: 'area', area: 12 },
  { kind: 'area', area: 24 },
  { kind: 'perimeter', perimeter: 16 },
  { kind: 'twin', area: 12 },
  { kind: 'both', area: 20, perimeter: 18 },
  { kind: 'twin', area: 24 },
  { kind: 'both', area: 16, perimeter: 16 },
  { kind: 'both', area: 36, perimeter: 26 },
]

/** Whole areas first, then halves of an odd rectangle, then a fixed base. */
export const TRIANGLE_CHALLENGES: GridChallenge[] = [
  { kind: 'area', area: 6 },
  { kind: 'area', area: 10 },
  { kind: 'area', area: 7.5 },
  { kind: 'base', base: 8, area: 12 },
  { kind: 'area', area: 17.5 },
  { kind: 'base', base: 9, area: 18 },
]

export const COMPOSE_CHALLENGES: GridChallenge[] = [
  { kind: 'area', area: 20 },
  { kind: 'area', area: 31 },
  { kind: 'both', area: 24, perimeter: 22 },
  { kind: 'both', area: 30, perimeter: 26 },
]

export const GRID_CELL_STYLES: Record<GridCellTone, string> = {
  empty: 'fill-background',
  inside: 'fill-maths/25',
  row: 'fill-maths/55',
  frame: 'fill-maths/10',
  first: 'fill-maths/45',
  second: 'fill-sun/50',
}

/** The outline turns green as soon as the challenge is met, even under the finger. */
export const GRID_SHAPE_STYLES: Record<GridShapeTone, string> = {
  outline: 'fill-none stroke-maths stroke-[2.5px]',
  outlineMet: 'fill-none stroke-good stroke-[3px]',
  ghost: 'fill-none stroke-foreground/70 stroke-2',
  triangle: 'fill-maths/45 stroke-maths stroke-[2.5px]',
  triangleMet: 'fill-good/40 stroke-good stroke-[3px]',
  half: 'fill-sun/30 stroke-foreground/50 stroke-[1.5px]',
  corner: 'fill-none stroke-foreground/70 stroke-[1.5px]',
}

export const AREA_GRID_TEXT = {
  askRectangleArea: {
    fr: 'Construis un rectangle d’aire {area}.',
    es: 'Construye un rectángulo de área {area}.',
  },
  askRectanglePerimeter: {
    fr: 'Construis un rectangle de périmètre {perimeter}.',
    es: 'Construye un rectángulo de perímetro {perimeter}.',
  },
  askRectangleBoth: {
    fr: 'Construis un rectangle d’aire {area} et de périmètre {perimeter}.',
    es: 'Construye un rectángulo de área {area} y de perímetro {perimeter}.',
  },
  askRectangleTwin: {
    fr: 'Trouve deux rectangles d’aire {area} qui n’ont pas le même périmètre.',
    es: 'Encuentra dos rectángulos de área {area} que no tengan el mismo perímetro.',
  },
  askTriangleArea: {
    fr: 'Construis un triangle rectangle d’aire {area}.',
    es: 'Construye un triángulo rectángulo de área {area}.',
  },
  askTriangleBase: {
    fr: 'Construis un triangle rectangle de base {base} et d’aire {area}.',
    es: 'Construye un triángulo rectángulo de base {base} y de área {area}.',
  },
  askComposeArea: {
    fr: 'Construis une figure en L d’aire {area}.',
    es: 'Construye una figura en L de área {area}.',
  },
  askComposeBoth: {
    fr: 'Construis une figure en L d’aire {area} et de périmètre {perimeter}.',
    es: 'Construye una figura en L de área {area} y de perímetro {perimeter}.',
  },
  areaLow: {
    fr: 'Pour l’instant, l’aire est {area} : il manque {diff}.',
    es: 'Por ahora, el área es {area}: faltan {diff}.',
  },
  areaHigh: {
    fr: 'Pour l’instant, l’aire est {area} : c’est {diff} de trop.',
    es: 'Por ahora, el área es {area}: sobran {diff}.',
  },
  perimeterLow: {
    fr: 'Pour l’instant, le périmètre est {perimeter} : il manque {diff}.',
    es: 'Por ahora, el perímetro es {perimeter}: faltan {diff}.',
  },
  perimeterHigh: {
    fr: 'Pour l’instant, le périmètre est {perimeter} : c’est {diff} de trop.',
    es: 'Por ahora, el perímetro es {perimeter}: sobran {diff}.',
  },
  perimeterOff: {
    fr: 'L’aire est bonne, mais le périmètre est {perimeter}. Cherche d’autres côtés qui donnent la même aire.',
    es: 'El área está bien, pero el perímetro es {perimeter}. Busca otros lados que den la misma área.',
  },
  areaOff: {
    fr: 'Le périmètre est bon, mais l’aire est {area}. Ajoute 1 cm à un côté et enlève 1 cm à l’autre : le périmètre reste le même.',
    es: 'El perímetro está bien, pero el área es {area}. Suma 1 cm a un lado y quita 1 cm al otro: el perímetro no cambia.',
  },
  areaOffCompose: {
    fr: 'Le périmètre est bon, mais l’aire est {area}. Change la largeur du haut ou la hauteur du bas : le périmètre reste le même.',
    es: 'El perímetro está bien, pero el área es {area}. Cambia el ancho de arriba o el alto de abajo: el perímetro no cambia.',
  },
  baseOff: {
    fr: 'La base doit mesurer {base} : pour l’instant, elle mesure {width}.',
    es: 'La base debe medir {base}: por ahora mide {width}.',
  },
  release: {
    fr: 'C’est ça. Lâche le coin.',
    es: 'Eso es. Suelta la esquina.',
  },
  twinFirst: {
    fr: 'Construis d’abord le premier.',
    es: 'Construye primero uno.',
  },
  twinRelease: {
    fr: 'C’est bien {area}. Lâche le coin pour garder ce rectangle.',
    es: 'Son {area}. Suelta la esquina para guardar este rectángulo.',
  },
  twinKept: {
    fr: 'Le premier rectangle reste en pointillé : {width} × {height}, périmètre {perimeter}. Construis-en un autre de même aire.',
    es: 'El primer rectángulo queda en línea punteada: {width} × {height}, perímetro {perimeter}. Construye otro con la misma área.',
  },
  twinTurned: {
    fr: 'C’est le même rectangle, tourné : son périmètre est encore {perimeter}. Essaie d’autres côtés.',
    es: 'Es el mismo rectángulo, girado: su perímetro sigue siendo {perimeter}. Prueba con otros lados.',
  },
  twinSecond: {
    fr: 'Cherche un autre rectangle d’aire {area}.',
    es: 'Busca otro rectángulo de área {area}.',
  },
  doneRectangleArea: {
    fr: 'Oui : {rows} de {squares}, cela fait {height} × {width} = {area}.',
    es: 'Sí: {rows} de {squares} son {height} × {width} = {area}.',
  },
  doneRectanglePerimeter: {
    fr: 'Oui : le tour mesure {width} + {height} + {width} + {height} = {perimeter}.',
    es: 'Sí: el borde mide {width} + {height} + {width} + {height} = {perimeter}.',
  },
  doneRectangleBoth: {
    fr: 'Oui : l’aire est {width} × {height} = {area} et le périmètre 2 × ({width} + {height}) = {perimeter}.',
    es: 'Sí: el área es {width} × {height} = {area} y el perímetro 2 × ({width} + {height}) = {perimeter}.',
  },
  doneTwin: {
    fr: 'Les deux rectangles ont la même aire, {area}. Leurs périmètres sont différents : {first} et {second}.',
    es: 'Los dos rectángulos tienen la misma área, {area}. Sus perímetros son distintos: {first} y {second}.',
  },
  doneTriangle: {
    fr: 'Oui : le rectangle entier fait {width} × {height} = {whole}. Le triangle en est la moitié : {area}.',
    es: 'Sí: el rectángulo entero mide {width} × {height} = {whole}. El triángulo es la mitad: {area}.',
  },
  doneCompose: {
    fr: 'Oui : les deux rectangles font {first} + {second} = {area}.',
    es: 'Sí: los dos rectángulos suman {first} + {second} = {area}.',
  },
  doneComposeBoth: {
    fr: 'Oui : l’aire est {first} + {second} = {area} et le tour mesure {perimeter}.',
    es: 'Sí: el área es {first} + {second} = {area} y el borde mide {perimeter}.',
  },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  sideHorizontal: { fr: 'Côté horizontal', es: 'Lado horizontal' },
  sideVertical: { fr: 'Côté vertical', es: 'Lado vertical' },
  base: { fr: 'Base', es: 'Base' },
  heightSide: { fr: 'Hauteur', es: 'Altura' },
  totalWidth: { fr: 'Largeur totale', es: 'Ancho total' },
  totalHeight: { fr: 'Hauteur totale', es: 'Alto total' },
  stemWidth: { fr: 'Largeur du haut', es: 'Ancho de arriba' },
  footHeight: { fr: 'Hauteur du bas', es: 'Alto de abajo' },
  handleCorner: {
    fr: 'Coin à tirer : {width} sur {height}. Les flèches du clavier le déplacent aussi.',
    es: 'Esquina para arrastrar: {width} por {height}. Las flechas del teclado también la mueven.',
  },
  handleStem: {
    fr: 'Coin du haut à tirer. Les flèches du clavier le déplacent aussi.',
    es: 'Esquina de arriba para arrastrar. Las flechas del teclado también la mueven.',
  },
  handleFoot: {
    fr: 'Coin de droite à tirer. Les flèches du clavier le déplacent aussi.',
    es: 'Esquina de la derecha para arrastrar. Las flechas del teclado también la mueven.',
  },
  cutLabel: { fr: 'Découpe', es: 'Corte' },
  cutVertical: { fr: 'Coupe verticale', es: 'Corte vertical' },
  cutHorizontal: { fr: 'Coupe horizontale', es: 'Corte horizontal' },
  countRule: { fr: 'Rangées × carreaux', es: 'Filas × cuadrados' },
  areaRule: { fr: 'Aire = L × l', es: 'Área = largo × ancho' },
  areaSquareRule: { fr: 'Aire = côté × côté', es: 'Área = lado × lado' },
  perimeterRule: {
    fr: 'Périmètre = 2 × (L + l)',
    es: 'Perímetro = 2 × (largo + ancho)',
  },
  perimeterSquareRule: {
    fr: 'Périmètre = 4 × côté',
    es: 'Perímetro = 4 × lado',
  },
  wholeRectangle: { fr: 'Rectangle entier', es: 'Rectángulo entero' },
  triangleRule: {
    fr: 'Aire = (base × hauteur) ÷ 2',
    es: 'Área = (base × altura) ÷ 2',
  },
  pieceFirst: { fr: 'Rectangle A', es: 'Rectángulo A' },
  pieceSecond: { fr: 'Rectangle B', es: 'Rectángulo B' },
  totalArea: { fr: 'Aire totale', es: 'Área total' },
  perimeter: { fr: 'Périmètre', es: 'Perímetro' },
  rowOne: { fr: 'rangée', es: 'fila' },
  rowMany: { fr: 'rangées', es: 'filas' },
  squareOne: { fr: 'carreau', es: 'cuadrado' },
  squareMany: { fr: 'carreaux', es: 'cuadrados' },
  captionRectangle: {
    fr: 'Rectangle de {width} sur {height}, sur un quadrillage',
    es: 'Rectángulo de {width} por {height}, sobre una cuadrícula',
  },
  captionTriangle: {
    fr: 'Triangle rectangle de base {width} et de hauteur {height}, sur un quadrillage',
    es: 'Triángulo rectángulo de base {width} y altura {height}, sobre una cuadrícula',
  },
  captionCompose: {
    fr: 'Figure en L d’aire {area}, sur un quadrillage',
    es: 'Figura en L de área {area}, sobre una cuadrícula',
  },
  readRectangle: {
    fr: 'Compte les carreaux : {rows} de {squares}, soit {height} × {width} = {total}. Chaque carreau mesure 1 cm², donc l’aire est {area}. Le périmètre est la longueur du tour : {perimeter}.',
    es: 'Cuenta los cuadrados: {rows} de {squares}, es decir {height} × {width} = {total}. Cada cuadrado mide 1 cm², así que el área es {area}. El perímetro es la longitud del borde: {perimeter}.',
  },
  readTriangle: {
    fr: 'Le triangle et son jumeau en pointillé forment un rectangle de {total}. Les deux triangles ont la même aire. Celle du triangle est donc la moitié : {whole} ÷ 2 = {area}.',
    es: 'El triángulo y su gemelo punteado forman un rectángulo de {total}. Los dos triángulos tienen la misma área. La del triángulo es la mitad: {whole} ÷ 2 = {area}.',
  },
  readCompose: {
    fr: 'La ligne en pointillé coupe la figure en deux rectangles : A fait {pieceFirst} et B fait {pieceSecond}. On additionne les deux aires : {first} + {second} = {area}. Avec l’autre découpe, le total est le même.',
    es: 'La línea punteada corta la figura en dos rectángulos: A mide {pieceFirst} y B mide {pieceSecond}. Se suman las dos áreas: {first} + {second} = {area}. Con el otro corte, el total es el mismo.',
  },
} satisfies Record<string, L10n>

/** The steppers of each mode: the same moves as the handles, one square at a time. */
export const GRID_STEPPERS: Record<
  AreaGridMode,
  GridStepperSpec<keyof typeof AREA_GRID_TEXT>[]
> = {
  rectangle: [
    { id: 'width', handle: 'corner', axis: 'x', label: 'sideHorizontal' },
    { id: 'height', handle: 'corner', axis: 'y', label: 'sideVertical' },
  ],
  triangle: [
    { id: 'width', handle: 'corner', axis: 'x', label: 'base' },
    { id: 'height', handle: 'corner', axis: 'y', label: 'heightSide' },
  ],
  compose: [
    { id: 'width', handle: 'foot', axis: 'x', label: 'totalWidth' },
    { id: 'height', handle: 'stem', axis: 'y', label: 'totalHeight' },
    { id: 'stem', handle: 'stem', axis: 'x', label: 'stemWidth' },
    { id: 'foot', handle: 'foot', axis: 'y', label: 'footHeight' },
  ],
}
