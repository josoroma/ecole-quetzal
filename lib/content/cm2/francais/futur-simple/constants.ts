import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_FUTUR_SIMPLE: Lesson = {
  slug: 'futur-simple',
  title: {
    fr: 'Parler de l’avenir : le futur simple',
    es: 'Hablar del futuro: el futur simple',
  },
  summary: {
    fr: 'Demain, l’an prochain, dans dix ans : pour en parler, tu as le futur simple et le futur proche. Tu vas former l’un et l’autre et apprendre à les distinguer.',
    es: 'Mañana, el año que viene, dentro de diez años: para hablar de eso en francés tienes el futur simple y el futur proche. Vas a formar los dos y a aprender a distinguirlos.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais conjuguer un verbe au futur simple en partant de son infinitif.',
      es: 'Sé conjugar un verbo en futur simple partiendo de su infinitivo.',
    },
    {
      fr: 'Je sais écrire le e qu’on n’entend pas dans « je jouerai », « je crierai », « je nettoierai ».',
      es: 'Sé escribir la e que no se oye en « je jouerai », « je crierai », « je nettoierai ».',
    },
    {
      fr: 'Je sais conjuguer au futur être, avoir, aller, faire, venir, voir, pouvoir et vouloir.',
      es: 'Sé conjugar en futuro être, avoir, aller, faire, venir, voir, pouvoir y vouloir.',
    },
    {
      fr: 'Je sais distinguer le futur simple et le futur proche.',
      es: 'Sé distinguir el futur simple y el futur proche.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'infinitif-et-terminaisons',
      title: {
        fr: 'Ajouter les terminaisons à l’infinitif',
        es: 'Añadir las terminaciones al infinitivo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Inès prépare la sortie de samedi : « Je porterai le panier. Tu choisiras les fruits. Nous prendrons le bus de huit heures. » Rien de cela n’est encore arrivé. Ses verbes sont au **futur simple**.\n\nRegarde « je porterai ». Tu retrouves l’infinitif « porter » en entier, suivi de -ai. Au futur, les terminaisons sont les mêmes pour tous les verbes : **-ai, -as, -a, -ons, -ez, -ont**.',
            es: 'Inès prepara la salida del sábado: « Je porterai le panier. Tu choisiras les fruits. Nous prendrons le bus de huit heures. » Nada de eso ha pasado todavía. Sus verbos están en *futur simple* (**futuro simple**).\n\nMira « je porterai ». Ahí está el infinitivo « porter » completo, seguido de -ai. En futuro, las terminaciones son las mismas para todos los verbos: **-ai, -as, -a, -ons, -ez, -ont**.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe chanter au futur simple',
            es: 'El verbo chanter en futur simple',
          },
          visual: {
            kind: 'conjugation',
            verb: 'chanter',
            tense: 'futur simple',
            forms: [
              { pronoun: 'je', stem: 'chanter', ending: 'ai' },
              { pronoun: 'tu', stem: 'chanter', ending: 'as' },
              { pronoun: 'il', stem: 'chanter', ending: 'a' },
              { pronoun: 'nous', stem: 'chanter', ending: 'ons' },
              { pronoun: 'vous', stem: 'chanter', ending: 'ez' },
              { pronoun: 'ils', stem: 'chanter', ending: 'ont' },
            ],
          },
          caption: {
            fr: 'L’infinitif sert de radical. Il y a toujours un r juste avant la terminaison.',
            es: 'El infinitivo sirve de raíz. Siempre hay una r justo antes de la terminación.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Des terminaisons que tu connais déjà',
            es: 'Terminaciones que ya conoces',
          },
          body: {
            fr: 'Ces terminaisons ressemblent au verbe avoir au présent : j’ai, tu as, il a, nous avons, vous avez, ils ont. Récite « avoir » dans ta tête et tu les retrouves.',
            es: 'Estas terminaciones se parecen al verbo avoir en presente: j’ai, tu as, il a, nous avons, vous avez, ils ont. Recita « avoir » mentalmente y las recuperas.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'La plupart des verbes en **-er** et en **-ir** : infinitif entier + terminaison. Je chanterai, tu finiras, elle partira.',
              es: 'La mayoría de los verbos en **-er** y en **-ir**: infinitivo completo + terminación. Je chanterai, tu finiras, elle partira.',
            },
            {
              fr: 'Verbes en **-re** : le e final tombe. Prendre donne « je prendrai », dire donne « je dirai », mettre donne « je mettrai ».',
              es: 'Verbos en **-re**: la e final se cae. Prendre da « je prendrai », dire da « je dirai », mettre da « je mettrai ».',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Conjugue au futur simple',
            es: 'Conjuga en futur simple',
          },
          lab: {
            id: 'conjugator',
            verbs: ['chanter', 'finir', 'partir', 'prendre', 'dire', 'mettre'],
            tenses: ['futur'],
          },
          caption: {
            fr: 'Écris d’abord l’infinitif, puis la terminaison. Pour un verbe en -re, pense au e qui tombe.',
            es: 'Escribe primero el infinitivo y luego la terminación. Para un verbo en -re, recuerda la e que se cae.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-finiras',
            kind: 'choice',
            prompt: {
              fr: 'Mets le verbe au futur simple : « Tu (finir) ton dessin demain. »',
              es: 'Pon el verbo en futur simple: « Tu (finir) ton dessin demain. »',
            },
            options: [
              { id: 'a', text: 'finira' },
              { id: 'b', text: 'finiras' },
              { id: 'c', text: 'finirais' },
              { id: 'd', text: 'finisseras' },
            ],
            answer: 'b',
            hint: {
              fr: 'Écris l’infinitif, puis la terminaison de « tu ».',
              es: 'Escribe el infinitivo y luego la terminación de « tu ».',
            },
            explanation: {
              fr: 'Infinitif « finir » + -as : tu finiras. « Finira » va avec « il » ou « elle ».',
              es: 'Infinitivo « finir » + -as: tu finiras. « Finira » va con « il » o « elle ».',
            },
          },
        },
      ],
    },
    {
      id: 'un-e-qu-on-n-entend-pas',
      title: {
        fr: 'Écrire le e qu’on n’entend pas',
        es: 'Escribir la e que no se oye',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dis « je jouerai » à voix haute. Tu entends « jou-rai » : le e a disparu à l’oral. Il reste à l’écrit, parce que l’infinitif est « jouer ». Ce piège touche les verbes en -ier, -uer, -ouer, -éer et -yer.',
            es: 'Di « je jouerai » en voz alta. Se oye « jou-rai »: la e desapareció al hablar. Se queda por escrito, porque el infinitivo es « jouer ». Esta trampa afecta a los verbos en -ier, -uer, -ouer, -éer y -yer.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Écrire « oublier » au futur avec « nous »',
            es: 'Escribir « oublier » en futuro con « nous »',
          },
          steps: [
            {
              text: {
                fr: 'Je cherche l’infinitif : oublier. C’est un verbe en -er.',
                es: 'Busco el infinitivo: oublier. Es un verbo en -er.',
              },
            },
            {
              text: {
                fr: 'J’écris l’infinitif en entier : oublier.',
                es: 'Escribo el infinitivo completo: oublier.',
              },
            },
            {
              text: {
                fr: 'J’ajoute la terminaison de « nous » : **nous oublierons**.',
                es: 'Añado la terminación de « nous »: **nous oublierons**.',
              },
            },
            {
              text: {
                fr: 'Je relis. Le e est là, même si j’entends « oubli-rons ».',
                es: 'Vuelvo a leer. La e está ahí, aunque oigo « oubli-rons ».',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des futurs où le e ne s’entend pas',
            es: 'Futuros en los que la e no se oye',
          },
          headers: [
            { fr: 'Infinitif', es: 'Infinitivo' },
            { fr: 'Ce qu’on écrit', es: 'Lo que se escribe' },
            { fr: 'Ce qu’on entend', es: 'Lo que se oye' },
          ],
          rows: [
            ['jouer', 'je jouerai', 'jou-rai'],
            ['crier', 'tu crieras', 'cri-ras'],
            ['continuer', 'il continuera', 'continu-ra'],
            ['créer', 'nous créerons', 'cré-rons'],
            ['nettoyer', 'vous nettoierez', 'nettoi-rez'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une lettre change dans le radical',
            es: 'Una letra cambia en la raíz',
          },
          body: {
            fr: 'Verbes en -yer : y devient i devant ce e qu’on n’entend pas. Je nettoierai, tu essuieras.\n\n« Appeler » et « jeter » doublent leur consonne à toutes les personnes du futur : j’appellerai, nous appellerons, je jetterai, nous jetterons.',
            es: 'Verbos en -yer: la y pasa a i delante de esa e que no se oye. Je nettoierai, tu essuieras.\n\n« Appeler » y « jeter » duplican su consonante en todas las personas del futuro: j’appellerai, nous appellerons, je jetterai, nous jetterons.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Garde le e de l’infinitif',
            es: 'Conserva la e del infinitivo',
          },
          lab: {
            id: 'conjugator',
            verbs: ['jouer', 'crier', 'oublier', 'nettoyer'],
            tenses: ['futur'],
          },
          caption: {
            fr: 'Dis la forme à voix haute, puis écris-la sans oublier le e.',
            es: 'Di la forma en voz alta y luego escríbela sin olvidar la e.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-crierai',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Écris le verbe « crier » au futur simple avec « je ».',
              es: 'Escribe el verbo « crier » en futur simple con « je ».',
            },
            answers: ['crierai', 'je crierai'],
            hint: {
              fr: 'Pars de l’infinitif entier.',
              es: 'Parte del infinitivo completo.',
            },
            explanation: {
              fr: 'Crier + -ai : je crierai. Le e de l’infinitif reste, même si on entend « cri-rai ».',
              es: 'Crier + -ai: je crierai. La e del infinitivo se queda, aunque se oye « cri-rai ».',
            },
          },
        },
      ],
    },
    {
      id: 'radicaux-a-apprendre',
      title: {
        fr: 'Apprendre huit radicaux à part',
        es: 'Aprender ocho raíces aparte',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Huit verbes très fréquents ne partent pas de leur infinitif. Chacun a un radical spécial, qui finit toujours par r. Les terminaisons ne changent pas.',
            es: 'Ocho verbos muy frecuentes no parten de su infinitivo. Cada uno tiene una raíz especial, que siempre termina en r. Las terminaciones no cambian.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les radicaux du futur à savoir par cœur',
            es: 'Las raíces del futuro que hay que saber de memoria',
          },
          headers: [
            { fr: 'Infinitif', es: 'Infinitivo' },
            { fr: 'Radical', es: 'Raíz' },
            { fr: 'Avec je', es: 'Con je' },
            { fr: 'Avec nous', es: 'Con nous' },
          ],
          rows: [
            ['être', 'ser-', 'je serai', 'nous serons'],
            ['avoir', 'aur-', 'j’aurai', 'nous aurons'],
            ['aller', 'ir-', 'j’irai', 'nous irons'],
            ['faire', 'fer-', 'je ferai', 'nous ferons'],
            ['venir', 'viendr-', 'je viendrai', 'nous viendrons'],
            ['voir', 'verr-', 'je verrai', 'nous verrons'],
            ['pouvoir', 'pourr-', 'je pourrai', 'nous pourrons'],
            ['vouloir', 'voudr-', 'je voudrai', 'nous voudrons'],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe être au futur simple',
            es: 'El verbo être en futur simple',
          },
          visual: {
            kind: 'conjugation',
            verb: 'être',
            tense: 'futur simple',
            forms: [
              { pronoun: 'je', stem: 'ser', ending: 'ai' },
              { pronoun: 'tu', stem: 'ser', ending: 'as' },
              { pronoun: 'il', stem: 'ser', ending: 'a' },
              { pronoun: 'nous', stem: 'ser', ending: 'ons' },
              { pronoun: 'vous', stem: 'ser', ending: 'ez' },
              { pronoun: 'ils', stem: 'ser', ending: 'ont' },
            ],
          },
          caption: {
            fr: 'Le radical « ser- » ne change pas. Les terminaisons sont celles de tous les verbes.',
            es: 'La raíz « ser- » no cambia. Las terminaciones son las de todos los verbos.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Deux r pour voir et pouvoir',
            es: 'Dos r para voir y pouvoir',
          },
          body: {
            fr: '« Voir » et « pouvoir » prennent **deux r** au futur : je verrai, ils verront, tu pourras, nous pourrons.',
            es: '« Voir » y « pouvoir » llevan **dos r** en futuro: je verrai, ils verront, tu pourras, nous pourrons.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Retrouve les radicaux du futur',
            es: 'Encuentra las raíces del futuro',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'être',
              'avoir',
              'aller',
              'faire',
              'venir',
              'voir',
              'pouvoir',
              'vouloir',
            ],
            tenses: ['futur'],
          },
          caption: {
            fr: 'Pour chaque verbe, dis le radical avant de commencer : ser-, aur-, ir-…',
            es: 'Para cada verbo, di la raíz antes de empezar: ser-, aur-, ir-…',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-irons-verras',
            kind: 'cloze',
            prompt: {
              fr: 'Complète au futur simple avec aller, puis voir.',
              es: 'Completa en futur simple con aller y luego con voir.',
            },
            text: 'Demain, nous {1} à la plage et tu {2} les tortues.',
            gaps: [
              { id: '1', options: ['allerons', 'irons', 'allons'], answer: 1 },
              { id: '2', options: ['voiras', 'veras', 'verras'], answer: 2 },
            ],
            hint: {
              fr: 'Ces deux verbes ont un radical spécial au futur.',
              es: 'Estos dos verbos tienen una raíz especial en futuro.',
            },
            explanation: {
              fr: 'Aller a le radical « ir- » : nous irons. Voir a le radical « verr- », avec deux r : tu verras.',
              es: 'Aller tiene la raíz « ir- »: nous irons. Voir tiene la raíz « verr- », con dos r: tu verras.',
            },
          },
        },
      ],
    },
    {
      id: 'futur-simple-ou-futur-proche',
      title: {
        fr: 'Distinguer le futur simple et le futur proche',
        es: 'Distinguir el futur simple y el futur proche',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le français a une autre façon de parler de l’avenir : « Je vais partir. » C’est le **futur proche**. Il se forme avec le verbe **aller au présent**, suivi d’un **infinitif**.',
            es: 'El francés tiene otra manera de hablar del futuro: « Je vais partir. » Es el *futur proche* (**futuro próximo**). Se forma con el verbo **aller en presente**, seguido de un **infinitivo**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux façons de dire l’avenir',
            es: 'Dos maneras de decir el futuro',
          },
          headers: [
            { fr: 'Pour comparer', es: 'Para comparar' },
            'Futur proche',
            'Futur simple',
          ],
          rows: [
            [
              { fr: 'Formation', es: 'Formación' },
              {
                fr: 'aller au présent + infinitif',
                es: 'aller en presente + infinitivo',
              },
              {
                fr: 'radical + -ai, -as, -a, -ons, -ez, -ont',
                es: 'raíz + -ai, -as, -a, -ons, -ez, -ont',
              },
            ],
            [
              { fr: 'Exemple', es: 'Ejemplo' },
              'Nous allons manger.',
              'Nous mangerons à midi.',
            ],
            [
              { fr: 'Ce qu’il dit', es: 'Lo que dice' },
              {
                fr: 'ce qui arrive bientôt, ce qui est déjà décidé',
                es: 'lo que pasa pronto, lo que ya está decidido',
              },
              {
                fr: 'ce qui est plus lointain, une prévision, une promesse',
                es: 'lo que está más lejos, un pronóstico, una promesa',
              },
            ],
            [
              { fr: 'Où on le trouve', es: 'Dónde aparece' },
              {
                fr: 'surtout quand on parle',
                es: 'sobre todo al hablar',
              },
              {
                fr: 'à l’oral et beaucoup à l’écrit',
                es: 'al hablar y mucho por escrito',
              },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Passer du futur proche au futur simple',
            es: 'Pasar del futur proche al futur simple',
          },
          steps: [
            {
              text: {
                fr: 'La phrase de départ : « Je vais prendre le bus. » Le verbe qui porte le sens est à l’infinitif : prendre.',
                es: 'La frase de partida: « Je vais prendre le bus. » El verbo que lleva el significado está en infinitivo: prendre.',
              },
            },
            {
              text: {
                fr: 'J’enlève « vais ». Je garde le sujet : je.',
                es: 'Quito « vais ». Conservo el sujeto: je.',
              },
            },
            {
              text: {
                fr: 'Je conjugue « prendre » au futur simple. Le e final tombe : je prendrai.',
                es: 'Conjugo « prendre » en futur simple. La e final se cae: je prendrai.',
              },
            },
            {
              text: {
                fr: 'La phrase au futur simple : **Je prendrai le bus.**',
                es: 'La frase en futur simple: **Je prendrai le bus.**',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pas de « à » entre aller et l’infinitif',
            es: 'Ninguna « à » entre aller y el infinitivo',
          },
          body: {
            fr: 'L’infinitif suit le verbe aller sans préposition : je vais partir, nous allons jouer.\n\nSi tu parles espagnol, « voy a salir » se dit « je vais partir », sans « à ».',
            es: 'El infinitivo va después del verbo aller sin preposición: je vais partir, nous allons jouer.\n\nEn español se dice « voy **a** salir ». En francés esa « a » no existe: « je vais partir ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le verbe aller, au présent et au futur',
            es: 'El verbo aller, en presente y en futuro',
          },
          lab: {
            id: 'conjugator',
            verbs: ['aller'],
            tenses: ['present', 'futur'],
          },
          caption: {
            fr: 'Le présent d’aller sert à construire le futur proche. Son futur simple a un autre radical : j’irai.',
            es: 'El presente de aller sirve para construir el futur proche. Su futur simple tiene otra raíz: j’irai.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Deux conjugaisons qui attendent la sixième',
            es: 'Dos conjugaciones que esperan a la sixième',
          },
          body: {
            fr: 'Deux autres conjugaisons ressemblent au futur ou parlent de ce qui n’est pas encore fait : le **conditionnel présent** (« je chanterais », avec un s) et l’**impératif présent** (« chante », pour demander ou ordonner). Le programme les place en sixième.\n\nPour cette année, retiens que « je chanterai », sans s, est le futur.',
            es: 'Otras dos conjugaciones se parecen al futuro o hablan de lo que todavía no está hecho: el *conditionnel présent* (« je chanterais », con s) y el *impératif présent* (« chante », para pedir u ordenar). El programa las pone en *sixième* (primer año de colegio).\n\nPara este año, recuerda que « je chanterai », sin s, es el futuro.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-futur-proche',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase est au futur proche ?',
              es: '¿Qué frase está en futur proche?',
            },
            options: [
              { id: 'a', text: 'Elle chantera ce soir.' },
              { id: 'b', text: 'Elle va à l’école.' },
              { id: 'c', text: 'Elle va chanter.' },
              { id: 'd', text: 'Elle chante.' },
            ],
            answer: 'c',
            hint: {
              fr: 'Cherche le verbe aller au présent suivi d’un infinitif.',
              es: 'Busca el verbo aller en presente seguido de un infinitivo.',
            },
            explanation: {
              fr: '« Elle va chanter » : aller au présent + infinitif. Dans « elle va à l’école », aller n’est suivi d’aucun infinitif : c’est un présent.',
              es: '« Elle va chanter »: aller en presente + infinitivo. En « elle va à l’école », aller no va seguido de ningún infinitivo: es un presente.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Au futur simple, tous les verbes ont les mêmes terminaisons : **-ai, -as, -a, -ons, -ez, -ont**, toujours après un r.',
      es: 'En *futur simple*, todos los verbos tienen las mismas terminaciones: **-ai, -as, -a, -ons, -ez, -ont**, siempre después de una r.',
    },
    {
      fr: 'Pour la plupart des verbes en -er et en -ir, le radical est l’**infinitif** : je chanterai, je finirai. Les verbes en -re perdent leur e : je prendrai.',
      es: 'Para la mayoría de los verbos en -er y en -ir, la raíz es el **infinitivo**: je chanterai, je finirai. Los verbos en -re pierden su e: je prendrai.',
    },
    {
      fr: 'Le e de l’infinitif s’écrit même quand on ne l’entend pas : **je jouerai**, **nous crierons**, **il nettoiera**.',
      es: 'La e del infinitivo se escribe aunque no se oiga: **je jouerai**, **nous crierons**, **il nettoiera**.',
    },
    {
      fr: 'Huit radicaux s’apprennent par cœur : ser-, aur-, ir-, fer-, viendr-, verr-, pourr-, voudr-.',
      es: 'Ocho raíces se aprenden de memoria: ser-, aur-, ir-, fer-, viendr-, verr-, pourr-, voudr-.',
    },
    {
      fr: 'Le **futur proche** se forme avec aller au présent + infinitif : je vais partir.',
      es: 'El **futur proche** se forma con aller en presente + infinitivo: je vais partir.',
    },
  ],
  terms: [
    {
      term: { fr: 'futur simple', es: 'futur simple (futuro simple)' },
      definition: {
        fr: 'Le temps qui dit ce qui se passera plus tard, en un seul mot : je partirai.',
        es: 'El tiempo que dice lo que pasará más tarde, en una sola palabra: je partirai.',
      },
    },
    {
      term: { fr: 'futur proche', es: 'futur proche (futuro próximo)' },
      definition: {
        fr: 'Une façon de dire l’avenir avec aller au présent et un infinitif : je vais partir.',
        es: 'Una manera de decir el futuro con aller en presente y un infinitivo: je vais partir.',
      },
    },
    {
      term: { fr: 'infinitif', es: 'infinitif (infinitivo)' },
      definition: {
        fr: 'Le nom du verbe, celui du dictionnaire : chanter, finir, prendre.',
        es: 'El nombre del verbo, el del diccionario: chanter, finir, prendre.',
      },
    },
    {
      term: { fr: 'e muet', es: 'e muet (e muda)' },
      definition: {
        fr: 'Un e qu’on écrit mais qu’on ne prononce pas, comme dans « je jouerai ».',
        es: 'Una e que se escribe pero no se pronuncia, como en « je jouerai ».',
      },
    },
  ],
  practice: [
    {
      id: 'classer-temps',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque forme dans la bonne boîte.',
        es: 'Coloca cada forma en la caja correcta.',
      },
      categories: [
        { id: 'present', label: { fr: 'Présent', es: 'Presente' } },
        { id: 'simple', label: 'Futur simple' },
        { id: 'proche', label: 'Futur proche' },
      ],
      items: [
        { id: 'f1', text: 'tu chanteras', category: 'simple' },
        { id: 'f2', text: 'nous finissons', category: 'present' },
        { id: 'f3', text: 'ils iront', category: 'simple' },
        { id: 'f4', text: 'je vais partir', category: 'proche' },
        { id: 'f5', text: 'vous êtes', category: 'present' },
        { id: 'f6', text: 'elles vont dormir', category: 'proche' },
        { id: 'f7', text: 'il fera', category: 'simple' },
        { id: 'f8', text: 'tu prends', category: 'present' },
      ],
      hint: {
        fr: 'Deux mots dont un infinitif : futur proche. Un r juste avant la terminaison : futur simple.',
        es: 'Dos palabras, una de ellas un infinitivo: futur proche. Una r justo antes de la terminación: futur simple.',
      },
      explanation: {
        fr: 'Futur simple : chanteras, iront, fera. Futur proche : vais partir, vont dormir. Présent : finissons, êtes, prends.',
        es: 'Futur simple: chanteras, iront, fera. Futur proche: vais partir, vont dormir. Presente: finissons, êtes, prends.',
      },
    },
    {
      id: 'futur-porter',
      kind: 'choice',
      prompt: {
        fr: 'Mets le verbe au futur simple : « Demain, je (porter) le panier. »',
        es: 'Pon el verbo en futur simple: « Demain, je (porter) le panier. »',
      },
      options: [
        { id: 'a', text: 'porterais' },
        { id: 'b', text: 'portrai' },
        { id: 'c', text: 'porterait' },
        { id: 'd', text: 'porterai' },
      ],
      answer: 'd',
      hint: {
        fr: 'Infinitif entier, puis la terminaison de « je » au futur.',
        es: 'Infinitivo completo y luego la terminación de « je » en futuro.',
      },
      explanation: {
        fr: 'Porter + -ai : je porterai. Avec un s, « je porterais » est un conditionnel, que tu verras en sixième.',
        es: 'Porter + -ai: je porterai. Con s, « je porterais » es un conditionnel, que verás en sixième.',
      },
    },
    {
      id: 'relier-radicaux',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque infinitif à sa forme au futur.',
        es: 'Une cada infinitivo con su forma en futuro.',
      },
      pairs: [
        { id: 'p1', left: 'être', right: 'je serai' },
        { id: 'p2', left: 'avoir', right: 'j’aurai' },
        { id: 'p3', left: 'aller', right: 'j’irai' },
        { id: 'p4', left: 'faire', right: 'je ferai' },
        { id: 'p5', left: 'voir', right: 'je verrai' },
        { id: 'p6', left: 'venir', right: 'je viendrai' },
      ],
      hint: {
        fr: 'Récite les radicaux : ser-, aur-, ir-, fer-, verr-, viendr-.',
        es: 'Recita las raíces: ser-, aur-, ir-, fer-, verr-, viendr-.',
      },
      explanation: {
        fr: 'Être : je serai. Avoir : j’aurai. Aller : j’irai. Faire : je ferai. Voir : je verrai. Venir : je viendrai.',
        es: 'Être: je serai. Avoir: j’aurai. Aller: j’irai. Faire: je ferai. Voir: je verrai. Venir: je viendrai.',
      },
    },
    {
      id: 'completer-marche',
      kind: 'cloze',
      prompt: {
        fr: 'Complète au futur simple avec prendre, choisir et porter.',
        es: 'Completa en futur simple con prendre, choisir y porter.',
      },
      text: 'Samedi, nous {1} le bus. Tu {2} les mangues et Inès {3} le panier.',
      gaps: [
        {
          id: '1',
          options: ['prenderons', 'prendrons', 'prendons'],
          answer: 1,
        },
        {
          id: '2',
          options: ['choisiras', 'choisira', 'choisirat'],
          answer: 0,
        },
        { id: '3', options: ['portra', 'porterat', 'portera'], answer: 2 },
      ],
      hint: {
        fr: 'Pour chaque verbe : le radical, puis la terminaison de son sujet.',
        es: 'Para cada verbo: la raíz y luego la terminación de su sujeto.',
      },
      explanation: {
        fr: 'Nous prendrons (prendre perd son e final), tu choisiras (-as avec tu), Inès portera (-a avec elle, sans t).',
        es: 'Nous prendrons (prendre pierde su e final), tu choisiras (-as con tu), Inès portera (-a con elle, sin t).',
      },
    },
    {
      id: 'ecrire-pourront',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe « pouvoir » au futur simple avec « ils ».',
        es: 'Escribe el verbo « pouvoir » en futur simple con « ils ».',
      },
      answers: ['pourront', 'ils pourront'],
      hint: {
        fr: 'Le radical de pouvoir au futur a deux r.',
        es: 'La raíz de pouvoir en futuro tiene dos r.',
      },
      explanation: {
        fr: 'Radical « pourr- » + -ont : ils pourront.',
        es: 'Raíz « pourr- » + -ont: ils pourront.',
      },
    },
    {
      id: 'vrai-faux-jouerai',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « je jouerai », on écrit un e qu’on ne prononce pas.',
        es: 'En « je jouerai » se escribe una e que no se pronuncia.',
      },
      answer: true,
      hint: {
        fr: 'Quel est l’infinitif de ce verbe ?',
        es: '¿Cuál es el infinitivo de este verbo?',
      },
      explanation: {
        fr: 'Vrai. L’infinitif « jouer » reste entier au futur. On entend « jou-rai », on écrit « jouerai ».',
        es: 'Verdadero. El infinitivo « jouer » se queda completo en futuro. Se oye « jou-rai » y se escribe « jouerai ».',
      },
    },
    {
      id: 'formes-justes',
      kind: 'multi',
      prompt: {
        fr: 'Coche toutes les formes bien écrites au futur simple.',
        es: 'Marca todas las formas bien escritas en futur simple.',
      },
      options: [
        { id: 'a', text: 'nous crierons' },
        { id: 'b', text: 'nous crirons' },
        { id: 'c', text: 'tu verras' },
        { id: 'd', text: 'tu veras' },
        { id: 'e', text: 'il nettoiera' },
        { id: 'f', text: 'il nettoyera' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Retrouve l’infinitif ou le radical spécial de chaque verbe.',
        es: 'Busca el infinitivo o la raíz especial de cada verbo.',
      },
      explanation: {
        fr: 'Nous crierons garde le e de « crier ». Tu verras a deux r. Il nettoiera : y devient i devant le e qu’on n’entend pas.',
        es: 'Nous crierons conserva la e de « crier ». Tu verras lleva dos r. Il nettoiera: la y pasa a i delante de la e que no se oye.',
      },
    },
    {
      id: 'ordre-futur-proche',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour écrire une phrase au futur proche.',
        es: 'Ordena las palabras para escribir una frase en futur proche.',
      },
      items: [
        { id: 'a', text: 'Ce soir,' },
        { id: 'b', text: 'nous' },
        { id: 'c', text: 'allons' },
        { id: 'd', text: 'regarder' },
        { id: 'e', text: 'les étoiles.' },
      ],
      hint: {
        fr: 'Le sujet, puis aller au présent, puis l’infinitif.',
        es: 'El sujeto, luego aller en presente y luego el infinitivo.',
      },
      explanation: {
        fr: '« Ce soir, nous allons regarder les étoiles. » L’infinitif « regarder » suit directement « allons ».',
        es: '« Ce soir, nous allons regarder les étoiles. » El infinitivo « regarder » va justo después de « allons ».',
      },
    },
    {
      id: 'transformer-proche-simple',
      kind: 'choice',
      prompt: {
        fr: '« Elles vont venir demain. » Quelle phrase dit la même chose au futur simple ?',
        es: '« Elles vont venir demain. » ¿Qué frase dice lo mismo en futur simple?',
      },
      options: [
        { id: 'a', text: 'Elles viendront demain.' },
        { id: 'b', text: 'Elles veniront demain.' },
        { id: 'c', text: 'Elles viennent demain.' },
        { id: 'd', text: 'Elles viendrons demain.' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le verbe à conjuguer est l’infinitif de la phrase. Son radical au futur est spécial.',
        es: 'El verbo que hay que conjugar es el infinitivo de la frase. Su raíz en futuro es especial.',
      },
      explanation: {
        fr: 'Venir a le radical « viendr- ». Avec « elles », la terminaison est -ont : elles viendront.',
        es: 'Venir tiene la raíz « viendr- ». Con « elles », la terminación es -ont: elles viendront.',
      },
    },
    {
      id: 'bulletin-meteo',
      kind: 'cloze',
      prompt: {
        fr: 'Complète ce bulletin météo au futur simple.',
        es: 'Completa este pronóstico del tiempo en futur simple.',
      },
      text: 'Demain, le soleil {1} sur la côte. Il {2} chaud et les pêcheurs {3} sortir en mer.',
      gaps: [
        { id: '1', options: ['brille', 'brillera', 'brillait'], answer: 1 },
        { id: '2', options: ['fera', 'faira', 'ferra'], answer: 0 },
        { id: '3', options: ['pouront', 'pourrons', 'pourront'], answer: 2 },
      ],
      hint: {
        fr: 'Un bulletin météo annonce ce qui n’est pas encore arrivé. Pense aux radicaux de faire et de pouvoir.',
        es: 'Un pronóstico anuncia lo que todavía no ha pasado. Piensa en las raíces de faire y de pouvoir.',
      },
      explanation: {
        fr: 'Le soleil brillera (briller + -a). Il fera (radical fer-). Les pêcheurs pourront (radical pourr-, -ont avec ils).',
        es: 'Le soleil brillera (briller + -a). Il fera (raíz fer-). Les pêcheurs pourront (raíz pourr-, -ont con ils).',
      },
    },
    {
      id: 'probleme-nadia',
      kind: 'choice',
      prompt: {
        fr: 'Nadia écrit au futur simple ce qu’elle fera plus tard : « Dans dix ans, je ___ médecin et je ___ les enfants de mon village. » Quels verbes doit-elle écrire ?',
        es: 'Nadia escribe en futur simple lo que hará más adelante: « Dans dix ans, je ___ médecin et je ___ les enfants de mon village. » ¿Qué verbos debe escribir?',
      },
      options: [
        { id: 'a', text: 'serais … soignerais' },
        { id: 'b', text: 'sera … soignera' },
        { id: 'c', text: 'serai … soignerai' },
        { id: 'd', text: 'suis … soigne' },
      ],
      answer: 'c',
      hint: {
        fr: 'Le sujet est « je ». Quelle est sa terminaison au futur ?',
        es: 'El sujeto es « je ». ¿Cuál es su terminación en futuro?',
      },
      explanation: {
        fr: 'Avec « je », le futur finit par -ai : je serai, je soignerai. « Sera » et « soignera » vont avec « elle ».',
        es: 'Con « je », el futuro termina en -ai: je serai, je soignerai. « Sera » y « soignera » van con « elle ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-terminaisons',
      kind: 'choice',
      prompt: {
        fr: 'Quelles sont les terminaisons du futur simple ?',
        es: '¿Cuáles son las terminaciones del futur simple?',
      },
      options: [
        { id: 'a', text: '-ais, -ais, -ait, -ions, -iez, -aient' },
        { id: 'b', text: '-ai, -as, -a, -ons, -ez, -ont' },
        { id: 'c', text: '-e, -es, -e, -ons, -ez, -ent' },
        { id: 'd', text: '-ai, -as, -a, -âmes, -âtes, -èrent' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Au futur : -ai, -as, -a, -ons, -ez, -ont. La série a est celle de l’imparfait, la c celle du présent des verbes en -er, la d celle du passé simple.',
        es: 'En futuro: -ai, -as, -a, -ons, -ez, -ont. La serie a es la del imparfait, la c la del presente de los verbos en -er y la d la del passé simple.',
      },
    },
    {
      id: 'quiz-etre',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe « être » au futur simple avec « vous ».',
        es: 'Escribe el verbo « être » en futur simple con « vous ».',
      },
      answers: ['serez', 'vous serez'],
      explanation: {
        fr: 'Radical « ser- » + -ez : vous serez.',
        es: 'Raíz « ser- » + -ez: vous serez.',
      },
    },
    {
      id: 'quiz-sixieme',
      kind: 'cloze',
      prompt: {
        fr: 'Complète au futur simple avec être, puis avoir.',
        es: 'Completa en futur simple con être y luego con avoir.',
      },
      text: 'L’an prochain, tu {1} en sixième et tu {2} de nouveaux professeurs.',
      gaps: [
        { id: '1', options: ['sera', 'seras', 'serras'], answer: 1 },
        { id: '2', options: ['auras', 'aura', 'aurras'], answer: 0 },
      ],
      explanation: {
        fr: 'Tu seras (ser- + -as), tu auras (aur- + -as). Un seul r dans ces deux radicaux.',
        es: 'Tu seras (ser- + -as), tu auras (aur- + -as). Una sola r en estas dos raíces.',
      },
    },
    {
      id: 'quiz-oublier',
      kind: 'choice',
      prompt: {
        fr: 'Quelle forme du verbe oublier est bien écrite au futur simple ?',
        es: '¿Qué forma del verbo oublier está bien escrita en futur simple?',
      },
      options: [
        { id: 'a', text: 'nous oublirons' },
        { id: 'b', text: 'nous oublions' },
        { id: 'c', text: 'nous oublierons' },
        { id: 'd', text: 'nous oublierions' },
      ],
      answer: 'c',
      explanation: {
        fr: 'Oublier + -ons : nous oublierons. Le e de l’infinitif s’écrit même si on ne l’entend pas. « Nous oublions » est le présent.',
        es: 'Oublier + -ons: nous oublierons. La e del infinitivo se escribe aunque no se oiga. « Nous oublions » es el presente.',
      },
    },
    {
      id: 'quiz-vais-manger',
      kind: 'truefalse',
      prompt: {
        fr: '« Je vais manger » est au futur simple.',
        es: '« Je vais manger » está en futur simple.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Aller au présent + infinitif : c’est le futur proche. Au futur simple, on écrit « je mangerai ».',
        es: 'Falso. Aller en presente + infinitivo: es el futur proche. En futur simple se escribe « je mangerai ».',
      },
    },
    {
      id: 'quiz-relier',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque forme à son infinitif.',
        es: 'Une cada forma con su infinitivo.',
      },
      pairs: [
        { id: 'p1', left: 'ils viendront', right: 'venir' },
        { id: 'p2', left: 'ils voudront', right: 'vouloir' },
        { id: 'p3', left: 'ils verront', right: 'voir' },
        { id: 'p4', left: 'ils feront', right: 'faire' },
        { id: 'p5', left: 'ils pourront', right: 'pouvoir' },
      ],
      explanation: {
        fr: 'Viendr- vient de venir, voudr- de vouloir, verr- de voir, fer- de faire, pourr- de pouvoir.',
        es: 'Viendr- viene de venir, voudr- de vouloir, verr- de voir, fer- de faire, pourr- de pouvoir.',
      },
    },
    {
      id: 'quiz-finiront',
      kind: 'choice',
      prompt: {
        fr: 'Mets le verbe au futur simple : « Elles (finir) leur dessin ce soir. »',
        es: 'Pon el verbo en futur simple: « Elles (finir) leur dessin ce soir. »',
      },
      options: [
        { id: 'a', text: 'finirons' },
        { id: 'b', text: 'finiront' },
        { id: 'c', text: 'finisseront' },
        { id: 'd', text: 'finirent' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Finir + -ont : elles finiront. « Finirons » va avec « nous ». « Finirent » est un passé simple.',
        es: 'Finir + -ont: elles finiront. « Finirons » va con « nous ». « Finirent » es un passé simple.',
      },
    },
    {
      id: 'quiz-allons-partir',
      kind: 'choice',
      prompt: {
        fr: 'Complète au futur proche : « Nous ___ partir dans cinq minutes. »',
        es: 'Completa en futur proche: « Nous ___ partir dans cinq minutes. »',
      },
      options: [
        { id: 'a', text: 'irons' },
        { id: 'b', text: 'allons à' },
        { id: 'c', text: 'allons' },
        { id: 'd', text: 'sommes' },
      ],
      answer: 'c',
      explanation: {
        fr: 'Futur proche : aller au présent + infinitif, sans « à » entre les deux. Nous allons partir.',
        es: 'Futur proche: aller en presente + infinitivo, sin « à » entre los dos. Nous allons partir.',
      },
    },
  ],
  flashcards: [
    {
      id: 'terminaisons-futur',
      front: {
        fr: 'Quelles sont les terminaisons du futur simple ?',
        es: '¿Cuáles son las terminaciones del futur simple?',
      },
      back: '-ai, -as, -a, -ons, -ez, -ont',
    },
    {
      id: 'former-futur',
      front: {
        fr: 'Comment forme-t-on le futur d’un verbe en -er ou en -ir ?',
        es: '¿Cómo se forma el futuro de un verbo en -er o en -ir?',
      },
      back: {
        fr: 'Infinitif + terminaison : je chanterai, je finirai.',
        es: 'Infinitivo + terminación: je chanterai, je finirai.',
      },
    },
    {
      id: 'etre-avoir-aller-futur',
      front: {
        fr: 'Être, avoir, aller au futur avec « je » ?',
        es: '¿Être, avoir y aller en futuro con « je »?',
      },
      back: 'je serai, j’aurai, j’irai',
    },
    {
      id: 'cinq-radicaux-futur',
      front: {
        fr: 'Faire, venir, voir, pouvoir, vouloir au futur avec « je » ?',
        es: '¿Faire, venir, voir, pouvoir y vouloir en futuro con « je »?',
      },
      back: 'je ferai, je viendrai, je verrai, je pourrai, je voudrai',
    },
    {
      id: 'jouerons',
      front: {
        fr: 'Comment écrit-on « jouer » au futur avec « nous » ?',
        es: '¿Cómo se escribe « jouer » en futuro con « nous »?',
      },
      back: {
        fr: 'Nous jouerons : le e de l’infinitif reste, même si on ne l’entend pas.',
        es: 'Nous jouerons: la e del infinitivo se queda, aunque no se oiga.',
      },
    },
    {
      id: 'futur-proche',
      front: {
        fr: 'Comment forme-t-on le futur proche ?',
        es: '¿Cómo se forma el futur proche?',
      },
      back: {
        fr: 'Aller au présent + infinitif : je vais partir.',
        es: 'Aller en presente + infinitivo: je vais partir.',
      },
    },
  ],
}
