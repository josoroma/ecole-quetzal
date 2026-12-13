import type { SubjectId } from '@/lib/course/types'
import type { L10n } from '@/lib/i18n/types'
import type { PlanRoutine } from '@/lib/plan/schema'
import type {
  PlanGrouping,
  PlanState,
  PlanTaskKind,
  PlanWeekStatus,
} from '@/lib/plan/types'

/** A school year in France has at least 36 weeks, in five work periods. */
export const PLAN_WEEKS = 36

/** The last week of each of the five periods: 7, 7, 7, 7 and 8 weeks. */
export const PLAN_PERIOD_ENDS = [7, 14, 21, 28, 36]

export const PLAN_DAYS = [1, 2, 3, 4, 5]

/** The subjects that get a lesson every week once they have enough of them. */
export const PLAN_CORE_SUBJECTS: SubjectId[] = ['mathematiques', 'francais']

/** New lessons in one day: two at most, on different subjects where possible. */
export const PLAN_DAY_LESSONS = 2

/**
 * Minutes of new lessons in one week: five days of two half-hour sittings.
 * A sitting of 20 to 30 minutes is the session length the 2026 language
 * programme recommends. A catalogue with more than this pushes lessons on.
 */
export const PLAN_WEEK_LESSON_MINUTES = 300

/**
 * No day of the plan, routines included, is longer than a school half-day:
 * 3 h 30. Two lessons of an hour and the heaviest routines reach 3 h 15, and
 * the tests hold the generator to this ceiling.
 */
export const PLAN_DAY_MINUTES = 210

/** The habits of every week, with fixed days so the week keeps its rhythm. */
export const PLAN_ROUTINES: PlanRoutine[] = [
  {
    kind: 'calcul',
    subject: 'mathematiques',
    title: { fr: 'Calcul mental', es: 'Cálculo mental' },
    note: { fr: 'Une séance courte', es: 'Una sesión corta' },
    minutes: 5,
    days: [1, 2, 4, 5],
    path: '/calcul-mental',
    when: 'weekly',
  },
  {
    kind: 'dictee',
    subject: 'francais',
    title: { fr: 'Dictée', es: 'Dictado' },
    note: {
      fr: 'Tu écris, puis tu corriges tes erreurs',
      es: 'Escribes y luego corriges tus errores',
    },
    minutes: 20,
    days: [2],
    path: '/dictees',
    when: 'weekly',
  },
  {
    kind: 'lecture',
    subject: 'francais',
    title: { fr: 'Lecture', es: 'Lectura' },
    note: { fr: 'Un livre que tu as choisi', es: 'Un libro que elegiste' },
    minutes: 20,
    days: [1, 2, 3, 4, 5],
    path: null,
    when: 'weekly',
  },
  {
    kind: 'cartes',
    subject: 'methodologie',
    title: { fr: 'Cartes de révision', es: 'Tarjetas de repaso' },
    note: { fr: 'Les cartes du jour', es: 'Las tarjetas del día' },
    minutes: 10,
    days: [1, 3, 5],
    path: '/revisions',
    when: 'weekly',
  },
  {
    kind: 'redaction',
    subject: 'francais',
    title: { fr: 'Atelier d’écriture', es: 'Taller de escritura' },
    note: {
      fr: 'Un sujet à écrire, puis à relire',
      es: 'Un tema para escribir y después releer',
    },
    minutes: 40,
    days: [4],
    path: '/redactions',
    when: 'odd',
  },
  {
    kind: 'experience',
    subject: 'sciences',
    title: { fr: 'Expérience à la maison', es: 'Experimento en casa' },
    note: {
      fr: 'Avec ce qu’il y a à la maison',
      es: 'Con lo que hay en casa',
    },
    minutes: 45,
    days: [4],
    path: '/experiences',
    when: 'even',
  },
  {
    kind: 'bilan',
    subject: 'methodologie',
    title: { fr: 'Bilan de la période', es: 'Balance del periodo' },
    note: {
      fr: 'Une évaluation pour voir ce que tu sais',
      es: 'Una evaluación para ver lo que sabes',
    },
    minutes: 40,
    days: [5],
    path: '/evaluations',
    when: 'period-end',
  },
]

