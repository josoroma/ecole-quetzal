import type { L10n } from '@/lib/i18n/types'
import type {
  CubeBlock,
  CubeFaceName,
  CubeSide,
  VolumeChallenge,
} from '@/lib/labs/volume-cubes/types'

/** The largest block: it still fits a phone screen with its layers lifted apart. */
export const CUBE_LIMITS: CubeBlock = { length: 6, width: 4, height: 5 }

/** The block on screen when a challenge starts. No challenge accepts it as it is. */
export const CUBE_START: CubeBlock = { length: 2, width: 2, height: 1 }

export const CUBE_SIDES: readonly CubeSide[] = ['length', 'width', 'height']

export const SPREAD_STEPS = 8
/** Drawing units added between two layers for each step of the slider. */
export const SPREAD_GAP = 2

/** The slant of the isometric view: the same as `cubeFaces` in lib/visuals. */
export const CUBE_ISO_X = 0.866
export const CUBE_ISO_Y = 0.5

/** Where the back corner of the floor sits. The block grows right, left and up from it. */
export const CUBE_ORIGIN_X = 118
export const CUBE_ORIGIN_Y = 182
export const CUBE_VIEW_WIDTH = 268
export const CUBE_VIEW_HEIGHT = 304

/** How far above its place a new layer appears before it comes down. */
export const LAYER_DROP = 18

/** Two tints of the same colour, one layer in two, so the layers can be counted when stacked. */
export const LAYER_FACE_STYLES: Record<CubeFaceName, string>[] = [
  { top: 'fill-maths/55', left: 'fill-maths/80', right: 'fill-maths' },
  { top: 'fill-maths/30', left: 'fill-maths/50', right: 'fill-maths/70' },
]

/** A volume alone, then a set number of layers, then cubes; larger each time. */
export const VOLUME_CHALLENGES: VolumeChallenge[] = [
  { kind: 'volume', volume: 12 },
  { kind: 'volume', volume: 24 },
  { kind: 'layers', volume: 30, height: 3 },
  { kind: 'cube', volume: 27 },
  { kind: 'layers', volume: 48, height: 4 },
  { kind: 'volume', volume: 60 },
  { kind: 'cube', volume: 64 },
  { kind: 'layers', volume: 100, height: 5 },
]

export const VOLUME_CUBES_TEXT = {
  askVolume: {
    fr: 'Construis un pavé droit de volume {volume}.',
    es: 'Construye un prisma rectangular de volumen {volume}.',
  },
  askLayers: {
    fr: 'Construis un pavé droit de volume {volume} avec {layers}.',
    es: 'Construye un prisma rectangular de volumen {volume} con {layers}.',
  },
  askCube: {
    fr: 'Construis un cube de volume {volume}.',
    es: 'Construye un cubo de volumen {volume}.',
  },
  volumeLow: {
    fr: 'Pour l’instant, ton pavé contient {cubes} : il en manque {diff}.',
    es: 'Por ahora, tu prisma tiene {cubes}: faltan {diff}.',
  },
  volumeHigh: {
    fr: 'Pour l’instant, ton pavé contient {cubes} : il y en a {diff} de trop.',
    es: 'Por ahora, tu prisma tiene {cubes}: sobran {diff}.',
  },
  layersOff: {
    fr: 'Il faut {layers}. Pour l’instant, ton pavé en a {height}.',
    es: 'Hacen falta {layers}. Por ahora, tu prisma tiene {height}.',
  },
  layerOff: {
    fr: 'Le nombre de couches est bon. Il faut {need} dans chaque couche : pour l’instant, il y en a {perLayer}.',
    es: 'El número de capas está bien. Hacen falta {need} en cada capa: por ahora hay {perLayer}.',
  },
  cubeOff: {
    fr: 'Dans un cube, la longueur, la largeur et la hauteur sont égales. Ici, elles mesurent {length}, {width} et {height}.',
    es: 'En un cubo, el largo, el ancho y el alto son iguales. Aquí miden {length}, {width} y {height}.',
  },
  doneVolume: {
    fr: 'Oui : {layers} de {cubes}, cela fait {length} × {width} × {height} = {volume}.',
    es: 'Sí: {layers} de {cubes} son {length} × {width} × {height} = {volume}.',
  },
  doneCube: {
    fr: 'Oui : c’est un cube de côté {side}. {length} × {length} × {length} = {volume}.',
    es: 'Sí: es un cubo de lado {side}. {length} × {length} × {length} = {volume}.',
  },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  length: { fr: 'Longueur', es: 'Largo' },
  width: { fr: 'Largeur', es: 'Ancho' },
  height: { fr: 'Hauteur', es: 'Alto' },
  spread: { fr: 'Écarter les couches', es: 'Separar las capas' },
  perLayer: { fr: 'Cubes par couche', es: 'Cubos por capa' },
  layers: { fr: 'Couches', es: 'Capas' },
  volumeRule: {
    fr: 'Volume = L × l × h',
    es: 'Volumen = largo × ancho × alto',
  },
  layerOne: { fr: 'couche', es: 'capa' },
  layerMany: { fr: 'couches', es: 'capas' },
  cubeOne: { fr: 'cube', es: 'cubo' },
  cubeMany: { fr: 'cubes', es: 'cubos' },
  caption: {
    fr: 'Pavé droit de {length} cubes sur {width} sur {height}, vu de côté et de dessus',
    es: 'Prisma rectangular de {length} cubos por {width} por {height}, visto de lado y desde arriba',
  },
  read: {
    fr: 'Une couche contient {length} × {width} = {cubes}. Le pavé a {layers}, donc {height} × {perLayer} = {total}. Chaque cube mesure 1 cm³ : le volume est {volume}.',
    es: 'Una capa tiene {length} × {width} = {cubes}. El prisma tiene {layers}, así que {height} × {perLayer} = {total}. Cada cubo mide 1 cm³: el volumen es {volume}.',
  },
  readSpread: {
    fr: 'Écarte les couches avec le curseur pour les compter une par une.',
    es: 'Separa las capas con el control deslizante para contarlas una por una.',
  },
} satisfies Record<string, L10n>
