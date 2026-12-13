import type { L10n } from '@/lib/i18n/types'
import type {
  Animal,
  AnimalId,
  Attribute,
  AttributeId,
  ClassificationMission,
  TokenStatus,
} from '@/lib/labs/classification/types'

export const DIAGRAM_WIDTH = 360
export const DIAGRAM_MARGIN = 4
export const TOKEN_WIDTH = 54
export const TOKEN_HEIGHT = 60
export const TOKEN_CENTER = 27
export const TOKEN_NAME_Y = 55
export const TOKEN_BADGE_X = 46
export const TOKEN_BADGE_Y = 8
export const BOX_PAD = 5
export const BOX_HEADER = 15
export const BOX_LABEL_X = 6
export const BOX_LABEL_Y = 11
export const FLOW_GAP = 4
/** Width counted for one letter of a box label, to keep the label inside its box. */
export const LABEL_CHAR = 5
/** Names longer than this are squeezed to `NAME_FIT`. */
export const LONG_NAME = 10
export const NAME_FIT = 50
/** Places a drawing of 48 by 40 at the top of a tile. */
export const SPRITE_TRANSFORM = 'translate(5 3) scale(0.92)'

/** Box colours, from the outer box inwards. */
export const BOX_TONES: string[] = [
  'fill-water/8 stroke-water',
  'fill-leaf/10 stroke-leaf',
  'fill-sun/15 stroke-sun',
  'fill-ruby/10 stroke-ruby',
]

export const TOKEN_TONES: Record<TokenStatus, string> = {
  todo: 'fill-card stroke-foreground/25',
  wrong: 'fill-bad/10 stroke-bad',
  done: 'fill-good/10 stroke-good',
}

export const ANIMAL_IDS: AnimalId[] = [
  'chat',
  'chauve-souris',
  'colibri',
  'grenouille',
  'lezard',
  'truite',
  'fourmi',
  'papillon',
  'araignee',
  'escargot',
]

/** From the widest attribute to the narrowest: the order of the boxes and of the buttons. */
export const ATTRIBUTE_IDS: AttributeId[] = [
  'yeux-bouche',
  'squelette',
  'membres',
  'poils',
  'plumes',
  'nageoires',
  'articule',
  'six-pattes',
  'huit-pattes',
  'coquille',
]

