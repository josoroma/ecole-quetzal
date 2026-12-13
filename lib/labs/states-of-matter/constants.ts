import type { L10n } from '@/lib/i18n/types'
import type {
  MatterChange,
  MatterMission,
  MatterThreshold,
  MatterZone,
} from '@/lib/labs/states-of-matter/types'

export const MATTER_VIEW_WIDTH = 360
export const MATTER_VIEW_HEIGHT = 316

/** The inside of the closed jar. No particle may leave it. */
export const MATTER_JAR = { x: 30, y: 50, width: 200, height: 220 }
export const MATTER_COUNT = 30
export const MATTER_RADIUS = 7

export const MATTER_MIN = -20
export const MATTER_MAX = 120
export const MATTER_FREEZE = 0
export const MATTER_BOIL = 100
/** Degrees per step of agitation: the loops restart only when a step is crossed. */
export const MATTER_BAND = 10

/** Ice: an ordered block resting on the bottom. */
export const MATTER_LATTICE = { columns: 6, step: 16, left: 90, floor: 261 }
/** Liquid: close together, spread over the whole width of the jar. */
export const MATTER_LIQUID = {
  columns: 10,
  stepX: 18.9,
  stepY: 15,
  left: 45,
  floor: 258,
}
/** Gas: one particle per cell of a grid that covers the jar. */
export const MATTER_GAS = {
  columns: 6,
  rows: 5,
  x: 47,
  y: 67,
  width: 166,
  height: 186,
}
/** At 0 °C the particles below this index stay in the ice block. */
export const MATTER_MELT_SOLID = 18
/** At 100 °C the particles below this index stay in the liquid. */
export const MATTER_BOIL_LIQUID = 15
/** Columns of the liquid left free on both sides of the melting block. */
export const MATTER_PUDDLE_COLUMNS = [0, 1, 8, 9]

export const MATTER_THERMO = { x: 292, top: 60, bottom: 250, bulb: 264 }
export const MATTER_MARKS = [-20, 0, 20, 40, 60, 80, 100, 120]

export const MATTER_THRESHOLDS: MatterThreshold[] = [
  { at: MATTER_FREEZE, heating: 'fusion', cooling: 'solidification' },
  { at: MATTER_BOIL, heating: 'vaporisation', cooling: 'liquefaction' },
]

/** From the coldest to the hottest. */
export const MATTER_ZONES: MatterZone[] = [
  'solid',
  'melting',
  'liquid',
  'boiling',
  'gas',
]

export const MATTER_ZONE_STYLES: Record<
  MatterZone,
  { jar: string; plate: string }
> = {
  solid: { jar: 'fill-sky/30', plate: 'fill-sky' },
  melting: { jar: 'fill-sky/20', plate: 'fill-sky/70' },
  liquid: { jar: 'fill-water/10', plate: 'fill-stone/60' },
  boiling: { jar: 'fill-fire/10', plate: 'fill-fire/80' },
  gas: { jar: 'fill-fire/15', plate: 'fill-fire' },
}

/** Bubbles of vapour in the boiling liquid. */
export const MATTER_BUBBLES = [
  { key: 'b0', x: 62, y: 256, r: 3.5, delay: '[animation-delay:0ms]' },
  { key: 'b1', x: 104, y: 260, r: 4.5, delay: '[animation-delay:900ms]' },
  { key: 'b2', x: 148, y: 255, r: 3, delay: '[animation-delay:1700ms]' },
  { key: 'b3', x: 190, y: 259, r: 4, delay: '[animation-delay:2500ms]' },
]

export const MATTER_ZONE_TEXT: Record<
  MatterZone,
  { name: L10n; range: L10n; reading: L10n; aim: L10n }
