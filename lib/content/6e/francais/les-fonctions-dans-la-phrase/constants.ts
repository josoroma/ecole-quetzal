import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_LES_FONCTIONS_DANS_LA_PHRASE: Lesson = {
  slug: 'les-fonctions-dans-la-phrase',
  title: {
    fr: 'Trouver la fonction de chaque groupe dans la phrase',
    es: 'Encontrar la función de cada grupo en la oración',
  },
  summary: {
    fr: 'Dans une phrase, chaque groupe de mots a un rôle. Tu vas apprendre les tests qui font reconnaître le sujet, les compléments et l’attribut.',
    es: 'En una oración, cada grupo de palabras tiene un papel. Vas a aprender las pruebas que permiten reconocer el sujeto, los complementos y el atributo.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais distinguer la nature d’un mot et sa fonction dans la phrase.',
      es: 'Sé distinguir la clase de una palabra y su función en la oración.',
    },
    {
      fr: 'Je sais reconnaître un COD et un COI, même quand c’est un pronom.',
      es: 'Sé reconocer un COD y un COI, incluso cuando es un pronombre.',
    },
    {
      fr: 'Je sais distinguer un attribut du sujet d’un COD.',
      es: 'Sé distinguir un atributo del sujeto de un COD.',
    },
    {
      fr: 'Je sais repérer un complément circonstanciel et dire ce qu’il précise.',
      es: 'Sé localizar un complemento circunstancial y decir qué precisa.',
    },
    {
      fr: 'Je sais reconnaître l’épithète et le complément du nom dans un groupe nominal.',
      es: 'Sé reconocer el epíteto y el complemento del nombre en un grupo nominal.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'nature-et-fonction',
      title: {
        fr: 'Un même mot, plusieurs rôles',
        es: 'Una misma palabra, varios papeles',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans une équipe de football, Awa reste Awa pendant tout le match. Un jour elle joue gardienne, le lendemain attaquante. Les mots font pareil.\n\nLa **nature** d’un mot, c’est ce qu’il est : un nom, un verbe, un adjectif. Elle ne change pas. Sa **fonction**, c’est le rôle qu’il joue dans une phrase précise : sujet, complément, attribut. Elle change d’une phrase à l’autre.',
            es: 'En un equipo de fútbol, Awa sigue siendo Awa durante todo el partido. Un día juega de portera y al día siguiente de delantera. Las palabras hacen lo mismo.\n\nLa *nature* (**clase**) de una palabra es lo que es: un sustantivo, un verbo, un adjetivo. No cambia. Su *fonction* (**función**) es el papel que cumple en una oración concreta: sujeto, complemento, atributo. Cambia de una oración a otra.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Ici, « le chien » est sujet',
            es: 'Aquí, « le chien » es sujeto',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Le chien', tag: 'sujet' },
              { text: 'dort', tag: 'verbe' },
              { text: 'sous la table.', tag: 'cc-lieu' },
            ],
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Ici, « le chien » est COD',
            es: 'Aquí, « le chien » es COD',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Lucía', tag: 'sujet' },
              { text: 'promène', tag: 'verbe' },
              { text: 'le chien.', tag: 'cod' },
            ],
          },
          caption: {
            fr: 'Le groupe nominal « le chien » garde sa nature. Sa fonction a changé avec la phrase.',
            es: 'El grupo nominal « le chien » conserva su clase. Su función cambió con la oración.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Trouver le sujet', es: 'Encontrar el sujeto' },
          body: {
            fr: 'Le **sujet** commande l’accord du verbe. Pour le trouver, encadre-le avec « c’est … qui » (« ce sont … qui » au pluriel) : *C’est le chien qui dort.* Tu peux aussi le remplacer par un pronom : *Il dort.*\n\nLe sujet se place parfois après le verbe : *Sous la table dort le chien.*',
            es: 'El *sujet* (**sujeto**) manda la concordancia del verbo. Para encontrarlo, enciérralo entre « c’est … qui » (« ce sont … qui » en plural): *C’est le chien qui dort.* También puedes reemplazarlo por un pronombre: *Il dort.*\n\nA veces el sujeto va después del verbo: *Sous la table dort le chien.*',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-nature-fonction',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Les enfants regardent la pluie », quelle est la fonction de « les enfants » ?',
              es: 'En « Les enfants regardent la pluie », ¿cuál es la función de « les enfants »?',
            },
            options: [
              { id: 'sujet', text: { fr: 'sujet', es: 'sujeto' } },
              {
                id: 'gn',
                text: { fr: 'groupe nominal', es: 'grupo nominal' },
              },
              { id: 'cod', text: 'COD' },
            ],
            answer: 'sujet',
            hint: {
              fr: 'La nature dit ce qu’est le groupe. La fonction dit son rôle auprès du verbe.',
              es: 'La clase dice qué es el grupo. La función dice su papel junto al verbo.',
            },
            explanation: {
              fr: '« Groupe nominal » est la nature de « les enfants ». Sa fonction est sujet : *Ce sont les enfants qui regardent la pluie.*',
              es: '« Grupo nominal » es la clase de « les enfants ». Su función es sujeto: *Ce sont les enfants qui regardent la pluie.*',
            },
          },
        },
      ],
    },
    {
      id: 'cod-et-coi',
      title: {
        fr: 'Compléter le verbe : COD et COI',
        es: 'Completar el verbo: COD y COI',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Karim répare.* Il manque quelque chose : Karim répare quoi ? Certains verbes ont besoin d’un complément pour que la phrase soit complète. C’est le **complément d’objet**.\n\nLe **COD** (complément d’objet direct) se rattache au verbe directement, sans préposition. Dans *Karim répare son vélo*, le COD est « son vélo ».\n\nLe **COI** (complément d’objet indirect) se rattache au verbe par une préposition, le plus souvent « à » ou « de ». Dans *Karim parle à sa voisine*, le COI est « à sa voisine ».',
            es: '*Karim répare.* Falta algo: ¿qué repara Karim? Algunos verbos necesitan un complemento para que la oración esté completa. Es el *complément d’objet* (**complemento de objeto**).\n\nEl **COD** (*complément d’objet direct*, objeto directo) se une al verbo directamente, sin preposición. En *Karim répare son vélo*, el COD es « son vélo ».\n\nEl **COI** (*complément d’objet indirect*, objeto indirecto) se une al verbo mediante una preposición, casi siempre « à » o « de ». En *Karim parle à sa voisine*, el COI es « à sa voisine ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois indices pour chaque complément',
            es: 'Tres pistas para cada complemento',
          },
          headers: [{ fr: 'Indice', es: 'Pista' }, 'COD', 'COI'],
          rows: [
            [
              { fr: 'Préposition', es: 'Preposición' },
              { fr: 'aucune', es: 'ninguna' },
              'à, de (au, aux, du, des)',
            ],
            [
              {
                fr: 'Question après le verbe',
                es: 'Pregunta después del verbo',
              },
              'qui ? quoi ?',
              'à qui ? à quoi ? de qui ? de quoi ?',
            ],
            [
              {
                fr: 'Pronom qui le remplace',
                es: 'Pronombre que lo reemplaza',
              },
              'le, la, l’, les',
              'lui, leur, en, y',
            ],
            [
              { fr: 'Exemple', es: 'Ejemplo' },
              'Elle lit ce roman. Elle le lit.',
              'Elle écrit à ses cousins. Elle leur écrit.',
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Remplacer chaque complément par un pronom',
            es: 'Reemplazar cada complemento por un pronombre',
          },
          steps: [
            {
              text: {
                fr: '*Samira prête son livre à Tom.* Le verbe « prête » a deux compléments.',
                es: '*Samira prête son livre à Tom.* El verbo « prête » tiene dos complementos.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Samira', tag: 'sujet' },
                  { text: 'prête', tag: 'verbe' },
                  { text: 'son livre', tag: 'cod' },
                  { text: 'à Tom.', tag: 'coi' },
                ],
              },
            },
            {
              text: {
                fr: 'Samira prête quoi ? « Son livre ». Aucune préposition : c’est le **COD**. Le pronom « le » peut le remplacer : *Samira le prête à Tom.*',
                es: '¿Qué presta Samira? « Son livre ». Ninguna preposición: es el **COD**. El pronombre « le » puede reemplazarlo: *Samira le prête à Tom.*',
              },
            },
            {
              text: {
                fr: 'Elle le prête à qui ? « À Tom ». La préposition « à » l’introduit : c’est le **COI**. Le pronom « lui » peut le remplacer : *Samira lui prête son livre.*',
                es: '¿A quién se lo presta? « À Tom ». Lo introduce la preposición « à »: es el **COI**. El pronombre « lui » puede reemplazarlo: *Samira lui prête son livre.*',
              },
            },
            {
              text: {
                fr: 'Avec les deux pronoms : *Samira le lui prête.* « Le » reprend « son livre » et « lui » reprend « Tom ». Le nom qu’un pronom reprend s’appelle son **antécédent**.',
                es: 'Con los dos pronombres: *Samira le lui prête.* « Le » retoma « son livre » y « lui » retoma « Tom ». El sustantivo que un pronombre retoma se llama su *antécédent* (**antecedente**).',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Samira', tag: 'sujet' },
                  { text: 'le', tag: 'cod' },
                  { text: 'lui', tag: 'coi' },
                  { text: 'prête.', tag: 'verbe' },
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège de « des » et de « du »',
            es: 'La trampa de « des » y de « du »',
          },
          body: {
            fr: '« Du » et « des » n’annoncent pas toujours un COI. Pose la question après le verbe.\n\n*Elle mange des mangues.* Elle mange quoi ? « Des » est un déterminant : COD.\n\n*Elle parle des mangues.* Elle parle de quoi ? « Des » contient la préposition « de » : COI.',
            es: '« Du » y « des » no siempre anuncian un COI. Haz la pregunta después del verbo.\n\n*Elle mange des mangues.* ¿Qué come? « Des » es un determinante: COD.\n\n*Elle parle des mangues.* ¿De qué habla? « Des » contiene la preposición « de »: COI.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Si tu parles aussi espagnol',
            es: 'Si piensas en español',
          },
          body: {
            fr: 'L’espagnol met « a » devant un COD qui désigne une personne : *Veo a María.* Le français ne met rien : *Je vois María.* En français, un complément d’objet introduit par « à » est toujours un COI.\n\nLes pronoms se croisent aussi. Le « le » français est un COD : *Je le vois* se dit *Lo veo*. Pour le COI, le français dit « lui » : *Je lui parle* se dit *Le hablo*.',
            es: 'El español pone « a » delante de un objeto directo de persona: *Veo a María.* El francés no pone nada: *Je vois María.* En francés, un complemento de objeto introducido por « à » siempre es un COI.\n\nLos pronombres también se cruzan. El « le » francés es un COD: *Je le vois* equivale a *Lo veo*. Para el COI, el francés dice « lui »: *Je lui parle* equivale a *Le hablo*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cod-coi',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Nour téléphone à son grand-père », quelle est la fonction de « à son grand-père » ?',
              es: 'En « Nour téléphone à son grand-père », ¿cuál es la función de « à son grand-père »?',
            },
            options: [
              { id: 'cod', text: 'COD' },
              { id: 'coi', text: 'COI' },
              { id: 'sujet', text: { fr: 'sujet', es: 'sujeto' } },
            ],
            answer: 'coi',
            hint: {
              fr: 'Regarde le petit mot qui relie ce groupe au verbe.',
              es: 'Mira la palabrita que une este grupo con el verbo.',
            },
            explanation: {
              fr: 'Nour téléphone à qui ? La préposition « à » introduit le complément : c’est un COI. Le pronom « lui » le remplace : *Nour lui téléphone.*',
              es: '¿A quién llama Nour? La preposición « à » introduce el complemento: es un COI. El pronombre « lui » lo reemplaza: *Nour lui téléphone.*',
            },
          },
        },
      ],
    },
    {
      id: 'attribut-du-sujet',
      title: {
        fr: 'Reconnaître l’attribut du sujet',
        es: 'Reconocer el atributo del sujeto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Le fleuve est large. Ma sœur deviendra pilote.* Ici, « large » parle du fleuve et « pilote » parle de ma sœur. Ces mots disent comment est le sujet ou ce qu’il est : c’est l’**attribut du sujet**.\n\nL’attribut vient après un **verbe d’état** : être, sembler, paraître, devenir, rester, demeurer, avoir l’air. Ces verbes n’expriment pas une action. Ils relient le sujet à l’attribut, comme un signe égal.',
            es: '*Le fleuve est large. Ma sœur deviendra pilote.* Aquí, « large » habla del río y « pilote » habla de mi hermana. Estas palabras dicen cómo es el sujeto o qué es: es el *attribut du sujet* (**atributo del sujeto**).\n\nEl atributo va después de un *verbe d’état* (**verbo de estado**): être, sembler, paraître, devenir, rester, demeurer, avoir l’air. Estos verbos no expresan una acción. Unen el sujeto con el atributo, como un signo igual. En español pasa lo mismo con « ser », « estar » y « parecer ».',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'L’attribut parle du sujet',
            es: 'El atributo habla del sujeto',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Cette tortue', tag: 'sujet' },
              { text: 'paraît', tag: 'verbe' },
              { text: 'très vieille.', tag: 'attribut' },
            ],
          },
          caption: {
            fr: '« Très vieille » dit comment est la tortue. L’adjectif s’accorde avec le sujet : féminin singulier.',
            es: '« Très vieille » dice cómo es la tortuga. El adjetivo concuerda con el sujeto: femenino singular.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'COD ou attribut ? Deux tests',
            es: '¿COD o atributo? Dos pruebas',
          },
          body: {
            fr: '**Remplace le verbe par « être ».** Si la phrase garde à peu près son sens, le verbe est un verbe d’état et le groupe qui suit est un attribut. *Inès devient médecin* donne *Inès est médecin* : attribut. *Inès appelle un médecin* donnerait *Inès est un médecin* : le sens change, « un médecin » est COD.\n\n**Demande-toi de qui on parle.** L’attribut et le sujet désignent la même personne ou la même chose. Le COD désigne quelqu’un ou quelque chose d’autre.',
            es: '**Reemplaza el verbo por « être ».** Si la oración conserva más o menos su sentido, el verbo es un verbo de estado y el grupo que sigue es un atributo. *Inès devient médecin* da *Inès est médecin*: atributo. *Inès appelle un médecin* daría *Inès est un médecin*: el sentido cambia, « un médecin » es COD.\n\n**Pregúntate de quién se habla.** El atributo y el sujeto designan a la misma persona o la misma cosa. El COD designa a alguien o algo distinto.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La question « quoi ? » ne suffit pas',
            es: 'La pregunta « quoi ? » no basta',
          },
          body: {
            fr: '*Le ciel devient gris.* Le ciel devient quoi ? « Gris ». La question marche, et pourtant « gris » n’est pas un COD. Regarde d’abord le verbe. Après un verbe d’état, le mot qui parle du sujet est un attribut.',
            es: '*Le ciel devient gris.* ¿El cielo se pone qué? « Gris ». La pregunta funciona y, sin embargo, « gris » no es un COD. Mira primero el verbo. Después de un verbo de estado, la palabra que habla del sujeto es un atributo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-attribut',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Ces mangues semblent mûres », quelle est la fonction de « mûres » ?',
              es: 'En « Ces mangues semblent mûres », ¿cuál es la función de « mûres »?',
            },
            options: [
              { id: 'cod', text: 'COD' },
              {
                id: 'attribut',
                text: { fr: 'attribut du sujet', es: 'atributo del sujeto' },
              },
              {
                id: 'cc',
                text: {
                  fr: 'complément circonstanciel',
                  es: 'complemento circunstancial',
                },
              },
            ],
            answer: 'attribut',
            hint: {
              fr: 'Essaie de remplacer « semblent » par « sont ».',
              es: 'Intenta reemplazar « semblent » por « sont ».',
            },
            explanation: {
              fr: '« Semblent » est un verbe d’état : *Ces mangues sont mûres* garde le sens. « Mûres » dit comment sont les mangues et s’accorde avec elles.',
              es: '« Semblent » es un verbo de estado: *Ces mangues sont mûres* conserva el sentido. « Mûres » dice cómo están los mangos y concuerda con « mangues ».',
            },
          },
        },
      ],
    },
    {
      id: 'complements-circonstanciels',
      title: {
        fr: 'Repérer les compléments circonstanciels',
        es: 'Localizar los complementos circunstanciales',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Chaque matin, le bus s’arrête devant l’école.* Enlève « chaque matin » et « devant l’école ». Il reste *Le bus s’arrête*, et la phrase tient encore debout. Ces groupes donnent les circonstances de l’action : ce sont des **compléments circonstanciels** (CC).\n\nOn peut presque toujours les **supprimer** et les **déplacer** : *Le bus s’arrête devant l’école chaque matin.* Un COD ou un COI, lui, reste accroché au verbe.',
            es: '*Chaque matin, le bus s’arrête devant l’école.* Quita « chaque matin » y « devant l’école ». Queda *Le bus s’arrête*, y la oración sigue en pie. Estos grupos dan las circunstancias de la acción: son *compléments circonstanciels* (**complementos circunstanciales**, CC).\n\nCasi siempre se pueden **suprimir** y **mover**: *Le bus s’arrête devant l’école chaque matin.* Un COD o un COI, en cambio, se queda pegado al verbo.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Deux circonstances autour du verbe',
            es: 'Dos circunstancias alrededor del verbo',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Chaque matin,', tag: 'cc-temps' },
              { text: 'le bus', tag: 'sujet' },
              { text: 's’arrête', tag: 'verbe' },
              { text: 'devant l’école.', tag: 'cc-lieu' },
            ],
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Le temps** : quand ? *Nous partirons après le repas.*',
              es: '**El tiempo**: ¿cuándo? *Nous partirons après le repas.*',
            },
            {
              fr: '**Le lieu** : où ? *Les chèvres broutent sur la colline.*',
              es: '**El lugar**: ¿dónde? *Les chèvres broutent sur la colline.*',
            },
            {
              fr: '**La manière** : comment ? *Elle a répondu avec calme.*',
              es: '**El modo**: ¿cómo? *Elle a répondu avec calme.*',
            },
            {
              fr: '**La cause** : pourquoi ? *Le match est annulé à cause de l’orage.*',
              es: '**La causa**: ¿por qué? *Le match est annulé à cause de l’orage.*',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un CC peut aussi dire le but (*pour gagner*) ou le moyen (*avec une pelle*). Sa nature varie : un groupe nominal (*chaque matin*), un groupe avec préposition (*devant l’école*) ou un adverbe (*hier*, *lentement*).',
            es: 'Un CC también puede decir la finalidad (*pour gagner*) o el medio (*avec une pelle*). Su clase varía: un grupo nominal (*chaque matin*), un grupo con preposición (*devant l’école*) o un adverbio (*hier*, *lentement*).',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'COI ou complément circonstanciel ?',
            es: '¿COI o complemento circunstancial?',
          },
          body: {
            fr: 'Les deux peuvent commencer par « à » ou « de ». Fais le test du déplacement.\n\n*Il pense à son frère.* On ne dit pas *À son frère, il pense*, et sans ce groupe la phrase est incomplète : COI.\n\n*Il arrive à midi.* On peut dire *À midi, il arrive* : CC de temps.',
            es: 'Los dos pueden empezar por « à » o « de ». Haz la prueba de mover el grupo.\n\n*Il pense à son frère.* No se dice *À son frère, il pense*, y sin ese grupo la oración queda incompleta: COI.\n\n*Il arrive à midi.* Se puede decir *À midi, il arrive*: CC de tiempo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Temps, lieu ou manière ?',
            es: '¿Tiempo, lugar o modo?',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['cc-temps', 'cc-lieu', 'cc-maniere'],
            sentences: [
              {
                tokens: [
                  { text: 'Hier,', tag: 'cc-temps' },
                  { text: 'les pêcheurs' },
                  { text: 'ont tiré' },
                  { text: 'leurs filets' },
                  { text: 'avec précaution.', tag: 'cc-maniere' },
                ],
              },
              {
                tokens: [
                  { text: 'Dans la cour,', tag: 'cc-lieu' },
                  { text: 'les élèves' },
                  { text: 'jouent' },
                  { text: 'bruyamment.', tag: 'cc-maniere' },
                ],
              },
              {
                tokens: [
                  { text: 'Un orage' },
                  { text: 'a éclaté' },
                  { text: 'pendant la nuit', tag: 'cc-temps' },
                  { text: 'au-dessus de la vallée.', tag: 'cc-lieu' },
                ],
              },
              {
                tokens: [
                  { text: 'Chaque samedi,', tag: 'cc-temps' },
                  { text: 'Malik' },
                  { text: 'nage' },
                  { text: 'à la piscine', tag: 'cc-lieu' },
                  { text: 'avec plaisir.', tag: 'cc-maniere' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Cherche les groupes qui se suppriment et se déplacent, puis donne à chacun son étiquette.',
            es: 'Busca los grupos que se pueden suprimir y mover, y luego ponle a cada uno su etiqueta.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cc',
            kind: 'multi',
            prompt: {
              fr: 'Dans « Demain, nous planterons des tomates derrière la maison », quels groupes sont des compléments circonstanciels ?',
              es: 'En « Demain, nous planterons des tomates derrière la maison », ¿qué grupos son complementos circunstanciales?',
            },
            options: [
              { id: 'demain', text: 'Demain' },
              { id: 'nous', text: 'nous' },
              { id: 'tomates', text: 'des tomates' },
              { id: 'maison', text: 'derrière la maison' },
            ],
            answers: ['demain', 'maison'],
            hint: {
              fr: 'Supprime chaque groupe, l’un après l’autre. La phrase tient-elle encore ?',
              es: 'Suprime cada grupo, uno tras otro. ¿La oración sigue en pie?',
            },
            explanation: {
              fr: '« Demain » (temps) et « derrière la maison » (lieu) se suppriment et se déplacent. « Nous » est le sujet et « des tomates » est le COD de « planterons ».',
              es: '« Demain » (tiempo) y « derrière la maison » (lugar) se pueden suprimir y mover. « Nous » es el sujeto y « des tomates » es el COD de « planterons ».',
            },
          },
        },
      ],
    },
    {
      id: 'dans-le-groupe-nominal',
      title: {
        fr: 'Entrer dans le groupe nominal : épithète et complément du nom',
        es: 'Entrar en el grupo nominal: epíteto y complemento del nombre',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Certaines fonctions ne dépendent pas du verbe. À l’intérieur d’un groupe nominal, des mots complètent le **nom**. Dans *un petit village de pêcheurs*, deux éléments précisent le nom « village ».\n\n« Petit » est un adjectif placé à côté du nom, sans verbe entre les deux : il est **épithète** du nom « village ».\n\n« De pêcheurs » est un groupe introduit par une préposition : c’est un **complément du nom** « village ».',
            es: 'Algunas funciones no dependen del verbo. Dentro de un grupo nominal, hay palabras que completan el **sustantivo**. En *un petit village de pêcheurs*, dos elementos precisan el sustantivo « village ».\n\n« Petit » es un adjetivo colocado junto al sustantivo, sin verbo entre los dos: es *épithète* (**epíteto**) del sustantivo « village ».\n\n« De pêcheurs » es un grupo introducido por una preposición: es un *complément du nom* (**complemento del nombre**) de « village ».',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le nom et ce qui le complète',
            es: 'El sustantivo y lo que lo completa',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'un', tag: 'determinant' },
              { text: 'petit', tag: 'adjectif' },
              { text: 'village', tag: 'nom' },
              { text: 'de pêcheurs', tag: 'complement-du-nom' },
            ],
          },
          caption: {
            fr: 'L’adjectif « petit » est épithète. Le complément du nom commence par la préposition « de ».',
            es: 'El adjetivo « petit » es epíteto. El complemento del nombre empieza por la preposición « de ».',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le complément du nom commence le plus souvent par « de » ou « à », parfois par « en », « sans » ou « pour » : *une tasse à café*, *un bracelet en argent*, *une chambre sans fenêtre*. Il ne s’accorde pas avec le nom qu’il complète : *une tasse à café*, *des tasses à café*.',
            es: 'El complemento del nombre empieza casi siempre por « de » o « à », a veces por « en », « sans » o « pour »: *une tasse à café*, *un bracelet en argent*, *une chambre sans fenêtre*. No concuerda con el sustantivo que completa: *une tasse à café*, *des tasses à café*.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Épithète ou attribut ?', es: '¿Epíteto o atributo?' },
          body: {
            fr: 'Le même adjectif peut avoir les deux fonctions. Dans *La mer calme brillait*, « calme » est à côté du nom : il est **épithète**. Dans *La mer était calme*, un verbe d’état le sépare du nom : il est **attribut du sujet**.\n\nL’épithète fait partie du groupe nominal et se supprime souvent. L’attribut est demandé par le verbe et ne se supprime pas.',
            es: 'El mismo adjetivo puede tener las dos funciones. En *La mer calme brillait*, « calme » está junto al sustantivo: es **epíteto**. En *La mer était calme*, un verbo de estado lo separa del sustantivo: es **atributo del sujeto**.\n\nEl epíteto forma parte del grupo nominal y muchas veces se puede suprimir. El atributo lo pide el verbo y no se suprime.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Démonte cinq groupes nominaux',
            es: 'Desarma cinco grupos nominales',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['determinant', 'nom', 'adjectif', 'complement-du-nom'],
            sentences: [
              {
                tokens: [
                  { text: 'une', tag: 'determinant' },
                  { text: 'vieille', tag: 'adjectif' },
                  { text: 'barque', tag: 'nom' },
                  { text: 'en bois', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'le', tag: 'determinant' },
                  { text: 'ballon', tag: 'nom' },
                  { text: 'rouge', tag: 'adjectif' },
                  { text: 'de mon cousin', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'trois', tag: 'determinant' },
                  { text: 'longues', tag: 'adjectif' },
                  { text: 'journées', tag: 'nom' },
                  { text: 'de pluie', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'une', tag: 'determinant' },
                  { text: 'machine', tag: 'nom' },
                  { text: 'à coudre', tag: 'complement-du-nom' },
                  { text: 'ancienne', tag: 'adjectif' },
                ],
              },
              {
                tokens: [
                  { text: 'ce', tag: 'determinant' },
                  { text: 'grand', tag: 'adjectif' },
                  { text: 'arbre', tag: 'nom' },
                  { text: 'sans feuilles', tag: 'complement-du-nom' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Trois étiquettes donnent une nature : déterminant, nom, adjectif. La quatrième est une fonction. Ici, chaque adjectif est épithète du nom.',
            es: 'Tres etiquetas dan una clase: determinante, sustantivo, adjetivo. La cuarta es una función. Aquí, cada adjetivo es epíteto del sustantivo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-epithete',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Les longues pirogues glissaient sur l’eau », quelle est la fonction de « longues » ?',
              es: 'En « Les longues pirogues glissaient sur l’eau », ¿cuál es la función de « longues »?',
            },
            options: [
              {
                id: 'attribut',
                text: { fr: 'attribut du sujet', es: 'atributo del sujeto' },
              },
              {
                id: 'epithete',
                text: {
                  fr: 'épithète du nom « pirogues »',
                  es: 'epíteto del sustantivo « pirogues »',
                },
              },
              {
                id: 'cdn',
                text: {
                  fr: 'complément du nom « pirogues »',
                  es: 'complemento del nombre « pirogues »',
                },
              },
            ],
            answer: 'epithete',
            hint: {
              fr: 'Y a-t-il un verbe d’état entre l’adjectif et le nom ?',
              es: '¿Hay un verbo de estado entre el adjetivo y el sustantivo?',
            },
            explanation: {
              fr: '« Longues » est placé à côté du nom « pirogues », sans verbe d’état entre eux : il est épithète. Il serait attribut dans *Les pirogues étaient longues*.',
              es: '« Longues » está junto al sustantivo « pirogues », sin verbo de estado entre ellos: es epíteto. Sería atributo en *Les pirogues étaient longues*.',
            },
          },
        },
      ],
    },
    {
      id: 'analyser-pas-a-pas',
      title: {
        fr: 'Analyser une phrase pas à pas',
        es: 'Analizar una oración paso a paso',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Devant une phrase longue, garde toujours le même ordre. Tu évites ainsi de donner une fonction au hasard.',
            es: 'Ante una oración larga, sigue siempre el mismo orden. Así evitas dar una función al azar.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une phrase, cinq étapes',
            es: 'Una oración, cinco pasos',
          },
          steps: [
            {
              text: {
                fr: '*Le soir, la vieille pêcheuse raconte des légendes aux enfants du village.* Cherche d’abord le **verbe conjugué** : « raconte ».',
                es: '*Le soir, la vieille pêcheuse raconte des légendes aux enfants du village.* Busca primero el **verbo conjugado**: « raconte ».',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le soir,' },
                  { text: 'la vieille pêcheuse' },
                  { text: 'raconte', tag: 'verbe' },
                  { text: 'des légendes' },
                  { text: 'aux enfants du village.' },
                ],
              },
            },
            {
              text: {
                fr: 'Trouve le **sujet** : *C’est la vieille pêcheuse qui raconte.*',
                es: 'Encuentra el **sujeto**: *C’est la vieille pêcheuse qui raconte.*',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le soir,' },
                  { text: 'la vieille pêcheuse', tag: 'sujet' },
                  { text: 'raconte', tag: 'verbe' },
                  { text: 'des légendes' },
                  { text: 'aux enfants du village.' },
                ],
              },
            },
            {
              text: {
                fr: '« Raconter » est une action, pas un verbe d’état : il n’y a pas d’attribut. Cherche les **compléments d’objet**. Elle raconte quoi ? « Des légendes » : COD. À qui ? « Aux enfants du village » : COI.',
                es: '« Raconter » es una acción, no un verbo de estado: no hay atributo. Busca los **complementos de objeto**. ¿Qué cuenta? « Des légendes »: COD. ¿A quién? « Aux enfants du village »: COI.',
              },
            },
            {
              text: {
                fr: 'Le groupe qui reste se supprime et se déplace : « le soir » est un **complément circonstanciel** de temps.',
                es: 'El grupo que queda se puede suprimir y mover: « le soir » es un **complemento circunstancial** de tiempo.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le soir,', tag: 'cc-temps' },
                  { text: 'la vieille pêcheuse', tag: 'sujet' },
                  { text: 'raconte', tag: 'verbe' },
                  { text: 'des légendes', tag: 'cod' },
                  { text: 'aux enfants du village.', tag: 'coi' },
                ],
              },
            },
            {
              text: {
                fr: 'Entre enfin dans les groupes nominaux. « Vieille » est épithète du nom « pêcheuse ». « Du village » est complément du nom « enfants ».',
                es: 'Entra por último en los grupos nominales. « Vieille » es epíteto del sustantivo « pêcheuse ». « Du village » es complemento del nombre « enfants ».',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Donne sa fonction à chaque groupe',
            es: 'Dale su función a cada grupo',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'cod', 'coi', 'attribut', 'cc'],
            sentences: [
              {
                tokens: [
                  { text: 'La boulangère', tag: 'sujet' },
                  { text: 'vend', tag: 'verbe' },
                  { text: 'des galettes', tag: 'cod' },
                  { text: 'au marché.', tag: 'cc' },
                ],
              },
              {
                tokens: [
                  { text: 'Ce matin,', tag: 'cc' },
                  { text: 'le fleuve', tag: 'sujet' },
                  { text: 'semble', tag: 'verbe' },
                  { text: 'calme.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Yuki', tag: 'sujet' },
                  { text: 'écrit', tag: 'verbe' },
                  { text: 'une lettre', tag: 'cod' },
                  { text: 'à sa correspondante.', tag: 'coi' },
                ],
              },
              {
                tokens: [
                  { text: 'Les élèves', tag: 'sujet' },
                  { text: 'parlent', tag: 'verbe' },
                  { text: 'de leur voyage', tag: 'coi' },
                  { text: 'avec enthousiasme.', tag: 'cc' },
                ],
              },
              {
                tokens: [
                  { text: 'Depuis hier,', tag: 'cc' },
                  { text: 'mon frère', tag: 'sujet' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'malade.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Chaque soir,', tag: 'cc' },
                  { text: 'il', tag: 'sujet' },
                  { text: 'leur', tag: 'coi' },
                  { text: 'raconte', tag: 'verbe' },
                  { text: 'une histoire.', tag: 'cod' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Commence par le verbe, puis le sujet. Aide-toi des tests : supprimer, déplacer, remplacer par un pronom.',
            es: 'Empieza por el verbo y luego el sujeto. Usa las pruebas: suprimir, mover, reemplazar por un pronombre.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La **nature** d’un mot ne change pas ; sa **fonction** dépend de la phrase où il se trouve.',
      es: 'La **clase** de una palabra no cambia; su **función** depende de la oración donde está.',
    },
    {
      fr: 'Le **COD** complète le verbe sans préposition (le, la, les). Le **COI** le complète avec « à » ou « de » (lui, leur, en, y).',
      es: 'El **COD** completa el verbo sin preposición (le, la, les). El **COI** lo completa con « à » o « de » (lui, leur, en, y).',
    },
    {
      fr: 'Après un **verbe d’état**, le mot qui parle du sujet est **attribut du sujet** et s’accorde avec lui.',
      es: 'Después de un **verbo de estado**, la palabra que habla del sujeto es **atributo del sujeto** y concuerda con él.',
    },
    {
      fr: 'Un **complément circonstanciel** se supprime et se déplace. Il précise le temps, le lieu, la manière ou la cause.',
      es: 'Un **complemento circunstancial** se puede suprimir y mover. Precisa el tiempo, el lugar, el modo o la causa.',
    },
    {
      fr: 'Dans un groupe nominal, l’adjectif placé à côté du nom est **épithète** ; le groupe introduit par une préposition est **complément du nom**.',
      es: 'En un grupo nominal, el adjetivo colocado junto al sustantivo es **epíteto**; el grupo introducido por una preposición es **complemento del nombre**.',
    },
  ],
  terms: [
    {
      term: { fr: 'fonction', es: 'fonction (función)' },
      definition: {
        fr: 'Le rôle d’un mot ou d’un groupe dans une phrase : sujet, COD, attribut.',
        es: 'El papel de una palabra o de un grupo en una oración: sujeto, COD, atributo.',
      },
    },
    {
      term: {
        fr: 'COD (complément d’objet direct)',
        es: 'COD (complément d’objet direct, objeto directo)',
      },
      definition: {
        fr: 'Le complément relié au verbe sans préposition : *Elle lit un roman.*',
        es: 'El complemento unido al verbo sin preposición: *Elle lit un roman.*',
      },
    },
    {
      term: {
        fr: 'COI (complément d’objet indirect)',
        es: 'COI (complément d’objet indirect, objeto indirecto)',
      },
      definition: {
        fr: 'Le complément relié au verbe par « à » ou « de » : *Elle parle à son frère.*',
        es: 'El complemento unido al verbo por « à » o « de »: *Elle parle à son frère.*',
      },
    },
    {
      term: { fr: 'verbe d’état', es: 'verbe d’état (verbo de estado)' },
      definition: {
        fr: 'Un verbe qui relie le sujet à ce qu’il est : être, sembler, devenir, rester.',
        es: 'Un verbo que une el sujeto con lo que es: être, sembler, devenir, rester.',
      },
    },
    {
      term: {
        fr: 'attribut du sujet',
        es: 'attribut du sujet (atributo del sujeto)',
      },
      definition: {
        fr: 'Le mot qui, après un verbe d’état, dit comment est le sujet ou ce qu’il est.',
        es: 'La palabra que, después de un verbo de estado, dice cómo es el sujeto o qué es.',
      },
    },
    {
      term: {
        fr: 'complément circonstanciel',
        es: 'complément circonstanciel (complemento circunstancial)',
      },
      definition: {
        fr: 'Un groupe qui dit quand, où, comment ou pourquoi, et qu’on peut supprimer ou déplacer.',
        es: 'Un grupo que dice cuándo, dónde, cómo o por qué, y que se puede suprimir o mover.',
      },
    },
    {
      term: { fr: 'épithète', es: 'épithète (epíteto)' },
      definition: {
        fr: 'L’adjectif placé juste à côté du nom qu’il précise : *une vieille barque*.',
        es: 'El adjetivo colocado justo al lado del sustantivo que precisa: *une vieille barque*.',
      },
    },
    {
      term: {
        fr: 'complément du nom',
        es: 'complément du nom (complemento del nombre)',
      },
      definition: {
        fr: 'Un groupe introduit par une préposition qui précise un nom : *une barque en bois*.',
        es: 'Un grupo introducido por una preposición que precisa un sustantivo: *une barque en bois*.',
      },
    },
  ],
  practice: [
    {
      id: 'nature-ou-fonction',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mot de grammaire : désigne-t-il une nature ou une fonction ?',
        es: 'Clasifica cada palabra de gramática: ¿designa una clase o una función?',
      },
      categories: [
        { id: 'nature', label: { fr: 'Nature', es: 'Clase de palabra' } },
        { id: 'fonction', label: { fr: 'Fonction', es: 'Función' } },
      ],
      items: [
        {
          id: 'nom',
          text: { fr: 'nom', es: 'sustantivo' },
          category: 'nature',
        },
        {
          id: 'sujet',
          text: { fr: 'sujet', es: 'sujeto' },
          category: 'fonction',
        },
        {
          id: 'adjectif',
          text: { fr: 'adjectif', es: 'adjetivo' },
          category: 'nature',
        },
        { id: 'cod', text: 'COD', category: 'fonction' },
        { id: 'verbe', text: { fr: 'verbe', es: 'verbo' }, category: 'nature' },
        {
          id: 'attribut',
          text: { fr: 'attribut du sujet', es: 'atributo del sujeto' },
          category: 'fonction',
        },
        {
          id: 'preposition',
          text: { fr: 'préposition', es: 'preposición' },
          category: 'nature',
        },
        {
          id: 'cdn',
          text: { fr: 'complément du nom', es: 'complemento del nombre' },
          category: 'fonction',
        },
      ],
      hint: {
        fr: 'Une nature se lit dans le dictionnaire. Une fonction ne se voit que dans une phrase.',
        es: 'Una clase se lee en el diccionario. Una función solo se ve dentro de una oración.',
      },
      explanation: {
        fr: 'Nom, adjectif, verbe et préposition disent ce qu’est un mot. Sujet, COD, attribut du sujet et complément du nom disent le rôle qu’il joue.',
        es: 'Sustantivo, adjetivo, verbo y preposición dicen qué es una palabra. Sujeto, COD, atributo del sujeto y complemento del nombre dicen el papel que cumple.',
      },
    },
    {
      id: 'sujet-inverse',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le sujet du verbe « brillent » dans « Au-dessus du lac brillent mille étoiles » ?',
        es: '¿Cuál es el sujeto del verbo « brillent » en « Au-dessus du lac brillent mille étoiles »?',
      },
      options: [
        { id: 'au-dessus', text: 'Au-dessus du lac' },
        { id: 'lac', text: 'le lac' },
        { id: 'etoiles', text: 'mille étoiles' },
      ],
      answer: 'etoiles',
      hint: {
        fr: 'Encadre avec « ce sont … qui ».',
        es: 'Enciérralo entre « ce sont … qui ».',
      },
      explanation: {
        fr: '*Ce sont mille étoiles qui brillent.* Le sujet est placé après le verbe. « Au-dessus du lac » est un CC de lieu.',
        es: '*Ce sont mille étoiles qui brillent.* El sujeto va después del verbo. « Au-dessus du lac » es un CC de lugar.',
      },
    },
    {
      id: 'cod-ou-coi',
      kind: 'classify',
      prompt: {
        fr: 'Quelle est la fonction du groupe entre crochets ?',
        es: '¿Cuál es la función del grupo entre corchetes?',
      },
      categories: [
        { id: 'cod', label: 'COD' },
        { id: 'coi', label: 'COI' },
      ],
      items: [
        { id: 'mange', text: 'Elle mange [des mangues].', category: 'cod' },
        { id: 'parle', text: 'Elle parle [des mangues].', category: 'coi' },
        {
          id: 'ressemble',
          text: 'Tu ressembles [à ton père].',
          category: 'coi',
        },
        { id: 'attend', text: 'Nous attendons [le bus].', category: 'cod' },
        { id: 'reponds', text: 'Je [lui] réponds.', category: 'coi' },
        { id: 'connais', text: 'Tu [les] connais.', category: 'cod' },
      ],
      hint: {
        fr: 'Pose la question après le verbe : « quoi ? », ou bien « à quoi ? », « de quoi ? ».',
        es: 'Haz la pregunta después del verbo: « quoi ? », o bien « à quoi ? », « de quoi ? ».',
      },
      explanation: {
        fr: '« Manger », « attendre » et « connaître » se construisent sans préposition : COD. « Parler de », « ressembler à » et « répondre à » demandent une préposition : COI.',
        es: '« Manger », « attendre » y « connaître » se construyen sin preposición: COD. « Parler de », « ressembler à » y « répondre à » piden una preposición: COI.',
      },
    },
    {
      id: 'pronoms-objet',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le pronom qui convient.',
        es: 'Completa con el pronombre adecuado.',
      },
      text: 'Sofia voit ses amies : elle {1} salue. Elle pense à son oncle : elle {2} écrit une carte. Elle a fini son dessin : elle {3} montre à sa mère.',
      gaps: [
        { id: '1', options: ['les', 'leur', 'lui'], answer: 0 },
        { id: '2', options: ['le', 'lui', 'leur'], answer: 1 },
        { id: '3', options: ['le', 'lui', 'la'], answer: 0 },
      ],
      hint: {
        fr: 'Pour chaque verbe, demande-toi s’il se construit avec « à ».',
        es: 'Para cada verbo, pregúntate si se construye con « à ».',
      },
      explanation: {
        fr: 'On salue quelqu’un : COD, « les ». On écrit à quelqu’un : COI, « lui ». On montre quelque chose : COD, et « son dessin » est masculin, donc « le ».',
        es: 'Se dice « saluer quelqu’un »: COD, « les ». Se dice « écrire à quelqu’un »: COI, « lui ». Se dice « montrer quelque chose »: COD, y « son dessin » es masculino, por eso « le ».',
      },
    },
    {
      id: 'verbes-d-etat',
      kind: 'multi',
      prompt: {
        fr: 'Quels verbes sont des verbes d’état ?',
        es: '¿Qué verbos son verbos de estado?',
      },
      options: [
        { id: 'sembler', text: 'sembler' },
        { id: 'regarder', text: 'regarder' },
        { id: 'devenir', text: 'devenir' },
        { id: 'manger', text: 'manger' },
        { id: 'rester', text: 'rester' },
        { id: 'prendre', text: 'prendre' },
      ],
      answers: ['sembler', 'devenir', 'rester'],
      hint: {
        fr: 'Fais une phrase courte avec chaque verbe, puis essaie de le remplacer par « être ».',
        es: 'Haz una oración corta con cada verbo y luego intenta reemplazarlo por « être ».',
      },
      explanation: {
        fr: '« Sembler », « devenir » et « rester » relient le sujet à un attribut : *Il semble content, il devient grand, il reste calme.* Les trois autres expriment une action.',
        es: '« Sembler », « devenir » y « rester » unen el sujeto con un atributo: *Il semble content, il devient grand, il reste calme.* Los otros tres expresan una acción.',
      },
    },
    {
      id: 'attribut-parmi-trois',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle phrase le groupe entre crochets est-il attribut du sujet ?',
        es: '¿En qué oración el grupo entre corchetes es atributo del sujeto?',
      },
      options: [
        { id: 'appelle', text: 'Mon voisin appelle [le boulanger].' },
        { id: 'est', text: 'Mon voisin est [boulanger].' },
        { id: 'parle', text: 'Mon voisin parle [au boulanger].' },
      ],
      answer: 'est',
      hint: {
        fr: 'Cherche la phrase où le voisin et le boulanger sont la même personne.',
        es: 'Busca la oración donde el vecino y el panadero son la misma persona.',
      },
      explanation: {
        fr: 'Avec le verbe d’état « est », « boulanger » dit ce qu’est le voisin : attribut du sujet. Avec « appelle », le boulanger est une autre personne : COD. Avec « parle au », c’est un COI.',
        es: 'Con el verbo de estado « est », « boulanger » dice qué es el vecino: atributo del sujeto. Con « appelle », el panadero es otra persona: COD. Con « parle au », es un COI.',
      },
    },
    {
      id: 'circonstances',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque complément circonstanciel à ce qu’il précise.',
        es: 'Une cada complemento circunstancial con lo que precisa.',
      },
      pairs: [
        {
          id: 'temps',
          left: 'pendant la récréation',
          right: { fr: 'le temps (quand ?)', es: 'el tiempo (¿cuándo?)' },
        },
        {
          id: 'lieu',
          left: 'près du pont',
          right: { fr: 'le lieu (où ?)', es: 'el lugar (¿dónde?)' },
        },
        {
          id: 'maniere',
          left: 'en silence',
          right: { fr: 'la manière (comment ?)', es: 'el modo (¿cómo?)' },
        },
        {
          id: 'cause',
          left: 'à cause du vent',
          right: { fr: 'la cause (pourquoi ?)', es: 'la causa (¿por qué?)' },
        },
      ],
      hint: {
        fr: 'Place chaque groupe dans la phrase « Les élèves sont rentrés… » et pose la question.',
        es: 'Coloca cada grupo en la oración « Les élèves sont rentrés… » y haz la pregunta.',
      },
      explanation: {
        fr: '« Pendant la récréation » répond à « quand ? », « près du pont » à « où ? », « en silence » à « comment ? » et « à cause du vent » à « pourquoi ? ».',
        es: '« Pendant la récréation » responde a « ¿cuándo? », « près du pont » a « ¿dónde? », « en silence » a « ¿cómo? » y « à cause du vent » a « ¿por qué? ».',
      },
    },
    {
      id: 'coi-ou-cc',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Nous dormirons chez ma tante », le groupe « chez ma tante » est un COI.',
        es: 'En « Nous dormirons chez ma tante », el grupo « chez ma tante » es un COI.',
      },
      answer: false,
      hint: {
        fr: 'Essaie de supprimer ce groupe, puis de le déplacer au début.',
        es: 'Intenta suprimir ese grupo y luego moverlo al principio.',
      },
      explanation: {
        fr: 'Faux. *Nous dormirons* tient debout, et *Chez ma tante, nous dormirons* se dit. Le groupe se supprime et se déplace : c’est un CC de lieu.',
        es: 'Falso. *Nous dormirons* se sostiene sola, y *Chez ma tante, nous dormirons* se puede decir. El grupo se suprime y se mueve: es un CC de lugar.',
      },
    },
    {
      id: 'ordre-des-fonctions',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Construis la phrase dans cet ordre : sujet, verbe, COD, COI, complément circonstanciel.',
        es: 'Construye la oración en este orden: sujeto, verbo, COD, COI, complemento circunstancial.',
      },
      items: [
        { id: 'sujet', text: 'Le gardien' },
        { id: 'verbe', text: 'lance' },
        { id: 'cod', text: 'le ballon' },
        { id: 'coi', text: 'à son coéquipier' },
        { id: 'cc', text: 'sans hésiter.' },
      ],
      hint: {
        fr: 'Le COI commence par une préposition. Le CC est le groupe qu’on peut enlever.',
        es: 'El COI empieza por una preposición. El CC es el grupo que se puede quitar.',
      },
      explanation: {
        fr: '*Le gardien lance le ballon à son coéquipier sans hésiter.* Il lance quoi ? « Le ballon » (COD). À qui ? « À son coéquipier » (COI). « Sans hésiter » dit comment : CC de manière.',
        es: '*Le gardien lance le ballon à son coéquipier sans hésiter.* ¿Qué lanza? « Le ballon » (COD). ¿A quién? « À son coéquipier » (COI). « Sans hésiter » dice cómo: CC de modo.',
      },
    },
    {
      id: 'epithete-et-attribut',
      kind: 'choice',
      prompt: {
        fr: 'Dans « La rivière profonde restait silencieuse », quelles sont les fonctions des deux adjectifs ?',
        es: 'En « La rivière profonde restait silencieuse », ¿cuáles son las funciones de los dos adjetivos?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: '« profonde » : épithète ; « silencieuse » : attribut du sujet',
            es: '« profonde »: epíteto; « silencieuse »: atributo del sujeto',
          },
        },
        {
          id: 'b',
          text: {
            fr: '« profonde » : attribut du sujet ; « silencieuse » : épithète',
            es: '« profonde »: atributo del sujeto; « silencieuse »: epíteto',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Les deux sont épithètes.',
            es: 'Los dos son epítetos.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Les deux sont attributs du sujet.',
            es: 'Los dos son atributos del sujeto.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Repère le verbe d’état. Quel adjectif est avant lui, collé au nom ?',
        es: 'Localiza el verbo de estado. ¿Qué adjetivo está antes, pegado al sustantivo?',
      },
      explanation: {
        fr: '« Profonde » est à côté du nom « rivière » : épithète. « Silencieuse » vient après le verbe d’état « restait » et parle de la rivière : attribut du sujet.',
        es: '« Profonde » está junto al sustantivo « rivière »: epíteto. « Silencieuse » va después del verbo de estado « restait » y habla del río: atributo del sujeto.',
      },
    },
    {
      id: 'enrichir-la-phrase',
      kind: 'choice',
      prompt: {
        fr: 'Tu veux enrichir « Le chien aboie » avec un complément du nom et un CC de temps. Quelle phrase choisis-tu ?',
        es: 'Quieres enriquecer « Le chien aboie » con un complemento del nombre y un CC de tiempo. ¿Qué oración eliges?',
      },
      options: [
        { id: 'a', text: 'Le chien du voisin aboie chaque nuit.' },
        { id: 'b', text: 'Le gros chien aboie très fort.' },
        { id: 'c', text: 'Le chien aboie devant la porte.' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le complément du nom commence par une préposition et précise « chien ». Le CC de temps répond à « quand ? ».',
        es: 'El complemento del nombre empieza por una preposición y precisa « chien ». El CC de tiempo responde a « ¿cuándo? ».',
      },
      explanation: {
        fr: '« Du voisin » complète le nom « chien » et « chaque nuit » dit quand. Dans la phrase b, « gros » est une épithète et « très fort » un CC de manière. Dans la phrase c, « devant la porte » est un CC de lieu.',
        es: '« Du voisin » completa el sustantivo « chien » y « chaque nuit » dice cuándo. En la oración b, « gros » es un epíteto y « très fort » un CC de modo. En la oración c, « devant la porte » es un CC de lugar.',
      },
    },
    {
      id: 'erreur-de-tiago',
      kind: 'choice',
      prompt: {
        fr: 'Tiago écrit : « Les joueurs fatigués semblent contents. » Son amie affirme que « contents » est un COD, parce qu’il répond à « quoi ? ». Que lui réponds-tu ?',
        es: 'Tiago escribe: « Les joueurs fatigués semblent contents. » Su amiga afirma que « contents » es un COD, porque responde a « quoi ? ». ¿Qué le respondes?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Elle a raison : tout ce qui répond à « quoi ? » est un COD.',
            es: 'Tiene razón: todo lo que responde a « quoi ? » es un COD.',
          },
        },
        {
          id: 'b',
          text: {
            fr: '« Semblent » est un verbe d’état : « contents » est attribut du sujet.',
            es: '« Semblent » es un verbo de estado: « contents » es atributo del sujeto.',
          },
        },
        {
          id: 'c',
          text: {
            fr: '« Contents » est épithète, comme tous les adjectifs.',
            es: '« Contents » es epíteto, como todos los adjetivos.',
          },
        },
      ],
      answer: 'b',
      hint: {
        fr: 'Commence par le verbe. Peut-on le remplacer par « sont » ?',
        es: 'Empieza por el verbo. ¿Se puede reemplazar por « sont »?',
      },
      explanation: {
        fr: '*Les joueurs fatigués sont contents* garde le sens : « semblent » est un verbe d’état. « Contents » parle des joueurs et s’accorde avec eux, c’est l’attribut du sujet. Dans la même phrase, « fatigués » est épithète.',
        es: '*Les joueurs fatigués sont contents* conserva el sentido: « semblent » es un verbo de estado. « Contents » habla de los jugadores y concuerda con ellos, es el atributo del sujeto. En la misma oración, « fatigués » es epíteto.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-nature-fonction',
      kind: 'truefalse',
      prompt: {
        fr: 'Le groupe « la pluie » a la même fonction dans toutes les phrases.',
        es: 'El grupo « la pluie » tiene la misma función en todas las oraciones.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Sa nature, groupe nominal, ne change pas. Sa fonction change : sujet dans *La pluie tombe*, COD dans *J’écoute la pluie*.',
        es: 'Falso. Su clase, grupo nominal, no cambia. Su función cambia: sujeto en *La pluie tombe*, COD en *J’écoute la pluie*.',
      },
    },
    {
      id: 'quiz-pronom-cod',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Farid les invite samedi », quelle est la fonction de « les » ?',
        es: 'En « Farid les invite samedi », ¿cuál es la función de « les »?',
      },
      options: [
        { id: 'sujet', text: { fr: 'sujet', es: 'sujeto' } },
        { id: 'cod', text: 'COD' },
        { id: 'coi', text: 'COI' },
        {
          id: 'det',
          text: {
            fr: 'aucune : c’est un déterminant',
            es: 'ninguna: es un determinante',
          },
        },
      ],
      answer: 'cod',
      explanation: {
        fr: 'On invite quelqu’un, sans préposition. Ici « les » est un pronom placé devant le verbe : il reprend par exemple « ses amis » et il est COD.',
        es: 'Se dice « inviter quelqu’un », sin preposición. Aquí « les » es un pronombre colocado delante del verbo: retoma, por ejemplo, « ses amis » y es COD.',
      },
    },
    {
      id: 'quiz-pronom-coi',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Dans « Hana parle [à ses voisins] », remplace le groupe entre crochets par un pronom. Écris la phrase entière.',
        es: 'En « Hana parle [à ses voisins] », reemplaza el grupo entre corchetes por un pronombre. Escribe la oración entera.',
      },
      answers: ['Hana leur parle'],
      explanation: {
        fr: '« À ses voisins » est un COI au pluriel : le pronom est « leur », placé devant le verbe. *Hana leur parle.*',
        es: '« À ses voisins » es un COI en plural: el pronombre es « leur », colocado delante del verbo. *Hana leur parle.*',
      },
    },
    {
      id: 'quiz-attribut',
      kind: 'multi',
      prompt: {
        fr: 'Dans quelles phrases le groupe entre crochets est-il attribut du sujet ?',
        es: '¿En qué oraciones el grupo entre corchetes es atributo del sujeto?',
      },
      options: [
        { id: 'a', text: 'Cette histoire paraît [incroyable].' },
        { id: 'b', text: 'Le guide montre [le sentier].' },
        { id: 'c', text: 'Ma tante est restée [infirmière].' },
        { id: 'd', text: 'Les enfants ont l’air [fatigués].' },
        { id: 'e', text: 'Paulo prépare [une surprise].' },
      ],
      answers: ['a', 'c', 'd'],
      explanation: {
        fr: '« Paraître », « rester » et « avoir l’air » sont des verbes d’état : le groupe qui suit parle du sujet. « Montrer » et « préparer » sont des actions ; « le sentier » et « une surprise » sont des COD.',
        es: '« Paraître », « rester » y « avoir l’air » son verbos de estado: el grupo que sigue habla del sujeto. « Montrer » y « préparer » son acciones; « le sentier » y « une surprise » son COD.',
      },
    },
    {
      id: 'quiz-circonstances',
      kind: 'cloze',
      prompt: {
        fr: 'Dis ce que précise chaque complément circonstanciel.',
        es: 'Di qué precisa cada complemento circunstancial.',
      },
      text: {
        fr: '« Avant le lever du soleil » précise {1}. « Au bord de la route » précise {2}. « Avec une grande patience » précise {3}.',
        es: '« Avant le lever du soleil » precisa {1}. « Au bord de la route » precisa {2}. « Avec une grande patience » precisa {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'le temps', es: 'el tiempo' },
            { fr: 'le lieu', es: 'el lugar' },
            { fr: 'la manière', es: 'el modo' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'le temps', es: 'el tiempo' },
            { fr: 'le lieu', es: 'el lugar' },
            { fr: 'la manière', es: 'el modo' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'le temps', es: 'el tiempo' },
            { fr: 'le lieu', es: 'el lugar' },
            { fr: 'la manière', es: 'el modo' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'Le premier groupe répond à « quand ? », le deuxième à « où ? », le troisième à « comment ? ».',
        es: 'El primer grupo responde a « ¿cuándo? », el segundo a « ¿dónde? » y el tercero a « ¿cómo? ».',
      },
    },
    {
      id: 'quiz-coi-cc',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle phrase le groupe entre crochets est-il un COI ?',
        es: '¿En qué oración el grupo entre corchetes es un COI?',
      },
      options: [
        { id: 'a', text: 'Nous rentrerons [à la nuit tombée].' },
        { id: 'b', text: 'Le chat dort [à l’ombre].' },
        { id: 'c', text: 'Ce stylo appartient [à Mariam].' },
      ],
      answer: 'c',
      explanation: {
        fr: '« Appartenir à » demande son complément : on ne peut ni le supprimer ni le déplacer, c’est un COI. « À la nuit tombée » (temps) et « à l’ombre » (lieu) se suppriment : ce sont des CC.',
        es: '« Appartenir à » exige su complemento: no se puede suprimir ni mover, es un COI. « À la nuit tombée » (tiempo) y « à l’ombre » (lugar) se pueden suprimir: son CC.',
      },
    },
    {
      id: 'quiz-groupe-nominal',
      kind: 'cloze',
      prompt: {
        fr: 'Observe le groupe nominal « un vieux pont de pierre » et complète.',
        es: 'Observa el grupo nominal « un vieux pont de pierre » y completa.',
      },
      text: {
        fr: '« Vieux » est {1} du nom « pont ». « De pierre » est {2} du nom « pont ».',
        es: '« Vieux » es {1} del sustantivo « pont ». « De pierre » es {2} del sustantivo « pont ».',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'épithète', es: 'epíteto' },
            { fr: 'attribut', es: 'atributo' },
            { fr: 'complément', es: 'complemento' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'épithète', es: 'epíteto' },
            { fr: 'attribut', es: 'atributo' },
            { fr: 'complément', es: 'complemento' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: '« Vieux » est un adjectif placé à côté du nom : épithète. « De pierre » commence par une préposition et précise le nom : complément du nom.',
        es: '« Vieux » es un adjetivo colocado junto al sustantivo: epíteto. « De pierre » empieza por una preposición y precisa el sustantivo: complemento del nombre.',
      },
    },
    {
      id: 'quiz-analyse',
      kind: 'match',
      prompt: {
        fr: 'Dans « Ce soir, Ravi offre un cadeau à sa sœur », relie chaque groupe à sa fonction.',
        es: 'En « Ce soir, Ravi offre un cadeau à sa sœur », une cada grupo con su función.',
      },
      pairs: [
        {
          id: 'cc',
          left: 'Ce soir',
          right: { fr: 'CC de temps', es: 'CC de tiempo' },
        },
        { id: 'sujet', left: 'Ravi', right: { fr: 'sujet', es: 'sujeto' } },
        { id: 'cod', left: 'un cadeau', right: 'COD' },
        { id: 'coi', left: 'à sa sœur', right: 'COI' },
      ],
      explanation: {
        fr: 'C’est Ravi qui offre : sujet. Il offre quoi ? « Un cadeau » : COD. À qui ? « À sa sœur » : COI. « Ce soir » se supprime et se déplace : CC de temps.',
        es: 'Es Ravi quien regala: sujeto. ¿Qué regala? « Un cadeau »: COD. ¿A quién? « À sa sœur »: COI. « Ce soir » se puede suprimir y mover: CC de tiempo.',
      },
    },
  ],
  flashcards: [
    {
      id: 'nature-fonction',
      front: {
        fr: 'Quelle différence entre la nature et la fonction d’un mot ?',
        es: '¿Qué diferencia hay entre la clase y la función de una palabra?',
      },
      back: {
        fr: 'La nature dit ce qu’est le mot (nom, verbe). La fonction dit son rôle dans la phrase (sujet, COD).',
        es: 'La clase dice qué es la palabra (sustantivo, verbo). La función dice su papel en la oración (sujeto, COD).',
      },
    },
    {
      id: 'test-sujet',
      front: {
        fr: 'Comment trouver le sujet d’un verbe ?',
        es: '¿Cómo se encuentra el sujeto de un verbo?',
      },
      back: {
        fr: 'On l’encadre avec « c’est … qui ».',
        es: 'Se encierra entre « c’est … qui ».',
      },
    },
    {
      id: 'reconnaitre-cod',
      front: {
        fr: 'Comment reconnaître un COD ?',
        es: '¿Cómo se reconoce un COD?',
      },
      back: {
        fr: 'Il complète le verbe sans préposition. Ses pronoms : le, la, l’, les.',
        es: 'Completa el verbo sin preposición. Sus pronombres: le, la, l’, les.',
      },
    },
    {
      id: 'reconnaitre-coi',
      front: {
        fr: 'Comment reconnaître un COI ?',
        es: '¿Cómo se reconoce un COI?',
      },
      back: {
        fr: 'Il complète le verbe avec « à » ou « de ». Ses pronoms : lui, leur, en, y.',
        es: 'Completa el verbo con « à » o « de ». Sus pronombres: lui, leur, en, y.',
      },
    },
    {
      id: 'verbes-etat',
      front: {
        fr: 'Cite quatre verbes d’état.',
        es: 'Di cuatro verbos de estado en francés.',
      },
      back: 'être, sembler, devenir, rester',
    },
    {
      id: 'tests-cc',
      front: {
        fr: 'Quels sont les deux tests du complément circonstanciel ?',
        es: '¿Cuáles son las dos pruebas del complemento circunstancial?',
      },
      back: {
        fr: 'On peut le supprimer et le déplacer.',
        es: 'Se puede suprimir y mover.',
      },
    },
    {
      id: 'epithete-attribut',
      front: {
        fr: 'Épithète ou attribut : comment choisir ?',
        es: 'Epíteto o atributo: ¿cómo elegir?',
      },
      back: {
        fr: 'Épithète : l’adjectif est à côté du nom. Attribut : un verbe d’état le relie au sujet.',
        es: 'Epíteto: el adjetivo está junto al sustantivo. Atributo: un verbo de estado lo une al sujeto.',
      },
    },
    {
      id: 'tasse-a-cafe',
      front: {
        fr: 'Dans « une tasse à café », quelle est la fonction de « à café » ?',
        es: 'En « une tasse à café », ¿cuál es la función de « à café »?',
      },
      back: {
        fr: 'Complément du nom « tasse ».',
        es: 'Complemento del nombre « tasse ».',
      },
    },
  ],
}
