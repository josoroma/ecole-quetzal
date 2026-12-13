import type { L10n } from '@/lib/i18n/types'
import type {
  ArrowTone,
  Environment,
  EnvironmentId,
  NodeState,
  Species,
  SpeciesId,
} from '@/lib/labs/food-web/types'

export const WEB_WIDTH = 360
export const WEB_TOP = 6
export const NODE_WIDTH = 72
export const NODE_HEIGHT = 56
export const NODE_CENTER = 36
export const NODE_NAME_Y = 50
/** Names longer than this are squeezed to `NAME_FIT`. */
export const LONG_NAME = 13
export const NAME_FIT = 66
/** Places a drawing of 48 by 40 at the top of a tile. */
export const SPRITE_TRANSFORM = 'translate(15.6 3) scale(0.85)'
/** Space left between a tile and the end of an arrow. */
export const ARROW_GAP = 2
export const ARROW_HEAD = 7
export const ARROW_HALF = 3.5
/** How far an arrow slides along the edge of a tile towards the other tile. */
export const ARROW_SPREAD = 0.25
export const ARROW_REACH = 28
export const STRIP_LEFT = 6
export const STRIP_GAP = 10
export const STRIP_HEIGHT = 64
export const STRIP_PAD = 4
export const STRIP_LABEL_X = 16
export const STRIP_LABEL_Y = 36
export const STRIP_ARROW_FROM = 150
export const DECOMPOSER_X = 290

export const ENVIRONMENT_IDS: EnvironmentId[] = ['mare', 'lisiere']

export const NODE_TONES: Record<NodeState, string> = {
  idle: 'fill-card stroke-foreground/25',
  selected: 'fill-signal/10 stroke-signal',
  right: 'fill-good/12 stroke-good',
  wrong: 'fill-bad/10 stroke-bad',
  removed: 'fill-muted stroke-foreground/30',
  starved: 'fill-bad/10 stroke-bad',
  hungry: 'fill-warn/15 stroke-warn',
  freed: 'fill-water/12 stroke-water',
}

export const ARROW_TONES: Record<ArrowTone, { line: string; head: string }> = {
  drawn: { line: 'stroke-foreground/75', head: 'fill-foreground/75' },
  given: { line: 'stroke-foreground/60', head: 'fill-foreground/60' },
  wrong: {
    line: 'stroke-bad [stroke-dasharray:4_3]',
    head: 'fill-bad',
  },
  faded: { line: 'stroke-foreground/15', head: 'fill-foreground/15' },
}

