import type { L10n } from '@/lib/i18n/types'
import type { AngleName, AngleTarget } from '@/lib/labs/angle-explorer/types'

export const ANGLE_SIZE = { width: 360, height: 236 }
export const ANGLE_VERTEX = { x: 180, y: 186 }
export const ARM_LENGTH = 140
/** The round grip sits on the arm, short of its tip, so the tip can reach the scale. */
export const KNOB_DISTANCE = 112
export const KNOB_RADIUS = 11
/** A finger grabs the outer part of the arm, from here to the tip. */
export const GRIP_FROM = 64
export const GRAB_RADIUS = 28
/** Stroke of the invisible line a finger holds: twice the grab radius. */
export const GRIP_WIDTH = 56
export const ARC_RADIUS = 44
export const RIGHT_MARK_SIZE = 20
export const PROTRACTOR_RADIUS = 150
export const PROTRACTOR_LABEL_RADIUS = 163
export const MEASURE_OFFSET = 36
export const PROTRACTOR_OPTIONS = ['off', 'on'] as const

/** While dragging in explorer mode, the arm sticks to these when it comes close. */
export const MAGNETS = [0, 90, 180]
export const MAGNET_RANGE = 2
export const SMALL_STEP = 1
export const BIG_STEP = 10
/** How far from the asked measure an estimate may land. */
export const ESTIMATE_TOLERANCE = 3
/** How close the arm must be before the lab suggests the buttons. */
export const NEAR_RANGE = 5

export const EXPLORER_START = 130
export const ESTIMER_START = 15
/** Where the arm goes when it already shows what the next challenge asks. */
export const AWAY_ANGLES = [50, 130]

/** Challenges of the explorer mode: a family of angles first, exact measures after. */
export const EXPLORER_TARGETS: AngleTarget[] = [
  { kind: 'name', name: 'aigu' },
  { kind: 'name', name: 'obtus' },
  { kind: 'name', name: 'droit' },
  { kind: 'name', name: 'plat' },
  { kind: 'measure', degrees: 60 },
  { kind: 'measure', degrees: 135 },
  { kind: 'measure', degrees: 45 },
  { kind: 'measure', degrees: 120 },
  { kind: 'name', name: 'nul' },
  { kind: 'measure', degrees: 17 },
  { kind: 'measure', degrees: 163 },
]

/** Measures to make by eye: the landmarks first, then angles between them. */
export const ESTIMATE_TARGETS = [
  90, 180, 45, 135, 30, 60, 120, 150, 20, 100, 75, 165,
]

export const ANGLE_NAMES: Record<
  AngleName,
  { name: L10n; ask: L10n; reading: L10n }
> = {
  nul: {
    name: { fr: 'nul', es: 'nulo' },
    ask: {
      fr: 'Fais un angle nul : les deux côtés l’un sur l’autre.',
      es: 'Haz un ángulo nulo: los dos lados, uno sobre el otro.',
    },
    reading: {
      fr: 'Un angle nul mesure 0° : ses deux côtés sont l’un sur l’autre.',
      es: 'Un ángulo nulo mide 0°: sus dos lados están uno sobre el otro.',
    },
  },
  aigu: {
    name: { fr: 'aigu', es: 'agudo' },
    ask: {
      fr: 'Fais un angle aigu : plus fermé qu’un angle droit.',
      es: 'Haz un ángulo agudo: más cerrado que un ángulo recto.',
    },
    reading: {
      fr: 'Un angle aigu mesure entre 0° et 90° : il est plus fermé qu’un angle droit.',
      es: 'Un ángulo agudo mide entre 0° y 90°: está más cerrado que un ángulo recto.',
    },
  },
  droit: {
    name: { fr: 'droit', es: 'recto' },
    ask: {
      fr: 'Fais un angle droit.',
      es: 'Haz un ángulo recto.',
    },
    reading: {
      fr: 'Un angle droit mesure 90°. On le marque avec un petit carré au sommet.',
      es: 'Un ángulo recto mide 90°. Se marca con un cuadrado pequeño en el vértice.',
    },
  },
  obtus: {
    name: { fr: 'obtus', es: 'obtuso' },
    ask: {
      fr: 'Fais un angle obtus : plus ouvert qu’un angle droit, moins qu’un angle plat.',
      es: 'Haz un ángulo obtuso: más abierto que un ángulo recto, menos que un ángulo llano.',
    },
    reading: {
      fr: 'Un angle obtus mesure entre 90° et 180° : il est plus ouvert qu’un angle droit.',
      es: 'Un ángulo obtuso mide entre 90° y 180°: está más abierto que un ángulo recto.',
    },
  },
  plat: {
    name: { fr: 'plat', es: 'llano' },
    ask: {
      fr: 'Fais un angle plat : les deux côtés forment une ligne droite.',
      es: 'Haz un ángulo llano: los dos lados forman una línea recta.',
    },
    reading: {
      fr: 'Un angle plat mesure 180° : ses deux côtés forment une ligne droite.',
      es: 'Un ángulo llano mide 180°: sus dos lados forman una línea recta.',
    },
  },
}

