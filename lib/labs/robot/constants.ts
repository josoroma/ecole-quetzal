import {
  ArrowReloadHorizontalIcon,
  ArrowTurnBackwardIcon,
  ArrowTurnForwardIcon,
  ArrowUp02Icon,
  Delete02Icon,
  NextIcon,
  PlayIcon,
  RepeatIcon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'

import type { L10n } from '@/lib/i18n/types'
import type {
  RobotBlock,
  RobotBlockKind,
  RobotMapSource,
  RobotOutcome,
} from '@/lib/labs/robot/types'

export const ROBOT_CELL = 50
export const ROBOT_PAD = 6

/** Milliseconds between two steps of a run. */
export const ROBOT_STEP_MS = 480

export const ROBOT_MIN_LEVEL = 1
export const ROBOT_MAX_LEVEL = 4

/** The loop block appears at this level. */
export const ROBOT_REPEAT_FROM = 3

export const ROBOT_MIN_REPEAT = 2
export const ROBOT_MAX_REPEAT = 9
export const ROBOT_START_REPEAT = 2

/** A loop holds a short list: enough for one stair or one side of a square. */
export const ROBOT_MAX_BODY = 4

/** The marks of the robot in a map, by the side it faces: up, right, down, left. */
export const ROBOT_MARKS = '^>v<'

/** One cell forward for each side the robot can face: up, right, down, left. */
export const ROBOT_MOVES: [number, number][] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
]

export const ROBOT_KINDS: RobotBlockKind[] = [
  'forward',
  'left',
  'right',
  'repeat',
]

export const ROBOT_ICONS: Record<RobotBlockKind, IconSvgElement> = {
  forward: ArrowUp02Icon,
  left: ArrowTurnBackwardIcon,
  right: ArrowTurnForwardIcon,
  repeat: RepeatIcon,
}

export const ROBOT_CONTROL_ICONS = {
  play: PlayIcon,
  step: NextIcon,
  reset: ArrowReloadHorizontalIcon,
  clear: Delete02Icon,
}

export const ROBOT_TONES: Record<RobotOutcome, string> = {
  idle: 'fill-sciences',
  running: 'fill-sciences',
  short: 'fill-sciences',
  arrived: 'fill-good',
  blocked: 'fill-bad',
}

export const FORWARD: RobotBlock = { kind: 'forward' }
export const TURN_LEFT: RobotBlock = { kind: 'left' }
export const TURN_RIGHT: RobotBlock = { kind: 'right' }

/**
 * The maps of each level. Levels 1 and 2 are written block by block; from
 * level 3 the block limit is too small for that and asks for a loop.
 */