export const SPECIES: Record<SpeciesId, Species> = {
  algues: {
    name: { fr: 'algues', es: 'algas' },
    the: { fr: 'les algues', es: 'las algas' },
    role: 'producteur',
    level: 0,
    x: 96,
    eats: [],
    note: {
      fr: 'Les algues poussent grâce à la lumière. Elles ne mangent aucun être vivant.',
      es: 'Las algas crecen gracias a la luz. No comen a ningún ser vivo.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-jade stroke-[3px]',
        d: 'M9 37 C5 30 12 26 8 18 M39 37 C43 31 36 27 40 20',
      },
      {
        tone: 'fill-none stroke-leaf stroke-[3.5px]',
        d: 'M16 37 C12 28 20 22 15 11 M24 37 C28 27 20 19 25 6 M32 37 C28 29 36 23 31 13',
      },
      {
        tone: 'fill-none stroke-water stroke-[0.9px]',
        cx: 20.5,
        cy: 9,
        rx: 1.6,
        ry: 1.6,
      },
      {
        tone: 'fill-none stroke-water stroke-[0.9px]',
        cx: 36.5,
        cy: 9.5,
        rx: 1.2,
        ry: 1.2,
      },
    ],
  },
  lentilles: {
    name: { fr: 'lentilles d’eau', es: 'lentejas de agua' },
    the: { fr: 'les lentilles d’eau', es: 'las lentejas de agua' },
    role: 'producteur',
    level: 0,
    x: 276,
    eats: [],
    note: {
      fr: 'Les lentilles d’eau flottent et poussent grâce à la lumière.',
      es: 'Las lentejas de agua flotan y crecen gracias a la luz.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-water stroke-[1.2px]',
        d: 'M2 21 H46',
      },
      {
        tone: 'fill-none stroke-leaf/70 stroke-[0.8px]',
        d: 'M9 22 v7 M19 22 v9 M29 22 v7 M39 22 v6 M14 18 v3 M34 18 v3',
      },
      { tone: 'fill-leaf', cx: 9, cy: 20.4, rx: 4.6, ry: 2.3 },
      { tone: 'fill-leaf', cx: 19, cy: 20.2, rx: 5, ry: 2.5 },
      { tone: 'fill-leaf', cx: 29, cy: 20.4, rx: 4.6, ry: 2.3 },
      { tone: 'fill-leaf', cx: 39, cy: 20.2, rx: 4.4, ry: 2.2 },
      { tone: 'fill-jade', cx: 14, cy: 17.2, rx: 3.6, ry: 1.8 },
      { tone: 'fill-jade', cx: 34, cy: 17.2, rx: 3.6, ry: 1.8 },
    ],
  },
  tetard: {
    name: { fr: 'têtard', es: 'renacuajo' },
    the: { fr: 'le têtard', es: 'el renacuajo' },
    role: 'consommateur',
    level: 1,
    x: 96,
    eats: ['algues'],
    note: {
      fr: 'Le têtard broute les algues.',
      es: 'El renacuajo come algas.',
    },
    shapes: [
      {
        tone: 'fill-foreground/55',
        d: 'M22 15.5 C14 12 10 24 2 20 C10 28 15 20 22 24.5 Z',
      },
      { tone: 'fill-foreground/70', cx: 30, cy: 20, rx: 10.5, ry: 7.5 },
      { tone: 'fill-background', cx: 35.5, cy: 17.6, rx: 1.7, ry: 1.7 },
      { tone: 'fill-foreground', cx: 35.9, cy: 17.6, rx: 0.8, ry: 0.8 },
      {
        tone: 'fill-none stroke-background/70 stroke-[0.8px]',
        d: 'M37 22.5 Q39 23.5 40 22',
      },
    ],
  },
  limnee: {
    name: { fr: 'limnée', es: 'caracol de agua' },
    the: { fr: 'la limnée', es: 'el caracol de agua' },
    role: 'consommateur',
    level: 1,
    x: 222,
    eats: ['algues', 'lentilles'],
    note: {
      fr: 'La limnée, un escargot d’eau, mange des algues et des lentilles d’eau.',
      es: 'El caracol de agua come algas y lentejas de agua.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-stone stroke-[1.3px]',
        d: 'M42 22.5 L41 16 M44 22.5 L46 17',
      },
      {
        tone: 'fill-stone',
        d: 'M6 33 C10 30 16 31 22 31 L36 31 C40 31 41 28 41 24 C41 21.5 45 21.5 45 24 C45 31 42 35 36 35 L8 35 C6 35 5.5 34 6 33 Z',
      },
      {
        tone: 'fill-soil',
        d: 'M34 30.5 C36 20 28 12 5 7 C9 16 12 24 16 30.5 Z',
      },
      {
        tone: 'fill-none stroke-background/55 stroke-[1px]',
        d: 'M12 11 C14 15 15 19 17 24 M19 14 C21 18 22 23 24 28 M26 18.5 C28 22 29 26 30 30',
      },
    ],
  },
  libellule: {
    name: { fr: 'larve de libellule', es: 'larva de libélula' },
    the: { fr: 'la larve de libellule', es: 'la larva de libélula' },
    role: 'consommateur',
    level: 2,
    x: 46,
    eats: ['tetard'],
    note: {
      fr: 'La larve de libellule vit sous l’eau et chasse les têtards.',
      es: 'La larva de libélula vive bajo el agua y caza renacuajos.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[1.3px]',
        d: 'M28 17 L24 10 L19 8 M31 16 L32 9 L29 5 M34 17 L38 11 L43 9 M28 23 L24 30 L19 32 M31 24 L32 31 L29 35 M34 23 L38 29 L43 31 M4 20 L0.8 17.8 M4 20 L0.8 22.2',
      },
      {
        tone: 'fill-soil',
        d: 'M26 15.5 C18 14.5 10 17 3.5 20 C10 23 18 25.5 26 24.5 Z',
      },
      { tone: 'fill-soil', cx: 30.5, cy: 20, rx: 5.5, ry: 4.8 },
      { tone: 'fill-soil', cx: 38.5, cy: 20, rx: 4.5, ry: 4.2 },
      {
        tone: 'fill-none stroke-background/55 stroke-[0.9px]',
        d: 'M21 16.2 v7.6 M16 17.2 v5.6 M11 18.4 v3.2',
      },
      { tone: 'fill-foreground/85', cx: 40.4, cy: 17.2, rx: 1.7, ry: 1.7 },
      { tone: 'fill-foreground/85', cx: 40.4, cy: 22.8, rx: 1.7, ry: 1.7 },
    ],
  },
  canard: {
    name: { fr: 'canard', es: 'pato' },
    the: { fr: 'le canard', es: 'el pato' },
    role: 'consommateur',
    level: 2,
    x: 300,
    eats: ['lentilles', 'limnee'],
    note: {
      fr: 'Le canard colvert avale des lentilles d’eau et des limnées.',
      es: 'El pato come lentejas de agua y caracoles de agua.',
    },
    shapes: [
      { tone: 'fill-stone', d: 'M8 23 L1 17.5 L10 19.5 Z' },
      {
        tone: 'fill-stone',
        d: 'M6 24 C8 32.5 30 33.5 36 26 C38 23 36 19 32 19 C24 19 14 16 6 24 Z',
      },
      {
        tone: 'fill-soil',
        d: 'M28 29.5 C33 28.5 37.5 25 35.5 20 C31 20 28 24 28 29.5 Z',
      },
      {
        tone: 'fill-foreground/30',
        d: 'M11 23 C17 19 25 20 29 24 C24 27 16 27 11 23 Z',
      },
      {
        tone: 'fill-jade',
        d: 'M31 20.5 C31 16 32 14 34 13 L38.5 15 C37.5 17 37.5 19 36.5 21.5 Z',
      },
      { tone: 'fill-jade', cx: 36, cy: 12, rx: 5, ry: 4.6 },
      {
        tone: 'fill-none stroke-snow stroke-[1.3px]',
        d: 'M31.4 19.2 L36.8 20.4',
      },
      { tone: 'fill-sun', d: 'M40.5 10.8 L47.2 12.6 L40.5 14.6 Z' },
      { tone: 'fill-night', cx: 37.6, cy: 11, rx: 0.9, ry: 0.9 },
      {
        tone: 'fill-none stroke-water stroke-[1.2px]',
        d: 'M2 33 C8 31 12 35 18 33 C24 31 28 35 34 33 C38 32 42 34 46 33',
      },
    ],
  },
  perche: {
    name: { fr: 'perche', es: 'perca' },
    the: { fr: 'la perche', es: 'la perca' },
    role: 'consommateur',
    level: 3,
    x: 132,
    eats: ['tetard', 'libellule'],
    note: {
      fr: 'La perche, un poisson, mange des têtards et des larves de libellule.',
      es: 'La perca, un pez, come renacuajos y larvas de libélula.',
    },
    shapes: [
      {
        tone: 'fill-fire',
        d: 'M9 20 L1 12 L3.5 20 L1 28 Z M22 28 L23 34 L28 28.5 Z M13 26 L13 31.5 L18 27.5 Z',
      },
      {
        tone: 'fill-leaf',
        d: 'M16 12.5 L18 5 L21 10.5 L23 4.5 L26 10 L28 5.5 L31 11.5 Z',
      },
      {
        tone: 'fill-leaf/85',
        d: 'M7 20 C13 10 32 9 42 17.5 C44.5 19.5 44.5 20.5 42 22.5 C32 30 13 30 7 20 Z',
      },
      {
        tone: 'fill-none stroke-foreground/45 stroke-[1.8px]',
        d: 'M17 13.5 L16.4 26.5 M23 12 L22.4 28 M29 12.2 L28.6 27.6 M34.4 14 L34.4 25.6',
      },
      { tone: 'fill-snow', cx: 38.6, cy: 18, rx: 1.6, ry: 1.6 },
      { tone: 'fill-night', cx: 38.9, cy: 18, rx: 0.8, ry: 0.8 },
    ],
  },
  heron: {
    name: { fr: 'héron', es: 'garza' },
    the: { fr: 'le héron', es: 'la garza' },
    role: 'consommateur',
    level: 4,
    x: 132,
    eats: ['perche'],
    note: {
      fr: 'Le héron pêche des perches.',
      es: 'La garza pesca percas.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-water stroke-[1.2px]',
        d: 'M12 38 H36',
      },
      {
        tone: 'fill-none stroke-sun stroke-[1.3px]',
        d: 'M21 26 L21 38 M25 26 L26 38',
      },
      { tone: 'fill-stone', d: 'M12 22 L3 28 L13 26.5 Z' },
      { tone: 'fill-stone', cx: 21, cy: 22, rx: 10, ry: 6 },
      {
        tone: 'fill-foreground/30',
        d: 'M12 21 C16 17 24 18 28 22 C23 25 16 25 12 21 Z',
      },
      {
        tone: 'fill-none stroke-stone stroke-[3.2px]',
        d: 'M28 20 C34 18 26 11 31 7',
      },
      { tone: 'fill-stone', cx: 33, cy: 6, rx: 3.8, ry: 3 },
      {
        tone: 'fill-none stroke-foreground/70 stroke-[1.2px]',
        d: 'M31 4.6 L24.5 3',
      },
      { tone: 'fill-sun', d: 'M36 4.6 L47 7 L36 8 Z' },
      { tone: 'fill-night', cx: 34.2, cy: 5.6, rx: 0.8, ry: 0.8 },
    ],
  },
  bacteries: {
    name: { fr: 'bactéries', es: 'bacterias' },
    the: { fr: 'les bactéries', es: 'las bacterias' },
    role: 'decomposeur',
    level: -1,
    x: 290,
    eats: [],
    note: {
      fr: 'Les bactéries de la vase se nourrissent des restes des êtres vivants.',
      es: 'Las bacterias del fango se alimentan de los restos de los seres vivos.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[5px]',
        d: 'M8 12 l8 3 M27 9 l8 -2 M18 23 l9 2 M34 20 l7 4 M9 31 l8 -3 M27 33 l9 -1',
      },
      {
        tone: 'fill-none stroke-background/60 stroke-[1px]',
        d: 'M9.5 12.6 l5 1.8 M28.5 8.6 l5 -1.2 M19.5 23.4 l6 1.3 M35.2 20.7 l4.6 2.6 M10.5 30.5 l5 -1.9 M28.5 32.8 l6 -0.6',
      },
      { tone: 'fill-soil/70', cx: 22, cy: 15, rx: 2, ry: 2 },
      { tone: 'fill-soil/70', cx: 41, cy: 12, rx: 2, ry: 2 },
      { tone: 'fill-soil/70', cx: 5.5, cy: 21, rx: 2, ry: 2 },
      { tone: 'fill-soil/70', cx: 42, cy: 31, rx: 2, ry: 2 },
    ],
  },
  figuier: {
    name: { fr: 'figuier', es: 'higuerón' },
    the: { fr: 'le figuier', es: 'el higuerón' },
    role: 'producteur',
    level: 0,
    x: 94,
    eats: [],
    note: {
      fr: 'Le figuier pousse grâce à la lumière. Il ne mange aucun être vivant.',
      es: 'El higuerón crece gracias a la luz. No come a ningún ser vivo.',
    },
    shapes: [
      { tone: 'fill-soil', d: 'M20 39 L22 24 L26 24 L28 39 Z' },
      { tone: 'fill-leaf', cx: 13, cy: 19, rx: 9, ry: 7 },
      { tone: 'fill-leaf', cx: 35, cy: 19, rx: 9, ry: 7 },
      { tone: 'fill-leaf', cx: 24, cy: 14, rx: 15, ry: 11 },
      { tone: 'fill-ruby', cx: 14, cy: 17, rx: 2.2, ry: 2.4 },
      { tone: 'fill-ruby', cx: 24, cy: 9.5, rx: 2.2, ry: 2.4 },
      { tone: 'fill-ruby', cx: 33, cy: 15, rx: 2.2, ry: 2.4 },
      { tone: 'fill-ruby', cx: 22, cy: 20, rx: 2.2, ry: 2.4 },
      { tone: 'fill-ruby', cx: 38, cy: 21.5, rx: 2.2, ry: 2.4 },
    ],
  },
  cecropia: {
    name: { fr: 'cécropia', es: 'guarumo' },
    the: { fr: 'le cécropia', es: 'el guarumo' },
    role: 'producteur',
    level: 0,
    x: 266,
    eats: [],
    note: {
      fr: 'Le cécropia pousse vite au bord de la forêt, en pleine lumière.',
      es: 'El guarumo crece rápido en el borde del bosque, a plena luz.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-stone stroke-[1.8px]',
        d: 'M24.5 20 L11 13 M24.5 17 L37 12',
      },
      { tone: 'fill-stone', d: 'M22.8 39 L23.5 9 L25.5 9 L26.2 39 Z' },
      {
        tone: 'fill-none stroke-foreground/40 stroke-[0.8px]',
        d: 'M23 33 h3 M23.1 27 h2.8 M23.3 21 h2.4',
      },
      { tone: 'fill-leaf', cx: 10, cy: 11, rx: 8.5, ry: 6 },
      { tone: 'fill-leaf', cx: 38, cy: 10, rx: 8.5, ry: 6 },
      { tone: 'fill-leaf', cx: 24.5, cy: 7, rx: 9, ry: 6 },
      {
        tone: 'fill-none stroke-background/55 stroke-[0.7px]',
        d: 'M10 11 l-6.5 -3 M10 11 l-7.5 2 M10 11 l-3 5 M10 11 l3.5 5 M10 11 l7.5 1.5 M10 11 l6 -3.6 M10 11 l-0.5 -5.4 M38 10 l-6.5 -3 M38 10 l-7.5 2 M38 10 l-3 5 M38 10 l3.5 5 M38 10 l7.5 1.5 M38 10 l6 -3.6 M38 10 l-0.5 -5.4 M24.5 7 l-7 -2.6 M24.5 7 l-8 2 M24.5 7 l-3.4 5.2 M24.5 7 l3.6 5.2 M24.5 7 l8 2 M24.5 7 l7 -2.8 M24.5 7 l0 -5.4',
      },
    ],
  },
  agouti: {
    name: { fr: 'agouti', es: 'guatusa' },
    the: { fr: 'l’agouti', es: 'la guatusa' },
    role: 'consommateur',
    level: 1,
    x: 137,
    eats: ['figuier'],
    note: {
      fr: 'L’agouti ramasse les figues tombées au sol.',
      es: 'La guatusa, o agutí, recoge los higos caídos al suelo.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[2.2px]',
        d: 'M11 27 L10 37 M16 28 L16 37 M28 28 L28 37 M33 27 L34 37',
      },
      {
        tone: 'fill-soil',
        d: 'M6 26 C5 15 18 10.5 28 14 C34 16 37 20 36 27 C30 30.5 12 31 6 26 Z',
      },
      { tone: 'fill-soil', cx: 38, cy: 18.5, rx: 7, ry: 5.2 },
      { tone: 'fill-soil', d: 'M42 15.6 L47.6 19.6 L42 22.6 Z' },
      { tone: 'fill-soil', cx: 35, cy: 13, rx: 2.3, ry: 2.8 },
      {
        tone: 'fill-fire/50',
        d: 'M8 24 C9 17 17 13 25 14.5 C18 16 12 19 8 24 Z',
      },
      { tone: 'fill-night', cx: 40, cy: 17.4, rx: 1.1, ry: 1.1 },
    ],
  },
  toucan: {
    name: { fr: 'toucan', es: 'tucán' },
    the: { fr: 'le toucan', es: 'el tucán' },
    role: 'consommateur',
    level: 1,
    x: 51,
    eats: ['figuier'],
    note: {
      fr: 'Le toucan cueille les figues avec son grand bec.',
      es: 'El tucán arranca los higos con su gran pico.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[2.5px]',
        d: 'M3 35.5 H45',
      },
      { tone: 'fill-foreground/85', d: 'M12 30 L5 39 L17 33 Z' },
      {
        tone: 'fill-foreground/85',
        d: 'M10 30 C8 20 14 12 22 12 C28 12 30 18 28 26 C26 33 16 35.5 10 30 Z',
      },
      { tone: 'fill-foreground/85', cx: 24, cy: 11, rx: 6, ry: 5.5 },
      {
        tone: 'fill-sun',
        d: 'M24.5 14.5 C29 14.5 30.5 19 28.4 25 C24.5 24 22.5 19.5 24.5 14.5 Z',
      },
      {
        tone: 'fill-leaf',
        d: 'M28.5 7.5 C36 3.5 45 6.5 47 14 C42 13 34 14 29 14.6 Z',
      },
      {
        tone: 'fill-fire',
        d: 'M29 12.2 C35 11.2 41 11.8 46.2 13 L47 14 C42 13 34 14 29 14.6 Z',
      },
      {
        tone: 'fill-ruby',
        d: 'M43.4 8.2 C45.6 9.8 46.7 11.8 47 14 C45.4 13.6 44 13.4 42.4 13.3 Z',
      },
      { tone: 'fill-background', cx: 25.6, cy: 10, rx: 1.4, ry: 1.4 },
      { tone: 'fill-foreground', cx: 25.8, cy: 10, rx: 0.7, ry: 0.7 },
    ],
  },
  singe: {
    name: { fr: 'singe hurleur', es: 'mono aullador' },
    the: { fr: 'le singe hurleur', es: 'el mono aullador' },
    role: 'consommateur',
    level: 1,
    x: 223,
    eats: ['figuier', 'cecropia'],
    note: {
      fr: 'Le singe hurleur mange les feuilles et les fruits du figuier et du cécropia.',
      es: 'El mono aullador come hojas y frutos del higuerón y del guarumo.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[2.5px]',
        d: 'M2 37.5 H46',
      },
      {
        tone: 'fill-none stroke-foreground/70 stroke-[2.5px]',
        d: 'M15 31 C6 33 3 24 7 18 C9 15 12.5 17 10.5 20.5',
      },
      {
        tone: 'fill-foreground/70',
        d: 'M14 33 C12 22 16 14 24 14 C30 14 32 22 30 33 Z',
      },
      {
        tone: 'fill-none stroke-foreground/70 stroke-[2.8px]',
        d: 'M26 20 L35 24 L38.5 20 M22 31 L32 33 L36 36',
      },
      { tone: 'fill-foreground/70', cx: 29, cy: 11, rx: 6.5, ry: 6 },
      { tone: 'fill-soil', cx: 31.5, cy: 12, rx: 3.8, ry: 4 },
      { tone: 'fill-snow', cx: 30.4, cy: 10.6, rx: 0.8, ry: 0.8 },
      { tone: 'fill-snow', cx: 33.2, cy: 10.6, rx: 0.8, ry: 0.8 },
      { tone: 'fill-ruby', cx: 32, cy: 14, rx: 1.5, ry: 1.1 },
    ],
  },
  paresseux: {
    name: { fr: 'paresseux', es: 'perezoso' },
    the: { fr: 'le paresseux', es: 'el perezoso' },
    role: 'consommateur',
    level: 1,
    x: 309,
    eats: ['cecropia'],
    note: {
      fr: 'Le paresseux mâche lentement les feuilles du cécropia.',
      es: 'El perezoso mastica despacio las hojas del guarumo.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[3px]',
        d: 'M2 5.5 H46',
      },
      {
        tone: 'fill-none stroke-stone stroke-[3.5px]',
        d: 'M17 21 L12 7 M31 21 L36 7 M20 33 L18 38 M28 33 L30 38',
      },
      { tone: 'fill-stone', cx: 24, cy: 26, rx: 8.5, ry: 9.5 },
      { tone: 'fill-stone', cx: 24, cy: 14.5, rx: 6.2, ry: 5.6 },
      { tone: 'fill-snow', cx: 24, cy: 15, rx: 4.5, ry: 3.8 },
      {
        tone: 'fill-none stroke-soil stroke-[1.6px]',
        d: 'M20.6 13.8 L22.9 14.9 M27.4 13.8 L25.1 14.9',
      },
      { tone: 'fill-soil', cx: 24, cy: 16, rx: 0.9, ry: 0.8 },
      {
        tone: 'fill-none stroke-soil stroke-[0.7px]',
        d: 'M22.5 17.2 Q24 18.4 25.5 17.2',
      },
      {
        tone: 'fill-none stroke-foreground/60 stroke-[0.9px]',
        d: 'M10.6 4.4 l0.4 2.4 M12 4 l0 2.6 M13.4 4.4 l-0.4 2.4 M34.6 4.4 l0.4 2.4 M36 4 l0 2.6 M37.4 4.4 l-0.4 2.4',
      },
    ],
  },
  boa: {
    name: { fr: 'boa', es: 'boa' },
    the: { fr: 'le boa', es: 'la boa' },
    role: 'consommateur',
    level: 2,
    x: 94,
    eats: ['agouti', 'toucan'],
    note: {
      fr: 'Le boa attrape des agoutis et des toucans, puis les avale entiers.',
      es: 'La boa atrapa guatusas y tucanes y se los traga enteros.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-soil stroke-[4.6px]',
        d: 'M5 30 C5 21 39 21 39 30 C39 37.5 10 37.5 10 31 C10 26 32 26 32 31 C36 26 29 18 33.5 12',
      },
      {
        tone: 'fill-none stroke-sun/70 stroke-[1.6px] [stroke-dasharray:2.5_4]',
        d: 'M5 30 C5 21 39 21 39 30 C39 37.5 10 37.5 10 31 C10 26 32 26 32 31 C36 26 29 18 33.5 12',
      },
      { tone: 'fill-soil', cx: 36, cy: 10, rx: 4.8, ry: 3.2 },
      { tone: 'fill-snow', cx: 37.6, cy: 9.2, rx: 0.8, ry: 0.8 },
      {
        tone: 'fill-none stroke-ruby stroke-[0.8px]',
        d: 'M40.6 10.6 l3.6 0.5 l2.2 -1.4 M44.2 11.1 l2.4 1.2',
      },
    ],
  },
  ocelot: {
    name: { fr: 'ocelot', es: 'ocelote' },
    the: { fr: 'l’ocelot', es: 'el ocelote' },
    role: 'consommateur',
    level: 2,
    x: 266,
    eats: ['agouti', 'paresseux'],
    note: {
      fr: 'L’ocelot, un félin tacheté, chasse les agoutis et les paresseux.',
      es: 'El ocelote, un felino manchado, caza guatusas y perezosos.',
    },
    shapes: [
      {
        tone: 'fill-none stroke-sun stroke-[3px]',
        d: 'M9 22 C3 21 2 28 5.5 33',
      },
      {
        tone: 'fill-sun/80',
        d: 'M17 27 h3.6 v10 h-3.6 Z M26 27 h3.6 v10 h-3.6 Z',
      },
      {
        tone: 'fill-sun',
        d: 'M11 26 h3.6 v11 h-3.6 Z M31 26 h3.6 v11 h-3.6 Z',
      },
      { tone: 'fill-sun', cx: 22, cy: 23, rx: 14, ry: 6.5 },
      { tone: 'fill-sun', cx: 37, cy: 15, rx: 6.5, ry: 6 },
      { tone: 'fill-sun', cx: 33, cy: 9.6, rx: 2.3, ry: 2.3 },
      { tone: 'fill-sun', cx: 41, cy: 9.6, rx: 2.3, ry: 2.3 },
      { tone: 'fill-foreground/70', cx: 14, cy: 21.5, rx: 1.4, ry: 1.2 },
      { tone: 'fill-foreground/70', cx: 18.5, cy: 25, rx: 1.4, ry: 1.2 },
      { tone: 'fill-foreground/70', cx: 21, cy: 20, rx: 1.4, ry: 1.2 },
      { tone: 'fill-foreground/70', cx: 25, cy: 24.5, rx: 1.4, ry: 1.2 },
      { tone: 'fill-foreground/70', cx: 28, cy: 20.5, rx: 1.4, ry: 1.2 },
      { tone: 'fill-foreground/70', cx: 31.5, cy: 24.5, rx: 1.4, ry: 1.2 },
      {
        tone: 'fill-none stroke-foreground/70 stroke-[1.2px]',
        d: 'M3 25.6 h2.6 M3.4 29.4 h2.8',
      },
      { tone: 'fill-night', cx: 39.2, cy: 14, rx: 1, ry: 1.2 },
      { tone: 'fill-ruby', cx: 43, cy: 16.6, rx: 0.9, ry: 0.8 },
      {
        tone: 'fill-none stroke-foreground/50 stroke-[0.7px]',
        d: 'M42.6 18 L47 17.2 M42.6 19 L47 20',
      },
    ],
  },
  champignons: {
    name: { fr: 'champignons', es: 'hongos' },
    the: { fr: 'les champignons', es: 'los hongos' },
    role: 'decomposeur',
    level: -1,
    x: 290,
    eats: [],
    note: {
      fr: 'Les champignons se nourrissent du bois mort et des feuilles tombées.',
      es: 'Los hongos se alimentan de la madera muerta y de las hojas caídas.',
    },
    shapes: [
      {
        tone: 'fill-soil',
        d: 'M6 29 H42 C45.5 29 45.5 38 42 38 H6 C2.5 38 2.5 29 6 29 Z',
      },
      {
        tone: 'fill-none stroke-background/45 stroke-[0.8px]',
        d: 'M9 32 h10 M24 35 h12 M30 31.6 h8',
      },
      {
        tone: 'fill-stone',
        d: 'M15 29 v-8 h3.4 v8 Z M31 29 v-6 h2.8 v6 Z M39.4 29 v-2.4 h1.8 v2.4 Z',
      },
      { tone: 'fill-fire', d: 'M8.5 21 C8.5 12 25 12 25 21 Z' },
      { tone: 'fill-fire/80', d: 'M26.5 23 C26.5 16.5 38.5 16.5 38.5 23 Z' },
      { tone: 'fill-sun', d: 'M36.6 26.6 C36.6 23 44 23 44 26.6 Z' },
      { tone: 'fill-snow', cx: 13.5, cy: 17.6, rx: 1.1, ry: 1.1 },
      { tone: 'fill-snow', cx: 19.5, cy: 16.8, rx: 1.1, ry: 1.1 },
      { tone: 'fill-snow', cx: 32.5, cy: 20, rx: 0.9, ry: 0.9 },
    ],
  },
}

