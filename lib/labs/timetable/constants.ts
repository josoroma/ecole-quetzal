import type { L10n } from '@/lib/i18n/types'
import type {
  TimetableBlock,
  TimetableBlockId,
  TimetableDay,
  TimetableGridKind,
  TimetableGridLayout,
  TimetableMission,
  TimetableSubjectId,
  TimetableTool,
} from '@/lib/labs/timetable/types'

export const DAY_COUNT = 5
export const MORNING_SLOTS = 4
export const SLOTS_PER_DAY = 7

/** One block lasts 45 minutes. The clock times are one example of a day. */
export const BLOCK_MINUTES = 45
export const MORNING_START = 510
export const AFTERNOON_START = 810

/** Work blocks allowed in a row before a pause or a free slot. */
export const MAX_RUN = 2
export const MORNING_WORK_GOAL = 3
export const WEEK_WORK_GOAL = 15
export const SHARE_WORK_GOAL = 12

/**
 * The blocks a pupil can place. `schoolMinutes` is the weekly time of CM1–CM2
 * in the official timetable (arrêté of 9 November 2015), 24 h in all: French
 * 8 h, maths 5 h, history-geography and civics 2 h 30, science and technology
 * 2 h, a modern language 1 h 30, sport 3 h and arts 2 h.
 */
export const TIMETABLE_BLOCKS: Record<TimetableBlockId, TimetableBlock> = {
  francais: {
    name: { fr: 'Français', es: 'Francés' },
    fill: 'fill-francais',
    ink: 'fill-background',
    swatch: 'bg-francais',
    schoolMinutes: 480,
  },
  maths: {
    name: { fr: 'Maths', es: 'Mate' },
    fill: 'fill-maths',
    ink: 'fill-background',
    swatch: 'bg-maths',
    schoolMinutes: 300,
  },
  histoire: {
    name: { fr: 'Histoire-géo', es: 'Historia-geo' },
    fill: 'fill-histoire',
    ink: 'fill-background',
    swatch: 'bg-histoire',
    schoolMinutes: 150,
  },
  sciences: {
    name: { fr: 'Sciences', es: 'Ciencias' },
    fill: 'fill-sciences',
    ink: 'fill-background',
    swatch: 'bg-sciences',
    schoolMinutes: 120,
  },
  langue: {
    name: { fr: 'Anglais', es: 'Inglés' },
    fill: 'fill-anglais',
    ink: 'fill-background',
    swatch: 'bg-anglais',
    schoolMinutes: 90,
  },
  'sport-arts': {
    name: { fr: 'Sport et arts', es: 'Deporte y arte' },
    fill: 'fill-sun',
    ink: 'fill-night',
    swatch: 'bg-sun',
    schoolMinutes: 300,
  },
  pause: {
    name: { fr: 'Pause', es: 'Pausa' },
    fill: 'fill-stone/35',
    ink: 'fill-foreground',
    swatch: 'bg-stone/50',
    schoolMinutes: 0,
  },
}

export const TIMETABLE_SUBJECTS: TimetableSubjectId[] = [
  'francais',
  'maths',
  'histoire',
  'sciences',
  'langue',
  'sport-arts',
]

/** The two subjects the challenges ask for every day. */
export const TIMETABLE_CORE: TimetableSubjectId[] = ['francais', 'maths']

/** The palette, in the order it is shown. */
export const TIMETABLE_TOOLS: TimetableTool[] = [
  'francais',
  'maths',
  'histoire',
  'sciences',
  'langue',
  'sport-arts',
  'pause',
  'gomme',
]

export const EMPTY_SLOT_FILL = 'fill-muted/60'
export const ERASER_SWATCH =
  'border border-dashed border-foreground/45 bg-background'

export const TIMETABLE_DAYS: TimetableDay[] = [
  { name: { fr: 'Lundi', es: 'Lunes' }, short: { fr: 'lun', es: 'lun' } },
  { name: { fr: 'Mardi', es: 'Martes' }, short: { fr: 'mar', es: 'mar' } },
  {
    name: { fr: 'Mercredi', es: 'Miércoles' },
    short: { fr: 'mer', es: 'mié' },
  },
  { name: { fr: 'Jeudi', es: 'Jueves' }, short: { fr: 'jeu', es: 'jue' } },
  { name: { fr: 'Vendredi', es: 'Viernes' }, short: { fr: 'ven', es: 'vie' } },
]

