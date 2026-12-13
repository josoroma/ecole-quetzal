import type { Dictation } from '@/lib/dictations/schema'

export const LES_ANIMAUX_DE_LA_FERME: Dictation = {
  slug: 'les-animaux-de-la-ferme',
  title: 'Les animaux de la ferme',
  level: 'cm2',
  points: ['pluriels-en-x', 'accord-groupe-nominal'],
  names: [],
  words: [
    {
      word: 'chevaux',
      reason: {
        fr: 'Pluriel de « cheval » : « al » devient « aux ».',
        es: 'Plural de «cheval»: «al» se convierte en «aux».',
      },
    },
    {
      word: 'bâtiments',
      reason: {
        fr: 'Un accent circonflexe sur le « a ». Le nom finit par « ment ».',
        es: 'Un acento circunflejo en la «a». El nombre termina en «ment».',
      },
    },
    {
      word: 'cailloux',
      reason: {
        fr: '« caillou » est l’un des sept noms en « ou » qui prennent un « x » au pluriel.',
        es: '«caillou» es uno de los siete nombres en «ou» que llevan «x» en plural.',
      },
    },
    {
      word: 'tuyaux',
      reason: {
        fr: 'Un « y » au milieu, et un « x » au pluriel comme les noms en « au ».',
        es: 'Una «y» en el medio y una «x» en plural, como los nombres en «au».',
      },
    },
    {
      word: 'hiboux',
      reason: {
        fr: 'Comme « caillou » : un « x » au pluriel. Le mot commence par un « h ».',
        es: 'Como «caillou»: una «x» en plural. La palabra empieza con «h».',
      },
    },
    {
      word: 'travaux',
      reason: {
        fr: 'Pluriel de « travail » : « ail » devient « aux ».',
        es: 'Plural de «travail»: «ail» se convierte en «aux».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Les pluriels en « x »',
      es: 'Los plurales en «x»',
    },
    text: {
      fr: 'Presque tous les noms en « -eau », « -au » et « -eu » prennent un « x » au pluriel : « des bateaux », « des noyaux », « des jeux ». La plupart des noms en « -al » font leur pluriel en « -aux » : « un journal, des journaux ».\n\nSept noms en « -ou » prennent un « x » : bijou, caillou, chou, genou, hibou, joujou, pou.',
      es: 'Casi todos los nombres en «-eau», «-au» y «-eu» llevan una «x» en plural: «des bateaux», «des noyaux», «des jeux». La mayoría de los nombres en «-al» forman su plural en «-aux»: «un journal, des journaux».\n\nSiete nombres en «-ou» llevan «x»: bijou, caillou, chou, genou, hibou, joujou, pou.',
    },
  },
  groups: [
    'Dans cette ferme,',
    'les animaux vivent en liberté.',
    'Deux chevaux bruns',
    'galopent dans le pré',
    'et des agneaux dorment',
    'à l’ombre.',
    'Près des bâtiments,',
    'les poules grattent les cailloux',
    'avec leurs pattes.',
    'Un coq aux plumes dorées',
    'surveille les lieux.',
    'Les fermiers portent',
    'de vieux chapeaux',
    'et réparent des tuyaux percés.',
    'Le soir,',
    'les hiboux sortent du grenier',
    'et les travaux',
    's’arrêtent enfin.',
  ],
}
