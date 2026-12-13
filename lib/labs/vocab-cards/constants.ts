import type { L10n } from '@/lib/i18n/types'
import type {
  LookCardState,
  VocabActivity,
  VocabLanguage,
} from '@/lib/labs/vocab-cards/types'

export const VOCAB_ACTIVITIES: readonly VocabActivity[] = [
  'look',
  'match',
  'listen',
]

/** Pairs to join in each matching round, from the first one on. */
export const MATCH_ROUNDS: readonly number[] = [3, 4, 5, 6]

/** Words to recognise and pictures offered in each listening series. */
export const LISTEN_ROUNDS: readonly { words: number; choices: number }[] = [
  { words: 4, choices: 3 },
  { words: 5, choices: 4 },
  { words: 6, choices: 6 },
]

export const VOCAB_LANGUAGES: Record<VocabLanguage, L10n> = {
  en: { fr: 'anglais', es: 'inglés' },
  fr: { fr: 'français', es: 'francés' },
}

export const LOOK_CARD_STYLES: Record<LookCardState, string> = {
  idle: 'ring-1 ring-foreground/12 hover:ring-foreground/30',
  seen: 'ring-1 ring-good/50',
  speaking: 'ring-2 ring-signal',
}

export const CHOICE_GRID: Record<2 | 3, string> = {
  2: 'max-w-64 grid-cols-2',
  3: 'grid-cols-3',
}

export const VOCAB_CARDS_TEXT = {
  activity: { fr: 'Activité', es: 'Actividad' },
  look: { fr: 'Regarder', es: 'Mirar' },
  match: { fr: 'Associer', es: 'Asociar' },
  listen: { fr: 'Écouter', es: 'Escuchar' },
  lookMission: {
    fr: 'Touche chaque carte pour écouter le mot et voir ce qu’il veut dire. Cartes ouvertes : {seen} sur {total}.',
    es: 'Toca cada tarjeta para escuchar la palabra y ver qué quiere decir. Tarjetas abiertas: {seen} de {total}.',
  },
  lookMissionSilent: {
    fr: 'Touche chaque carte pour voir ce que le mot veut dire, et lis-le à voix haute. Cartes ouvertes : {seen} sur {total}.',
    es: 'Toca cada tarjeta para ver qué quiere decir la palabra y léela en voz alta. Tarjetas abiertas: {seen} de {total}.',
  },
  lookDone: {
    fr: 'Tu as ouvert les {total} cartes. Passe à « Associer » pour voir ce que tu retiens.',
    es: 'Abriste las {total} tarjetas. Pasa a «Asociar» para ver lo que recuerdas.',
  },
  matchMission: {
    fr: 'Touche un mot, puis l’image qui va avec.',
    es: 'Toca una palabra y luego la imagen que le corresponde.',
  },
  matchWrong: {
    fr: '« {word} » veut dire « {translation} ». Cherche cette image.',
    es: '«{word}» quiere decir «{translation}». Busca esa imagen.',
  },
  matchDone: {
    fr: 'Tu as retrouvé l’image de chaque mot : {total} paires.',
    es: 'Encontraste la imagen de cada palabra: {total} parejas.',
  },
  listenMission: {
    fr: 'Écoute le mot, puis touche son image. Mot {step} sur {total}.',
    es: 'Escucha la palabra y toca su imagen. Palabra {step} de {total}.',
  },
  listenMissionSilent: {
    fr: 'Lis le mot, puis touche son image. Mot {step} sur {total}.',
    es: 'Lee la palabra y toca su imagen. Palabra {step} de {total}.',
  },
  listenWrong: {
    fr: 'Cette image, c’est « {word} ». Réécoute le mot et choisis une autre image.',
    es: 'Esa imagen es «{word}». Vuelve a escuchar la palabra y elige otra imagen.',
  },
  listenWrongSilent: {
    fr: 'Cette image, c’est « {word} ». Relis le mot et choisis une autre image.',
    es: 'Esa imagen es «{word}». Vuelve a leer la palabra y elige otra imagen.',
  },
  listenFound: {
    fr: 'Oui : « {word} » veut dire « {translation} ».',
    es: 'Sí: «{word}» quiere decir «{translation}».',
  },
  listenDone: {
    fr: 'Tu as reconnu les {total} mots de la série.',
    es: 'Reconociste las {total} palabras de la serie.',
  },
  toMatch: { fr: 'Associer', es: 'Asociar' },
  nextRound: { fr: 'Une autre manche', es: 'Otra ronda' },
  nextSeries: { fr: 'Une autre série', es: 'Otra serie' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  nextWord: { fr: 'Mot suivant', es: 'Palabra siguiente' },
  hear: { fr: 'Écouter le mot', es: 'Escuchar la palabra' },
  showWord: { fr: 'Voir le mot', es: 'Ver la palabra' },
  slower: { fr: 'Plus lentement', es: 'Más despacio' },
  words: { fr: 'Mots', es: 'Palabras' },
  pictures: { fr: 'Images', es: 'Imágenes' },
  opened: { fr: 'Cartes ouvertes', es: 'Tarjetas abiertas' },
  language: { fr: 'Langue', es: 'Idioma' },
  pairs: { fr: 'Paires trouvées', es: 'Parejas encontradas' },
  round: { fr: 'Manche', es: 'Ronda' },
  recognised: { fr: 'Mots reconnus', es: 'Palabras reconocidas' },
  series: { fr: 'Série', es: 'Serie' },
  readLook: {
    fr: 'Chaque carte montre une image et son mot en {language}. Écoute le mot, puis répète-le à voix haute.',
    es: 'Cada tarjeta muestra una imagen y su palabra en {language}. Escucha la palabra y repítela en voz alta.',
  },
  readMatch: {
    fr: 'Quand tu touches un mot, tu l’entends. Répète-le avant de chercher son image.',
    es: 'Cuando tocas una palabra, la oyes. Repítela antes de buscar su imagen.',
  },
  readListen: {
    fr: 'Ici, le mot n’est pas écrit : tu le reconnais à l’oreille. Si tu n’entends rien, touche « Voir le mot ».',
    es: 'Aquí la palabra no está escrita: la reconoces de oído. Si no oyes nada, toca «Ver la palabra».',
  },
  readSilent: {
    fr: 'Cet appareil ne lit pas les mots à voix haute. Lis-les toi-même, ou demande à quelqu’un de te les dire.',
    es: 'Este dispositivo no lee las palabras en voz alta. Léelas tú mismo o pide a alguien que te las diga.',
  },
} satisfies Record<string, L10n>