/** Sizes of the two drawings of the week, in SVG units. */
export const TIMETABLE_LAYOUTS: Record<TimetableGridKind, TimetableGridLayout> =
  {
    day: {
      width: 320,
      gutter: 58,
      columns: 1,
      columnGap: 0,
      slotHeight: 42,
      slotGap: 4,
      header: 28,
      lunch: 22,
      labelClass: 'text-[15px]',
      timeClass: 'text-[12px]',
    },
    week: {
      width: 560,
      gutter: 54,
      columns: 5,
      columnGap: 4,
      slotHeight: 40,
      slotGap: 4,
      header: 28,
      lunch: 22,
      labelClass: 'text-[12px]',
      timeClass: 'text-[11px]',
    },
  }

/** Free room on the right and at the bottom of a grid. */
export const GRID_PAD = 2

export const BALANCE_WIDTH = 320
export const BALANCE_HEIGHT = 104
export const BALANCE_LEFT = 8
export const BALANCE_TRACK = 304
export const BALANCE_BAR_HEIGHT = 26
/** Top of each bar; its title sits 7 units above. */
export const BALANCE_ROWS = [20, 72]
/** A share is written inside its segment only from this width. */
export const SEGMENT_LABEL_MIN = 28

/** The challenges, each one adding a rule to the week already on screen. */
export const TIMETABLE_MISSIONS: TimetableMission[] = [
  {
    id: 'matin',
    goal: {
      fr: 'Lundi matin : place trois blocs de travail et une pause. Jamais plus de deux blocs de travail à la suite.',
      es: 'Lunes por la mañana: coloca tres bloques de trabajo y una pausa. Nunca más de dos bloques de trabajo seguidos.',
    },
    done: {
      fr: 'Lundi matin est prêt : trois blocs de travail, et jamais plus de deux à la suite.',
      es: 'El lunes por la mañana está listo: tres bloques de trabajo y nunca más de dos seguidos.',
    },
  },
  {
    id: 'chaque-jour',
    goal: {
      fr: 'Place un bloc de français et un bloc de maths chaque jour, du lundi au vendredi.',
      es: 'Coloca un bloque de francés y un bloque de matemáticas cada día, de lunes a viernes.',
    },
    done: {
      fr: 'Le français et les maths reviennent chaque jour, du lundi au vendredi.',
      es: 'El francés y las matemáticas vuelven cada día, de lunes a viernes.',
    },
  },
  {
    id: 'moitie',
    goal: {
      fr: 'À l’école, le français et les maths occupent un peu plus de la moitié de la semaine. Fais une semaine d’au moins {needed} blocs où ils occupent entre la moitié et les deux tiers.',
      es: 'En la escuela, el francés y las matemáticas ocupan un poco más de la mitad de la semana. Arma una semana de al menos {needed} bloques donde ocupen entre la mitad y dos tercios.',
    },
    done: {
      fr: 'Le français et les maths occupent {share} de ta semaine. À l’école, c’est {school}.',
      es: 'El francés y las matemáticas ocupan el {share} de tu semana. En la escuela es el {school}.',
    },
  },
  {
    id: 'pauses',
    goal: {
      fr: 'Prévois au moins {needed} blocs de travail dans la semaine, sans jamais plus de deux à la suite.',
      es: 'Planea al menos {needed} bloques de trabajo en la semana, sin más de dos seguidos.',
    },
    done: {
      fr: 'Ta semaine compte {count} blocs de travail, et tu souffles toujours après deux blocs au plus.',
      es: 'Tu semana tiene {count} bloques de trabajo, y siempre descansas después de dos bloques como máximo.',
    },
  },
  {
    id: 'complete',
    goal: {
      fr: 'Fais une semaine complète : chaque matière au moins une fois, du français et des maths chaque jour. Jamais plus de deux blocs à la suite.',
      es: 'Arma una semana completa: cada materia al menos una vez, francés y matemáticas cada día. Nunca más de dos bloques seguidos.',
    },
    done: {
      fr: 'Ta semaine est complète : {count} blocs de travail, soit {time}.',
      es: 'Tu semana está completa: {count} bloques de trabajo, es decir, {time}.',
    },
  },
]