export const ATTRIBUTES: Record<AttributeId, Attribute> = {
  'yeux-bouche': {
    label: { fr: 'yeux et bouche', es: 'ojos y boca' },
    short: { fr: 'yeux, bouche', es: 'ojos, boca' },
    group: {
      fr: 'tous les animaux de la collection',
      es: 'todos los animales de la colección',
    },
    hint: {
      fr: 'Regarde la tête sur le dessin : cherche les yeux et la bouche.',
      es: 'Mira la cabeza en el dibujo: busca los ojos y la boca.',
    },
  },
  squelette: {
    label: { fr: 'squelette interne (os)', es: 'esqueleto interno (huesos)' },
    short: { fr: 'squelette interne', es: 'esqueleto interno' },
    group: { fr: 'les vertébrés', es: 'los vertebrados' },
    hint: {
      fr: 'Un squelette interne est fait d’os, cachés à l’intérieur du corps. Une coquille ou une carapace sont à l’extérieur.',
      es: 'Un esqueleto interno está hecho de huesos, escondidos dentro del cuerpo. Una concha o un caparazón están por fuera.',
    },
  },
  membres: {
    label: { fr: 'quatre membres', es: 'cuatro extremidades' },
    short: { fr: 'quatre membres', es: 'cuatro extremidades' },
    group: { fr: 'les tétrapodes', es: 'los tetrápodos' },
    hint: {
      fr: 'Un membre est une patte, un bras ou une aile, avec des os dedans. Les nageoires à rayons ne sont pas des membres.',
      es: 'Una extremidad es una pata, un brazo o un ala, con huesos dentro. Las aletas con radios no son extremidades.',
    },
  },
  poils: {
    label: { fr: 'poils et mamelles', es: 'pelo y mamas' },
    short: { fr: 'poils, mamelles', es: 'pelo, mamas' },
    group: { fr: 'les mammifères', es: 'los mamíferos' },
    hint: {
      fr: 'Les mamelles donnent du lait aux petits. Seuls les animaux à vrais poils en ont.',
      es: 'Las mamas dan leche a las crías. Solo las tienen los animales con pelo verdadero.',
    },
  },
  plumes: {
    label: { fr: 'plumes', es: 'plumas' },
    short: { fr: 'plumes', es: 'plumas' },
    group: { fr: 'les oiseaux', es: 'las aves' },
    hint: {
      fr: 'Une plume a une tige et des barbes. L’aile de la chauve-souris est en peau, celle du papillon porte de fines écailles.',
      es: 'Una pluma tiene un eje y barbas. El ala del murciélago es de piel y la de la mariposa lleva escamas finas.',
    },
  },
  nageoires: {
    label: { fr: 'nageoires à rayons', es: 'aletas con radios' },
    short: { fr: 'nageoires à rayons', es: 'aletas con radios' },
    group: {
      fr: 'les poissons à nageoires rayonnées',
      es: 'los peces de aletas con radios',
    },
    hint: {
      fr: 'Une nageoire à rayons est une peau fine tendue sur de petites baguettes. Cherche-les sur le dessin.',
      es: 'Una aleta con radios es una piel fina tensada sobre varillas pequeñas. Búscalas en el dibujo.',
    },
  },
  articule: {
    label: {
      fr: 'squelette externe, pattes articulées',
      es: 'esqueleto externo, patas articuladas',
    },
    short: { fr: 'pattes articulées', es: 'patas articuladas' },
    group: { fr: 'les arthropodes', es: 'los artrópodos' },
    hint: {
      fr: 'Un squelette externe est une enveloppe dure autour du corps. Les pattes articulées se plient en plusieurs morceaux.',
      es: 'Un esqueleto externo es una cubierta dura alrededor del cuerpo. Las patas articuladas se doblan en varios segmentos.',
    },
  },
  'six-pattes': {
    label: { fr: 'six pattes', es: 'seis patas' },
    short: { fr: 'six pattes', es: 'seis patas' },
    group: { fr: 'les insectes', es: 'los insectos' },
    hint: {
      fr: 'Compte les pattes sur le dessin, une par une.',
      es: 'Cuenta las patas en el dibujo, una por una.',
    },
  },
  'huit-pattes': {
    label: { fr: 'huit pattes', es: 'ocho patas' },
    short: { fr: 'huit pattes', es: 'ocho patas' },
    group: { fr: 'les arachnides', es: 'los arácnidos' },
    hint: {
      fr: 'Compte les pattes sur le dessin, une par une.',
      es: 'Cuenta las patas en el dibujo, una por una.',
    },
  },
  coquille: {
    label: { fr: 'coquille', es: 'concha' },
    short: { fr: 'coquille', es: 'concha' },
    group: { fr: 'les mollusques à coquille', es: 'los moluscos con concha' },
    hint: {
      fr: 'Une coquille est une maison dure, d’une seule pièce, que l’animal porte sur son dos.',
      es: 'Una concha es una casa dura, de una sola pieza, que el animal lleva sobre el lomo.',
    },
  },
}

