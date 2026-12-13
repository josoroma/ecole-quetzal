import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_PHRASE_SIMPLE_ET_PHRASE_COMPLEXE: Lesson = {
  slug: 'phrase-simple-et-phrase-complexe',
  title: {
    fr: 'Passer de la phrase simple à la phrase complexe',
    es: 'Pasar de la oración simple a la oración compleja',
  },
  summary: {
    fr: 'Tu comptes les verbes conjugués pour découper une phrase en propositions. Puis tu regardes comment ces propositions sont reliées.',
    es: 'Cuentas los verbos conjugados para dividir una oración en proposiciones. Luego observas cómo se unen esas proposiciones.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais compter les verbes conjugués pour distinguer une phrase simple d’une phrase complexe.',
      es: 'Sé contar los verbos conjugados para distinguir una oración simple de una oración compleja.',
    },
    {
      fr: 'Je sais délimiter les propositions d’une phrase.',
      es: 'Sé delimitar las proposiciones de una oración.',
    },
    {
      fr: 'Je sais reconnaître la juxtaposition, la coordination et la subordination.',
      es: 'Sé reconocer la yuxtaposición, la coordinación y la subordinación.',
    },
    {
      fr: 'Je sais distinguer une conjonction de coordination d’une conjonction de subordination.',
      es: 'Sé distinguir una conjunción de coordinación de una conjunción de subordinación.',
    },
    {
      fr: 'Je sais relier deux phrases simples pour écrire une phrase complexe.',
      es: 'Sé unir dos oraciones simples para escribir una oración compleja.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'compter-les-verbes',
      title: {
        fr: 'Compter les verbes conjugués',
        es: 'Contar los verbos conjugados',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un train peut avoir un seul wagon ou plusieurs wagons accrochés. Une phrase aussi.\n\n*La pluie tombe.* Cette phrase contient un seul verbe conjugué, « tombe » : c’est une **phrase simple**.\n\n*La pluie tombe et les rues se vident.* Elle contient deux verbes conjugués, « tombe » et « se vident » : c’est une **phrase complexe**. Une phrase complexe contient au moins deux verbes conjugués.',
            es: 'Un tren puede tener un solo vagón o varios vagones enganchados. Una oración también.\n\n*La pluie tombe.* Esta oración contiene un solo verbo conjugado, « tombe »: es una *phrase simple* (**oración simple**).\n\n*La pluie tombe et les rues se vident.* Contiene dos verbos conjugados, « tombe » y « se vident »: es una *phrase complexe* (**oración compleja**). Una oración compleja contiene al menos dos verbos conjugados.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Ce qui ne compte pas', es: 'Lo que no cuenta' },
          body: {
            fr: 'Un **infinitif** n’est pas conjugué. Dans *Elle veut partir*, il y a un seul verbe conjugué, « veut ».\n\nUn verbe à un **temps composé** compte pour un seul verbe. Dans *Nous avons mangé*, « avons mangé » est le verbe « manger » au passé composé.\n\nUne phrase longue peut être simple : *Chaque soir, le vieux chien de ma voisine dort devant la porte de la cuisine.* Elle a un seul verbe conjugué, « dort ».',
            es: 'Un **infinitivo** no está conjugado. En *Elle veut partir*, hay un solo verbo conjugado, « veut ».\n\nUn verbo en un **tiempo compuesto** cuenta como un solo verbo. En *Nous avons mangé*, « avons mangé » es el verbo « manger » en *passé composé*.\n\nUna oración larga puede ser simple: *Chaque soir, le vieux chien de ma voisine dort devant la porte de la cuisine.* Tiene un solo verbo conjugado, « dort ».',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un seul verbe conjugué',
            es: 'Un solo verbo conjugado',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Elle' },
              { text: 'veut', tag: 'verbe' },
              { text: 'partir' },
              { text: 'avant la nuit.' },
            ],
          },
          caption: {
            fr: '« Partir » est à l’infinitif : il ne compte pas. La phrase est simple.',
            es: '« Partir » está en infinitivo: no cuenta. La oración es simple.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-compter',
            kind: 'choice',
            prompt: {
              fr: 'Combien de verbes conjugués y a-t-il dans « Le vent a soufflé toute la nuit et il a arraché une branche » ?',
              es: '¿Cuántos verbos conjugados hay en « Le vent a soufflé toute la nuit et il a arraché une branche »?',
            },
            options: [
              { id: 'deux', text: '2' },
              { id: 'trois', text: '3' },
              { id: 'quatre', text: '4' },
            ],
            answer: 'deux',
            hint: {
              fr: 'Au passé composé, l’auxiliaire et le participe passé forment un seul verbe.',
              es: 'En *passé composé*, el auxiliar y el participio forman un solo verbo.',
            },
            explanation: {
              fr: '« A soufflé » et « a arraché » sont deux verbes au passé composé. Chacun compte pour un : la phrase est complexe, avec deux verbes conjugués.',
              es: '« A soufflé » y « a arraché » son dos verbos en *passé composé*. Cada uno cuenta como uno: la oración es compleja, con dos verbos conjugados.',
            },
          },
        },
      ],
    },
    {
      id: 'les-propositions',
      title: {
        fr: 'Découper la phrase en propositions',
        es: 'Dividir la oración en proposiciones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chaque verbe conjugué rassemble autour de lui son sujet et ses compléments. Cet ensemble s’appelle une **proposition**. Une phrase a donc autant de propositions que de verbes conjugués.\n\nPour découper, repère chaque verbe conjugué, puis cherche son sujet et ses compléments. Le mot qui relie deux propositions (« et », « mais », « quand ») marque souvent la frontière.',
            es: 'Cada verbo conjugado reúne a su alrededor su sujeto y sus complementos. Ese conjunto se llama *proposition* (**proposición**). Una oración tiene, entonces, tantas proposiciones como verbos conjugados.\n\nPara dividir, localiza cada verbo conjugado y luego busca su sujeto y sus complementos. La palabra que une dos proposiciones (« et », « mais », « quand ») suele marcar la frontera.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trois verbes, trois propositions',
            es: 'Tres verbos, tres proposiciones',
          },
          steps: [
            {
              text: {
                fr: '*Le coq chante, le village se réveille et les pêcheurs partent.* Repère les verbes conjugués : « chante », « se réveille », « partent ».',
                es: '*Le coq chante, le village se réveille et les pêcheurs partent.* Localiza los verbos conjugados: « chante », « se réveille », « partent ».',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le coq' },
                  { text: 'chante,', tag: 'verbe' },
                  { text: 'le village' },
                  { text: 'se réveille', tag: 'verbe' },
                  { text: 'et' },
                  { text: 'les pêcheurs' },
                  { text: 'partent.', tag: 'verbe' },
                ],
              },
            },
            {
              text: {
                fr: 'Cherche le sujet de chaque verbe : « le coq », « le village », « les pêcheurs ».',
                es: 'Busca el sujeto de cada verbo: « le coq », « le village », « les pêcheurs ».',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le coq', tag: 'sujet' },
                  { text: 'chante,', tag: 'verbe' },
                  { text: 'le village', tag: 'sujet' },
                  { text: 'se réveille', tag: 'verbe' },
                  { text: 'et' },
                  { text: 'les pêcheurs', tag: 'sujet' },
                  { text: 'partent.', tag: 'verbe' },
                ],
              },
            },
            {
              text: {
                fr: 'Trace les frontières : [Le coq chante,] [le village se réveille] [et les pêcheurs partent.] La phrase contient trois propositions.',
                es: 'Marca las fronteras: [Le coq chante,] [le village se réveille] [et les pêcheurs partent.] La oración contiene tres proposiciones.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-propositions',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Combien de propositions y a-t-il dans « Maya ouvre la fenêtre parce qu’il fait chaud » ?',
              es: '¿Cuántas proposiciones hay en « Maya ouvre la fenêtre parce qu’il fait chaud »?',
            },
            answers: ['2'],
            hint: {
              fr: 'Compte les verbes conjugués.',
              es: 'Cuenta los verbos conjugados.',
            },
            explanation: {
              fr: 'Deux verbes conjugués, « ouvre » et « fait », donc deux propositions : [Maya ouvre la fenêtre] [parce qu’il fait chaud].',
              es: 'Dos verbos conjugados, « ouvre » y « fait », así que hay dos proposiciones: [Maya ouvre la fenêtre] [parce qu’il fait chaud].',
            },
          },
        },
      ],
    },
    {
      id: 'juxtaposition-et-coordination',
      title: {
        fr: 'Poser côte à côte ou relier : juxtaposition et coordination',
        es: 'Poner una junto a otra o unir: yuxtaposición y coordinación',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deux propositions peuvent rester à égalité. Chacune pourrait former une phrase toute seule.\n\nElles sont **juxtaposées** quand un signe de ponctuation les sépare : une virgule, un point-virgule ou deux-points. *Le ciel s’assombrit, les oiseaux se taisent.*\n\nElles sont **coordonnées** quand une **conjonction de coordination** les relie : mais, ou, et, or, ni, car. *Le ciel s’assombrit et les oiseaux se taisent.*',
            es: 'Dos proposiciones pueden quedar en igualdad. Cada una podría formar una oración por sí sola.\n\nEstán *juxtaposées* (**yuxtapuestas**) cuando las separa un signo de puntuación: una coma, un punto y coma o dos puntos. *Le ciel s’assombrit, les oiseaux se taisent.*\n\nEstán *coordonnées* (**coordinadas**) cuando las une una *conjonction de coordination* (**conjunción de coordinación**): mais, ou, et, or, ni, car. *Le ciel s’assombrit et les oiseaux se taisent.*',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Deux propositions coordonnées',
            es: 'Dos proposiciones coordinadas',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Le ciel s’assombrit' },
              { text: 'et', tag: 'conjonction' },
              { text: 'les oiseaux se taisent.' },
            ],
          },
          caption: {
            fr: 'La conjonction « et » se place entre les deux propositions. Remplace-la par une virgule : les propositions deviennent juxtaposées.',
            es: 'La conjunción « et » va entre las dos proposiciones. Reemplázala por una coma: las proposiciones quedan yuxtapuestas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que disent quatre conjonctions de coordination',
            es: 'Lo que dicen cuatro conjunciones de coordinación',
          },
          headers: [
            { fr: 'Conjonction', es: 'Conjunción' },
            { fr: 'Elle exprime', es: 'Expresa' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              'et',
              { fr: 'une addition', es: 'una suma' },
              'Il prend son sac et il sort.',
            ],
            [
              'ou',
              { fr: 'un choix', es: 'una elección' },
              'Tu viens ou tu restes ?',
            ],
            [
              'mais',
              { fr: 'une opposition', es: 'una oposición' },
              'J’ai couru, mais le bus est parti.',
            ],
            [
              'car',
              { fr: 'une cause', es: 'una causa' },
              'Elle se couvre, car il fait froid.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Et « donc » ?', es: '¿Y « donc »?' },
          body: {
            fr: 'Tu as peut-être appris la liste « mais, ou, et, donc, or, ni, car ». « Donc » relie bien deux propositions : *Il pleut, donc nous restons.* Pourtant il se déplace comme un adverbe : *Il pleut, nous restons donc.* Aucune conjonction ne le permet. Selon les grammaires, tu le trouveras dans l’une ou l’autre liste.',
            es: 'Quizá aprendiste la lista « mais, ou, et, donc, or, ni, car ». « Donc » sí une dos proposiciones: *Il pleut, donc nous restons.* Sin embargo, se mueve como un adverbio: *Il pleut, nous restons donc.* Ninguna conjunción lo permite. Según la gramática que consultes, lo encontrarás en una lista o en la otra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-juxtaposition',
            kind: 'choice',
            prompt: {
              fr: '« La marée monte ; les enfants reculent. » Comment les deux propositions sont-elles reliées ?',
              es: '« La marée monte ; les enfants reculent. » ¿Cómo están unidas las dos proposiciones?',
            },
            options: [
              {
                id: 'juxtaposees',
                text: {
                  fr: 'Elles sont juxtaposées.',
                  es: 'Están yuxtapuestas.',
                },
              },
              {
                id: 'coordonnees',
                text: {
                  fr: 'Elles sont coordonnées.',
                  es: 'Están coordinadas.',
                },
              },
              {
                id: 'simple',
                text: {
                  fr: 'Il n’y a qu’une proposition.',
                  es: 'Solo hay una proposición.',
                },
              },
            ],
            answer: 'juxtaposees',
            hint: {
              fr: 'Regarde ce qui se trouve entre les deux propositions.',
              es: 'Mira lo que hay entre las dos proposiciones.',
            },
            explanation: {
              fr: 'Il y a deux verbes conjugués, « monte » et « reculent », donc deux propositions. Un point-virgule les sépare, sans conjonction : elles sont juxtaposées.',
              es: 'Hay dos verbos conjugados, « monte » y « reculent », así que hay dos proposiciones. Las separa un punto y coma, sin conjunción: están yuxtapuestas.',
            },
          },
        },
      ],
    },
    {
      id: 'la-subordination',
      title: {
        fr: 'Faire dépendre une proposition d’une autre : la subordination',
        es: 'Hacer que una proposición dependa de otra: la subordinación',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Nous rentrerons quand la nuit tombera.* Dis la deuxième partie toute seule : *quand la nuit tombera*. La phrase reste en l’air, on attend la suite.\n\nCette proposition ne peut pas exister seule. Elle dépend de l’autre : c’est une **proposition subordonnée**. Celle dont elle dépend, *Nous rentrerons*, est la **proposition principale**.\n\nLe mot qui ouvre la subordonnée est ici une **conjonction de subordination** : que, quand, lorsque, parce que, puisque, si, comme.',
            es: '*Nous rentrerons quand la nuit tombera.* Di la segunda parte sola: *quand la nuit tombera*. La oración queda en el aire, uno espera lo que sigue.\n\nEsa proposición no puede existir sola. Depende de la otra: es una *proposition subordonnée* (**proposición subordinada**). Aquella de la que depende, *Nous rentrerons*, es la *proposition principale* (**proposición principal**).\n\nLa palabra que abre la subordinada es aquí una *conjonction de subordination* (**conjunción de subordinación**): que, quand, lorsque, parce que, puisque, si, comme.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Principale et subordonnée',
            es: 'Principal y subordinada',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Nous rentrerons' },
              { text: 'quand', tag: 'conjonction' },
              { text: 'la nuit tombera.' },
            ],
          },
          caption: {
            fr: 'La conjonction « quand » fait partie de la subordonnée. Elle l’accroche à la principale.',
            es: 'La conjunción « quand » forma parte de la subordinada. La engancha a la principal.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Coordination ou subordination ? Le test du déplacement',
            es: '¿Coordinación o subordinación? La prueba de mover',
          },
          body: {
            fr: 'Une subordonnée se déplace souvent **avec** sa conjonction : *Quand la nuit tombera, nous rentrerons.* On peut dire aussi *Parce qu’il fait froid, elle se couvre.*\n\nUne conjonction de coordination reste entre les deux propositions. On ne dit pas *Car il fait froid, elle se couvre.*',
            es: 'Una subordinada se puede mover muchas veces **con** su conjunción: *Quand la nuit tombera, nous rentrerons.* También se puede decir *Parce qu’il fait froid, elle se couvre.*\n\nUna conjunción de coordinación se queda entre las dos proposiciones. No se dice *Car il fait froid, elle se couvre.*',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La conjonction « que » suit souvent un verbe comme dire, penser, croire, savoir, vouloir. *Je pense que tu as raison.* Je pense quoi ? La subordonnée *que tu as raison* complète le verbe « pense », comme le ferait un COD.\n\nDevant une voyelle, « que » devient « qu’ » : *Elle dit qu’il arrive.* Si tu parles espagnol, tu connais déjà ce « que » : *Pienso que tienes razón.*',
            es: 'La conjunción « que » suele seguir a un verbo como dire, penser, croire, savoir, vouloir. *Je pense que tu as raison.* ¿Qué pienso? La subordinada *que tu as raison* completa el verbo « pense », como lo haría un COD.\n\nDelante de una vocal, « que » se convierte en « qu’ »: *Elle dit qu’il arrive.* En español ya conoces este « que »: *Pienso que tienes razón.*',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Et « le chien qui aboie » ?',
            es: '¿Y « le chien qui aboie »?',
          },
          body: {
            fr: 'Une subordonnée peut aussi commencer par « qui », « que », « dont » ou « où » et compléter un nom : *le chien qui aboie*, *le livre que je lis*. On l’appelle proposition subordonnée relative.\n\nPour l’instant, retiens qu’elle contient un verbe conjugué : elle compte donc pour une proposition. Tu l’étudieras en détail plus tard au collège.',
            es: 'Una subordinada también puede empezar por « qui », « que », « dont » u « où » y completar un sustantivo: *le chien qui aboie*, *le livre que je lis*. Se llama *proposition subordonnée relative* (proposición subordinada relativa).\n\nPor ahora, recuerda que contiene un verbo conjugado: cuenta, entonces, como una proposición. La estudiarás en detalle más adelante en el *collège*.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les verbes et les conjonctions',
            es: 'Localiza los verbos y las conjunciones',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['verbe', 'conjonction'],
            sentences: [
              {
                tokens: [
                  { text: 'Le tonnerre' },
                  { text: 'gronde', tag: 'verbe' },
                  { text: 'et', tag: 'conjonction' },
                  { text: 'le chien' },
                  { text: 'se cache', tag: 'verbe' },
                  { text: 'sous le lit.' },
                ],
              },
              {
                tokens: [
                  { text: 'Nous' },
                  { text: 'partirons', tag: 'verbe' },
                  { text: 'quand', tag: 'conjonction' },
                  { text: 'le soleil' },
                  { text: 'se lèvera.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Amadou' },
                  { text: 'pense', tag: 'verbe' },
                  { text: 'que', tag: 'conjonction' },
                  { text: 'son équipe' },
                  { text: 'gagnera', tag: 'verbe' },
                  { text: 'le tournoi.' },
                ],
              },
              {
                tokens: [
                  { text: 'Je' },
                  { text: 'cherchais', tag: 'verbe' },
                  { text: 'mon parapluie,' },
                  { text: 'mais', tag: 'conjonction' },
                  { text: 'il' },
                  { text: 'pleuvait', tag: 'verbe' },
                  { text: 'déjà.' },
                ],
              },
              {
                tokens: [
                  { text: 'Elle' },
                  { text: 'reste', tag: 'verbe' },
                  { text: 'à la maison' },
                  { text: 'parce que', tag: 'conjonction' },
                  { text: 'son frère' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'malade.' },
                ],
              },
              {
                tokens: [
                  { text: 'Si', tag: 'conjonction' },
                  { text: 'tu' },
                  { text: 'arroses', tag: 'verbe' },
                  { text: 'ces graines,' },
                  { text: 'elles' },
                  { text: 'germeront', tag: 'verbe' },
                  { text: 'vite.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Marque chaque verbe conjugué, puis la conjonction qui relie les deux propositions. Demande-toi ensuite : coordination ou subordination ?',
            es: 'Marca cada verbo conjugado y luego la conjunción que une las dos proposiciones. Después pregúntate: ¿coordinación o subordinación?',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-subordination',
            kind: 'choice',
            prompt: {
              fr: 'Phrase A : « Il se dépêche car le film commence. » Phrase B : « Il se dépêche parce que le film commence. » Laquelle contient une proposition subordonnée ?',
              es: 'Oración A: « Il se dépêche car le film commence. » Oración B: « Il se dépêche parce que le film commence. » ¿Cuál contiene una proposición subordinada?',
            },
            options: [
              { id: 'a', text: { fr: 'La phrase A', es: 'La oración A' } },
              { id: 'b', text: { fr: 'La phrase B', es: 'La oración B' } },
              { id: 'deux', text: { fr: 'Les deux', es: 'Las dos' } },
            ],
            answer: 'b',
            hint: {
              fr: 'Essaie de déplacer la deuxième proposition au début de la phrase.',
              es: 'Intenta mover la segunda proposición al principio de la oración.',
            },
            explanation: {
              fr: '« Parce que » est une conjonction de subordination : *Parce que le film commence, il se dépêche* se dit. « Car » est une conjonction de coordination : elle reste entre les deux propositions.',
              es: '« Parce que » es una conjunción de subordinación: se puede decir *Parce que le film commence, il se dépêche*. « Car » es una conjunción de coordinación: se queda entre las dos proposiciones.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-et-ecrire',
      title: {
        fr: 'Observer les phrases d’un récit',
        es: 'Observar las oraciones de un relato',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les phrases simples donnent un rythme rapide. Les phrases complexes montrent les liens entre les faits : la cause, le moment, l’opposition. Un récit mélange les deux.\n\nLis ce texte une première fois pour l’histoire. Relis-le en comptant les verbes conjugués de chaque phrase.',
            es: 'Las oraciones simples dan un ritmo rápido. Las oraciones complejas muestran las relaciones entre los hechos: la causa, el momento, la oposición. Un relato mezcla las dos.\n\nLee este texto una primera vez por la historia. Vuelve a leerlo contando los verbos conjugados de cada oración.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'La crue',
          credit: {
            fr: 'Texte écrit pour cette leçon',
            es: 'Texto escrito para esta lección',
          },
          paragraphs: [
            'La rivière monte depuis trois jours. Ce matin, l’eau touche les premières marches de l’école.',
            'Le maître regarde le ciel et il ferme son cahier. Il annonce que la classe finira plus tôt.',
            'Les élèves rangent leurs affaires en silence. Dehors, les parents attendent sous de grands parapluies.',
            'Anjali hésite, car son petit frère n’est pas encore sorti. Quand elle l’aperçoit enfin, elle court vers lui.',
            'Le soir, la pluie cesse ; la rivière redescend lentement.',
            'Demain, l’école rouvrira si le pont tient bon.',
          ],
          glossary: [
            {
              word: 'la crue',
              meaning: {
                fr: 'la montée de l’eau d’une rivière après de fortes pluies',
                es: 'la subida del agua de un río después de lluvias fuertes',
              },
            },
            {
              word: 'cesser',
              meaning: { fr: 's’arrêter', es: 'parar' },
            },
            {
              word: 'tenir bon',
              meaning: {
                fr: 'résister, ne pas céder',
                es: 'resistir, no ceder',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois façons de relier deux propositions, avec une phrase du texte',
            es: 'Tres maneras de unir dos proposiciones, con una oración del texto',
          },
          headers: [
            { fr: 'Lien', es: 'Relación' },
            { fr: 'Ce qui relie', es: 'Lo que une' },
            { fr: 'Dans le texte', es: 'En el texto' },
          ],
          rows: [
            [
              { fr: 'Juxtaposition', es: 'Yuxtaposición' },
              {
                fr: 'un signe de ponctuation',
                es: 'un signo de puntuación',
              },
              'Le soir, la pluie cesse ; la rivière redescend lentement.',
            ],
            [
              { fr: 'Coordination', es: 'Coordinación' },
              'mais, ou, et, or, ni, car',
              'Anjali hésite, car son petit frère n’est pas encore sorti.',
            ],
            [
              { fr: 'Subordination', es: 'Subordinación' },
              'que, quand, si, parce que',
              'Demain, l’école rouvrira si le pont tient bon.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Pour tes propres textes',
            es: 'Para tus propios textos',
          },
          body: {
            fr: 'Deux phrases simples qui se suivent cachent souvent un lien. *Il pleut. Nous restons.* Tu peux le montrer : *Nous restons parce qu’il pleut.*\n\nChoisis la conjonction selon le lien : la cause (parce que, car), le moment (quand, lorsque), l’opposition (mais), la condition (si).',
            es: 'Dos oraciones simples seguidas esconden muchas veces una relación. *Il pleut. Nous restons.* Puedes mostrarla: *Nous restons parce qu’il pleut.*\n\nElige la conjunción según la relación: la causa (parce que, car), el momento (quand, lorsque), la oposición (mais), la condición (si).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-texte',
            kind: 'choice',
            prompt: {
              fr: 'Parmi ces phrases du texte, laquelle est une phrase simple ?',
              es: 'Entre estas oraciones del texto, ¿cuál es una oración simple?',
            },
            options: [
              {
                id: 'a',
                text: 'Les élèves rangent leurs affaires en silence.',
              },
              {
                id: 'b',
                text: 'Il annonce que la classe finira plus tôt.',
              },
              {
                id: 'c',
                text: 'Le soir, la pluie cesse ; la rivière redescend lentement.',
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Compte les verbes conjugués de chaque phrase.',
              es: 'Cuenta los verbos conjugados de cada oración.',
            },
            explanation: {
              fr: 'La phrase a contient un seul verbe conjugué, « rangent ». La phrase b en a deux (« annonce », « finira ») et la phrase c aussi (« cesse », « redescend »).',
              es: 'La oración a contiene un solo verbo conjugado, « rangent ». La oración b tiene dos (« annonce », « finira ») y la oración c también (« cesse », « redescend »).',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une **phrase simple** contient un seul verbe conjugué ; une **phrase complexe** en contient au moins deux.',
      es: 'Una **oración simple** contiene un solo verbo conjugado; una **oración compleja** contiene al menos dos.',
    },
    {
      fr: 'Une phrase a autant de **propositions** que de verbes conjugués.',
      es: 'Una oración tiene tantas **proposiciones** como verbos conjugados.',
    },
    {
      fr: 'Deux propositions sont **juxtaposées** par un signe de ponctuation, ou **coordonnées** par mais, ou, et, or, ni, car.',
      es: 'Dos proposiciones están **yuxtapuestas** por un signo de puntuación, o **coordinadas** por mais, ou, et, or, ni, car.',
    },
    {
      fr: 'Une **proposition subordonnée** dépend d’une proposition principale et ne peut pas exister seule. Une conjonction de subordination l’introduit : que, quand, si, parce que.',
      es: 'Una **proposición subordinada** depende de una proposición principal y no puede existir sola. La introduce una conjunción de subordinación: que, quand, si, parce que.',
    },
  ],
  terms: [
    {
      term: { fr: 'phrase simple', es: 'phrase simple (oración simple)' },
      definition: {
        fr: 'Une phrase qui contient un seul verbe conjugué.',
        es: 'Una oración que contiene un solo verbo conjugado.',
      },
    },
    {
      term: {
        fr: 'phrase complexe',
        es: 'phrase complexe (oración compleja)',
      },
      definition: {
        fr: 'Une phrase qui contient au moins deux verbes conjugués.',
        es: 'Una oración que contiene al menos dos verbos conjugados.',
      },
    },
    {
      term: { fr: 'proposition', es: 'proposition (proposición)' },
      definition: {
        fr: 'Un verbe conjugué avec son sujet et ses compléments.',
        es: 'Un verbo conjugado con su sujeto y sus complementos.',
      },
    },
    {
      term: { fr: 'juxtaposition', es: 'juxtaposition (yuxtaposición)' },
      definition: {
        fr: 'Deux propositions posées côte à côte, séparées par une virgule, un point-virgule ou deux-points.',
        es: 'Dos proposiciones puestas una junto a otra, separadas por una coma, un punto y coma o dos puntos.',
      },
    },
    {
      term: { fr: 'coordination', es: 'coordination (coordinación)' },
      definition: {
        fr: 'Deux propositions reliées par une conjonction de coordination : mais, ou, et, or, ni, car.',
        es: 'Dos proposiciones unidas por una conjunción de coordinación: mais, ou, et, or, ni, car.',
      },
    },
    {
      term: { fr: 'subordination', es: 'subordination (subordinación)' },
      definition: {
        fr: 'Une proposition qui dépend d’une autre et ne peut pas former une phrase seule.',
        es: 'Una proposición que depende de otra y no puede formar una oración sola.',
      },
    },
    {
      term: {
        fr: 'proposition principale',
        es: 'proposition principale (proposición principal)',
      },
      definition: {
        fr: 'La proposition dont dépend une subordonnée.',
        es: 'La proposición de la que depende una subordinada.',
      },
    },
    {
      term: {
        fr: 'conjonction de subordination',
        es: 'conjonction de subordination (conjunción de subordinación)',
      },
      definition: {
        fr: 'Le mot qui ouvre une subordonnée : que, quand, si, parce que.',
        es: 'La palabra que abre una subordinada: que, quand, si, parce que.',
      },
    },
  ],
  practice: [
    {
      id: 'simple-ou-complexe',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase : simple ou complexe ?',
        es: 'Clasifica cada oración: ¿simple o compleja?',
      },
      categories: [
        { id: 'simple', label: { fr: 'Phrase simple', es: 'Oración simple' } },
        {
          id: 'complexe',
          label: { fr: 'Phrase complexe', es: 'Oración compleja' },
        },
      ],
      items: [
        { id: 'bus', text: 'Le bus arrive.', category: 'simple' },
        {
          id: 'nager',
          text: 'Ma grande sœur veut apprendre à nager cet été.',
          category: 'simple',
        },
        {
          id: 'pleut',
          text: 'Il pleut, mais nous sortons.',
          category: 'complexe',
        },
        {
          id: 'film',
          text: 'Hier soir, nous avons regardé un long film.',
          category: 'simple',
        },
        {
          id: 'ris',
          text: 'Tu ris quand je raconte cette histoire.',
          category: 'complexe',
        },
        {
          id: 'chat',
          text: 'Le chat dort ; la souris danse.',
          category: 'complexe',
        },
      ],
      hint: {
        fr: 'Compte seulement les verbes conjugués. Un infinitif ne compte pas, un temps composé compte pour un.',
        es: 'Cuenta solo los verbos conjugados. Un infinitivo no cuenta y un tiempo compuesto cuenta como uno.',
      },
      explanation: {
        fr: 'Un seul verbe conjugué : « arrive », « veut », « avons regardé ». Deux verbes conjugués : « pleut » et « sortons », « ris » et « raconte », « dort » et « danse ».',
        es: 'Un solo verbo conjugado: « arrive », « veut », « avons regardé ». Dos verbos conjugados: « pleut » y « sortons », « ris » y « raconte », « dort » y « danse ».',
      },
    },
    {
      id: 'compter-trois-verbes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de verbes conjugués y a-t-il dans « Les joueurs entrent sur le terrain, l’arbitre siffle et le match commence » ?',
        es: '¿Cuántos verbos conjugados hay en « Les joueurs entrent sur le terrain, l’arbitre siffle et le match commence »?',
      },
      answers: ['3'],
      hint: {
        fr: 'Cherche chaque action et son sujet.',
        es: 'Busca cada acción y su sujeto.',
      },
      explanation: {
        fr: 'Trois verbes conjugués : « entrent », « siffle », « commence ». La phrase contient donc trois propositions.',
        es: 'Tres verbos conjugados: « entrent », « siffle », « commence ». La oración contiene, entonces, tres proposiciones.',
      },
    },
    {
      id: 'piege-infinitifs',
      kind: 'truefalse',
      prompt: {
        fr: '« Nous allons préparer le repas avant de partir » est une phrase complexe.',
        es: '« Nous allons préparer le repas avant de partir » es una oración compleja.',
      },
      answer: false,
      hint: {
        fr: 'Quels verbes de cette phrase changeraient si on remplaçait « nous » par « tu » ?',
        es: '¿Qué verbos de esta oración cambiarían si se reemplazara « nous » por « tu »?',
      },
      explanation: {
        fr: 'Faux. Le seul verbe conjugué est « allons ». « Préparer » et « partir » sont des infinitifs : la phrase est simple.',
        es: 'Falso. El único verbo conjugado es « allons ». « Préparer » y « partir » son infinitivos: la oración es simple.',
      },
    },
    {
      id: 'frontiere',
      kind: 'choice',
      prompt: {
        fr: 'Où passe la frontière entre les deux propositions de « Léa ferme la porte car le vent souffle » ?',
        es: '¿Por dónde pasa la frontera entre las dos proposiciones de « Léa ferme la porte car le vent souffle »?',
      },
      options: [
        { id: 'a', text: 'Léa ferme | la porte car le vent souffle' },
        { id: 'b', text: 'Léa ferme la porte | car le vent souffle' },
        { id: 'c', text: 'Léa ferme la porte car le vent | souffle' },
      ],
      answer: 'b',
      hint: {
        fr: 'Chaque proposition garde son verbe, son sujet et ses compléments.',
        es: 'Cada proposición conserva su verbo, su sujeto y sus complementos.',
      },
      explanation: {
        fr: '« La porte » est le COD de « ferme » : il reste dans la première proposition. La seconde commence à la conjonction « car ».',
        es: '« La porte » es el COD de « ferme »: se queda en la primera proposición. La segunda empieza en la conjunción « car ».',
      },
    },
    {
      id: 'trois-liens',
      kind: 'classify',
      prompt: {
        fr: 'Comment les deux propositions sont-elles reliées ?',
        es: '¿Cómo están unidas las dos proposiciones?',
      },
      categories: [
        {
          id: 'juxtaposition',
          label: { fr: 'Juxtaposition', es: 'Yuxtaposición' },
        },
        {
          id: 'coordination',
          label: { fr: 'Coordination', es: 'Coordinación' },
        },
        {
          id: 'subordination',
          label: { fr: 'Subordination', es: 'Subordinación' },
        },
      ],
      items: [
        {
          id: 'frappe',
          text: 'Je frappe, personne ne répond.',
          category: 'juxtaposition',
        },
        {
          id: 'chante',
          text: 'Elle chante et il joue de la guitare.',
          category: 'coordination',
        },
        {
          id: 'reussiras',
          text: 'Tu réussiras si tu t’entraînes.',
          category: 'subordination',
        },
        {
          id: 'feu',
          text: 'Le feu passe au vert : les voitures démarrent.',
          category: 'juxtaposition',
        },
        {
          id: 'pont',
          text: 'Nous attendons, car le pont est fermé.',
          category: 'coordination',
        },
        {
          id: 'crois',
          text: 'Je crois que la porte est ouverte.',
          category: 'subordination',
        },
      ],
      hint: {
        fr: 'Regarde ce qui se trouve entre les deux propositions : un signe de ponctuation seul, ou une conjonction ?',
        es: 'Mira lo que hay entre las dos proposiciones: ¿solo un signo de puntuación o una conjunción?',
      },
      explanation: {
        fr: 'Une virgule ou deux-points seuls : juxtaposition. « Et », « car » : coordination. « Si », « que » ouvrent une subordonnée.',
        es: 'Solo una coma o dos puntos: yuxtaposición. « Et », « car »: coordinación. « Si », « que » abren una subordinada.',
      },
    },
    {
      id: 'conjonctions-de-subordination',
      kind: 'multi',
      prompt: {
        fr: 'Quels mots sont des conjonctions de subordination ?',
        es: '¿Qué palabras son conjunciones de subordinación?',
      },
      options: [
        { id: 'mais', text: 'mais' },
        { id: 'quand', text: 'quand' },
        { id: 'car', text: 'car' },
        { id: 'parce-que', text: 'parce que' },
        { id: 'et', text: 'et' },
        { id: 'si', text: 'si' },
      ],
      answers: ['quand', 'parce-que', 'si'],
      hint: {
        fr: 'Une proposition qui commence par ce mot peut-elle se placer au début de la phrase ?',
        es: '¿Una proposición que empieza por esa palabra puede ir al principio de la oración?',
      },
      explanation: {
        fr: '« Quand », « parce que » et « si » ouvrent une subordonnée. « Mais », « car » et « et » sont des conjonctions de coordination.',
        es: '« Quand », « parce que » y « si » abren una subordinada. « Mais », « car » y « et » son conjunciones de coordinación.',
      },
    },
    {
      id: 'choisir-la-conjonction',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la conjonction qui convient.',
        es: 'Completa con la conjunción adecuada.',
      },
      text: 'Samir met son manteau {1} le vent est froid. Il voudrait jouer dehors, {2} la nuit tombe déjà. Sa mère dit {3} le dîner est prêt.',
      gaps: [
        { id: '1', options: ['parce que', 'mais', 'ou'], answer: 0 },
        { id: '2', options: ['si', 'mais', 'que'], answer: 1 },
        { id: '3', options: ['que', 'mais', 'ou'], answer: 0 },
      ],
      hint: {
        fr: 'Cherche le lien entre les deux faits : une cause, une opposition, ou ce que quelqu’un dit ?',
        es: 'Busca la relación entre los dos hechos: ¿una causa, una oposición o lo que alguien dice?',
      },
      explanation: {
        fr: 'Le froid est la cause : « parce que ». La nuit s’oppose à l’envie de jouer : « mais ». Après « dit », la subordonnée commence par « que ».',
        es: 'El frío es la causa: « parce que ». La noche se opone a las ganas de jugar: « mais ». Después de « dit », la subordinada empieza por « que ».',
      },
    },
    {
      id: 'trouver-la-principale',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Quand le marché ouvre, les rues se remplissent », quelle est la proposition principale ?',
        es: 'En « Quand le marché ouvre, les rues se remplissent », ¿cuál es la proposición principal?',
      },
      options: [
        { id: 'a', text: 'Quand le marché ouvre' },
        { id: 'b', text: 'les rues se remplissent' },
        { id: 'c', text: 'le marché ouvre, les rues' },
      ],
      answer: 'b',
      hint: {
        fr: 'Laquelle des deux propositions peut former une phrase toute seule ?',
        es: '¿Cuál de las dos proposiciones puede formar una oración sola?',
      },
      explanation: {
        fr: '*Les rues se remplissent* peut exister seule : c’est la principale. *Quand le marché ouvre* dépend d’elle. La principale n’est pas toujours en premier.',
        es: '*Les rues se remplissent* puede existir sola: es la principal. *Quand le marché ouvre* depende de ella. La principal no siempre va primero.',
      },
    },
    {
      id: 'remettre-en-ordre',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les groupes dans l’ordre pour former une phrase complexe.',
        es: 'Ordena los grupos para formar una oración compleja.',
      },
      items: [
        { id: 'a', text: 'Les enfants' },
        { id: 'b', text: 'applaudissent' },
        { id: 'c', text: 'parce que' },
        { id: 'd', text: 'le clown' },
        { id: 'e', text: 'tombe.' },
      ],
      hint: {
        fr: 'La majuscule ouvre la phrase et le point la ferme. Accorde chaque verbe avec son sujet.',
        es: 'La mayúscula abre la oración y el punto la cierra. Concuerda cada verbo con su sujeto.',
      },
      explanation: {
        fr: '*Les enfants applaudissent parce que le clown tombe.* La principale vient d’abord, puis la subordonnée introduite par « parce que ».',
        es: '*Les enfants applaudissent parce que le clown tombe.* Primero va la principal y luego la subordinada introducida por « parce que ».',
      },
    },
    {
      id: 'test-du-deplacement',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle phrase peut-on déplacer la deuxième proposition au début ?',
        es: '¿En qué oración se puede mover la segunda proposición al principio?',
      },
      options: [
        { id: 'a', text: 'Il sourit car il a gagné.' },
        { id: 'b', text: 'Il sourit parce qu’il a gagné.' },
        { id: 'c', text: 'Il a gagné et il sourit.' },
      ],
      answer: 'b',
      hint: {
        fr: 'Seule une subordonnée se déplace avec sa conjonction.',
        es: 'Solo una subordinada se mueve con su conjunción.',
      },
      explanation: {
        fr: '*Parce qu’il a gagné, il sourit* se dit : « parce que » introduit une subordonnée. « Car » et « et » sont des conjonctions de coordination, elles restent entre les deux propositions.',
        es: 'Se puede decir *Parce qu’il a gagné, il sourit*: « parce que » introduce una subordinada. « Car » y « et » son conjunciones de coordinación y se quedan entre las dos proposiciones.',
      },
    },
    {
      id: 'relier-deux-phrases',
      kind: 'choice',
      prompt: {
        fr: 'Tu as écrit : « Le chemin est inondé. Nous passons par la colline. » Quelle phrase complexe montre le lien entre ces deux faits ?',
        es: 'Escribiste: « Le chemin est inondé. Nous passons par la colline. » ¿Qué oración compleja muestra la relación entre esos dos hechos?',
      },
      options: [
        {
          id: 'a',
          text: 'Nous passons par la colline parce que le chemin est inondé.',
        },
        {
          id: 'b',
          text: 'Nous passons par la colline, mais le chemin est inondé.',
        },
        {
          id: 'c',
          text: 'Nous passons par la colline si le chemin est inondé.',
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Pourquoi passez-vous par la colline ?',
        es: '¿Por qué pasan por la colina?',
      },
      explanation: {
        fr: 'Le chemin inondé est la cause du détour : « parce que ». « Mais » marquerait une opposition. « Si » ferait de l’inondation une simple possibilité.',
        es: 'El camino inundado es la causa del desvío: « parce que ». « Mais » marcaría una oposición. « Si » convertiría la inundación en una simple posibilidad.',
      },
    },
    {
      id: 'copie-de-bintou',
      kind: 'choice',
      prompt: {
        fr: 'Dans la rédaction de Bintou, une phrase dit seulement : « Parce que j’avais oublié mon livre. » Que lui manque-t-il ?',
        es: 'En la redacción de Bintou, una oración dice solamente: « Parce que j’avais oublié mon livre. » ¿Qué le falta?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Un verbe conjugué.', es: 'Un verbo conjugado.' },
        },
        {
          id: 'b',
          text: {
            fr: 'Une proposition principale.',
            es: 'Una proposición principal.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Une conjonction de coordination.',
            es: 'Una conjunción de coordinación.',
          },
        },
      ],
      answer: 'b',
      hint: {
        fr: '« Parce que » ouvre quelle sorte de proposition ?',
        es: '¿Qué tipo de proposición abre « parce que »?',
      },
      explanation: {
        fr: '« Parce que » ouvre une subordonnée, qui ne peut pas exister seule. Il lui faut une principale : *Je suis retournée chez moi parce que j’avais oublié mon livre.*',
        es: '« Parce que » abre una subordinada, que no puede existir sola. Necesita una principal: *Je suis retournée chez moi parce que j’avais oublié mon livre.*',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-phrase-simple',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces phrases est une phrase simple ?',
        es: '¿Cuál de estas oraciones es una oración simple?',
      },
      options: [
        {
          id: 'a',
          text: 'Le vieux pêcheur répare lentement ses filets sur la plage.',
        },
        { id: 'b', text: 'Il range ses filets et il rentre.' },
        { id: 'c', text: 'Il sait que la mer sera mauvaise.' },
      ],
      answer: 'a',
      explanation: {
        fr: 'La phrase a est la plus longue, mais elle contient un seul verbe conjugué, « répare ». Les deux autres en contiennent deux.',
        es: 'La oración a es la más larga, pero contiene un solo verbo conjugado, « répare ». Las otras dos contienen dos.',
      },
    },
    {
      id: 'quiz-propositions',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de propositions y a-t-il dans « Dès que la cloche a sonné, les élèves sont sortis et la cour s’est remplie » ?',
        es: '¿Cuántas proposiciones hay en « Dès que la cloche a sonné, les élèves sont sortis et la cour s’est remplie »?',
      },
      answers: ['3'],
      explanation: {
        fr: 'Trois verbes au passé composé : « a sonné », « sont sortis », « s’est remplie ». Chacun compte pour un verbe conjugué : trois propositions.',
        es: 'Tres verbos en *passé composé*: « a sonné », « sont sortis », « s’est remplie ». Cada uno cuenta como un verbo conjugado: tres proposiciones.',
      },
    },
    {
      id: 'quiz-trois-liens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque phrase à la façon dont ses propositions sont reliées.',
        es: 'Une cada oración con la manera en que se unen sus proposiciones.',
      },
      pairs: [
        {
          id: 'juxtaposition',
          left: 'Le coq chante, le jour se lève.',
          right: { fr: 'juxtaposition', es: 'yuxtaposición' },
        },
        {
          id: 'coordination',
          left: 'Le coq chante et le jour se lève.',
          right: { fr: 'coordination', es: 'coordinación' },
        },
        {
          id: 'subordination',
          left: 'Le coq chante quand le jour se lève.',
          right: { fr: 'subordination', es: 'subordinación' },
        },
      ],
      explanation: {
        fr: 'Une virgule seule : juxtaposition. « Et » : coordination. « Quand » ouvre une subordonnée.',
        es: 'Solo una coma: yuxtaposición. « Et »: coordinación. « Quand » abre una subordinada.',
      },
    },
    {
      id: 'quiz-conjonctions',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque conjonction dans la bonne famille.',
        es: 'Coloca cada conjunción en la familia correcta.',
      },
      categories: [
        {
          id: 'coordination',
          label: { fr: 'Coordination', es: 'Coordinación' },
        },
        {
          id: 'subordination',
          label: { fr: 'Subordination', es: 'Subordinación' },
        },
      ],
      items: [
        { id: 'mais', text: 'mais', category: 'coordination' },
        { id: 'lorsque', text: 'lorsque', category: 'subordination' },
        { id: 'car', text: 'car', category: 'coordination' },
        { id: 'puisque', text: 'puisque', category: 'subordination' },
        { id: 'ou', text: 'ou', category: 'coordination' },
        { id: 'parce-que', text: 'parce que', category: 'subordination' },
      ],
      explanation: {
        fr: '« Mais », « car » et « ou » relient deux propositions à égalité. « Lorsque », « puisque » et « parce que » ouvrent une subordonnée.',
        es: '« Mais », « car » y « ou » unen dos proposiciones en igualdad. « Lorsque », « puisque » y « parce que » abren una subordinada.',
      },
    },
    {
      id: 'quiz-que',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Je crois que tu as raison », la proposition « que tu as raison » peut former une phrase toute seule.',
        es: 'En « Je crois que tu as raison », la proposición « que tu as raison » puede formar una oración sola.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Elle commence par la conjonction de subordination « que » et dépend du verbe « crois ». C’est une subordonnée.',
        es: 'Falso. Empieza por la conjunción de subordinación « que » y depende del verbo « crois ». Es una subordinada.',
      },
    },
    {
      id: 'quiz-subordonnee',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Nous goûterons les mangues lorsqu’elles seront mûres », quelle est la proposition subordonnée ?',
        es: 'En « Nous goûterons les mangues lorsqu’elles seront mûres », ¿cuál es la proposición subordinada?',
      },
      options: [
        { id: 'a', text: 'Nous goûterons les mangues' },
        { id: 'b', text: 'lorsqu’elles seront mûres' },
        { id: 'c', text: 'les mangues lorsqu’elles seront' },
      ],
      answer: 'b',
      explanation: {
        fr: 'La subordonnée commence à la conjonction « lorsque » et contient le verbe « seront ». *Nous goûterons les mangues* est la principale.',
        es: 'La subordinada empieza en la conjunción « lorsque » y contiene el verbo « seront ». *Nous goûterons les mangues* es la principal.',
      },
    },
    {
      id: 'quiz-phrase-longue',
      kind: 'cloze',
      prompt: {
        fr: '« Malgré la pluie, toute l’équipe de mon quartier a joué jusqu’au soir. » Complète l’analyse.',
        es: '« Malgré la pluie, toute l’équipe de mon quartier a joué jusqu’au soir. » Completa el análisis.',
      },
      text: {
        fr: 'C’est une phrase {1} : elle contient {2}.',
        es: 'Es una oración {1}: contiene {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'simple', es: 'simple' },
            { fr: 'complexe', es: 'compleja' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'un seul verbe conjugué', es: 'un solo verbo conjugado' },
            { fr: 'deux verbes conjugués', es: 'dos verbos conjugados' },
            { fr: 'beaucoup de mots', es: 'muchas palabras' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: '« A joué » est un seul verbe, au passé composé. La longueur de la phrase ne change rien : un verbe conjugué, une phrase simple.',
        es: '« A joué » es un solo verbo, en *passé composé*. La longitud de la oración no cambia nada: un verbo conjugado, una oración simple.',
      },
    },
    {
      id: 'quiz-relier',
      kind: 'choice',
      prompt: {
        fr: '« J’ai appelé. Personne n’a répondu. » Quelle conjonction relie ces deux faits en marquant l’opposition ?',
        es: '« J’ai appelé. Personne n’a répondu. » ¿Qué conjunción une estos dos hechos marcando la oposición?',
      },
      options: [
        { id: 'car', text: 'car' },
        { id: 'mais', text: 'mais' },
        { id: 'si', text: 'si' },
        { id: 'que', text: 'que' },
      ],
      answer: 'mais',
      explanation: {
        fr: '*J’ai appelé, mais personne n’a répondu.* Le second fait va contre ce qu’on attendait : « mais » exprime l’opposition.',
        es: '*J’ai appelé, mais personne n’a répondu.* El segundo hecho va contra lo que se esperaba: « mais » expresa la oposición.',
      },
    },
  ],
  flashcards: [
    {
      id: 'phrase-simple',
      front: {
        fr: 'Qu’est-ce qu’une phrase simple ?',
        es: '¿Qué es una oración simple?',
      },
      back: {
        fr: 'Une phrase qui contient un seul verbe conjugué.',
        es: 'Una oración que contiene un solo verbo conjugado.',
      },
    },
    {
      id: 'compter-propositions',
      front: {
        fr: 'Comment compter les propositions d’une phrase ?',
        es: '¿Cómo se cuentan las proposiciones de una oración?',
      },
      back: {
        fr: 'On compte les verbes conjugués : un verbe conjugué, une proposition.',
        es: 'Se cuentan los verbos conjugados: un verbo conjugado, una proposición.',
      },
    },
    {
      id: 'temps-compose',
      front: {
        fr: 'Dans « Elle a chanté », combien de verbes conjugués ?',
        es: 'En « Elle a chanté », ¿cuántos verbos conjugados hay?',
      },
      back: {
        fr: 'Un seul : « a chanté », le verbe « chanter » au passé composé.',
        es: 'Uno solo: « a chanté », el verbo « chanter » en *passé composé*.',
      },
    },
    {
      id: 'liste-coordination',
      front: {
        fr: 'Cite les conjonctions de coordination.',
        es: 'Di las conjunciones de coordinación en francés.',
      },
      back: 'mais, ou, et, or, ni, car',
    },
    {
      id: 'juxtaposition',
      front: {
        fr: 'Qu’est-ce qui sépare deux propositions juxtaposées ?',
        es: '¿Qué separa dos proposiciones yuxtapuestas?',
      },
      back: {
        fr: 'Un signe de ponctuation : virgule, point-virgule ou deux-points.',
        es: 'Un signo de puntuación: coma, punto y coma o dos puntos.',
      },
    },
    {
      id: 'reconnaitre-subordonnee',
      front: {
        fr: 'Comment reconnaître une proposition subordonnée ?',
        es: '¿Cómo se reconoce una proposición subordinada?',
      },
      back: {
        fr: 'Elle ne peut pas former une phrase seule. Elle commence par un mot comme que, quand, si, parce que.',
        es: 'No puede formar una oración sola. Empieza por una palabra como que, quand, si, parce que.',
      },
    },
    {
      id: 'car-ou-parce-que',
      front: {
        fr: '« Car » ou « parce que » : lequel ouvre une subordonnée ?',
        es: '« Car » o « parce que »: ¿cuál abre una subordinada?',
      },
      back: {
        fr: '« Parce que ». « Car » est une conjonction de coordination.',
        es: '« Parce que ». « Car » es una conjunción de coordinación.',
      },
    },
  ],
}
