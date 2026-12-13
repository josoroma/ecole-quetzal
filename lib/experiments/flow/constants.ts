import type { L10n } from '@/lib/i18n/types'

/** A note counts as written from this many letters on. */
export const MIN_NOTE = 3

/** Typing is saved this long after the last key. */
export const SAVE_DELAY = 600

/** The lengths `ExperimentLogSchema` accepts. */
export const NOTE_LIMITS = {
  prediction: 2000,
  observation: 4000,
  conclusion: 4000,
} as const

export const STATUS_STYLES = {
  fait: 'bg-good/12 text-good ring-good/25',
  commence: 'bg-warn/12 text-warn ring-warn/30',
  nouveau: 'bg-muted text-muted-foreground ring-foreground/10',
} as const

export const EXPERIMENTS_TEXT = {
  eyebrow: { fr: 'Expériences', es: 'Experimentos' },
  title: {
    fr: 'Des expériences à faire à la maison',
    es: 'Experimentos para hacer en casa',
  },
  summary: {
    fr: 'Avec de l’eau, du sel, une balle, des graines ou le soleil. Tu poses une question, tu écris ce que tu penses, puis tu observes et tu compares.',
    es: 'Con agua, sal, una pelota, semillas o el sol. Haces una pregunta, escribes lo que piensas, luego observas y comparas.',
  },
  adultTitle: { fr: 'Pour l’adulte', es: 'Para el adulto' },
  adultNote: {
    fr: 'Laissez l’enfant se tromper d’abord. Sa prédiction compte plus que le résultat : il apprend en comparant ce qu’il pensait avec ce qu’il voit. Ne donnez pas la réponse avant l’observation.',
    es: 'Deje que el niño se equivoque primero. Su predicción cuenta más que el resultado: aprende al comparar lo que pensaba con lo que ve. No le dé la respuesta antes de la observación.',
  },
  adultSafety: {
    fr: 'Le matériel vient de la cuisine ou du cartable : pas de flamme, pas d’eau bouillante, pas de prise électrique. Lisez la ligne de sécurité avec l’enfant. Quand une expérience indique « adulte obligatoire », restez à côté de lui du début à la fin.',
    es: 'El material viene de la cocina o de la mochila: sin fuego, sin agua hirviendo, sin enchufes. Lea la línea de seguridad con el niño. Cuando un experimento indica «adulto obligatorio», quédese a su lado de principio a fin.',
  },
  back: { fr: 'Toutes les expériences', es: 'Todos los experimentos' },
  adultYes: { fr: 'Adulte obligatoire', es: 'Adulto obligatorio' },
  adultNo: { fr: 'Adulte pas obligatoire', es: 'Adulto no obligatorio' },
  optional: { fr: 'Un objet à trouver', es: 'Un objeto por conseguir' },
  fait: { fr: 'Faite', es: 'Hecho' },
  commence: { fr: 'Commencée', es: 'Empezado' },
  nouveau: { fr: 'À faire', es: 'Por hacer' },
  drawing: { fr: 'Dessin', es: 'Dibujo' },
  sceneBefore: { fr: 'Le montage', es: 'El montaje' },
  sceneAfter: { fr: 'Le résultat', es: 'El resultado' },
  predictTitle: { fr: 'Ce que je pense', es: 'Lo que pienso' },
  planTitle: { fr: 'Le matériel et les étapes', es: 'El material y los pasos' },
  observeTitle: { fr: 'Ce que j’observe', es: 'Lo que observo' },
  explainTitle: { fr: 'Ce qui se passe', es: 'Lo que pasa' },
  retainTitle: { fr: 'Ce que je retiens', es: 'Lo que aprendí' },
  predictHint: {
    fr: 'Écris ta réponse avant de commencer. Une prédiction fausse sert autant qu’une juste : tu apprends en la comparant au résultat.',
    es: 'Escribe tu respuesta antes de empezar. Una predicción equivocada sirve tanto como una correcta: aprendes al compararla con el resultado.',
  },
  predictLabel: { fr: 'Ma prédiction', es: 'Mi predicción' },
  predictPlaceholder: {
    fr: 'Je pense que… parce que…',
    es: 'Pienso que… porque…',
  },
  planLocked: {
    fr: 'S’ouvre quand tu as écrit ta prédiction.',
    es: 'Se abre cuando escribes tu predicción.',
  },
  observeLocked: {
    fr: 'S’ouvre quand tu as coché toutes les étapes.',
    es: 'Se abre cuando marcas todos los pasos.',
  },
  explainLocked: {
    fr: 'S’ouvre quand tu as noté ce que tu observes.',
    es: 'Se abre cuando anotas lo que observas.',
  },
  material: { fr: 'Matériel', es: 'Material' },
  instead: { fr: 'Sinon :', es: 'Si no tienes:' },
  safety: { fr: 'Sécurité', es: 'Seguridad' },
  adultLine: {
    fr: 'Un adulte reste à côté de toi pendant toute l’expérience.',
    es: 'Un adulto se queda a tu lado durante todo el experimento.',
  },
  steps: { fr: 'Étapes', es: 'Pasos' },
  stepsDone: { fr: 'étapes cochées', es: 'pasos marcados' },
  table: { fr: 'Tableau à remplir', es: 'Tabla para llenar' },
  useTable: {
    fr: 'Mettre le tableau dans ma note',
    es: 'Poner la tabla en mi nota',
  },
  observeLabel: { fr: 'Mes observations', es: 'Mis observaciones' },
  observePlaceholder: { fr: 'J’ai vu que…', es: 'Vi que…' },
  reveal: { fr: 'Voir l’explication', es: 'Ver la explicación' },
  myPrediction: { fr: 'Ta prédiction', es: 'Tu predicción' },
  compare: {
    fr: 'Compare-la avec ce que tu as observé. Qu’est-ce qui était juste ? Qu’est-ce qui t’a surpris ?',
    es: 'Compárala con lo que observaste. ¿Qué estaba bien? ¿Qué te sorprendió?',
  },
  misconception: { fr: 'Attention à cette idée', es: 'Cuidado con esta idea' },
  retainHint: {
    fr: 'Écris en une ou deux phrases ce que tu as appris, avec tes mots.',
    es: 'Escribe en una o dos frases lo que aprendiste, con tus palabras.',
  },
  retainLabel: { fr: 'Ce que je retiens', es: 'Lo que aprendí' },
  retainPlaceholder: { fr: 'J’ai appris que…', es: 'Aprendí que…' },
  finish: { fr: 'J’ai terminé l’expérience', es: 'Terminé el experimento' },
  doneTitle: { fr: 'Expérience terminée', es: 'Experimento terminado' },
  doneText: {
    fr: 'Ta prédiction, tes observations et ce que tu retiens sont gardés sur cet appareil.',
    es: 'Tu predicción, tus observaciones y lo que aprendiste quedan guardados en este dispositivo.',
  },
  saved: {
    fr: 'Gardé sur cet appareil pendant que tu écris.',
    es: 'Se guarda en este dispositivo mientras escribes.',
  },
  further: { fr: 'Pour aller plus loin', es: 'Para ir más lejos' },
  lab: { fr: 'Au laboratoire', es: 'En el laboratorio' },
} satisfies Record<string, L10n>
