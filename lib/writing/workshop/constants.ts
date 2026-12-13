import type { L10n, Locale } from '@/lib/i18n/types'
import type { WritingGenre } from '@/lib/writing/schema'
import type { DraftStatus, WritingMoment } from '@/lib/writing/types'

/** How long the pupil must stop typing before the draft is written to storage. */
export const SAVE_DELAY_MS = 600

/** The stored draft accepts no more characters than this. */
export const MAX_TEXT_LENGTH = 20000

/** A sentence longer than this is shown to the pupil as very long. */
export const LONG_SENTENCE_WORDS = 30

/** A word is reported as repeated from this many uses. */
export const REPEAT_MIN = 3

export const REPEAT_TOP = 3

/** A line this short with no full stop is a title, a date or a signature. */
export const SHORT_LINE_WORDS = 4

/** How many sentences are quoted under one remark. */
export const EXCERPT_COUNT = 4

export const EXCERPT_WORDS = 8

export const WRITING_MOMENTS: WritingMoment[] = [
  'preparer',
  'ecrire',
  'relire',
  'adulte',
]

export const MOMENT_TEXT: Record<
  WritingMoment,
  { label: L10n; hint: L10n; next: L10n | null }
> = {
  preparer: {
    label: { fr: 'Je prépare', es: 'Preparo' },
    hint: { fr: 'Idées, mots, plan', es: 'Ideas, palabras, plan' },
    next: { fr: 'Je passe à l’écriture', es: 'Paso a escribir' },
  },
  ecrire: {
    label: { fr: 'J’écris', es: 'Escribo' },
    hint: { fr: 'Mon texte', es: 'Mi texto' },
    next: {
      fr: 'J’ai fini d’écrire, je relis',
      es: 'Terminé de escribir, reviso',
    },
  },
  relire: {
    label: { fr: 'Je relis', es: 'Reviso' },
    hint: { fr: 'Liste et remarques', es: 'Lista y observaciones' },
    next: {
      fr: 'Je montre mon texte à un adulte',
      es: 'Le muestro mi texto a un adulto',
    },
  },
  adulte: {
    label: { fr: 'Un adulte lit', es: 'Un adulto lee' },
    hint: { fr: 'Grille et impression', es: 'Tabla e impresión' },
    next: null,
  },
}

export const WRITING_GENRES: Record<WritingGenre, L10n> = {
  recit: { fr: 'Récit', es: 'Relato' },
  suite: { fr: 'Suite de récit', es: 'Continuación de un relato' },
  portrait: { fr: 'Portrait', es: 'Retrato' },
  description: { fr: 'Description', es: 'Descripción' },
  lettre: { fr: 'Lettre', es: 'Carta' },
  dialogue: { fr: 'Dialogue', es: 'Diálogo' },
  'compte-rendu': {
    fr: 'Compte rendu d’expérience',
    es: 'Informe de experimento',
  },
  avis: { fr: 'Avis argumenté', es: 'Opinión con razones' },
  poeme: { fr: 'Poème', es: 'Poema' },
  resume: { fr: 'Résumé', es: 'Resumen' },
  journal: { fr: 'Journal', es: 'Diario' },
  consignes: { fr: 'Texte de consignes', es: 'Texto de instrucciones' },
}

/**
 * Genres whose lines are not sentences: the capital, full stop, long sentence
 * and repetition remarks are skipped, and the lines are counted instead.
 */
export const VERSE_GENRES: WritingGenre[] = ['poeme']

/** The adult's four levels. They place a criterion; they do not add up to a mark. */
export const REVIEW_LEVELS: { level: number; label: L10n }[] = [
  { level: 1, label: { fr: 'Pas encore', es: 'Todavía no' } },
  { level: 2, label: { fr: 'En partie', es: 'En parte' } },
  { level: 3, label: { fr: 'Réussi', es: 'Logrado' } },
  { level: 4, label: { fr: 'Très réussi', es: 'Muy logrado' } },
]

/** The lowest level that can be named as "one thing that works". */
export const STRENGTH_LEVEL = 2

