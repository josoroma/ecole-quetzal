import type { Dictation } from '@/lib/dictations/schema'

export const LA_VIE_DE_LA_RUCHE: Dictation = {
  slug: 'la-vie-de-la-ruche',
  title: 'La vie de la ruche',
  level: 'cm2',
  points: ['homophones-la', 'accord-groupe-nominal'],
  names: [],
  words: [
    {
      word: 'abeille',
      reason: {
        fr: 'Un « ll » puis « e » : « abeille » finit comme « bouteille » et « oreille ».',
        es: 'Una «ll» y luego «e»: «abeille» termina como «bouteille» y «oreille».',
      },
    },
    {
      word: 'ouvrières',
      reason: {
        fr: 'Un accent grave sur le « è » : « ouvrier », « ouvrière ». Pluriel : un « s » à la fin.',
        es: 'Un acento grave en la «è»: «ouvrier», «ouvrière». Plural: una «s» al final.',
      },
    },
    {
      word: 'alvéoles',
      reason: {
        fr: 'Un accent aigu sur le « é » après le « v ». Pluriel : un « s » à la fin.',
        es: 'Un acento agudo en la «é» después de la «v». Plural: una «s» al final.',
      },
    },
    {
      word: 'apiculteur',
      reason: {
        fr: 'Un seul « p » : « api » + « culteur », comme « agriculteur ».',
        es: 'Una sola «p»: «api» + «culteur», como «agriculteur».',
      },
    },
    {
      word: 'nectar',
      reason: {
        fr: 'Masculin, il finit par « ar » : le « r » s’entend, pas de « e » final.',
        es: 'Masculino, termina en «ar»: la «r» se oye, no hay «e» final.',
      },
    },
    {
      word: 'colonie',
      reason: {
        fr: 'Un seul « l » et un seul « n », puis « ie » à la fin.',
        es: 'Una sola «l» y una sola «n», y «ie» al final.',
      },
    },
  ],
  rule: {
    title: {
      fr: 'la, l’a ou là',
      es: 'la, l’a o là',
    },
    text: {
      fr: '« la » est un article (« la lune ») ou un pronom qui se place devant un verbe (« je la vois »).\n\n« l’a » est « l’ » suivi du verbe avoir : on peut le remplacer par « l’avait » (« il l’a perdu »).\n\n« là » avec un accent grave indique un endroit : on peut le remplacer par « ici » (« mets-le là »).',
      es: '«la» es un artículo («la lune») o un pronombre que va delante de un verbo («je la vois»).\n\n«l’a» es «l’» seguido del verbo *avoir*: se puede cambiar por «l’avait» («il l’a perdu»).\n\n«là», con acento grave, indica un lugar: se puede cambiar por «ici» («mets-le là»).',
    },
  },
  groups: [
    'Dans la ruche,',
    'chaque abeille a un travail.',
    'La reine pond les œufs ;',
    'les ouvrières, elles,',
    'nettoient les alvéoles',
    'et nourrissent les larves.',
    'Là-bas, près de l’entrée,',
    'une gardienne surveille la porte.',
    'Quand une abeille',
    'trouve des fleurs,',
    'elle revient les montrer',
    'aux autres en dansant.',
    'L’apiculteur l’a observée',
    'pendant des heures :',
    'la danse indique la direction',
    'du nectar.',
    'Grâce à ce travail,',
    'la colonie produit du miel',
    'tout l’été.',
  ],
}