export const FOOD_WEBS: Record<EnvironmentId, Environment> = {
  mare: {
    name: { fr: 'Mare', es: 'Charca' },
    pitch: 76,
    species: [
      'algues',
      'lentilles',
      'tetard',
      'limnee',
      'libellule',
      'canard',
      'perche',
      'heron',
    ],
    decomposer: 'bacteries',
    missions: [
      {
        kind: 'arrows',
        from: 'algues',
        text: {
          fr: 'Qui mange les algues ? Touche les algues, puis un animal qui les mange. Deux flèches sont à tracer.',
          es: '¿Quién come las algas? Toca las algas y después un animal que las come. Hay dos flechas por trazar.',
        },
        done: {
          fr: 'Deux flèches partent des algues : elles sont mangées par le têtard et par la limnée.',
          es: 'Dos flechas salen de las algas: las comen el renacuajo y el caracol de agua.',
        },
      },
      {
        kind: 'arrows',
        text: {
          fr: 'Complète le réseau de la mare. Le carnet, sous le dessin, dit ce que mange chaque animal.',
          es: 'Completa la red de la charca. La libreta, bajo el dibujo, dice qué come cada animal.',
        },
        done: {
          fr: 'Le réseau est complet : neuf flèches. Une chaîne parmi d’autres : algues → têtard → perche → héron.',
          es: 'La red está completa: nueve flechas. Una cadena entre otras: algas → renacuajo → perca → garza.',
        },
      },
      {
        kind: 'roles',
        pick: 'producteur',
        text: {
          fr: 'Touche tous les producteurs : les êtres vivants qui ne mangent aucun autre être vivant.',
          es: 'Toca todos los productores: los seres vivos que no comen a ningún otro ser vivo.',
        },
        done: {
          fr: 'Les algues et les lentilles d’eau sont les producteurs. Avec la lumière, l’eau, l’air et les sels minéraux, elles fabriquent leur propre matière.',
          es: 'Las algas y las lentejas de agua son los productores. Con la luz, el agua, el aire y las sales minerales, fabrican su propia materia.',
        },
      },
      {
        kind: 'roles',
        pick: 'sommet',
        text: {
          fr: 'Touche les animaux que personne ne mange dans ce réseau.',
          es: 'Toca los animales que nadie se come en esta red.',
        },
        done: {
          fr: 'Aucune flèche ne part du héron ni du canard. Tous les animaux du réseau sont des consommateurs : ils mangent d’autres êtres vivants.',
          es: 'Ninguna flecha sale de la garza ni del pato. Todos los animales de la red son consumidores: comen a otros seres vivos.',
        },
      },
      {
        kind: 'roles',
        pick: 'decomposeur',
        text: {
          fr: 'Où sont les décomposeurs ? Ils se nourrissent des restes : feuilles mortes, animaux morts, excréments.',
          es: '¿Dónde están los descomponedores? Se alimentan de los restos: hojas muertas, animales muertos, excrementos.',
        },
        done: {
          fr: 'Les bactéries de la vase transforment les restes en sels minéraux. Les producteurs s’en servent pour pousser.',
          es: 'Las bacterias del fango transforman los restos en sales minerales. Los productores las usan para crecer.',
        },
      },
      {
        kind: 'remove',
        target: 'perche',
        text: {
          fr: 'Imagine que les perches disparaissent. Touche la perche pour la retirer et regarde ce qui change.',
          es: 'Imagina que las percas desaparecen. Toca la perca para retirarla y mira qué cambia.',
        },
        done: {
          fr: 'Dans ce réseau, le héron ne mangeait que des perches : il n’a plus rien à manger. Le têtard et la larve de libellule sont moins mangés.',
          es: 'En esta red, la garza solo comía percas: ya no tiene nada que comer. El renacuajo y la larva de libélula son menos comidos.',
        },
      },
      {
        kind: 'starve',
        victim: 'heron',
        text: {
          fr: 'Retire un seul producteur pour que le héron n’ait plus rien à manger.',
          es: 'Retira un solo productor para que la garza no tenga nada que comer.',
        },
        done: {
          fr: 'Sans algues, plus de têtards, puis plus de larves de libellule ni de perches. Le héron ne mange pas d’algues, mais il en dépend.',
          es: 'Sin algas, no hay renacuajos, y luego no hay larvas de libélula ni percas. La garza no come algas, pero depende de ellas.',
        },
      },
    ],
  },
  lisiere: {
    name: { fr: 'Lisière de forêt tropicale', es: 'Borde del bosque tropical' },
    pitch: 96,
    species: [
      'figuier',
      'cecropia',
      'toucan',
      'agouti',
      'singe',
      'paresseux',
      'boa',
      'ocelot',
    ],
    decomposer: 'champignons',
    missions: [
      {
        kind: 'arrows',
        from: 'figuier',
        text: {
          fr: 'Qui mange les figues ? Touche le figuier, puis un animal qui mange ses fruits. Trois flèches sont à tracer.',
          es: '¿Quién come los higos? Toca el higuerón y después un animal que come sus frutos. Hay tres flechas por trazar.',
        },
        done: {
          fr: 'Trois flèches partent du figuier : ses figues sont mangées par le toucan, l’agouti et le singe hurleur.',
          es: 'Tres flechas salen del higuerón: sus higos los comen el tucán, la guatusa y el mono aullador.',
        },
      },
      {
        kind: 'arrows',
        text: {
          fr: 'Complète le réseau de la lisière. Le carnet, sous le dessin, dit ce que mange chaque animal.',
          es: 'Completa la red del borde del bosque. La libreta, bajo el dibujo, dice qué come cada animal.',
        },
        done: {
          fr: 'Le réseau est complet : neuf flèches. Une chaîne parmi d’autres : cécropia → paresseux → ocelot.',
          es: 'La red está completa: nueve flechas. Una cadena entre otras: guarumo → perezoso → ocelote.',
        },
      },
      {
        kind: 'roles',
        pick: 'producteur',
        text: {
          fr: 'Touche tous les producteurs : les êtres vivants qui ne mangent aucun autre être vivant.',
          es: 'Toca todos los productores: los seres vivos que no comen a ningún otro ser vivo.',
        },
        done: {
          fr: 'Le figuier et le cécropia sont les producteurs. Avec la lumière, l’eau, l’air et les sels minéraux, ils fabriquent leur propre matière.',
          es: 'El higuerón y el guarumo son los productores. Con la luz, el agua, el aire y las sales minerales, fabrican su propia materia.',
        },
      },
      {
        kind: 'roles',
        pick: 'sommet',
        text: {
          fr: 'Touche les animaux que personne ne mange dans ce réseau.',
          es: 'Toca los animales que nadie se come en esta red.',
        },
        done: {
          fr: 'Aucune flèche ne part du boa, de l’ocelot ni du singe hurleur. Tous les animaux du réseau sont des consommateurs : ils mangent d’autres êtres vivants.',
          es: 'Ninguna flecha sale de la boa, del ocelote ni del mono aullador. Todos los animales de la red son consumidores: comen a otros seres vivos.',
        },
      },
      {
        kind: 'roles',
        pick: 'decomposeur',
        text: {
          fr: 'Où sont les décomposeurs ? Ils se nourrissent des restes : feuilles mortes, animaux morts, excréments.',
          es: '¿Dónde están los descomponedores? Se alimentan de los restos: hojas muertas, animales muertos, excrementos.',
        },
        done: {
          fr: 'Les champignons transforment le bois mort et les feuilles tombées en sels minéraux. Les arbres s’en servent pour pousser.',
          es: 'Los hongos transforman la madera muerta y las hojas caídas en sales minerales. Los árboles las usan para crecer.',
        },
      },
      {
        kind: 'remove',
        target: 'agouti',
        text: {
          fr: 'Imagine que les agoutis disparaissent. Touche l’agouti pour le retirer et regarde ce qui change.',
          es: 'Imagina que las guatusas desaparecen. Toca la guatusa para retirarla y mira qué cambia.',
        },
        done: {
          fr: 'Le boa et l’ocelot perdent une proie : ils ont moins à manger. Les figues du figuier sont moins mangées.',
          es: 'La boa y el ocelote pierden una presa: tienen menos que comer. Los higos del higuerón son menos comidos.',
        },
      },
      {
        kind: 'starve',
        victim: 'boa',
        text: {
          fr: 'Retire un seul producteur pour que le boa n’ait plus rien à manger.',
          es: 'Retira un solo productor para que la boa no tenga nada que comer.',
        },
        done: {
          fr: 'Sans figuier, plus d’agoutis ni de toucans : le boa n’a plus de proies. Le boa ne mange pas de figues, mais il en dépend.',
          es: 'Sin higuerón, no hay guatusas ni tucanes: la boa se queda sin presas. La boa no come higos, pero depende de ellos.',
        },
      },
    ],
  },
}