/** A criterion at this level leaves nothing to improve. */
export const TOP_LEVEL = 4

export const STATUS_TEXT: Record<DraftStatus, L10n> = {
  vide: { fr: 'Pas commencé', es: 'Sin empezar' },
  'en-cours': { fr: 'En cours', es: 'En curso' },
  lu: { fr: 'Lu par un adulte', es: 'Leído por un adulto' },
}

/** Badge of each draft state. Literal so Tailwind finds the classes. */
export const STATUS_STYLES: Record<DraftStatus, string> = {
  vide: 'bg-muted text-muted-foreground',
  'en-cours': 'bg-warn/12 text-warn',
  lu: 'bg-good/12 text-good',
}

export const MOMENT_STYLES: Record<'current' | 'other', string> = {
  current: 'bg-francais/10 ring-2 ring-francais text-foreground',
  other:
    'bg-card ring-1 ring-foreground/10 text-muted-foreground hover:ring-foreground/30',
}

export const LEVEL_STYLES: Record<'picked' | 'idle', string> = {
  picked: 'bg-signal/12 ring-2 ring-signal text-foreground',
  idle: 'bg-background ring-1 ring-foreground/12 text-muted-foreground hover:ring-foreground/30',
}

export const REMARK_STYLES: Record<'fine' | 'look', string> = {
  fine: 'border-good/30 bg-good/5',
  look: 'border-warn/35 bg-warn/8',
}

