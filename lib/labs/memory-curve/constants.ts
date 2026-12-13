import type { L10n } from '@/lib/i18n/types'
import type { MemoryMission } from '@/lib/labs/memory-curve/types'

/** Days on the axis. The lesson is learned on day 0. */
export const HORIZON = 30

/**
 * The model is made up for teaching: it draws the idea of spaced reviews and
 * measures nobody's memory. After a session the share kept falls as
 * exp(-days / stability). The first lesson leaves a stability of 3 days.
 */
export const BASE_STABILITY = 3

/**
 * A review multiplies the stability by 1 + REVIEW_GAIN × (4k(1 − k))², where
 * k is the share kept just before it: up to × 3 when about half is left,
 * close to × 1 when almost everything, or almost nothing, is left.
 */
export const REVIEW_GAIN = 2

/** Points of the curve per day: enough for a smooth line. */
export const SAMPLES_PER_DAY = 4

/** A tap this close to a review picks that review instead of adding one. */
export const SNAP_DAYS = 1

export const CHART_WIDTH = 340
export const CHART_HEIGHT = 210
export const PLOT_LEFT = 38
export const PLOT_RIGHT = 330
export const PLOT_TOP = 32
export const PLOT_BOTTOM = 174
export const PLOT_WIDTH = 292
export const PLOT_HEIGHT = 142
export const TICK_EVERY = 5
export const MARKER_RADIUS = 6.5
/** Review markers sit on two rows, so that reviews on neighbouring days do not overlap. */
export const MARKER_ROWS = [10.5, 21.5]
/** Height of the column a finger taps to choose a day. */
export const STRIP_HEIGHT = 192

export const MEMORY_LEGEND = [
  { id: 'kept', swatch: 'h-0.5 w-6 shrink-0 rounded bg-methodo' },
  {
    id: 'once',
    swatch: 'w-6 shrink-0 border-t-2 border-dashed border-foreground/45',
  },
] as const

/** The challenges: a longer stretch, then fewer reviews, then a higher line. */
export const MEMORY_MISSIONS: MemoryMission[] = [
  {
    id: 'premiere',
    line: 0.5,
    until: 5,
    reviews: 1,
    preset: [],
    goal: {
      fr: 'Tu as appris une leçon le jour 0. Place une révision pour rester au-dessus de la ligne jusqu’au jour {until}.',
      es: 'Aprendiste una lección el día 0. Coloca un repaso para seguir por encima de la línea hasta el día {until}.',
    },
    done: {
      fr: 'Avec une révision le jour {days}, la courbe remonte, puis redescend moins vite qu’au début.',
      es: 'Con un repaso el día {days}, la curva vuelve a subir y luego baja más despacio que al principio.',
    },
  },
  {
    id: 'deux-semaines',
    line: 0.5,
    until: 14,
    reviews: 2,
    preset: [],
    goal: {
      fr: 'Garde la courbe au-dessus de la ligne jusqu’au jour {until} avec deux révisions.',
      es: 'Mantén la curva por encima de la línea hasta el día {until} con dos repasos.',
    },
    done: {
      fr: 'Révisions les jours {days} : la courbe tient deux semaines.',
      es: 'Repasos los días {days}: la curva aguanta dos semanas.',
    },
  },
  {
    id: 'serrees',
    line: 0.5,
    until: 30,
    reviews: 4,
    preset: [1, 2, 3, 4],
    goal: {
      fr: 'Ces quatre révisions sont collées au début, et la courbe finit sous la ligne. Déplace-les pour tenir jusqu’au jour {until}.',
      es: 'Estos cuatro repasos están pegados al principio, y la curva termina por debajo de la línea. Muévelos para aguantar hasta el día {until}.',
    },
    done: {
      fr: 'Mieux espacées, les jours {days}, tes révisions tiennent tout le mois.',
      es: 'Mejor espaciados, los días {days}, tus repasos aguantan todo el mes.',
    },
  },
  {
    id: 'trois',
    line: 0.5,
    until: 30,
    reviews: 3,
    preset: [],
    goal: {
      fr: 'Même défi avec trois révisions seulement : reste au-dessus de la ligne jusqu’au jour {until}.',
      es: 'El mismo reto con solo tres repasos: sigue por encima de la línea hasta el día {until}.',
    },
    done: {
      fr: 'Révisions les jours {days} : la courbe tient tout le mois.',
      es: 'Repasos los días {days}: la curva aguanta todo el mes.',
    },
  },
  {
    id: 'exigeant',
    line: 0.7,
    until: 30,
    reviews: 4,
    preset: [],
    goal: {
      fr: 'La ligne monte à {line}. Tiens jusqu’au jour {until} avec quatre révisions.',
      es: 'La línea sube al {line}. Aguanta hasta el día {until} con cuatro repasos.',
    },
    done: {
      fr: 'Révisions les jours {days} : la courbe reste au-dessus de {line} tout le mois.',
      es: 'Repasos los días {days}: la curva sigue por encima del {line} todo el mes.',
    },
  },
]