> = {
  solid: {
    name: { fr: 'solide', es: 'sólido' },
    range: { fr: 'en dessous de 0 °C', es: 'por debajo de 0 °C' },
    reading: {
      fr: 'En dessous de 0 °C, l’eau est solide : c’est de la glace. Les particules sont rangées, serrées, et vibrent sur place.',
      es: 'Por debajo de 0 °C, el agua es sólida: es hielo. Las partículas están ordenadas, juntas, y vibran en su sitio.',
    },
    aim: {
      fr: 'L’eau gèle en dessous de 0 °C : regarde le thermomètre.',
      es: 'El agua se congela por debajo de 0 °C: mira el termómetro.',
    },
  },
  melting: {
    name: { fr: 'solide + liquide', es: 'sólido + líquido' },
    range: { fr: 'exactement 0 °C', es: 'exactamente 0 °C' },
    reading: {
      fr: 'À 0 °C, la glace et l’eau liquide existent ensemble. Si tu chauffes, la glace fond. Si tu refroidis, l’eau gèle.',
      es: 'A 0 °C, el hielo y el agua líquida existen juntos. Si calientas, el hielo se funde. Si enfrías, el agua se congela.',
    },
    aim: {
      fr: 'Cherche la température exacte où la glace fond : un repère du thermomètre la montre.',
      es: 'Busca la temperatura exacta a la que el hielo se funde: una marca del termómetro la muestra.',
    },
  },
  liquid: {
    name: { fr: 'liquide', es: 'líquido' },
    range: { fr: 'entre 0 °C et 100 °C', es: 'entre 0 °C y 100 °C' },
    reading: {
      fr: 'Entre 0 °C et 100 °C, l’eau est liquide. Les particules restent serrées mais glissent les unes sur les autres. Quelques-unes quittent la surface à toute température : c’est l’évaporation.',
      es: 'Entre 0 °C y 100 °C, el agua es líquida. Las partículas siguen juntas pero se deslizan unas sobre otras. Algunas dejan la superficie a cualquier temperatura: es la evaporación.',
    },
    aim: {
      fr: 'L’eau est liquide entre 0 °C et 100 °C : regarde le thermomètre.',
      es: 'El agua es líquida entre 0 °C y 100 °C: mira el termómetro.',
    },
  },
  boiling: {
    name: { fr: 'liquide + gaz', es: 'líquido + gas' },
    range: { fr: 'exactement 100 °C', es: 'exactamente 100 °C' },
    reading: {
      fr: 'À 100 °C, au niveau de la mer, l’eau bout : des bulles de vapeur se forment dans tout le liquide. L’eau liquide et la vapeur existent ensemble.',
      es: 'A 100 °C, al nivel del mar, el agua hierve: se forman burbujas de vapor en todo el líquido. El agua líquida y el vapor existen juntos.',
    },
    aim: {
      fr: 'Cherche la température exacte où l’eau bout : un repère du thermomètre la montre.',
      es: 'Busca la temperatura exacta a la que hierve el agua: una marca del termómetro la muestra.',
    },
  },
  gas: {
    name: { fr: 'gaz', es: 'gas' },
    range: { fr: 'au-dessus de 100 °C', es: 'por encima de 100 °C' },
    reading: {
      fr: 'Au-dessus de 100 °C, l’eau est un gaz invisible : la vapeur d’eau. Les particules sont éloignées, vont vite et occupent tout le bocal.',
      es: 'Por encima de 100 °C, el agua es un gas invisible: el vapor de agua. Las partículas están separadas, van rápido y ocupan todo el frasco.',
    },
    aim: {
      fr: 'Toute l’eau est un gaz au-dessus de 100 °C : regarde le thermomètre.',
      es: 'Toda el agua es un gas por encima de 100 °C: mira el termómetro.',
    },
  },
}

export const MATTER_CHANGE_TEXT: Record<
  MatterChange,
  { name: L10n; path: L10n }
> = {
  fusion: {
    name: { fr: 'fusion', es: 'fusión' },
    path: { fr: 'solide → liquide', es: 'sólido → líquido' },
  },
  solidification: {
    name: { fr: 'solidification', es: 'solidificación' },
    path: { fr: 'liquide → solide', es: 'líquido → sólido' },
  },
  vaporisation: {
    name: { fr: 'vaporisation', es: 'vaporización' },
    path: { fr: 'liquide → gaz', es: 'líquido → gas' },
  },
  liquefaction: {
    name: { fr: 'liquéfaction', es: 'condensación' },
    path: { fr: 'gaz → liquide', es: 'gas → líquido' },
  },
}