export const WRITING_TEXT = {
  eyebrow: { fr: 'Atelier d’écriture', es: 'Taller de escritura' },
  title: {
    fr: 'Écrire un texte, du brouillon à la relecture',
    es: 'Escribir un texto, del borrador a la revisión',
  },
  summary: {
    fr: 'Douze sujets pour le CM2 et la sixième. Pour chacun, tu prépares tes idées, tu écris, tu relis avec une liste, puis un adulte lit ton texte.',
    es: 'Doce temas para CM2 y 6e. En cada uno preparas tus ideas, escribes en francés, revisas con una lista y después un adulto lee tu texto.',
  },
  momentsTitle: {
    fr: 'Les quatre moments d’un texte',
    es: 'Los cuatro momentos de un texto',
  },
  momentsNav: {
    fr: 'Les quatre moments de l’écriture',
    es: 'Los cuatro momentos de la escritura',
  },
  subjectsOf: { fr: 'Sujets de', es: 'Temas de' },
  back: { fr: 'Tous les sujets', es: 'Todos los temas' },
  words: { fr: 'mots', es: 'palabras' },
  wordOne: { fr: 'mot', es: 'palabra' },
  lengthRange: { fr: '{min} à {max} mots', es: '{min} a {max} palabras' },
  lengthLabel: { fr: 'Longueur demandée', es: 'Extensión pedida' },
  inFrench: {
    fr: 'Le texte s’écrit en français.',
    es: 'El texto se escribe en francés. Las explicaciones están en español.',
  },

  limitsTitle: {
    fr: 'Ce que fait l’atelier, et ce qu’il ne fait pas',
    es: 'Lo que hace el taller y lo que no hace',
  },
  doesTitle: { fr: 'Il fait ceci', es: 'Hace esto' },
  doesNotTitle: { fr: 'Il ne fait pas cela', es: 'No hace esto' },

  instruction: { fr: 'La consigne', es: 'La consigna' },
  sourceKind: { fr: 'Texte de départ', es: 'Texto de partida' },
  sourceGloss: {
    fr: 'Ce que dit le texte',
    es: 'De qué trata el texto (para el adulto)',
  },
  prepareKind: { fr: 'Je prépare', es: 'Preparo' },
  ideasTitle: { fr: 'Boîte à idées', es: 'Caja de ideas' },
  ideasHint: {
    fr: 'Réponds dans ta tête ou sur un brouillon. Tu n’as pas besoin de tout utiliser.',
    es: 'Responde mentalmente o en un borrador. No necesitas usarlo todo.',
  },
  wordsTitle: { fr: 'Boîte à mots', es: 'Caja de palabras' },
  wordsHint: {
    fr: 'Des mots précis à reprendre dans ton texte.',
    es: 'Palabras precisas en francés para usar en tu texto, con su sentido en español.',
  },
  planTitle: { fr: 'Mon plan', es: 'Mi plan' },
  planHint: {
    fr: 'Une étape après l’autre. Chaque étape peut devenir un paragraphe.',
    es: 'Un paso después del otro. Cada paso puede convertirse en un párrafo.',
  },
  examplesTitle: { fr: 'Pour donner le ton', es: 'Para dar el tono' },
  examplesHint: {
    fr: 'Deux phrases d’exemple. Ne les recopie pas : écris les tiennes.',
    es: 'Dos oraciones de ejemplo. No las copies: escribe las tuyas.',
  },

  writeKind: { fr: 'J’écris', es: 'Escribo' },
  editorTitle: { fr: 'Mon texte', es: 'Mi texto' },
  editorHint: {
    fr: 'Écris jusqu’au bout sans t’arrêter sur les fautes. Tu reliras ensuite.',
    es: 'Escribe hasta el final sin detenerte en las faltas. Revisarás después.',
  },
  placeholder: {
    fr: 'Écris ton texte ici.',
    es: 'Escribe aquí tu texto, en francés.',
  },
  saved: {
    fr: 'Enregistré sur cet appareil',
    es: 'Guardado en este dispositivo',
  },
  saving: { fr: 'Enregistrement…', es: 'Guardando…' },
  seePlan: { fr: 'Revoir mon plan', es: 'Ver mi plan' },
  seeWords: { fr: 'Revoir la boîte à mots', es: 'Ver la caja de palabras' },

  rereadKind: { fr: 'Je relis', es: 'Reviso' },
  checklistTitle: { fr: 'Ma liste de relecture', es: 'Mi lista de revisión' },
  checklistHint: {
    fr: 'Relis ton texte une fois pour chaque ligne de la liste. Coche la ligne quand tu as vérifié.',
    es: 'Lee tu texto una vez por cada línea de la lista. Marca la línea cuando la hayas verificado.',
  },
  checkCount: {
    fr: '{done} sur {total} vérifiés',
    es: '{done} de {total} verificados',
  },
  remarksTitle: {
    fr: 'Ce que l’atelier a remarqué',
    es: 'Lo que el taller observó',
  },
  remarksHint: {
    fr: 'Un programme simple compte et repère. Il ne comprend pas ton texte et il ne vérifie pas l’orthographe.',
    es: 'Un programa sencillo cuenta y señala. No entiende tu texto y no revisa la ortografía.',
  },
  remarksEmpty: {
    fr: 'Écris d’abord ton texte : les remarques apparaîtront ici.',
    es: 'Escribe primero tu texto: las observaciones aparecerán aquí.',
  },
  yourText: { fr: 'Ton texte', es: 'Tu texto' },

  lengthTitle: { fr: 'Longueur', es: 'Extensión' },
  lengthShort: {
    fr: 'Ton texte compte {words}. La consigne en demande entre {min} et {max}. Regarde ton plan : une étape peut être développée.',
    es: 'Tu texto tiene {words}. La consigna pide entre {min} y {max}. Mira tu plan: puedes desarrollar un paso.',
  },
  lengthRight: {
    fr: 'Ton texte compte {words}. C’est la longueur demandée ({min} à {max}).',
    es: 'Tu texto tiene {words}. Es la extensión pedida ({min} a {max}).',
  },
  lengthLong: {
    fr: 'Ton texte compte {words}. La consigne en demande entre {min} et {max}. Cherche ce que tu peux dire en moins de mots.',
    es: 'Tu texto tiene {words}. La consigna pide entre {min} y {max}. Busca lo que puedes decir con menos palabras.',
  },
  linesTitle: { fr: 'Nombre de vers', es: 'Número de versos' },
  linesText: {
    fr: 'Ton poème compte {lines}. Chaque ligne écrite compte pour un vers.',
    es: 'Tu poema tiene {lines}. Cada línea escrita cuenta como un verso.',
  },
  verse: { fr: 'vers', es: 'versos' },
  verseOne: { fr: 'vers', es: 'verso' },
  verseNote: {
    fr: 'Dans un poème, la ponctuation et les répétitions sont des choix. L’atelier ne les regarde pas.',
    es: 'En un poema, la puntuación y las repeticiones son decisiones tuyas. El taller no las mira.',
  },
  capitalTitle: {
    fr: 'Majuscule au début des phrases',
    es: 'Mayúscula al comienzo de las oraciones',
  },
  capitalFine: {
    fr: 'Toutes tes phrases commencent par une majuscule.',
    es: 'Todas tus oraciones empiezan con mayúscula.',
  },
  capitalOne: {
    fr: 'Une phrase ne commence pas par une majuscule.',
    es: 'Una oración no empieza con mayúscula.',
  },
  capitalMany: {
    fr: '{count} phrases ne commencent pas par une majuscule.',
    es: '{count} oraciones no empiezan con mayúscula.',
  },
  endTitle: {
    fr: 'Ponctuation à la fin des phrases',
    es: 'Puntuación al final de las oraciones',
  },
  endFine: {
    fr: 'Toutes tes phrases se terminent par un signe de ponctuation.',
    es: 'Todas tus oraciones terminan con un signo de puntuación.',
  },
  endOne: {
    fr: 'Une phrase n’a pas de point à la fin.',
    es: 'Una oración no tiene punto al final.',
  },
  endMany: {
    fr: '{count} phrases n’ont pas de point à la fin.',
    es: '{count} oraciones no tienen punto al final.',
  },
  longTitle: { fr: 'Phrases très longues', es: 'Oraciones muy largas' },
  longFine: {
    fr: 'Aucune phrase ne dépasse {limit} mots.',
    es: 'Ninguna oración pasa de {limit} palabras.',
  },
  longOne: {
    fr: 'Une phrase dépasse {limit} mots. Lis-la à voix haute : peux-tu la couper en deux ?',
    es: 'Una oración pasa de {limit} palabras. Léela en voz alta: ¿puedes cortarla en dos?',
  },
  longMany: {
    fr: '{count} phrases dépassent {limit} mots. Lis-les à voix haute : peux-tu les couper ?',
    es: '{count} oraciones pasan de {limit} palabras. Léelas en voz alta: ¿puedes cortarlas?',
  },
  repeatTitle: { fr: 'Mots les plus répétés', es: 'Palabras más repetidas' },
  repeatFine: {
    fr: 'Aucun mot ne revient trois fois ou plus, en dehors des petits mots comme « le » ou « et ».',
    es: 'Ninguna palabra aparece tres veces o más, aparte de las palabras pequeñas como « le » o « et ».',
  },
  repeatLook: {
    fr: 'Ces mots reviennent souvent. Un synonyme, un pronom ou un mot de la boîte peut en remplacer quelques-uns.',
    es: 'Estas palabras aparecen muchas veces. Un sinónimo, un pronombre o una palabra de la caja puede reemplazar algunas.',
  },

  adultKind: { fr: 'Un adulte lit', es: 'Un adulto lee' },
  adultTitle: { fr: 'Pour l’adulte qui lit', es: 'Para el adulto que lee' },
  adultIntro: {
    fr: 'Cette partie s’adresse à vous. L’atelier ne corrige pas le texte et ne lui donne pas de note : il vous propose une façon de le lire avec l’enfant.',
    es: 'Esta parte es para usted. El taller no corrige el texto ni le pone nota: le propone una manera de leerlo con el niño.',
  },
  gridTitle: { fr: 'La grille de lecture', es: 'La tabla de lectura' },
  gridHint: {
    fr: 'Choisissez un niveau pour chaque critère. Touchez le même niveau une seconde fois pour l’effacer.',
    es: 'Elija un nivel para cada criterio. Toque el mismo nivel por segunda vez para borrarlo.',
  },
  gridCount: {
    fr: '{done} sur {total} critères lus',
    es: '{done} de {total} criterios leídos',
  },
  pupilTicked: { fr: 'Coché par l’élève', es: 'Marcado por el alumno' },
  pupilNotTicked: {
    fr: 'Pas encore coché par l’élève',
    es: 'Aún sin marcar por el alumno',
  },
  strengthTitle: { fr: 'Une chose qui marche', es: 'Una cosa que funciona' },
  priorityTitle: { fr: 'Une chose à améliorer', es: 'Una cosa para mejorar' },
  strengthWaiting: {
    fr: 'Le critère le mieux réussi de votre grille s’affichera ici.',
    es: 'Aquí aparecerá el criterio mejor logrado de su tabla.',
  },
  strengthNone: {
    fr: 'Aucun critère lu n’est encore réussi. Cherchez dans le texte une phrase ou un mot bien choisi, et commencez par là.',
    es: 'Ningún criterio leído está logrado todavía. Busque en el texto una oración o una palabra bien elegida y empiece por ahí.',
  },
  priorityWaiting: {
    fr: 'Le critère au niveau le plus bas s’affichera ici.',
    es: 'Aquí aparecerá el criterio con el nivel más bajo.',
  },
  priorityNone: {
    fr: 'La grille ne montre rien à reprendre pour l’instant. Lisez les critères qui restent, ou choisissez ensemble le prochain sujet.',
    es: 'La tabla no muestra nada para retomar por ahora. Lea los criterios que faltan o elijan juntos el próximo tema.',
  },
  highlightsNote: {
    fr: 'Ces deux lignes viennent de votre grille : le niveau le plus haut et le niveau le plus bas. Vos propres mots ne sont pas enregistrés. Dites-les à l’enfant, ou écrivez-les sur la feuille imprimée.',
    es: 'Estas dos líneas salen de su tabla: el nivel más alto y el nivel más bajo. Sus propias palabras no se guardan. Dígaselas al niño o escríbalas en la hoja impresa.',
  },
  notAMark: {
    fr: 'Les niveaux ne s’additionnent pas et ne font pas une note.',
    es: 'Los niveles no se suman y no forman una nota.',
  },
  print: {
    fr: 'Imprimer la consigne, le texte et la grille',
    es: 'Imprimir la consigna, el texto y la tabla',
  },
  backToText: { fr: 'Revenir au texte', es: 'Volver al texto' },

  sheetPupil: { fr: 'Élève', es: 'Alumno' },
  sheetDate: { fr: 'Date', es: 'Fecha' },
  sheetText: { fr: 'Le texte', es: 'El texto' },
  sheetEmpty: {
    fr: 'Le texte n’est pas encore écrit.',
    es: 'El texto todavía no está escrito.',
  },
  sheetCriterion: { fr: 'Critère', es: 'Criterio' },
  sheetPupilColumn: { fr: 'Élève', es: 'Alumno' },
  sheetFooter: {
    fr: 'Quetzal, atelier d’écriture. Cette grille ne donne pas de note.',
    es: 'Quetzal, taller de escritura. Esta tabla no da una nota.',
  },
} satisfies Record<string, L10n>

