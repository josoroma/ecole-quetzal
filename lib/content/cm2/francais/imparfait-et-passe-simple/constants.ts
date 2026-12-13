import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_IMPARFAIT_ET_PASSE_SIMPLE: Lesson = {
  slug: 'imparfait-et-passe-simple',
  title: {
    fr: 'Raconter au passé : imparfait et passé simple',
    es: 'Contar en pasado: imparfait y passé simple',
  },
  summary: {
    fr: 'Dans un récit, l’imparfait plante le décor et le passé simple raconte les évènements. Tu vas lire une histoire, puis conjuguer ces deux temps.',
    es: 'En un relato, el imparfait presenta el decorado y el passé simple cuenta los hechos. Vas a leer una historia y luego a conjugar estos dos tiempos.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais dire à quoi sert l’imparfait et à quoi sert le passé simple dans un récit.',
      es: 'Sé decir para qué sirve el imparfait y para qué sirve el passé simple en un relato.',
    },
    {
      fr: 'Je sais conjuguer un verbe à l’imparfait.',
      es: 'Sé conjugar un verbo en imparfait.',
    },
    {
      fr: 'Je sais conjuguer au passé simple un verbe en -er et un verbe comme finir.',
      es: 'Sé conjugar en passé simple un verbo en -er y un verbo como finir.',
    },
    {
      fr: 'Je sais reconnaître et écrire le passé simple d’être, d’avoir et des verbes fréquents du 3e groupe.',
      es: 'Sé reconocer y escribir el passé simple de être, de avoir y de los verbos frecuentes del 3.er grupo.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'un-recit-au-passe',
      title: {
        fr: 'Lire un récit et regarder ses verbes',
        es: 'Leer un relato y mirar sus verbos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Lis cette histoire une première fois pour le plaisir. Relis-la ensuite en regardant la fin de chaque verbe.',
            es: 'Lee esta historia una primera vez por gusto. Luego vuelve a leerla fijándote en el final de cada verbo.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'La chèvre et la pirogue',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Ce matin-là, le fleuve était calme. Une brume légère flottait au-dessus de l’eau. Sur la rive, les pêcheurs préparaient leurs filets et parlaient à voix basse. Malick avait onze ans. Il attendait son grand-père près de la pirogue.',
            'Soudain, un cri retentit. Malick tourna la tête et vit une petite chèvre blanche au milieu du courant. Elle nageait mal et l’eau l’emportait.',
            'Le garçon ne réfléchit pas longtemps. Il poussa la pirogue, sauta dedans et prit la pagaie. En quelques coups, il arriva près de l’animal. Il attrapa la chèvre et la hissa à bord.',
            'Quand il revint vers la rive, les pêcheurs applaudirent. Son grand-père était là. Il souriait. « Tu es prêt, dit-il. Demain, tu viendras pêcher avec moi. » Malick fut si heureux qu’il ne put rien répondre.',
          ],
          glossary: [
            {
              word: 'la brume',
              meaning: { fr: 'un brouillard léger', es: 'una neblina ligera' },
            },
            {
              word: 'la rive',
              meaning: { fr: 'le bord du fleuve', es: 'la orilla del río' },
            },
            {
              word: 'la pirogue',
              meaning: {
                fr: 'un bateau long et étroit',
                es: 'una canoa larga y angosta',
              },
            },
            {
              word: 'retentir',
              meaning: {
                fr: 'se faire entendre très fort',
                es: 'resonar, oírse muy fuerte',
              },
            },
            {
              word: 'le courant',
              meaning: {
                fr: 'le mouvement de l’eau du fleuve',
                es: 'la corriente del río',
              },
            },
            {
              word: 'la pagaie',
              meaning: {
                fr: 'une rame courte, tenue à deux mains',
                es: 'un remo corto que se sostiene con las dos manos',
              },
            },
            {
              word: 'hisser',
              meaning: {
                fr: 'faire monter en tirant',
                es: 'subir algo jalándolo',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Beaucoup de verbes finissent par -ait ou -aient : « était », « flottait », « préparaient ». D’autres ont une forme plus courte : « retentit », « tourna », « vit ». L’histoire emploie deux temps du passé : l’**imparfait** et le **passé simple**.',
            es: 'Muchos verbos terminan en -ait o -aient: « était », « flottait », « préparaient ». Otros tienen una forma más corta: « retentit », « tourna », « vit ». La historia usa dos tiempos del pasado: el *imparfait* (**pretérito imperfecto**) y el *passé simple* (**pretérito indefinido**, el de « cantó »).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reperer-imparfait',
            kind: 'choice',
            prompt: {
              fr: 'Dans le deuxième paragraphe, quel verbe est à l’imparfait ?',
              es: 'En el segundo párrafo, ¿qué verbo está en imparfait?',
            },
            options: [
              { id: 'a', text: 'retentit' },
              { id: 'b', text: 'tourna' },
              { id: 'c', text: 'vit' },
              { id: 'd', text: 'nageait' },
            ],
            answer: 'd',
            hint: {
              fr: 'Regarde la fin de chaque verbe. Lequel finit par -ait ?',
              es: 'Mira el final de cada verbo. ¿Cuál termina en -ait?',
            },
            explanation: {
              fr: '« Nageait » finit par -ait : c’est l’imparfait. « Retentit », « tourna » et « vit » sont au passé simple.',
              es: '« Nageait » termina en -ait: es el imparfait. « Retentit », « tourna » y « vit » están en passé simple.',
            },
          },
        },
      ],
    },
    {
      id: 'decor-et-evenements',
      title: {
        fr: 'Distinguer le décor et les évènements',
        es: 'Distinguir el decorado y los hechos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Relis le premier paragraphe. Il ne se passe encore rien : tu vois le fleuve, la brume, les pêcheurs. C’est le **décor**. Tous ses verbes sont à l’**imparfait**.\n\nPuis un cri retentit et tout s’enchaîne. Malick tourne la tête, pousse la pirogue, saute, prend la pagaie. Ce sont les **évènements** : ils font avancer l’histoire. Le récit les écrit au **passé simple**.',
            es: 'Vuelve a leer el primer párrafo. Todavía no pasa nada: ves el río, la neblina, los pescadores. Es el **decorado**. Todos sus verbos están en **imparfait**.\n\nLuego suena un grito y todo se encadena. Malick voltea la cabeza, empuja la canoa, salta, toma el remo. Son los **hechos**: hacen avanzar la historia. El relato los escribe en **passé simple**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux temps, deux rôles dans un récit',
            es: 'Dos tiempos, dos papeles en un relato',
          },
          headers: [
            { fr: 'Pour comparer', es: 'Para comparar' },
            'Imparfait',
            'Passé simple',
          ],
          rows: [
            [
              { fr: 'Ce qu’il montre', es: 'Lo que muestra' },
              {
                fr: 'le décor, une description, une habitude, une action en train de se faire',
                es: 'el decorado, una descripción, una costumbre, una acción que estaba ocurriendo',
              },
              {
                fr: 'un évènement qui arrive et se termine, puis le suivant',
                es: 'un hecho que ocurre y termina, y luego el siguiente',
              },
            ],
            [
              { fr: 'La question à se poser', es: 'La pregunta que hacerse' },
              { fr: 'Comment c’était ?', es: '¿Cómo era todo?' },
              { fr: 'Que s’est-il passé ?', es: '¿Qué pasó?' },
            ],
            [
              { fr: 'Dans le récit', es: 'En el relato' },
              'le fleuve était calme ; il attendait son grand-père',
              'un cri retentit ; il poussa la pirogue',
            ],
            [
              {
                fr: 'Des mots qui l’accompagnent souvent',
                es: 'Palabras que suelen acompañarlo',
              },
              'chaque matin, souvent, d’habitude',
              'soudain, tout à coup, alors, puis',
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Choisir le temps de deux verbes',
            es: 'Elegir el tiempo de dos verbos',
          },
          steps: [
            {
              text: {
                fr: 'La phrase à écrire : « Yuki (dormir) quand le téléphone (sonner). » Deux actions. Laquelle était déjà en train de se faire ?',
                es: 'La frase que hay que escribir: « Yuki (dormir) quand le téléphone (sonner). » Dos acciones. ¿Cuál ya estaba ocurriendo?',
              },
            },
            {
              text: {
                fr: 'Yuki dormait déjà : c’est le décor. Tu écris l’**imparfait** : « Yuki dormait ».',
                es: 'Yuki ya dormía: es el decorado. Escribes el **imparfait**: « Yuki dormait ».',
              },
            },
            {
              text: {
                fr: 'Le téléphone sonne d’un coup : c’est l’évènement. Tu écris le **passé simple** : « le téléphone sonna ».',
                es: 'El teléfono suena de golpe: es el hecho. Escribes el **passé simple**: « le téléphone sonna ».',
              },
            },
            {
              text: {
                fr: 'La phrase entière : **Yuki dormait quand le téléphone sonna.**',
                es: 'La frase completa: **Yuki dormait quand le téléphone sonna.**',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Un temps qu’on lit plus qu’on ne le dit',
            es: 'Un tiempo que se lee más de lo que se dice',
          },
          body: {
            fr: 'Le passé simple se rencontre surtout à l’écrit : dans les contes, les romans, les récits d’histoire. Quand tu racontes ta journée à voix haute, tu dis les évènements au passé composé : « J’ai poussé la pirogue. »\n\nSi tu parles espagnol, l’imparfait ressemble à « estaba » et le passé simple à « empujó ».',
            es: 'El *passé simple* aparece sobre todo por escrito: en los cuentos, las novelas, los relatos de historia. Cuando cuentas tu día en voz alta en francés, dices los hechos en *passé composé*: « J’ai poussé la pirogue. »\n\nEn español, el *imparfait* se parece a « estaba » y el *passé simple* a « empujó ». La diferencia es que « empujó » se dice todos los días, y « il poussa » casi solo se escribe.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-choisir-temps',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le temps de chaque verbe.',
              es: 'Elige el tiempo de cada verbo.',
            },
            text: 'Les enfants {1} dans la cour quand la cloche {2}.',
            gaps: [
              { id: '1', options: ['jouèrent', 'jouaient'], answer: 1 },
              { id: '2', options: ['sonna', 'sonnait'], answer: 0 },
            ],
            hint: {
              fr: 'Quelle action était déjà en cours ? Laquelle arrive d’un coup ?',
              es: '¿Qué acción ya estaba en curso? ¿Cuál ocurre de golpe?',
            },
            explanation: {
              fr: 'Les enfants jouaient déjà : décor, imparfait. La cloche sonna : évènement, passé simple.',
              es: 'Los niños ya estaban jugando: decorado, imparfait (« jouaient »). La campana sonó: hecho, passé simple (« sonna »).',
            },
          },
        },
      ],
    },
    {
      id: 'former-l-imparfait',
      title: {
        fr: 'Former l’imparfait',
        es: 'Formar el imparfait',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À l’imparfait, tous les verbes ont les mêmes terminaisons : **-ais, -ais, -ait, -ions, -iez, -aient**. Pour trouver le radical, conjugue le verbe au présent avec « nous » et enlève -ons.',
            es: 'En *imparfait*, todos los verbos tienen las mismas terminaciones: **-ais, -ais, -ait, -ions, -iez, -aient**. Para encontrar la raíz, conjuga el verbo en presente con « nous » y quita -ons.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Conjuguer « prendre » à l’imparfait',
            es: 'Conjugar « prendre » en imparfait',
          },
          steps: [
            {
              text: {
                fr: 'Au présent, avec « nous » : nous prenons.',
                es: 'En presente, con « nous »: nous prenons.',
              },
            },
            {
              text: {
                fr: 'J’enlève -ons. Il reste le radical : **pren-**.',
                es: 'Quito -ons. Queda la raíz: **pren-**.',
              },
            },
            {
              text: {
                fr: 'J’ajoute les terminaisons : je prenais, tu prenais, il prenait, nous prenions, vous preniez, ils prenaient.',
                es: 'Añado las terminaciones: je prenais, tu prenais, il prenait, nous prenions, vous preniez, ils prenaient.',
              },
            },
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe finir à l’imparfait',
            es: 'El verbo finir en imparfait',
          },
          visual: {
            kind: 'conjugation',
            verb: 'finir',
            tense: 'imparfait',
            forms: [
              { pronoun: 'je', stem: 'finiss', ending: 'ais' },
              { pronoun: 'tu', stem: 'finiss', ending: 'ais' },
              { pronoun: 'il', stem: 'finiss', ending: 'ait' },
              { pronoun: 'nous', stem: 'finiss', ending: 'ions' },
              { pronoun: 'vous', stem: 'finiss', ending: 'iez' },
              { pronoun: 'ils', stem: 'finiss', ending: 'aient' },
            ],
          },
          caption: {
            fr: 'Nous finissons : le radical de l’imparfait est « finiss- ».',
            es: 'Nous finissons: la raíz del imparfait es « finiss- ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Du présent avec « nous » à l’imparfait',
            es: 'Del presente con « nous » al imparfait',
          },
          headers: [
            { fr: 'Infinitif', es: 'Infinitivo' },
            { fr: 'Présent', es: 'Presente' },
            'Imparfait',
          ],
          rows: [
            ['chanter', 'nous chantons', 'je chantais'],
            ['avoir', 'nous avons', 'j’avais'],
            ['aller', 'nous allons', 'j’allais'],
            ['faire', 'nous faisons', 'je faisais'],
            ['dire', 'nous disons', 'je disais'],
            ['voir', 'nous voyons', 'je voyais'],
            ['venir', 'nous venons', 'je venais'],
            ['pouvoir', 'nous pouvons', 'je pouvais'],
            ['vouloir', 'nous voulons', 'je voulais'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Être ne suit pas la règle',
            es: 'Être no sigue la regla',
          },
          body: {
            fr: 'Le radical d’« être » à l’imparfait est **ét-** : j’étais, tu étais, il était, nous étions, vous étiez, ils étaient.',
            es: 'La raíz de « être » en *imparfait* es **ét-**: j’étais, tu étais, il était, nous étions, vous étiez, ils étaient.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des lettres à surveiller avec « nous » et « vous »',
            es: 'Letras que hay que vigilar con « nous » y « vous »',
          },
          body: {
            fr: 'Verbes en -cer et -ger : la cédille et le e servent devant a, pas devant i. Je lançais, nous lancions. Je mangeais, nous mangions.\n\nVerbes en -ier et -yer : le i de la terminaison s’ajoute à la lettre du radical. Nous criions, vous criiez. Nous nettoyions, vous nettoyiez.',
            es: 'Verbos en -cer y -ger: la cedilla y la e sirven delante de a, no delante de i. Je lançais, nous lancions. Je mangeais, nous mangions.\n\nVerbos en -ier y -yer: la i de la terminación se suma a la letra de la raíz. Nous criions, vous criiez. Nous nettoyions, vous nettoyiez.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Conjugue à l’imparfait',
            es: 'Conjuga en imparfait',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'jouer',
              'finir',
              'être',
              'avoir',
              'aller',
              'faire',
              'prendre',
              'voir',
            ],
            tenses: ['imparfait'],
          },
          caption: {
            fr: 'Avant d’écrire, dis le verbe au présent avec « nous » pour retrouver le radical.',
            es: 'Antes de escribir, di el verbo en presente con « nous » para encontrar la raíz.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-faisions',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Écris le verbe « faire » à l’imparfait avec « nous ».',
              es: 'Escribe el verbo « faire » en imparfait con « nous ».',
            },
            answers: ['faisions', 'nous faisions'],
            hint: {
              fr: 'Pars du présent : nous faisons.',
              es: 'Parte del presente: nous faisons.',
            },
            explanation: {
              fr: 'Nous faisons, radical « fais- », terminaison -ions : nous faisions.',
              es: 'Nous faisons, raíz « fais- », terminación -ions: nous faisions.',
            },
          },
        },
      ],
    },
    {
      id: 'former-le-passe-simple',
      title: {
        fr: 'Former le passé simple des verbes en -er et en -ir',
        es: 'Formar el passé simple de los verbos en -er y en -ir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au passé simple, les terminaisons dépendent du groupe du verbe. Les verbes en -er ont une série en **a**. Les verbes comme « finir » ont une série en **i**.',
            es: 'En *passé simple*, las terminaciones dependen del grupo del verbo. Los verbos en -er tienen una serie en **a**. Los verbos como « finir » tienen una serie en **i**.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe chanter au passé simple',
            es: 'El verbo chanter en passé simple',
          },
          visual: {
            kind: 'conjugation',
            verb: 'chanter',
            tense: 'passé simple',
            forms: [
              { pronoun: 'je', stem: 'chant', ending: 'ai' },
              { pronoun: 'tu', stem: 'chant', ending: 'as' },
              { pronoun: 'il', stem: 'chant', ending: 'a' },
              { pronoun: 'nous', stem: 'chant', ending: 'âmes' },
              { pronoun: 'vous', stem: 'chant', ending: 'âtes' },
              { pronoun: 'ils', stem: 'chant', ending: 'èrent' },
            ],
          },
          caption: {
            fr: '« Aller » se conjugue de la même façon : il alla, ils allèrent.',
            es: '« Aller » se conjuga de la misma manera: il alla, ils allèrent.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe finir au passé simple',
            es: 'El verbo finir en passé simple',
          },
          visual: {
            kind: 'conjugation',
            verb: 'finir',
            tense: 'passé simple',
            forms: [
              { pronoun: 'je', stem: 'fin', ending: 'is' },
              { pronoun: 'tu', stem: 'fin', ending: 'is' },
              { pronoun: 'il', stem: 'fin', ending: 'it' },
              { pronoun: 'nous', stem: 'fin', ending: 'îmes' },
              { pronoun: 'vous', stem: 'fin', ending: 'îtes' },
              { pronoun: 'ils', stem: 'fin', ending: 'irent' },
            ],
          },
          caption: {
            fr: 'Au singulier, les formes sont les mêmes qu’au présent. Le reste de la phrase te dit le temps.',
            es: 'En singular, las formas son las mismas que en presente. El resto de la frase te dice el tiempo.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Commence par il, elle, ils, elles',
            es: 'Empieza por il, elle, ils, elles',
          },
          body: {
            fr: 'Les récits racontent le plus souvent ce que font les personnages. Tu liras donc surtout la 3e personne : il chanta, elles chantèrent, il finit, ils finirent. Apprends ces formes en premier.\n\nLes formes en -âmes, -âtes, -îmes, -îtes sont rares. Sache les reconnaître quand tu lis.',
            es: 'Los relatos cuentan casi siempre lo que hacen los personajes. Por eso leerás sobre todo la 3.ª persona: il chanta, elles chantèrent, il finit, ils finirent. Aprende primero esas formas.\n\nLas formas en -âmes, -âtes, -îmes, -îtes son poco frecuentes. Aprende a reconocerlas cuando lees.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une lettre sépare les deux temps',
            es: 'Una letra separa los dos tiempos',
          },
          body: {
            fr: '« Il chanta » s’écrit sans t et sans accent. « Il chantait » est l’imparfait.\n\nAvec « je », une seule lettre change : je chantai (passé simple), je chantais (imparfait).\n\nVerbes en -cer et -ger : il lança, il mangea, mais ils lancèrent, ils mangèrent.',
            es: '« Il chanta » se escribe sin t y sin acento. « Il chantait » es el *imparfait*.\n\nCon « je », solo cambia una letra: je chantai (*passé simple*), je chantais (*imparfait*).\n\nVerbos en -cer y -ger: il lança, il mangea, pero ils lancèrent, ils mangèrent.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Conjugue au passé simple',
            es: 'Conjuga en passé simple',
          },
          lab: {
            id: 'conjugator',
            verbs: ['chanter', 'finir', 'aller'],
            tenses: ['passe-simple'],
          },
          caption: {
            fr: 'Repère les accents : un circonflexe avec « nous » et « vous », un accent grave dans -èrent.',
            es: 'Fíjate en los acentos: un circunflejo con « nous » y « vous », un acento grave en -èrent.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sauta',
            kind: 'choice',
            prompt: {
              fr: 'Mets le verbe au passé simple : « Le chat (sauter) sur le mur. »',
              es: 'Pon el verbo en passé simple: « Le chat (sauter) sur le mur. »',
            },
            options: [
              { id: 'a', text: 'sautait' },
              { id: 'b', text: 'sautat' },
              { id: 'c', text: 'sauta' },
              { id: 'd', text: 'sautas' },
            ],
            answer: 'c',
            hint: {
              fr: 'Verbe en -er, sujet « le chat » (il). Récite : -ai, -as, -a…',
              es: 'Verbo en -er, sujeto « le chat » (il). Recita: -ai, -as, -a…',
            },
            explanation: {
              fr: 'Le chat sauta : avec « il », la terminaison est -a, sans t. « Sautait » est l’imparfait.',
              es: 'Le chat sauta: con « il », la terminación es -a, sin t. « Sautait » es el imparfait.',
            },
          },
        },
      ],
    },
    {
      id: 'passe-simple-des-verbes-frequents',
      title: {
        fr: 'Reconnaître le passé simple des verbes fréquents',
        es: 'Reconocer el passé simple de los verbos frecuentes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Être, avoir et quelques verbes très fréquents ont un passé simple court, parfois loin de l’infinitif. Dans « il fut », tu ne vois plus « être ». Ces verbes se rangent en trois séries : en **i**, en **u** ou en **in**.',
            es: 'Être, avoir y algunos verbos muy frecuentes tienen un *passé simple* corto, a veces lejos del infinitivo. En « il fut » ya no se ve « être ». Estos verbos se ordenan en tres series: en **i**, en **u** o en **in**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Être et avoir au passé simple',
            es: 'Être y avoir en passé simple',
          },
          headers: [{ fr: 'Sujet', es: 'Sujeto' }, 'être', 'avoir'],
          rows: [
            ['je, j’', 'fus', 'eus'],
            ['tu', 'fus', 'eus'],
            ['il, elle, on', 'fut', 'eut'],
            ['nous', 'fûmes', 'eûmes'],
            ['vous', 'fûtes', 'eûtes'],
            ['ils, elles', 'furent', 'eurent'],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Sept verbes fréquents à la 3e personne',
            es: 'Siete verbos frecuentes en 3.ª persona',
          },
          headers: [
            { fr: 'Infinitif', es: 'Infinitivo' },
            'il, elle',
            'ils, elles',
            { fr: 'Série', es: 'Serie' },
          ],
          rows: [
            ['faire', 'fit', 'firent', 'i'],
            ['dire', 'dit', 'dirent', 'i'],
            ['voir', 'vit', 'virent', 'i'],
            ['prendre', 'prit', 'prirent', 'i'],
            ['pouvoir', 'put', 'purent', 'u'],
            ['vouloir', 'voulut', 'voulurent', 'u'],
            ['venir', 'vint', 'vinrent', 'in'],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Les autres personnes gardent la même série',
            es: 'Las otras personas conservan la misma serie',
          },
          body: {
            fr: 'Je fis, nous fîmes. Je pus, nous pûmes. Je vins, nous vînmes. Avec « nous » et « vous », la voyelle porte un accent circonflexe.',
            es: 'Je fis, nous fîmes. Je pus, nous pûmes. Je vins, nous vînmes. Con « nous » y « vous », la vocal lleva un acento circunflejo.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des formes qui se ressemblent',
            es: 'Formas que se parecen',
          },
          body: {
            fr: '« Il fut » vient d’être et « il fit » vient de faire : une seule lettre les sépare.\n\n« Il dit » peut être un présent ou un passé simple. Regarde les autres verbes de la phrase pour savoir.',
            es: '« Il fut » viene de être e « il fit » viene de faire: solo las separa una letra.\n\n« Il dit » puede ser un presente o un *passé simple*. Mira los otros verbos de la frase para saberlo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Retrouve les formes courtes',
            es: 'Encuentra las formas cortas',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'être',
              'avoir',
              'faire',
              'voir',
              'prendre',
              'venir',
              'pouvoir',
              'vouloir',
            ],
            tenses: ['passe-simple'],
          },
          caption: {
            fr: 'Pour chaque verbe, retiens d’abord les lignes « il » et « ils ».',
            es: 'Para cada verbo, aprende primero las líneas « il » e « ils ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-furent',
            kind: 'choice',
            prompt: {
              fr: '« Les pêcheurs furent surpris. » Quel est l’infinitif du verbe conjugué ?',
              es: '« Les pêcheurs furent surpris. » ¿Cuál es el infinitivo del verbo conjugado?',
            },
            options: [
              { id: 'a', text: 'faire' },
              { id: 'b', text: 'être' },
              { id: 'c', text: 'avoir' },
              { id: 'd', text: 'finir' },
            ],
            answer: 'b',
            hint: {
              fr: 'Remplace le passé simple par l’imparfait : les pêcheurs … surpris.',
              es: 'Reemplaza el passé simple por el imparfait: les pêcheurs … surpris.',
            },
            explanation: {
              fr: 'Les pêcheurs étaient surpris, les pêcheurs furent surpris : c’est le verbe être. Avec faire, on aurait « firent ».',
              es: 'Les pêcheurs étaient surpris, les pêcheurs furent surpris: es el verbo être. Con faire sería « firent ».',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Dans un récit au passé, l’**imparfait** montre le décor, les descriptions et les habitudes ; le **passé simple** raconte les évènements qui s’enchaînent.',
      es: 'En un relato en pasado, el **imparfait** muestra el decorado, las descripciones y las costumbres; el **passé simple** cuenta los hechos que se encadenan.',
    },
    {
      fr: 'Imparfait : radical du présent avec « nous » + **-ais, -ais, -ait, -ions, -iez, -aient**. Seul « être » a un autre radical : j’étais.',
      es: '*Imparfait*: raíz del presente con « nous » + **-ais, -ais, -ait, -ions, -iez, -aient**. Solo « être » tiene otra raíz: j’étais.',
    },
    {
      fr: 'Passé simple des verbes en -er : **-ai, -as, -a, -âmes, -âtes, -èrent**. Verbes comme « finir » : **-is, -is, -it, -îmes, -îtes, -irent**.',
      es: '*Passé simple* de los verbos en -er: **-ai, -as, -a, -âmes, -âtes, -èrent**. Verbos como « finir »: **-is, -is, -it, -îmes, -îtes, -irent**.',
    },
    {
      fr: 'À retenir par cœur : il fut, il eut, il fit, il dit, il vit, il prit, il put, il voulut, il vint.',
      es: 'Para aprender de memoria: il fut, il eut, il fit, il dit, il vit, il prit, il put, il voulut, il vint.',
    },
    {
      fr: 'Le passé simple s’emploie surtout à l’écrit. À l’oral, on raconte les évènements au passé composé.',
      es: 'El *passé simple* se usa sobre todo por escrito. Al hablar, los hechos se cuentan en *passé composé*.',
    },
  ],
  terms: [
    {
      term: { fr: 'imparfait', es: 'imparfait (pretérito imperfecto)' },
      definition: {
        fr: 'Un temps du passé qui décrit : comment c’était, ce qu’on faisait d’habitude, ce qui était en train de se passer.',
        es: 'Un tiempo del pasado que describe: cómo era todo, lo que se hacía por costumbre, lo que estaba pasando.',
      },
    },
    {
      term: { fr: 'passé simple', es: 'passé simple (pretérito indefinido)' },
      definition: {
        fr: 'Un temps du passé, surtout écrit, qui raconte un évènement arrivé et terminé.',
        es: 'Un tiempo del pasado, sobre todo escrito, que cuenta un hecho que ocurrió y terminó.',
      },
    },
    {
      term: { fr: 'récit', es: 'récit (relato)' },
      definition: {
        fr: 'Un texte qui raconte une histoire, vraie ou inventée.',
        es: 'Un texto que cuenta una historia, real o inventada.',
      },
    },
    {
      term: { fr: 'décor', es: 'décor (decorado)' },
      definition: {
        fr: 'Tout ce qui entoure l’action : le lieu, le temps qu’il fait, ce que font les gens autour.',
        es: 'Todo lo que rodea la acción: el lugar, el clima, lo que hace la gente alrededor.',
      },
    },
    {
      term: { fr: 'évènement', es: 'évènement (hecho)' },
      definition: {
        fr: 'Ce qui arrive dans l’histoire et la fait avancer.',
        es: 'Lo que ocurre en la historia y la hace avanzar.',
      },
    },
  ],
  practice: [
    {
      id: 'classer-temps',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque forme dans la boîte de son temps.',
        es: 'Coloca cada forma en la caja de su tiempo.',
      },
      categories: [
        { id: 'imp', label: 'Imparfait' },
        { id: 'ps', label: 'Passé simple' },
      ],
      items: [
        { id: 'f1', text: 'il marchait', category: 'imp' },
        { id: 'f2', text: 'elle tomba', category: 'ps' },
        { id: 'f3', text: 'ils finirent', category: 'ps' },
        { id: 'f4', text: 'nous étions', category: 'imp' },
        { id: 'f5', text: 'elles avaient', category: 'imp' },
        { id: 'f6', text: 'il prit', category: 'ps' },
        { id: 'f7', text: 'ils furent', category: 'ps' },
        { id: 'f8', text: 'tu jouais', category: 'imp' },
      ],
      hint: {
        fr: 'Récite les terminaisons de l’imparfait : -ais, -ais, -ait, -ions, -iez, -aient. La forme en porte-t-elle une ?',
        es: 'Recita las terminaciones del imparfait: -ais, -ais, -ait, -ions, -iez, -aient. ¿La forma lleva una de ellas?',
      },
      explanation: {
        fr: 'Imparfait : marchait, étions, avaient, jouais. Passé simple : tomba, finirent, prit, furent.',
        es: 'Imparfait: marchait, étions, avaient, jouais. Passé simple: tomba, finirent, prit, furent.',
      },
    },
    {
      id: 'imparfait-finir',
      kind: 'choice',
      prompt: {
        fr: 'Quelle est la forme du verbe finir à l’imparfait avec « nous » ?',
        es: '¿Cuál es la forma del verbo finir en imparfait con « nous »?',
      },
      options: [
        { id: 'a', text: 'nous finissons' },
        { id: 'b', text: 'nous finions' },
        { id: 'c', text: 'nous finissions' },
        { id: 'd', text: 'nous finîmes' },
      ],
      answer: 'c',
      hint: {
        fr: 'Pars du présent « nous finissons », enlève -ons, ajoute la terminaison.',
        es: 'Parte del presente « nous finissons », quita -ons y añade la terminación.',
      },
      explanation: {
        fr: 'Radical « finiss- » + -ions : nous finissions. « Nous finissons » est le présent, « nous finîmes » le passé simple.',
        es: 'Raíz « finiss- » + -ions: nous finissions. « Nous finissons » es el presente y « nous finîmes » el passé simple.',
      },
    },
    {
      id: 'completer-imparfait',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les verbes raconter et écouter à l’imparfait.',
        es: 'Completa con los verbos raconter y écouter en imparfait.',
      },
      text: 'Chaque soir, mon grand-père {1} une histoire et nous l’{2} sans bouger.',
      gaps: [
        {
          id: '1',
          options: ['raconta', 'racontait', 'racontais'],
          answer: 1,
        },
        {
          id: '2',
          options: ['écoutions', 'écoutons', 'écoutâmes'],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Trouve le sujet de chaque verbe, puis sa terminaison à l’imparfait.',
        es: 'Busca el sujeto de cada verbo y luego su terminación en imparfait.',
      },
      explanation: {
        fr: '« Chaque soir » annonce une habitude : imparfait. Mon grand-père (il) racontait, nous écoutions.',
        es: '« Chaque soir » anuncia una costumbre: imparfait. Mon grand-père (il) racontait, nous écoutions.',
      },
    },
    {
      id: 'relier-passe-simple',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque infinitif à sa forme au passé simple.',
        es: 'Une cada infinitivo con su forma en passé simple.',
      },
      pairs: [
        { id: 'p1', left: 'être', right: 'il fut' },
        { id: 'p2', left: 'avoir', right: 'il eut' },
        { id: 'p3', left: 'faire', right: 'il fit' },
        { id: 'p4', left: 'voir', right: 'il vit' },
        { id: 'p5', left: 'venir', right: 'il vint' },
        { id: 'p6', left: 'prendre', right: 'il prit' },
      ],
      hint: {
        fr: 'La première lettre du verbe reste presque toujours la même. Deux verbes font exception.',
        es: 'La primera letra del verbo casi siempre se queda igual. Dos verbos son la excepción.',
      },
      explanation: {
        fr: 'Être donne « il fut » et avoir donne « il eut ». Les autres gardent leur première lettre : il fit, il vit, il vint, il prit.',
        es: 'Être da « il fut » y avoir da « il eut ». Los demás conservan su primera letra: il fit, il vit, il vint, il prit.',
      },
    },
    {
      id: 'ecrire-mangeais',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe « manger » à l’imparfait avec « je ».',
        es: 'Escribe el verbo « manger » en imparfait con « je ».',
      },
      answers: ['mangeais', 'je mangeais'],
      hint: {
        fr: 'Au présent : nous mangeons. Garde tout le radical.',
        es: 'En presente: nous mangeons. Conserva toda la raíz.',
      },
      explanation: {
        fr: 'Nous mangeons, radical « mange- » : je mangeais. Le e reste devant a.',
        es: 'Nous mangeons, raíz « mange- »: je mangeais. La e se queda delante de a.',
      },
    },
    {
      id: 'vrai-faux-chanterent',
      kind: 'truefalse',
      prompt: {
        fr: '« Ils chantèrent » est à l’imparfait.',
        es: '« Ils chantèrent » está en imparfait.',
      },
      answer: false,
      hint: {
        fr: 'Quelle est la terminaison de l’imparfait avec « ils » ?',
        es: '¿Cuál es la terminación del imparfait con « ils »?',
      },
      explanation: {
        fr: 'Faux. À l’imparfait, on écrit « ils chantaient ». « Ils chantèrent » est le passé simple.',
        es: 'Falso. En imparfait se escribe « ils chantaient ». « Ils chantèrent » es el passé simple.',
      },
    },
    {
      id: 'passe-simple-prendre',
      kind: 'choice',
      prompt: {
        fr: 'Mets le verbe au passé simple : « Les enfants (prendre) le chemin de la forêt. »',
        es: 'Pon el verbo en passé simple: « Les enfants (prendre) le chemin de la forêt. »',
      },
      options: [
        { id: 'a', text: 'prenèrent' },
        { id: 'b', text: 'prirent' },
        { id: 'c', text: 'prendirent' },
        { id: 'd', text: 'prenaient' },
      ],
      answer: 'b',
      hint: {
        fr: 'Au singulier, on dit « il prit ». Quelle est la forme avec « ils » ?',
        es: 'En singular se dice « il prit ». ¿Cuál es la forma con « ils »?',
      },
      explanation: {
        fr: 'Il prit, ils prirent. « Prendre » n’est pas un verbe en -er : il ne prend pas -èrent. « Prenaient » est l’imparfait.',
        es: 'Il prit, ils prirent. « Prendre » no es un verbo en -er: no lleva -èrent. « Prenaient » es el imparfait.',
      },
    },
    {
      id: 'ordre-chanter',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Range les formes de chanter au passé simple dans l’ordre : je, tu, il, nous, vous, ils.',
        es: 'Ordena las formas de chanter en passé simple: je, tu, il, nous, vous, ils.',
      },
      items: [
        { id: 'a', text: 'chantai' },
        { id: 'b', text: 'chantas' },
        { id: 'c', text: 'chanta' },
        { id: 'd', text: 'chantâmes' },
        { id: 'e', text: 'chantâtes' },
        { id: 'f', text: 'chantèrent' },
      ],
      hint: {
        fr: 'Récite la série : -ai, -as, -a, puis les deux formes à accent circonflexe.',
        es: 'Recita la serie: -ai, -as, -a, y luego las dos formas con acento circunflejo.',
      },
      explanation: {
        fr: 'Je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent.',
        es: 'Je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent.',
      },
    },
    {
      id: 'verbes-evenements',
      kind: 'multi',
      prompt: {
        fr: '« Il pleuvait et le vent soufflait quand Aïcha ouvrit la porte, prit son manteau et sortit. » Quels verbes font avancer l’histoire ?',
        es: '« Il pleuvait et le vent soufflait quand Aïcha ouvrit la porte, prit son manteau et sortit. » ¿Qué verbos hacen avanzar la historia?',
      },
      options: [
        { id: 'a', text: 'pleuvait' },
        { id: 'b', text: 'soufflait' },
        { id: 'c', text: 'ouvrit' },
        { id: 'd', text: 'prit' },
        { id: 'e', text: 'sortit' },
      ],
      answers: ['c', 'd', 'e'],
      hint: {
        fr: 'Cherche ce que fait Aïcha, action après action.',
        es: 'Busca lo que hace Aïcha, acción tras acción.',
      },
      explanation: {
        fr: 'Aïcha ouvrit, prit, sortit : trois évènements au passé simple. La pluie et le vent sont le décor, à l’imparfait.',
        es: 'Aïcha ouvrit, prit, sortit: tres hechos en passé simple. La lluvia y el viento son el decorado, en imparfait.',
      },
    },
    {
      id: 'recit-orage',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le temps de chaque verbe : imparfait pour le décor, passé simple pour les évènements.',
        es: 'Elige el tiempo de cada verbo: imparfait para el decorado, passé simple para los hechos.',
      },
      text: 'Il {1} nuit. Les étoiles {2} dans le ciel. Tout à coup, un éclair {3} la colline et le chien {4} sous le lit.',
      gaps: [
        { id: '1', options: ['faisait', 'fit'], answer: 0 },
        { id: '2', options: ['brillèrent', 'brillaient'], answer: 1 },
        { id: '3', options: ['illuminait', 'illumina'], answer: 1 },
        { id: '4', options: ['fila', 'filait'], answer: 0 },
      ],
      hint: {
        fr: '« Tout à coup » coupe le texte en deux. Avant, on décrit. Après, il se passe quelque chose.',
        es: '« Tout à coup » corta el texto en dos. Antes se describe. Después pasa algo.',
      },
      explanation: {
        fr: 'Il faisait nuit, les étoiles brillaient : c’est le décor. Après « tout à coup », deux évènements : l’éclair illumina, le chien fila.',
        es: 'Il faisait nuit, les étoiles brillaient: es el decorado. Después de « tout à coup », dos hechos: l’éclair illumina, le chien fila.',
      },
    },
    {
      id: 'oral-ecrit',
      kind: 'choice',
      prompt: {
        fr: 'Sami raconte à voix haute : « J’ai vu un serpent et j’ai crié. » Dans un conte écrit au passé simple, quelle phrase lirait-on ?',
        es: 'Sami cuenta en voz alta: « J’ai vu un serpent et j’ai crié. » En un cuento escrito en passé simple, ¿qué frase se leería?',
      },
      options: [
        { id: 'a', text: 'Il voyait un serpent et criait.' },
        { id: 'b', text: 'Il vit un serpent et cria.' },
        { id: 'c', text: 'Il voit un serpent et crie.' },
        { id: 'd', text: 'Il vut un serpent et cria.' },
      ],
      answer: 'b',
      hint: {
        fr: 'Ce sont deux évènements. Cherche le passé simple de voir, puis celui de crier.',
        es: 'Son dos hechos. Busca el passé simple de voir y luego el de crier.',
      },
      explanation: {
        fr: 'Voir fait « il vit » et crier, verbe en -er, fait « il cria ». La phrase a est à l’imparfait, la phrase c au présent.',
        es: 'Voir da « il vit » y crier, verbo en -er, da « il cria ». La frase a está en imparfait y la frase c en presente.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-imparfait-faire',
      kind: 'choice',
      prompt: {
        fr: 'Quelle est la forme du verbe faire à l’imparfait avec « vous » ?',
        es: '¿Cuál es la forma del verbo faire en imparfait con « vous »?',
      },
      options: [
        { id: 'a', text: 'vous faites' },
        { id: 'b', text: 'vous faisez' },
        { id: 'c', text: 'vous fîtes' },
        { id: 'd', text: 'vous faisiez' },
      ],
      answer: 'd',
      explanation: {
        fr: 'Nous faisons, radical « fais- », terminaison -iez : vous faisiez. « Vous faites » est le présent, « vous fîtes » le passé simple.',
        es: 'Nous faisons, raíz « fais- », terminación -iez: vous faisiez. « Vous faites » es el presente y « vous fîtes » el passé simple.',
      },
    },
    {
      id: 'quiz-imparfait-etre',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe « être » à l’imparfait avec « ils ».',
        es: 'Escribe el verbo « être » en imparfait con « ils ».',
      },
      answers: ['étaient', 'ils étaient'],
      explanation: {
        fr: 'Ils étaient : le radical d’être à l’imparfait est « ét- », la terminaison est -aient.',
        es: 'Ils étaient: la raíz de être en imparfait es « ét- » y la terminación es -aient.',
      },
    },
    {
      id: 'quiz-nous-imparfait',
      kind: 'cloze',
      prompt: {
        fr: 'Complète à l’imparfait.',
        es: 'Completa en imparfait.',
      },
      text: 'Autrefois, nous {1} près de la mer et nous {2} tous les jours.',
      gaps: [
        {
          id: '1',
          options: ['habitons', 'habitions', 'habitâmes'],
          answer: 1,
        },
        { id: '2', options: ['nagions', 'nageions', 'nageons'], answer: 0 },
      ],
      explanation: {
        fr: 'Nous habitions, nous nagions. Devant le i de -ions, « nager » n’a pas besoin de e.',
        es: 'Nous habitions, nous nagions. Delante de la i de -ions, « nager » no necesita la e.',
      },
    },
    {
      id: 'quiz-passe-simple-choisir',
      kind: 'choice',
      prompt: {
        fr: 'Mets le verbe au passé simple : « Elle (choisir) le plus petit panier. »',
        es: 'Pon el verbo en passé simple: « Elle (choisir) le plus petit panier. »',
      },
      options: [
        { id: 'a', text: 'choisissait' },
        { id: 'b', text: 'choisissa' },
        { id: 'c', text: 'choisit' },
        { id: 'd', text: 'choisa' },
      ],
      answer: 'c',
      explanation: {
        fr: '« Choisir » se conjugue comme « finir » : elle choisit. « Choisissait » est l’imparfait.',
        es: '« Choisir » se conjuga como « finir »: elle choisit. « Choisissait » es el imparfait.',
      },
    },
    {
      id: 'quiz-relier-pluriel',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque infinitif à sa forme au passé simple.',
        es: 'Une cada infinitivo con su forma en passé simple.',
      },
      pairs: [
        { id: 'p1', left: 'aller', right: 'ils allèrent' },
        { id: 'p2', left: 'dire', right: 'ils dirent' },
        { id: 'p3', left: 'pouvoir', right: 'ils purent' },
        { id: 'p4', left: 'vouloir', right: 'ils voulurent' },
        { id: 'p5', left: 'avoir', right: 'ils eurent' },
      ],
      explanation: {
        fr: 'Aller suit les verbes en -er : ils allèrent. Dire est en i : ils dirent. Pouvoir, vouloir et avoir sont en u : ils purent, ils voulurent, ils eurent.',
        es: 'Aller sigue a los verbos en -er: ils allèrent. Dire va en i: ils dirent. Pouvoir, vouloir y avoir van en u: ils purent, ils voulurent, ils eurent.',
      },
    },
    {
      id: 'quiz-ecrit',
      kind: 'truefalse',
      prompt: {
        fr: 'Le passé simple s’emploie surtout dans les récits écrits.',
        es: 'El passé simple se usa sobre todo en los relatos escritos.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. On le lit dans les contes et les romans. À l’oral, on raconte les évènements au passé composé.',
        es: 'Verdadero. Se lee en los cuentos y las novelas. Al hablar, los hechos se cuentan en passé composé.',
      },
    },
    {
      id: 'quiz-decor',
      kind: 'multi',
      prompt: {
        fr: '« Le marché était plein et les marchands criaient quand un âne renversa un panier de mangues. » Quels verbes plantent le décor ?',
        es: '« Le marché était plein et les marchands criaient quand un âne renversa un panier de mangues. » ¿Qué verbos presentan el decorado?',
      },
      options: [
        { id: 'a', text: 'était' },
        { id: 'b', text: 'criaient' },
        { id: 'c', text: 'renversa' },
      ],
      answers: ['a', 'b'],
      explanation: {
        fr: '« Était » et « criaient » sont à l’imparfait : ils décrivent le marché. « Renversa », au passé simple, est l’évènement.',
        es: '« Était » y « criaient » están en imparfait: describen el mercado. « Renversa », en passé simple, es el hecho.',
      },
    },
    {
      id: 'quiz-lion',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec dormir et réveiller : « Le vieux lion ___ sous un arbre quand un bruit le ___. »',
        es: 'Completa con dormir y réveiller: « Le vieux lion ___ sous un arbre quand un bruit le ___. »',
      },
      options: [
        { id: 'a', text: 'dormit … réveillait' },
        { id: 'b', text: 'dormait … réveilla' },
        { id: 'c', text: 'dormait … réveillait' },
        { id: 'd', text: 'dormit … réveilla' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Le lion dormait déjà : décor, imparfait. Le bruit le réveilla d’un coup : évènement, passé simple.',
        es: 'El león ya dormía: decorado, imparfait. El ruido lo despertó de golpe: hecho, passé simple.',
      },
    },
  ],
  flashcards: [
    {
      id: 'terminaisons-imparfait',
      front: {
        fr: 'Quelles sont les terminaisons de l’imparfait ?',
        es: '¿Cuáles son las terminaciones del imparfait?',
      },
      back: '-ais, -ais, -ait, -ions, -iez, -aient',
    },
    {
      id: 'radical-imparfait',
      front: {
        fr: 'Comment trouver le radical de l’imparfait ?',
        es: '¿Cómo se encuentra la raíz del imparfait?',
      },
      back: {
        fr: 'On prend le présent avec « nous » et on enlève -ons : nous finissons, je finissais. Sauf être : j’étais.',
        es: 'Se toma el presente con « nous » y se quita -ons: nous finissons, je finissais. Salvo être: j’étais.',
      },
    },
    {
      id: 'terminaisons-passe-simple-er',
      front: {
        fr: 'Quelles sont les terminaisons du passé simple des verbes en -er ?',
        es: '¿Cuáles son las terminaciones del passé simple de los verbos en -er?',
      },
      back: '-ai, -as, -a, -âmes, -âtes, -èrent',
    },
    {
      id: 'etre-passe-simple',
      front: {
        fr: 'Être au passé simple, avec « il » et avec « ils » ?',
        es: '¿Être en passé simple con « il » y con « ils »?',
      },
      back: 'il fut, ils furent',
    },
    {
      id: 'avoir-passe-simple',
      front: {
        fr: 'Avoir au passé simple, avec « il » et avec « ils » ?',
        es: '¿Avoir en passé simple con « il » y con « ils »?',
      },
      back: 'il eut, ils eurent',
    },
    {
      id: 'quatre-verbes-passe-simple',
      front: {
        fr: 'Faire, voir, prendre, venir au passé simple avec « il » ?',
        es: '¿Faire, voir, prendre y venir en passé simple con « il »?',
      },
      back: 'il fit, il vit, il prit, il vint',
    },
    {
      id: 'roles-des-temps',
      front: {
        fr: 'Dans un récit, à quoi servent l’imparfait et le passé simple ?',
        es: 'En un relato, ¿para qué sirven el imparfait y el passé simple?',
      },
      back: {
        fr: 'L’imparfait plante le décor. Le passé simple raconte les évènements.',
        es: 'El imparfait presenta el decorado. El passé simple cuenta los hechos.',
      },
    },
  ],
}
