import type { L10n } from '@/lib/i18n/types'
import type { BubbleState, DialogueMode } from '@/lib/labs/dialogue/types'

export const DIALOGUE_MODES: readonly DialogueMode[] = ['read', 'role', 'order']

/** Lines in each ordering round, from the first one on. */
export const ORDER_ROUNDS: readonly number[] = [3, 4, 6, 8, 12]

/** Bubble colours by speaker position. */
export const SPEAKER_STYLES: readonly string[] = [
  'bg-water/10 ring-water/30',
  'bg-leaf/12 ring-leaf/35',
  'bg-sun/15 ring-sun/40',
]

export const SPEAKER_NAME_STYLES: readonly string[] = [
  'text-water',
  'text-leaf',
  'text-sun',
]

export const BUBBLE_STATE_STYLES: Record<BubbleState, string> = {
  idle: '',
  heard: '',
  speaking: 'ring-2 ring-signal',
  pending: 'border-2 border-dashed border-signal/60 bg-signal/5 ring-0',
  right: 'ring-2 ring-good',
}

export const DIALOGUE_TEXT = {
  mode: { fr: 'Activité', es: 'Actividad' },
  read: { fr: 'Écouter', es: 'Escuchar' },
  role: { fr: 'Jouer un rôle', es: 'Hacer un papel' },
  order: { fr: 'Remettre en ordre', es: 'Ordenar' },
  roleLabel: { fr: 'Ton rôle', es: 'Tu papel' },
  readMission: {
    fr: 'Écoute chaque réplique et répète-la à voix haute. Répliques écoutées : {heard} sur {total}.',
    es: 'Escucha cada frase y repítela en voz alta. Frases escuchadas: {heard} de {total}.',
  },
  readMissionSilent: {
    fr: 'Lis chaque réplique à voix haute, puis touche « Lu ». Répliques lues : {heard} sur {total}.',
    es: 'Lee cada frase en voz alta y toca «Leído». Frases leídas: {heard} de {total}.',
  },
  readDone: {
    fr: 'Tu as vu les {total} répliques. Joue maintenant un des rôles.',
    es: 'Viste las {total} frases. Ahora haz uno de los papeles.',
  },
  roleMission: {
    fr: 'Tu es {speaker}. Quand ton tour vient, dis ta phrase à voix haute avant de la voir. Le sens est écrit pour t’aider.',
    es: 'Eres {speaker}. Cuando llegue tu turno, di tu frase en voz alta antes de verla. El significado está escrito para ayudarte.',
  },
  roleListen: {
    fr: 'C’est le tour de {speaker}. Écoute, puis touche le bouton.',
    es: 'Es el turno de {speaker}. Escucha y toca el botón.',
  },
  roleListenSilent: {
    fr: 'C’est le tour de {speaker}. Lis sa réplique, puis touche le bouton.',
    es: 'Es el turno de {speaker}. Lee su frase y toca el botón.',
  },
  roleSay: {
    fr: 'À toi, {speaker} ! Dis ta phrase à voix haute, puis touche « Montrer » pour la vérifier.',
    es: '¡Te toca, {speaker}! Di tu frase en voz alta y toca «Mostrar» para comprobarla.',
  },
  roleDone: {
    fr: 'Dialogue terminé : tu as dit toutes les phrases de {speaker}.',
    es: 'Diálogo terminado: dijiste todas las frases de {speaker}.',
  },
  orderMission: {
    fr: 'Touche les répliques pour remettre le dialogue dans l’ordre. Répliques placées : {placed} sur {total}.',
    es: 'Toca las frases para ordenar el diálogo. Frases colocadas: {placed} de {total}.',
  },
  orderFirst: {
    fr: 'Ce n’est pas le début. Cherche la réplique qui ouvre la conversation, comme une salutation ou une première question.',
    es: 'Esa no es la primera. Busca la frase que abre la conversación, como un saludo o una primera pregunta.',
  },
  orderMiss: {
    fr: 'Pas encore. Relis « {previous} » : qui répond, et que répond-il ?',
    es: 'Todavía no. Relee «{previous}»: ¿quién responde y qué responde?',
  },
  orderDone: {
    fr: 'Le dialogue est dans l’ordre : {total} répliques.',
    es: 'El diálogo está en orden: {total} frases.',
  },
  toRole: { fr: 'Jouer un rôle', es: 'Hacer un papel' },
  nextRole: { fr: 'Autre rôle', es: 'Otro papel' },
  toOrder: { fr: 'Remettre en ordre', es: 'Ordenar' },
  nextOrder: { fr: 'Plus de répliques', es: 'Más frases' },
  again: { fr: 'Recommencer', es: 'Empezar de nuevo' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  listen: { fr: 'Écouter', es: 'Escuchar' },
  markRead: { fr: 'Lu', es: 'Leído' },
  playAll: { fr: 'Tout écouter', es: 'Escuchar todo' },
  stop: { fr: 'Arrêter', es: 'Parar' },
  translate: { fr: 'Traduire', es: 'Traducir' },
  hideTranslation: { fr: 'Cacher', es: 'Ocultar' },
  translateAll: { fr: 'Tout traduire', es: 'Traducir todo' },
  hideAll: { fr: 'Tout cacher', es: 'Ocultar todo' },
  hearNext: { fr: 'Réplique suivante', es: 'Frase siguiente' },
  showMine: { fr: 'Montrer', es: 'Mostrar' },
  slower: { fr: 'Plus lentement', es: 'Más despacio' },
  tray: { fr: 'Répliques à placer', es: 'Frases por colocar' },
  heardCount: { fr: 'Répliques écoutées', es: 'Frases escuchadas' },
  readCount: { fr: 'Répliques lues', es: 'Frases leídas' },
  translated: { fr: 'Traductions vues', es: 'Traducciones vistas' },
  said: { fr: 'Phrases dites', es: 'Frases dichas' },
  placed: { fr: 'Répliques placées', es: 'Frases colocadas' },
  round: { fr: 'Série', es: 'Serie' },
  readReading: {
    fr: 'Chaque bulle est une réplique. Les traductions restent cachées : essaie de comprendre avant de les ouvrir.',
    es: 'Cada burbuja es una frase. Las traducciones están ocultas: intenta entender antes de abrirlas.',
  },
  roleReading: {
    fr: 'Dire une phrase avant de la lire, c’est la façon la plus sûre de la retenir.',
    es: 'Decir una frase antes de leerla es la manera más segura de recordarla.',
  },
  orderReading: {
    fr: 'Dans un dialogue, une réponse suit toujours la question ou la phrase qui l’appelle.',
    es: 'En un diálogo, una respuesta siempre sigue a la pregunta o a la frase que la provoca.',
  },
  silent: {
    fr: ' Cet appareil ne lit pas à voix haute : lis les répliques toi-même.',
    es: ' Este dispositivo no lee en voz alta: lee las frases tú mismo.',
  },
} satisfies Record<string, L10n>
