import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_ECRIRE_UN_RECIT: Lesson = {
  slug: 'ecrire-un-recit',
  title: {
    fr: 'Écrire un récit : du plan à la relecture',
    es: 'Escribir un relato: del plan a la revisión',
  },
  summary: {
    fr: 'Tu vas préparer une histoire en cinq étapes, la rédiger, faire parler tes personnages, enchaîner les événements et éviter les répétitions. Puis tu la reliras avec une liste de contrôle.',
    es: 'Vas a preparar una historia en francés en cinco etapas, redactarla, hacer hablar a tus personajes, encadenar los hechos y evitar las repeticiones. Luego la revisarás con una lista de control.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais construire le plan d’un récit en cinq étapes.',
      es: 'Sé construir el plan de un relato en cinco etapas.',
    },
    {
      fr: 'Je sais ponctuer un dialogue, avec des guillemets, des tirets et des incises.',
      es: 'Sé puntuar un diálogo en francés, con comillas, rayas e incisos.',
    },
    {
      fr: 'Je sais enchaîner les événements avec des mots du temps variés.',
      es: 'Sé encadenar los hechos con palabras del tiempo variadas.',
    },
    {
      fr: 'Je sais éviter les répétitions avec des pronoms et des synonymes.',
      es: 'Sé evitar las repeticiones con pronombres y sinónimos.',
    },
    {
      fr: 'Je sais relire et améliorer mon texte avec une liste de contrôle.',
      es: 'Sé revisar y mejorar mi texto con una lista de control.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'cinq-etapes',
      title: {
        fr: 'Construire une histoire en cinq étapes',
        es: 'Construir una historia en cinco etapas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Presque toutes les histoires suivent le même chemin. Au début, tout est calme. Puis un problème arrive. Les personnages essaient de le régler, ils y arrivent ou non, et l’histoire se termine.\n\nCes cinq moments ont un nom : la **situation initiale**, l’**élément déclencheur**, les **péripéties**, le **dénouement** et la **situation finale**. Lis ce court récit, puis regarde le tableau.',
            es: 'Casi todas las historias siguen el mismo camino. Al principio, todo está tranquilo. Luego surge un problema. Los personajes intentan resolverlo, lo logran o no, y la historia termina.\n\nEsos cinco momentos tienen nombre en francés: la *situation initiale* (**situación inicial**), el *élément déclencheur* (**hecho desencadenante**), las *péripéties* (**peripecias**), el *dénouement* (**desenlace**) y la *situation finale* (**situación final**). Lee este relato corto en francés y luego mira la tabla.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le cerf-volant rouge',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Ce dimanche-là, Nadia et son petit frère Kofi faisaient voler leur cerf-volant sur la colline. Le vent soufflait fort, et le grand losange rouge dansait au-dessus des toits.',
            'Tout à coup, la ficelle glissa des doigts de Kofi. Le cerf-volant fila vers le bas de la colline et se prit dans les branches d’un manguier.',
            'D’abord, les enfants secouèrent le tronc, mais l’arbre ne bougea pas. Ensuite, Kofi grimpa sur une grosse pierre. Il était encore trop petit.',
            '« On ne le récupérera jamais, soupira-t-il.',
            '— Attends, répondit sa sœur. J’ai une idée. »',
            'Elle courut chez leur voisin, monsieur Ramos, qui cueillait des mangues avec une longue perche. Le vieil homme la suivit sans hésiter. Il leva son outil vers le haut de l’arbre et décrocha doucement le jouet.',
            'Le dimanche suivant, Kofi fit voler son cerf-volant avec la ficelle bien attachée au poignet. Depuis son jardin, monsieur Ramos le regardait en souriant.',
          ],
          glossary: [
            {
              word: 'un cerf-volant',
              meaning: {
                fr: 'un jouet en tissu ou en papier qui vole au bout d’une ficelle',
                es: 'un papalote o barrilete, una cometa',
              },
            },
            {
              word: 'un losange',
              meaning: {
                fr: 'une forme à quatre côtés égaux, comme un carré penché',
                es: 'un rombo',
              },
            },
            {
              word: 'un manguier',
              meaning: {
                fr: 'l’arbre qui donne les mangues',
                es: 'un árbol de mango',
              },
            },
            {
              word: 'une perche',
              meaning: {
                fr: 'un long bâton',
                es: 'una vara larga',
              },
            },
            {
              word: 'décrocher',
              meaning: {
                fr: 'détacher ce qui est accroché',
                es: 'desenganchar, soltar',
              },
            },
            {
              word: 'le poignet',
              meaning: {
                fr: 'l’endroit où la main rejoint le bras',
                es: 'la muñeca',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les cinq étapes dans « Le cerf-volant rouge ».',
            es: 'Las cinco etapas en « Le cerf-volant rouge ».',
          },
          headers: [
            { fr: 'Étape', es: 'Etapa' },
            { fr: 'À quoi elle sert', es: 'Para qué sirve' },
            { fr: 'Dans le texte', es: 'En el texto' },
          ],
          rows: [
            [
              { fr: 'Situation initiale', es: 'Situación inicial' },
              {
                fr: 'Présenter qui, où, quand, avant le problème',
                es: 'Presentar quién, dónde, cuándo, antes del problema',
              },
              {
                fr: 'Nadia et Kofi jouent sur la colline.',
                es: 'Nadia y Kofi juegan en la colina.',
              },
            ],
            [
              { fr: 'Élément déclencheur', es: 'Hecho desencadenante' },
              {
                fr: 'Lancer le problème',
                es: 'Lanzar el problema',
              },
              {
                fr: 'La ficelle glisse, le cerf-volant reste coincé.',
                es: 'El hilo se suelta y la cometa queda atrapada.',
              },
            ],
            [
              { fr: 'Péripéties', es: 'Peripecias' },
              {
                fr: 'Raconter les essais pour régler le problème',
                es: 'Contar los intentos para resolver el problema',
              },
              {
                fr: 'Ils secouent le tronc, Kofi grimpe sur une pierre.',
                es: 'Sacuden el tronco, Kofi se sube a una piedra.',
              },
            ],
            [
              { fr: 'Dénouement', es: 'Desenlace' },
              {
                fr: 'Régler le problème (ou pas)',
                es: 'Resolver el problema (o no)',
              },
              {
                fr: 'Monsieur Ramos décroche le jouet avec sa perche.',
                es: 'El señor Ramos desengancha el juguete con su vara.',
              },
            ],
            [
              { fr: 'Situation finale', es: 'Situación final' },
              {
                fr: 'Montrer le nouveau calme',
                es: 'Mostrar la nueva calma',
              },
              {
                fr: 'Kofi joue, la ficelle attachée au poignet.',
                es: 'Kofi juega con el hilo atado a la muñeca.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-declencheur',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase du récit est l’élément déclencheur ?',
              es: '¿Qué oración del relato es el hecho desencadenante?',
            },
            options: [
              {
                id: 'ficelle',
                text: 'Tout à coup, la ficelle glissa des doigts de Kofi.',
              },
              {
                id: 'vent',
                text: 'Le vent soufflait fort.',
              },
              {
                id: 'pierre',
                text: 'Ensuite, Kofi grimpa sur une grosse pierre.',
              },
              {
                id: 'souriant',
                text: 'Monsieur Ramos les regardait en souriant.',
              },
            ],
            answer: 'ficelle',
            hint: {
              fr: 'Cherche le moment où le calme du début se casse.',
              es: 'Busca el momento en que se rompe la calma del principio.',
            },
            explanation: {
              fr: 'Avant cette phrase, tout va bien. Après elle, il y a un problème à régler. Le vent fait partie du décor, la pierre est une péripétie, le sourire est dans la situation finale.',
              es: 'Antes de esa oración, todo va bien. Después hay un problema que resolver. El viento es parte del escenario, la piedra es una peripecia y la sonrisa está en la situación final.',
            },
          },
        },
      ],
    },
    {
      id: 'planifier',
      title: {
        fr: 'Préparer son récit avant d’écrire',
        es: 'Preparar el relato antes de escribir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avant d’écrire, fais un **plan** : quelques mots pour chaque étape. Le plan t’évite d’oublier le problème ou de t’arrêter sans fin.\n\nEnsuite, écris un **brouillon**. Saute une ligne sur deux : tu auras de la place pour corriger.',
            es: 'Antes de escribir, haz un **plan**: unas pocas palabras para cada etapa. El plan evita que olvides el problema o que te detengas sin final.\n\nLuego escribe un **borrador** (*brouillon*). Deja una línea libre entre cada dos: tendrás espacio para corregir.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le plan de Sami, étape par étape',
            es: 'El plan de Sami, etapa por etapa',
          },
          steps: [
            {
              text: {
                fr: '**Situation initiale** : Sami, la cour de son immeuble, un matin de pluie.',
                es: '**Situación inicial**: Sami, el patio de su edificio, una mañana de lluvia.',
              },
            },
            {
              text: {
                fr: '**Élément déclencheur** : un oisillon tombé du nid, sous le grand arbre.',
                es: '**Hecho desencadenante**: un pajarito caído del nido, bajo el árbol grande.',
              },
            },
            {
              text: {
                fr: '**Péripéties** : le nid est trop haut ; Sami met l’oisillon dans une boîte ; un chat rôde.',
                es: '**Peripecias**: el nido está demasiado alto; Sami pone al pajarito en una caja; un gato ronda.',
              },
            },
            {
              text: {
                fr: '**Dénouement** : la voisine apporte une échelle ; ils remettent l’oisillon dans le nid.',
                es: '**Desenlace**: la vecina trae una escalera; vuelven a poner al pajarito en el nido.',
              },
            },
            {
              text: {
                fr: '**Situation finale** : le lendemain, Sami entend piailler là-haut.',
                es: '**Situación final**: al día siguiente, Sami oye piar allá arriba.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Des mots, pas des phrases',
            es: 'Palabras, no oraciones',
          },
          body: {
            fr: 'Le plan se note en quelques mots. Les phrases viendront au brouillon. Vérifie seulement une chose : ton dénouement répond bien au problème de l’élément déclencheur.',
            es: 'El plan se anota en pocas palabras. Las oraciones vendrán en el borrador. Revisa solo una cosa: tu desenlace responde al problema del hecho desencadenante.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-plan',
            kind: 'order',
            prompt: {
              fr: 'Range les étapes d’un récit dans l’ordre.',
              es: 'Ordena las etapas de un relato.',
            },
            items: [
              {
                id: 'initiale',
                text: { fr: 'Situation initiale', es: 'Situación inicial' },
              },
              {
                id: 'declencheur',
                text: {
                  fr: 'Élément déclencheur',
                  es: 'Hecho desencadenante',
                },
              },
              {
                id: 'peripeties',
                text: { fr: 'Péripéties', es: 'Peripecias' },
              },
              {
                id: 'denouement',
                text: { fr: 'Dénouement', es: 'Desenlace' },
              },
              {
                id: 'finale',
                text: { fr: 'Situation finale', es: 'Situación final' },
              },
            ],
            hint: {
              fr: 'Le calme du début, le problème, les essais, la solution, le nouveau calme.',
              es: 'La calma del principio, el problema, los intentos, la solución, la nueva calma.',
            },
            explanation: {
              fr: 'Un récit part d’une situation calme, un problème la bouscule, les personnages essaient, le problème se règle, et une nouvelle situation s’installe.',
              es: 'Un relato parte de una situación tranquila, un problema la altera, los personajes lo intentan, el problema se resuelve y se instala una nueva situación.',
            },
          },
        },
      ],
    },
    {
      id: 'dialogue',
      title: {
        fr: 'Ponctuer un dialogue',
        es: 'Puntuar un diálogo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **dialogue** fait parler les personnages. En français, il a sa propre ponctuation. Regarde celui de Kofi et Nadia :\n\n« On ne le récupérera jamais, soupira-t-il.\n\n— Attends, répondit sa sœur. J’ai une idée. »\n\nLes petits groupes *soupira-t-il* et *répondit sa sœur* disent qui parle. On les appelle des **incises**.',
            es: 'Un **diálogo** hace hablar a los personajes. En francés tiene su propia puntuación, distinta de la del español. Mira el de Kofi y Nadia:\n\n« On ne le récupérera jamais, soupira-t-il.\n\n— Attends, répondit sa sœur. J’ai une idée. »\n\nLos grupitos *soupira-t-il* (suspiró él) y *répondit sa sœur* (respondió su hermana) dicen quién habla. Se llaman **incisos** (*incises*).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Les règles, une à une',
            es: 'Las reglas, una por una',
          },
          steps: [
            {
              text: {
                fr: 'On **ouvre les guillemets** « au début du dialogue et on les **ferme** » à la fin de la dernière réplique.',
                es: 'Se **abren las comillas** « al comienzo del diálogo y se **cierran** » al final de la última intervención.',
              },
            },
            {
              text: {
                fr: 'Chaque fois qu’un autre personnage parle, on **va à la ligne** et on met un **tiret** (—).',
                es: 'Cada vez que habla otro personaje, se **cambia de línea** y se pone una **raya** (—).',
              },
            },
            {
              text: {
                fr: 'L’incise se place **entre virgules**, et son sujet vient **après le verbe** : *répondit sa sœur*, *dit Kofi*.',
                es: 'El inciso va **entre comas**, y su sujeto va **después del verbo**: *répondit sa sœur* (respondió su hermana), *dit Kofi* (dijo Kofi).',
              },
            },
            {
              text: {
                fr: 'Si le verbe de l’incise finit par une voyelle et que le sujet est *il*, *elle* ou *on*, on ajoute **-t-** : *soupira-t-il*, *demanda-t-elle*.',
                es: 'Si el verbo del inciso termina en vocal y el sujeto es *il*, *elle* u *on*, se agrega **-t-**: *soupira-t-il*, *demanda-t-elle*.',
              },
            },
            {
              text: {
                fr: 'Quand le verbe de parole vient **avant** la réplique, on met deux-points : Nadia dit : « J’ai une idée. »',
                es: 'Cuando el verbo de habla va **antes** de la intervención, se ponen dos puntos: Nadia dit : « J’ai une idée. »',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le sujet après le verbe',
            es: 'El sujeto después del verbo',
          },
          body: {
            fr: 'Dans une incise, on n’écrit pas « il soupira » mais « soupira-t-il ». Et pas de -t- en trop quand le verbe finit déjà par un t : *dit-il*, *répondit-elle*.',
            es: 'En un inciso no se escribe « il soupira » sino « soupira-t-il ». Y no se agrega -t- cuando el verbo ya termina en t: *dit-il*, *répondit-elle*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-incise',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis l’incise bien écrite.',
              es: 'Elige el inciso bien escrito.',
            },
            text: '« Tu viens avec nous ? {1} »',
            gaps: [
              {
                id: '1',
                options: ['demanda-t-elle.', 'demanda-elle.', 'elle demanda.'],
                answer: 0,
              },
            ],
            hint: {
              fr: 'Le sujet vient après le verbe. Le verbe finit par une voyelle.',
              es: 'El sujeto va después del verbo. El verbo termina en vocal.',
            },
            explanation: {
              fr: 'Dans l’incise, le sujet passe après le verbe : *demanda elle*. Comme *demanda* finit par une voyelle, on ajoute -t- : *demanda-t-elle*.',
              es: 'En el inciso, el sujeto pasa después del verbo: *demanda elle*. Como *demanda* termina en vocal, se agrega -t-: *demanda-t-elle*.',
            },
          },
        },
      ],
    },
    {
      id: 'mots-du-temps',
      title: {
        fr: 'Enchaîner les événements avec des mots du temps',
        es: 'Encadenar los hechos con palabras del tiempo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un brouillon, on écrit souvent « et puis… et puis… et puis… ». Le lecteur se perd. Les **mots du temps**, qu’on appelle aussi **connecteurs**, disent quand chaque chose arrive.\n\nDans « Le cerf-volant rouge », relève-les : *Ce dimanche-là*, *Tout à coup*, *D’abord*, *Ensuite*, *Le dimanche suivant*.',
            es: 'En un borrador se escribe a menudo « et puis… et puis… et puis… » (y luego… y luego…). El lector se pierde. Las **palabras del tiempo**, también llamadas **conectores** (*connecteurs*), dicen cuándo ocurre cada cosa.\n\nEn « Le cerf-volant rouge », ubícalas: *Ce dimanche-là* (ese domingo), *Tout à coup* (de pronto), *D’abord* (primero), *Ensuite* (después), *Le dimanche suivant* (el domingo siguiente).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des mots du temps, rangés selon leur rôle.',
            es: 'Palabras del tiempo en francés, ordenadas según su papel.',
          },
          headers: [
            { fr: 'Pour…', es: 'Para…' },
            { fr: 'Mots du temps', es: 'Palabras del tiempo' },
          ],
          rows: [
            [
              { fr: 'commencer', es: 'comenzar' },
              'Un jour, Ce matin-là, Il y a longtemps',
            ],
            [
              { fr: 'enchaîner', es: 'encadenar' },
              'D’abord, Ensuite, Puis, Après',
            ],
            [
              { fr: 'annoncer une surprise', es: 'anunciar una sorpresa' },
              'Soudain, Tout à coup',
            ],
            [
              {
                fr: 'raconter deux choses en même temps',
                es: 'contar dos cosas al mismo tiempo',
              },
              'Pendant ce temps, Au même moment',
            ],
            [
              { fr: 'sauter dans le temps', es: 'saltar en el tiempo' },
              'Le lendemain, Quelques jours plus tard',
            ],
            [{ fr: 'finir', es: 'terminar' }, 'Enfin, Finalement'],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-connecteurs',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le mot du temps qui convient.',
              es: 'Elige la palabra del tiempo que conviene.',
            },
            text: 'Kofi lançait son ballon. {1}, un chien surgit et l’attrapa. {2}, Nadia rapporta le ballon.',
            gaps: [
              {
                id: '1',
                options: ['Tout à coup', 'Il y a longtemps', 'Finalement'],
                answer: 0,
              },
              {
                id: '2',
                options: ['Un jour', 'Enfin', 'Au même moment'],
                answer: 1,
              },
            ],
            hint: {
              fr: 'La première action est une surprise. La deuxième termine la petite histoire.',
              es: 'La primera acción es una sorpresa. La segunda termina la pequeña historia.',
            },
            explanation: {
              fr: 'Un chien qui surgit, c’est une surprise : *Tout à coup*. Rapporter le ballon clôt l’histoire : *Enfin*.',
              es: 'Un perro que aparece de repente es una sorpresa: *Tout à coup* (de pronto). Devolver la pelota cierra la historia: *Enfin* (por fin).',
            },
          },
        },
      ],
    },
    {
      id: 'reprises',
      title: {
        fr: 'Éviter les répétitions : pronoms et synonymes',
        es: 'Evitar las repeticiones: pronombres y sinónimos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Compare : « Kofi grimpa. Kofi était trop petit. Kofi soupira. » et « Kofi grimpa. Il était trop petit. Le garçon soupira. »\n\nPour ne pas répéter un nom, tu peux le remplacer par un **pronom** (*il*, *elle*, *le*, *la*, *lui*) ou par un **synonyme** : un autre groupe nominal qui désigne la même chose. Dans le récit, monsieur Ramos devient *le vieil homme*, et le cerf-volant devient *le jouet*.',
            es: 'Compara: « Kofi grimpa. Kofi était trop petit. Kofi soupira. » y « Kofi grimpa. Il était trop petit. Le garçon soupira. »\n\nPara no repetir un sustantivo, puedes reemplazarlo por un **pronombre** (*il*, *elle*, *le*, *la*, *lui*) o por un **sinónimo**: otro grupo nominal que designa lo mismo. En el relato, el señor Ramos se vuelve *le vieil homme* (el anciano) y la cometa se vuelve *le jouet* (el juguete).',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les noms et les pronoms qui les remplacent',
            es: 'Ubica los sustantivos y los pronombres que los reemplazan',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['nom', 'pronom'],
            sentences: [
              {
                tokens: [
                  { text: 'Nadia', tag: 'nom' },
                  { text: 'court' },
                  { text: 'chez' },
                  { text: 'le' },
                  { text: 'voisin.', tag: 'nom' },
                  { text: 'Elle', tag: 'pronom' },
                  { text: 'lui', tag: 'pronom' },
                  { text: 'demande' },
                  { text: 'son' },
                  { text: 'aide.', tag: 'nom' },
                ],
              },
              {
                tokens: [
                  { text: 'Le' },
                  { text: 'vieil' },
                  { text: 'homme', tag: 'nom' },
                  { text: 'prend' },
                  { text: 'sa' },
                  { text: 'perche.', tag: 'nom' },
                  { text: 'Il', tag: 'pronom' },
                  { text: 'la', tag: 'pronom' },
                  { text: 'tend' },
                  { text: 'vers' },
                  { text: 'les' },
                  { text: 'branches.', tag: 'nom' },
                ],
              },
              {
                tokens: [
                  { text: 'Kofi', tag: 'nom' },
                  { text: 'récupère' },
                  { text: 'son' },
                  { text: 'cerf-volant.', tag: 'nom' },
                  { text: 'Il', tag: 'pronom' },
                  { text: 'le', tag: 'pronom' },
                  { text: 'serre' },
                  { text: 'contre' },
                  { text: 'lui.', tag: 'pronom' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Colorie les noms et les pronoms. Pour chaque pronom, cherche le nom qu’il remplace.',
            es: 'Colorea los sustantivos y los pronombres. Para cada pronombre, busca el sustantivo que reemplaza.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un pronom doit être clair',
            es: 'Un pronombre debe ser claro',
          },
          body: {
            fr: '« Kofi et monsieur Ramos regardent l’arbre. Il sourit. » Qui sourit ? On ne sait pas. Quand deux personnages peuvent être remplacés par le même pronom, reprends le nom ou utilise un synonyme : *le vieil homme sourit*.',
            es: '« Kofi et monsieur Ramos regardent l’arbre. Il sourit. » (Kofi y el señor Ramos miran el árbol. Él sonríe.) ¿Quién sonríe? No se sabe. Cuando dos personajes pueden ser reemplazados por el mismo pronombre, repite el nombre o usa un sinónimo: *le vieil homme sourit* (el anciano sonríe).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reprise',
            kind: 'choice',
            prompt: {
              fr: 'Quelle version évite la répétition sans rendre le texte confus ?',
              es: '¿Qué versión evita la repetición sin volver confuso el texto?',
            },
            options: [
              {
                id: 'bonne',
                text: 'Nadia trouve un chaton. Elle le prend dans ses bras.',
              },
              {
                id: 'repete',
                text: 'Nadia trouve un chaton. Nadia prend le chaton dans ses bras.',
              },
              {
                id: 'faux-pronom',
                text: 'Nadia trouve un chaton. Il la prend dans ses bras.',
              },
            ],
            answer: 'bonne',
            hint: {
              fr: 'Qui prend qui dans ses bras ? Vérifie que chaque pronom remplace le bon nom.',
              es: '¿Quién toma a quién en brazos? Comprueba que cada pronombre reemplaza el sustantivo correcto.',
            },
            explanation: {
              fr: '*Elle* remplace Nadia et *le* remplace le chaton. La deuxième version répète tout. Dans la troisième, c’est le chaton qui prend Nadia dans ses bras.',
              es: '*Elle* reemplaza a Nadia y *le* reemplaza al gatito. La segunda versión lo repite todo. En la tercera, es el gatito quien toma a Nadia en brazos.',
            },
          },
        },
      ],
    },
    {
      id: 'relire',
      title: {
        fr: 'Relire son texte avec une liste de contrôle',
        es: 'Revisar el texto con una lista de control',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un écrivain relit son texte plusieurs fois. À chaque lecture, il cherche **une seule chose** : d’abord les étapes, puis les temps, puis la ponctuation… Il corrige au fur et à mesure.\n\nUtilise la liste ci-dessous. Coche chaque ligne quand elle est vérifiée.',
            es: 'Un escritor revisa su texto varias veces. En cada lectura busca **una sola cosa**: primero las etapas, luego los tiempos, luego la puntuación… Va corrigiendo sobre la marcha.\n\nUsa la lista de abajo. Marca cada fila cuando esté revisada.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ma liste de contrôle pour relire un récit.',
            es: 'Mi lista de control para revisar un relato.',
          },
          headers: [
            { fr: 'Je vérifie…', es: 'Reviso…' },
            { fr: 'Comment', es: 'Cómo' },
          ],
          rows: [
            [
              { fr: 'les cinq étapes', es: 'las cinco etapas' },
              {
                fr: 'Je retrouve le début calme, le problème, les essais, la solution, la fin.',
                es: 'Encuentro el comienzo tranquilo, el problema, los intentos, la solución y el final.',
              },
            ],
            [
              { fr: 'les temps', es: 'los tiempos' },
              {
                fr: 'Je garde le même temps : passé simple pour les actions, imparfait pour le décor.',
                es: 'Mantengo el mismo tiempo: *passé simple* para las acciones, *imparfait* para el escenario.',
              },
            ],
            [
              { fr: 'le dialogue', es: 'el diálogo' },
              {
                fr: 'Guillemets, tiret à chaque nouvelle réplique, incise entre virgules.',
                es: 'Comillas, raya en cada nueva intervención, inciso entre comas.',
              },
            ],
            [
              { fr: 'les mots du temps', es: 'las palabras del tiempo' },
              {
                fr: 'Ils sont variés : pas de « et puis » à la suite.',
                es: 'Son variadas: nada de « et puis » uno tras otro.',
              },
            ],
            [
              { fr: 'les répétitions', es: 'las repeticiones' },
              {
                fr: 'Je remplace un nom répété par un pronom clair ou un synonyme.',
                es: 'Reemplazo un sustantivo repetido por un pronombre claro o un sinónimo.',
              },
            ],
            [
              { fr: 'les phrases', es: 'las oraciones' },
              {
                fr: 'Chaque phrase commence par une majuscule et finit par un point.',
                es: 'Cada oración empieza con mayúscula y termina con un punto.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-relecture',
            kind: 'multi',
            prompt: {
              fr: 'Lis ce brouillon : « Hier, Léo va au marché. Léo achète des mangues. Puis Léo rentra chez lui. » Quels problèmes repères-tu ?',
              es: 'Lee este borrador: « Hier, Léo va au marché. Léo achète des mangues. Puis Léo rentra chez lui. » (Ayer, Léo va al mercado. Léo compra mangos. Luego Léo regresó a su casa.) ¿Qué problemas encuentras?',
            },
            options: [
              {
                id: 'temps',
                text: {
                  fr: 'Les temps changent sans raison.',
                  es: 'Los tiempos cambian sin razón.',
                },
              },
              {
                id: 'repetition',
                text: {
                  fr: 'Le prénom Léo est répété.',
                  es: 'El nombre Léo se repite.',
                },
              },
              {
                id: 'majuscules',
                text: {
                  fr: 'Il manque des majuscules.',
                  es: 'Faltan mayúsculas.',
                },
              },
              {
                id: 'dialogue',
                text: {
                  fr: 'Le dialogue est mal ponctué.',
                  es: 'El diálogo está mal puntuado.',
                },
              },
            ],
            answers: ['temps', 'repetition'],
            hint: {
              fr: 'Passe la liste de contrôle ligne par ligne.',
              es: 'Recorre la lista de control fila por fila.',
            },
            explanation: {
              fr: '*va* et *achète* sont au présent, *rentra* au passé simple : il faut choisir. Léo revient trois fois : *Il achète…*, *Puis il rentra…*. Les majuscules sont là, et il n’y a pas de dialogue.',
              es: '*va* y *achète* están en presente, *rentra* en *passé simple*: hay que elegir. Léo aparece tres veces: *Il achète…*, *Puis il rentra…*. Las mayúsculas están, y no hay diálogo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un récit suit cinq étapes : **situation initiale**, **élément déclencheur**, **péripéties**, **dénouement**, **situation finale**.',
      es: 'Un relato sigue cinco etapas: **situación inicial**, **hecho desencadenante**, **peripecias**, **desenlace**, **situación final**.',
    },
    {
      fr: 'Dans un dialogue : des **guillemets** au début et à la fin, un **tiret** à chaque changement de personnage. L’**incise** se place entre virgules, sujet après le verbe.',
      es: 'En un diálogo en francés: **comillas** al principio y al final, una **raya** en cada cambio de personaje. El **inciso** va entre comas, con el sujeto después del verbo.',
    },
    {
      fr: 'Les **mots du temps** (d’abord, soudain, le lendemain, enfin) disent quand les événements arrivent.',
      es: 'Las **palabras del tiempo** (*d’abord*, *soudain*, *le lendemain*, *enfin*) dicen cuándo ocurren los hechos.',
    },
    {
      fr: 'Pour éviter une répétition, je remplace le nom par un **pronom** clair ou par un **synonyme**.',
      es: 'Para evitar una repetición, reemplazo el sustantivo por un **pronombre** claro o por un **sinónimo**.',
    },
    {
      fr: 'Je **relis** plusieurs fois, une chose à la fois, avec ma liste de contrôle.',
      es: '**Reviso** varias veces, una cosa a la vez, con mi lista de control.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'situation initiale',
        es: 'situation initiale (situación inicial)',
      },
      definition: {
        fr: 'Le début calme du récit : qui, où, quand.',
        es: 'El comienzo tranquilo del relato: quién, dónde, cuándo.',
      },
    },
    {
      term: {
        fr: 'élément déclencheur',
        es: 'élément déclencheur (hecho desencadenante)',
      },
      definition: {
        fr: 'Ce qui arrive et lance le problème de l’histoire.',
        es: 'Lo que ocurre y lanza el problema de la historia.',
      },
    },
    {
      term: { fr: 'péripéties', es: 'péripéties (peripecias)' },
      definition: {
        fr: 'Les actions et les essais des personnages pour régler le problème.',
        es: 'Las acciones e intentos de los personajes para resolver el problema.',
      },
    },
    {
      term: { fr: 'dénouement', es: 'dénouement (desenlace)' },
      definition: {
        fr: 'Le moment où le problème se règle, ou pas.',
        es: 'El momento en que el problema se resuelve, o no.',
      },
    },
    {
      term: {
        fr: 'situation finale',
        es: 'situation finale (situación final)',
      },
      definition: {
        fr: 'La fin du récit, quand le calme revient.',
        es: 'El final del relato, cuando vuelve la calma.',
      },
    },
    {
      term: { fr: 'incise', es: 'incise (inciso)' },
      definition: {
        fr: 'Le petit groupe qui dit qui parle, dans un dialogue : « dit-il », « répondit Nadia ».',
        es: 'El grupito que dice quién habla en un diálogo: « dit-il », « répondit Nadia ».',
      },
    },
    {
      term: { fr: 'connecteur', es: 'connecteur (conector)' },
      definition: {
        fr: 'Un mot qui relie les phrases, comme les mots du temps : « ensuite », « soudain ».',
        es: 'Una palabra que une las oraciones, como las palabras del tiempo: « ensuite », « soudain ».',
      },
    },
    {
      term: { fr: 'brouillon', es: 'brouillon (borrador)' },
      definition: {
        fr: 'Le premier jet d’un texte, que l’on corrige avant de le recopier.',
        es: 'La primera versión de un texto, que se corrige antes de pasarla en limpio.',
      },
    },
  ],
  practice: [
    {
      id: 'etapes-definitions',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque étape du récit à son rôle.',
        es: 'Une cada etapa del relato con su papel.',
      },
      pairs: [
        {
          id: 'initiale',
          left: { fr: 'Situation initiale', es: 'Situación inicial' },
          right: {
            fr: 'Présente les personnages, le lieu, le moment',
            es: 'Presenta los personajes, el lugar, el momento',
          },
        },
        {
          id: 'declencheur',
          left: { fr: 'Élément déclencheur', es: 'Hecho desencadenante' },
          right: { fr: 'Lance le problème', es: 'Lanza el problema' },
        },
        {
          id: 'peripeties',
          left: { fr: 'Péripéties', es: 'Peripecias' },
          right: {
            fr: 'Racontent les essais pour s’en sortir',
            es: 'Cuentan los intentos para salir del apuro',
          },
        },
        {
          id: 'denouement',
          left: { fr: 'Dénouement', es: 'Desenlace' },
          right: { fr: 'Règle le problème', es: 'Resuelve el problema' },
        },
        {
          id: 'finale',
          left: { fr: 'Situation finale', es: 'Situación final' },
          right: {
            fr: 'Montre le calme revenu',
            es: 'Muestra la calma recuperada',
          },
        },
      ],
      hint: {
        fr: 'Repense au tableau du « Cerf-volant rouge ».',
        es: 'Vuelve a pensar en la tabla de « Le cerf-volant rouge ».',
      },
      explanation: {
        fr: 'Le début présente et l’élément déclencheur casse le calme. Les péripéties racontent les essais. Le dénouement règle le problème, et la situation finale montre le nouveau calme.',
        es: 'El comienzo presenta, el hecho desencadenante rompe la calma, las peripecias cuentan los intentos, el desenlace resuelve el problema y la situación final muestra la nueva calma.',
      },
    },
    {
      id: 'ordre-recit',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les phrases de ce petit récit.',
        es: 'Ordena las oraciones de este pequeño relato.',
      },
      items: [
        {
          id: 'promenade',
          text: 'Un matin, Lucía promenait sa chienne Luna au bord de la rivière.',
        },
        {
          id: 'fuite',
          text: 'Soudain, Luna partit en courant et disparut dans les roseaux.',
        },
        {
          id: 'recherche',
          text: 'Lucía l’appela, chercha derrière les arbres et interrogea les pêcheurs.',
        },
        {
          id: 'trouvee',
          text: 'Enfin, elle entendit un aboiement : Luna était coincée sous une vieille barque.',
        },
        {
          id: 'retour',
          text: 'Le soir, les deux amies rentrèrent à la maison, couvertes de boue.',
        },
      ],
      hint: {
        fr: 'Les mots du temps en début de phrase te guident : Un matin, Soudain, Enfin, Le soir.',
        es: 'Las palabras del tiempo al comienzo de cada oración te guían: Un matin, Soudain, Enfin, Le soir.',
      },
      explanation: {
        fr: 'Situation initiale (la promenade), élément déclencheur (Luna s’enfuit), péripéties (les recherches), dénouement (Luna est retrouvée), situation finale (le retour).',
        es: 'Situación inicial (el paseo), hecho desencadenante (Luna se escapa), peripecias (la búsqueda), desenlace (encuentran a Luna), situación final (el regreso).',
      },
    },
    {
      id: 'classer-connecteurs',
      kind: 'classify',
      prompt: {
        fr: 'Range ces mots du temps selon leur rôle.',
        es: 'Clasifica estas palabras del tiempo según su papel.',
      },
      categories: [
        { id: 'debut', label: { fr: 'Pour commencer', es: 'Para comenzar' } },
        {
          id: 'surprise',
          label: { fr: 'Pour une surprise', es: 'Para una sorpresa' },
        },
        { id: 'fin', label: { fr: 'Pour finir', es: 'Para terminar' } },
      ],
      items: [
        { id: 'un-jour', text: 'Un jour', category: 'debut' },
        { id: 'longtemps', text: 'Il y a longtemps', category: 'debut' },
        { id: 'soudain', text: 'Soudain', category: 'surprise' },
        { id: 'tout-a-coup', text: 'Tout à coup', category: 'surprise' },
        { id: 'finalement', text: 'Finalement', category: 'fin' },
        { id: 'enfin', text: 'Enfin', category: 'fin' },
      ],
      hint: {
        fr: 'Imagine chaque mot au début d’une phrase de ton histoire. À quel moment le placerais-tu ?',
        es: 'Imagina cada palabra al comienzo de una oración de tu historia. ¿En qué momento la pondrías?',
      },
      explanation: {
        fr: '*Un jour* et *Il y a longtemps* ouvrent une histoire. *Soudain* et *Tout à coup* annoncent une surprise. *Finalement* et *Enfin* la terminent.',
        es: '*Un jour* (un día) e *Il y a longtemps* (hace mucho tiempo) abren una historia. *Soudain* y *Tout à coup* (de pronto) anuncian una sorpresa. *Finalement* (finalmente) y *Enfin* (por fin) la terminan.',
      },
    },
    {
      id: 'ponctuer-dialogue',
      kind: 'choice',
      prompt: {
        fr: 'Quelle réplique est bien ponctuée ?',
        es: '¿Qué intervención está bien puntuada?',
      },
      options: [
        { id: 'bonne', text: '« J’ai une idée, dit Nadia. »' },
        { id: 'virgule', text: '« J’ai une idée dit Nadia. »' },
        { id: 'ordre', text: '« J’ai une idée, Nadia dit. »' },
        { id: 'guillemets', text: 'J’ai une idée, dit Nadia.' },
      ],
      answer: 'bonne',
      hint: {
        fr: 'Vérifie trois choses : les guillemets, la virgule avant l’incise, la place du sujet.',
        es: 'Revisa tres cosas: las comillas, la coma antes del inciso y el lugar del sujeto.',
      },
      explanation: {
        fr: 'Il faut des guillemets, une virgule avant l’incise, et le sujet après le verbe : *dit Nadia*. Chacune des autres versions oublie une de ces règles.',
        es: 'Hacen falta comillas, una coma antes del inciso y el sujeto después del verbo: *dit Nadia*. Cada una de las otras versiones olvida una de esas reglas.',
      },
    },
    {
      id: 'incises-correctes',
      kind: 'multi',
      prompt: {
        fr: 'Quelles incises sont bien écrites ?',
        es: '¿Qué incisos están bien escritos?',
      },
      options: [
        { id: 'soupira', text: 'soupira-t-il' },
        { id: 'repondit', text: 'répondit sa sœur' },
        { id: 'cria', text: 'cria-t-elle' },
        { id: 'demanda', text: 'demanda-il' },
        { id: 'il-dit', text: 'il dit' },
      ],
      answers: ['soupira', 'repondit', 'cria'],
      hint: {
        fr: 'Dans une incise, le sujet vient après le verbe. Après une voyelle, il faut -t- devant il ou elle.',
        es: 'En un inciso, el sujeto va después del verbo. Después de una vocal, hace falta -t- delante de il o elle.',
      },
      explanation: {
        fr: '*soupira-t-il*, *répondit sa sœur* et *cria-t-elle* sont justes. *demanda-il* oublie le -t-, et *il dit* garde le sujet avant le verbe.',
        es: '*soupira-t-il*, *répondit sa sœur* y *cria-t-elle* son correctos. *demanda-il* olvida la -t-, e *il dit* deja el sujeto antes del verbo.',
      },
    },
    {
      id: 'pronoms-reecrire',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: '« Le chat voit la souris. Le chat attrape la souris. » Réécris la deuxième phrase en remplaçant les deux groupes répétés par des pronoms.',
        es: '« Le chat voit la souris. Le chat attrape la souris. » (El gato ve al ratón. El gato atrapa al ratón.) Vuelve a escribir en francés la segunda oración reemplazando los dos grupos repetidos por pronombres.',
      },
      answers: [
        'Il l’attrape.',
        'Il l’attrape',
        "Il l'attrape.",
        "Il l'attrape",
      ],
      hint: {
        fr: '*Le chat* devient un pronom sujet. *La souris* devient un pronom placé devant le verbe.',
        es: '*Le chat* se vuelve un pronombre sujeto. *La souris* se vuelve un pronombre colocado delante del verbo.',
      },
      explanation: {
        fr: '*Le chat* devient *il*. *La souris* devient *la*, qui s’élide devant la voyelle : *l’*. On obtient : Il l’attrape.',
        es: '*Le chat* se vuelve *il*. *La souris* se vuelve *la*, que pierde la vocal delante de otra vocal: *l’*. Queda: Il l’attrape.',
      },
    },
    {
      id: 'synonyme-volcan',
      kind: 'cloze',
      prompt: {
        fr: 'Complète sans répéter le mot « volcan ».',
        es: 'Completa sin repetir la palabra « volcan ».',
      },
      text: 'Le volcan grondait depuis des jours. Un matin, {1} se réveilla et cracha un nuage de cendres.',
      gaps: [
        {
          id: '1',
          options: ['la montagne de feu', 'le volcan', 'elle'],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Cherche un groupe nominal qui désigne la même chose, avec d’autres mots.',
        es: 'Busca un grupo nominal que designe lo mismo, con otras palabras.',
      },
      explanation: {
        fr: '*La montagne de feu* désigne le volcan sans le répéter. *Le volcan* est une répétition. *Elle* ne renvoie à aucun nom féminin écrit avant.',
        es: '*La montagne de feu* (la montaña de fuego) designa el volcán sin repetirlo. *Le volcan* es una repetición. *Elle* no remite a ningún sustantivo femenino escrito antes.',
      },
    },
    {
      id: 'temps-coherents',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Kofi grimpa sur une pierre. Il est encore trop petit. », les temps vont bien ensemble.',
        es: 'En « Kofi grimpa sur une pierre. Il est encore trop petit. », los tiempos van bien juntos.',
      },
      answer: false,
      hint: {
        fr: 'Regarde le temps de chaque verbe. Le récit doit rester au passé.',
        es: 'Mira el tiempo de cada verbo. El relato debe quedarse en pasado.',
      },
      explanation: {
        fr: 'Faux : *grimpa* est au passé simple et *est* au présent. Pour décrire au passé, on prend l’imparfait : Il *était* encore trop petit.',
        es: 'Falso: *grimpa* está en *passé simple* y *est* en presente. Para describir en pasado se usa el *imparfait*: Il *était* encore trop petit.',
      },
    },
    {
      id: 'ameliorer-phrases',
      kind: 'choice',
      prompt: {
        fr: 'Quelle version améliore le mieux ce brouillon : « Il marcha. Il marcha encore. Il arriva au village. » ?',
        es: '¿Qué versión mejora más este borrador: « Il marcha. Il marcha encore. Il arriva au village. »?',
      },
      options: [
        {
          id: 'bonne',
          text: 'Il marcha longtemps sous le soleil, puis il arriva enfin au village.',
        },
        {
          id: 'et-puis',
          text: 'Il marcha et puis il marcha et puis il arriva au village.',
        },
        {
          id: 'present',
          text: 'Il marche longtemps. Il arriva au village.',
        },
      ],
      answer: 'bonne',
      hint: {
        fr: 'Cherche la version sans répétition, avec un mot du temps et un seul temps de verbe.',
        es: 'Busca la versión sin repetición, con una palabra del tiempo y un solo tiempo verbal.',
      },
      explanation: {
        fr: 'La première version réunit les actions, ajoute un détail et relie avec *puis* et *enfin*. La deuxième empile les « et puis », la troisième mélange présent et passé simple.',
        es: 'La primera versión junta las acciones, agrega un detalle y enlaza con *puis* y *enfin*. La segunda amontona los « et puis », la tercera mezcla presente y *passé simple*.',
      },
    },
    {
      id: 'choisir-peripetie',
      kind: 'choice',
      prompt: {
        fr: 'Ton récit commence ainsi : « Un matin, Kofi trouva sur la plage une bouteille avec un message. » Quelle phrase peut être une péripétie ?',
        es: 'Tu relato empieza así: « Un matin, Kofi trouva sur la plage une bouteille avec un message. » (Una mañana, Kofi encontró en la playa una botella con un mensaje.) ¿Qué oración puede ser una peripecia?',
      },
      options: [
        {
          id: 'encre',
          text: 'Il essaya de lire le message, mais l’encre avait coulé.',
        },
        {
          id: 'habitait',
          text: 'Kofi habitait une petite maison près de la mer.',
        },
        {
          id: 'depuis',
          text: 'Depuis ce jour, la bouteille trône sur son étagère.',
        },
      ],
      answer: 'encre',
      hint: {
        fr: 'Une péripétie est un essai ou une difficulté qui vient après le problème.',
        es: 'Una peripecia es un intento o una dificultad que viene después del problema.',
      },
      explanation: {
        fr: 'Lire le message et buter sur l’encre effacée, c’est un essai suivi d’une difficulté : une péripétie. La maison près de la mer appartient à la situation initiale, et « Depuis ce jour » ouvre la situation finale.',
        es: 'Intentar leer el mensaje y toparse con la tinta corrida es un intento seguido de una dificultad: una peripecia. La casa junto al mar pertenece a la situación inicial, y « Depuis ce jour » (desde ese día) abre la situación final.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-situation-initiale',
      kind: 'choice',
      prompt: {
        fr: 'Que présente la situation initiale ?',
        es: '¿Qué presenta la situación inicial?',
      },
      options: [
        {
          id: 'decor',
          text: {
            fr: 'Les personnages, le lieu et le moment, avant le problème',
            es: 'Los personajes, el lugar y el momento, antes del problema',
          },
        },
        {
          id: 'solution',
          text: {
            fr: 'La solution du problème',
            es: 'La solución del problema',
          },
        },
        {
          id: 'essais',
          text: {
            fr: 'Les essais des personnages',
            es: 'Los intentos de los personajes',
          },
        },
      ],
      answer: 'decor',
      explanation: {
        fr: 'La situation initiale installe le décor et les personnages. La solution est le dénouement, les essais sont les péripéties.',
        es: 'La situación inicial monta el escenario y los personajes. La solución es el desenlace y los intentos son las peripecias.',
      },
    },
    {
      id: 'quiz-ordre-oisillon',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes du plan de Sami dans l’ordre.',
        es: 'Ordena las etapas del plan de Sami.',
      },
      items: [
        {
          id: 'cour',
          text: {
            fr: 'Sami dans la cour, un matin de pluie',
            es: 'Sami en el patio, una mañana de lluvia',
          },
        },
        {
          id: 'oisillon',
          text: {
            fr: 'Un oisillon tombé du nid',
            es: 'Un pajarito caído del nido',
          },
        },
        {
          id: 'chat',
          text: {
            fr: 'Le nid est trop haut, un chat rôde',
            es: 'El nido está demasiado alto, un gato ronda',
          },
        },
        {
          id: 'echelle',
          text: {
            fr: 'Avec une échelle, l’oisillon retrouve son nid',
            es: 'Con una escalera, el pajarito vuelve a su nido',
          },
        },
        {
          id: 'piailler',
          text: {
            fr: 'Le lendemain, Sami l’entend piailler',
            es: 'Al día siguiente, Sami lo oye piar',
          },
        },
      ],
      explanation: {
        fr: 'Situation initiale, élément déclencheur, péripéties, dénouement, situation finale.',
        es: 'Situación inicial, hecho desencadenante, peripecias, desenlace, situación final.',
      },
    },
    {
      id: 'quiz-tiret',
      kind: 'choice',
      prompt: {
        fr: 'Dans un dialogue, que signale le tiret (—) en début de ligne ?',
        es: 'En un diálogo en francés, ¿qué señala la raya (—) al comienzo de una línea?',
      },
      options: [
        {
          id: 'changement',
          text: {
            fr: 'Un autre personnage prend la parole.',
            es: 'Otro personaje toma la palabra.',
          },
        },
        {
          id: 'fin',
          text: {
            fr: 'Le dialogue est terminé.',
            es: 'El diálogo terminó.',
          },
        },
        {
          id: 'question',
          text: {
            fr: 'Le personnage pose une question.',
            es: 'El personaje hace una pregunta.',
          },
        },
      ],
      answer: 'changement',
      explanation: {
        fr: 'Le tiret montre un changement de personnage qui parle. La fin du dialogue est marquée par le guillemet fermant ».',
        es: 'La raya muestra un cambio de personaje que habla. El final del diálogo se marca con la comilla de cierre ».',
      },
    },
    {
      id: 'quiz-incise',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis l’incise correcte.',
        es: 'Elige el inciso correcto.',
      },
      text: '« Le bateau part bientôt, {1}. »',
      gaps: [
        {
          id: '1',
          options: ['dit le pêcheur', 'le pêcheur dit', 'dit-le pêcheur'],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Dans l’incise, le sujet vient après le verbe, sans trait d’union quand le sujet est un nom : *dit le pêcheur*.',
        es: 'En el inciso, el sujeto va después del verbo, sin guion cuando el sujeto es un sustantivo: *dit le pêcheur*.',
      },
    },
    {
      id: 'quiz-surprise',
      kind: 'choice',
      prompt: {
        fr: 'Quel mot du temps annonce une surprise ?',
        es: '¿Qué palabra del tiempo anuncia una sorpresa?',
      },
      options: [
        { id: 'soudain', text: 'Soudain' },
        { id: 'ensuite', text: 'Ensuite' },
        { id: 'il-y-a', text: 'Il y a longtemps' },
        { id: 'finalement', text: 'Finalement' },
      ],
      answer: 'soudain',
      explanation: {
        fr: '*Soudain* marque un événement brusque. *Ensuite* enchaîne, *Il y a longtemps* ouvre une histoire, *Finalement* la termine.',
        es: '*Soudain* (de repente) marca un hecho brusco. *Ensuite* (después) encadena, *Il y a longtemps* (hace mucho tiempo) abre una historia y *Finalement* (finalmente) la termina.',
      },
    },
    {
      id: 'quiz-pronoms',
      kind: 'choice',
      prompt: {
        fr: '« Nadia prend la perche. Nadia tend la perche à monsieur Ramos. » Quelle réécriture est juste ?',
        es: '« Nadia prend la perche. Nadia tend la perche à monsieur Ramos. » ¿Qué reescritura es correcta?',
      },
      options: [
        {
          id: 'bonne',
          text: 'Nadia prend la perche. Elle la tend à monsieur Ramos.',
        },
        {
          id: 'le',
          text: 'Nadia prend la perche. Elle le tend à monsieur Ramos.',
        },
        {
          id: 'il',
          text: 'Nadia prend la perche. Il la tend à monsieur Ramos.',
        },
      ],
      answer: 'bonne',
      explanation: {
        fr: '*Elle* reprend Nadia et *la* reprend la perche, deux noms féminins. *Le* et *il* sont masculins : ils ne peuvent pas les remplacer.',
        es: '*Elle* retoma a Nadia y *la* retoma *la perche* (la vara), dos sustantivos femeninos. *Le* e *il* son masculinos: no pueden reemplazarlos.',
      },
    },
    {
      id: 'quiz-relire',
      kind: 'truefalse',
      prompt: {
        fr: 'Pour relire efficacement, je cherche une seule chose à chaque lecture.',
        es: 'Para revisar bien, busco una sola cosa en cada lectura.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : en cherchant tout à la fois, on laisse passer des erreurs. Une lecture pour les temps, une pour la ponctuation, une pour les répétitions…',
        es: 'Verdadero: si se busca todo a la vez, se escapan errores. Una lectura para los tiempos, otra para la puntuación, otra para las repeticiones…',
      },
    },
  ],
  flashcards: [
    {
      id: 'cinq-etapes',
      front: {
        fr: 'Quelles sont les cinq étapes d’un récit ?',
        es: '¿Cuáles son las cinco etapas de un relato?',
      },
      back: {
        fr: 'Situation initiale, élément déclencheur, péripéties, dénouement, situation finale.',
        es: 'Situación inicial, hecho desencadenante, peripecias, desenlace, situación final.',
      },
    },
    {
      id: 'declencheur',
      front: {
        fr: 'Qu’est-ce que l’élément déclencheur ?',
        es: '¿Qué es el hecho desencadenante?',
      },
      back: {
        fr: 'L’événement qui casse le calme du début et lance le problème.',
        es: 'El hecho que rompe la calma del comienzo y lanza el problema.',
      },
    },
    {
      id: 'tiret',
      front: {
        fr: 'Dans un dialogue, quand met-on un tiret ?',
        es: 'En un diálogo en francés, ¿cuándo se pone una raya?',
      },
      back: {
        fr: 'À chaque fois qu’un autre personnage parle, en allant à la ligne.',
        es: 'Cada vez que habla otro personaje, cambiando de línea.',
      },
    },
    {
      id: 'incise',
      front: {
        fr: 'Comment s’écrit une incise ?',
        es: '¿Cómo se escribe un inciso?',
      },
      back: {
        fr: 'Entre virgules, avec le sujet après le verbe : « Attends, répondit sa sœur. »',
        es: 'Entre comas, con el sujeto después del verbo: « Attends, répondit sa sœur. »',
      },
    },
    {
      id: 'repetition',
      front: {
        fr: 'Comment éviter de répéter un nom ?',
        es: '¿Cómo evitar repetir un sustantivo?',
      },
      back: {
        fr: 'Avec un pronom clair (il, elle, le, la) ou un synonyme.',
        es: 'Con un pronombre claro (il, elle, le, la) o un sinónimo.',
      },
    },
    {
      id: 'relecture',
      front: {
        fr: 'Comment relire un récit ?',
        es: '¿Cómo revisar un relato?',
      },
      back: {
        fr: 'Plusieurs fois, une chose à la fois, avec ma liste de contrôle.',
        es: 'Varias veces, una cosa a la vez, con mi lista de control.',
      },
    },
  ],
}
