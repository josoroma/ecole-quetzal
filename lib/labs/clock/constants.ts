import type { L10n } from '@/lib/i18n/types'
import type {
  ClockLanguage,
  ClockLayout,
  ClockMission,
  ClockMode,
  DurationMission,
  HandName,
} from '@/lib/labs/clock/types'

/** Radii of the dial, for a clock drawn at scale 1 in a 300 × 300 box. */
export const FACE_RADIUS = 146
export const MINUTE_LABEL_RADIUS = 135
export const TICK_OUTER = 126
export const TICK_HOUR_INNER = 115
export const TICK_MINUTE_INNER = 121
export const NUMBER_RADIUS = 96
/** Where "past" and "to" sit, right and left of the centre. */
export const SIDE_LABEL_OFFSET = { x: 50, y: 36 }
export const HAND_LENGTH: Record<HandName, number> = { hour: 60, minute: 106 }
/** Where the grip of each hand starts, so the two grips do not overlap. */
export const HAND_GRIP_START: Record<HandName, number> = {
  hour: 22,
  minute: 74,
}
export const HAND_WIDTH: Record<HandName, number> = { hour: 7.5, minute: 4.5 }
export const KNOB_RADIUS = 8
export const GRIP_RADIUS = 21
export const CAP_RADIUS = 6.5
export const NUMBER_SIZE = 19
export const MINUTE_LABEL_SIZE = 9.5
export const SIDE_LABEL_SIZE = 13
/** Below this scale the minute numbers around the dial are too small to read. */
export const MINUTE_LABEL_MIN_SCALE = 0.8

export const CLOCK_LAYOUTS: Record<ClockMode, ClockLayout> = {
  lire: {
    width: 300,
    height: 356,
    cx: 150,
    cy: 150,
    scale: 1,
    display: { x: 88, y: 306, width: 124, height: 44 },
    icon: { x: 240, y: 328 },
  },
  duree: {
    width: 360,
    height: 322,
    cx: 104,
    cy: 100,
    scale: 0.62,
    display: { x: 222, y: 58, width: 116, height: 40 },
    icon: { x: 280, y: 30 },
  },
}

/** Where the duration is written, right of the small clock. */
export const DURATION_CAPTION = { x: 280, y: 130 }
export const DURATION_VALUE = { x: 280, y: 158 }

/** The time line of the duration mode. */
export const LINE_Y = 262
export const LINE_LEFT = 46
export const LINE_RIGHT = 314
export const LINE_HOUR_LABEL_Y = 281
export const LINE_PIN_LABEL_Y = 302
/** Half the width of the area that answers a touch on an hour mark. */
export const LINE_MARK_REACH = 14
export const ARC_MAX_HEIGHT = 38
/** A jump narrower than this carries no label. */
export const ARC_LABEL_MIN_WIDTH = 30
/** Past this many hours, only every other hour is named. */
export const LINE_MAX_LABELS = 7

/** The time a "set the clock" challenge starts from: noon, both hands up. */
export const START_TIME = 720
export const MINUTE_STEP = 5
export const DAY = 1440
export const HALF_DAY = 720
export const JUMPS = [5, 10, 30, 60]
/** Arrow keys turn a hand forwards or backwards by one step. */
export const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
}
/** The part of the day a reading challenge names, from the minute it starts. */
export const DAY_PARTS: {
  from: number
  key: 'partNight' | 'partMorning' | 'partAfternoon' | 'partEvening'
}[] = [
  { from: 1140, key: 'partEvening' },
  { from: 720, key: 'partAfternoon' },
  { from: 360, key: 'partMorning' },
  { from: 0, key: 'partNight' },
]

export const HAND_TONES: Record<HandName, { line: string; knob: string }> = {
  hour: { line: 'stroke-ruby', knob: 'fill-ruby' },
  minute: { line: 'stroke-water', knob: 'fill-water' },
}