/**
 * Order inside a day, after French and maths have been put first: a warm-up,
 * the new lesson while the head is fresh, then writing, then the quiet tasks.
 */
export const PLAN_DAY_RANK: Record<PlanTaskKind, number> = {
  calcul: 0,
  lecon: 1,
  dictee: 2,
  redaction: 3,
  lecture: 4,
  experience: 5,
  cartes: 6,
  bilan: 7,
}

export const PLAN_GROUPINGS: PlanGrouping[] = ['jour', 'matiere']

export const PLAN_STATUSES: PlanWeekStatus[] = ['done', 'current', 'coming']

/** Nothing chosen yet: the profile's level and the pupil's current week. */
export const PLAN_INITIAL_STATE: PlanState = {
  level: null,
  week: null,
  grouping: 'jour',
}

/**
 * The strip of 36 weeks, in SVG units. A phone draws it at 40 px per week so
 * each dot is a full touch target; a wide screen fits it whole.
 */
export const PLAN_STRIP = {
  step: 24,
  gap: 14,
  pad: 6,
  radius: 9.5,
  dotY: 21,
  labelY: 55,
  height: 64,
}

/** The progress ring of the week, in SVG units. */
export const PLAN_RING = { size: 72, radius: 30 }

export const PLAN_DOT_STYLES: Record<
  PlanWeekStatus,
  { circle: string; text: string }
> = {
  done: { circle: 'fill-good stroke-good', text: 'fill-background' },
  current: {
    circle: 'fill-signal/15 stroke-signal stroke-[3px]',
    text: 'fill-foreground font-semibold',
  },
  coming: {
    circle: 'fill-background stroke-foreground/30',
    text: 'fill-muted-foreground',
  },
}

/** The same three looks as the dots, for the legend under the strip. */
export const PLAN_LEGEND_STYLES: Record<PlanWeekStatus, string> = {
  done: 'bg-good ring-good',
  current: 'bg-signal/15 ring-2 ring-signal',
  coming: 'bg-background ring-foreground/30',
}

export const PLAN_STATUS_STYLES: Record<PlanWeekStatus, string> = {
  done: 'bg-good/12 text-good',
  current: 'bg-signal/10 text-signal',
  coming: 'bg-muted text-muted-foreground',
}

/** A box the pupil ticks (routines) and a mark that fills by itself (lessons). */
export const PLAN_CHECK_STYLES: Record<'todo' | 'done', string> = {
  todo: 'bg-background ring-foreground/25',
  done: 'bg-good text-background ring-good',
}

export const PLAN_SOURCE_IDS = ['eurydice-organisation-primaire-2023']

