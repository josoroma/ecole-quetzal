import type { Dictation } from '@/lib/dictations/schema'

export const MATIN_EN_FORET: Dictation = {
  slug: 'matin-en-foret',
  title: 'Le matin dans la forêt',
  level: 'cm2',
  points: ['present', 'accord-groupe-nominal'],
  names: [],
  words: [
    {
      word: 'derrière',
      reason: {
        fr: 'Deux « r », puis un accent grave sur le « e ».',
        es: 'Dos «r» y luego un acento grave en la «e».',
      },
    },
    {
      word: 'écureuil',
      reason: {
        fr: 'Le son final s’écrit « euil », comme dans « fauteuil ».',
        es: 'El sonido final se escribe «euil», como en «fauteuil».',
      },
    },
    {
      word: 'minuscules',
      reason: {
        fr: 'L’adjectif s’accorde avec « graines » : il prend un « s ».',
        es: 'El adjetivo concuerda con «graines»: lleva una «s».',
      },
    },
    {
      word: 'forêt',
      reason: {
        fr: 'Un accent circonflexe sur le « e » et un « t » muet (on dit « forestier »).',
        es: 'Un acento circunflejo en la «e» y una «t» muda (se dice «forestier»).',
      },
    },
    {
      word: 'doucement',
      reason: {
        fr: 'Adverbe formé de « douce » et de « ment » : il ne change jamais.',
        es: 'Adverbio formado con «douce» y «ment»: nunca cambia.',
      },
    },
  ],
  rule: {
    title: {
      fr: 'L’accord dans le groupe nominal',
      es: 'La concordancia en el grupo nominal',
    },
    text: {
      fr: 'Dans un groupe nominal, le déterminant, le nom et l’adjectif ont le même genre et le même nombre. Au pluriel, chacun porte sa marque : « les petits chemins », « des fleurs blanches ». Au présent, quand le sujet est à la troisième personne du pluriel, la plupart des verbes finissent par « -ent » : « les enfants jouent ».',
      es: 'En un grupo nominal, el determinante, el nombre y el adjetivo tienen el mismo género y el mismo número. En plural, cada uno lleva su marca: «les petits chemins», «des fleurs blanches». En presente, cuando el sujeto está en tercera persona del plural, la mayoría de los verbos terminan en «-ent»: «les enfants jouent».',
    },
  },
  groups: [
    'Le soleil se lève',
    'derrière les grands arbres.',
    'Les oiseaux chantent',
    'sur les branches humides.',
    'Un petit écureuil roux',
    'grimpe le long d’un tronc.',
    'Sous les feuilles mortes,',
    'des fourmis noires',
    'transportent de minuscules graines.',
    'La forêt s’éveille doucement.',
  ],
}