export const NOTE_TONES: Record<'caption' | 'value', string> = {
  caption: 'fill-muted-foreground text-[12px]',
  value: 'fill-foreground font-heading text-[22px] font-semibold',
}

export const LINE_TONES: Record<'under' | 'done' | 'over', string> = {
  under: 'fill-signal',
  done: 'fill-good',
  over: 'fill-bad',
}

export const CLOCK_STAGE: Record<'drag' | ClockMode, string> = {
  drag: 'max-w-xs touch-none',
  lire: 'max-w-xs',
  duree: 'max-w-lg',
}

/** The rays of the little sun, around its centre. */
export const SUN_RAYS =
  'M0 -9.5V-13M6.7 -6.7L9.2 -9.2M9.5 0H13M6.7 6.7L9.2 9.2M0 9.5V13M-6.7 6.7L-9.2 9.2M-9.5 0H-13M-6.7 -6.7L-9.2 -9.2'
export const MOON_SHAPE =
  'M3.37 -8.34A9 9 0 1 0 8.34 3.37A7.5 7.5 0 0 1 3.37 -8.34Z'

/** Times to set and times to read, French and Spanish editions. */
export const READ_MISSIONS: ClockMission[] = [
  { kind: 'set', time: 480, as: 'digits' },
  { kind: 'read', time: 570, as: 'digits' },
  { kind: 'set', time: 615, as: 'words' },
  { kind: 'read', time: 460, as: 'words' },
  { kind: 'set', time: 1005, as: 'digits' },
  { kind: 'read', time: 1270, as: 'digits' },
  { kind: 'set', time: 750, as: 'words' },
  { kind: 'read', time: 1435, as: 'words' },
  { kind: 'set', time: 5, as: 'digits' },
  { kind: 'set', time: 1055, as: 'words' },
]

/** The same, when the lesson teaches the time in English. */
export const ENGLISH_MISSIONS: ClockMission[] = [
  { kind: 'set', time: 180, as: 'words' },
  { kind: 'read', time: 450, as: 'words' },
  { kind: 'set', time: 255, as: 'words' },
  { kind: 'read', time: 525, as: 'words' },
  { kind: 'set', time: 200, as: 'words' },
  { kind: 'read', time: 650, as: 'words' },
  { kind: 'set', time: 385, as: 'words' },
  { kind: 'read', time: 95, as: 'words' },
  { kind: 'set', time: 715, as: 'words' },
  { kind: 'read', time: 725, as: 'words' },
]

/** Durations to find: inside the hour, across the hour, across noon, across midnight. */
export const DURATION_MISSIONS: DurationMission[] = [
  {
    start: 900,
    end: 990,
    story: {
      fr: 'L’entraînement de football commence à {start} et finit à {end}.',
      es: 'El entrenamiento de fútbol empieza a las {start} y termina a las {end}.',
    },
  },
  {
    start: 525,
    end: 610,
    story: {
      fr: 'Le bus part à {start} et arrive à {end}.',
      es: 'El autobús sale a las {start} y llega a las {end}.',
    },
  },
  {
    start: 860,
    end: 965,
    story: {
      fr: 'Le film commence à {start} et se termine à {end}.',
      es: 'La película empieza a las {start} y termina a las {end}.',
    },
  },
  {
    start: 710,
    end: 795,
    story: {
      fr: 'La pluie commence à {start} et s’arrête à {end}.',
      es: 'La lluvia empieza a las {start} y para a las {end}.',
    },
  },
  {
    start: 395,
    end: 620,
    story: {
      fr: 'Le bateau quitte le port à {start} et accoste à {end}.',
      es: 'El barco sale del puerto a las {start} y atraca a las {end}.',
    },
  },
  {
    start: 1360,
    end: 1575,
    story: {
      fr: 'Le train de nuit part à {start} et arrive à {end}.',
      es: 'El tren nocturno sale a las {start} y llega a las {end}.',
    },
  },
  {
    start: 1290,
    end: 1845,
    story: {
      fr: 'Malik s’endort à {start} et se réveille à {end}.',
      es: 'Malik se duerme a las {start} y se despierta a las {end}.',
    },
  },
]

