import type { Dictation } from '@/lib/dictations/schema'

export const LE_MARCHE_DU_SAMEDI: Dictation = {
  slug: 'le-marche-du-samedi',
  title: 'Le marché du samedi',
  level: 'cm2',
  points: ['homophones-a', 'homophones-et-est'],
  names: ['Inès'],
  words: [
    {
      word: 'marché',
      reason: {
        fr: 'Le nom « marché » finit par « é ». Le verbe « marcher » finit par « er ».',
        es: 'El nombre «marché» termina en «é». El verbo «marcher» termina en «er».',
      },
    },
    {
      word: 'mangues',
      reason: {
        fr: 'Devant « e », le son « g » dur s’écrit « gu ».',
        es: 'Delante de «e», el sonido de la «g» de «gato» se escribe «gu».',
      },
    },
    {
      word: 'parfumées',
      reason: {
        fr: 'L’adjectif s’accorde avec « mangues », féminin pluriel : « ées ».',
        es: 'El adjetivo concuerda con «mangues», femenino plural: «ées».',
      },
    },
    {
      word: 'délicieuse',
      reason: {
        fr: 'Féminin de « délicieux » : « eux » devient « euse ».',
        es: 'Femenino de «délicieux»: «eux» se convierte en «euse».',
      },
    },
    {
      word: 'matinée',
      reason: {
        fr: 'Nom féminin en « ée », comme « journée » et « soirée ».',
        es: 'Nombre femenino en «ée», como «journée» y «soirée».',
      },
    },
  ],
  rule: {
    title: {
      fr: '« a » ou « à », « et » ou « est » ?',
      es: '¿«a» o «à», «et» o «est»?',
    },
    text: {
      fr: '« a » sans accent est le verbe avoir : tu peux le remplacer par « avait ». « à » avec un accent est une préposition : « avait » y est impossible. « est » est le verbe être : tu peux le remplacer par « était ». « et » relie deux mots ou deux phrases : tu peux dire « et puis ».',
      es: '«a» sin acento es el verbo *avoir*: puedes reemplazarlo por «avait». «à» con acento es una preposición: «avait» ahí es imposible. «est» es el verbo *être*: puedes reemplazarlo por «était». «et» une dos palabras o dos frases: puedes decir «et puis».',
    },
  },
  groups: [
    'Le samedi,',
    'Inès va au marché à vélo',
    'avec son père.',
    'La place est pleine',
    'de couleurs.',
    'Un marchand a des mangues parfumées',
    'et il en offre un morceau',
    'à Inès.',
    'Elle a faim :',
    'son père achète',
    'une galette chaude.',
    'La galette est délicieuse',
    'et la matinée est belle.',
  ],
}