export const ANIMALS: Record<AnimalId, Animal> = {
  chat: {
    name: { fr: 'chat', es: 'gato' },
    the: { fr: 'le chat', es: 'el gato' },
    has: ['yeux-bouche', 'squelette', 'membres', 'poils'],
    shapes: [
      {
        tone: 'fill-none stroke-fire stroke-[3.5px]',
        d: 'M10 22 C4 20 3 11 8 6',
      },
      { tone: 'fill-fire/80', d: 'M18 27 h4 v10 h-4 Z M27 27 h4 v10 h-4 Z' },
      { tone: 'fill-fire', d: 'M12 26 h4 v11 h-4 Z M32 26 h4 v11 h-4 Z' },
      { tone: 'fill-fire', cx: 23, cy: 23, rx: 14, ry: 7.5 },
      { tone: 'fill-fire', cx: 37, cy: 14, rx: 7, ry: 6.5 },
      {
        tone: 'fill-fire',
        d: 'M31.5 10 L32 2.5 L37 8 Z M38 8 L43 2.5 L43.5 10.5 Z',
      },
      {
        tone: 'fill-none stroke-soil/70 stroke-[1.5px]',
        d: 'M18 16.5 v5 M23 16 v5 M28 16.5 v5',
      },
      { tone: 'fill-night', cx: 39.5, cy: 13, rx: 1.3, ry: 1.6 },
      { tone: 'fill-ruby', cx: 43.6, cy: 15.6, rx: 1, ry: 0.8 },
      {
        tone: 'fill-none stroke-foreground/50 stroke-[0.7px]',
        d: 'M43 17 L47.5 16 M43 18 L47.5 19',
      },
    ],
  },
  'chauve-souris': {
    name: { fr: 'chauve-souris', es: 'murciélago' },
    the: { fr: 'la chauve-souris', es: 'el murciélago' },
    has: ['yeux-bouche', 'squelette', 'membres', 'poils'],
    shapes: [
      {
        tone: 'fill-soil/70',
        d: 'M21 14 L4 6 C6 12 4 16 1.5 20 C6 19 9 21 10 26 C13 22 16 23 18 28 L21 23 Z',
      },
      {
        tone: 'fill-soil/70',
        d: 'M27 14 L44 6 C42 12 44 16 46.5 20 C42 19 39 21 38 26 C35 22 32 23 30 28 L27 23 Z',
      },
      {
        tone: 'fill-none stroke-soil stroke-[0.9px]',
        d: 'M21 14 L10 26 M21 14 L1.5 20 M27 14 L38 26 M27 14 L46.5 20',
      },
      {
        tone: 'fill-none stroke-soil stroke-[1.4px]',
        d: 'M22.5 27 v5 M25.5 27 v5',
      },
      { tone: 'fill-soil', cx: 24, cy: 20, rx: 4.5, ry: 8.5 },
      { tone: 'fill-soil', cx: 24, cy: 10, rx: 4.5, ry: 4 },
      {
        tone: 'fill-soil',
        d: 'M20 8.5 L19.5 1.5 L23.5 6.5 Z M28 8.5 L28.5 1.5 L24.5 6.5 Z',
      },
      { tone: 'fill-snow', cx: 22.3, cy: 9.8, rx: 0.9, ry: 0.9 },
      { tone: 'fill-snow', cx: 25.7, cy: 9.8, rx: 0.9, ry: 0.9 },
    ],
  },
  colibri: {
    name: { fr: 'colibri', es: 'colibrí' },
    the: { fr: 'le colibri', es: 'el colibrí' },
    has: ['yeux-bouche', 'squelette', 'membres', 'plumes'],
    shapes: [
      { tone: 'fill-jade/80', d: 'M13 25 L2 34 L9 21 Z' },
      {
        tone: 'fill-jade/35',
        d: 'M24 16 C22 7 18 3 14 1 C15 8 18 13 21 18 Z',
      },
      {
        tone: 'fill-none stroke-foreground/60 stroke-[1px]',
        d: 'M22 28 v4 M25 28 v4',
      },
      {
        tone: 'fill-jade',
        d: 'M12 26 C12 18 22 13 30 14 C35 15 36 20 32 24 C27 29 18 30 12 26 Z',
      },
      {
        tone: 'fill-ruby',
        d: 'M22 27 C27 26 31 23 33 19 C33 23 30 27 26 28 Z',
      },
      {
        tone: 'fill-jade/55',
        d: 'M22 17 C16 6 9 3 3 2 C6 10 11 17 19 22 Z',
      },
      { tone: 'fill-jade', cx: 33, cy: 14, rx: 5, ry: 4.6 },
      { tone: 'fill-foreground/80', d: 'M37.5 13 L47.5 11.5 L37.5 15 Z' },
      { tone: 'fill-night', cx: 34.5, cy: 13, rx: 1.1, ry: 1.1 },
    ],
  },
  grenouille: {
    name: { fr: 'grenouille', es: 'rana' },
    the: { fr: 'la grenouille', es: 'la rana' },
    has: ['yeux-bouche', 'squelette', 'membres'],
    shapes: [
      {
        tone: 'fill-leaf/75',
        d: 'M11 27 C3 24 1 33 6 36 L16 36 L15 30 Z M37 27 C45 24 47 33 42 36 L32 36 L33 30 Z',
      },
      { tone: 'fill-leaf', cx: 24, cy: 26, rx: 13, ry: 9 },
      { tone: 'fill-snow/60', cx: 24, cy: 29, rx: 8, ry: 5.5 },
      {
        tone: 'fill-none stroke-leaf stroke-[3px]',
        d: 'M18 30 L16 37 M30 30 L32 37',
      },
      {
        tone: 'fill-none stroke-leaf stroke-[1.6px]',
        d: 'M13 37.5 h6 M29 37.5 h6',
      },
      { tone: 'fill-leaf', cx: 24, cy: 17, rx: 11.5, ry: 7 },
      { tone: 'fill-leaf', cx: 16.5, cy: 10, rx: 4.2, ry: 4.2 },
      { tone: 'fill-leaf', cx: 31.5, cy: 10, rx: 4.2, ry: 4.2 },
      { tone: 'fill-snow', cx: 16.5, cy: 10, rx: 2.6, ry: 2.6 },
      { tone: 'fill-snow', cx: 31.5, cy: 10, rx: 2.6, ry: 2.6 },
      { tone: 'fill-night', cx: 16.5, cy: 10, rx: 1.3, ry: 1.3 },
      { tone: 'fill-night', cx: 31.5, cy: 10, rx: 1.3, ry: 1.3 },
      {
        tone: 'fill-none stroke-foreground/60 stroke-[1px]',
        d: 'M15 19 Q24 24 33 19',
      },
    ],
  },
  lezard: {
    name: { fr: 'lézard', es: 'lagartija' },
    the: { fr: 'le lézard', es: 'la lagartija' },
    has: ['yeux-bouche', 'squelette', 'membres'],
    shapes: [
      {
        tone: 'fill-none stroke-jade/60 stroke-[2.2px]',
        d: 'M32 27 L31 32.5 L35 33.5 M17 29 L14 34 L18 35.5',
      },
      {
        tone: 'fill-jade',
        d: 'M2 33 C10 33 14 28 20 25 C25 22.5 31 22 36 22 C40 22 44 21 46 23 C47.5 25 45 27 42 27 C38 27.5 35 29 30 29.5 C24 30 18 31 14 33 C10 35 5 35 2 33 Z',
      },
      {
        tone: 'fill-none stroke-jade stroke-[2.2px]',
        d: 'M36 27 L38 33 L42 33.5 M22 28.5 L20 34.5 L25 35.5',
      },
      {
        tone: 'fill-none stroke-foreground/35 stroke-[1px]',
        d: 'M21 26.5 l2.5 -1.2 M26 24.6 l2.6 -0.8 M31 23.6 l2.6 -0.4',
      },
      { tone: 'fill-night', cx: 42.5, cy: 23.6, rx: 1, ry: 1 },
    ],
  },
  truite: {
    name: { fr: 'truite', es: 'trucha' },
    the: { fr: 'la truite', es: 'la trucha' },
    has: ['yeux-bouche', 'squelette', 'nageoires'],
    shapes: [
      {
        tone: 'fill-water/55',
        d: 'M9 20 L1 11 L4 20 L1 29 Z M19 12.5 L23 4.5 L31 11.5 Z M18 27.5 L20 33.5 L25 28.5 Z M31 26 L32 32 L36 25 Z',
      },
      {
        tone: 'fill-none stroke-foreground/50 stroke-[0.6px]',
        d: 'M8 20 L2.5 13.5 M8 20 L3.5 17 M8 20 L3.5 23 M8 20 L2.5 26.5 M21 12 L23.5 6 M24 11.8 L26 7.5 M27 11.6 L28.5 9.5 M19.5 28 L20.5 32 M22 28.3 L21.6 31 M32.2 26.5 L32.5 30.5 M34 26 L33.6 29',
      },
      {
        tone: 'fill-water',
        d: 'M7 20 C14 9 33 9 43 17.5 C45.5 19.5 45.5 20.5 43 22.5 C33 31 14 31 7 20 Z',
      },
      {
        tone: 'fill-snow/70',
        d: 'M12 23 C20 29.5 32 29 40 23.5 C32 26 20 26.5 12 23 Z',
      },
      { tone: 'fill-night/60', cx: 18, cy: 17, rx: 0.9, ry: 0.9 },
      { tone: 'fill-night/60', cx: 24, cy: 15.5, rx: 0.9, ry: 0.9 },
      { tone: 'fill-night/60', cx: 30, cy: 16.5, rx: 0.9, ry: 0.9 },
      { tone: 'fill-night/60', cx: 22, cy: 20, rx: 0.9, ry: 0.9 },
      {
        tone: 'fill-none stroke-foreground/45 stroke-[0.7px]',
        d: 'M36 15 C34.5 18 34.5 21 36 24 M44.6 20 L41.5 21',
      },
      { tone: 'fill-snow', cx: 39.5, cy: 18, rx: 1.6, ry: 1.6 },
      { tone: 'fill-night', cx: 39.8, cy: 18, rx: 0.8, ry: 0.8 },
    ],
  },
  fourmi: {
    name: { fr: 'fourmi', es: 'hormiga' },
    the: { fr: 'la fourmi', es: 'la hormiga' },
    has: ['yeux-bouche', 'articule', 'six-pattes'],
    shapes: [
      {
        tone: 'fill-none stroke-ruby stroke-[1.4px]',
        d: 'M27 18 L22 12 L17 8 M29 17.5 L29.5 11 L27 5.5 M31 18 L35 12 L40 9 M27 22 L22 28 L17 32 M29 22.5 L29.5 29 L27 34.5 M31 22 L35 28 L40 31',
      },
      {
        tone: 'fill-none stroke-ruby stroke-[1px]',
        d: 'M41 17.5 L44 13.5 L47 13 M41 22.5 L44 26.5 L47 27',
      },
      { tone: 'fill-ruby', cx: 15, cy: 20, rx: 8.5, ry: 6 },
      { tone: 'fill-ruby', cx: 23.6, cy: 20, rx: 1.8, ry: 1.4 },
      { tone: 'fill-ruby', cx: 29, cy: 20, rx: 5, ry: 3.4 },
      { tone: 'fill-ruby', cx: 38, cy: 20, rx: 4.2, ry: 4 },
      { tone: 'fill-night', cx: 39.5, cy: 17.6, rx: 0.9, ry: 0.9 },
      { tone: 'fill-night', cx: 39.5, cy: 22.4, rx: 0.9, ry: 0.9 },
    ],
  },
  papillon: {
    name: { fr: 'papillon', es: 'mariposa' },
    the: { fr: 'le papillon', es: 'la mariposa' },
    has: ['yeux-bouche', 'articule', 'six-pattes'],
    shapes: [
      {
        tone: 'fill-water/65',
        d: 'M25 24 C13 21 7 9 13 5 C20 6 24 15 26 23 Z',
      },
      {
        tone: 'fill-water',
        d: 'M27 23 C20 6 36 1 44 6 C47 13 39 21 29 24.5 Z',
      },
      { tone: 'fill-sun', cx: 38, cy: 10, rx: 2, ry: 2 },
      { tone: 'fill-sun', cx: 14.5, cy: 10, rx: 1.5, ry: 1.5 },
      {
        tone: 'fill-none stroke-foreground/30 stroke-[0.6px]',
        d: 'M28 23 L41 8 M28 23 L35 6',
      },
      {
        tone: 'fill-none stroke-foreground/40 stroke-[1.1px]',
        d: 'M25.2 27.8 L23 31.5 L22.5 36 M28.4 28 L29 32 L28.6 36.5 M31 27 L34.5 30.5 L36 35.5',
      },
      {
        tone: 'fill-none stroke-foreground/75 stroke-[1.1px]',
        d: 'M24 27.5 L21 31 L20 36 M27 28 L27 32 L26 36.5 M30 27.5 L32.5 31 L33.5 36',
      },
      {
        tone: 'fill-none stroke-foreground/75 stroke-[0.8px]',
        d: 'M34.5 23 C36 18 39 16 42.5 16.5 M35 23.5 C38 20.5 41 20 44 21.5',
      },
      { tone: 'fill-foreground/75', cx: 18, cy: 27, rx: 8, ry: 2.3 },
      { tone: 'fill-foreground/75', cx: 28, cy: 26, rx: 4, ry: 3 },
      { tone: 'fill-foreground/75', cx: 33.5, cy: 25, rx: 2.6, ry: 2.5 },
      { tone: 'fill-background', cx: 34.5, cy: 24.6, rx: 0.8, ry: 0.8 },
    ],
  },
  araignee: {
    name: { fr: 'araignée', es: 'araña' },
    the: { fr: 'l’araignée', es: 'la araña' },
    has: ['yeux-bouche', 'articule', 'huit-pattes'],
    shapes: [
      {
        tone: 'fill-none stroke-foreground/80 stroke-[1.6px]',
        d: 'M20.5 13 L13 7 L5 9 M20 15 L10.5 13.5 L3 18 M20 17 L10.5 21 L4 28 M21 18.5 L14 27 L10 36 M27.5 13 L35 7 L43 9 M28 15 L37.5 13.5 L45 18 M28 17 L37.5 21 L44 28 M27 18.5 L34 27 L38 36',
      },
      { tone: 'fill-foreground/80', cx: 24, cy: 25.5, rx: 7.5, ry: 8.5 },
      { tone: 'fill-foreground/80', cx: 24, cy: 15, rx: 5, ry: 4.5 },
      {
        tone: 'fill-none stroke-background/80 stroke-[1.2px]',
        d: 'M24 21 v9 M20.5 25.5 h7',
      },
      { tone: 'fill-background', cx: 22.6, cy: 12.2, rx: 0.8, ry: 0.8 },
      { tone: 'fill-background', cx: 25.4, cy: 12.2, rx: 0.8, ry: 0.8 },
    ],
  },
  escargot: {
    name: { fr: 'escargot', es: 'caracol' },
    the: { fr: 'l’escargot', es: 'el caracol' },
    has: ['yeux-bouche', 'coquille'],
    shapes: [
      {
        tone: 'fill-none stroke-stone stroke-[1.5px]',
        d: 'M40.5 19.5 L39 11 M43 19.5 L45 11.5',
      },
      {
        tone: 'fill-stone',
        d: 'M3 33 C6 29 12 30.5 18 30.5 L33 30.5 C37 30.5 38.5 27 38.5 22 C38.5 18.5 44 18.5 44 22 C44 30 42 35 35 35 L6 35 C3.5 35 2.5 34 3 33 Z',
      },
      { tone: 'fill-sun', cx: 20, cy: 19, rx: 12, ry: 11.5 },
      {
        tone: 'fill-none stroke-soil stroke-[1.5px]',
        d: 'M20.5 19.5 C18.5 17.5 21.5 14.5 24.5 17 C28 20.5 24 26 19 24.5 C12.5 22.5 13 12.5 20.5 11.5 C27.5 10.8 31.5 16 31 22',
      },
      { tone: 'fill-foreground/80', cx: 39, cy: 10.6, rx: 1.3, ry: 1.3 },
      { tone: 'fill-foreground/80', cx: 45, cy: 11.2, rx: 1.3, ry: 1.3 },
      {
        tone: 'fill-none stroke-foreground/50 stroke-[0.7px]',
        d: 'M41.8 25.2 l1.8 0.5',
      },
    ],
  },
}

