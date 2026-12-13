import type { L10n } from '@/lib/i18n/types'
import type {
  BuilderSlot,
  FamilyWordState,
  PieceState,
  ResultKind,
} from '@/lib/labs/word-builder/types'

export const BUILDER_VIEW_WIDTH = 340
export const BUILDER_VIEW_HEIGHT = 96
export const BUILDER_MARGIN = 8
export const PIECE_TOP = 10
export const PIECE_HEIGHT = 56
/** Radius of the knob that locks a piece into the next one. */
export const PIECE_KNOB = 9
/** Space between two pieces that do not make a word together. */
export const PIECE_GAP = 14
export const PIECE_MIN_WIDTH = 60
/** Room around the text of a piece, both sides together. */
export const PIECE_PADDING = 30
export const PIECE_FONT = 22
export const PIECE_MIN_FONT = 11
/** Width of a letter as a share of the font size; generous, so text never spills. */
export const PIECE_CHAR = 0.62
export const CAPTION_Y = 86

export const BUILDER_SLOTS: BuilderSlot[] = ['prefix', 'base', 'suffix']

/** One colour per place: prefix, base, suffix. Green and red stay for right and wrong. */
export const PIECE_STYLES: Record<BuilderSlot, Record<PieceState, string>> = {
  prefix: {
    ghost: 'fill-transparent stroke-foreground/25',
    loose: 'fill-histoire/12 stroke-histoire/70',
    joined: 'fill-histoire/25 stroke-histoire',
  },
  base: {
    ghost: 'fill-transparent stroke-foreground/25',
    loose: 'fill-maths/12 stroke-maths/70',
    joined: 'fill-maths/25 stroke-maths',
  },
  suffix: {
    ghost: 'fill-transparent stroke-foreground/25',
    loose: 'fill-anglais/12 stroke-anglais/70',
    joined: 'fill-anglais/25 stroke-anglais',
  },
}

/** The same colours on the letters of a built word. */
export const PART_STYLES: Record<BuilderSlot, string> = {
  prefix: 'text-histoire',
  base: 'text-maths',
  suffix: 'text-anglais',
}

export const TILE_ON_STYLES: Record<BuilderSlot, string> = {
  prefix: 'bg-histoire/12 ring-2 ring-histoire text-foreground',
  base: 'bg-maths/12 ring-2 ring-maths text-foreground',
  suffix: 'bg-anglais/12 ring-2 ring-anglais text-foreground',
}

export const TILE_OFF_STYLE =
  'bg-background ring-1 ring-foreground/12 hover:ring-foreground/30'

export const RESULT_STYLES: Record<ResultKind, string> = {
  word: 'text-foreground',
  bare: 'text-muted-foreground',
  none: 'text-warn',
}

export const FAMILY_STYLES: Record<FamilyWordState, string> = {
  hidden: 'bg-background ring-foreground/12',
  found: 'bg-good/5 ring-good/40',
  current: 'bg-good/12 ring-good',
}

export const WORD_BUILDER_TEXT = {
  missionMany: {
    fr: 'Assemble les pièces pour trouver les {total} mots de la famille de « {base} ».',
    es: 'Une las piezas para encontrar las {total} palabras de la familia de «{base}».',
  },
  missionOne: {
    fr: 'Assemble les pièces pour trouver le mot de la famille de « {base} ».',
    es: 'Une las piezas para encontrar la palabra de la familia de «{base}».',
  },
  leftOne: { fr: 'Il en reste un.', es: 'Queda una.' },
  leftMany: { fr: 'Il en reste {left}.', es: 'Quedan {left}.' },
  doneMany: {
    fr: 'Tu as trouvé les {total} mots de la famille de « {base} ».',
    es: 'Has encontrado las {total} palabras de la familia de «{base}».',
  },
  doneOne: {
    fr: 'Tu as trouvé le mot de la famille de « {base} ».',
    es: 'Has encontrado la palabra de la familia de «{base}».',
  },
  allDone: {
    fr: 'Toutes les familles sont complètes : {count} mots trouvés.',
    es: 'Todas las familias están completas: {count} palabras encontradas.',
  },
  nextFamily: { fr: 'Famille suivante', es: 'Familia siguiente' },
  otherFamily: { fr: 'Autre famille', es: 'Otra familia' },
  restart: { fr: 'Recommencer', es: 'Volver a empezar' },
  prefix: { fr: 'préfixe', es: 'prefijo' },
  base: { fr: 'radical', es: 'raíz' },
  suffix: { fr: 'suffixe', es: 'sufijo' },
  prefixRow: { fr: 'Préfixes', es: 'Prefijos' },
  baseRow: { fr: 'Radicaux', es: 'Raíces' },
  suffixRow: { fr: 'Suffixes', es: 'Sufijos' },
  none: { fr: 'aucun', es: 'ninguno' },
  stage: { fr: 'Pièces assemblées', es: 'Piezas unidas' },
  bareBoth: {
    fr: 'Ajoute un préfixe ou un suffixe au radical « {base} ».',
    es: 'Añade un prefijo o un sufijo a la raíz «{base}».',
  },
  barePrefix: {
    fr: 'Ajoute un préfixe au radical « {base} ».',
    es: 'Añade un prefijo a la raíz «{base}».',
  },
  bareSuffix: {
    fr: 'Ajoute un suffixe au radical « {base} ».',
    es: 'Añade un sufijo a la raíz «{base}».',
  },
  notWord: {
    fr: '« {pieces} » : ce mot n’existe pas, ou il n’est pas dans la liste à trouver. Change une pièce.',
    es: '«{pieces}»: esa palabra no existe, o no está en la lista por encontrar. Cambia una pieza.',
  },
  family: { fr: 'Les mots de la famille', es: 'Las palabras de la familia' },
  hidden: { fr: '?', es: '?' },
  found: { fr: 'Mots trouvés', es: 'Palabras encontradas' },
  families: { fr: 'Familles complètes', es: 'Familias completas' },
  reading: {
    fr: 'Les mots d’une même famille partagent un radical, appelé aussi base, et une idée. Un préfixe se place avant le radical, un suffixe après : ils forment un nouveau mot.',
    es: 'Las palabras de una misma familia comparten una raíz, llamada también base, y una idea. Un prefijo va antes de la raíz, un sufijo después: forman una palabra nueva.',
  },
} satisfies Record<string, L10n>
