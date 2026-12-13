import type { L10n } from '@/lib/i18n/types'
import type {
  AgreementFeature,
  AgreementForm,
  AgreementMode,
  CardState,
  FormFeatures,
  Gender,
  GrammaticalNumber,
  SlotKey,
} from '@/lib/labs/agreement/types'

export const AGREEMENT_VIEW_WIDTH = 340
export const AGREEMENT_VIEW_HEIGHT = 132
export const AGREEMENT_MARGIN = 8
export const BADGE_TOP = 4
export const BADGE_HEIGHT = 22
/** Width of a letter of the badge, whose text is 11px. */
export const BADGE_CHAR = 6.4
export const BADGE_PADDING = 22
export const CARD_TOP = 52
export const CARD_HEIGHT = 54
export const CARD_GAP = 10
export const CARD_MIN_WIDTH = 78
/** Room around the word of a card, both sides together. */
export const CARD_PADDING = 22
export const CARD_FONT = 24
export const CARD_MIN_FONT = 11
/** Width of a letter as a share of the font size; generous, so words never spill. */
export const CARD_CHAR = 0.62
export const CARD_CAPTION_Y = 123
/** Where the arrows stop, just above the cards. */
export const ARROW_TIP = CARD_TOP - 1
export const ARROW_SIZE = 4.5

export const AGREEMENT_FORMS: AgreementForm[] = ['ms', 'fs', 'mp', 'fp']

export const AGREEMENT_MODES: AgreementMode[] = ['observer', 'defi']

export const SLOT_KEYS: SlotKey[] = ['determinant', 'nom', 'adjectif']

export const FORM_FEATURES: Record<AgreementForm, FormFeatures> = {
  ms: { gender: 'masculin', number: 'singulier' },
  fs: { gender: 'feminin', number: 'singulier' },
  mp: { gender: 'masculin', number: 'pluriel' },
  fp: { gender: 'feminin', number: 'pluriel' },
}

export const FORM_BY_FEATURES: Record<
  Gender,
  Record<GrammaticalNumber, AgreementForm>
> = {
  masculin: { singulier: 'ms', pluriel: 'mp' },
  feminin: { singulier: 'fs', pluriel: 'fp' },
}

export const GENDERS: Gender[] = ['masculin', 'feminin']

export const NUMBERS: GrammaticalNumber[] = ['singulier', 'pluriel']

/** Forms to reach with the switches: one change, then the other, then both. */
export const OBSERVE_TARGETS: AgreementForm[] = ['fs', 'mp', 'fp']

/** Forms to build word by word, the feminine plural last of the three marked forms. */
export const CHALLENGE_TARGETS: AgreementForm[] = ['fs', 'mp', 'fp', 'ms']

export const FEATURE_NAMES: Record<Gender | GrammaticalNumber, L10n> = {
  masculin: { fr: 'masculin', es: 'masculino' },
  feminin: { fr: 'féminin', es: 'femenino' },
  singulier: { fr: 'singulier', es: 'singular' },
  pluriel: { fr: 'pluriel', es: 'plural' },
}

export const CARD_STYLES: Record<CardState, string> = {
  idle: 'fill-card stroke-foreground/25',
  empty: 'fill-muted/40 stroke-foreground/25',
  right: 'fill-good/10 stroke-good',
  wrong: 'fill-bad/10 stroke-bad',
}

/** The word of a card: muted while it is still a question mark. */
export const CARD_TEXT_STYLES: Record<CardState, string> = {
  idle: 'fill-foreground',
  empty: 'fill-muted-foreground',
  right: 'fill-foreground',
  wrong: 'fill-foreground',
}

/** The colour of each word class under its card, as in GRAMMAR_TAGS. */
export const CAPTION_STYLES: Record<SlotKey, string> = {
  determinant: 'fill-methodo',
  nom: 'fill-maths',
  adjectif: 'fill-sciences',
}

/** Letters the feminine changes, letters the plural changes. Underlined too, for readers who do not see the colours. */
export const MARK_STYLES: Record<AgreementFeature, string> = {
  gender: 'fill-anglais underline',
  number: 'fill-histoire underline',
}

/** The same two colours on the switches. */
export const SWITCH_DOT_STYLES: Record<AgreementFeature, string> = {
  gender: 'bg-anglais',
  number: 'bg-histoire',
}