/** What the tool does, said plainly on the page. */
export const WRITING_DOES: L10n[] = [
  {
    fr: 'Il garde ton texte sur cet appareil pendant que tu écris.',
    es: 'Guarda tu texto en este dispositivo mientras escribes.',
  },
  {
    fr: 'Il compte tes mots et les compare à la longueur demandée.',
    es: 'Cuenta tus palabras y las compara con la extensión pedida.',
  },
  {
    fr: 'Il signale les phrases sans majuscule au début ou sans point à la fin.',
    es: 'Señala las oraciones sin mayúscula al comienzo o sin punto al final.',
  },
  {
    fr: 'Il signale les phrases très longues et les trois mots que tu répètes le plus.',
    es: 'Señala las oraciones muy largas y las tres palabras que más repites.',
  },
]

/** What the tool does not do. */
export const WRITING_DOES_NOT: L10n[] = [
  {
    fr: 'Il ne corrige ni l’orthographe ni la grammaire.',
    es: 'No corrige la ortografía ni la gramática.',
  },
  {
    fr: 'Il ne donne pas de note.',
    es: 'No pone nota.',
  },
  {
    fr: 'Il n’envoie ton texte nulle part. Aucune intelligence artificielle ne le lit.',
    es: 'No envía tu texto a ninguna parte. Ninguna inteligencia artificial lo lee.',
  },
  {
    fr: 'Il ne remplace pas la lecture d’un adulte.',
    es: 'No reemplaza la lectura de un adulto.',
  },
]

