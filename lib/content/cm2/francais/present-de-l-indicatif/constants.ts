import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_PRESENT_DE_L_INDICATIF: Lesson = {
  slug: 'present-de-l-indicatif',
  title: {
    fr: 'Conjuguer au présent de l’indicatif',
    es: 'Conjugar en presente de indicativo',
  },
  summary: {
    fr: 'Un verbe conjugué a un radical et une terminaison. Tu vas revoir les trois séries de terminaisons du présent, dix verbes très fréquents et les verbes en -cer, -ger, -yer.',
    es: 'Un verbo conjugado tiene una raíz y una terminación. Vas a repasar las tres series de terminaciones del presente en francés, diez verbos muy frecuentes y los verbos en -cer, -ger, -yer.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais séparer le radical et la terminaison d’un verbe conjugué.',
      es: 'Sé separar la raíz y la terminación de un verbo conjugado.',
    },
    {
      fr: 'Je sais choisir la terminaison du présent d’après le groupe du verbe et son sujet.',
      es: 'Sé elegir la terminación del presente según el grupo del verbo y su sujeto.',
    },
    {
      fr: 'Je sais conjuguer au présent être, avoir, aller, faire, dire, pouvoir, vouloir, venir, prendre et voir.',
      es: 'Sé conjugar en presente être, avoir, aller, faire, dire, pouvoir, vouloir, venir, prendre y voir.',
    },
    {
      fr: 'Je sais écrire les formes particulières des verbes en -cer, -ger et -yer.',
      es: 'Sé escribir las formas particulares de los verbos en -cer, -ger y -yer.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'radical-et-terminaison',
      title: {
        fr: 'Couper un verbe en deux : radical et terminaison',
        es: 'Cortar un verbo en dos: raíz y terminación',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Aminata raconte le match à sa grand-mère au téléphone : « Je regarde le terrain. Les joueurs entrent. Nous attendons le coup d’envoi. » Tout se passe pendant qu’elle parle. Ses verbes sont au **présent de l’indicatif**.\n\nObserve le verbe « regarder ». Une partie ne change pas : **regard-**. C’est le **radical**, il porte le sens du verbe. La fin change avec le sujet : « je regarde », « nous regardons », « ils regardent ». Cette fin est la **terminaison**.',
            es: 'Aminata le cuenta el partido a su abuela por teléfono: « Je regarde le terrain. Les joueurs entrent. Nous attendons le coup d’envoi. » Todo pasa mientras ella habla. Sus verbos están en *présent de l’indicatif* (**presente de indicativo**).\n\nObserva el verbo « regarder » (mirar). Una parte no cambia: **regard-**. Es el *radical* (**raíz**) y lleva el significado del verbo. El final cambia con el sujeto: « je regarde », « nous regardons », « ils regardent ». Ese final es la *terminaison* (**terminación**).',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe regarder au présent',
            es: 'El verbo regarder en presente',
          },
          visual: {
            kind: 'conjugation',
            verb: 'regarder',
            tense: { fr: 'présent', es: 'présent (presente)' },
            forms: [
              { pronoun: 'je', stem: 'regard', ending: 'e' },
              { pronoun: 'tu', stem: 'regard', ending: 'es' },
              { pronoun: 'il', stem: 'regard', ending: 'e' },
              { pronoun: 'nous', stem: 'regard', ending: 'ons' },
              { pronoun: 'vous', stem: 'regard', ending: 'ez' },
              { pronoun: 'ils', stem: 'regard', ending: 'ent' },
            ],
          },
          caption: {
            fr: 'Le radical reste le même sur les six lignes. Seule la terminaison change.',
            es: 'La raíz es la misma en las seis líneas. Solo cambia la terminación.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce que dit le présent',
            es: 'Lo que dice el presente',
          },
          body: {
            fr: 'Le présent dit ce qui se passe **maintenant** : « Il pleut. » Il dit aussi une **habitude** : « Je me lève à six heures. » Il dit enfin ce qui est **toujours vrai** : « La Terre tourne autour du Soleil. »',
            es: 'El presente dice lo que pasa **ahora**: « Il pleut. » (Llueve.) También dice una **costumbre**: « Je me lève à six heures. » (Me levanto a las seis.) Y dice lo que **siempre es verdad**: « La Terre tourne autour du Soleil. »',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-radical',
            kind: 'choice',
            prompt: {
              fr: 'Dans « nous dansons », quel est le radical ?',
              es: 'En « nous dansons », ¿cuál es la raíz?',
            },
            options: [
              { id: 'a', text: 'dans-' },
              { id: 'b', text: 'danson-' },
              { id: 'c', text: '-ons' },
              { id: 'd', text: 'nous' },
            ],
            answer: 'a',
            hint: {
              fr: 'Conjugue le verbe avec « je » puis avec « vous ». Quelle partie reste la même ?',
              es: 'Conjuga el verbo con « je » y luego con « vous ». ¿Qué parte queda igual?',
            },
            explanation: {
              fr: 'Je danse, vous dansez, nous dansons : la partie qui ne change pas est « dans- ». La terminaison est « -ons ».',
              es: 'Je danse, vous dansez, nous dansons: la parte que no cambia es « dans- ». La terminación es « -ons ».',
            },
          },
        },
      ],
    },
    {
      id: 'trois-series-de-terminaisons',
      title: {
        fr: 'Choisir parmi trois séries de terminaisons',
        es: 'Elegir entre tres series de terminaciones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour écrire la terminaison, tu as besoin de deux informations : l’**infinitif** du verbe, c’est-à-dire son nom dans le dictionnaire, et son **sujet**. L’infinitif te donne le groupe du verbe. Chaque groupe a sa série de terminaisons.',
            es: 'Para escribir la terminación necesitas dos datos: el *infinitif* (**infinitivo**) del verbo, es decir, su nombre en el diccionario, y su **sujeto**. El infinitivo te da el grupo del verbo. Cada grupo tiene su serie de terminaciones.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**1er groupe**, les verbes en -er comme « chanter » : -e, -es, -e, -ons, -ez, -ent.',
              es: '**1.er grupo**, los verbos en -er como « chanter »: -e, -es, -e, -ons, -ez, -ent.',
            },
            {
              fr: '**2e groupe**, les verbes en -ir qui font -issons avec « nous », comme « finir » : -is, -is, -it, -issons, -issez, -issent.',
              es: '**2.º grupo**, los verbos en -ir que hacen -issons con « nous », como « finir »: -is, -is, -it, -issons, -issez, -issent.',
            },
            {
              fr: '**3e groupe**, tous les autres verbes, comme « partir » : le plus souvent -s, -s, -t, -ons, -ez, -ent.',
              es: '**3.er grupo**, todos los demás verbos, como « partir »: casi siempre -s, -s, -t, -ons, -ez, -ent.',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un verbe de chaque groupe au présent',
            es: 'Un verbo de cada grupo en presente',
          },
          headers: [
            { fr: 'Sujet', es: 'Sujeto' },
            'chanter',
            'finir',
            'partir',
          ],
          rows: [
            ['je', 'chante', 'finis', 'pars'],
            ['tu', 'chantes', 'finis', 'pars'],
            ['il, elle, on', 'chante', 'finit', 'part'],
            ['nous', 'chantons', 'finissons', 'partons'],
            ['vous', 'chantez', 'finissez', 'partez'],
            ['ils, elles', 'chantent', 'finissent', 'partent'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des lettres qu’on n’entend pas',
            es: 'Letras que no se oyen',
          },
          body: {
            fr: '« Je chante », « tu chantes », « ils chantent » : à l’oral, ces trois formes sont pareilles. Le -s de « tu » et le -ent de « ils » ne s’entendent pas. Avant d’écrire la terminaison, cherche le sujet.',
            es: '« Je chante », « tu chantes », « ils chantent »: al hablar, estas tres formas suenan igual. La -s de « tu » y el -ent de « ils » no se oyen. En español cada terminación se oye (canto, cantas, cantan). En francés, antes de escribir la terminación, busca el sujeto.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Deux cas à part dans le 3e groupe',
            es: 'Dos casos aparte en el 3.er grupo',
          },
          body: {
            fr: '« Pouvoir » et « vouloir » prennent un **-x** avec « je » et « tu » : je peux, tu peux, je veux, tu veux.\n\nLes verbes en -dre comme « prendre » gardent leur **d** : je prends, tu prends, il prend.',
            es: '« Pouvoir » y « vouloir » llevan una **-x** con « je » y « tu »: je peux, tu peux, je veux, tu veux.\n\nLos verbos en -dre como « prendre » conservan su **d**: je prends, tu prends, il prend.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Conjugue un verbe de chaque groupe',
            es: 'Conjuga un verbo de cada grupo',
          },
          lab: {
            id: 'conjugator',
            verbs: ['chanter', 'finir', 'partir', 'pouvoir', 'vouloir'],
            tenses: ['present'],
          },
          caption: {
            fr: 'Choisis un verbe, puis écris chaque forme. Compare les terminaisons d’un verbe à l’autre.',
            es: 'Elige un verbo y escribe cada forma. Compara las terminaciones de un verbo a otro.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-terminaisons',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne forme du verbe.',
              es: 'Elige la forma correcta del verbo.',
            },
            text: 'Tu {1} la porte. Les élèves {2} leur travail.',
            gaps: [
              { id: '1', options: ['ferme', 'fermes', 'ferment'], answer: 1 },
              {
                id: '2',
                options: ['finissent', 'finit', 'finisses'],
                answer: 0,
              },
            ],
            hint: {
              fr: 'Trouve le sujet de chaque verbe, puis son groupe.',
              es: 'Busca el sujeto de cada verbo y luego su grupo.',
            },
            explanation: {
              fr: '« Fermer » est du 1er groupe : avec « tu », la terminaison est -es. « Finir » est du 2e groupe : avec « les élèves » (ils), la terminaison est -issent.',
              es: '« Fermer » es del 1.er grupo: con « tu », la terminación es -es. « Finir » es del 2.º grupo: con « les élèves » (ils), la terminación es -issent.',
            },
          },
        },
      ],
    },
    {
      id: 'verbes-frequents',
      title: {
        fr: 'Apprendre dix verbes très fréquents',
        es: 'Aprender diez verbos muy frecuentes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dix verbes reviennent tout le temps quand tu parles et quand tu écris : être, avoir, aller, faire, dire, pouvoir, vouloir, venir, prendre, voir. Leur radical change d’une personne à l’autre. Apprends-les par cœur, à voix haute, puis vérifie par écrit.',
            es: 'Diez verbos aparecen todo el tiempo cuando hablas y cuando escribes en francés: être (ser o estar), avoir (tener o haber), aller (ir), faire (hacer), dire (decir), pouvoir (poder), vouloir (querer), venir (venir), prendre (tomar), voir (ver). Su raíz cambia de una persona a otra. Apréndelos de memoria, en voz alta, y luego comprueba por escrito.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Être, avoir, aller, pouvoir et vouloir au présent',
            es: 'Être, avoir, aller, pouvoir y vouloir en presente',
          },
          headers: [
            { fr: 'Sujet', es: 'Sujeto' },
            'être',
            'avoir',
            'aller',
            'pouvoir',
            'vouloir',
          ],
          rows: [
            ['je, j’', 'suis', 'ai', 'vais', 'peux', 'veux'],
            ['tu', 'es', 'as', 'vas', 'peux', 'veux'],
            ['il, elle, on', 'est', 'a', 'va', 'peut', 'veut'],
            ['nous', 'sommes', 'avons', 'allons', 'pouvons', 'voulons'],
            ['vous', 'êtes', 'avez', 'allez', 'pouvez', 'voulez'],
            ['ils, elles', 'sont', 'ont', 'vont', 'peuvent', 'veulent'],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Faire, dire, venir, prendre et voir au présent',
            es: 'Faire, dire, venir, prendre y voir en presente',
          },
          headers: [
            { fr: 'Sujet', es: 'Sujeto' },
            'faire',
            'dire',
            'venir',
            'prendre',
            'voir',
          ],
          rows: [
            ['je', 'fais', 'dis', 'viens', 'prends', 'vois'],
            ['tu', 'fais', 'dis', 'viens', 'prends', 'vois'],
            ['il, elle, on', 'fait', 'dit', 'vient', 'prend', 'voit'],
            ['nous', 'faisons', 'disons', 'venons', 'prenons', 'voyons'],
            ['vous', 'faites', 'dites', 'venez', 'prenez', 'voyez'],
            ['ils, elles', 'font', 'disent', 'viennent', 'prennent', 'voient'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Trois « vous » qui ne finissent pas par -ez',
            es: 'Tres « vous » que no terminan en -ez',
          },
          body: {
            fr: 'Avec « vous », presque tous les verbes finissent par -ez. Trois verbes font autrement : **vous êtes**, **vous faites**, **vous dites**. Les formes « vous faisez » et « vous disez » n’existent pas.',
            es: 'Con « vous », casi todos los verbos terminan en -ez. Tres verbos hacen otra cosa: **vous êtes**, **vous faites**, **vous dites**. Las formas « vous faisez » y « vous disez » no existen.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Entraîne-toi sur les verbes fréquents',
            es: 'Practica con los verbos frecuentes',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'être',
              'avoir',
              'aller',
              'faire',
              'dire',
              'venir',
              'prendre',
              'voir',
            ],
            tenses: ['present'],
          },
          caption: {
            fr: 'Dis la forme à voix haute avant de l’écrire.',
            es: 'Di la forma en voz alta antes de escribirla.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-vous-faites',
            kind: 'choice',
            prompt: {
              fr: 'Complète avec le verbe faire : « Vous ___ un gâteau pour la fête. »',
              es: 'Completa con el verbo faire: « Vous ___ un gâteau pour la fête. »',
            },
            options: [
              { id: 'a', text: 'faisez' },
              { id: 'b', text: 'faites' },
              { id: 'c', text: 'faîtes' },
              { id: 'd', text: 'faitez' },
            ],
            answer: 'b',
            hint: {
              fr: 'C’est l’un des trois verbes qui ne prennent pas -ez avec « vous ».',
              es: 'Es uno de los tres verbos que no llevan -ez con « vous ».',
            },
            explanation: {
              fr: 'On écrit « vous faites », sans accent circonflexe. « Faisez » n’existe pas.',
              es: 'Se escribe « vous faites », sin acento circunflejo. « Faisez » no existe.',
            },
          },
        },
      ],
    },
    {
      id: 'verbes-en-cer-ger-yer',
      title: {
        fr: 'Changer une lettre : les verbes en -cer, -ger, -yer',
        es: 'Cambiar una letra: los verbos en -cer, -ger, -yer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quelques verbes en -er changent une lettre de leur radical à certaines personnes. Leurs terminaisons restent celles du 1er groupe.',
            es: 'Algunos verbos en -er cambian una letra de su raíz en ciertas personas. Sus terminaciones siguen siendo las del 1.er grupo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Pourquoi écrit-on « nous mangeons » ?',
            es: '¿Por qué se escribe « nous mangeons »?',
          },
          steps: [
            {
              text: {
                fr: 'Devant a et o, la lettre g se prononce comme dans « gare » ou « gomme ».',
                es: 'Delante de a y de o, la letra g suena como en « gare » o « gomme » (como la g de « gato »).',
              },
            },
            {
              text: {
                fr: 'Si on écrivait « nous mangons », on lirait le g comme dans « gomme ». Ce ne serait plus le son de « manger ».',
                es: 'Si se escribiera « nous mangons », la g se leería como en « gomme ». Ya no sería el sonido de « manger ».',
              },
            },
            {
              text: {
                fr: 'On ajoute donc un **e** après le g : **nous mangeons**.',
                es: 'Por eso se añade una **e** después de la g: **nous mangeons**.',
              },
            },
            {
              text: {
                fr: 'Même raisonnement pour « lancer ». Devant o, le c se lirait comme dans « col ». On lui met une **cédille** : **nous lançons**.',
                es: 'El mismo razonamiento vale para « lancer ». Delante de o, la c se leería como en « col ». Se le pone una *cédille* (**cedilla**): **nous lançons**.',
              },
            },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**-cer** : c devient ç devant o. Je lance, nous lançons.',
              es: '**-cer**: la c pasa a ç delante de o. Je lance, nous lançons.',
            },
            {
              fr: '**-ger** : on ajoute un e après le g devant o. Je nage, nous nageons.',
              es: '**-ger**: se añade una e después de la g delante de o. Je nage, nous nageons.',
            },
            {
              fr: '**-yer** : y devient i devant un e qu’on n’entend pas. Je nettoie, ils nettoient, mais nous nettoyons. Pour « payer », « je paie » et « je paye » sont justes tous les deux.',
              es: '**-yer**: la y pasa a i delante de una e que no se oye. Je nettoie, ils nettoient, pero nous nettoyons. Para « payer », « je paie » y « je paye » son correctas las dos.',
            },
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe nettoyer au présent',
            es: 'El verbo nettoyer en presente',
          },
          visual: {
            kind: 'conjugation',
            verb: 'nettoyer',
            tense: { fr: 'présent', es: 'présent (presente)' },
            forms: [
              { pronoun: 'je', stem: 'nettoi', ending: 'e' },
              { pronoun: 'tu', stem: 'nettoi', ending: 'es' },
              { pronoun: 'il', stem: 'nettoi', ending: 'e' },
              { pronoun: 'nous', stem: 'nettoy', ending: 'ons' },
              { pronoun: 'vous', stem: 'nettoy', ending: 'ez' },
              { pronoun: 'ils', stem: 'nettoi', ending: 'ent' },
            ],
          },
          caption: {
            fr: 'Le y reste devant -ons et -ez, que l’on entend. Il devient i devant -e, -es, -ent.',
            es: 'La y se queda delante de -ons y -ez, que se oyen. Pasa a i delante de -e, -es, -ent.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Appeler et jeter doublent une consonne',
            es: 'Appeler y jeter duplican una consonante',
          },
          body: {
            fr: '« Appeler » prend deux l devant un e qu’on n’entend pas : j’appelle, tu appelles, il appelle, ils appellent. Avec « nous » et « vous », un seul l : nous appelons, vous appelez.\n\n« Jeter » fait de même avec son t : je jette, ils jettent, mais nous jetons.',
            es: '« Appeler » (llamar) lleva dos l delante de una e que no se oye: j’appelle, tu appelles, il appelle, ils appellent. Con « nous » y « vous », una sola l: nous appelons, vous appelez.\n\n« Jeter » (tirar) hace lo mismo con su t: je jette, ils jettent, pero nous jetons.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Surveille la lettre qui change',
            es: 'Vigila la letra que cambia',
          },
          lab: {
            id: 'conjugator',
            verbs: ['lancer', 'manger', 'nettoyer'],
            tenses: ['present'],
          },
          caption: {
            fr: 'Regarde bien la ligne de « nous » pour lancer et manger, et les lignes de « je », « tu », « il », « ils » pour nettoyer.',
            es: 'Fíjate en la línea de « nous » para lancer y manger, y en las líneas de « je », « tu », « il », « ils » para nettoyer.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-plongeons',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Écris le verbe « plonger » au présent avec « nous ».',
              es: 'Escribe el verbo « plonger » en presente con « nous ».',
            },
            answers: ['plongeons', 'nous plongeons'],
            hint: {
              fr: 'C’est un verbe en -ger, comme « manger ».',
              es: 'Es un verbo en -ger, como « manger ».',
            },
            explanation: {
              fr: 'Nous plongeons : on garde un e après le g pour qu’il se prononce comme dans « plonger ».',
              es: 'Nous plongeons: se conserva una e después de la g para que suene como en « plonger ».',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un verbe conjugué a un **radical**, qui porte le sens, et une **terminaison**, qui change avec le sujet et le temps.',
      es: 'Un verbo conjugado tiene una **raíz**, que lleva el significado, y una **terminación**, que cambia con el sujeto y el tiempo.',
    },
    {
      fr: 'Au présent, les verbes en -er prennent **-e, -es, -e, -ons, -ez, -ent** ; les verbes comme « finir » prennent **-is, -is, -it, -issons, -issez, -issent**.',
      es: 'En presente, los verbos en -er llevan **-e, -es, -e, -ons, -ez, -ent**; los verbos como « finir » llevan **-is, -is, -it, -issons, -issez, -issent**.',
    },
    {
      fr: 'Les autres verbes prennent souvent **-s, -s, -t, -ons, -ez, -ent**. Les dix verbes très fréquents de la leçon s’apprennent par cœur : vous êtes, vous faites, vous dites.',
      es: 'Los demás verbos llevan casi siempre **-s, -s, -t, -ons, -ez, -ent**. Los diez verbos muy frecuentes de la lección se aprenden de memoria: vous êtes, vous faites, vous dites.',
    },
    {
      fr: 'Dans les verbes en -cer, -ger et -yer, une lettre du radical change : **nous lançons**, **nous mangeons**, **il nettoie**.',
      es: 'En los verbos en -cer, -ger y -yer cambia una letra de la raíz: **nous lançons**, **nous mangeons**, **il nettoie**.',
    },
    {
      fr: 'Beaucoup de terminaisons ne s’entendent pas. Pour les écrire, cherche d’abord le sujet.',
      es: 'Muchas terminaciones no se oyen. Para escribirlas, busca primero el sujeto.',
    },
  ],
  terms: [
    {
      term: { fr: 'infinitif', es: 'infinitif (infinitivo)' },
      definition: {
        fr: 'Le nom du verbe, tel qu’on le trouve dans le dictionnaire : chanter, finir, prendre.',
        es: 'El nombre del verbo, tal como aparece en el diccionario: chanter, finir, prendre.',
      },
    },
    {
      term: { fr: 'radical', es: 'radical (raíz)' },
      definition: {
        fr: 'La partie du verbe qui porte son sens : chant- dans « nous chantons ».',
        es: 'La parte del verbo que lleva su significado: chant- en « nous chantons ».',
      },
    },
    {
      term: { fr: 'terminaison', es: 'terminaison (terminación)' },
      definition: {
        fr: 'La fin du verbe, qui change avec le sujet et le temps : -ons dans « nous chantons ».',
        es: 'El final del verbo, que cambia con el sujeto y el tiempo: -ons en « nous chantons ».',
      },
    },
    {
      term: {
        fr: 'présent de l’indicatif',
        es: 'présent de l’indicatif (presente de indicativo)',
      },
      definition: {
        fr: 'Le temps qui dit ce qui se passe maintenant, une habitude ou ce qui est toujours vrai.',
        es: 'El tiempo que dice lo que pasa ahora, una costumbre o lo que siempre es verdad.',
      },
    },
    {
      term: { fr: 'groupe', es: 'groupe (grupo de verbos)' },
      definition: {
        fr: 'Une famille de verbes qui se conjuguent de la même façon. Il y en a trois.',
        es: 'Una familia de verbos que se conjugan de la misma manera. Hay tres.',
      },
    },
  ],
  practice: [
    {
      id: 'classer-groupes',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque verbe dans son groupe.',
        es: 'Coloca cada verbo en su grupo.',
      },
      categories: [
        { id: 'g1', label: { fr: '1er groupe', es: '1.er grupo' } },
        { id: 'g2', label: { fr: '2e groupe', es: '2.º grupo' } },
        { id: 'g3', label: { fr: '3e groupe', es: '3.er grupo' } },
      ],
      items: [
        { id: 'v1', text: 'jouer', category: 'g1' },
        { id: 'v2', text: 'grandir', category: 'g2' },
        { id: 'v3', text: 'prendre', category: 'g3' },
        { id: 'v4', text: 'choisir', category: 'g2' },
        { id: 'v5', text: 'partir', category: 'g3' },
        { id: 'v6', text: 'nettoyer', category: 'g1' },
        { id: 'v7', text: 'voir', category: 'g3' },
        { id: 'v8', text: 'réussir', category: 'g2' },
      ],
      hint: {
        fr: 'Pour un verbe en -ir, dis-le avec « nous ». Entends-tu -issons ?',
        es: 'Para un verbo en -ir, dilo con « nous ». ¿Oyes -issons?',
      },
      explanation: {
        fr: 'Nous grandissons, nous choisissons, nous réussissons : 2e groupe. Nous partons, sans -iss- : « partir » est du 3e groupe, comme « prendre » et « voir ».',
        es: 'Nous grandissons, nous choisissons, nous réussissons: 2.º grupo. Nous partons, sin -iss-: « partir » es del 3.er grupo, como « prendre » y « voir ».',
      },
    },
    {
      id: 'trouver-terminaison',
      kind: 'choice',
      prompt: {
        fr: 'Dans « vous dessinez », quelle est la terminaison ?',
        es: 'En « vous dessinez », ¿cuál es la terminación?',
      },
      options: [
        { id: 'a', text: '-ez' },
        { id: 'b', text: '-z' },
        { id: 'c', text: '-inez' },
        { id: 'd', text: 'dessin-' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compare avec « je dessine » et « nous dessinons ». Qu’est-ce qui change ?',
        es: 'Compara con « je dessine » y « nous dessinons ». ¿Qué cambia?',
      },
      explanation: {
        fr: 'Le radical « dessin- » ne change pas. Avec « vous », la terminaison du 1er groupe est -ez.',
        es: 'La raíz « dessin- » no cambia. Con « vous », la terminación del 1.er grupo es -ez.',
      },
    },
    {
      id: 'relier-sujets',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque sujet à la forme qui lui convient.',
        es: 'Une cada sujeto con la forma que le corresponde.',
      },
      pairs: [
        { id: 'p1', left: 'je', right: 'vais' },
        { id: 'p2', left: 'tu', right: 'es' },
        { id: 'p3', left: 'il', right: 'prend' },
        { id: 'p4', left: 'nous', right: 'sommes' },
        { id: 'p5', left: 'vous', right: 'dites' },
        { id: 'p6', left: 'elles', right: 'viennent' },
      ],
      hint: {
        fr: 'Commence par les formes que tu connais bien, comme « sommes » et « dites ».',
        es: 'Empieza por las formas que conoces bien, como « sommes » y « dites ».',
      },
      explanation: {
        fr: 'Je vais (aller), tu es (être), il prend (prendre), nous sommes (être), vous dites (dire), elles viennent (venir).',
        es: 'Je vais (aller), tu es (être), il prend (prendre), nous sommes (être), vous dites (dire), elles viennent (venir).',
      },
    },
    {
      id: 'completer-groupes',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme de chaque verbe.',
        es: 'Elige la forma correcta de cada verbo.',
      },
      text: 'Je {1} mes devoirs. Mes sœurs {2} dans le jardin. Tu {3} très vite cette année.',
      gaps: [
        { id: '1', options: ['finit', 'finis', 'fini'], answer: 1 },
        { id: '2', options: ['jouent', 'joue', 'jouons'], answer: 0 },
        { id: '3', options: ['grandit', 'grandi', 'grandis'], answer: 2 },
      ],
      hint: {
        fr: 'Pour chaque verbe, trouve le sujet, puis récite la série de terminaisons de son groupe.',
        es: 'Para cada verbo, busca el sujeto y luego recita la serie de terminaciones de su grupo.',
      },
      explanation: {
        fr: 'Je finis et tu grandis : au 2e groupe, « je » et « tu » prennent -is. Mes sœurs (elles) jouent : 1er groupe, -ent.',
        es: 'Je finis y tu grandis: en el 2.º grupo, « je » y « tu » llevan -is. Mes sœurs (elles) jouent: 1.er grupo, -ent.',
      },
    },
    {
      id: 'ordre-aller',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Range les formes du verbe aller dans l’ordre : je, tu, il, nous, vous, ils.',
        es: 'Ordena las formas del verbo aller: je, tu, il, nous, vous, ils.',
      },
      items: [
        { id: 'a', text: 'vais' },
        { id: 'b', text: 'vas' },
        { id: 'c', text: 'va' },
        { id: 'd', text: 'allons' },
        { id: 'e', text: 'allez' },
        { id: 'f', text: 'vont' },
      ],
      hint: {
        fr: 'Récite le verbe à voix haute en commençant par « je vais ».',
        es: 'Recita el verbo en voz alta empezando por « je vais ».',
      },
      explanation: {
        fr: 'Je vais, tu vas, il va, nous allons, vous allez, ils vont. Le radical commence par « v- », devient « all- » avec « nous » et « vous », puis revient à « v- » avec « ils ».',
        es: 'Je vais, tu vas, il va, nous allons, vous allez, ils vont. La raíz empieza con « v- », pasa a « all- » con « nous » y « vous », y vuelve a « v- » con « ils ».',
      },
    },
    {
      id: 'venir-ils',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le verbe venir : « Mes cousins ___ ce soir. »',
        es: 'Completa con el verbo venir: « Mes cousins ___ ce soir. »',
      },
      options: [
        { id: 'a', text: 'vient' },
        { id: 'b', text: 'venent' },
        { id: 'c', text: 'viennent' },
        { id: 'd', text: 'viennes' },
      ],
      answer: 'c',
      hint: {
        fr: 'Le sujet est au pluriel. Pense à « ils prennent ».',
        es: 'El sujeto está en plural. Piensa en « ils prennent ».',
      },
      explanation: {
        fr: 'Mes cousins (ils) viennent : le radical devient « vienn- » et la terminaison est -ent.',
        es: 'Mes cousins (ils) viennent: la raíz pasa a « vienn- » y la terminación es -ent.',
      },
    },
    {
      id: 'vrai-faux-disez',
      kind: 'truefalse',
      prompt: {
        fr: '« Vous disez la vérité » est correctement écrit.',
        es: '« Vous disez la vérité » está bien escrito.',
      },
      answer: false,
      hint: {
        fr: 'Trois verbes ne prennent pas -ez avec « vous ».',
        es: 'Tres verbos no llevan -ez con « vous ».',
      },
      explanation: {
        fr: 'Faux. On écrit « vous dites la vérité ». Être, faire et dire donnent « vous êtes », « vous faites », « vous dites ».',
        es: 'Falso. Se escribe « vous dites la vérité ». Être, faire y dire dan « vous êtes », « vous faites », « vous dites ».',
      },
    },
    {
      id: 'ecrire-commencons',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe « commencer » au présent avec « nous ».',
        es: 'Escribe el verbo « commencer » en presente con « nous ».',
      },
      answers: ['commençons', 'nous commençons'],
      hint: {
        fr: 'Devant o, comment garder le son [s] de « commencer » ?',
        es: 'Delante de o, ¿cómo se conserva el sonido [s] de « commencer »?',
      },
      explanation: {
        fr: 'Nous commençons : la cédille garde le son [s] devant o.',
        es: 'Nous commençons: la cedilla conserva el sonido [s] delante de o.',
      },
    },
    {
      id: 'formes-justes',
      kind: 'multi',
      prompt: {
        fr: 'Coche toutes les formes bien écrites.',
        es: 'Marca todas las formas bien escritas.',
      },
      options: [
        { id: 'a', text: 'nous mangeons' },
        { id: 'b', text: 'nous mangons' },
        { id: 'c', text: 'il nettoie' },
        { id: 'd', text: 'il nettoye' },
        { id: 'e', text: 'nous lançons' },
        { id: 'f', text: 'nous lancons' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Lis chaque forme à voix haute comme elle est écrite. Reconnais-tu le verbe ?',
        es: 'Lee cada forma en voz alta tal como está escrita. ¿Reconoces el verbo?',
      },
      explanation: {
        fr: 'Nous mangeons (e après g), nous lançons (ç devant o), il nettoie (i devant le e qu’on n’entend pas).',
        es: 'Nous mangeons (e después de g), nous lançons (ç delante de o), il nettoie (i delante de la e que no se oye).',
      },
    },
    {
      id: 'changer-sujet',
      kind: 'cloze',
      prompt: {
        fr: 'Réécris avec « nous » la phrase « Je voyage en bus et je paie mon billet. »',
        es: 'Vuelve a escribir con « nous » la frase « Je voyage en bus et je paie mon billet. »',
      },
      text: 'Nous {1} en bus et nous {2} notre billet.',
      gaps: [
        {
          id: '1',
          options: ['voyagons', 'voyageons', 'voyagent'],
          answer: 1,
        },
        { id: '2', options: ['payons', 'paions', 'payez'], answer: 0 },
      ],
      hint: {
        fr: '« Voyager » finit par -ger et « payer » par -yer. Que devient chaque radical devant -ons ?',
        es: '« Voyager » termina en -ger y « payer » en -yer. ¿Cómo queda cada raíz delante de -ons?',
      },
      explanation: {
        fr: 'Nous voyageons : e après g devant o. Nous payons : le y reste devant -ons, que l’on entend.',
        es: 'Nous voyageons: e después de g delante de o. Nous payons: la y se queda delante de -ons, que se oye.',
      },
    },
    {
      id: 'probleme-marche',
      kind: 'choice',
      prompt: {
        fr: 'Amara écrit à son correspondant : « Ma sœur et moi ___ au marché le samedi. » Quelle forme du verbe aller faut-il écrire ?',
        es: 'Amara le escribe a su amigo por correspondencia: « Ma sœur et moi ___ au marché le samedi. » ¿Qué forma del verbo aller hay que escribir?',
      },
      options: [
        { id: 'a', text: 'vont' },
        { id: 'b', text: 'va' },
        { id: 'c', text: 'allons' },
        { id: 'd', text: 'allez' },
      ],
      answer: 'c',
      hint: {
        fr: 'Par quel pronom peux-tu remplacer « ma sœur et moi » ?',
        es: '¿Con qué pronombre puedes reemplazar « ma sœur et moi »?',
      },
      explanation: {
        fr: '« Ma sœur et moi », c’est « nous ». On écrit donc « nous allons ».',
        es: '« Ma sœur et moi » equivale a « nous ». Por eso se escribe « nous allons ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-terminaison',
      kind: 'choice',
      prompt: {
        fr: 'Dans « elles racontent », quelle est la terminaison ?',
        es: 'En « elles racontent », ¿cuál es la terminación?',
      },
      options: [
        { id: 'a', text: '-nt' },
        { id: 'b', text: '-ent' },
        { id: 'c', text: '-tent' },
        { id: 'd', text: 'racont-' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Le radical est « racont- ». Avec « elles », la terminaison du 1er groupe est -ent.',
        es: 'La raíz es « racont- ». Con « elles », la terminación del 1.er grupo es -ent.',
      },
    },
    {
      id: 'quiz-deuxieme-groupe',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le verbe mûrir : « Les mangues ___ au soleil. »',
        es: 'Completa con el verbo mûrir: « Les mangues ___ au soleil. »',
      },
      options: [
        { id: 'a', text: 'mûrent' },
        { id: 'b', text: 'mûrit' },
        { id: 'c', text: 'mûrissent' },
        { id: 'd', text: 'mûrisent' },
      ],
      answer: 'c',
      explanation: {
        fr: '« Mûrir » est du 2e groupe (nous mûrissons). Avec « les mangues » (elles), la terminaison est -issent.',
        es: '« Mûrir » es del 2.º grupo (nous mûrissons). Con « les mangues » (elles), la terminación es -issent.',
      },
    },
    {
      id: 'quiz-frequents',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme de chaque verbe.',
        es: 'Elige la forma correcta de cada verbo.',
      },
      text: 'Vous {1} la vérité. Nous {2} le train. Ils {3} soif.',
      gaps: [
        { id: '1', options: ['disez', 'dites', 'dîtes'], answer: 1 },
        { id: '2', options: ['prenons', 'prendons', 'prennons'], answer: 0 },
        { id: '3', options: ['sont', 'on', 'ont'], answer: 2 },
      ],
      explanation: {
        fr: 'Vous dites (dire), nous prenons (prendre, un seul n), ils ont soif (avoir).',
        es: 'Vous dites (dire), nous prenons (prendre, una sola n), ils ont soif (avoir).',
      },
    },
    {
      id: 'quiz-pouvoir',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe « pouvoir » au présent avec « tu ».',
        es: 'Escribe el verbo « pouvoir » en presente con « tu ».',
      },
      answers: ['peux', 'tu peux'],
      explanation: {
        fr: 'Tu peux : « pouvoir » prend un -x avec « je » et « tu ».',
        es: 'Tu peux: « pouvoir » lleva una -x con « je » y « tu ».',
      },
    },
    {
      id: 'quiz-ils-quatre-verbes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque forme à son infinitif.',
        es: 'Une cada forma con su infinitivo.',
      },
      pairs: [
        { id: 'p1', left: 'ils vont', right: 'aller' },
        { id: 'p2', left: 'ils font', right: 'faire' },
        { id: 'p3', left: 'ils ont', right: 'avoir' },
        { id: 'p4', left: 'ils sont', right: 'être' },
      ],
      explanation: {
        fr: 'Ils vont (aller), ils font (faire), ils ont (avoir), ils sont (être). Ces quatre formes se ressemblent : pense au sens de la phrase.',
        es: 'Ils vont (aller), ils font (faire), ils ont (avoir), ils sont (être). Estas cuatro formas se parecen: piensa en el sentido de la frase.',
      },
    },
    {
      id: 'quiz-nager',
      kind: 'choice',
      prompt: {
        fr: 'Quelle forme du verbe nager est bien écrite au présent ?',
        es: '¿Qué forma del verbo nager está bien escrita en presente?',
      },
      options: [
        { id: 'a', text: 'nous nagons' },
        { id: 'b', text: 'nous nageons' },
        { id: 'c', text: 'nous nagions' },
        { id: 'd', text: 'nous nageont' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Nous nageons : un e après le g devant o. « Nous nagions » existe, mais c’est l’imparfait.',
        es: 'Nous nageons: una e después de la g delante de o. « Nous nagions » existe, pero es el imparfait.',
      },
    },
    {
      id: 'quiz-essuyer',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le verbe essuyer : « Elle ___ la table. »',
        es: 'Completa con el verbo essuyer: « Elle ___ la table. »',
      },
      options: [
        { id: 'a', text: 'essuye' },
        { id: 'b', text: 'essuit' },
        { id: 'c', text: 'essuies' },
        { id: 'd', text: 'essuie' },
      ],
      answer: 'd',
      explanation: {
        fr: 'Elle essuie : dans un verbe en -yer, y devient i devant le e qu’on n’entend pas. La terminaison reste -e, celle du 1er groupe.',
        es: 'Elle essuie: en un verbo en -yer, la y pasa a i delante de la e que no se oye. La terminación sigue siendo -e, la del 1.er grupo.',
      },
    },
    {
      id: 'quiz-tu-s',
      kind: 'truefalse',
      prompt: {
        fr: 'Au présent, avec « tu », tous les verbes se terminent par -s.',
        es: 'En presente, con « tu », todos los verbos terminan en -s.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Presque tous prennent -s, mais « pouvoir » et « vouloir » prennent -x : tu peux, tu veux.',
        es: 'Falso. Casi todos llevan -s, pero « pouvoir » y « vouloir » llevan -x: tu peux, tu veux.',
      },
    },
  ],
  flashcards: [
    {
      id: 'terminaisons-er',
      front: {
        fr: 'Quelles sont les terminaisons du présent des verbes en -er ?',
        es: '¿Cuáles son las terminaciones del presente de los verbos en -er?',
      },
      back: '-e, -es, -e, -ons, -ez, -ent',
    },
    {
      id: 'terminaisons-finir',
      front: {
        fr: 'Quelles sont les terminaisons du présent des verbes comme « finir » ?',
        es: '¿Cuáles son las terminaciones del presente de los verbos como « finir »?',
      },
      back: '-is, -is, -it, -issons, -issez, -issent',
    },
    {
      id: 'etre-present',
      front: {
        fr: 'Conjugue « être » au présent.',
        es: 'Conjuga « être » en presente.',
      },
      back: 'je suis, tu es, il est, nous sommes, vous êtes, ils sont',
    },
    {
      id: 'avoir-present',
      front: {
        fr: 'Conjugue « avoir » au présent.',
        es: 'Conjuga « avoir » en presente.',
      },
      back: 'j’ai, tu as, il a, nous avons, vous avez, ils ont',
    },
    {
      id: 'aller-present',
      front: {
        fr: 'Conjugue « aller » au présent.',
        es: 'Conjuga « aller » en presente.',
      },
      back: 'je vais, tu vas, il va, nous allons, vous allez, ils vont',
    },
    {
      id: 'vous-a-part',
      front: {
        fr: 'Quels sont les trois verbes qui ne finissent pas par -ez avec « vous » ?',
        es: '¿Cuáles son los tres verbos que no terminan en -ez con « vous »?',
      },
      back: 'vous êtes, vous faites, vous dites',
    },
    {
      id: 'mangeons-lancons',
      front: {
        fr: 'Comment écrit-on « manger » et « lancer » avec « nous » au présent ?',
        es: '¿Cómo se escriben « manger » y « lancer » con « nous » en presente?',
      },
      back: {
        fr: 'Nous mangeons, nous lançons : un e après g, une cédille sous c, devant o.',
        es: 'Nous mangeons, nous lançons: una e después de g, una cedilla bajo la c, delante de o.',
      },
    },
    {
      id: 'nettoie',
      front: {
        fr: 'Comment écrit-on « nettoyer » avec « il » au présent ?',
        es: '¿Cómo se escribe « nettoyer » con « il » en presente?',
      },
      back: {
        fr: 'Il nettoie : y devient i devant un e qu’on n’entend pas.',
        es: 'Il nettoie: la y pasa a i delante de una e que no se oye.',
      },
    },
  ],
}
