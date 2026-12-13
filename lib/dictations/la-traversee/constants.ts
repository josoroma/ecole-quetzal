import type { Dictation } from '@/lib/dictations/schema'

export const LA_TRAVERSEE: Dictation = {
  slug: 'la-traversee',
  title: 'La traversée',
  level: '6e',
  points: ['passe-simple', 'accord-sujet-verbe'],
  names: [],
  words: [
    {
      word: 'passagers',
      reason: {
        fr: 'Deux « s » comme dans « passer ». Pluriel : un « s » à la fin.',
        es: 'Dos «s» como en «passer». Plural: una «s» al final.',
      },
    },
    {
      word: 'capitaine',
      reason: {
        fr: 'Le son « è » s’écrit « ai » : « capitaine », comme « fontaine ».',
        es: 'El sonido «è» se escribe «ai»: «capitaine», como «fontaine».',
      },
    },
    {
      word: 'hissèrent',
      reason: {
        fr: 'Deux « s » : verbe « hisser ». Passé simple, ils : « -èrent ».',
        es: 'Dos «s»: verbo «hisser». Pretérito simple, ils: «-èrent».',
      },
    },
    {
      word: 'aperçurent',
      reason: {
        fr: 'Un « ç » devant « u » garde le son « s ». Passé simple d’« apercevoir », ils : « -urent ».',
        es: 'Una «ç» delante de «u» conserva el sonido «s». Pretérito simple de «apercevoir», ils: «-urent».',
      },
    },
    {
      word: 'débarquèrent',
      reason: {
        fr: 'Verbe en « -er » : au passé simple, ils : « -èrent ». Le « qu » reste devant « è ».',
        es: 'Verbo en «-er»: en pretérito simple, ils: «-èrent». La «qu» se queda delante de «è».',
      },
    },
    {
      word: 'applaudissements',
      reason: {
        fr: 'Deux « p », deux « s » et « ments » : un nom pluriel, avec un « s » final.',
        es: 'Dos «p», dos «s» y «ments»: un nombre plural, con una «s» final.',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Le passé simple, à la troisième personne',
      es: 'El pretérito simple, en tercera persona',
    },
    text: {
      fr: 'Le passé simple raconte des actions rapides, dans un récit. On l’écrit surtout à la 3e personne.\n\nVerbes en -er : « il chanta », « ils chantèrent ». Verbes comme finir : « il finit », « ils finirent ». Verbes comme pouvoir : « il put », « ils purent ».\n\nLe verbe s’accorde avec son sujet, même si des mots les séparent.',
      es: 'El pretérito simple cuenta acciones rápidas, en un relato. Se escribe sobre todo en 3.ª persona.\n\nVerbos en -er: «il chanta», «ils chantèrent». Verbos como *finir*: «il finit», «ils finirent». Verbos como *pouvoir*: «il put», «ils purent».\n\nEl verbo concuerda con su sujeto, aunque haya palabras entre los dos.',
    },
  },
  groups: [
    'Le bateau quitta le port',
    'à l’aube.',
    'Les passagers,',
    'serrés sur le pont,',
    'regardaient la côte',
    'qui s’éloignait.',
    'Soudain,',
    'le vent se leva',
    'et les vagues devinrent énormes.',
    'Le capitaine cria des ordres ;',
    'les marins, eux,',
    'hissèrent les voiles',
    'en quelques minutes.',
    'Tous les enfants',
    's’accrochèrent aux cordes.',
    'Après une longue nuit,',
    'ils aperçurent enfin',
    'une île verte',
    'où ils débarquèrent',
    'sous les applaudissements.',
  ],
}