/** Collections that grow: three animals, then six, then the small ones, then all ten. */
export const CLASSIFICATION_MISSIONS: ClassificationMission[] = [
  {
    animals: ['chat', 'colibri', 'truite'],
    attributes: ['squelette', 'membres', 'poils', 'plumes'],
    text: {
      fr: 'Touche un animal, puis coche ce qu’il possède. Commence par le chat, le colibri et la truite.',
      es: 'Toca un animal y marca lo que tiene. Empieza por el gato, el colibrí y la trucha.',
    },
    done: {
      fr: 'Les trois ont un squelette interne : une grande boîte les réunit. Le chat et le colibri ont aussi quatre membres : leur boîte est dedans.',
      es: 'Los tres tienen esqueleto interno: una caja grande los reúne. El gato y el colibrí tienen además cuatro extremidades: su caja está dentro.',
    },
  },
  {
    animals: [
      'chat',
      'chauve-souris',
      'colibri',
      'grenouille',
      'lezard',
      'truite',
    ],
    attributes: ['squelette', 'membres', 'poils', 'plumes', 'nageoires'],
    text: {
      fr: 'Trois animaux arrivent. La chauve-souris vole comme le colibri : coche ses attributs pour voir où elle se range.',
      es: 'Llegan tres animales. El murciélago vuela como el colibrí: marca sus atributos para ver dónde queda.',
    },
    done: {
      fr: 'La chauve-souris a des poils et des mamelles, comme le chat : ils partagent une boîte. Ses ailes sont en peau, sans plumes.',
      es: 'El murciélago tiene pelo y mamas, como el gato: comparten una caja. Sus alas son de piel, sin plumas.',
    },
  },
  {
    animals: ['fourmi', 'papillon', 'araignee', 'escargot'],
    attributes: ['articule', 'six-pattes', 'huit-pattes', 'coquille'],
    text: {
      fr: 'Quatre petits animaux à classer. Compte bien les pattes sur les dessins.',
      es: 'Cuatro animales pequeños por clasificar. Cuenta bien las patas en los dibujos.',
    },
    done: {
      fr: 'La fourmi et le papillon ont six pattes : ce sont des insectes. L’araignée en a huit : elle reste à côté, dans la boîte des pattes articulées.',
      es: 'La hormiga y la mariposa tienen seis patas: son insectos. La araña tiene ocho: queda al lado, en la caja de las patas articuladas.',
    },
  },
  {
    animals: [
      'chat',
      'chauve-souris',
      'colibri',
      'grenouille',
      'lezard',
      'truite',
      'fourmi',
      'papillon',
      'araignee',
      'escargot',
    ],
    attributes: [
      'yeux-bouche',
      'squelette',
      'membres',
      'poils',
      'plumes',
      'nageoires',
      'articule',
      'six-pattes',
      'huit-pattes',
      'coquille',
    ],
    text: {
      fr: 'Voici toute la collection. Un attribut de plus : des yeux et une bouche. Qui en a ?',
      es: 'Aquí está toda la colección. Un atributo más: ojos y boca. ¿Quién los tiene?',
    },
    done: {
      fr: 'Tous ont des yeux et une bouche : la plus grande boîte contient toutes les autres. Deux animaux d’une même petite boîte sont de proches parents.',
      es: 'Todos tienen ojos y boca: la caja más grande contiene todas las demás. Dos animales de una misma caja pequeña son parientes cercanos.',
    },
  },
]