export const FOOD_WEB_TEXT = {
  environment: { fr: 'Milieu', es: 'Medio' },
  legend: {
    fr: 'La flèche → se lit « est mangé par ».',
    es: 'La flecha → se lee «es comido por».',
  },
  remains: {
    fr: 'restes des êtres vivants',
    es: 'restos de los seres vivos',
  },
  notesTitle: { fr: 'Carnet d’observation', es: 'Libreta de observación' },
  prompt: {
    fr: 'Touche maintenant l’animal qui mange {the}.',
    es: 'Toca ahora el animal que come {the}.',
  },
  reversed: {
    fr: 'La flèche part de celui qui est mangé. Touche d’abord {eaten}, puis {eater}.',
    es: 'La flecha sale del que es comido. Toca primero {eaten} y después {eater}.',
  },
  startWith: {
    fr: 'Commence par toucher {the} : la flèche part de lui.',
    es: 'Empieza tocando {the}: la flecha sale de ahí.',
  },
  toProducer: {
    fr: 'Aucune flèche n’arrive sur un producteur : il ne mange aucun être vivant.',
    es: 'Ninguna flecha llega a un productor: no come a ningún ser vivo.',
  },
  noLink: {
    fr: 'Pas de flèche entre ces deux-là. Relis le carnet : « {note} »',
    es: 'No hay flecha entre esos dos. Vuelve a leer la libreta: «{note}»',
  },
  already: {
    fr: 'Cette flèche est déjà tracée. Cherches-en une autre.',
    es: 'Esa flecha ya está trazada. Busca otra.',
  },
  leftOne: {
    fr: 'C’est juste. Il reste 1 flèche à tracer.',
    es: 'Correcto. Falta 1 flecha por trazar.',
  },
  leftMany: {
    fr: 'C’est juste. Il reste {count} flèches à tracer.',
    es: 'Correcto. Faltan {count} flechas por trazar.',
  },
  roleMore: {
    fr: 'Oui. Il en reste à trouver.',
    es: 'Sí. Quedan más por encontrar.',
  },
  notProducer: {
    fr: 'Relis : « {note} » Un producteur ne mange aucun être vivant.',
    es: 'Vuelve a leer: «{note}» Un productor no come a ningún ser vivo.',
  },
  notDecomposer: {
    fr: 'Relis : « {note} » Un décomposeur se nourrit de restes : cherche tout en bas du dessin.',
    es: 'Vuelve a leer: «{note}» Un descomponedor se alimenta de restos: busca en la parte de abajo del dibujo.',
  },
  notAnimal: {
    fr: 'Cherche parmi les animaux : il en faut un dont aucune flèche ne part.',
    es: 'Busca entre los animales: hace falta uno del que no salga ninguna flecha.',
  },
  isEaten: {
    fr: 'Regarde {the} : une flèche en part. Un autre animal mange cet être vivant.',
    es: 'Mira {the}: de ahí sale una flecha. Otro animal se come a ese ser vivo.',
  },
  putBack: {
    fr: 'Remets cette espèce en la touchant, puis retire {the}.',
    es: 'Devuelve esa especie tocándola y después retira {the}.',
  },
  notAProducer: {
    fr: 'Tu as retiré un consommateur. Remets-le en le touchant, puis choisis un producteur, tout en bas.',
    es: 'Retiraste un consumidor. Devuélvelo tocándolo y elige un productor, abajo del todo.',
  },
  stillFed: {
    fr: '{The} a encore à manger. Suis les flèches à l’envers, depuis {the} jusqu’en bas.',
    es: '{The} todavía tiene qué comer. Sigue las flechas al revés, desde {the} hasta abajo.',
  },
  next: { fr: 'Suite', es: 'Siguiente' },
  restart: { fr: 'Recommencer', es: 'Empezar de nuevo' },
  skip: { fr: 'Passer', es: 'Saltar' },
  statArrows: { fr: 'Flèches tracées', es: 'Flechas trazadas' },
  statChain: { fr: 'Plus longue chaîne', es: 'Cadena más larga' },
  links: { fr: 'maillons', es: 'eslabones' },
  statFound: { fr: 'Trouvés', es: 'Encontrados' },
  statStarved: { fr: 'Sans nourriture', es: 'Sin alimento' },
  statHungry: { fr: 'Moins à manger', es: 'Menos alimento' },
  statFreed: { fr: 'Moins mangés', es: 'Menos comidos' },
  selected: { fr: 'choisi', es: 'elegido' },
  found: { fr: 'trouvé', es: 'encontrado' },
  toFix: { fr: 'à revoir', es: 'por revisar' },
  removed: { fr: 'retiré', es: 'retirado' },
  starved: { fr: 'plus rien à manger', es: 'sin nada que comer' },
  hungry: { fr: 'moins à manger', es: 'menos que comer' },
  freed: { fr: 'moins mangé', es: 'menos comido' },
  readArrows: {
    fr: 'Une flèche va de l’être vivant mangé vers celui qui le mange. Plusieurs chaînes alimentaires qui se croisent forment un réseau.',
    es: 'Una flecha va del ser vivo comido hacia el que se lo come. Varias cadenas alimentarias que se cruzan forman una red.',
  },
  readRoles: {
    fr: 'Les producteurs fabriquent leur matière avec la lumière. Les consommateurs mangent d’autres êtres vivants. Les décomposeurs transforment les restes en sels minéraux.',
    es: 'Los productores fabrican su materia con la luz. Los consumidores comen a otros seres vivos. Los descomponedores transforman los restos en sales minerales.',
  },
  readRemove: {
    fr: 'Ce réseau est simplifié : dans la nature, un animal a souvent d’autres nourritures. Retire une espèce et regarde qui en dépend.',
    es: 'Esta red está simplificada: en la naturaleza, un animal suele tener otros alimentos. Retira una especie y mira quién depende de ella.',
  },
  starvedList: {
    fr: 'N’ont plus rien à manger : {list}.',
    es: 'Ya no tienen qué comer: {list}.',
  },
  hungryList: {
    fr: 'Ont moins à manger : {list}.',
    es: 'Tienen menos que comer: {list}.',
  },
  freedList: {
    fr: 'Sont moins mangés : {list}.',
    es: 'Son menos comidos: {list}.',
  },
  noEffect: {
    fr: 'Personne d’autre n’est touché dans ce réseau.',
    es: 'Nadie más resulta afectado en esta red.',
  },
} satisfies Record<string, L10n>
