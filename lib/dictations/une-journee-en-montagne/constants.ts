import type { Dictation } from '@/lib/dictations/schema'

export const UNE_JOURNEE_EN_MONTAGNE: Dictation = {
  slug: 'une-journee-en-montagne',
  title: 'Une journée en montagne',
  level: '6e',
  points: ['homophones-cest-sest', 'participes-passes'],
  names: [],
  words: [
    {
      word: 'sentier',
      reason: {
        fr: 'Il se termine par « ier », comme « escalier ». Le « r » final ne s’entend pas.',
        es: 'Termina en «ier», como «escalier». La «r» final no se oye.',
      },
    },
    {
      word: 'étroit',
      reason: {
        fr: 'Un accent aigu au début, et « oit » à la fin : au féminin, on entend le « t » (« étroite »).',
        es: 'Un acento agudo al principio y «oit» al final: en femenino se oye la «t» («étroite»).',
      },
    },
    {
      word: 'chaussures',
      reason: {
        fr: '« ch » au début, puis deux « s » entre deux voyelles pour le son « s ».',
        es: '«ch» al principio y luego dos «s» entre vocales para el sonido «s».',
      },
    },
    {
      word: 'enfuies',
      reason: {
        fr: 'Le participe de « s’enfuir » s’accorde avec « les chèvres » : féminin pluriel, « -ies ».',
        es: 'El participio de «s’enfuir» concuerda con «les chèvres»: femenino plural, «-ies».',
      },
    },
    {
      word: 'épuisés',
      reason: {
        fr: 'Un accent aigu au début. Il s’accorde avec « nous » (masculin pluriel) : « -és ».',
        es: 'Un acento agudo al principio. Concuerda con «nous» (masculino plural): «-és».',
      },
    },
    {
      word: 'sommet',
      reason: {
        fr: 'Deux « m », comme dans « somme ».',
        es: 'Dos «m», como en «somme».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'c’est ou s’est',
      es: 'c’est o s’est',
    },
    text: {
      fr: '« c’est » veut dire « cela est » : on peut le remplacer par « c’était » (« c’est loin »).\n\n« s’est » vient d’un verbe pronominal au passé composé : on peut le remplacer par « s’était » (« il s’est levé »).\n\nAvec un verbe pronominal, le participe passé s’accorde le plus souvent avec le sujet : « elles se sont lavées ».',
      es: '«c’est» significa «eso es»: se puede cambiar por «c’était» («c’est loin»).\n\n«s’est» viene de un verbo pronominal en pretérito compuesto: se puede cambiar por «s’était» («il s’est levé»).\n\nCon un verbo pronominal, el participio casi siempre concuerda con el sujeto: «elles se sont lavées».',
    },
  },
  groups: [
    'Ce matin,',
    'nous sommes partis tôt.',
    'C’est un sentier étroit',
    'qui monte vers le refuge.',
    'Mon frère s’est arrêté',
    'pour attacher ses chaussures.',
    'Les chèvres,',
    'surprises par notre arrivée,',
    'se sont enfuies',
    'dans les rochers.',
    'C’est fatigant,',
    'mais la vue est magnifique.',
    'Ma sœur s’est assise',
    'sur une grosse pierre',
    'et a sorti les sandwichs.',
    'Épuisés mais heureux,',
    'nous avons atteint le sommet',
    'avant midi.',
  ],
  variants: { sandwichs: ['sandwiches'] },
}
