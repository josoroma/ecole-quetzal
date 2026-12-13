import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_LA_FABLE: Lesson = {
  slug: 'la-fable',
  title: {
    fr: 'Lire, comprendre et dire une fable de La Fontaine',
    es: 'Leer, entender y decir en voz alta una fábula de La Fontaine',
  },
  summary: {
    fr: 'Tu vas lire « Le Corbeau et le Renard », suivre la ruse du Renard, trouver la morale, observer les vers et préparer ta lecture à voix haute.',
    es: 'Vas a leer « Le Corbeau et le Renard », seguir la astucia del Zorro, encontrar la moraleja, observar los versos y preparar tu lectura en voz alta.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais raconter l’histoire d’une fable et dire sa morale avec mes mots.',
      es: 'Sé contar la historia de una fábula y decir su moraleja con mis palabras.',
    },
    {
      fr: 'Je sais expliquer comment un personnage rusé gagne sans utiliser la force.',
      es: 'Sé explicar cómo un personaje astuto gana sin usar la fuerza.',
    },
    {
      fr: 'Je sais reconnaître un vers et une rime, et compter les syllabes d’un vers.',
      es: 'Sé reconocer un verso y una rima, y contar las sílabas de un verso francés.',
    },
    {
      fr: 'Je sais préparer la lecture à voix haute d’une fable.',
      es: 'Sé preparar la lectura en voz alta de una fábula.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'lire-la-fable',
      title: {
        fr: 'Un corbeau, un renard, un fromage',
        es: 'Un cuervo, un zorro y un queso',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quelqu’un t’a peut-être déjà fait un compliment juste avant de te demander un service. Jean de La Fontaine raconte une scène de ce genre en dix-huit lignes, avec deux animaux et un fromage. Il l’a publiée en 1668. Lis-la deux fois : une fois des yeux, une fois en l’écoutant.',
            es: 'Tal vez alguien te hizo un cumplido justo antes de pedirte un favor. Jean de La Fontaine cuenta una escena así en dieciocho líneas, con dos animales y un queso. La publicó en 1668. Léela dos veces: una con los ojos y otra escuchándola.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le Corbeau et le Renard (vers 1 à 9)',
          credit: {
            fr: 'Jean de La Fontaine, « Fables », livre I, fable 2, 1668.',
            es: 'Jean de La Fontaine, « Fables », libro I, fábula 2, 1668.',
          },
          paragraphs: [
            'Maître Corbeau, sur un arbre perché,',
            'Tenait en son bec un fromage.',
            'Maître Renard, par l’odeur alléché,',
            'Lui tint à peu près ce langage :',
            '« Hé ! bonjour, Monsieur du Corbeau.',
            'Que vous êtes joli ! que vous me semblez beau !',
            'Sans mentir, si votre ramage',
            'Se rapporte à votre plumage,',
            'Vous êtes le Phénix des hôtes de ces bois. »',
          ],
          glossary: [
            {
              word: 'Maître',
              meaning: {
                fr: 'titre de respect donné autrefois à un homme',
                es: 'título de respeto que antes se daba a un hombre',
              },
            },
            {
              word: 'alléché',
              meaning: {
                fr: 'attiré par une bonne odeur',
                es: 'atraído por un buen olor',
              },
            },
            {
              word: 'lui tint à peu près ce langage',
              meaning: {
                fr: 'lui parla à peu près ainsi',
                es: 'le habló más o menos así',
              },
            },
            {
              word: 'ramage',
              meaning: {
                fr: 'chant des oiseaux',
                es: 'canto de los pájaros',
              },
            },
            {
              word: 'se rapporte à',
              meaning: {
                fr: 'vaut, est aussi beau que',
                es: 'vale tanto como, es tan hermoso como',
              },
            },
            {
              word: 'plumage',
              meaning: {
                fr: 'toutes les plumes d’un oiseau',
                es: 'plumaje',
              },
            },
            {
              word: 'Phénix',
              meaning: {
                fr: 'oiseau merveilleux des légendes, unique au monde',
                es: 'ave maravillosa de las leyendas, única en el mundo',
              },
            },
            {
              word: 'hôtes de ces bois',
              meaning: {
                fr: 'habitants de cette forêt',
                es: 'habitantes de este bosque',
              },
            },
          ],
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le Corbeau et le Renard (vers 10 à 18)',
          credit: {
            fr: 'Jean de La Fontaine, « Fables », livre I, fable 2, 1668.',
            es: 'Jean de La Fontaine, « Fables », libro I, fábula 2, 1668.',
          },
          paragraphs: [
            'À ces mots le Corbeau ne se sent pas de joie ;',
            'Et pour montrer sa belle voix,',
            'Il ouvre un large bec, laisse tomber sa proie.',
            'Le Renard s’en saisit, et dit : « Mon bon Monsieur,',
            'Apprenez que tout flatteur',
            'Vit aux dépens de celui qui l’écoute :',
            'Cette leçon vaut bien un fromage, sans doute. »',
            'Le Corbeau, honteux et confus,',
            'Jura, mais un peu tard, qu’on ne l’y prendrait plus.',
          ],
          glossary: [
            {
              word: 'ne se sent pas de joie',
              meaning: {
                fr: 'est fou de joie',
                es: 'no cabe en sí de alegría',
              },
            },
            {
              word: 'proie',
              meaning: {
                fr: 'ce qu’un animal a attrapé pour le manger ; ici, le fromage',
                es: 'presa; aquí, el queso',
              },
            },
            {
              word: 's’en saisit',
              meaning: { fr: 'l’attrape', es: 'lo atrapa' },
            },
            {
              word: 'flatteur',
              meaning: {
                fr: 'celui qui fait des compliments exagérés pour obtenir quelque chose',
                es: 'adulador: el que hace cumplidos exagerados para conseguir algo',
              },
            },
            {
              word: 'vit aux dépens de',
              meaning: {
                fr: 'vit de ce qu’il prend à',
                es: 'vive a costa de',
              },
            },
            {
              word: 'sans doute',
              meaning: {
                fr: 'ici : sans aucun doute, c’est certain',
                es: 'aquí: sin ninguna duda',
              },
            },
            {
              word: 'honteux et confus',
              meaning: {
                fr: 'qui a honte et ne sait plus quoi dire',
                es: 'avergonzado y sin saber qué decir',
              },
            },
            {
              word: 'jura',
              meaning: { fr: 'promit avec force', es: 'juró' },
            },
            {
              word: 'qu’on ne l’y prendrait plus',
              meaning: {
                fr: 'qu’il ne se laisserait plus tromper ainsi',
                es: 'que no volverían a engañarlo así',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les mots anciens de la fable',
            es: 'Las palabras antiguas de la fábula',
          },
          lab: {
            id: 'vocab-cards',
            language: 'fr',
            cards: [
              {
                word: 'le ramage',
                translation: {
                  fr: 'le chant des oiseaux',
                  es: 'el canto de los pájaros',
                },
                picture: '🎶',
              },
              {
                word: 'le plumage',
                translation: {
                  fr: 'toutes les plumes d’un oiseau',
                  es: 'el plumaje',
                },
                picture: '🪶',
              },
              {
                word: 'le bec',
                translation: {
                  fr: 'la bouche dure des oiseaux',
                  es: 'el pico',
                },
                picture: '🐦',
              },
              {
                word: 'la proie',
                translation: {
                  fr: 'ce qu’on a attrapé pour le manger',
                  es: 'la presa',
                },
                picture: '🧀',
              },
              {
                word: 'alléché',
                translation: {
                  fr: 'attiré par une bonne odeur',
                  es: 'atraído por un buen olor',
                },
                picture: '👃',
              },
              {
                word: 'le flatteur',
                translation: {
                  fr: 'celui qui fait trop de compliments pour obtenir quelque chose',
                  es: 'el adulador',
                },
                picture: '🦊',
              },
              {
                word: 'honteux',
                translation: { fr: 'qui a honte', es: 'avergonzado' },
                picture: '😳',
              },
              {
                word: 'les bois',
                translation: { fr: 'la forêt', es: 'el bosque' },
                picture: '🌳',
              },
            ],
          },
          caption: {
            fr: 'Plusieurs mots de 1668 ne s’emploient plus guère. Retourne chaque carte avant de relire la fable.',
            es: 'Varias palabras de 1668 ya casi no se usan. Voltea cada tarjeta antes de releer la fábula.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fromage',
            kind: 'choice',
            prompt: {
              fr: 'Où se trouve le fromage au début de la fable ?',
              es: '¿Dónde está el queso al principio de la fábula?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Dans le bec du Corbeau.',
                  es: 'En el pico del Cuervo.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Au pied de l’arbre.',
                  es: 'Al pie del árbol.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Dans la gueule du Renard.',
                  es: 'En el hocico del Zorro.',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Sur une branche voisine.',
                  es: 'En una rama vecina.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Relis le vers 2.',
              es: 'Vuelve a leer el verso 2.',
            },
            explanation: {
              fr: '« Tenait en son bec un fromage » : le Corbeau le tient dans son bec, en haut de l’arbre. Le Renard, lui, est en bas.',
              es: '« Tenait en son bec un fromage »: el Cuervo lo tiene en el pico, en lo alto del árbol. El Zorro está abajo.',
            },
          },
        },
      ],
    },
    {
      id: 'recit-et-morale',
      title: {
        fr: 'Une histoire courte, puis une leçon',
        es: 'Una historia corta y luego una lección',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **fable** est un récit très court qui mène à une leçon de vie, la **morale**. Ses personnages sont souvent des animaux qui parlent et se conduisent comme des humains. Ici, c’est le Renard qui prononce la morale, le fromage dans la gueule.',
            es: 'Una *fable* (**fábula**) es un relato muy corto que lleva a una lección de vida, la *morale* (**moraleja**). Sus personajes suelen ser animales que hablan y se comportan como humanos. Aquí es el Zorro quien dice la moraleja, con el queso en el hocico.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'L’histoire en quatre moments',
            es: 'La historia en cuatro momentos',
          },
          steps: [
            {
              text: {
                fr: '**Vers 1 à 4.** Le Corbeau est en haut, avec un fromage. Le Renard est en bas, attiré par l’odeur.',
                es: '**Versos 1 a 4.** El Cuervo está arriba, con un queso. El Zorro está abajo, atraído por el olor.',
              },
            },
            {
              text: {
                fr: '**Vers 5 à 9.** Le Renard parle. Il admire le plumage du Corbeau et se demande tout haut si sa voix est aussi belle.',
                es: '**Versos 5 a 9.** El Zorro habla. Admira el plumaje del Cuervo y se pregunta en voz alta si su voz es igual de hermosa.',
              },
            },
            {
              text: {
                fr: '**Vers 10 à 12.** Le Corbeau ouvre le bec pour montrer sa voix. Le fromage tombe.',
                es: '**Versos 10 a 12.** El Cuervo abre el pico para lucir su voz. El queso cae.',
              },
            },
            {
              text: {
                fr: '**Vers 13 à 18.** Le Renard prend le fromage et donne la leçon. Le Corbeau a honte et jure qu’on ne le trompera plus.',
                es: '**Versos 13 a 18.** El Zorro agarra el queso y da la lección. El Cuervo siente vergüenza y jura que no volverán a engañarlo.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La morale avec tes mots',
            es: 'La moraleja con tus palabras',
          },
          body: {
            fr: '« Apprenez que tout flatteur / Vit aux dépens de celui qui l’écoute. » Aujourd’hui, on dirait : celui qui te couvre de compliments veut peut-être obtenir quelque chose de toi. Si tu le crois, c’est toi qui paies.',
            es: '« Apprenez que tout flatteur / Vit aux dépens de celui qui l’écoute. » Hoy diríamos: quien te llena de cumplidos tal vez quiere conseguir algo de ti. Si le crees, el que paga eres tú.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Une histoire plus vieille que La Fontaine',
            es: 'Una historia más antigua que La Fontaine',
          },
          body: {
            fr: 'Jean de La Fontaine a vécu de 1621 à 1695. Cette histoire existait bien avant lui : on l’attribue à Ésope, un conteur grec de l’Antiquité, plus de deux mille ans plus tôt. La Fontaine l’a mise en vers et lui a donné son ton moqueur.',
            es: 'Jean de La Fontaine vivió de 1621 a 1695. Esta historia existía mucho antes que él: se le atribuye a Esopo, un narrador griego de la Antigüedad, más de dos mil años antes. La Fontaine la puso en verso y le dio su tono burlón.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'La Fontaine au XVIIe siècle',
            es: 'La Fontaine en el siglo XVII',
          },
          visual: {
            kind: 'timeline',
            start: 1600,
            end: 1700,
            events: [
              {
                year: 1621,
                label: {
                  fr: 'Naissance de La Fontaine',
                  es: 'Nace La Fontaine',
                },
              },
              {
                year: 1668,
                label: {
                  fr: 'Premier recueil des « Fables »',
                  es: 'Primer libro de las « Fables »',
                },
              },
              {
                year: 1695,
                label: {
                  fr: 'Mort de La Fontaine',
                  es: 'Muere La Fontaine',
                },
              },
            ],
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-morale',
            kind: 'choice',
            prompt: {
              fr: 'Qui prononce la morale de cette fable ?',
              es: '¿Quién dice la moraleja de esta fábula?',
            },
            options: [
              { id: 'a', text: { fr: 'Le Renard', es: 'El Zorro' } },
              { id: 'b', text: { fr: 'Le Corbeau', es: 'El Cuervo' } },
              {
                id: 'c',
                text: {
                  fr: 'Le narrateur, dans le dernier vers',
                  es: 'El narrador, en el último verso',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Personne : il faut la deviner',
                  es: 'Nadie: hay que adivinarla',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche le vers qui commence par « Apprenez » et regarde qui parle entre les guillemets.',
              es: 'Busca el verso que empieza con « Apprenez » y mira quién habla entre las comillas.',
            },
            explanation: {
              fr: '« Le Renard s’en saisit, et dit » : les guillemets s’ouvrent juste après. C’est donc le Renard qui donne la leçon au Corbeau. Le dernier vers raconte seulement la honte du Corbeau.',
              es: '« Le Renard s’en saisit, et dit »: las comillas se abren justo después. Es entonces el Zorro quien le da la lección al Cuervo. El último verso solo cuenta la vergüenza del Cuervo.',
            },
          },
        },
      ],
    },
    {
      id: 'la-ruse',
      title: {
        fr: 'La ruse du Renard, pas à pas',
        es: 'La astucia del Zorro, paso a paso',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le fromage est en haut de l’arbre, le Renard est en bas. Il ne peut pas l’atteindre, et la force ne lui sert à rien. Il lui reste la parole. Une **ruse** est un moyen habile de tromper quelqu’un pour obtenir ce qu’on veut. Celle du Renard tient en cinq vers.',
            es: 'El queso está en lo alto del árbol y el Zorro está abajo. No puede alcanzarlo y la fuerza no le sirve de nada. Le queda la palabra. Una *ruse* (**astucia**) es una manera hábil de engañar a alguien para conseguir lo que se quiere. La del Zorro cabe en cinco versos.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que le Renard dit, et pourquoi il le dit',
            es: 'Lo que dice el Zorro y por qué lo dice',
          },
          headers: [
            { fr: 'Ce qu’il dit', es: 'Lo que dice' },
            { fr: 'Ce qu’il fait', es: 'Lo que hace' },
            { fr: 'Son but', es: 'Su objetivo' },
          ],
          rows: [
            [
              '« Monsieur du Corbeau »',
              {
                fr: 'Il ajoute « du », comme dans le nom d’un noble.',
                es: 'Agrega « du », como en el nombre de un noble.',
              },
              {
                fr: 'Rendre le Corbeau fier.',
                es: 'Hacer que el Cuervo se sienta orgulloso.',
              },
            ],
            [
              '« Que vous êtes joli ! »',
              {
                fr: 'Il admire ses plumes.',
                es: 'Admira sus plumas.',
              },
              {
                fr: 'Lui plaire, pour qu’il écoute la suite.',
                es: 'Agradarle, para que escuche lo que sigue.',
              },
            ],
            [
              '« si votre ramage se rapporte à votre plumage »',
              {
                fr: 'Il glisse un « si » : la voix vaut-elle les plumes ?',
                es: 'Desliza un « si » (en español, «si»): ¿vale la voz tanto como las plumas?',
              },
              {
                fr: 'Donner au Corbeau l’envie de le prouver.',
                es: 'Darle al Cuervo ganas de demostrarlo.',
              },
            ],
            [
              '« Vous êtes le Phénix des hôtes de ces bois. »',
              {
                fr: 'Il promet le titre de plus bel oiseau de la forêt.',
                es: 'Promete el título de ave más hermosa del bosque.',
              },
              {
                fr: 'Le pousser à ouvrir le bec.',
                es: 'Empujarlo a abrir el pico.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le Renard ne demande jamais le fromage',
            es: 'El Zorro nunca pide el queso',
          },
          body: {
            fr: 'Relis ses paroles : le mot « fromage » n’y figure pas, et il ne demande même pas au Corbeau de chanter. Il dit seulement « si ». Le Corbeau ouvre le bec de lui-même, par **vanité** : il aime trop qu’on l’admire.',
            es: 'Vuelve a leer sus palabras: la palabra « fromage » no aparece, y ni siquiera le pide al Cuervo que cante. Solo dice « si ». El Cuervo abre el pico por su cuenta, por **vanidad** (*vanité*): le gusta demasiado que lo admiren.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Qui était le mieux placé ?',
            es: '¿Quién estaba mejor ubicado?',
          },
          body: {
            fr: 'Au début, le Corbeau a tout : la hauteur, des ailes et le fromage. À la fin, le Renard a le fromage et le dernier mot. Dans les fables, celui qui réfléchit bat souvent celui qui se croit à l’abri.',
            es: 'Al principio, el Cuervo lo tiene todo: la altura, las alas y el queso. Al final, el Zorro tiene el queso y la última palabra. En las fábulas, el que piensa suele ganarle al que se cree a salvo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ruse',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi le Corbeau ouvre-t-il le bec ?',
              es: '¿Por qué el Cuervo abre el pico?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Pour prouver que sa voix est aussi belle que ses plumes.',
                  es: 'Para demostrar que su voz es tan hermosa como sus plumas.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Pour répondre poliment au Renard.',
                  es: 'Para responderle con cortesía al Zorro.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Pour manger son fromage.',
                  es: 'Para comerse el queso.',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Parce que le Renard le lui ordonne.',
                  es: 'Porque el Zorro se lo ordena.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Relis le vers 11 : il commence par « Et pour ».',
              es: 'Vuelve a leer el verso 11: empieza con « Et pour ».',
            },
            explanation: {
              fr: '« Et pour montrer sa belle voix, il ouvre un large bec ». Le Corbeau veut être admiré encore plus. Il ne répond rien et personne ne lui donne d’ordre.',
              es: '« Et pour montrer sa belle voix, il ouvre un large bec ». El Cuervo quiere que lo admiren todavía más. No responde nada y nadie le da una orden.',
            },
          },
        },
      ],
    },
    {
      id: 'vers-et-rimes',
      title: {
        fr: 'Des vers, des rimes, des syllabes',
        es: 'Versos, rimas y sílabas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La fable est écrite en **vers** : on va à la ligne avant le bord de la page, et chaque ligne commence par une majuscule. Deux vers **riment** quand ils finissent par le même son, comme « perché » et « alléché ». Pour repérer les rimes, on donne une lettre à chaque son final.',
            es: 'La fábula está escrita en *vers* (**versos**): se cambia de línea antes del borde de la página y cada línea empieza con mayúscula. Dos versos **riman** cuando terminan con el mismo sonido, como « perché » y « alléché ». Para ubicar las rimas se le da una letra a cada sonido final.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les rimes des huit premiers vers',
            es: 'Las rimas de los ocho primeros versos',
          },
          headers: [
            { fr: 'Vers', es: 'Verso' },
            { fr: 'Dernier mot', es: 'Última palabra' },
            { fr: 'Rime', es: 'Rima' },
          ],
          rows: [
            ['1', 'perché', 'A'],
            ['2', 'fromage', 'B'],
            ['3', 'alléché', 'A'],
            ['4', 'langage', 'B'],
            ['5', 'Corbeau', 'C'],
            ['6', 'beau', 'C'],
            ['7', 'ramage', 'B'],
            ['8', 'plumage', 'B'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans les vers 1 à 4, les rimes alternent : A B A B. Ce sont des **rimes croisées**. Dans les vers 5 à 8, elles vont deux par deux : C C, puis B B. Ce sont des **rimes suivies**.',
            es: 'En los versos 1 a 4, las rimas se alternan: A B A B. Son *rimes croisées* (**rimas cruzadas**). En los versos 5 a 8 van de dos en dos: C C y luego B B. Son *rimes suivies* (**rimas pareadas**).',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Compter les syllabes d’un vers',
            es: 'Contar las sílabas de un verso francés',
          },
          body: {
            fr: 'Dis le vers lentement en frappant dans tes mains à chaque syllabe. « Maî-tre-Cor-beau-sur-un-ar-bre-per-ché » : dix syllabes. « Te-nait-en-son-bec-un-fro-mage » : huit.\n\nLe « e » de la fin du vers ne compte pas : « fro-mage » vaut deux syllabes. À l’intérieur du vers, un « e » suivi d’une consonne se prononce : « Maî-tre Cor-beau ».',
            es: 'Di el verso despacio y da una palmada en cada sílaba. « Maî-tre-Cor-beau-sur-un-ar-bre-per-ché »: diez sílabas. « Te-nait-en-son-bec-un-fro-mage »: ocho.\n\nEn francés, la « e » del final del verso no cuenta: « fro-mage » vale dos sílabas. Dentro del verso, una « e » seguida de consonante sí se pronuncia: « Maî-tre Cor-beau ».',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Nombre de syllabes des quatre premiers vers',
            es: 'Número de sílabas de los cuatro primeros versos',
          },
          visual: {
            kind: 'bars',
            unit: { fr: 'syllabes', es: 'sílabas' },
            data: [
              { label: { fr: 'Vers 1', es: 'Verso 1' }, value: 10 },
              { label: { fr: 'Vers 2', es: 'Verso 2' }, value: 8 },
              { label: { fr: 'Vers 3', es: 'Verso 3' }, value: 10 },
              { label: { fr: 'Vers 4', es: 'Verso 4' }, value: 8 },
            ],
          },
          caption: {
            fr: 'La Fontaine mélange des vers longs et des vers courts. Le vers 6, « Que vous êtes joli ! que vous me semblez beau ! », en compte douze : c’est un alexandrin.',
            es: 'La Fontaine mezcla versos largos y versos cortos. El verso 6, « Que vous êtes joli ! que vous me semblez beau ! », tiene doce: es un *alexandrin*, el verso francés de doce sílabas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-rimes',
            kind: 'multi',
            prompt: {
              fr: 'Quels mots de la fable riment avec « ramage » ?',
              es: '¿Qué palabras de la fábula riman con « ramage »?',
            },
            options: [
              { id: 'plumage', text: 'plumage' },
              { id: 'corbeau', text: 'Corbeau' },
              { id: 'fromage', text: 'fromage' },
              { id: 'bois', text: 'bois' },
              { id: 'langage', text: 'langage' },
            ],
            answers: ['plumage', 'fromage', 'langage'],
            hint: {
              fr: 'Dis chaque mot à voix haute et écoute le dernier son.',
              es: 'Di cada palabra en voz alta y escucha el último sonido.',
            },
            explanation: {
              fr: '« Ramage », « plumage », « fromage » et « langage » finissent par le même son, « age ». Dans le tableau, ils portent tous la lettre B.',
              es: '« Ramage », « plumage », « fromage » y « langage » terminan con el mismo sonido, « age ». En la tabla, todos llevan la letra B.',
            },
          },
        },
      ],
    },
    {
      id: 'dire-la-fable',
      title: {
        fr: 'Préparer sa lecture à voix haute',
        es: 'Preparar la lectura en voz alta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une fable est faite pour être dite. Le programme de français de 2025 demande, en sixième, de lire à voix haute un texte de dix à vingt lignes de façon expressive, en regardant ceux qui écoutent. Cette fable compte dix-huit vers : elle a la bonne longueur.',
            es: 'Una fábula está hecha para decirse en voz alta. El programa de francés de 2025 pide, en *sixième* (primer año de colegio), leer en voz alta un texto de diez a veinte líneas con expresión y mirando a quienes escuchan. Esta fábula tiene dieciocho versos: es del largo justo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois voix pour une fable',
            es: 'Tres voces para una fábula',
          },
          headers: [
            { fr: 'Voix', es: 'Voz' },
            { fr: 'Vers', es: 'Versos' },
            { fr: 'Comment la dire', es: 'Cómo decirla' },
          ],
          rows: [
            [
              { fr: 'Le narrateur', es: 'El narrador' },
              {
                fr: '1 à 4, 10 à 12, le début du 13, puis 17 et 18',
                es: '1 a 4, 10 a 12, el comienzo del 13 y luego 17 y 18',
              },
              {
                fr: 'Voix calme, qui installe la scène. Ralentis sur « mais un peu tard ».',
                es: 'Voz tranquila, que presenta la escena. Ve más despacio en « mais un peu tard ».',
              },
            ],
            [
              { fr: 'Le Renard qui flatte', es: 'El Zorro que adula' },
              { fr: '5 à 9', es: '5 a 9' },
              {
                fr: 'Voix douce et admirative. Appuie sur « joli » et « beau ».',
                es: 'Voz suave y admirada. Marca bien « joli » y « beau ».',
              },
            ],
            [
              { fr: 'Le Renard qui a gagné', es: 'El Zorro que ganó' },
              {
                fr: 'La fin du 13, puis 14 à 16',
                es: 'El final del 13 y luego 14 a 16',
              },
              {
                fr: 'Voix amusée et lente, comme quelqu’un qui donne une leçon.',
                es: 'Voz divertida y lenta, como alguien que da una lección.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le Corbeau ne parle jamais entre guillemets',
            es: 'El Cuervo nunca habla entre comillas',
          },
          body: {
            fr: 'Cherche une parole du Corbeau entre guillemets : il n’y en a aucune. Il ouvre le bec pour chanter, et même son serment de la fin, c’est le narrateur qui le raconte. Si tu joues la scène avec quelqu’un, celui qui fait le Corbeau montre tout par ses gestes : la fierté, puis la honte.',
            es: 'Busca una frase del Cuervo entre comillas: no hay ninguna. Abre el pico para cantar, y hasta su juramento del final lo cuenta el narrador. Si representas la escena con alguien, quien hace de Cuervo lo muestra todo con sus gestos: el orgullo y después la vergüenza.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Lis la fable en silence et vérifie le sens de chaque mot ancien.',
              es: 'Lee la fábula en silencio y revisa el sentido de cada palabra antigua.',
            },
            {
              fr: 'Repère qui parle dans chaque vers : le narrateur ou le Renard.',
              es: 'Ubica quién habla en cada verso: el narrador o el Zorro.',
            },
            {
              fr: 'Marque les pauses : courte à la virgule, plus longue au point et au point-virgule.',
              es: 'Marca las pausas: corta en la coma, más larga en el punto y en el punto y coma.',
            },
            {
              fr: 'Fais entendre les points d’exclamation : la voix monte sur « Que vous êtes joli ! ».',
              es: 'Haz que se oigan los signos de exclamación: la voz sube en « Que vous êtes joli ! ».',
            },
            {
              fr: 'Entraîne-toi trois fois, puis lis devant quelqu’un en levant les yeux à la fin des vers que tu connais.',
              es: 'Practica tres veces y luego lee frente a alguien, levantando la vista al final de los versos que ya conoces.',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-voix',
            kind: 'choice',
            prompt: {
              fr: 'Qui parle dans les vers 5 à 9 ?',
              es: '¿Quién habla en los versos 5 a 9?',
            },
            options: [
              { id: 'a', text: { fr: 'Le Renard', es: 'El Zorro' } },
              { id: 'b', text: { fr: 'Le Corbeau', es: 'El Cuervo' } },
              { id: 'c', text: { fr: 'Le narrateur', es: 'El narrador' } },
            ],
            answer: 'a',
            hint: {
              fr: 'Le vers 4 annonce qui va parler. Regarde aussi où s’ouvrent et se ferment les guillemets.',
              es: 'El verso 4 anuncia quién va a hablar. Mira también dónde se abren y se cierran las comillas.',
            },
            explanation: {
              fr: 'Le vers 4 dit que Maître Renard « lui tint à peu près ce langage ». Les guillemets s’ouvrent au vers 5 et se ferment au vers 9 : tout ce passage est la voix du Renard.',
              es: 'El verso 4 dice que Maître Renard « lui tint à peu près ce langage ». Las comillas se abren en el verso 5 y se cierran en el verso 9: todo ese pasaje es la voz del Zorro.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une **fable** est un récit court, souvent avec des animaux, qui mène à une **morale**.',
      es: 'Una **fábula** (*fable*) es un relato corto, a menudo con animales, que lleva a una **moraleja** (*morale*).',
    },
    {
      fr: 'La morale du « Corbeau et le Renard » : le **flatteur** profite de celui qui l’écoute.',
      es: 'La moraleja de « Le Corbeau et le Renard »: el **adulador** (*flatteur*) se aprovecha de quien lo escucha.',
    },
    {
      fr: 'Une **ruse** remplace la force par l’adresse : le Renard gagne le fromage avec des compliments.',
      es: 'Una **astucia** (*ruse*) reemplaza la fuerza por la habilidad: el Zorro gana el queso con cumplidos.',
    },
    {
      fr: 'Un **vers** est une ligne de poème. Deux vers **riment** quand ils finissent par le même son.',
      es: 'Un **verso** (*vers*) es una línea de poema. Dos versos **riman** cuando terminan con el mismo sonido.',
    },
    {
      fr: 'Pour dire une fable, je repère qui parle, je marque les pauses et je change de voix selon le personnage.',
      es: 'Para decir una fábula, ubico quién habla, marco las pausas y cambio de voz según el personaje.',
    },
  ],
  terms: [
    {
      term: { fr: 'fable', es: 'fable (fábula)' },
      definition: {
        fr: 'Récit court, souvent en vers, qui donne une leçon.',
        es: 'Relato corto, a menudo en verso, que da una lección.',
      },
    },
    {
      term: { fr: 'morale', es: 'morale (moraleja)' },
      definition: {
        fr: 'La leçon de vie que la fable veut faire comprendre.',
        es: 'La lección de vida que la fábula quiere hacer entender.',
      },
    },
    {
      term: { fr: 'ruse', es: 'ruse (astucia)' },
      definition: {
        fr: 'Moyen habile de tromper quelqu’un pour obtenir ce qu’on veut.',
        es: 'Manera hábil de engañar a alguien para conseguir lo que se quiere.',
      },
    },
    {
      term: { fr: 'flatter', es: 'flatter (adular)' },
      definition: {
        fr: 'Faire des compliments exagérés pour plaire ou pour obtenir quelque chose.',
        es: 'Hacer cumplidos exagerados para agradar o para conseguir algo.',
      },
    },
    {
      term: { fr: 'vanité', es: 'vanité (vanidad)' },
      definition: {
        fr: 'Défaut de celui qui aime trop qu’on l’admire.',
        es: 'Defecto de quien disfruta demasiado que lo admiren.',
      },
    },
    {
      term: { fr: 'vers', es: 'vers (verso)' },
      definition: {
        fr: 'Une ligne d’un poème.',
        es: 'Una línea de un poema.',
      },
    },
    {
      term: { fr: 'rime', es: 'rime (rima)' },
      definition: {
        fr: 'Le même son à la fin de deux vers.',
        es: 'El mismo sonido al final de dos versos.',
      },
    },
    {
      term: { fr: 'narrateur', es: 'narrateur (narrador)' },
      definition: {
        fr: 'Celui qui raconte l’histoire.',
        es: 'El que cuenta la historia.',
      },
    },
  ],
  practice: [
    {
      id: 'mots-anciens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot de la fable à son sens.',
        es: 'Une cada palabra de la fábula con su sentido.',
      },
      pairs: [
        {
          id: 'ramage',
          left: 'ramage',
          right: { fr: 'chant des oiseaux', es: 'canto de los pájaros' },
        },
        {
          id: 'plumage',
          left: 'plumage',
          right: { fr: 'plumes', es: 'plumas' },
        },
        {
          id: 'proie',
          left: 'proie',
          right: {
            fr: 'ce qu’on a attrapé pour le manger',
            es: 'lo que se atrapó para comer',
          },
        },
        {
          id: 'langage',
          left: 'langage',
          right: { fr: 'paroles', es: 'palabras, discurso' },
        },
        {
          id: 'hotes',
          left: 'hôtes',
          right: { fr: 'habitants', es: 'habitantes' },
        },
      ],
      hint: {
        fr: 'Le lexique sous chaque moitié de la fable donne ces mots.',
        es: 'El glosario debajo de cada mitad de la fábula da esas palabras.',
      },
      explanation: {
        fr: 'Le ramage est le chant, le plumage les plumes, la proie ce qu’on tient pour le manger. « Ce langage » désigne les paroles du Renard, et les « hôtes de ces bois » sont les habitants de la forêt.',
        es: 'El *ramage* es el canto, el *plumage* las plumas, la *proie* lo que se tiene para comer. « Ce langage » designa las palabras del Zorro, y los « hôtes de ces bois » son los habitantes del bosque.',
      },
    },
    {
      id: 'ordre-histoire',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Remets l’histoire dans l’ordre.',
        es: 'Ordena la historia.',
      },
      items: [
        {
          id: 'odeur',
          text: {
            fr: 'Le Renard sent le fromage.',
            es: 'El Zorro huele el queso.',
          },
        },
        {
          id: 'compliments',
          text: {
            fr: 'Le Renard complimente le Corbeau.',
            es: 'El Zorro llena de cumplidos al Cuervo.',
          },
        },
        {
          id: 'bec',
          text: {
            fr: 'Le Corbeau ouvre le bec.',
            es: 'El Cuervo abre el pico.',
          },
        },
        {
          id: 'chute',
          text: {
            fr: 'Le fromage tombe et le Renard le prend.',
            es: 'El queso cae y el Zorro lo agarra.',
          },
        },
        {
          id: 'serment',
          text: {
            fr: 'Le Corbeau jure qu’on ne le trompera plus.',
            es: 'El Cuervo jura que no volverán a engañarlo.',
          },
        },
      ],
      hint: {
        fr: 'Suis le fromage : où est-il au début, où est-il à la fin ?',
        es: 'Sigue el queso: ¿dónde está al principio y dónde al final?',
      },
      explanation: {
        fr: 'L’odeur attire le Renard, ses compliments poussent le Corbeau à chanter, le fromage change de propriétaire, et le Corbeau comprend trop tard.',
        es: 'El olor atrae al Zorro, sus cumplidos empujan al Cuervo a cantar, el queso cambia de dueño y el Cuervo entiende demasiado tarde.',
      },
    },
    {
      id: 'corbeau-muet',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans la fable, le Corbeau répond au Renard par une phrase.',
        es: 'En la fábula, el Cuervo le responde al Zorro con una frase.',
      },
      answer: false,
      hint: {
        fr: 'Cherche des guillemets autour d’une parole du Corbeau.',
        es: 'Busca comillas alrededor de una frase del Cuervo.',
      },
      explanation: {
        fr: 'Faux. Les deux passages entre guillemets sont des paroles du Renard. Le Corbeau ouvre le bec pour chanter et perd aussitôt son fromage.',
        es: 'Falso. Los dos pasajes entre comillas son palabras del Zorro. El Cuervo abre el pico para cantar y pierde enseguida su queso.',
      },
    },
    {
      id: 'qui-parle',
      kind: 'classify',
      prompt: {
        fr: 'Qui prononce chacun de ces vers ?',
        es: '¿Quién dice cada uno de estos versos?',
      },
      categories: [
        { id: 'narrateur', label: { fr: 'Le narrateur', es: 'El narrador' } },
        { id: 'renard', label: { fr: 'Le Renard', es: 'El Zorro' } },
      ],
      items: [
        {
          id: 'v2',
          text: 'Tenait en son bec un fromage.',
          category: 'narrateur',
        },
        {
          id: 'v6',
          text: 'Que vous êtes joli ! que vous me semblez beau !',
          category: 'renard',
        },
        {
          id: 'v12',
          text: 'Il ouvre un large bec, laisse tomber sa proie.',
          category: 'narrateur',
        },
        {
          id: 'v14',
          text: 'Apprenez que tout flatteur',
          category: 'renard',
        },
        {
          id: 'v17',
          text: 'Le Corbeau, honteux et confus,',
          category: 'narrateur',
        },
        {
          id: 'v9',
          text: 'Vous êtes le Phénix des hôtes de ces bois.',
          category: 'renard',
        },
      ],
      hint: {
        fr: 'Le Renard s’adresse au Corbeau en disant « vous ». Le narrateur parle du Corbeau en disant « il ».',
        es: 'El Zorro le habla al Cuervo diciendo « vous ». El narrador habla del Cuervo diciendo « il ».',
      },
      explanation: {
        fr: 'Les vers avec « vous » et « apprenez » sont dits au Corbeau : c’est le Renard qui parle. Les autres racontent ce qui se passe : c’est le narrateur.',
        es: 'Los versos con « vous » y « apprenez » se le dicen al Cuervo: habla el Zorro. Los demás cuentan lo que pasa: es el narrador.',
      },
    },
    {
      id: 'morale-aujourdhui',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase dit la morale avec des mots d’aujourd’hui ?',
        es: '¿Qué frase dice la moraleja con palabras de hoy?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Méfie-toi de celui qui te couvre de compliments : il veut peut-être quelque chose.',
            es: 'Desconfía de quien te llena de cumplidos: tal vez quiere algo.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Il faut toujours partager sa nourriture.',
            es: 'Siempre hay que compartir la comida.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Les renards sont plus forts que les corbeaux.',
            es: 'Los zorros son más fuertes que los cuervos.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Il ne faut jamais chanter.',
            es: 'Nunca hay que cantar.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Relis les vers 14 et 15 : de qui faut-il se méfier ?',
        es: 'Vuelve a leer los versos 14 y 15: ¿de quién hay que desconfiar?',
      },
      explanation: {
        fr: '« Tout flatteur vit aux dépens de celui qui l’écoute » : le flatteur tire profit de celui qui le croit. La fable ne parle ni de partage ni de force.',
        es: '« Tout flatteur vit aux dépens de celui qui l’écoute »: el adulador saca provecho de quien le cree. La fábula no habla de compartir ni de fuerza.',
      },
    },
    {
      id: 'role-du-si',
      kind: 'choice',
      prompt: {
        fr: 'Dans « si votre ramage se rapporte à votre plumage », à quoi sert le mot « si » ?',
        es: 'En « si votre ramage se rapporte à votre plumage », ¿para qué sirve la palabra « si »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Il lance un défi : le Corbeau voudra prouver que sa voix est belle.',
            es: 'Lanza un reto: el Cuervo querrá demostrar que su voz es hermosa.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Il veut dire « oui » : le Renard est d’accord avec le Corbeau.',
            es: 'Quiere decir «sí»: el Zorro está de acuerdo con el Cuervo.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Il montre que le Renard a peur.',
            es: 'Muestra que el Zorro tiene miedo.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Il annonce que le Renard va partir.',
            es: 'Anuncia que el Zorro se va a ir.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Le Renard a-t-il déjà entendu le Corbeau chanter ? Que manque-t-il pour que le compliment soit complet ?',
        es: '¿El Zorro oyó cantar al Cuervo? ¿Qué falta para que el cumplido esté completo?',
      },
      explanation: {
        fr: '« Si » pose une condition : le Corbeau ne sera le « Phénix » que si sa voix vaut ses plumes. Pour gagner ce titre, il doit chanter, donc ouvrir le bec.',
        es: '« Si » pone una condición, como el «si» español: el Cuervo solo será el « Phénix » si su voz vale tanto como sus plumas. Para ganar ese título tiene que cantar, es decir, abrir el pico.',
      },
    },
    {
      id: 'rime-perche',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Quel mot, à la fin du vers 3, rime avec « perché » ?',
        es: '¿Qué palabra, al final del verso 3, rima con « perché »?',
      },
      answers: ['alléché'],
      hint: {
        fr: 'Cherche un mot qui finit par le son « ché ». N’oublie pas les accents.',
        es: 'Busca una palabra que termine con el sonido « ché ». No olvides los acentos.',
      },
      explanation: {
        fr: '« Perché » et « alléché » finissent par le même son. Ce sont les vers 1 et 3 : des rimes croisées avec « fromage » et « langage ».',
        es: '« Perché » y « alléché » terminan con el mismo sonido. Son los versos 1 y 3: rimas cruzadas con « fromage » y « langage ».',
      },
    },
    {
      id: 'compter-syllabes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de syllabes compte le vers « Et pour montrer sa belle voix » ?',
        es: '¿Cuántas sílabas tiene el verso « Et pour montrer sa belle voix »?',
      },
      answers: ['8'],
      hint: {
        fr: 'Frappe dans tes mains à chaque syllabe. Dans « belle », le « e » est suivi d’une consonne.',
        es: 'Da una palmada en cada sílaba. En « belle », la « e » va seguida de una consonante.',
      },
      explanation: {
        fr: '« Et-pour-mon-trer-sa-bel-le-voix » : huit syllabes. Le « e » de « belle » se prononce devant « voix ».',
        es: '« Et-pour-mon-trer-sa-bel-le-voix »: ocho sílabas. La « e » de « belle » se pronuncia delante de « voix ».',
      },
    },
    {
      id: 'nom-des-rimes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le nom de chaque sorte de rimes.',
        es: 'Completa en francés con el nombre de cada tipo de rimas.',
      },
      text: 'Les vers 1 et 3 riment ensemble, les vers 2 et 4 aussi : ce sont des rimes {1}. Les vers 5 et 6 riment l’un après l’autre : ce sont des rimes {2}.',
      gaps: [
        { id: '1', options: ['suivies', 'croisées'], answer: 1 },
        { id: '2', options: ['suivies', 'croisées'], answer: 0 },
      ],
      hint: {
        fr: 'A B A B : les rimes se croisent. C C : elles se suivent.',
        es: 'A B A B: las rimas se cruzan. C C: van una detrás de la otra.',
      },
      explanation: {
        fr: 'Quand les rimes alternent, elles sont croisées. Quand deux vers voisins riment, elles sont suivies.',
        es: 'Cuando las rimas se alternan, son *croisées* (cruzadas). Cuando riman dos versos vecinos, son *suivies* (pareadas).',
      },
    },
    {
      id: 'ton-du-renard',
      kind: 'choice',
      prompt: {
        fr: 'Sur quel ton dire « Que vous êtes joli ! que vous me semblez beau ! » ?',
        es: '¿Con qué tono decir « Que vous êtes joli ! que vous me semblez beau ! »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Admiratif, avec une voix douce',
            es: 'De admiración, con voz suave',
          },
        },
        { id: 'b', text: { fr: 'En colère', es: 'De enojo' } },
        { id: 'c', text: { fr: 'Triste', es: 'De tristeza' } },
        {
          id: 'd',
          text: {
            fr: 'Très vite, sans expression',
            es: 'Muy rápido, sin expresión',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Que veut obtenir le Renard à ce moment-là ? Quelle voix prend-on pour plaire ?',
        es: '¿Qué quiere conseguir el Zorro en ese momento? ¿Qué voz se usa para agradar?',
      },
      explanation: {
        fr: 'Le Renard flatte : il doit paraître sincère et émerveillé. Les deux points d’exclamation demandent une voix qui monte.',
        es: 'El Zorro adula: tiene que parecer sincero y maravillado. Los dos signos de exclamación piden una voz que sube.',
      },
    },
    {
      id: 'preuve-vanite',
      kind: 'choice',
      prompt: {
        fr: 'Yanis écrit : « Le Corbeau perd son fromage par vanité. » Quel vers peut-il citer pour le prouver ?',
        es: 'Yanis escribe: « Le Corbeau perd son fromage par vanité. » ¿Qué verso puede citar para demostrarlo?',
      },
      options: [
        { id: 'a', text: '« Et pour montrer sa belle voix, »' },
        { id: 'b', text: '« Tenait en son bec un fromage. »' },
        { id: 'c', text: '« Maître Renard, par l’odeur alléché, »' },
        { id: 'd', text: '« Lui tint à peu près ce langage : »' },
      ],
      answer: 'a',
      hint: {
        fr: 'Cherche le vers qui dit pourquoi le Corbeau ouvre le bec.',
        es: 'Busca el verso que dice por qué el Cuervo abre el pico.',
      },
      explanation: {
        fr: 'Le vers 11 donne la raison du Corbeau : « pour montrer sa belle voix ». Il veut qu’on l’admire. Les autres vers décrivent la scène ou parlent du Renard.',
        es: 'El verso 11 da la razón del Cuervo: « pour montrer sa belle voix ». Quiere que lo admiren. Los otros versos describen la escena o hablan del Zorro.',
      },
    },
    {
      id: 'flatteur-au-parc',
      kind: 'choice',
      prompt: {
        fr: 'Au parc, Amadou dit à Mei : « Tu dessines mieux que tout le monde ! Au fait, tu me prêtes tes feutres neufs ? » Quel personnage de la fable imite-t-il ?',
        es: 'En el parque, Amadou le dice a Mei: «¡Dibujas mejor que todo el mundo! Por cierto, ¿me prestas tus marcadores nuevos?» ¿A qué personaje de la fábula imita?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le Renard : il flatte avant de demander.',
            es: 'Al Zorro: adula antes de pedir.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Le Corbeau : il se laisse flatter.',
            es: 'Al Cuervo: se deja adular.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le narrateur : il raconte la scène.',
            es: 'Al narrador: cuenta la escena.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Aucun : un compliment est toujours sincère.',
            es: 'A ninguno: un cumplido siempre es sincero.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Dans quel ordre viennent le compliment et la demande ?',
        es: '¿En qué orden vienen el cumplido y el pedido?',
      },
      explanation: {
        fr: 'Amadou fait un compliment exagéré, puis demande quelque chose : c’est la méthode du Renard. Mei peut prêter ses feutres si elle le veut, mais elle sait pourquoi le compliment est arrivé.',
        es: 'Amadou hace un cumplido exagerado y luego pide algo: es el método del Zorro. Mei puede prestar sus marcadores si quiere, pero sabe por qué llegó el cumplido.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-definition',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’une fable ?',
        es: '¿Qué es una fábula?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Un récit court qui mène à une morale',
            es: 'Un relato corto que lleva a una moraleja',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Un long roman d’aventures',
            es: 'Una novela larga de aventuras',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Un poème qui décrit un paysage',
            es: 'Un poema que describe un paisaje',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Un article de journal',
            es: 'Un artículo de periódico',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'La fable raconte une petite histoire, ici en dix-huit vers, pour faire comprendre une leçon : la morale.',
        es: 'La fábula cuenta una historia pequeña, aquí en dieciocho versos, para hacer entender una lección: la moraleja.',
      },
    },
    {
      id: 'quiz-morale',
      kind: 'choice',
      prompt: {
        fr: 'Que veut dire « tout flatteur vit aux dépens de celui qui l’écoute » ?',
        es: '¿Qué quiere decir « tout flatteur vit aux dépens de celui qui l’écoute »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Celui qui flatte tire profit de celui qui le croit.',
            es: 'El que adula saca provecho de quien le cree.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Celui qui flatte dépense tout son argent.',
            es: 'El que adula gasta todo su dinero.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Il faut écouter ceux qui nous flattent.',
            es: 'Hay que escuchar a quienes nos adulan.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Les flatteurs vivent cachés dans les bois.',
            es: 'Los aduladores viven escondidos en el bosque.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: '« Vivre aux dépens de quelqu’un », c’est vivre de ce qu’on lui prend. Le Renard mange grâce au Corbeau qui l’a écouté. Le mot « dépens » ne parle pas d’argent dépensé.',
        es: '« Vivre aux dépens de quelqu’un » es vivir a costa de alguien. El Zorro come gracias al Cuervo que lo escuchó. La palabra « dépens » no habla de dinero gastado.',
      },
    },
    {
      id: 'quiz-ordre-ruse',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Remets les étapes de la ruse dans l’ordre.',
        es: 'Ordena los pasos de la astucia.',
      },
      items: [
        {
          id: 'salut',
          text: {
            fr: 'Le Renard salue le Corbeau comme un seigneur.',
            es: 'El Zorro saluda al Cuervo como a un señor.',
          },
        },
        {
          id: 'plumes',
          text: {
            fr: 'Il admire son plumage.',
            es: 'Admira su plumaje.',
          },
        },
        {
          id: 'voix',
          text: {
            fr: 'Il se demande tout haut si sa voix est aussi belle.',
            es: 'Se pregunta en voz alta si su voz es igual de hermosa.',
          },
        },
        {
          id: 'fromage',
          text: {
            fr: 'Il ramasse le fromage tombé.',
            es: 'Recoge el queso que cayó.',
          },
        },
      ],
      explanation: {
        fr: '« Monsieur du Corbeau », puis « Que vous êtes joli ! », puis « si votre ramage… ». Le fromage ne tombe qu’après ces trois étapes.',
        es: '« Monsieur du Corbeau », luego « Que vous êtes joli ! », luego « si votre ramage… ». El queso cae solo después de esos tres pasos.',
      },
    },
    {
      id: 'quiz-pourquoi-reussit',
      kind: 'multi',
      prompt: {
        fr: 'Pourquoi la ruse du Renard réussit-elle ?',
        es: '¿Por qué funciona la astucia del Zorro?',
      },
      options: [
        {
          id: 'vanite',
          text: {
            fr: 'Le Corbeau aime qu’on l’admire.',
            es: 'Al Cuervo le gusta que lo admiren.',
          },
        },
        {
          id: 'cache',
          text: {
            fr: 'Le Renard ne dit jamais ce qu’il veut vraiment.',
            es: 'El Zorro nunca dice lo que quiere de verdad.',
          },
        },
        {
          id: 'force',
          text: {
            fr: 'Le Renard est plus fort que le Corbeau.',
            es: 'El Zorro es más fuerte que el Cuervo.',
          },
        },
        {
          id: 'gout',
          text: {
            fr: 'Le Corbeau n’aime pas le fromage.',
            es: 'Al Cuervo no le gusta el queso.',
          },
        },
      ],
      answers: ['vanite', 'cache'],
      explanation: {
        fr: 'La ruse s’appuie sur la vanité du Corbeau et sur le silence du Renard, qui ne parle jamais du fromage. La force ne joue aucun rôle.',
        es: 'La astucia se apoya en la vanidad del Cuervo y en el silencio del Zorro, que nunca habla del queso. La fuerza no cumple ningún papel.',
      },
    },
    {
      id: 'quiz-rimes',
      kind: 'match',
      prompt: {
        fr: 'Relie les mots qui riment dans la fable.',
        es: 'Une las palabras que riman en la fábula.',
      },
      pairs: [
        { id: 'corbeau', left: 'Corbeau', right: 'beau' },
        { id: 'perche', left: 'perché', right: 'alléché' },
        { id: 'joie', left: 'joie', right: 'proie' },
        { id: 'ecoute', left: 'écoute', right: 'doute' },
        { id: 'confus', left: 'confus', right: 'plus' },
      ],
      explanation: {
        fr: 'Chaque paire finit par le même son. Dans « prendrait plus », le « s » de « plus » ne se prononce pas : le mot rime avec « confus ».',
        es: 'Cada par termina con el mismo sonido. En « prendrait plus », la « s » de « plus » no se pronuncia: la palabra rima con « confus ».',
      },
    },
    {
      id: 'quiz-syllabes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de syllabes compte le vers « Lui tint à peu près ce langage » ?',
        es: '¿Cuántas sílabas tiene el verso « Lui tint à peu près ce langage »?',
      },
      answers: ['8'],
      explanation: {
        fr: '« Lui-tint-à-peu-près-ce-lan-gage » : huit syllabes. Le « e » final de « langage » ne compte pas.',
        es: '« Lui-tint-à-peu-près-ce-lan-gage »: ocho sílabas. La « e » final de « langage » no cuenta.',
      },
    },
    {
      id: 'quiz-vers-inegaux',
      kind: 'truefalse',
      prompt: {
        fr: 'Tous les vers de cette fable ont le même nombre de syllabes.',
        es: 'Todos los versos de esta fábula tienen el mismo número de sílabas.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le vers 1 compte dix syllabes, le vers 2 en compte huit, le vers 6 en compte douze. La Fontaine mélange les longueurs.',
        es: 'Falso. El verso 1 tiene diez sílabas, el verso 2 tiene ocho y el verso 6 tiene doce. La Fontaine mezcla los largos.',
      },
    },
    {
      id: 'quiz-lecture',
      kind: 'choice',
      prompt: {
        fr: 'Tu lis la fable à voix haute. Que fais-tu au vers 13, quand le Renard prend la parole ?',
        es: 'Lees la fábula en voz alta. ¿Qué haces en el verso 13, cuando el Zorro toma la palabra?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Je change de voix : le narrateur laisse la place au Renard.',
            es: 'Cambio de voz: el narrador le deja el lugar al Zorro.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Je lis plus vite pour finir.',
            es: 'Leo más rápido para terminar.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Je garde la même voix du début à la fin.',
            es: 'Mantengo la misma voz de principio a fin.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Je saute la morale.',
            es: 'Me salto la moraleja.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Après « et dit : », les guillemets s’ouvrent : le Renard parle. Une voix amusée et lente fait entendre qu’il donne une leçon.',
        es: 'Después de « et dit : » se abren las comillas: habla el Zorro. Una voz divertida y lenta deja oír que está dando una lección.',
      },
    },
  ],
  flashcards: [
    {
      id: 'fable',
      front: {
        fr: 'Qu’est-ce qu’une fable ?',
        es: '¿Qué es una fábula?',
      },
      back: {
        fr: 'Un récit court, souvent avec des animaux, qui donne une leçon appelée morale.',
        es: 'Un relato corto, a menudo con animales, que da una lección llamada moraleja.',
      },
    },
    {
      id: 'morale',
      front: {
        fr: 'Quelle est la morale du « Corbeau et le Renard » ?',
        es: '¿Cuál es la moraleja de « Le Corbeau et le Renard »? Dila en francés.',
      },
      back: '« Tout flatteur vit aux dépens de celui qui l’écoute. »',
    },
    {
      id: 'auteur',
      front: {
        fr: 'Qui a écrit « Le Corbeau et le Renard », et quand la fable a-t-elle été publiée ?',
        es: '¿Quién escribió « Le Corbeau et le Renard » y cuándo se publicó la fábula?',
      },
      back: 'Jean de La Fontaine, en 1668.',
    },
    {
      id: 'rime',
      front: {
        fr: 'Qu’est-ce qu’une rime ?',
        es: '¿Qué es una rima?',
      },
      back: {
        fr: 'Le même son à la fin de deux vers, comme « perché » et « alléché ».',
        es: 'El mismo sonido al final de dos versos, como « perché » y « alléché ».',
      },
    },
    {
      id: 'ruse',
      front: {
        fr: 'Comment le Renard obtient-il le fromage ?',
        es: '¿Cómo consigue el Zorro el queso?',
      },
      back: {
        fr: 'Par la ruse : il flatte le Corbeau, qui ouvre le bec pour chanter.',
        es: 'Con astucia: adula al Cuervo, que abre el pico para cantar.',
      },
    },
    {
      id: 'ramage',
      front: {
        fr: 'Que veut dire « ramage » ?',
        es: '¿Qué quiere decir « ramage »?',
      },
      back: {
        fr: 'Le chant des oiseaux.',
        es: 'El canto de los pájaros.',
      },
    },
    {
      id: 'deux-premiers-vers',
      front: {
        fr: 'Récite les deux premiers vers de la fable.',
        es: 'Recita los dos primeros versos de la fábula.',
      },
      back: 'Maître Corbeau, sur un arbre perché, / Tenait en son bec un fromage.',
    },
  ],
}