/** One change of state first, then exact temperatures, then two changes in a row. */
export const MATTER_MISSIONS: MatterMission[] = [
  {
    start: -10,
    goal: 'liquid',
    text: {
      fr: 'Voici de la glace à −10 °C. Chauffe-la jusqu’à obtenir de l’eau liquide.',
      es: 'Aquí hay hielo a −10 °C. Caliéntalo hasta obtener agua líquida.',
    },
    done: {
      fr: 'La glace a fondu en passant 0 °C : ce changement d’état s’appelle la fusion.',
      es: 'El hielo se ha fundido al pasar de 0 °C: este cambio de estado se llama fusión.',
    },
  },
  {
    start: 20,
    goal: 'solid',
    text: {
      fr: 'L’eau est liquide. Refroidis-la jusqu’à obtenir de la glace.',
      es: 'El agua está líquida. Enfríala hasta obtener hielo.',
    },
    done: {
      fr: 'L’eau a gelé en passant sous 0 °C : c’est la solidification.',
      es: 'El agua se ha congelado al bajar de 0 °C: es la solidificación.',
    },
  },
  {
    start: 60,
    goal: 'gas',
    text: {
      fr: 'Transforme toute l’eau liquide en gaz.',
      es: 'Transforma toda el agua líquida en gas.',
    },
    done: {
      fr: 'Au-dessus de 100 °C, toute l’eau est devenue de la vapeur : c’est la vaporisation.',
      es: 'Por encima de 100 °C, toda el agua se ha convertido en vapor: es la vaporización.',
    },
  },
  {
    start: 120,
    goal: 'liquid',
    text: {
      fr: 'Le bocal est plein de vapeur d’eau. Refroidis-la pour retrouver de l’eau liquide.',
      es: 'El frasco está lleno de vapor de agua. Enfríalo para volver a tener agua líquida.',
    },
    done: {
      fr: 'La vapeur est redevenue liquide en passant sous 100 °C : c’est la liquéfaction, qu’on appelle aussi condensation.',
      es: 'El vapor ha vuelto a ser líquido al bajar de 100 °C: es la condensación, también llamada licuación.',
    },
  },
  {
    start: 20,
    goal: 'boiling',
    text: {
      fr: 'Règle la température exacte où l’eau bout, au niveau de la mer.',
      es: 'Ajusta la temperatura exacta a la que hierve el agua, al nivel del mar.',
    },
    done: {
      fr: '100 °C : l’eau bout. Le liquide et la vapeur existent ensemble.',
      es: '100 °C: el agua hierve. El líquido y el vapor existen juntos.',
    },
  },
  {
    start: 20,
    goal: 'melting',
    text: {
      fr: 'Règle la température exacte où la glace et l’eau liquide existent ensemble.',
      es: 'Ajusta la temperatura exacta a la que el hielo y el agua líquida existen juntos.',
    },
    done: {
      fr: '0 °C : c’est la température où la glace fond et où l’eau gèle.',
      es: '0 °C: es la temperatura a la que el hielo se funde y el agua se congela.',
    },
  },
  {
    start: -20,
    goal: 'gas',
    text: {
      fr: 'Pars de la glace et obtiens de la vapeur d’eau. Combien de changements d’état vois-tu ?',
      es: 'Parte del hielo y consigue vapor de agua. ¿Cuántos cambios de estado ves?',
    },
    done: {
      fr: 'Deux changements d’état : la fusion à 0 °C, puis la vaporisation à 100 °C. Le nombre de particules n’a pas changé.',
      es: 'Dos cambios de estado: la fusión a 0 °C y después la vaporización a 100 °C. El número de partículas no ha cambiado.',
    },
  },
  {
    start: 120,
    goal: 'solid',
    text: {
      fr: 'Pars de la vapeur d’eau et obtiens de la glace.',
      es: 'Parte del vapor de agua y consigue hielo.',
    },
    done: {
      fr: 'Deux changements d’état : la liquéfaction à 100 °C, puis la solidification à 0 °C. Le nombre de particules n’a pas changé.',
      es: 'Dos cambios de estado: la condensación a 100 °C y después la solidificación a 0 °C. El número de partículas no ha cambiado.',
    },
  },
]

export const STATES_OF_MATTER_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  temperature: { fr: 'Température', es: 'Temperatura' },
  fine: { fr: 'Au degré près', es: 'Grado a grado' },
  preset: { fr: 'Régler sur {value}', es: 'Ajustar a {value}' },
  state: { fr: 'État de l’eau', es: 'Estado del agua' },
  change: { fr: 'Changement d’état', es: 'Cambio de estado' },
  none: { fr: 'aucun', es: 'ninguno' },
  noneHint: {
    fr: 'traverse 0 °C ou 100 °C',
    es: 'cruza 0 °C o 100 °C',
  },
  particles: { fr: 'Particules', es: 'Partículas' },
  sameCount: { fr: 'toujours le même nombre', es: 'siempre el mismo número' },
  changeOne: { fr: '{name} : {path}', es: '{name}: {path}' },
  changeTwo: { fr: '{first}, puis {second}', es: '{first} y luego {second}' },
  tooCold: {
    fr: 'Il fait encore trop froid.',
    es: 'Todavía hace demasiado frío.',
  },
  tooHot: {
    fr: 'Il fait trop chaud maintenant.',
    es: 'Ahora hace demasiado calor.',
  },
  conservation: {
    fr: 'Le bocal est fermé et contient toujours {count} particules. Un changement d’état change leur rangement et leur agitation, pas leur nombre. La masse d’eau reste donc la même.',
    es: 'El frasco está cerrado y contiene siempre {count} partículas. Un cambio de estado cambia su orden y su agitación, no su número. Por eso la masa de agua sigue siendo la misma.',
  },
} satisfies Record<string, L10n>
