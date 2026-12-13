import type { EvaluationKind } from '@/lib/evaluations/types'
import type { RunStep } from '@/lib/exercises/types'
import type { L10n } from '@/lib/i18n/types'

/** Questions in one paper. A smaller pool is used whole. */
export const PAPER_SIZES: Record<EvaluationKind, number> = {
  chapter: 10,
  bilan: 20,
}

/** Last part of the id of an end-of-subject paper: `cm2-mathematiques-bilan`. */
export const BILAN_ID = 'bilan'

/** A subject gets its end-of-subject paper from this many chapters. */
export const BILAN_MIN_CHAPTERS = 2

/** The time the pupil is told to count for each question. */
export const MINUTES_PER_QUESTION = 2

/** Earlier marks listed beside a paper, most recent first. */
export const HISTORY_SHOWN = 5

export const EVALUATIONS_PATH = '/evaluations'

/**
 * The strip above a paper. An answered question looks the same right or wrong:
 * the pupil reads the explanation, not a row of colours.
 */
export const PAPER_STEP_STYLES: Record<RunStep['state'], string> = {
  todo: 'bg-muted',
  current: 'bg-signal',
  right: 'bg-foreground/35',
  wrong: 'bg-foreground/35',
}

export const LEVEL_SWITCH_STYLES = {
  on: 'bg-foreground text-background ring-foreground',
  off: 'bg-card text-foreground ring-foreground/15 hover:ring-foreground/40',
}

/** How to take a paper, said to the pupil. */
export const EVALUATION_STEPS: L10n[] = [
  {
    fr: 'Installe-toi à une table et travaille sans aide, leçon et cahier fermés.',
    es: 'Siéntate en una mesa y trabaja sin ayuda, con la lección y el cuaderno cerrados.',
  },
  {
    fr: 'Compte environ deux minutes par question. Si une question te bloque, donne ta meilleure réponse et continue.',
    es: 'Calcula unos dos minutos por pregunta. Si una pregunta te frena, da tu mejor respuesta y sigue.',
  },
  {
    fr: 'À la fin, relis les questions manquées avec un adulte.',
    es: 'Al final, revisa las preguntas falladas con un adulto.',
  },
]

export const EVALUATIONS_TEXT = {
  eyebrow: { fr: 'Évaluations', es: 'Evaluaciones' },
  title: {
    fr: 'Faire le point sur un chapitre',
    es: 'Comprobar lo aprendido en un capítulo',
  },
  summary: {
    fr: 'Une évaluation par chapitre et un bilan par matière, notés sur 20. Les questions changent à chaque essai et la note te montre les leçons à revoir.',
    es: 'Una evaluación por capítulo y un balance por materia, con nota sobre 20. Las preguntas cambian en cada intento y la nota te muestra las lecciones que conviene repasar.',
  },
  levelLabel: { fr: 'Niveau', es: 'Nivel' },
  kindChapter: { fr: 'Chapitre', es: 'Capítulo' },
  kindBilan: { fr: 'Bilan', es: 'Balance' },
  bilanTitle: {
    fr: 'Bilan de fin de matière',
    es: 'Balance de fin de materia',
  },
  question: { fr: 'question', es: 'pregunta' },
  questions: { fr: 'questions', es: 'preguntas' },
  about: { fr: 'environ', es: 'unos' },
  notTaken: { fr: 'Pas encore faite', es: 'Sin hacer' },
  tryOne: { fr: 'essai', es: 'intento' },
  tryMany: { fr: 'essais', es: 'intentos' },
  best: { fr: 'Meilleure note', es: 'Mejor nota' },
  lastTry: { fr: 'Dernier essai le', es: 'Último intento el' },
  emptyLevel: {
    fr: 'Il n’y a pas encore d’évaluation pour ce niveau. Elles arrivent avec les leçons.',
    es: 'Todavía no hay evaluaciones para este nivel. Llegan junto con las lecciones.',
  },
  howTitle: {
    fr: 'Comment faire une évaluation',
    es: 'Cómo hacer una evaluación',
  },
  adultLabel: { fr: 'Pour l’adulte :', es: 'Para el adulto:' },
  adultNote: {
    fr: 'La note indique les leçons à reprendre. Laissez l’enfant répondre sans aide, puis relisez avec lui les questions manquées.',
    es: 'La nota indica qué lecciones conviene retomar. Deje que el niño responda sin ayuda y luego revise con él las preguntas falladas.',
  },
  kind: { fr: 'Évaluation', es: 'Evaluación' },
  fromChapter: {
    fr: 'tirées des leçons de ce chapitre',
    es: 'tomadas de las lecciones de este capítulo',
  },
  fromSubject: {
    fr: 'tirées de toutes les leçons de la matière',
    es: 'tomadas de todas las lecciones de la materia',
  },
  countTime: { fr: 'Compte environ', es: 'Calcula unos' },
  back: { fr: 'Toutes les évaluations', es: 'Todas las evaluaciones' },
  rule: {
    fr: 'Une seule réponse par question, sans indice. Chaque note est gardée avec sa date.',
    es: 'Una sola respuesta por pregunta, sin pistas. Cada nota se guarda con su fecha.',
  },
  mark: { fr: 'Ta note', es: 'Tu nota' },
  earlier: { fr: 'Tes notes précédentes', es: 'Tus notas anteriores' },
  reviewTitle: { fr: 'Les leçons à revoir', es: 'Las lecciones para repasar' },
  reviewAdvice: {
    fr: 'Relis-les, puis refais une évaluation. Les questions changent à chaque essai.',
    es: 'Vuelve a leerlas y haz otra evaluación. Las preguntas cambian en cada intento.',
  },
  missedOne: { fr: 'question manquée', es: 'pregunta fallada' },
  missedMany: { fr: 'questions manquées', es: 'preguntas falladas' },
  noMiss: {
    fr: 'Aucune question manquée. Ces leçons sont en place.',
    es: 'Ninguna pregunta fallada. Estas lecciones están asentadas.',
  },
  again: {
    fr: 'Refaire avec d’autres questions',
    es: 'Repetir con otras preguntas',
  },
} satisfies Record<string, L10n>