export const TIMETABLE_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  eraser: { fr: 'Gomme', es: 'Borrador' },
  clear: { fr: 'Tout effacer', es: 'Borrar todo' },
  tools: {
    fr: 'Choisis un bloc, puis touche une case',
    es: 'Elige un bloque y toca una casilla',
  },
  days: { fr: 'Jour affiché', es: 'Día mostrado' },
  week: {
    fr: 'Ta semaine, case par case',
    es: 'Tu semana, casilla por casilla',
  },
  empty: { fr: 'case vide', es: 'casilla vacía' },
  slot: { fr: '{day}, {time} : {block}', es: '{day}, {time}: {block}' },
  lunch: { fr: 'repas de midi', es: 'almuerzo' },
  morning: { fr: 'matin', es: 'por la mañana' },
  afternoon: { fr: 'après-midi', es: 'por la tarde' },
  mine: { fr: 'Ta semaine : {time}', es: 'Tu semana: {time}' },
  school: { fr: 'École, CM2 : {time}', es: 'Escuela, CM2: {time}' },
  balance: {
    fr: 'La part de chaque matière dans ta semaine et dans la semaine d’école',
    es: 'La parte de cada materia en tu semana y en la semana de la escuela',
  },
  statWork: { fr: 'Travail prévu', es: 'Trabajo previsto' },
  statWorkHint: { fr: '{count} × 45 min', es: '{count} × 45 min' },
  statCore: { fr: 'Français et maths', es: 'Francés y matemáticas' },
  statCoreHint: { fr: 'école : {share}', es: 'escuela: {share}' },
  statRun: { fr: 'Blocs à la suite', es: 'Bloques seguidos' },
  statRunHint: { fr: '2 au plus', es: '2 como máximo' },
  statPauses: { fr: 'Pauses', es: 'Pausas' },
  hintRun: {
    fr: '{Day} {half}, {count} blocs de travail se suivent. Mets une pause après le deuxième.',
    es: 'El {day} {half} hay {count} bloques de trabajo seguidos. Pon una pausa después del segundo.',
  },
  hintFewWork: {
    fr: 'Lundi matin, il faut trois blocs de travail : tu en as {count}.',
    es: 'El lunes por la mañana hacen falta tres bloques de trabajo: tienes {count}.',
  },
  hintNoPause: {
    fr: 'Lundi matin, il manque la pause.',
    es: 'El lunes por la mañana falta la pausa.',
  },
  hintManyPauses: {
    fr: 'Lundi matin, une seule pause suffit. Remplace l’autre par un bloc de travail.',
    es: 'El lunes por la mañana basta una sola pausa. Cambia la otra por un bloque de trabajo.',
  },
  hintCore: { fr: 'Regarde {day} : {what}.', es: 'Mira el {day}: {what}.' },
  missingFrench: { fr: 'il manque le français', es: 'falta el francés' },
  missingMaths: { fr: 'il manque les maths', es: 'faltan las matemáticas' },
  missingBoth: {
    fr: 'il manque le français et les maths',
    es: 'faltan el francés y las matemáticas',
  },
  hintSubject: {
    fr: 'Une matière n’a pas encore de bloc : {subject}.',
    es: 'Una materia todavía no tiene bloque: {subject}.',
  },
  hintCount: {
    fr: 'Blocs de travail placés : {count} sur {needed}.',
    es: 'Bloques de trabajo colocados: {count} de {needed}.',
  },
  hintShareLow: {
    fr: 'Le français et les maths occupent {share} de ta semaine. Ajoute-en pour atteindre la moitié.',
    es: 'El francés y las matemáticas ocupan el {share} de tu semana. Añade más para llegar a la mitad.',
  },
  hintShareHigh: {
    fr: 'Le français et les maths occupent {share} de ta semaine. Ajoute d’autres matières pour redescendre vers les deux tiers.',
    es: 'El francés y las matemáticas ocupan el {share} de tu semana. Añade otras materias para bajar hacia los dos tercios.',
  },
  reading: {
    fr: 'Chaque bloc dure 45 minutes. Les horaires officiels de CM2 (arrêté de 2015) comptent 24 heures par semaine : 8 de français, 5 de maths. À la maison, ta semaine peut être plus courte : compare les proportions des deux barres, pas le total.',
    es: 'Cada bloque dura 45 minutos. Los horarios oficiales de CM2, el último año de primaria en Francia (norma de 2015), suman 24 horas por semana: 8 de francés y 5 de matemáticas. En casa, tu semana puede ser más corta: compara las proporciones de las dos barras, no el total.',
  },
} satisfies Record<string, L10n>
