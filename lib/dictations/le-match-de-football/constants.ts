import type { Dictation } from '@/lib/dictations/schema'

export const LE_MATCH_DE_FOOTBALL: Dictation = {
  slug: 'le-match-de-football',
  title: 'Le match de football',
  level: 'cm2',
  points: ['accord-sujet-verbe', 'homophones-on-ont', 'present'],
  names: ['Malik', 'Diego', 'Sofia'],
  words: [
    {
      word: 'équipes',
      reason: {
        fr: 'Le son « k » s’écrit « qu ». Le nom est au pluriel après « deux ».',
        es: 'El sonido «k» se escribe «qu». El nombre va en plural después de «deux».',
      },
    },
    {
      word: 'terrain',
      reason: {
        fr: 'Deux « r », et la fin s’écrit « ain » comme dans « train ».',
        es: 'Dos «r», y el final se escribe «ain» como en «train».',
      },
    },
    {
      word: 'spectateurs',
      reason: {
        fr: 'Le nom finit par « eur », avec un « s » au pluriel.',
        es: 'El nombre termina en «eur», con una «s» en plural.',
      },
    },
    {
      word: 'sifflet',
      reason: {
        fr: 'Deux « f », et un « t » muet à la fin (on dit « siffloter »).',
        es: 'Dos «f» y una «t» muda al final (se dice «siffloter»).',
      },
    },
    {
      word: 'applaudit',
      reason: {
        fr: 'Deux « p ». Avec le sujet « on », le verbe finit par « t ».',
        es: 'Dos «p». Con el sujeto «on», el verbo termina en «t».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Le verbe s’accorde avec son sujet',
      es: 'El verbo concuerda con su sujeto',
    },
    text: {
      fr: 'Pour trouver le sujet, pose la question « qui est-ce qui ? » devant le verbe. Deux sujets au singulier donnent un verbe au pluriel : « Léa et Tom jouent ». Le pronom placé juste avant le verbe n’est pas toujours le sujet : « on les regarde ».\n\n« on » peut se remplacer par « il ». « ont » est le verbe avoir et peut se remplacer par « avaient ».',
      es: 'Para encontrar el sujeto, haz la pregunta «qui est-ce qui ?» delante del verbo. Dos sujetos en singular dan un verbo en plural: «Léa et Tom jouent». El pronombre que está justo antes del verbo no siempre es el sujeto: «on les regarde».\n\n«on» se puede reemplazar por «il». «ont» es el verbo *avoir* y se puede reemplazar por «avaient».',
    },
  },
  groups: [
    'Les deux équipes',
    'entrent sur le terrain.',
    'Les joueurs ont chaud',
    'et les spectateurs crient fort.',
    'On entend le sifflet',
    'de l’arbitre.',
    'Malik et Diego',
    'courent vers le but,',
    'puis ils passent le ballon',
    'à Sofia.',
    'Elle tire et marque.',
    'Tout le stade',
    'se lève d’un bond.',
    'Les enfants ont gagné',
    'et on les applaudit.',
  ],
}