export const ROBOT_MAPS: Record<number, RobotMapSource[]> = {
  1: [
    {
      id: 'line',
      rows: ['.....', '.>..*', '.....'],
      maxBlocks: 8,
      solution: [FORWARD, FORWARD, FORWARD],
    },
    {
      id: 'corner',
      rows: ['...*.', '.....', '>....'],
      maxBlocks: 8,
      solution: [FORWARD, FORWARD, FORWARD, TURN_LEFT, FORWARD, FORWARD],
    },
    {
      id: 'back',
      rows: ['*....', '.....', '....<'],
      maxBlocks: 8,
      solution: [
        FORWARD,
        FORWARD,
        FORWARD,
        FORWARD,
        TURN_RIGHT,
        FORWARD,
        FORWARD,
      ],
    },
    {
      id: 'wall',
      rows: ['.....', '.#.*.', '.#...', '^#...'],
      maxBlocks: 10,
      solution: [
        FORWARD,
        FORWARD,
        FORWARD,
        TURN_RIGHT,
        FORWARD,
        FORWARD,
        FORWARD,
        TURN_RIGHT,
        FORWARD,
      ],
    },
  ],
  2: [
    {
      id: 'detour',
      rows: ['.....', '.###.', '>..#*', '.#...', '.....'],
      maxBlocks: 12,
      solution: [
        FORWARD,
        FORWARD,
        TURN_RIGHT,
        FORWARD,
        TURN_LEFT,
        FORWARD,
        FORWARD,
        TURN_LEFT,
        FORWARD,
      ],
    },
    {
      id: 'around',
      rows: ['*#...', '.#.#.', '.#.#.', '...#v', '.....'],
      maxBlocks: 12,
      solution: [
        FORWARD,
        TURN_RIGHT,
        FORWARD,
        FORWARD,
        FORWARD,
        FORWARD,
        TURN_RIGHT,
        FORWARD,
        FORWARD,
        FORWARD,
        FORWARD,
      ],
    },
    {
      id: 'pocket',
      rows: ['......', '.####.', '.#*...', '.####.', '>.....'],
      maxBlocks: 14,
      solution: [
        FORWARD,
        FORWARD,
        FORWARD,
        FORWARD,
        FORWARD,
        TURN_LEFT,
        FORWARD,
        FORWARD,
        TURN_LEFT,
        FORWARD,
        FORWARD,
        FORWARD,
      ],
    },
  ],
  3: [
    {
      id: 'corridor',
      rows: ['......', '>....*', '......'],
      maxBlocks: 3,
      solution: [{ kind: 'repeat', count: 5, body: ['forward'] }],
    },
    {
      id: 'big-corner',
      rows: ['.....*', '......', '......', '......', '......', '>.....'],
      maxBlocks: 6,
      solution: [
        { kind: 'repeat', count: 5, body: ['forward'] },
        TURN_LEFT,
        { kind: 'repeat', count: 5, body: ['forward'] },
      ],
    },
    {
      id: 'three-sides',
      rows: ['>....', '.###.', '####.', '.###.', '*....'],
      maxBlocks: 8,
      solution: [
        { kind: 'repeat', count: 4, body: ['forward'] },
        TURN_RIGHT,
        { kind: 'repeat', count: 4, body: ['forward'] },
        TURN_RIGHT,
        { kind: 'repeat', count: 4, body: ['forward'] },
      ],
    },
  ],
  4: [
    {
      id: 'stairs',
      rows: ['...#*', '..#..', '.#..#', '#..#.', '>.#..'],
      maxBlocks: 6,
      solution: [
        {
          kind: 'repeat',
          count: 4,
          body: ['forward', 'left', 'forward', 'right'],
        },
      ],
    },
    {
      id: 'square',
      rows: ['>...', '###.', '*##.', '....'],
      maxBlocks: 6,
      solution: [
        {
          kind: 'repeat',
          count: 4,
          body: ['forward', 'forward', 'forward', 'right'],
        },
      ],
    },
    {
      id: 'run-up',
      rows: ['...#.*', '..#..#', '.#..#.', '>..#..'],
      maxBlocks: 8,
      solution: [
        FORWARD,
        FORWARD,
        {
          kind: 'repeat',
          count: 3,
          body: ['left', 'forward', 'right', 'forward'],
        },
      ],
    },
  ],
}