/**
 * How the adult reads the text with the child. The Spanish list is longer on
 * purpose: it tells an adult who does not read French how to help anyway.
 */
export const ADULT_STEPS: Record<Locale, string[]> = {
  fr: [
    'Demandez à l’enfant de lire son texte à voix haute. Écoutez jusqu’au bout sans corriger. Là où sa voix bute ou manque de souffle, une phrase est trop longue ou il lui manque un point.',
    'Dites d’abord une chose réussie, en la montrant dans le texte.',
    'Reprenez les critères un par un. L’enfant vous montre où il a fait ce que dit le critère, puis vous choisissez un niveau.',
    'Choisissez ensemble une seule chose à améliorer. L’enfant la corrige lui-même dans son texte.',
  ],
  es: [
    'Pida al niño que lea su texto en voz alta. Escuche hasta el final sin corregir. Donde su voz tropieza o se queda sin aire, una oración es demasiado larga o le falta un punto.',
    'Si usted no lee francés, pídale después que le cuente en español lo que escribió. Así sabrá si el texto responde a la consigna.',
    'Diga primero una cosa lograda y muéstrela en el texto.',
    'Revise los criterios uno por uno: están escritos en español. El niño le muestra con el dedo dónde hizo lo que dice el criterio, y después usted elige un nivel.',
    'Elijan juntos una sola cosa para mejorar. El niño la corrige él mismo en su texto.',
    'Para una palabra dudosa, busquen juntos en un diccionario de francés. No hace falta encontrar todas las faltas.',
  ],
}

