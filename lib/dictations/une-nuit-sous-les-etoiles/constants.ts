import type { Dictation } from '@/lib/dictations/schema'

export const UNE_NUIT_SOUS_LES_ETOILES: Dictation = {
  slug: 'une-nuit-sous-les-etoiles',
  title: 'Une nuit sous les étoiles',
  level: '6e',
  points: ['infinitif-participe', 'imparfait'],
  names: [],
  words: [
    {
      word: 'été-là',
      reason: {
        fr: 'Deux accents aigus dans « été », un trait d’union, puis « là » avec un accent grave.',
        es: 'Dos acentos agudos en «été», un guion y luego «là» con acento grave.',
      },
    },
    {
      word: 'grillons',
      reason: {
        fr: 'Deux « l », comme dans « grille ». Pluriel : un « s » à la fin.',
        es: 'Dos «l», como en «grille». Plural: una «s» al final.',
      },
    },
    {
      word: 'chouette',
      reason: {
        fr: '« ou » puis « ette » avec deux « t », comme « mouette ».',
        es: '«ou» y luego «ette» con dos «t», como «mouette».',
      },
    },
    {
      word: 'hululait',
      reason: {
        fr: 'Verbe « hululer » : un seul « l » chaque fois. Imparfait, elle : « -ait ».',
        es: 'Verbo «hululer»: una sola «l» cada vez. Imperfecto, elle: «-ait».',
      },
    },
    {
      word: 'observer',
      reason: {
        fr: 'Après « d’ », le verbe reste à l’infinitif : on peut dire « prendre », donc « -er ».',
        es: 'Después de «d’», el verbo queda en infinitivo: se puede decir «prendre», por tanto «-er».',
      },
    },
    {
      word: 'vœu',
      reason: {
        fr: 'Un « œ » (o et e liés), et pas de « x » au singulier.',
        es: 'Una «œ» (o y e unidas) y ninguna «x» en singular.',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Infinitif en « -er » ou participe en « -é »',
      es: 'Infinitivo en «-er» o participio en «-é»',
    },
    text: {
      fr: 'Quand tu entends le son « é » à la fin d’un verbe, remplace-le par un verbe du 3e groupe, comme « vendre » ou « prendre ».\n\nSi « vendre » ou « prendre » va bien, écris l’infinitif en « -er » : « il faut chanter » (« il faut vendre »).\n\nSi « vendu » ou « pris » va bien, écris le participe en « -é » : « elle a chanté » (« elle a vendu »).',
      es: 'Cuando oigas el sonido «é» al final de un verbo, cámbialo por un verbo del 3.er grupo, como «vendre» o «prendre».\n\nSi «vendre» o «prendre» encaja, escribe el infinitivo en «-er»: «il faut chanter» («il faut vendre»).\n\nSi «vendu» o «pris» encaja, escribe el participio en «-é»: «elle a chanté» («elle a vendu»).',
    },
  },
  groups: [
    'Cet été-là,',
    'mon cousin et moi',
    'avons décidé de dormir',
    'dans le jardin.',
    'Papa nous a aidés',
    'à monter la tente.',
    'Dès que la nuit est tombée,',
    'nous avons allumé une lampe',
    'pour lire.',
    'Autour de nous,',
    'les grillons chantaient',
    'et une chouette hululait',
    'dans le grand chêne.',
    'Je n’arrivais pas',
    'à fermer l’œil :',
    'j’avais envie d’observer',
    'le ciel.',
    'Soudain,',
    'une étoile filante',
    'a traversé la nuit.',
    'Nous avons crié ensemble',
    'pour faire un vœu.',
  ],
  variants: { hululait: ['ululait'] },
}
