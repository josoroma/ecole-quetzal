import type { L10n } from '@/lib/i18n/types'
import type { RevisionSession } from '@/lib/revisions/types'

/** The five Leitner boxes, from "seen today" to "known for a long time". */
export const BOXES = [1, 2, 3, 4, 5]

/** Days before a card comes back, by box: box 1 tomorrow, box 5 in sixteen days. */
export const BOX_INTERVALS = [1, 2, 4, 8, 16]

/** The most cards one session asks. */
export const SESSION_SIZE = 20

export const REVISIONS_PATH = '/revisions'

export const INITIAL_SESSION: RevisionSession = {
  scope: 'started',
  seen: 0,
  known: 0,
  isFlipped: false,
}

/** The two sides of the card as `motion` targets: a half turn shows the answer. */
export const CARD_TURN = {
  front: { rotateY: 0 },
  back: { rotateY: 180 },
}

/** Both faces of the card share one grid cell and hide their back side. */
export const CARD_FACE =
  'col-start-1 row-start-1 flex min-h-64 flex-col gap-4 rounded-4xl bg-card p-6 shadow-md ring-1 ring-foreground/10 backface-hidden sm:min-h-72 sm:p-8'

export const SCOPE_STYLES = {
  on: 'bg-foreground text-background ring-foreground',
  off: 'bg-card text-foreground ring-foreground/15 hover:ring-foreground/40',
}

/** The drawing of the boxes, in SVG units. */
export const BOX_DRAWING = {
  width: 340,
  height: 150,
  left: 6,
  slot: 68,
  boxWidth: 56,
  trayTop: 84,
  trayHeight: 40,
  countY: 110,
  labelY: 143,
  sheetInset: 8,
  sheetWidth: 40,
  sheetHeight: 30,
  sheetTop: 72,
  sheetStep: 5,
  maxSheets: 5,
}

/** Ink of the cards in each box. No red: a card in box 1 is not a fault. */
export const BOX_INKS = [
  'fill-sun/70',
  'fill-sky/70',
  'fill-water/60',
  'fill-leaf/70',
  'fill-jade/80',
]

export const REVISIONS_TEXT = {
  eyebrow: { fr: 'Révisions', es: 'Repasos' },
  title: {
    fr: 'Revoir un peu chaque jour',
    es: 'Repasar un poco cada día',
  },
  summary: {
    fr: 'Les cartes de tes leçons reviennent ici. Celles que tu sais reviennent après 2, 4, 8 puis 16 jours, les autres dès le lendemain.',
    es: 'Las tarjetas de tus lecciones vuelven aquí. Las que sabes vuelven después de 2, 4, 8 y 16 días; las demás, al día siguiente.',
  },
  scopeLabel: { fr: 'Cartes à revoir', es: 'Tarjetas para repasar' },
  scopeStarted: { fr: 'Mes leçons commencées', es: 'Mis lecciones empezadas' },
  scopeLevel: { fr: 'Toutes les leçons de', es: 'Todas las lecciones de' },
  card: { fr: 'carte', es: 'tarjeta' },
  cards: { fr: 'cartes', es: 'tarjetas' },
  cardLabel: { fr: 'Carte', es: 'Tarjeta' },
  question: { fr: 'Question', es: 'Pregunta' },
  answer: { fr: 'Réponse', es: 'Respuesta' },
  flipHint: {
    fr: 'Dis ta réponse à voix haute, puis touche la carte.',
    es: 'Di tu respuesta en voz alta y luego toca la tarjeta.',
  },
  flipBack: {
    fr: 'Touche la carte pour relire la question.',
    es: 'Toca la tarjeta para volver a leer la pregunta.',
  },
  known: { fr: 'Je savais', es: 'Lo sabía' },
  notYet: { fr: 'Pas encore', es: 'Todavía no' },
  gradeHelp: {
    fr: 'Si tu savais, la carte avance d’une boîte. Sinon, elle revient demain.',
    es: 'Si lo sabías, la tarjeta avanza una caja. Si no, vuelve mañana.',
  },
  keyboard: {
    fr: 'Au clavier : Espace retourne la carte, ← pas encore, → je savais.',
    es: 'Con el teclado: Espacio da la vuelta a la tarjeta, ← todavía no, → lo sabía.',
  },
  lesson: { fr: 'Relire la leçon :', es: 'Volver a leer la lección:' },
  boxesKind: { fr: 'Mémoire', es: 'Memoria' },
  boxesTitle: { fr: 'Tes cinq boîtes', es: 'Tus cinco cajas' },
  boxesCaption: {
    fr: 'Le nombre sur une boîte compte ses cartes. Dessous, le délai avant leur retour.',
    es: 'El número de cada caja cuenta sus tarjetas. Debajo, el tiempo que tardan en volver.',
  },
  box: { fr: 'Boîte', es: 'Caja' },
  day: { fr: 'jour', es: 'día' },
  days: { fr: 'jours', es: 'días' },
  dueToday: { fr: 'À revoir aujourd’hui :', es: 'Para repasar hoy:' },
  fresh: { fr: 'nouvelle', es: 'nueva' },
  freshMany: { fr: 'nouvelles', es: 'nuevas' },
  nextReturn: { fr: 'Prochain retour :', es: 'Próximo regreso:' },
  tomorrow: { fr: 'demain', es: 'mañana' },
  inDays: { fr: 'dans', es: 'dentro de' },
  noReturn: {
    fr: 'Aucune carte n’attend dans les boîtes pour l’instant.',
    es: 'Ninguna tarjeta espera en las cajas por ahora.',
  },
  unstartedTitle: {
    fr: 'Aucune leçon commencée pour l’instant',
    es: 'Ninguna lección empezada por ahora',
  },
  unstartedBody: {
    fr: 'Les cartes d’une leçon arrivent ici dès que tu la commences. Tu peux aussi revoir toutes les leçons de ton niveau avec le bouton ci-dessus.',
    es: 'Las tarjetas de una lección llegan aquí en cuanto la empiezas. También puedes repasar todas las lecciones de tu nivel con el botón de arriba.',
  },
  seeLessons: { fr: 'Voir les leçons de', es: 'Ver las lecciones de' },
  noCardsTitle: {
    fr: 'Pas encore de cartes pour ce niveau',
    es: 'Todavía no hay tarjetas para este nivel',
  },
  noCardsBody: {
    fr: 'Les cartes arrivent avec les leçons.',
    es: 'Las tarjetas llegan junto con las lecciones.',
  },
  restTitle: { fr: 'Rien à revoir aujourd’hui', es: 'Nada que repasar hoy' },
  doneTitle: { fr: 'Séance terminée', es: 'Sesión terminada' },
  doneSeen: { fr: 'Tu as revu', es: 'Repasaste' },
  doneKnown: { fr: 'et tu en savais', es: 'y sabías' },
  moreLeft: {
    fr: 'Il en reste à revoir aujourd’hui :',
    es: 'Todavía quedan para repasar hoy:',
  },
  goOn: {
    fr: 'Continuer avec les cartes suivantes',
    es: 'Seguir con las tarjetas siguientes',
  },
} satisfies Record<string, L10n>