export const ROBOT_TEXT = {
  goal: {
    fr: 'Programme le robot pour qu’il arrive sur l’étoile. Tu as droit à {max} blocs.',
    es: 'Programa el robot para que llegue a la estrella. Puedes usar {max} bloques.',
  },
  goalLoop: {
    fr: 'Amène le robot sur l’étoile avec {max} blocs au plus. Le bloc « répéter » fait servir les mêmes blocs plusieurs fois.',
    es: 'Lleva el robot a la estrella con {max} bloques como máximo. El bloque «repetir» hace que los mismos bloques sirvan varias veces.',
  },
  blocked: {
    fr: 'Le robot s’est cogné au bloc {block}. Regarde de quel côté il était tourné à ce moment-là, puis corrige ton programme.',
    es: 'El robot chocó en el bloque {block}. Mira hacia dónde estaba girado en ese momento y corrige tu programa.',
  },
  short: {
    fr: 'Le programme est fini, mais le robot n’est pas sur l’étoile. Compte les cases qui manquent et regarde s’il est tourné du bon côté.',
    es: 'El programa terminó, pero el robot no está en la estrella. Cuenta las casillas que faltan y mira si está girado hacia el lado correcto.',
  },
  done: {
    fr: 'Le robot est arrivé ! Ton programme tient en {blocks} blocs.',
    es: '¡El robot llegó! Tu programa cabe en {blocks} bloques.',
  },
  next: { fr: 'Carte suivante', es: 'Mapa siguiente' },
  skip: { fr: 'Changer de carte', es: 'Cambiar de mapa' },
  drawing: {
    fr: 'Grille de {cols} colonnes et {rows} lignes. Le robot est colonne {x}, ligne {y}. L’étoile est colonne {starX}, ligne {starY}.',
    es: 'Cuadrícula de {cols} columnas y {rows} filas. El robot está en la columna {x}, fila {y}. La estrella está en la columna {starX}, fila {starY}.',
  },
  forward: { fr: 'Avancer', es: 'Avanzar' },
  left: { fr: 'Tourner à gauche', es: 'Girar a la izquierda' },
  right: { fr: 'Tourner à droite', es: 'Girar a la derecha' },
  repeat: { fr: 'Répéter', es: 'Repetir' },
  play: { fr: 'Lancer', es: 'Ejecutar' },
  step: { fr: 'Un pas', es: 'Un paso' },
  reset: { fr: 'Au départ', es: 'Al inicio' },
  clear: { fr: 'Tout effacer', es: 'Borrar todo' },
  program: { fr: 'Ton programme', es: 'Tu programa' },
  empty: {
    fr: 'Ton programme est vide. Touche un bloc ci-dessous pour l’ajouter.',
    es: 'Tu programa está vacío. Toca un bloque de abajo para añadirlo.',
  },
  paletteEnd: {
    fr: 'Touche un bloc pour l’ajouter à la fin du programme.',
    es: 'Toca un bloque para añadirlo al final del programa.',
  },
  paletteLoop: {
    fr: 'Touche un bloc pour l’ajouter dans la boucle du bloc {block}.',
    es: 'Toca un bloque para añadirlo al bucle del bloque {block}.',
  },
  paletteFull: {
    fr: 'Tu as utilisé tous tes blocs. Enlève-en un pour changer ton programme.',
    es: 'Usaste todos tus bloques. Quita uno para cambiar tu programa.',
  },
  remove: {
    fr: 'Enlever le bloc {block} ({name})',
    es: 'Quitar el bloque {block} ({name})',
  },
  removeLine: {
    fr: 'Enlever de la boucle : {name}',
    es: 'Quitar del bucle: {name}',
  },
  times: { fr: 'fois', es: 'veces' },
  fewer: { fr: 'Répéter une fois de moins', es: 'Repetir una vez menos' },
  more: { fr: 'Répéter une fois de plus', es: 'Repetir una vez más' },
  openLoop: { fr: 'Ajouter dans la boucle', es: 'Añadir al bucle' },
  closeLoop: { fr: 'Fermer la boucle', es: 'Cerrar el bucle' },
  loopEmpty: {
    fr: 'Boucle vide : touche un bloc à répéter.',
    es: 'Bucle vacío: toca un bloque para repetir.',
  },
  level: { fr: 'Niveau', es: 'Nivel' },
  map: { fr: 'Carte', es: 'Mapa' },
  blocks: { fr: 'Blocs utilisés', es: 'Bloques usados' },
  steps: { fr: 'Pas du robot', es: 'Pasos del robot' },
  read1: {
    fr: 'Le robot suit le programme dans l’ordre, un bloc après l’autre. « Tourner » le fait pivoter sur place, sans changer de case. Sa gauche et sa droite sont les siennes : place-toi dans son dos pour les trouver.',
    es: 'El robot sigue el programa en orden, un bloque tras otro. «Girar» lo hace rotar en su lugar, sin cambiar de casilla. Su izquierda y su derecha son las suyas: ponte detrás de él para encontrarlas.',
  },
  read2: {
    fr: 'Avant de programmer, suis le chemin avec ton doigt et compte les cases. Si le robot se cogne, avance pas à pas : tu verras quel bloc corriger.',
    es: 'Antes de programar, sigue el camino con el dedo y cuenta las casillas. Si el robot choca, avanza paso a paso: verás qué bloque corregir.',
  },
  read3: {
    fr: 'Une boucle répète les mêmes blocs plusieurs fois. « Répéter 4 fois : avancer » fait le même trajet que quatre blocs « avancer », avec moins de blocs.',
    es: 'Un bucle repite los mismos bloques varias veces. «Repetir 4 veces: avanzar» hace el mismo recorrido que cuatro bloques «avanzar», con menos bloques.',
  },
  read4: {
    fr: 'Cherche le motif qui revient dans le chemin, par exemple « avancer, tourner à gauche, avancer, tourner à droite » pour monter une marche. Mets ce motif dans la boucle et compte combien de fois il revient.',
    es: 'Busca el patrón que se repite en el camino, por ejemplo «avanzar, girar a la izquierda, avanzar, girar a la derecha» para subir un escalón. Pon ese patrón en el bucle y cuenta cuántas veces se repite.',
  },
} satisfies Record<string, L10n>

export const ROBOT_READINGS: (keyof typeof ROBOT_TEXT)[] = [
  'read1',
  'read2',
  'read3',
  'read4',
]