export const ANGLE_EXPLORER_TEXT = {
  askMeasure: {
    fr: 'Fais un angle de {degrees}°.',
    es: 'Haz un ángulo de {degrees}°.',
  },
  near: {
    fr: 'Fais un angle de {degrees}°. Tu es à {gap}° : finis avec les boutons − et +.',
    es: 'Haz un ángulo de {degrees}°. Estás a {gap}°: termina con los botones − y +.',
  },
  nameDone: {
    fr: 'Oui : {made}°, c’est un angle {name}.',
    es: 'Sí: {made}°, es un ángulo {name}.',
  },
  measureDone: {
    fr: 'C’est bien {made}° : un angle {name}.',
    es: 'Eso es {made}°: un ángulo {name}.',
  },
  estimateRight: {
    fr: 'Sans voir les degrés, fais un angle droit. Puis vérifie.',
    es: 'Sin ver los grados, haz un ángulo recto. Luego comprueba.',
  },
  estimateFlat: {
    fr: 'Sans voir les degrés, fais un angle plat. Puis vérifie.',
    es: 'Sin ver los grados, haz un ángulo llano. Luego comprueba.',
  },
  estimate: {
    fr: 'Sans voir les degrés, fais un angle {name} d’environ {degrees}°. Puis vérifie.',
    es: 'Sin ver los grados, haz un ángulo {name} de unos {degrees}°. Luego comprueba.',
  },
  estimateSmall: {
    fr: 'Tu as fait {made}°. Il manque {gap}° pour arriver à {degrees}° : ouvre un peu plus l’angle, puis vérifie encore.',
    es: 'Hiciste {made}°. Faltan {gap}° para llegar a {degrees}°: abre un poco más el ángulo y comprueba otra vez.',
  },
  estimateBig: {
    fr: 'Tu as fait {made}°. Il y a {gap}° de trop pour {degrees}° : referme un peu l’angle, puis vérifie encore.',
    es: 'Hiciste {made}°. Sobran {gap}° para {degrees}°: cierra un poco el ángulo y comprueba otra vez.',
  },
  estimateExact: {
    fr: 'Tu as fait {made}° : exactement la mesure demandée !',
    es: '¡Hiciste {made}°: exactamente la medida pedida!',
  },
  estimateDone: {
    fr: 'Tu as fait {made}° pour {degrees}° demandés : {gap}° d’écart seulement.',
    es: 'Hiciste {made}° para los {degrees}° pedidos: solo {gap}° de diferencia.',
  },
  check: { fr: 'Vérifier', es: 'Comprobar' },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  protractor: { fr: 'Rapporteur', es: 'Transportador' },
  protractorOff: { fr: 'Sans rapporteur', es: 'Sin transportador' },
  protractorOn: { fr: 'Avec rapporteur', es: 'Con transportador' },
  smallStep: { fr: 'Ouvrir ou fermer de 1°', es: 'Abrir o cerrar 1°' },
  bigStep: { fr: 'Ouvrir ou fermer de 10°', es: 'Abrir o cerrar 10°' },
  smallBlind: {
    fr: 'Ouvrir ou fermer un peu',
    es: 'Abrir o cerrar un poco',
  },
  bigBlind: {
    fr: 'Ouvrir ou fermer beaucoup',
    es: 'Abrir o cerrar mucho',
  },
  knob: { fr: 'Côté mobile de l’angle', es: 'Lado móvil del ángulo' },
  measure: { fr: 'Mesure', es: 'Medida' },
  name: { fr: 'Nom de l’angle', es: 'Nombre del ángulo' },
  versusRight: {
    fr: 'Par rapport à l’angle droit',
    es: 'Comparado con el ángulo recto',
  },
  less: { fr: '{gap}° de moins', es: '{gap}° menos' },
  more: { fr: '{gap}° de plus', es: '{gap}° más' },
  same: { fr: 'égal', es: 'igual' },
  target: { fr: 'Mesure demandée', es: 'Medida pedida' },
  made: { fr: 'Ta mesure', es: 'Tu medida' },
  gap: { fr: 'Écart', es: 'Diferencia' },
  tolerance: {
    fr: 'réussi jusqu’à {tolerance}° d’écart',
    es: 'logrado hasta con {tolerance}° de diferencia',
  },
  readHow: {
    fr: 'Fais tourner le côté qui porte le rond, avec le doigt ou avec les boutons.',
    es: 'Haz girar el lado que lleva el círculo, con el dedo o con los botones.',
  },
  readProtractor: {
    fr: 'Sur le rapporteur, lis la graduation que touche le côté mobile.',
    es: 'En el transportador, lee la graduación que toca el lado móvil.',
  },
  readEstimate: {
    fr: 'Prends des repères : un angle droit mesure 90°, sa moitié 45°, un angle plat 180°. Le rapporteur apparaît quand tu vérifies.',
    es: 'Toma referencias: un ángulo recto mide 90°, su mitad 45°, un ángulo llano 180°. El transportador aparece cuando compruebas.',
  },
  readRevealed: {
    fr: 'Sur le rapporteur, la graduation que touche le côté mobile donne la mesure de ton angle.',
    es: 'En el transportador, la graduación que toca el lado móvil da la medida de tu ángulo.',
  },
} satisfies Record<string, L10n>
