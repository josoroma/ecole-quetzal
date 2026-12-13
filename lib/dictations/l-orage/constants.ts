import type { Dictation } from '@/lib/dictations/schema'

export const L_ORAGE: Dictation = {
  slug: 'l-orage',
  title: 'L’orage',
  level: 'cm2',
  points: ['participes-passes', 'accord-sujet-verbe'],
  names: [],
  words: [
    {
      word: 'au-dessus',
      reason: {
        fr: 'Deux mots reliés par un trait d’union. « dessus » a deux « s ».',
        es: 'Dos palabras unidas por un guion. «dessus» tiene dos «s».',
      },
    },
    {
      word: 'intérieur',
      reason: {
        fr: 'Un accent aigu sur le premier « e », et la fin en « ieur ».',
        es: 'Un acento agudo en la primera «e», y el final en «ieur».',
      },
    },
    {
      word: 'éclairs',
      reason: {
        fr: 'Nom masculin : « un éclair », sans « e » à la fin.',
        es: 'Nombre masculino: «un éclair», sin «e» al final.',
      },
    },
    {
      word: 'bougie',
      reason: {
        fr: 'Nom féminin en « ie » : le « e » final ne s’entend pas.',
        es: 'Nombre femenino en «ie»: la «e» final no se oye.',
      },
    },
    {
      word: 'ramassées',
      reason: {
        fr: 'Deux « s ». Le participe s’accorde avec « les », qui remplace « les branches ».',
        es: 'Dos «s». El participio concuerda con «les», que reemplaza a «les branches».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Le participe passé avec « être » et avec « avoir »',
      es: 'El participio pasado con «être» y con «avoir»',
    },
    text: {
      fr: 'Avec l’auxiliaire être, le participe passé s’accorde avec le sujet : « elles sont arrivées ». Avec l’auxiliaire avoir, il ne s’accorde pas avec le sujet : « elles ont chanté ».\n\nAvec avoir, il s’accorde avec le complément d’objet direct seulement quand celui-ci est placé avant le verbe : « les fleurs, je les ai cueillies ».',
      es: 'Con el auxiliar *être*, el participio pasado concuerda con el sujeto: «elles sont arrivées». Con el auxiliar *avoir*, no concuerda con el sujeto: «elles ont chanté».\n\nCon *avoir*, concuerda con el complemento de objeto directo solo cuando este va antes del verbo: «les fleurs, je les ai cueillies».',
    },
  },
  groups: [
    'Hier soir,',
    'un orage a éclaté',
    'au-dessus du village.',
    'Le ciel est devenu tout noir',
    'et la pluie est tombée',
    'pendant des heures.',
    'Les enfants sont restés',
    'à l’intérieur ;',
    'ils ont regardé les éclairs',
    'par la fenêtre.',
    'Ma sœur a fermé les volets,',
    'puis nous avons allumé',
    'une bougie.',
    'Au matin,',
    'le calme était revenu',
    'et les nuages étaient partis.',
    'Deux grosses branches',
    'étaient tombées dans la cour',
    'et nous les avons ramassées.',
  ],
}
