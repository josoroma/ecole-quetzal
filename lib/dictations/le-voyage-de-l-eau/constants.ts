import type { Dictation } from '@/lib/dictations/schema'

export const LE_VOYAGE_DE_L_EAU: Dictation = {
  slug: 'le-voyage-de-l-eau',
  title: 'Le voyage de l’eau',
  level: 'cm2',
  points: ['mots-invariables', 'accord-sujet-verbe', 'present'],
  names: [],
  words: [
    {
      word: 'océans',
      reason: {
        fr: 'Un accent aigu sur le « e ». Pas de cédille : le « c » est devant « é ».',
        es: 'Un acento agudo en la «e». Sin cedilla: la «c» está delante de «é».',
      },
    },
    {
      word: 'là-haut',
      reason: {
        fr: 'Un accent grave sur « là » et un trait d’union.',
        es: 'Un acento grave en «là» y un guion.',
      },
    },
    {
      word: 'beaucoup',
      reason: {
        fr: 'Mot invariable : « beau », puis « coup » avec un « p » muet.',
        es: 'Palabra invariable: «beau» y luego «coup» con una «p» muda.',
      },
    },
    {
      word: 'gouttelettes',
      reason: {
        fr: 'Deux fois deux « t » : « goutte », puis « lette ».',
        es: 'Dos veces dos «t»: «goutte» y luego «lette».',
      },
    },
    {
      word: 'parfois',
      reason: {
        fr: 'Mot invariable : « par », puis « fois » avec son « s ».',
        es: 'Palabra invariable: «par» y luego «fois» con su «s».',
      },
    },
    {
      word: 'toujours',
      reason: {
        fr: 'Mot invariable qui garde son « s » final.',
        es: 'Palabra invariable que conserva su «s» final.',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Les mots invariables',
      es: 'Las palabras invariables',
    },
    text: {
      fr: 'Un mot invariable s’écrit toujours de la même façon : il ne prend ni la marque du féminin ni celle du pluriel. Son orthographe s’apprend par cœur.\n\nBeaucoup finissent par une lettre muette : « sans », « sous », « alors », « puis », « trop », « quand », « longtemps ».',
      es: 'Una palabra invariable se escribe siempre igual: no lleva ni la marca del femenino ni la del plural. Su ortografía se aprende de memoria.\n\nMuchas terminan con una letra muda: «sans», «sous», «alors», «puis», «trop», «quand», «longtemps».',
    },
  },
  groups: [
    'L’eau de notre planète',
    'voyage sans cesse.',
    'Sous la chaleur du soleil,',
    'elle s’évapore lentement',
    'des océans',
    'et monte dans l’air.',
    'Là-haut,',
    'il fait beaucoup plus froid',
    'qu’en bas :',
    'la vapeur se transforme alors',
    'en fines gouttelettes',
    'qui forment les nuages.',
    'Quand elles deviennent',
    'trop lourdes,',
    'elles tombent en pluie',
    'ou parfois en neige.',
    'Ensuite,',
    'l’eau coule vers les rivières',
    'et rejoint enfin la mer.',
    'Ce voyage recommence toujours :',
    'on l’appelle',
    'le cycle de l’eau.',
  ],
}