export const SWITCH_ON_STYLES: Record<AgreementFeature, string> = {
  gender: 'bg-anglais/12 ring-2 ring-anglais text-foreground',
  number: 'bg-histoire/12 ring-2 ring-histoire text-foreground',
}

export const SWITCH_OFF_STYLE =
  'bg-background ring-1 ring-foreground/12 hover:ring-foreground/30'

/** What the pupil is seeing, for each form the switches can show. */
export const AGREEMENT_READINGS: Record<AgreementForm, L10n> = {
  ms: {
    fr: 'Masculin singulier : c’est la forme de départ. Change le genre ou le nombre, puis regarde quelles lettres prennent de la couleur.',
    es: 'Masculino singular: es la forma de partida. Cambia el género o el número y mira qué letras toman color.',
  },
  fs: {
    fr: 'Le nom est féminin : le déterminant et l’adjectif s’accordent avec lui. Les lettres en couleur sont celles qui changent au féminin.',
    es: 'El sustantivo es femenino: el determinante y el adjetivo concuerdan con él. Las letras de color son las que cambian en femenino.',
  },
  mp: {
    fr: 'Le nom est au pluriel : le déterminant et l’adjectif s’accordent avec lui. Les lettres en couleur sont celles qui changent au pluriel.',
    es: 'El sustantivo está en plural: el determinante y el adjetivo concuerdan con él. Las letras de color son las que cambian en plural.',
  },
  fp: {
    fr: 'Le nom est féminin et au pluriel : le déterminant et l’adjectif s’accordent en genre et en nombre. Chaque couleur montre une marque : celle du genre, celle du nombre.',
    es: 'El sustantivo es femenino y está en plural: el determinante y el adjetivo concuerdan en género y en número. Cada color muestra una marca: la del género, la del número.',
  },
}

export const AGREEMENT_TEXT = {
  modes: { fr: 'Activité', es: 'Actividad' },
  observer: { fr: 'Observer', es: 'Observar' },
  defi: { fr: 'Défi', es: 'Reto' },
  gender: { fr: 'Genre', es: 'Género' },
  number: { fr: 'Nombre', es: 'Número' },
  observeMission: {
    fr: 'Mets ce groupe au {gender} {number} avec les deux boutons.',
    es: 'Pon este grupo en {gender} {number} con los dos botones.',
  },
  observeDone: {
    fr: '« {phrase} » est au {gender} {number}.',
    es: '«{phrase}» está en {gender} {number}.',
  },
  challengeMission: {
    fr: 'Forme le groupe au {gender} {number} : choisis un mot dans chaque ligne.',
    es: 'Forma el grupo en {gender} {number}: elige una palabra en cada línea.',
  },
  challengeDone: {
    fr: '« {phrase} » : les trois mots sont accordés au {gender} {number}.',
    es: '«{phrase}»: las tres palabras concuerdan en {gender} {number}.',
  },
  wrongOne: {
    fr: '« {word} » n’est pas au {feature}. Compare la fin des mots de sa ligne.',
    es: '«{word}» no está en {feature}. Compara el final de las palabras de su línea.',
  },
  wrongBoth: {
    fr: '« {word} » n’est ni au {gender} ni au {number}. Compare la fin des mots de sa ligne.',
    es: '«{word}» no está ni en {gender} ni en {number}. Compara el final de las palabras de su línea.',
  },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  form: { fr: 'Forme', es: 'Forma' },
  changed: { fr: 'Mots qui changent', es: 'Palabras que cambian' },
  target: { fr: 'À former', es: 'Para formar' },
  counter: { fr: 'Défi', es: 'Reto' },
  empty: { fr: '?', es: '?' },
  sameOne: {
    fr: '{words} s’écrit comme au masculin singulier.',
    es: '{words} se escribe igual que en masculino singular.',
  },
  sameMany: {
    fr: '{words} s’écrivent comme au masculin singulier.',
    es: '{words} se escriben igual que en masculino singular.',
  },
  readChallenge: {
    fr: 'Le nom donne son genre et son nombre au groupe. Le déterminant et l’adjectif portent les mêmes marques que lui.',
    es: 'El sustantivo da su género y su número al grupo. El determinante y el adjetivo llevan las mismas marcas que él.',
  },
} satisfies Record<string, L10n>