/**
 * The hour as it is said. French: index 0 is midnight and 12 is noon.
 * Spanish and English: index is the hour on the dial, 0 standing for twelve.
 */
export const HOUR_WORDS: Record<ClockLanguage, string[]> = {
  fr: [
    'minuit',
    'une heure',
    'deux heures',
    'trois heures',
    'quatre heures',
    'cinq heures',
    'six heures',
    'sept heures',
    'huit heures',
    'neuf heures',
    'dix heures',
    'onze heures',
    'midi',
  ],
  es: [
    'las doce',
    'la una',
    'las dos',
    'las tres',
    'las cuatro',
    'las cinco',
    'las seis',
    'las siete',
    'las ocho',
    'las nueve',
    'las diez',
    'las once',
  ],
  en: [
    'twelve',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
  ],
}

/** The minutes said as a number; the quarters and the half have their own words. */
export const MINUTE_WORDS: Record<ClockLanguage, Record<number, string>> = {
  fr: { 5: 'cinq', 10: 'dix', 20: 'vingt', 25: 'vingt-cinq' },
  es: { 5: 'cinco', 10: 'diez', 20: 'veinte', 25: 'veinticinco' },
  en: { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' },
}

/** How each language builds a time around the hour. `{h}` is the hour, `{m}` the minutes. */
export const TIME_PATTERNS: Record<
  ClockLanguage,
  {
    sharp: string
    quarterPast: string
    half: string
    quarterTo: string
    past: string
    to: string
  }
> = {
  fr: {
    sharp: '{h}',
    quarterPast: '{h} et quart',
    half: '{h} et demie',
    quarterTo: '{h} moins le quart',
    past: '{h} {m}',
    to: '{h} moins {m}',
  },
  es: {
    sharp: '{h} en punto',
    quarterPast: '{h} y cuarto',
    half: '{h} y media',
    quarterTo: '{h} menos cuarto',
    past: '{h} y {m}',
    to: '{h} menos {m}',
  },
  en: {
    sharp: '{h} o’clock',
    quarterPast: 'a quarter past {h}',
    half: 'half past {h}',
    quarterTo: 'a quarter to {h}',
    past: '{m} past {h}',
    to: '{m} to {h}',
  },
}

/** After "midi" and "minuit", which are masculine, the half is written "demi". */
export const FRENCH_HALF_AFTER_NOON = '{h} et demi'

/** The word that announces the minutes still missing before the hour. */
export const BEFORE_WORDS: Record<ClockLanguage, string> = {
  fr: 'moins',
  es: 'menos',
  en: 'to',
}

/**
 * The part of the day that follows the time in words, hour by hour. French and
 * Spanish follow the hour that is named, English the hour it really is.
 */
export const DAY_PERIODS: Record<ClockLanguage, string[]> = {
  fr: [
    '',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    'du matin',
    '',
    'de l’après-midi',
    'de l’après-midi',
    'de l’après-midi',
    'de l’après-midi',
    'de l’après-midi',
    'du soir',
    'du soir',
    'du soir',
    'du soir',
    'du soir',
    'du soir',
  ],
  es: [
    'de la noche',
    'de la madrugada',
    'de la madrugada',
    'de la madrugada',
    'de la madrugada',
    'de la madrugada',
    'de la mañana',
    'de la mañana',
    'de la mañana',
    'de la mañana',
    'de la mañana',
    'de la mañana',
    'del mediodía',
    'de la tarde',
    'de la tarde',
    'de la tarde',
    'de la tarde',
    'de la tarde',
    'de la tarde',
    'de la tarde',
    'de la noche',
    'de la noche',
    'de la noche',
    'de la noche',
  ],
  en: [
    'at night',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the morning',
    'in the afternoon',
    'in the afternoon',
    'in the afternoon',
    'in the afternoon',
    'in the afternoon',
    'in the afternoon',
    'in the evening',
    'in the evening',
    'in the evening',
    'at night',
    'at night',
    'at night',
  ],
}

/** True where the part of the day follows the hour named ("midi moins vingt"). */
export const PERIOD_FOLLOWS_NAMED_HOUR: Record<ClockLanguage, boolean> = {
  fr: true,
  es: true,
  en: false,
}

/** English names for twelve o'clock sharp, by minutes after midnight. */
export const ENGLISH_SHARP_PERIODS: Record<number, string> = {
  0: 'midnight',
  720: 'midday',
}

export const CLOCK_TEXT = {
  setDigits: {
    fr: 'Mets l’horloge sur {time}.',
    es: 'Marca en el reloj las {time}.',
  },
  setWords: {
    fr: 'Mets l’horloge sur « {time} ».',
    es: 'Marca en el reloj «{time}».',
  },
  readDigits: {
    fr: 'Quelle heure est-il ? {part}',
    es: '¿Qué hora es? {part}',
  },
  readWords: {
    fr: 'Comment dit-on l’heure de cette horloge ?',
    es: '¿Cómo se dice la hora de este reloj?',
  },
  readEnglish: {
    fr: 'Comment dit-on cette heure en anglais ?',
    es: '¿Cómo se dice esta hora en inglés?',
  },
  partNight: { fr: 'C’est la nuit.', es: 'Es de noche.' },
  partMorning: { fr: 'C’est le matin.', es: 'Es por la mañana.' },
  partAfternoon: { fr: 'C’est l’après-midi.', es: 'Es por la tarde.' },
  partEvening: { fr: 'C’est le soir.', es: 'Es de noche.' },
  hintMinuteOk: {
    fr: 'La grande aiguille est bien placée. Regarde maintenant la petite : elle montre les heures.',
    es: 'La aguja grande está bien puesta. Mira ahora la pequeña: marca las horas.',
  },
  hintHourOk: {
    fr: 'La petite aiguille est dans la bonne heure. Regarde la grande : elle compte les minutes de 5 en 5.',
    es: 'La aguja pequeña está en la hora correcta. Mira la grande: cuenta los minutos de 5 en 5.',
  },
  hintHalf: {
    fr: 'Les aiguilles sont bien placées, mais l’affichage dit {now}. Change de moitié de journée.',
    es: 'Las agujas están bien puestas, pero la pantalla dice {now}. Cambia de mitad del día.',
  },
  hintBefore: {
    fr: 'Avec « {word} », l’heure dite n’est pas encore arrivée : la petite aiguille est juste avant ce chiffre.',
    es: 'Con «{word}», la hora nombrada todavía no ha llegado: la aguja pequeña está justo antes de ese número.',
  },
  readHintSharp: {
    fr: 'Regarde la petite aiguille : elle est sur le {hour}. La grande est sur le 12 : c’est l’heure juste.',
    es: 'Mira la aguja pequeña: está en el {hour}. La grande está en el 12: es la hora en punto.',
  },
  readHintBetween: {
    fr: 'Regarde la petite aiguille : elle est entre le {hour} et le {next}. La grande est sur le {number} : cela fait {minutes} minutes.',
    es: 'Mira la aguja pequeña: está entre el {hour} y el {next}. La grande está en el {number}: son {minutes} minutos.',
  },
  readHintAfternoon: {
    fr: 'Après midi, on ajoute 12 aux heures de l’horloge.',
    es: 'Después del mediodía se suman 12 a las horas del reloj.',
  },
  readHintMinus: {
    fr: 'Après la demie, on dit l’heure qui arrive, puis « moins » et les minutes qui manquent.',
    es: 'Después de la media se dice la hora que viene, luego «menos» y los minutos que faltan.',
  },
  readHintPast: {
    fr: 'Jusqu’à la demie, l’anglais dit les minutes, puis « past » et l’heure passée.',
    es: 'Hasta la media, el inglés dice los minutos, luego «past» y la hora que ya pasó.',
  },
  readHintTo: {
    fr: 'Après la demie, l’anglais dit les minutes qui manquent, puis « to » et l’heure qui arrive.',
    es: 'Después de la media, el inglés dice los minutos que faltan, luego «to» y la hora que viene.',
  },
  doneSet: {
    fr: 'C’est ça : {digits}, « {words} ».',
    es: 'Eso es: {digits}, «{words}».',
  },
  doneRead: {
    fr: 'Oui : {digits}, « {words} ».',
    es: 'Sí: {digits}, «{words}».',
  },
  next: { fr: 'Une autre', es: 'Otra' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  hours: { fr: 'Heures', es: 'Horas' },
  minutes: { fr: 'Minutes', es: 'Minutos' },
  half: { fr: 'Moitié de la journée', es: 'Mitad del día' },
  beforeNoon: { fr: 'Avant midi', es: 'Antes del mediodía' },
  afterNoon: { fr: 'Après midi', es: 'Después del mediodía' },
  hourHand: {
    fr: 'Petite aiguille, les heures',
    es: 'Aguja pequeña, las horas',
  },
  minuteHand: {
    fr: 'Grande aiguille, les minutes',
    es: 'Aguja grande, los minutos',
  },
  listen: { fr: 'Écouter', es: 'Escuchar' },
  unknown: { fr: '?', es: '?' },
  readLire: {
    fr: 'La petite aiguille montre les heures. La grande montre les minutes : pour elle, chaque chiffre vaut 5 minutes. Après midi, l’affichage continue de 13 à 23.',
    es: 'La aguja pequeña marca las horas. La grande marca los minutos: para ella, cada número vale 5 minutos. Después del mediodía, la pantalla sigue de 13 a 23.',
  },
  readEnglish24: {
    fr: 'En anglais, on dit d’abord les minutes. « Past » compte les minutes après l’heure, jusqu’à la demie. « To » compte celles qui manquent avant l’heure suivante.',
    es: 'En inglés se dicen primero los minutos. «Past» cuenta los minutos después de la hora, hasta la media. «To» cuenta los que faltan para la hora siguiente.',
  },
  durationAsk: {
    fr: 'Combien de temps cela dure-t-il ? Avance par sauts, du départ jusqu’à l’arrivée.',
    es: '¿Cuánto tiempo dura? Avanza con saltos, desde la salida hasta la llegada.',
  },
  durationOver: {
    fr: 'Tu es à {now} : l’arrivée, {end}, est déjà passée. Annule ton dernier saut et choisis-en un plus court.',
    es: 'El reloj marca {now}: la llegada, {end}, ya pasó. Deshaz tu último salto y elige uno más corto.',
  },
  durationDone: {
    fr: 'De {start} à {end}, il s’écoule {total}.',
    es: 'De {start} a {end} pasan {total}.',
  },
  durationSum: { fr: 'Tes sauts : {sum}.', es: 'Tus saltos: {sum}.' },
  undo: { fr: 'Annuler un saut', es: 'Deshacer un salto' },
  jumpTo: { fr: 'Sauter jusqu’à {time}', es: 'Saltar hasta {time}' },
  duration: { fr: 'Durée', es: 'Duración' },
  start: { fr: 'Départ', es: 'Salida' },
  end: { fr: 'Arrivée', es: 'Llegada' },
  reached: { fr: 'Heure atteinte', es: 'Hora alcanzada' },
  jumpCount: { fr: 'Sauts', es: 'Saltos' },
  readDuree: {
    fr: 'Avance d’abord jusqu’à l’heure juste, saute ensuite d’heure en heure, puis ajoute les minutes qui restent. La durée est la somme des sauts.',
    es: 'Avanza primero hasta la hora en punto, salta después de hora en hora y añade los minutos que quedan. La duración es la suma de los saltos.',
  },
} satisfies Record<string, L10n>
