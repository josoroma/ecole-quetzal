import type { Dictation } from '@/lib/dictations/schema'

export const LE_PONT_DU_GEANT: Dictation = {
  slug: 'le-pont-du-geant',
  title: 'Le pont du géant',
  level: '6e',
  points: ['conditionnel', 'imperatif'],
  names: [],
  words: [
    {
      word: 'géant',
      reason: {
        fr: 'Un accent aigu sur le « é », et « ant » à la fin : « géant », « géante ».',
        es: 'Un acento agudo en la «é», y «ant» al final: «géant», «géante».',
      },
    },
    {
      word: 'mouillerais',
      reason: {
        fr: 'Verbe « mouiller » (deux « l »). Conditionnel, je : l’infinitif + « -ais ».',
        es: 'Verbo «mouiller» (dos «l»). Condicional, je: el infinitivo + «-ais».',
      },
    },
    {
      word: 'protégerais',
      reason: {
        fr: 'Verbe « protéger » : un accent aigu, puis « ge ». Conditionnel : « -erais ».',
        es: 'Verbo «protéger»: un acento agudo y luego «ge». Condicional: «-erais».',
      },
    },
    {
      word: 'volontiers',
      reason: {
        fr: 'Un adverbe : il ne change jamais, mais il finit par un « s ».',
        es: 'Un adverbio: nunca cambia, pero termina con una «s».',
      },
    },
    {
      word: 'patients',
      reason: {
        fr: 'Adjectif au masculin pluriel : « patient » + « s ». Il s’accorde avec « vous ».',
        es: 'Adjetivo en masculino plural: «patient» + «s». Concuerda con «vous».',
      },
    },
    {
      word: 'apportez-les',
      reason: {
        fr: 'Impératif en « -ez », suivi d’un trait d’union et de « les ». Deux « p ».',
        es: 'Imperativo en «-ez», seguido de un guion y de «les». Dos «p».',
      },
    },
  ],
  rule: {
    title: {
      fr: 'Le conditionnel et l’impératif',
      es: 'El condicional y el imperativo',
    },
    text: {
      fr: 'Le conditionnel exprime ce qui arriverait si une condition était remplie. Pour les verbes du 1er et du 2e groupe (« chanter », « finir »), on prend l’infinitif et on ajoute : -ais, -ais, -ait, -ions, -iez, -aient. Exemple : « si tu venais, nous jouerions ensemble ». D’autres verbes changent de radical, comme au futur : « venir » donne « je viendrais ».\n\nL’impératif donne un ordre ou un conseil, sans sujet : « ouvre », « ouvrons », « ouvrez ». Le verbe être fait « sois », « soyons ». Pour avoir : « aie », « ayons », « ayez ». Un pronom placé après le verbe s’y relie par un trait d’union : « chantez-la ».',
      es: 'El condicional expresa lo que ocurriría si se cumpliera una condición. En los verbos del 1.er y del 2.º grupo («chanter», «finir»), se toma el infinitivo y se añade: -ais, -ais, -ait, -ions, -iez, -aient. Ejemplo: «si tu venais, nous jouerions ensemble». Otros verbos cambian de raíz, como en el futuro: «venir» da «je viendrais».\n\nEl imperativo da una orden o un consejo, sin sujeto: «ouvre», «ouvrons», «ouvrez». El verbo *être* hace «sois», «soyons». Para *avoir*: «aie», «ayons», «ayez». Un pronombre colocado después del verbo se une con un guion: «chantez-la».',
    },
  },
  groups: [
    'Il était une fois un géant',
    'qui voulait traverser la rivière.',
    '« Si j’avais un pont,',
    'dit-il,',
    'je ne me mouillerais plus. »',
    'Il demanda alors aux villageois :',
    '« Si vous me construisiez un pont,',
    'je vous protégerais',
    'contre les loups. »',
    'Les villageois répondirent :',
    '« Nous le ferions volontiers,',
    'mais nous manquons de pierres. »',
    'Le géant sourit :',
    '« Prenez celles de la montagne',
    'et soyez patients.',
    'Apportez-les une à une,',
    'mais n’oubliez pas',
    'de me prévenir ! »',
  ],
  variants: { protégerais: ['protègerais'] },
}
