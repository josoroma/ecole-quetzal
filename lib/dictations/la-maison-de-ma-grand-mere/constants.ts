import type { Dictation } from '@/lib/dictations/schema'

export const LA_MAISON_DE_MA_GRAND_MERE: Dictation = {
  slug: 'la-maison-de-ma-grand-mere',
  title: 'La maison de ma grand-mère',
  level: 'cm2',
  points: ['imparfait', 'homophones-son-sont'],
  names: [],
  words: [
    {
      word: 'vacances',
      reason: {
        fr: 'Ce nom s’écrit toujours au pluriel, avec un « s ».',
        es: 'Este nombre se escribe siempre en plural, con una «s».',
      },
    },
    {
      word: 'grand-mère',
      reason: {
        fr: 'Un trait d’union entre les deux mots, un accent grave sur « mère ».',
        es: 'Un guion entre las dos palabras, un acento grave en «mère».',
      },
    },
    {
      word: 'rivière',
      reason: {
        fr: 'Un accent grave sur le « e » : « ière », comme dans « lumière ».',
        es: 'Un acento grave en la «e»: «ière», como en «lumière».',
      },
    },
    {
      word: 'mangions',
      reason: {
        fr: 'Imparfait avec « nous » : la terminaison est « ions ».',
        es: '*Imparfait* con «nous»: la terminación es «ions».',
      },
    },
    {
      word: 'ensemble',
      reason: {
        fr: 'Mot invariable : pas de « s », même après « tous ».',
        es: 'Palabra invariable: sin «s», incluso después de «tous».',
      },
    },
    {
      word: 'aujourd’hui',
      reason: {
        fr: 'Un seul mot avec une apostrophe : « aujourd », puis « hui ».',
        es: 'Una sola palabra con apóstrofo: «aujourd» y luego «hui».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'L’imparfait, et « son » ou « sont »',
      es: 'El imparfait, y «son» o «sont»',
    },
    text: {
      fr: 'À l’imparfait, les terminaisons sont les mêmes pour tous les verbes : « -ais », « -ais », « -ait », « -ions », « -iez », « -aient ».\n\n« son » est un déterminant : tu peux dire « mon » à la place (« son vélo », « mon vélo »). « sont » est le verbe être : tu peux dire « étaient ».',
      es: 'En *imparfait* (el pretérito imperfecto), las terminaciones son las mismas para todos los verbos: «-ais», «-ais», «-ait», «-ions», «-iez», «-aient».\n\n«son» es un determinante: puedes decir «mon» en su lugar («son vélo», «mon vélo»). «sont» es el verbo *être*: puedes decir «étaient».',
    },
  },
  groups: [
    'Quand j’étais petit,',
    'je passais mes vacances',
    'chez ma grand-mère.',
    'Sa maison se trouvait',
    'au bord d’une rivière.',
    'Chaque matin,',
    'elle ouvrait les volets',
    'et préparait son pain.',
    'Mes cousins arrivaient',
    'vers midi',
    'et nous mangions tous ensemble',
    'sous le vieux manguier.',
    'Aujourd’hui,',
    'ils sont grands',
    'et ils sont partis loin,',
    'mais son jardin',
    'n’a pas changé.',
  ],
}