export const MEMORY_CURVE_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  chart: {
    fr: 'Ce qu’il reste d’une leçon en mémoire pendant 30 jours, dans un modèle simplifié',
    es: 'Lo que queda de una lección en la memoria durante 30 días, en un modelo simplificado',
  },
  axis: { fr: 'jours', es: 'días' },
  and: { fr: 'et', es: 'y' },
  stripDay: { fr: 'Jour {day}', es: 'Día {day}' },
  stripReview: {
    fr: 'Jour {day} : révision placée',
    es: 'Día {day}: repaso colocado',
  },
  legendKept: {
    fr: 'ce qu’il te reste en mémoire',
    es: 'lo que te queda en la memoria',
  },
  legendOnce: { fr: 'sans aucune révision', es: 'sin ningún repaso' },
  caption: {
    fr: 'Modèle simplifié : il montre une idée, il ne mesure pas ta mémoire.',
    es: 'Modelo simplificado: muestra una idea, no mide tu memoria.',
  },
  chips: { fr: 'Tes révisions', es: 'Tus repasos' },
  chip: { fr: 'jour {day}', es: 'día {day}' },
  chipLabel: {
    fr: 'Révision {index}, jour {day}',
    es: 'Repaso {index}, día {day}',
  },
  move: { fr: 'Déplacer la révision {index}', es: 'Mover el repaso {index}' },
  tip: {
    fr: 'Touche le graphique pour placer une révision sur un jour.',
    es: 'Toca el gráfico para colocar un repaso en un día.',
  },
  remove: { fr: 'Retirer', es: 'Quitar' },
  clear: { fr: 'Tout effacer', es: 'Borrar todo' },
  statKept: {
    fr: 'En mémoire au jour {day}',
    es: 'En la memoria el día {day}',
  },
  statKeptHint: { fr: 'sans révision : {share}', es: 'sin repaso: {share}' },
  statAbove: {
    fr: 'Jours au-dessus de la ligne',
    es: 'Días por encima de la línea',
  },
  statReviews: { fr: 'Révisions placées', es: 'Repasos colocados' },
  statGaps: { fr: 'Jours d’attente', es: 'Días de espera' },
  statGapsHint: { fr: 'avant chaque révision', es: 'antes de cada repaso' },
  outOf: { fr: '{count} sur {total}', es: '{count} de {total}' },
  hintEarly: {
    fr: 'Le jour {day}, la courbe est déjà sous la ligne. Avance ta première révision.',
    es: 'El día {day}, la curva ya está por debajo de la línea. Adelanta tu primer repaso.',
  },
  hintGap: {
    fr: 'Entre les jours {from} et {to}, l’attente est trop longue : la courbe passe sous la ligne le jour {day}. Avance la révision du jour {to}.',
    es: 'Entre los días {from} y {to}, la espera es demasiado larga: la curva baja de la línea el día {day}. Adelanta el repaso del día {to}.',
  },
  hintTailAdd: {
    fr: 'La courbe repasse sous la ligne le jour {day}. Tu peux encore placer une révision : mets-la juste avant.',
    es: 'La curva vuelve a bajar de la línea el día {day}. Todavía puedes colocar un repaso: ponlo justo antes.',
  },
  hintTailFull: {
    fr: 'Après ta dernière révision, la courbe passe sous la ligne le jour {day}. Attends un peu plus entre deux révisions : chacune renforcera davantage.',
    es: 'Después de tu último repaso, la curva baja de la línea el día {day}. Espera un poco más entre dos repasos: cada uno reforzará más.',
  },
  readModel: {
    fr: 'Ce dessin est un modèle simplifié : il montre une idée, il ne mesure pas ta mémoire. Chaque révision fait remonter la courbe, et elle redescend ensuite moins vite.',
    es: 'Este dibujo es un modelo simplificado: muestra una idea, no mide tu memoria. Cada repaso hace subir la curva, y después baja más despacio.',
  },
  readSpacing: {
    fr: 'Ce modèle simplifié ne mesure pas ta mémoire. Il montre une idée : une révision collée à la précédente renforce peu, une révision un peu attendue renforce plus. Des chercheurs ont réuni 317 expériences : apprendre en séances espacées fait mieux retenir que tout faire d’un coup (Cepeda et collègues, 2006).',
    es: 'Este modelo simplificado no mide tu memoria. Muestra una idea: un repaso pegado al anterior refuerza poco, y uno que llega tras cierta espera refuerza más. Unos investigadores reunieron 317 experimentos: aprender en sesiones espaciadas hace recordar mejor que hacerlo todo de una vez (Cepeda y colegas, 2006).',
  },
} satisfies Record<string, L10n>
