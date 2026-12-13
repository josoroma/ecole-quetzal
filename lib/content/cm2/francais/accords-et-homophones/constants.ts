import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_ACCORDS_ET_HOMOPHONES: Lesson = {
  slug: 'accords-et-homophones',
  title: {
    fr: 'Accorder le verbe et choisir le bon homophone',
    es: 'Concordar el verbo y elegir el homófono correcto',
  },
  summary: {
    fr: 'En français, beaucoup d’accords ne s’entendent pas : il faut les raisonner. Tu vas trouver le sujet quand il se cache, accorder le participe passé et départager a et à, on et ont, ce et se.',
    es: 'En francés, muchas concordancias no se oyen: hay que razonarlas. Vas a encontrar el sujeto cuando se esconde, concordar el participio pasado y distinguir a y à, on y ont, ce y se.',
  },
  minutes: 55,
  objectives: [
    {
      fr: 'Je sais trouver le sujet d’un verbe, même loin de lui ou placé après lui, et accorder le verbe.',
      es: 'Sé encontrar el sujeto de un verbo, aunque esté lejos de él o después de él, y concordar el verbo.',
    },
    {
      fr: 'Je sais accorder un verbe qui a plusieurs sujets.',
      es: 'Sé concordar un verbo que tiene varios sujetos.',
    },
    {
      fr: 'Je sais accorder le participe passé avec être, et avec avoir quand le COD est placé avant le verbe.',
      es: 'Sé concordar el participio pasado con être, y con avoir cuando el COD va antes del verbo.',
    },
    {
      fr: 'Je sais choisir entre a et à, et et est, on et ont, son et sont, ou et où, ce et se, ces et ses grâce à un remplacement.',
      es: 'Sé elegir entre a y à, et y est, on y ont, son y sont, ou y où, ce y se, ces y ses gracias a un reemplazo.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'trouver-le-sujet',
      title: {
        fr: 'Trouver le sujet quand il se cache',
        es: 'Encontrar el sujeto cuando se esconde',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le verbe s’accorde avec son sujet. Dans « Les oiseaux chantent », le sujet est juste devant le verbe et tu le vois tout de suite. Mais le sujet est parfois loin du verbe, et un autre mot se glisse entre les deux.\n\nPour le trouver, pose la question « **Qui est-ce qui** … ? » devant le verbe. Tu peux aussi l’encadrer avec « **C’est … qui** » ou « **Ce sont … qui** ».',
            es: 'El verbo concuerda con su sujeto. En « Les oiseaux chantent », el sujeto está justo delante del verbo y lo ves enseguida. Pero a veces el sujeto está lejos del verbo y otra palabra se mete entre los dos.\n\nPara encontrarlo, haz la pregunta « **Qui est-ce qui** … ? » (¿quién o qué hace la acción?) delante del verbo. También puedes encerrarlo entre « **C’est … qui** » o « **Ce sont … qui** ».',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un sujet long, un verbe au pluriel',
            es: 'Un sujeto largo, un verbo en plural',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Les enfants de la voisine', tag: 'sujet' },
              { text: 'jouent', tag: 'verbe' },
              { text: 'dans la cour.' },
            ],
          },
          caption: {
            fr: 'Qui est-ce qui joue ? Les enfants de la voisine. Le nom qui commande l’accord est « enfants » : le verbe est au pluriel.',
            es: '¿Quién juega? Les enfants de la voisine. El sustantivo que manda en la concordancia es « enfants »: el verbo va en plural.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Deux mots qui se font passer pour le sujet',
            es: 'Dos palabras que se hacen pasar por el sujeto',
          },
          body: {
            fr: '**Un nom plus proche du verbe.** Dans « Le chien des voisins aboie », le mot « voisins » touche le verbe. Pourtant, c’est le chien qui aboie : le verbe reste au singulier.\n\n**Un pronom devant le verbe.** Dans « Mon frère les regarde », « les » n’est pas le sujet. Qui est-ce qui regarde ? Mon frère. On écrit « regarde ».',
            es: '**Un sustantivo más cerca del verbo.** En « Le chien des voisins aboie », la palabra « voisins » toca el verbo. Pero el que ladra es el perro: el verbo sigue en singular.\n\n**Un pronombre delante del verbo.** En « Mon frère les regarde », « les » no es el sujeto. ¿Quién mira? Mon frère. Se escribe « regarde ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère le sujet et le verbe',
            es: 'Ubica el sujeto y el verbo',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe'],
            sentences: [
              {
                tokens: [
                  { text: 'Les enfants de la voisine', tag: 'sujet' },
                  { text: 'jouent', tag: 'verbe' },
                  { text: 'dans la cour.' },
                ],
              },
              {
                tokens: [
                  { text: 'Le chien des voisins', tag: 'sujet' },
                  { text: 'aboie', tag: 'verbe' },
                  { text: 'toute la nuit.' },
                ],
              },
              {
                tokens: [
                  { text: 'Mon frère', tag: 'sujet' },
                  { text: 'les' },
                  { text: 'regarde', tag: 'verbe' },
                  { text: 'avec attention.' },
                ],
              },
              {
                tokens: [
                  { text: 'Chaque matin,' },
                  { text: 'les pêcheurs du village', tag: 'sujet' },
                  { text: 'préparent', tag: 'verbe' },
                  { text: 'leurs filets.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Trouve d’abord le verbe. Pose ensuite « Qui est-ce qui … ? » pour trouver son sujet.',
            es: 'Busca primero el verbo. Luego pregunta « Qui est-ce qui … ? » para encontrar su sujeto.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-maitresse',
            kind: 'choice',
            prompt: {
              fr: 'Complète avec le verbe attendre : « La maîtresse des CM2 les ___ dans la cour. »',
              es: 'Completa con el verbo attendre: « La maîtresse des CM2 les ___ dans la cour. »',
            },
            options: [
              { id: 'a', text: 'attendent' },
              { id: 'b', text: 'attend' },
              { id: 'c', text: 'attends' },
            ],
            answer: 'b',
            hint: {
              fr: 'Qui est-ce qui attend ?',
              es: '¿Quién espera? Pregunta « Qui est-ce qui attend ? ».',
            },
            explanation: {
              fr: 'C’est la maîtresse qui attend : sujet au singulier, « attend ». Les mots « des CM2 » et « les » ne sont pas le sujet.',
              es: 'La que espera es la maîtresse: sujeto en singular, « attend ». Las palabras « des CM2 » y « les » no son el sujeto.',
            },
          },
        },
      ],
    },
    {
      id: 'sujet-inverse-et-plusieurs-sujets',
      title: {
        fr: 'Accorder avec un sujet placé après le verbe ou avec plusieurs sujets',
        es: 'Concordar con un sujeto que va después del verbo o con varios sujetos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le sujet peut se trouver **après** le verbe. C’est fréquent dans les questions, et cela arrive aussi quand un complément ouvre la phrase. On parle de **sujet inversé**. La question « Qui est-ce qui … ? » marche encore.',
            es: 'El sujeto puede estar **después** del verbo. Es frecuente en las preguntas, y también pasa cuando un complemento abre la frase. Se habla de *sujet inversé* (**sujeto invertido**). La pregunta « Qui est-ce qui … ? » sigue funcionando.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le sujet après le verbe',
            es: 'El sujeto después del verbo',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Dans le ciel' },
              { text: 'volent', tag: 'verbe' },
              { text: 'deux cerfs-volants.', tag: 'sujet' },
            ],
          },
          caption: {
            fr: 'Qui est-ce qui vole ? Deux cerfs-volants. Le verbe est au pluriel.',
            es: '¿Qué vuela? Deux cerfs-volants (dos cometas). El verbo va en plural.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '« Où vont tes cousins ? » Ce sont tes cousins qui vont : pluriel.',
              es: '« Où vont tes cousins ? » Los que van son tes cousins: plural.',
            },
            {
              fr: '« Que mange la tortue ? » C’est la tortue qui mange : singulier.',
              es: '« Que mange la tortue ? » La que come es la tortue: singular.',
            },
            {
              fr: '« Entrez, disent les deux sœurs. » Ce sont les deux sœurs qui disent : pluriel.',
              es: '« Entrez, disent les deux sœurs. » Las que dicen son les deux sœurs: plural.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un verbe peut avoir **plusieurs sujets**. Additionne-les : deux sujets au singulier font un pluriel. Remplace ensuite le groupe par un pronom pour trouver la terminaison.',
            es: 'Un verbo puede tener **varios sujetos**. Súmalos: dos sujetos en singular forman un plural. Luego reemplaza el grupo por un pronombre para encontrar la terminación.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Remplacer plusieurs sujets par un pronom',
            es: 'Reemplazar varios sujetos por un pronombre',
          },
          headers: [
            { fr: 'Les sujets', es: 'Los sujetos' },
            { fr: 'Le pronom', es: 'El pronombre' },
            { fr: 'La phrase', es: 'La frase' },
          ],
          rows: [
            ['Lina et son frère', 'ils', 'Lina et son frère partent.'],
            ['Lina et Sara', 'elles', 'Lina et Sara partent.'],
            ['Toi et moi', 'nous', 'Toi et moi partons.'],
            ['Sara et moi', 'nous', 'Sara et moi partons.'],
            ['Toi et Sara', 'vous', 'Toi et Sara partez.'],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Cherche le sujet des deux côtés du verbe',
            es: 'Busca el sujeto a los dos lados del verbo',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe'],
            sentences: [
              {
                tokens: [
                  { text: 'Dans le ciel' },
                  { text: 'volent', tag: 'verbe' },
                  { text: 'deux cerfs-volants.', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Où' },
                  { text: 'vont', tag: 'verbe' },
                  { text: 'tes cousins ?', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Le vent et la pluie', tag: 'sujet' },
                  { text: 'secouent', tag: 'verbe' },
                  { text: 'les arbres.' },
                ],
              },
              {
                tokens: [
                  { text: 'Sous le pont' },
                  { text: 'passe', tag: 'verbe' },
                  { text: 'une longue pirogue.', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Ma sœur et moi', tag: 'sujet' },
                  { text: 'préparons', tag: 'verbe' },
                  { text: 'le repas.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Le sujet n’est pas toujours le premier groupe de la phrase.',
            es: 'El sujeto no siempre es el primer grupo de la frase.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-inverse-plusieurs',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la forme qui s’accorde avec le sujet.',
              es: 'Elige la forma que concuerda con el sujeto.',
            },
            text: 'Sur la colline {1} trois maisons. Yanis et toi {2} les voir d’ici.',
            gaps: [
              { id: '1', options: ['se dresse', 'se dressent'], answer: 1 },
              { id: '2', options: ['pouvez', 'peuvent', 'peux'], answer: 0 },
            ],
            hint: {
              fr: 'Premier verbe : le sujet est après lui. Second verbe : remplace « Yanis et toi » par un pronom.',
              es: 'Primer verbo: el sujeto va después. Segundo verbo: reemplaza « Yanis et toi » por un pronombre.',
            },
            explanation: {
              fr: 'Ce sont trois maisons qui se dressent : pluriel. « Yanis et toi », c’est « vous » : vous pouvez.',
              es: 'Las que se alzan son trois maisons: plural. « Yanis et toi » equivale a « vous »: vous pouvez.',
            },
          },
        },
      ],
    },
    {
      id: 'participe-passe-avec-etre',
      title: {
        fr: 'Accorder le participe passé employé avec être',
        es: 'Concordar el participio pasado usado con être',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Le voyageur est fatigué. La voyageuse est fatiguée. » Le mot « fatigué » se comporte comme un adjectif : il prend la marque du féminin et celle du pluriel.\n\nTous les participes passés employés avec **être** font de même. Ils s’accordent **avec le sujet** : -e au féminin, -s au pluriel, -es au féminin pluriel.',
            es: '« Le voyageur est fatigué. La voyageuse est fatiguée. » La palabra « fatigué » se comporta como un adjetivo: lleva la marca del femenino y la del plural.\n\nTodos los participios pasados usados con **être** hacen lo mismo. Concuerdan **con el sujeto**: -e en femenino, -s en plural, -es en femenino plural.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le verbe arriver au passé composé, selon le sujet',
            es: 'El verbo arriver en passé composé, según el sujeto',
          },
          headers: [
            { fr: 'Sujet', es: 'Sujeto' },
            'Passé composé',
            { fr: 'Accord', es: 'Concordancia' },
          ],
          rows: [
            [
              'Malik',
              'est arrivé',
              { fr: 'masculin singulier', es: 'masculino singular' },
            ],
            [
              'Lina',
              'est arrivée',
              { fr: 'féminin singulier : -e', es: 'femenino singular: -e' },
            ],
            [
              'Malik et Omar',
              'sont arrivés',
              { fr: 'masculin pluriel : -s', es: 'masculino plural: -s' },
            ],
            [
              'Lina et Sara',
              'sont arrivées',
              { fr: 'féminin pluriel : -es', es: 'femenino plural: -es' },
            ],
            [
              'Lina et Malik',
              'sont arrivés',
              {
                fr: 'un féminin et un masculin : masculin pluriel',
                es: 'un femenino y un masculino: masculino plural',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Accorde le participe passé comme un adjectif',
            es: 'Concuerda el participio pasado como un adjetivo',
          },
          lab: {
            id: 'agreement',
            phrases: [
              {
                ms: ['un', 'joueur', 'blessé'],
                fs: ['une', 'joueuse', 'blessée'],
                mp: ['des', 'joueurs', 'blessés'],
                fp: ['des', 'joueuses', 'blessées'],
              },
              {
                ms: ['le', 'cousin', 'surpris'],
                fs: ['la', 'cousine', 'surprise'],
                mp: ['les', 'cousins', 'surpris'],
                fp: ['les', 'cousines', 'surprises'],
              },
              {
                ms: ['ce', 'chat', 'endormi'],
                fs: ['cette', 'chatte', 'endormie'],
                mp: ['ces', 'chats', 'endormis'],
                fp: ['ces', 'chattes', 'endormies'],
              },
              {
                ms: ['un', 'élève', 'assis'],
                fs: ['une', 'élève', 'assise'],
                mp: ['des', 'élèves', 'assis'],
                fp: ['des', 'élèves', 'assises'],
              },
            ],
          },
          caption: {
            fr: 'Blessé, surpris, endormi, assis sont des participes passés. Dans un groupe nominal, ils s’accordent avec le nom. Après être, ils s’accordent de la même façon avec le sujet.',
            es: 'Blessé, surpris, endormi, assis son participios pasados. En un grupo nominal concuerdan con el sustantivo. Después de être concuerdan de la misma manera con el sujeto.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Après être, cherche toujours le sujet',
            es: 'Después de être, busca siempre el sujeto',
          },
          body: {
            fr: 'L’adjectif attribut suit la même règle que le participe passé : « Elles sont contentes. » « Les mangues sont mûres. »\n\nUn participe passé qui finit déjà par s ne change pas au masculin pluriel : il est surpris, ils sont surpris.',
            es: 'El adjetivo atributo sigue la misma regla que el participio pasado: « Elles sont contentes. » « Les mangues sont mûres. »\n\nUn participio pasado que ya termina en s no cambia en masculino plural: il est surpris, ils sont surpris.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-parties',
            kind: 'choice',
            prompt: {
              fr: 'Complète avec le participe passé de partir : « Mes tantes sont ___ hier soir. »',
              es: 'Completa con el participio pasado de partir: « Mes tantes sont ___ hier soir. »',
            },
            options: [
              { id: 'a', text: 'parti' },
              { id: 'b', text: 'partie' },
              { id: 'c', text: 'partis' },
              { id: 'd', text: 'parties' },
            ],
            answer: 'd',
            hint: {
              fr: 'L’auxiliaire est être. Quel est le genre et le nombre du sujet ?',
              es: 'El auxiliar es être. ¿Cuál es el género y el número del sujeto?',
            },
            explanation: {
              fr: '« Mes tantes » est au féminin pluriel. Avec être, le participe passé s’accorde avec le sujet : parties.',
              es: '« Mes tantes » está en femenino plural. Con être, el participio pasado concuerda con el sujeto: parties.',
            },
          },
        },
      ],
    },
    {
      id: 'participe-passe-avec-avoir',
      title: {
        fr: 'Accorder le participe passé employé avec avoir',
        es: 'Concordar el participio pasado usado con avoir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avec **avoir**, le participe passé ne s’accorde **jamais avec le sujet** : « Elles ont chanté. » « Nous avons fini. »\n\nIl s’accorde dans un seul cas : quand le **complément d’objet direct** (COD) est placé **avant** le verbe. Le COD répond à la question « qui ? » ou « quoi ? » posée après le verbe.',
            es: 'Con **avoir**, el participio pasado **nunca concuerda con el sujeto**: « Elles ont chanté. » « Nous avons fini. »\n\nConcuerda en un solo caso: cuando el *complément d’objet direct* (**COD**, objeto directo) está **antes** del verbo. El COD responde a la pregunta « qui ? » o « quoi ? » hecha después del verbo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Chercher le COD et regarder sa place',
            es: 'Buscar el COD y mirar su lugar',
          },
          headers: [
            { fr: 'Phrase', es: 'Frase' },
            { fr: 'Le COD', es: 'El COD' },
            { fr: 'Accord', es: 'Concordancia' },
          ],
          rows: [
            [
              'Sara a mangé les mangues.',
              {
                fr: '« les mangues », après le verbe',
                es: '« les mangues », después del verbo',
              },
              { fr: 'aucun : mangé', es: 'ninguna: mangé' },
            ],
            [
              'Sara les a mangées.',
              {
                fr: '« les » (les mangues), avant le verbe',
                es: '« les » (les mangues), antes del verbo',
              },
              {
                fr: 'féminin pluriel : mangées',
                es: 'femenino plural: mangées',
              },
            ],
            [
              'Les mangues que Sara a mangées étaient mûres.',
              {
                fr: '« que » (les mangues), avant le verbe',
                es: '« que » (les mangues), antes del verbo',
              },
              {
                fr: 'féminin pluriel : mangées',
                es: 'femenino plural: mangées',
              },
            ],
            [
              'Sara a bien mangé.',
              { fr: 'pas de COD', es: 'no hay COD' },
              { fr: 'aucun : mangé', es: 'ninguna: mangé' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Écrire « la lettre que j’ai (écrire) »',
            es: 'Escribir « la lettre que j’ai (écrire) »',
          },
          steps: [
            {
              text: {
                fr: 'L’auxiliaire est avoir. Je ne regarde pas le sujet « j’ ».',
                es: 'El auxiliar es avoir. No miro el sujeto « j’ ».',
              },
            },
            {
              text: {
                fr: 'Je cherche le COD : j’ai écrit quoi ? « Que », qui remplace « la lettre ».',
                es: 'Busco el COD: j’ai écrit quoi ? « Que », que reemplaza a « la lettre ».',
              },
            },
            {
              text: {
                fr: 'Ce COD est placé avant le verbe. Le participe passé s’accorde avec lui.',
                es: 'Ese COD está antes del verbo. El participio pasado concuerda con él.',
              },
            },
            {
              text: {
                fr: '« La lettre » est au féminin singulier : **la lettre que j’ai écrite**.',
                es: '« La lettre » está en femenino singular: **la lettre que j’ai écrite**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Deux cas à reconnaître',
            es: 'Dos casos que hay que reconocer',
          },
          body: {
            fr: 'Le COD placé avant le verbe est le plus souvent un pronom : **la**, **l’**, **les**, ou bien **que**. Quand tu vois l’un de ces mots devant l’auxiliaire avoir, demande-toi ce qu’il remplace.',
            es: 'El COD que va antes del verbo es casi siempre un pronombre: **la**, **l’**, **les**, o bien **que**. Cuando veas una de estas palabras delante del auxiliar avoir, pregúntate a qué reemplaza.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cles',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne écriture du participe passé.',
              es: 'Elige la escritura correcta del participio pasado.',
            },
            text: 'J’ai {1} mes clés. Je les ai {2} sous le lit.',
            gaps: [
              { id: '1', options: ['perdu', 'perdues', 'perdus'], answer: 0 },
              {
                id: '2',
                options: ['retrouvé', 'retrouvés', 'retrouvées'],
                answer: 2,
              },
            ],
            hint: {
              fr: 'Dans chaque phrase, trouve le COD et regarde s’il est avant ou après le verbe.',
              es: 'En cada frase, busca el COD y mira si está antes o después del verbo.',
            },
            explanation: {
              fr: '« Mes clés » est après le verbe : perdu. « Les » remplace « mes clés », féminin pluriel, et il est avant le verbe : retrouvées.',
              es: '« Mes clés » está después del verbo: perdu. « Les » reemplaza a « mes clés », femenino plural, y está antes del verbo: retrouvées.',
            },
          },
        },
      ],
    },
    {
      id: 'homophones-avec-un-verbe',
      title: {
        fr: 'Reconnaître le verbe dans a, est, ont, sont',
        es: 'Reconocer el verbo en a, est, ont, sont',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Il a un vélo » et « il va à l’école » : les mots « a » et « à » se prononcent de la même façon. Ce sont des **homophones**. Ils n’ont ni le même sens ni la même classe grammaticale.\n\nQuatre paires se règlent avec un seul test. Dans chacune, l’un des deux mots est un **verbe** au présent. Mets la phrase à l’**imparfait** : si le mot change, c’est le verbe.',
            es: '« Il a un vélo » e « il va à l’école »: las palabras « a » y « à » se pronuncian igual. Son *homophones* (**homófonos**). No tienen ni el mismo significado ni la misma clase gramatical.\n\nCuatro pares se resuelven con una sola prueba. En cada uno, una de las dos palabras es un **verbo** en presente. Pon la frase en **imparfait**: si la palabra cambia, es el verbo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le test de l’imparfait pour quatre paires',
            es: 'La prueba del imparfait para cuatro pares',
          },
          headers: [
            { fr: 'Le verbe', es: 'El verbo' },
            { fr: 'Son test', es: 'Su prueba' },
            { fr: 'L’autre mot', es: 'La otra palabra' },
            { fr: 'Ce qu’il est', es: 'Lo que es' },
          ],
          rows: [
            [
              'a (avoir)',
              { fr: 'on peut dire « avait »', es: 'se puede decir « avait »' },
              'à',
              {
                fr: 'une préposition : à l’école, à midi',
                es: 'una preposición: à l’école, à midi',
              },
            ],
            [
              'est (être)',
              { fr: 'on peut dire « était »', es: 'se puede decir « était »' },
              'et',
              {
                fr: 'une conjonction qui ajoute : « et puis »',
                es: 'una conjunción que añade: « et puis »',
              },
            ],
            [
              'ont (avoir)',
              {
                fr: 'on peut dire « avaient »',
                es: 'se puede decir « avaient »',
              },
              'on',
              {
                fr: 'un pronom sujet : on peut dire « il »',
                es: 'un pronombre sujeto: se puede decir « il »',
              },
            ],
            [
              'sont (être)',
              {
                fr: 'on peut dire « étaient »',
                es: 'se puede decir « étaient »',
              },
              'son',
              {
                fr: 'un déterminant : on peut dire « mon »',
                es: 'un determinante: se puede decir « mon »',
              },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compléter « Inès … donné son livre … Malik »',
            es: 'Completar « Inès … donné son livre … Malik »',
          },
          steps: [
            {
              text: {
                fr: 'Premier mot. J’essaie « avait » : « Inès avait donné son livre ». La phrase se dit. C’est le verbe avoir : **a**.',
                es: 'Primera palabra. Pruebo con « avait »: « Inès avait donné son livre ». La frase se puede decir. Es el verbo avoir: **a**.',
              },
            },
            {
              text: {
                fr: 'Second mot. J’essaie « avait » : « son livre avait Malik ». La phrase ne veut plus rien dire. C’est la préposition : **à**.',
                es: 'Segunda palabra. Pruebo con « avait »: « son livre avait Malik ». La frase ya no quiere decir nada. Es la preposición: **à**.',
              },
            },
            {
              text: {
                fr: 'La phrase complète : **Inès a donné son livre à Malik.**',
                es: 'La frase completa: **Inès a donné son livre à Malik.**',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Donne sa classe à chaque petit mot',
            es: 'Dale su clase a cada palabrita',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: [
              'verbe',
              'preposition',
              'conjonction',
              'pronom',
              'determinant',
            ],
            sentences: [
              {
                tokens: [
                  { text: 'Inès' },
                  { text: 'a prêté', tag: 'verbe' },
                  { text: 'son', tag: 'determinant' },
                  { text: 'livre' },
                  { text: 'à', tag: 'preposition' },
                  { text: 'Malik.' },
                ],
              },
              {
                tokens: [
                  { text: 'Le', tag: 'determinant' },
                  { text: 'bus' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'en', tag: 'preposition' },
                  { text: 'retard' },
                  { text: 'et', tag: 'conjonction' },
                  { text: 'il', tag: 'pronom' },
                  { text: 'pleut.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'On', tag: 'pronom' },
                  { text: 'regarde', tag: 'verbe' },
                  { text: 'les', tag: 'determinant' },
                  { text: 'oiseaux :' },
                  { text: 'ils', tag: 'pronom' },
                  { text: 'ont', tag: 'verbe' },
                  { text: 'faim.' },
                ],
              },
              {
                tokens: [
                  { text: 'Ses', tag: 'determinant' },
                  { text: 'cousins' },
                  { text: 'sont', tag: 'verbe' },
                  { text: 'à', tag: 'preposition' },
                  { text: 'la', tag: 'determinant' },
                  { text: 'plage.' },
                ],
              },
              {
                tokens: [
                  { text: 'Son', tag: 'determinant' },
                  { text: 'frère' },
                  { text: 'a', tag: 'verbe' },
                  { text: 'un', tag: 'determinant' },
                  { text: 'vélo' },
                  { text: 'et', tag: 'conjonction' },
                  { text: 'un', tag: 'determinant' },
                  { text: 'ballon.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Avant de choisir, mets la phrase à l’imparfait dans ta tête. Le mot qui change est le verbe.',
            es: 'Antes de elegir, pon la frase en imparfait mentalmente. La palabra que cambia es el verbo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-chiot',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le bon mot.',
              es: 'Elige la palabra correcta.',
            },
            text: 'Mon cousin {1} un chiot {2} il en {3} très fier.',
            gaps: [
              { id: '1', options: ['à', 'a'], answer: 1 },
              { id: '2', options: ['et', 'est'], answer: 0 },
              { id: '3', options: ['et', 'est'], answer: 1 },
            ],
            hint: {
              fr: 'Dis la phrase à l’imparfait. Quels mots changent ?',
              es: 'Di la frase en imparfait. ¿Qué palabras cambian?',
            },
            explanation: {
              fr: '« Mon cousin avait un chiot et il en était très fier. » Les mots qui changent sont des verbes : a, est. Celui qui ne change pas est « et ».',
              es: '« Mon cousin avait un chiot et il en était très fier. » Las palabras que cambian son verbos: a, est. La que no cambia es « et ».',
            },
          },
        },
      ],
    },
    {
      id: 'ou-ce-se-ces-ses',
      title: {
        fr: 'Départager ou et où, ce et se, ces et ses',
        es: 'Distinguir ou y où, ce y se, ces y ses',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans ces trois paires, aucun des deux mots n’est un verbe. Le test de l’imparfait ne sert donc à rien. Chaque paire a son propre remplacement.',
            es: 'En estos tres pares, ninguna de las dos palabras es un verbo. Por eso la prueba del imparfait no sirve. Cada par tiene su propio reemplazo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un remplacement pour chaque mot',
            es: 'Un reemplazo para cada palabra',
          },
          headers: [
            { fr: 'Le mot', es: 'La palabra' },
            { fr: 'Ce qu’il dit', es: 'Lo que dice' },
            { fr: 'Le test', es: 'La prueba' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              'ou',
              { fr: 'un choix', es: 'una elección' },
              {
                fr: 'on peut dire « ou bien »',
                es: 'se puede decir « ou bien »',
              },
              'Tu veux du jus ou de l’eau ?',
            ],
            [
              'où',
              {
                fr: 'un lieu, parfois un moment',
                es: 'un lugar, a veces un momento',
              },
              {
                fr: '« ou bien » ne marche pas',
                es: '« ou bien » no funciona',
              },
              'Où habites-tu ?',
            ],
            [
              'se, s’',
              {
                fr: 'un pronom collé au verbe',
                es: 'un pronombre pegado al verbo',
              },
              {
                fr: 'avec « je », il devient « me »',
                es: 'con « je », pasa a « me »',
              },
              'Il se lave. Je me lave.',
            ],
            [
              'ce',
              {
                fr: 'un déterminant devant un nom',
                es: 'un determinante delante de un sustantivo',
              },
              {
                fr: 'on peut dire « un » ou ajouter « -là »',
                es: 'se puede decir « un » o añadir « -là »',
              },
              'Ce chien aboie.',
            ],
            [
              'ses',
              {
                fr: 'les siens, les siennes',
                es: 'los suyos, las suyas',
              },
              {
                fr: 'au singulier : son, sa',
                es: 'en singular: son, sa',
              },
              'Elle range ses livres.',
            ],
            [
              'ces',
              {
                fr: 'ceux-là, celles-là : on les montre',
                es: 'esos, esas: se señalan',
              },
              {
                fr: 'au singulier : ce, cet, cette',
                es: 'en singular: ce, cet, cette',
              },
              'Regarde ces nuages.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce devant être, que et qui',
            es: 'Ce delante de être, que y qui',
          },
          body: {
            fr: 'On écrit aussi « ce » dans « ce sont », « ce que », « ce qui » : « Ce sont mes amis. » « Dis-moi ce que tu veux. » Dans ces tournures, « ce » veut dire « cela ».',
            es: 'También se escribe « ce » en « ce sont », « ce que », « ce qui »: « Ce sont mes amis. » « Dis-moi ce que tu veux. » En estas expresiones, « ce » quiere decir « cela » (eso).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compléter « Léa … coiffe devant … miroir »',
            es: 'Completar « Léa … coiffe devant … miroir »',
          },
          steps: [
            {
              text: {
                fr: 'Premier mot. Il est devant le verbe « coiffe ». Avec « je », la phrase devient « je me coiffe ». C’est le pronom : **se**.',
                es: 'Primera palabra. Está delante del verbo « coiffe ». Con « je », la frase pasa a « je me coiffe ». Es el pronombre: **se**.',
              },
            },
            {
              text: {
                fr: 'Second mot. Il est devant le nom « miroir ». « Devant un miroir » se dit. C’est le déterminant : **ce**.',
                es: 'Segunda palabra. Está delante del sustantivo « miroir ». « Devant un miroir » se puede decir. Es el determinante: **ce**.',
              },
            },
            {
              text: {
                fr: 'La phrase complète : **Léa se coiffe devant ce miroir.**',
                es: 'La frase completa: **Léa se coiffe devant ce miroir.**',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-paolo',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le bon mot.',
              es: 'Elige la palabra correcta.',
            },
            text: 'Paolo {1} lève tôt. Il prépare {2} affaires pour l’école.',
            gaps: [
              { id: '1', options: ['ce', 'se'], answer: 1 },
              { id: '2', options: ['ses', 'ces'], answer: 0 },
            ],
            hint: {
              fr: 'Le premier mot est-il devant un verbe ou devant un nom ? À qui sont les affaires ?',
              es: '¿La primera palabra está delante de un verbo o de un sustantivo? ¿De quién son las cosas?',
            },
            explanation: {
              fr: '« Je me lève » : devant le verbe, on écrit « se ». Les affaires sont celles de Paolo, les siennes : « ses ».',
              es: '« Je me lève »: delante del verbo se escribe « se ». Las cosas son de Paolo, las suyas: « ses ».',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le verbe s’accorde avec son **sujet**. Pour le trouver, demande « Qui est-ce qui … ? » : le sujet peut être loin du verbe ou placé après lui.',
      es: 'El verbo concuerda con su **sujeto**. Para encontrarlo, pregunta « Qui est-ce qui … ? »: el sujeto puede estar lejos del verbo o después de él.',
    },
    {
      fr: 'Plusieurs sujets font un pluriel. « Toi et moi », c’est **nous** ; « toi et Sara », c’est **vous**.',
      es: 'Varios sujetos forman un plural. « Toi et moi » equivale a **nous**; « toi et Sara » equivale a **vous**.',
    },
    {
      fr: 'Avec **être**, le participe passé s’accorde avec le sujet : elles sont arrivées.',
      es: 'Con **être**, el participio pasado concuerda con el sujeto: elles sont arrivées.',
    },
    {
      fr: 'Avec **avoir**, il ne s’accorde jamais avec le sujet. Il s’accorde avec le COD quand celui-ci est avant le verbe : je les ai mangées.',
      es: 'Con **avoir**, nunca concuerda con el sujeto. Concuerda con el COD cuando este va antes del verbo: je les ai mangées.',
    },
    {
      fr: '**a**, **est**, **ont**, **sont** sont des verbes : à l’imparfait, ils deviennent avait, était, avaient, étaient. Sinon, écris à, et, on, son.',
      es: '**a**, **est**, **ont**, **sont** son verbos: en imparfait pasan a avait, était, avaient, étaient. Si no, escribe à, et, on, son.',
    },
    {
      fr: '**ou** = ou bien ; **se** devant un verbe (je me…) ; **ses** = les siens ; **ces** = ceux-là.',
      es: '**ou** = ou bien; **se** delante de un verbo (je me…); **ses** = los suyos; **ces** = esos.',
    },
  ],
  terms: [
    {
      term: { fr: 'sujet', es: 'sujet (sujeto)' },
      definition: {
        fr: 'Le mot ou le groupe qui commande l’accord du verbe. Il répond à « Qui est-ce qui … ? ».',
        es: 'La palabra o el grupo que manda en la concordancia del verbo. Responde a « Qui est-ce qui … ? ».',
      },
    },
    {
      term: { fr: 'sujet inversé', es: 'sujet inversé (sujeto invertido)' },
      definition: {
        fr: 'Un sujet placé après le verbe : « Où vont tes cousins ? »',
        es: 'Un sujeto que va después del verbo: « Où vont tes cousins ? »',
      },
    },
    {
      term: { fr: 'accord', es: 'accord (concordancia)' },
      definition: {
        fr: 'Le changement d’un mot pour suivre le genre, le nombre ou la personne d’un autre mot.',
        es: 'El cambio de una palabra para seguir el género, el número o la persona de otra palabra.',
      },
    },
    {
      term: {
        fr: 'participe passé',
        es: 'participe passé (participio pasado)',
      },
      definition: {
        fr: 'La forme du verbe qui suit l’auxiliaire être ou avoir : arrivé, fini, pris.',
        es: 'La forma del verbo que va después del auxiliar être o avoir: arrivé, fini, pris.',
      },
    },
    {
      term: {
        fr: 'complément d’objet direct (COD)',
        es: 'complément d’objet direct, COD (objeto directo)',
      },
      definition: {
        fr: 'Le complément qui répond à « qui ? » ou « quoi ? » après le verbe : elle mange une mangue.',
        es: 'El complemento que responde a « qui ? » o « quoi ? » después del verbo: elle mange une mangue.',
      },
    },
    {
      term: { fr: 'homophones', es: 'homophones (homófonos)' },
      definition: {
        fr: 'Des mots qui se prononcent de la même façon mais ne s’écrivent pas pareil : a et à, on et ont.',
        es: 'Palabras que se pronuncian igual pero no se escriben igual: a y à, on y ont.',
      },
    },
  ],
  practice: [
    {
      id: 'trouver-sujet',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Le chien des voisins aboie toute la nuit », quel est le sujet du verbe ?',
        es: 'En « Le chien des voisins aboie toute la nuit », ¿cuál es el sujeto del verbo?',
      },
      options: [
        { id: 'a', text: 'des voisins' },
        { id: 'b', text: 'Le chien des voisins' },
        { id: 'c', text: 'toute la nuit' },
        { id: 'd', text: 'aboie' },
      ],
      answer: 'b',
      hint: {
        fr: 'Pose la question : qui est-ce qui aboie ?',
        es: 'Haz la pregunta: « Qui est-ce qui aboie ? ».',
      },
      explanation: {
        fr: 'C’est le chien des voisins qui aboie. Le nom principal du groupe est « chien », au singulier : le verbe est au singulier.',
        es: 'El que ladra es le chien des voisins. El sustantivo principal del grupo es « chien », en singular: el verbo va en singular.',
      },
    },
    {
      id: 'accord-ecran',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la forme qui s’accorde avec le sujet.',
        es: 'Elige la forma que concuerda con el sujeto.',
      },
      text: 'Le panier de mangues {1} lourd. Les mangues du panier {2} mûres. Mon frère les {3} au marché.',
      gaps: [
        { id: '1', options: ['sont', 'est'], answer: 1 },
        { id: '2', options: ['sont', 'est'], answer: 0 },
        { id: '3', options: ['vendent', 'vend', 'vends'], answer: 1 },
      ],
      hint: {
        fr: 'Pour chaque verbe, demande « Qui est-ce qui … ? ». Ne te fie pas au mot le plus proche.',
        es: 'Para cada verbo, pregunta « Qui est-ce qui … ? ». No te fíes de la palabra más cercana.',
      },
      explanation: {
        fr: 'C’est le panier qui est lourd. Ce sont les mangues qui sont mûres. C’est mon frère qui vend : « les » n’est pas le sujet.',
        es: 'El que pesa es le panier. Las que están maduras son les mangues. El que vende es mon frère: « les » no es el sujeto.',
      },
    },
    {
      id: 'sujet-inverse',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le verbe pousser : « Au bord de la rivière ___ de grands arbres. »',
        es: 'Completa con el verbo pousser: « Au bord de la rivière ___ de grands arbres. »',
      },
      options: [
        { id: 'a', text: 'pousse' },
        { id: 'b', text: 'pousses' },
        { id: 'c', text: 'poussent' },
      ],
      answer: 'c',
      hint: {
        fr: 'Le sujet n’est pas devant le verbe. Qui est-ce qui pousse ?',
        es: 'El sujeto no está delante del verbo. « Qui est-ce qui pousse ? »',
      },
      explanation: {
        fr: 'Ce sont de grands arbres qui poussent. Le sujet est après le verbe et il est au pluriel : poussent.',
        es: 'Los que crecen son de grands arbres. El sujeto va después del verbo y está en plural: poussent.',
      },
    },
    {
      id: 'relier-sujets',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque sujet à la forme du verbe partir qui lui convient.',
        es: 'Une cada sujeto con la forma del verbo partir que le corresponde.',
      },
      pairs: [
        { id: 'p1', left: 'Toi et moi', right: 'partons' },
        { id: 'p2', left: 'Toi et Sofía', right: 'partez' },
        { id: 'p3', left: 'Sofía et Kenji', right: 'partent' },
        { id: 'p4', left: 'Sofía', right: 'part' },
      ],
      hint: {
        fr: 'Remplace chaque groupe par un pronom : nous, vous, ils ou elle.',
        es: 'Reemplaza cada grupo por un pronombre: nous, vous, ils o elle.',
      },
      explanation: {
        fr: 'Toi et moi : nous partons. Toi et Sofía : vous partez. Sofía et Kenji : ils partent. Sofía : elle part.',
        es: 'Toi et moi: nous partons. Toi et Sofía: vous partez. Sofía et Kenji: ils partent. Sofía: elle part.',
      },
    },
    {
      id: 'classer-participes',
      kind: 'classify',
      prompt: {
        fr: 'Chaque phrase se termine par le participe passé de partir. Range-la dans la boîte de la bonne écriture.',
        es: 'Cada frase termina con el participio pasado de partir. Colócala en la caja de la escritura correcta.',
      },
      categories: [
        { id: 'ms', label: 'parti' },
        { id: 'fs', label: 'partie' },
        { id: 'mp', label: 'partis' },
        { id: 'fp', label: 'parties' },
      ],
      items: [
        { id: 's1', text: 'Mon oncle est …', category: 'ms' },
        { id: 's2', text: 'Ma tante est …', category: 'fs' },
        { id: 's3', text: 'Mes oncles sont …', category: 'mp' },
        { id: 's4', text: 'Mes tantes sont …', category: 'fp' },
        { id: 's5', text: 'Lina et Sara sont …', category: 'fp' },
        { id: 's6', text: 'Lina et Omar sont …', category: 'mp' },
        { id: 's7', text: 'Le train est …', category: 'ms' },
        { id: 's8', text: 'La pirogue est …', category: 'fs' },
      ],
      hint: {
        fr: 'Avec être, regarde le sujet : masculin ou féminin, singulier ou pluriel ?',
        es: 'Con être, mira el sujeto: ¿masculino o femenino, singular o plural?',
      },
      explanation: {
        fr: 'Le participe passé prend -e avec un sujet féminin et -s avec un sujet pluriel. Un féminin et un masculin ensemble donnent le masculin pluriel : Lina et Omar sont partis.',
        es: 'El participio pasado lleva -e con un sujeto femenino y -s con un sujeto plural. Un femenino y un masculino juntos dan masculino plural: Lina et Omar sont partis.',
      },
    },
    {
      id: 'ecrire-tombees',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le participe passé de tomber comme il faut : « Les filles sont ___ dans la boue. »',
        es: 'Escribe bien el participio pasado de tomber: « Les filles sont ___ dans la boue. »',
      },
      answers: ['tombées'],
      hint: {
        fr: 'L’auxiliaire est être : le participe passé s’accorde avec le sujet.',
        es: 'El auxiliar es être: el participio pasado concuerda con el sujeto.',
      },
      explanation: {
        fr: '« Les filles » est au féminin pluriel : tombées, avec -es.',
        es: '« Les filles » está en femenino plural: tombées, con -es.',
      },
    },
    {
      id: 'vrai-faux-elles-ont',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Elles ont chanté », le participe passé s’accorde avec « elles ».',
        es: 'En « Elles ont chanté », el participio pasado concuerda con « elles ».',
      },
      answer: false,
      hint: {
        fr: 'Quel est l’auxiliaire de cette phrase ?',
        es: '¿Cuál es el auxiliar de esta frase?',
      },
      explanation: {
        fr: 'Faux. L’auxiliaire est avoir : le participe passé ne s’accorde pas avec le sujet. On écrit « chanté ».',
        es: 'Falso. El auxiliar es avoir: el participio pasado no concuerda con el sujeto. Se escribe « chanté ».',
      },
    },
    {
      id: 'cod-avant',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le participe passé de chanter : « Ces chansons, je les ai ___ hier. »',
        es: 'Completa con el participio pasado de chanter: « Ces chansons, je les ai ___ hier. »',
      },
      options: [
        { id: 'a', text: 'chanté' },
        { id: 'b', text: 'chantés' },
        { id: 'c', text: 'chantées' },
        { id: 'd', text: 'chanter' },
      ],
      answer: 'c',
      hint: {
        fr: 'J’ai chanté quoi ? Où se trouve ce COD, et que remplace-t-il ?',
        es: 'J’ai chanté quoi ? ¿Dónde está ese COD y a qué reemplaza?',
      },
      explanation: {
        fr: 'Le COD « les » remplace « ces chansons », féminin pluriel. Il est avant le verbe : chantées.',
        es: 'El COD « les » reemplaza a « ces chansons », femenino plural. Está antes del verbo: chantées.',
      },
    },
    {
      id: 'homophones-on-son',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon mot.',
        es: 'Elige la palabra correcta.',
      },
      text: 'Les élèves {1} fini. {2} range les cahiers et Karim prend {3} sac.',
      gaps: [
        { id: '1', options: ['on', 'ont'], answer: 1 },
        { id: '2', options: ['On', 'Ont'], answer: 0 },
        { id: '3', options: ['sont', 'son'], answer: 1 },
      ],
      hint: {
        fr: 'Essaie « avaient » et « étaient ». Si la phrase ne se dit plus, ce n’est pas le verbe.',
        es: 'Prueba con « avaient » y « étaient ». Si la frase ya no se puede decir, no es el verbo.',
      },
      explanation: {
        fr: '« Les élèves avaient fini » : ont. « Il range les cahiers » : on. « Karim prend mon sac » : son.',
        es: '« Les élèves avaient fini »: ont. « Il range les cahiers »: on. « Karim prend mon sac »: son.',
      },
    },
    {
      id: 'homophones-a-et',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon mot.',
        es: 'Elige la palabra correcta.',
      },
      text: 'Ma tante {1} un jardin {2} Cartago. Il {3} grand {4} plein de fleurs.',
      gaps: [
        { id: '1', options: ['a', 'à'], answer: 0 },
        { id: '2', options: ['a', 'à'], answer: 1 },
        { id: '3', options: ['et', 'est'], answer: 1 },
        { id: '4', options: ['et', 'est'], answer: 0 },
      ],
      hint: {
        fr: 'Mets les deux phrases à l’imparfait. Les mots qui changent sont les verbes.',
        es: 'Pon las dos frases en imparfait. Las palabras que cambian son los verbos.',
      },
      explanation: {
        fr: '« Ma tante avait un jardin à Cartago. Il était grand et plein de fleurs. » Les verbes sont « a » et « est ».',
        es: '« Ma tante avait un jardin à Cartago. Il était grand et plein de fleurs. » Los verbos son « a » y « est ».',
      },
    },
    {
      id: 'homophones-ce-ou-ses',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon mot.',
        es: 'Elige la palabra correcta.',
      },
      text: '{1} matin, Yara {2} demande {3} elle a posé {4} lunettes.',
      gaps: [
        { id: '1', options: ['Se', 'Ce'], answer: 1 },
        { id: '2', options: ['se', 'ce'], answer: 0 },
        { id: '3', options: ['ou', 'où'], answer: 1 },
        { id: '4', options: ['ces', 'ses'], answer: 1 },
      ],
      hint: {
        fr: 'Devant un nom ou devant un verbe ? « Ou bien » marche-t-il ? À qui sont les lunettes ?',
        es: '¿Delante de un sustantivo o de un verbo? ¿Funciona « ou bien »? ¿De quién son los anteojos?',
      },
      explanation: {
        fr: '« Ce matin » : devant un nom. « Yara se demande » : devant un verbe. « Où » dit un lieu. « Ses lunettes » : les siennes.',
        es: '« Ce matin »: delante de un sustantivo. « Yara se demande »: delante de un verbo. « Où » dice un lugar. « Ses lunettes »: las suyas.',
      },
    },
    {
      id: 'phrase-sans-erreur',
      kind: 'choice',
      prompt: {
        fr: 'Diego relit sa dictée. Quelle phrase est écrite sans erreur ?',
        es: 'Diego revisa su dictado. ¿Qué frase está escrita sin errores?',
      },
      options: [
        { id: 'a', text: 'Les amies de mon frère est arrivée à midi.' },
        { id: 'b', text: 'Les amies de mon frère sont arrivés a midi.' },
        { id: 'c', text: 'Les amies de mon frère sont arrivées à midi.' },
        { id: 'd', text: 'Les amies de mon frère son arrivées à midi.' },
      ],
      answer: 'c',
      hint: {
        fr: 'Vérifie trois choses : le sujet du verbe, l’accord du participe passé, puis a ou à.',
        es: 'Comprueba tres cosas: el sujeto del verbo, la concordancia del participio pasado y luego a o à.',
      },
      explanation: {
        fr: 'Ce sont les amies qui arrivent : « sont », le verbe être. Sujet féminin pluriel : « arrivées ». Devant « midi », on ne peut pas dire « avait » : « à ».',
        es: 'Las que llegan son les amies: « sont », el verbo être. Sujeto femenino plural: « arrivées ». Delante de « midi » no se puede decir « avait »: « à ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-feuilles',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le verbe tomber : « Les feuilles de l’arbre ___ . »',
        es: 'Completa con el verbo tomber: « Les feuilles de l’arbre ___ . »',
      },
      options: [
        { id: 'a', text: 'tombe' },
        { id: 'b', text: 'tombes' },
        { id: 'c', text: 'tombent' },
      ],
      answer: 'c',
      explanation: {
        fr: 'Ce sont les feuilles qui tombent : sujet au pluriel, « tombent ». « L’arbre » n’est pas le sujet.',
        es: 'Las que caen son les feuilles: sujeto en plural, « tombent ». « L’arbre » no es el sujeto.',
      },
    },
    {
      id: 'quiz-inverse',
      kind: 'choice',
      prompt: {
        fr: 'Complète avec le verbe dire : « Que ___ tes parents ? »',
        es: 'Completa con el verbo dire: « Que ___ tes parents ? »',
      },
      options: [
        { id: 'a', text: 'dit' },
        { id: 'b', text: 'dis' },
        { id: 'c', text: 'disent' },
        { id: 'd', text: 'dites' },
      ],
      answer: 'c',
      explanation: {
        fr: 'Ce sont tes parents qui disent. Le sujet est après le verbe et il est au pluriel : disent.',
        es: 'Los que dicen son tes parents. El sujeto va después del verbo y está en plural: disent.',
      },
    },
    {
      id: 'quiz-plusieurs-sujets',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le verbe être au présent.',
        es: 'Completa con el verbo être en presente.',
      },
      text: 'Aïcha et moi {1} en retard. Aïcha et toi {2} en avance.',
      gaps: [
        { id: '1', options: ['sont', 'sommes', 'êtes'], answer: 1 },
        { id: '2', options: ['êtes', 'sont', 'sommes'], answer: 0 },
      ],
      explanation: {
        fr: '« Aïcha et moi », c’est « nous » : nous sommes. « Aïcha et toi », c’est « vous » : vous êtes.',
        es: '« Aïcha et moi » equivale a « nous »: nous sommes. « Aïcha et toi » equivale a « vous »: vous êtes.',
      },
    },
    {
      id: 'quiz-rentrees',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le participe passé de rentrer comme il faut : « Mes sœurs sont ___ tard. »',
        es: 'Escribe bien el participio pasado de rentrer: « Mes sœurs sont ___ tard. »',
      },
      answers: ['rentrées'],
      explanation: {
        fr: 'Avec être, le participe passé s’accorde avec le sujet. « Mes sœurs » est au féminin pluriel : rentrées.',
        es: 'Con être, el participio pasado concuerda con el sujeto. « Mes sœurs » está en femenino plural: rentrées.',
      },
    },
    {
      id: 'quiz-fenetres',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne écriture du participe passé.',
        es: 'Elige la escritura correcta del participio pasado.',
      },
      text: 'Nous avons {1} les fenêtres. Les fenêtres, nous les avons {2}.',
      gaps: [
        { id: '1', options: ['fermées', 'fermé', 'fermés'], answer: 1 },
        { id: '2', options: ['fermé', 'fermés', 'fermées'], answer: 2 },
      ],
      explanation: {
        fr: 'Première phrase : le COD « les fenêtres » est après le verbe, pas d’accord. Seconde phrase : le COD « les » est avant le verbe, féminin pluriel : fermées.',
        es: 'Primera frase: el COD « les fenêtres » está después del verbo, sin concordancia. Segunda frase: el COD « les » está antes del verbo, femenino plural: fermées.',
      },
    },
    {
      id: 'quiz-gare',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon mot.',
        es: 'Elige la palabra correcta.',
      },
      text: 'Il {1} parti {2} la gare {3} il attend le train.',
      gaps: [
        { id: '1', options: ['et', 'est'], answer: 1 },
        { id: '2', options: ['à', 'a'], answer: 0 },
        { id: '3', options: ['et', 'est'], answer: 0 },
      ],
      explanation: {
        fr: '« Il était parti » : est. Devant « la gare », « avait » ne se dit pas : à. Entre les deux actions, « et puis » se dit : et.',
        es: '« Il était parti »: est. Delante de « la gare », « avait » no se puede decir: à. Entre las dos acciones se puede decir « et puis »: et.',
      },
    },
    {
      id: 'quiz-oiseaux',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon mot.',
        es: 'Elige la palabra correcta.',
      },
      text: 'Regarde {1} oiseaux-là : ils {2} fait leur nid ici et {3} les entend chanter.',
      gaps: [
        { id: '1', options: ['ses', 'ces'], answer: 1 },
        { id: '2', options: ['on', 'ont'], answer: 1 },
        { id: '3', options: ['on', 'ont'], answer: 0 },
      ],
      explanation: {
        fr: 'On montre les oiseaux : ces oiseaux-là. « Ils avaient fait » : ont. « Il les entend » : on.',
        es: 'Se señalan los pájaros: ces oiseaux-là. « Ils avaient fait »: ont. « Il les entend »: on.',
      },
    },
    {
      id: 'quiz-ou-bien',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Je ne sais pas où il habite », on peut remplacer « où » par « ou bien ».',
        es: 'En « Je ne sais pas où il habite », se puede reemplazar « où » por « ou bien ».',
      },
      answer: false,
      explanation: {
        fr: 'Faux. « Je ne sais pas ou bien il habite » ne veut rien dire. Ce « où » parle d’un lieu : il prend un accent.',
        es: 'Falso. « Je ne sais pas ou bien il habite » no quiere decir nada. Ese « où » habla de un lugar: lleva acento.',
      },
    },
  ],
  flashcards: [
    {
      id: 'trouver-le-sujet',
      front: {
        fr: 'Comment trouver le sujet d’un verbe ?',
        es: '¿Cómo se encuentra el sujeto de un verbo?',
      },
      back: {
        fr: 'Je demande « Qui est-ce qui … ? » devant le verbe, ou j’encadre avec « c’est … qui ».',
        es: 'Pregunto « Qui est-ce qui … ? » delante del verbo, o lo encierro entre « c’est … qui ».',
      },
    },
    {
      id: 'toi-et-moi',
      front: {
        fr: '« Toi et moi » : quel pronom, quelle forme du verbe partir ?',
        es: '« Toi et moi »: ¿qué pronombre y qué forma del verbo partir?',
      },
      back: 'nous : toi et moi partons',
    },
    {
      id: 'accord-avec-etre',
      front: {
        fr: 'Avec être, avec quoi s’accorde le participe passé ?',
        es: 'Con être, ¿con qué concuerda el participio pasado?',
      },
      back: {
        fr: 'Avec le sujet : elles sont arrivées.',
        es: 'Con el sujeto: elles sont arrivées.',
      },
    },
    {
      id: 'accord-avec-avoir',
      front: {
        fr: 'Avec avoir, quand accorde-t-on le participe passé ?',
        es: 'Con avoir, ¿cuándo se concuerda el participio pasado?',
      },
      back: {
        fr: 'Seulement quand le COD est placé avant le verbe : je les ai mangées.',
        es: 'Solo cuando el COD va antes del verbo: je les ai mangées.',
      },
    },
    {
      id: 'a-ou-a-accent',
      front: {
        fr: 'a ou à ? Quel test ?',
        es: '¿a o à? ¿Qué prueba?',
      },
      back: {
        fr: '« a » si on peut dire « avait ». Sinon « à ».',
        es: '« a » si se puede decir « avait ». Si no, « à ».',
      },
    },
    {
      id: 'ont-sont',
      front: {
        fr: 'on ou ont ? son ou sont ?',
        es: '¿on u ont? ¿son o sont?',
      },
      back: {
        fr: '« ont » si on peut dire « avaient » ; « sont » si on peut dire « étaient ».',
        es: '« ont » si se puede decir « avaient »; « sont » si se puede decir « étaient ».',
      },
    },
    {
      id: 'ce-ou-se',
      front: {
        fr: 'ce ou se ?',
        es: '¿ce o se?',
      },
      back: {
        fr: '« se » devant un verbe : avec « je », il devient « me ». « ce » devant un nom.',
        es: '« se » delante de un verbo: con « je », pasa a « me ». « ce » delante de un sustantivo.',
      },
    },
    {
      id: 'ces-ou-ses',
      front: {
        fr: 'ces ou ses ?',
        es: '¿ces o ses?',
      },
      back: {
        fr: '« ses » : les siens, son ou sa au singulier. « ces » : ceux-là, ce ou cette au singulier.',
        es: '« ses »: los suyos, son o sa en singular. « ces »: esos, ce o cette en singular.',
      },
    },
  ],
}