/**
 * French grammatical words left out of the count of repeated words:
 * determiners, pronouns, prepositions, conjunctions, the forms of « être »
 * and « avoir », and the commonest adverbs. Connectors such as « puis » and
 * « alors » stay in: a child who repeats them should see it.
 */
export const STOP_WORDS = new Set([
  'les',
  'des',
  'une',
  'aux',
  'ces',
  'cet',
  'cette',
  'mon',
  'mes',
  'ton',
  'tes',
  'son',
  'ses',
  'notre',
  'nos',
  'votre',
  'vos',
  'leur',
  'leurs',
  'elle',
  'elles',
  'ils',
  'nous',
  'vous',
  'lui',
  'eux',
  'moi',
  'toi',
  'soi',
  'cela',
  'ceci',
  'celui',
  'celle',
  'ceux',
  'celles',
  'qui',
  'que',
  'quoi',
  'dont',
  'quel',
  'quelle',
  'quels',
  'quelles',
  'mais',
  'donc',
  'car',
  'comme',
  'quand',
  'lorsque',
  'lorsqu',
  'puisque',
  'puisqu',
  'parce',
  'jusqu',
  'quelqu',
  'dans',
  'par',
  'pour',
  'vers',
  'avec',
  'sans',
  'sous',
  'sur',
  'chez',
  'entre',
  'depuis',
  'pendant',
  'pas',
  'plus',
  'moins',
  'très',
  'bien',
  'aussi',
  'tout',
  'tous',
  'toute',
  'toutes',
  'peu',
  'trop',
  'est',
  'suis',
  'sommes',
  'êtes',
  'sont',
  'étais',
  'était',
  'étions',
  'étiez',
  'étaient',
  'sera',
  'seront',
  'serait',
  'fut',
  'furent',
  'été',
  'être',
  'ont',
  'avons',
  'avez',
  'avais',
  'avait',
  'avions',
  'aviez',
  'avaient',
  'aura',
  'auront',
  'aurait',
  'eut',
  'avoir',
])
