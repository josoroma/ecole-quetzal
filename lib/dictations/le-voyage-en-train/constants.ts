import type { Dictation } from '@/lib/dictations/schema'

export const LE_VOYAGE_EN_TRAIN: Dictation = {
  slug: 'le-voyage-en-train',
  title: 'Le voyage en train',
  level: 'cm2',
  points: ['homophones-ou', 'homophones-ce-se', 'present'],
  names: ['Youssef'],
  words: [
    {
      word: 'sœur',
      reason: {
        fr: 'Le « o » et le « e » sont collés : « œ », comme dans « cœur ».',
        es: 'La «o» y la «e» van pegadas: «œ», como en «cœur».',
      },
    },
    {
      word: 'voyage',
      reason: {
        fr: 'Un « y » entre « vo » et « age ».',
        es: 'Una «y» entre «vo» y «age».',
      },
    },
    {
      word: 'hôtel',
      reason: {
        fr: 'Un « h » muet au début et un accent circonflexe sur le « o ».',
        es: 'Una «h» muda al principio y un acento circunflejo en la «o».',
      },
    },
    {
      word: 'dépêchent',
      reason: {
        fr: 'Un accent aigu, puis un accent circonflexe. Avec « ils », le verbe finit par « ent ».',
        es: 'Un acento agudo y luego un acento circunflejo. Con «ils», el verbo termina en «ent».',
      },
    },
    {
      word: 'paysage',
      reason: {
        fr: 'Un « y » après le « a » : « pays », puis « age ».',
        es: 'Una «y» después de la «a»: «pays» y luego «age».',
      },
    },
    {
      word: 'collines',
      reason: {
        fr: 'Deux « l », un seul « n ».',
        es: 'Dos «l», una sola «n».',
      },
    },
  ],
  rule: {
    title: {
      fr: '« ou » ou « où », « ce » ou « se » ?',
      es: '¿«ou» o «où», «ce» o «se»?',
    },
    text: {
      fr: '« ou » sans accent propose un choix : tu peux dire « ou bien ». « où » avec un accent parle d’un lieu ou d’un moment.\n\n« se » est toujours devant un verbe : « il se lave », comme « je me lave ». « ce » est devant un nom (« ce livre ») ou dans « ce qui » et « ce que ».',
      es: '«ou» sin acento propone una elección: puedes decir «ou bien». «où» con acento habla de un lugar o de un momento.\n\n«se» va siempre delante de un verbo: «il se lave», como «je me lave». «ce» va delante de un nombre («ce livre») o en «ce qui» y «ce que».',
    },
  },
  groups: [
    'Ce matin,',
    'Youssef et sa sœur',
    'se préparent',
    'pour un long voyage.',
    'Ils ne savent pas encore',
    'où ils dormiront ce soir :',
    'chez leur oncle',
    'ou à l’hôtel.',
    'À la gare,',
    'ce train rouge',
    'est le leur.',
    'Ils se dépêchent',
    'et s’installent',
    'près de la fenêtre.',
    'Le paysage',
    'se met à défiler.',
    'Youssef se demande',
    'où va cette rivière',
    'et ce qui se cache',
    'derrière ces collines.',
  ],
}