export const PLAN_TEXT = {
  eyebrow: { fr: 'Mon plan de travail', es: 'Mi plan de trabajo' },
  title: {
    fr: 'Ton année, semaine après semaine',
    es: 'Tu año, semana a semana',
  },
  summary: {
    fr: 'L’année compte 36 semaines. Chaque semaine a ses leçons nouvelles et ses routines : calcul mental, dictée, lecture, cartes de révision. Tu commences quand tu veux, le plan ne suit aucune date.',
    es: 'El año tiene 36 semanas. Cada semana trae sus lecciones nuevas y sus rutinas: cálculo mental, dictado, lectura, tarjetas de repaso. Empiezas cuando quieras, el plan no sigue ninguna fecha.',
  },
  levelSwitch: { fr: 'Niveau du plan', es: 'Nivel del plan' },
  week: { fr: 'Semaine', es: 'Semana' },
  period: { fr: 'Période', es: 'Periodo' },
  day: { fr: 'Jour', es: 'Día' },
  grouping: { fr: 'Ranger les tâches', es: 'Ordenar las tareas' },
  jour: { fr: 'Par jour', es: 'Por día' },
  matiere: { fr: 'Par matière', es: 'Por materia' },
  previous: { fr: 'Semaine précédente', es: 'Semana anterior' },
  next: { fr: 'Semaine suivante', es: 'Semana siguiente' },
  myWeek: { fr: 'Ma semaine', es: 'Mi semana' },
  tasksDone: { fr: 'tâches faites', es: 'tareas hechas' },
  time: { fr: 'Temps prévu :', es: 'Tiempo previsto:' },
  strip: { fr: 'Les 36 semaines de l’année', es: 'Las 36 semanas del año' },
  done: { fr: 'Terminée', es: 'Terminada' },
  current: { fr: 'Tu en es ici', es: 'Vas por aquí' },
  coming: { fr: 'À venir', es: 'Por venir' },
  weekDone: {
    fr: 'Tu as tout coché cette semaine. Tu peux passer à la suivante.',
    es: 'Marcaste todo esta semana. Puedes pasar a la siguiente.',
  },
  lessonNote: { fr: 'Nouvelle leçon', es: 'Lección nueva' },
  lessonToDo: { fr: 'Leçon à faire', es: 'Lección por hacer' },
  autoTick: {
    fr: 'Une leçon se coche toute seule quand tu la termines. Les autres cases, c’est toi qui les coches.',
    es: 'Una lección se marca sola cuando la terminas. Las otras casillas las marcas tú.',
  },
  print: { fr: 'Imprimer la semaine', es: 'Imprimir la semana' },
  sheetTitle: { fr: 'Mon plan de la semaine', es: 'Mi plan de la semana' },
  sheetHint: {
    fr: 'Coche une case chaque fois qu’une tâche est faite.',
    es: 'Marca una casilla cada vez que termines una tarea.',
  },
  empty: {
    fr: 'Les leçons de ce niveau sont en préparation. Ton plan s’affichera ici quand elles seront en ligne.',
    es: 'Las lecciones de este nivel están en preparación. Tu plan aparecerá aquí cuando estén en línea.',
  },
  overflowOne: {
    fr: 'leçon ne tient pas dans les 36 semaines. Tu la trouveras dans la liste de la matière.',
    es: 'lección no cabe en las 36 semanas. La encontrarás en la lista de la materia.',
  },
  overflow: {
    fr: 'leçons ne tiennent pas dans les 36 semaines. Tu les trouveras dans la liste de chaque matière.',
    es: 'lecciones no caben en las 36 semanas. Las encontrarás en la lista de cada materia.',
  },
  adultTitle: {
    fr: 'Pour l’adulte qui accompagne',
    es: 'Para el adulto que acompaña',
  },
} satisfies Record<string, L10n>

/** The note for the adult, one paragraph per entry. */
export const PLAN_ADULT_NOTE: L10n[] = [
  {
    fr: 'Ce plan est une proposition. Il répartit les leçons du cours sur 36 semaines en cinq périodes, comme l’année scolaire en France. Il ne contient aucune date : votre famille commence quand elle veut et prend ses vacances quand elle veut.',
    es: 'Este plan es una propuesta. Reparte las lecciones del curso en 36 semanas y cinco periodos, como el año escolar en Francia. No tiene ninguna fecha: su familia empieza cuando quiere y toma sus vacaciones cuando quiere.',
  },
  {
    fr: 'Les cinq jours servent de repères. Vous pouvez travailler quatre jours, déplacer une tâche ou changer l’ordre selon vos journées. Les durées sont des estimations.',
    es: 'Los cinco días sirven de referencia. Puede trabajar cuatro días, mover una tarea o cambiar el orden según sus jornadas. Las duraciones son estimaciones.',
  },
  {
    fr: 'Après une semaine manquée, reprenez là où l’enfant s’est arrêté, sans doubler la semaine suivante. Le plan se décale et l’année se termine un peu plus tard.',
    es: 'Después de una semana perdida, retome donde el niño se quedó, sin duplicar la semana siguiente. El plan se corre y el año termina un poco más tarde.',
  },
]

/** The round hit area of a task's box. */
export const PLAN_BOX_CLASS =
  'flex size-11 shrink-0 items-center justify-center rounded-full'
