import type { Dictation } from '@/lib/dictations/schema'

export const LE_REVEIL_DU_VOLCAN: Dictation = {
  slug: 'le-reveil-du-volcan',
  title: 'Le réveil du volcan',
  level: 'cm2',
  points: ['passe-simple', 'imparfait'],
  names: [],
  words: [
    {
      word: 'vallée',
      reason: {
        fr: 'Deux « l », et la fin en « ée » d’un nom féminin.',
        es: 'Dos «l», y el final en «ée» de un nombre femenino.',
      },
    },
    {
      word: 'champs',
      reason: {
        fr: 'Un « p » muet (on dit « champêtre ») et un « s » au pluriel.',
        es: 'Una «p» muda (se dice «champêtre») y una «s» en plural.',
      },
    },
    {
      word: 'grondement',
      reason: {
        fr: 'Nom formé de « gronder » et de « ment ».',
        es: 'Nombre formado con «gronder» y «ment».',
      },
    },
    {
      word: 'retombèrent',
      reason: {
        fr: 'Passé simple avec un sujet au pluriel : « èrent », avec un accent grave.',
        es: '*Passé simple* con un sujeto en plural: «èrent», con acento grave.',
      },
    },
    {
      word: 'cratère',
      reason: {
        fr: 'Un accent grave sur le « e » : « ère ».',
        es: 'Un acento grave en la «e»: «ère».',
      },
    },
    {
      word: 'heureusement',
      reason: {
        fr: 'Adverbe formé de « heureuse » et de « ment ». Il commence par un « h ».',
        es: 'Adverbio formado con «heureuse» y «ment». Empieza con «h».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Le passé simple à la troisième personne',
      es: 'El passé simple en tercera persona',
    },
    text: {
      fr: 'Dans un récit au passé, le passé simple raconte les actions qui se suivent. Pour les verbes en « -er » : « il arriva », « ils arrivèrent ». Pour beaucoup d’autres verbes : « il partit », « ils partirent ». Le verbe être donne « il fut », « ils furent ».\n\nL’imparfait décrit le décor : « il pleuvait ».',
      es: 'En un relato en pasado, el *passé simple* (pretérito perfecto simple) cuenta las acciones que se siguen. Para los verbos en «-er»: «il arriva», «ils arrivèrent». Para muchos otros verbos: «il partit», «ils partirent». El verbo *être* da «il fut», «ils furent».\n\nEl *imparfait* describe el decorado: «il pleuvait».',
    },
  },
  groups: [
    'Depuis des années,',
    'le volcan dormait',
    'au-dessus de la vallée.',
    'Les habitants cultivaient leurs champs',
    'sur ses pentes fertiles.',
    'Un soir,',
    'la terre trembla',
    'et un grondement monta',
    'des profondeurs.',
    'Soudain,',
    'une épaisse colonne',
    'de fumée grise',
    's’éleva vers le ciel.',
    'Des pierres fumantes',
    'retombèrent tout autour du cratère,',
    'puis une coulée de lave',
    'descendit lentement',
    'vers la vallée.',
    'Les villageois prirent',
    'quelques affaires',
    'et quittèrent leurs maisons',
    'avant la nuit.',
    'Heureusement,',
    'personne ne fut blessé.',
  ],
}