export const CLASSIFICATION_TEXT = {
  pick: {
    fr: '{name} : coche ce que cet animal possède.',
    es: '{name}: marca lo que tiene este animal.',
  },
  wrong: {
    fr: '{name} : regarde encore « {label} ». {hint}',
    es: '{name}: mira otra vez «{label}». {hint}',
  },
  missingOne: {
    fr: 'Il reste 1 attribut à cocher pour {the}.',
    es: 'Falta 1 atributo por marcar para {the}.',
  },
  missingMany: {
    fr: 'Il reste {count} attributs à cocher pour {the}.',
    es: 'Faltan {count} atributos por marcar para {the}.',
  },
  animalDone: {
    fr: 'C’est tout pour {the}. Touche un autre animal.',
    es: 'Eso es todo para {the}. Toca otro animal.',
  },
  next: { fr: 'Suite', es: 'Siguiente' },
  restart: { fr: 'Recommencer', es: 'Empezar de nuevo' },
  skip: { fr: 'Passer', es: 'Saltar' },
  statAnimals: { fr: 'Animaux classés', es: 'Animales clasificados' },
  statBoxes: { fr: 'Boîtes complètes', es: 'Cajas completas' },
  groupsTitle: { fr: 'Noms des groupes', es: 'Nombres de los grupos' },
  group: { fr: '{label} : {group}', es: '{label}: {group}' },
  todo: { fr: 'à classer', es: 'por clasificar' },
  done: { fr: 'complet', es: 'completo' },
  toFix: { fr: 'une coche à revoir', es: 'una marca por revisar' },
  reading: {
    fr: 'Une boîte réunit les animaux qui possèdent le même attribut. Quand une boîte est dans une autre, ses animaux possèdent aussi l’attribut de la grande. Le lieu de vie et la façon de se déplacer ne comptent pas.',
    es: 'Una caja reúne a los animales que tienen el mismo atributo. Cuando una caja está dentro de otra, sus animales tienen también el atributo de la grande. El lugar donde viven y la forma de moverse no cuentan.',
  },
} satisfies Record<string, L10n>
