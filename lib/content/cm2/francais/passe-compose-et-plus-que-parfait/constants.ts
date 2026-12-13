import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_PASSE_COMPOSE_ET_PLUS_QUE_PARFAIT: Lesson = {
  slug: 'passe-compose-et-plus-que-parfait',
  title: {
    fr: 'Conjuguer avec un auxiliaire : passé composé et plus-que-parfait',
    es: 'Conjugar con un auxiliar: passé composé y plus-que-parfait',
  },
  summary: {
    fr: 'Au passé composé et au plus-que-parfait, le verbe s’écrit en deux mots. Tu vas choisir l’auxiliaire, écrire le participe passé et situer une action passée avant une autre.',
    es: 'En passé composé y en plus-que-parfait, el verbo se escribe en dos palabras. Vas a elegir el auxiliar, escribir el participio pasado y situar una acción pasada antes de otra.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais former le passé composé : auxiliaire au présent + participe passé.',
      es: 'Sé formar el passé composé: auxiliar en presente + participio pasado.',
    },
    {
      fr: 'Je sais écrire le participe passé des verbes fréquents.',
      es: 'Sé escribir el participio pasado de los verbos frecuentes.',
    },
    {
      fr: 'Je sais choisir entre l’auxiliaire être et l’auxiliaire avoir.',
      es: 'Sé elegir entre el auxiliar être y el auxiliar avoir.',
    },
    {
      fr: 'Je sais former le plus-que-parfait et l’employer pour une action plus ancienne qu’une autre.',
      es: 'Sé formar el plus-que-parfait y usarlo para una acción más antigua que otra.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'deux-mots-pour-un-verbe',
      title: {
        fr: 'Écrire un verbe en deux mots',
        es: 'Escribir un verbo en dos palabras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le soir, Tomás raconte sa journée : « J’ai joué au foot. Nous avons gagné. Je suis rentré à cinq heures. » Tout est fini au moment où il parle. Ses verbes sont au **passé composé**.\n\nChaque verbe s’écrit en deux mots. Le premier est l’**auxiliaire** : avoir ou être, conjugué au présent. Le second est le **participe passé** du verbe : joué, gagné, rentré.',
            es: 'Por la noche, Tomás cuenta su día: « J’ai joué au foot. Nous avons gagné. Je suis rentré à cinq heures. » Todo está terminado en el momento en que habla. Sus verbos están en *passé composé*.\n\nCada verbo se escribe en dos palabras. La primera es el *auxiliaire* (**auxiliar**): avoir o être, conjugado en presente. La segunda es el *participe passé* (**participio pasado**) del verbo: joué, gagné, rentré.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le verbe jouer au passé composé',
            es: 'El verbo jouer en passé composé',
          },
          headers: [
            { fr: 'Sujet', es: 'Sujeto' },
            {
              fr: 'Auxiliaire avoir au présent',
              es: 'Auxiliar avoir en presente',
            },
            { fr: 'Participe passé', es: 'Participio pasado' },
          ],
          rows: [
            ['j’', 'ai', 'joué'],
            ['tu', 'as', 'joué'],
            ['il, elle, on', 'a', 'joué'],
            ['nous', 'avons', 'joué'],
            ['vous', 'avez', 'joué'],
            ['ils, elles', 'ont', 'joué'],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Le temps du passé quand on parle',
            es: 'El tiempo del pasado cuando se habla',
          },
          body: {
            fr: 'Quand tu racontes à voix haute ce qui est arrivé, tu emploies le passé composé. Dans les contes et les romans, le passé simple prend souvent sa place : « j’ai joué » devient « il joua ».\n\nSi tu parles espagnol, « j’ai joué » ressemble à « he jugado », mais on l’emploie comme « jugué ».',
            es: 'Cuando cuentas en voz alta lo que pasó, en francés usas el *passé composé*. En los cuentos y las novelas, el *passé simple* suele ocupar su lugar: « j’ai joué » pasa a « il joua ».\n\nPor su forma, « j’ai joué » se parece a « he jugado ». Pero en el francés de todos los días se usa como « jugué »: « Hier, j’ai joué au foot » quiere decir « Ayer jugué fútbol ».',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'La négation entoure l’auxiliaire',
            es: 'La negación rodea al auxiliar',
          },
          body: {
            fr: 'À la forme négative, « ne » et « pas » se placent autour de l’auxiliaire. Le participe passé vient après : je n’ai pas joué, elle n’est pas rentrée, nous n’avons jamais vu la mer.',
            es: 'En la forma negativa, « ne » y « pas » se colocan alrededor del auxiliar. El participio pasado va después: je n’ai pas joué, elle n’est pas rentrée, nous n’avons jamais vu la mer.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-auxiliaire',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Nous avons gagné le match », quel mot est l’auxiliaire ?',
              es: 'En « Nous avons gagné le match », ¿qué palabra es el auxiliar?',
            },
            options: [
              { id: 'a', text: 'nous' },
              { id: 'b', text: 'avons' },
              { id: 'c', text: 'gagné' },
              { id: 'd', text: 'match' },
            ],
            answer: 'b',
            hint: {
              fr: 'L’auxiliaire est avoir ou être, conjugué au présent.',
              es: 'El auxiliar es avoir o être, conjugado en presente.',
            },
            explanation: {
              fr: '« Avons » est l’auxiliaire avoir au présent. « Gagné » est le participe passé du verbe gagner.',
              es: '« Avons » es el auxiliar avoir en presente. « Gagné » es el participio pasado del verbo gagner.',
            },
          },
        },
      ],
    },
    {
      id: 'participes-passes',
      title: {
        fr: 'Écrire le participe passé',
        es: 'Escribir el participio pasado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le participe passé des verbes en -er finit par **-é**. Celui des verbes comme « finir » finit par **-i**. Pour les verbes du 3e groupe, il n’y a pas de règle unique : apprends les plus fréquents par cœur.',
            es: 'El participio pasado de los verbos en -er termina en **-é**. El de los verbos como « finir » termina en **-i**. Para los verbos del 3.er grupo no hay una regla única: aprende de memoria los más frecuentes.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Dix participes passés à connaître',
            es: 'Diez participios pasados que hay que conocer',
          },
          headers: [
            { fr: 'Infinitif', es: 'Infinitivo' },
            { fr: 'Participe passé', es: 'Participio pasado' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            ['chanter', 'chanté', 'j’ai chanté'],
            ['finir', 'fini', 'tu as fini'],
            ['être', 'été', 'il a été'],
            ['avoir', 'eu', 'elle a eu'],
            ['faire', 'fait', 'nous avons fait'],
            ['dire', 'dit', 'vous avez dit'],
            ['prendre', 'pris', 'ils ont pris'],
            ['voir', 'vu', 'j’ai vu'],
            ['pouvoir', 'pu', 'tu as pu'],
            ['vouloir', 'voulu', 'elle a voulu'],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Entendre la lettre finale',
            es: 'Oír la letra final',
          },
          body: {
            fr: 'Pour savoir si un participe passé finit par une lettre qu’on n’entend pas, mets-le au féminin. Pris, prise : il finit par s. Fait, faite : il finit par t. Fini, finie : aucune lettre cachée.',
            es: 'Para saber si un participio pasado termina en una letra que no se oye, ponlo en femenino. Pris, prise: termina en s. Fait, faite: termina en t. Fini, finie: ninguna letra escondida.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Choisir entre -é et -er',
            es: 'Elegir entre -é y -er',
          },
          steps: [
            {
              text: {
                fr: 'La phrase à écrire : « Elle a (ranger) ses livres. » À l’oral, « rangé » et « ranger » sont pareils. Il faut un test.',
                es: 'La frase que hay que escribir: « Elle a (ranger) ses livres. » Al hablar, « rangé » y « ranger » suenan igual. Hace falta una prueba.',
              },
            },
            {
              text: {
                fr: 'Je remplace le verbe par « prendre ». Son infinitif et son participe passé ne se ressemblent pas : prendre, pris.',
                es: 'Reemplazo el verbo por « prendre ». Su infinitivo y su participio pasado no se parecen: prendre, pris.',
              },
            },
            {
              text: {
                fr: '« Elle a pris ses livres » se dit. « Elle a prendre ses livres » ne se dit pas. Il faut donc un participe passé.',
                es: '« Elle a pris ses livres » se puede decir. « Elle a prendre ses livres » no se puede decir. Entonces hace falta un participio pasado.',
              },
            },
            {
              text: {
                fr: 'J’écris **-é** : « Elle a rangé ses livres. » Après l’auxiliaire avoir ou être, c’est toujours le participe passé.',
                es: 'Escribo **-é**: « Elle a rangé ses livres. » Después del auxiliar avoir o être, siempre va el participio pasado.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Conjugue au passé composé avec avoir',
            es: 'Conjuga en passé composé con avoir',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'jouer',
              'finir',
              'être',
              'avoir',
              'faire',
              'dire',
              'prendre',
              'voir',
            ],
            tenses: ['passe-compose'],
          },
          caption: {
            fr: 'L’auxiliaire change à chaque ligne. Le participe passé, lui, reste le même.',
            es: 'El auxiliar cambia en cada línea. El participio pasado, en cambio, se queda igual.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-e-ou-er',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne écriture.',
              es: 'Elige la escritura correcta.',
            },
            text: 'Karim a {1} le riz. Il va le {2} avec sa sœur.',
            gaps: [
              { id: '1', options: ['préparé', 'préparer'], answer: 0 },
              { id: '2', options: ['mangé', 'manger'], answer: 1 },
            ],
            hint: {
              fr: 'Remplace chaque verbe par « pris » ou « prendre ».',
              es: 'Reemplaza cada verbo por « pris » o « prendre ».',
            },
            explanation: {
              fr: '« Karim a pris le riz » : participe passé, donc « préparé ». « Il va le prendre » : infinitif, donc « manger ».',
              es: '« Karim a pris le riz »: participio pasado, entonces « préparé ». « Il va le prendre »: infinitivo, entonces « manger ».',
            },
          },
        },
      ],
    },
    {
      id: 'etre-ou-avoir',
      title: {
        fr: 'Choisir l’auxiliaire : être ou avoir',
        es: 'Elegir el auxiliar: être o avoir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La plupart des verbes forment leur passé composé avec **avoir**. Une petite famille de verbes prend **être**. Beaucoup disent un déplacement ou un changement d’état.',
            es: 'La mayoría de los verbos forman su *passé composé* con **avoir**. Una pequeña familia de verbos lleva **être**. Muchos expresan un desplazamiento o un cambio de estado.',
          },
        },
        {
          kind: 'list',
          items: [
            'aller, venir, arriver, partir',
            'entrer, sortir, monter, descendre',
            'tomber, rester, naître, mourir',
            {
              fr: 'les verbes formés sur eux : revenir, devenir, rentrer',
              es: 'los verbos formados a partir de ellos: revenir, devenir, rentrer',
            },
            {
              fr: 'les verbes qui se conjuguent avec « se », comme se lever : je me suis levé tôt',
              es: 'los verbos que se conjugan con « se », como se lever: je me suis levé tôt',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le verbe venir au passé composé',
            es: 'El verbo venir en passé composé',
          },
          headers: [
            { fr: 'Sujet', es: 'Sujeto' },
            { fr: 'Sujet masculin', es: 'Sujeto masculino' },
            { fr: 'Sujet féminin', es: 'Sujeto femenino' },
          ],
          rows: [
            ['je', 'suis venu', 'suis venue'],
            ['tu', 'es venu', 'es venue'],
            ['il, elle', 'est venu', 'est venue'],
            ['nous', 'sommes venus', 'sommes venues'],
            ['vous', 'êtes venus', 'êtes venues'],
            ['ils, elles', 'sont venus', 'sont venues'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Avec être, le participe passé s’accorde avec le sujet, comme un adjectif : -e au féminin, -s au pluriel. Avec avoir, il ne s’accorde pas avec le sujet : elles ont joué.',
            es: 'Con être, el participio pasado concuerda con el sujeto, como un adjetivo: -e en femenino, -s en plural. Con avoir, no concuerda con el sujeto: elles ont joué.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'On dit « je suis allé »',
            es: 'Se dice « je suis allé »',
          },
          body: {
            fr: 'On dit « je suis allé », « elle est venue », « ils sont partis ». Les formes « j’ai allé » et « j’ai venu » n’existent pas.',
            es: 'Se dice « je suis allé », « elle est venue », « ils sont partis ». Las formas « j’ai allé » y « j’ai venu » no existen. En español el auxiliar siempre es haber (« he ido », « ha venido »). En francés, estos verbos llevan être.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Conjugue au passé composé avec être',
            es: 'Conjuga en passé composé con être',
          },
          lab: {
            id: 'conjugator',
            verbs: ['aller', 'venir', 'partir'],
            tenses: ['passe-compose'],
          },
          caption: {
            fr: 'Regarde la fin du participe passé quand le sujet est au pluriel.',
            es: 'Mira el final del participio pasado cuando el sujeto está en plural.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-etre-avoir',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis l’auxiliaire.',
              es: 'Elige el auxiliar.',
            },
            text: 'Hier, Lina {1} allée au marché. Elle {2} acheté des mangues.',
            gaps: [
              { id: '1', options: ['a', 'est', 'es'], answer: 1 },
              { id: '2', options: ['a', 'est', 'à'], answer: 0 },
            ],
            hint: {
              fr: 'Lequel des deux verbes fait partie de la famille d’être ?',
              es: '¿Cuál de los dos verbos pertenece a la familia de être?',
            },
            explanation: {
              fr: '« Aller » prend être : Lina est allée. « Acheter » prend avoir : elle a acheté.',
              es: '« Aller » lleva être: Lina est allée. « Acheter » lleva avoir: elle a acheté.',
            },
          },
        },
      ],
    },
    {
      id: 'plus-que-parfait',
      title: {
        fr: 'Remonter plus loin dans le passé avec le plus-que-parfait',
        es: 'Ir más atrás en el pasado con el plus-que-parfait',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Lucía raconte : « En 2024, j’ai traversé le lac à la nage. J’avais appris à nager trois ans plus tôt. » Les deux actions sont passées, mais pas au même moment. Apprendre à nager vient **avant** la traversée. Pour cette action plus ancienne, Lucía emploie le **plus-que-parfait**.',
            es: 'Lucía cuenta: « En 2024, j’ai traversé le lac à la nage. J’avais appris à nager trois ans plus tôt. » Las dos acciones son pasadas, pero no del mismo momento. Aprender a nadar va **antes** de cruzar el lago. Para esa acción más antigua, Lucía usa el *plus-que-parfait* (**pluscuamperfecto**).',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Deux actions passées sur la ligne du temps',
            es: 'Dos acciones pasadas en la línea del tiempo',
          },
          visual: {
            kind: 'timeline',
            start: 2020,
            end: 2026,
            events: [
              { year: 2021, label: 'elle avait appris à nager' },
              { year: 2024, label: 'elle a traversé le lac' },
              {
                year: 2026,
                label: {
                  fr: 'aujourd’hui, elle raconte',
                  es: 'hoy: elle raconte',
                },
              },
            ],
          },
          caption: {
            fr: 'Le plus-que-parfait est le plus à gauche : il est plus loin dans le passé que le passé composé.',
            es: 'El plus-que-parfait es el que está más a la izquierda: está más lejos en el pasado que el passé composé.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le plus-que-parfait se forme comme le passé composé, avec un seul changement : l’auxiliaire est à l’**imparfait**. Le choix entre être et avoir reste le même.',
            es: 'El *plus-que-parfait* se forma como el *passé composé*, con un solo cambio: el auxiliar va en **imparfait**. La elección entre être y avoir es la misma.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Du passé composé au plus-que-parfait',
            es: 'Del passé composé al plus-que-parfait',
          },
          headers: [
            { fr: 'Infinitif', es: 'Infinitivo' },
            'Passé composé',
            'Plus-que-parfait',
          ],
          rows: [
            ['jouer', 'j’ai joué', 'j’avais joué'],
            ['finir', 'tu as fini', 'tu avais fini'],
            ['faire', 'il a fait', 'il avait fait'],
            ['prendre', 'nous avons pris', 'nous avions pris'],
            ['voir', 'vous avez vu', 'vous aviez vu'],
            ['dire', 'ils ont dit', 'ils avaient dit'],
            ['aller', 'elle est allée', 'elle était allée'],
            ['venir', 'ils sont venus', 'ils étaient venus'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Des mots qui l’annoncent',
            es: 'Palabras que lo anuncian',
          },
          body: {
            fr: 'Le plus-que-parfait accompagne souvent un autre temps du passé. Des mots comme « déjà », « avant » ou « la veille » l’annoncent : « Quand je suis arrivé, le bus était déjà parti. »',
            es: 'El *plus-que-parfait* suele acompañar a otro tiempo del pasado. Palabras como « déjà », « avant » o « la veille » lo anuncian: « Quand je suis arrivé, le bus était déjà parti. »\n\nCorresponde al pluscuamperfecto del español: « j’avais appris » es « había aprendido ». Con los verbos de la familia de être, el auxiliar cambia: « le bus était parti » es « el bus había salido ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Passe d’un temps composé à l’autre',
            es: 'Pasa de un tiempo compuesto al otro',
          },
          lab: {
            id: 'conjugator',
            verbs: ['jouer', 'finir', 'faire', 'prendre', 'aller', 'venir'],
            tenses: ['passe-compose', 'plus-que-parfait'],
          },
          caption: {
            fr: 'Conjugue un verbe au passé composé, puis au plus-que-parfait. Seul l’auxiliaire change.',
            es: 'Conjuga un verbo en passé composé y luego en plus-que-parfait. Solo cambia el auxiliar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-actions',
            kind: 'choice',
            prompt: {
              fr: '« Quand Omar est arrivé, ses amis avaient mangé. » Quelle action a eu lieu en premier ?',
              es: '« Quand Omar est arrivé, ses amis avaient mangé. » ¿Qué acción ocurrió primero?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Omar est arrivé.',
                  es: 'Omar llegó.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Ses amis ont mangé.',
                  es: 'Sus amigos comieron.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Les deux actions ont eu lieu en même temps.',
                  es: 'Las dos acciones ocurrieron al mismo tiempo.',
                },
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Cherche le verbe au plus-que-parfait : son auxiliaire est à l’imparfait.',
              es: 'Busca el verbo en plus-que-parfait: su auxiliar está en imparfait.',
            },
            explanation: {
              fr: '« Avaient mangé » est au plus-que-parfait : le repas était fini avant l’arrivée d’Omar.',
              es: '« Avaient mangé » está en plus-que-parfait: la comida había terminado antes de que llegara Omar.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le **passé composé** s’écrit en deux mots : l’auxiliaire être ou avoir **au présent**, puis le participe passé.',
      es: 'El **passé composé** se escribe en dos palabras: el auxiliar être o avoir **en presente** y luego el participio pasado.',
    },
    {
      fr: 'Participes passés : **-é** pour les verbes en -er, **-i** pour les verbes comme « finir ». À savoir par cœur : été, eu, fait, dit, pris, vu, pu, voulu, venu.',
      es: 'Participios pasados: **-é** para los verbos en -er, **-i** para los verbos como « finir ». Para saber de memoria: été, eu, fait, dit, pris, vu, pu, voulu, venu.',
    },
    {
      fr: 'La plupart des verbes prennent **avoir**. Aller, venir, arriver, partir, entrer, sortir, tomber, rester et quelques autres prennent **être**.',
      es: 'La mayoría de los verbos llevan **avoir**. Aller, venir, arriver, partir, entrer, sortir, tomber, rester y algunos más llevan **être**.',
    },
    {
      fr: 'Après un auxiliaire, on écrit le participe passé : « elle a rangé ». Test : remplacer par « pris » ou « prendre ».',
      es: 'Después de un auxiliar se escribe el participio pasado: « elle a rangé ». Prueba: reemplazar por « pris » o « prendre ».',
    },
    {
      fr: 'Le **plus-que-parfait** a son auxiliaire **à l’imparfait**. Il dit une action passée qui a eu lieu avant une autre action passée.',
      es: 'El **plus-que-parfait** lleva su auxiliar **en imparfait**. Dice una acción pasada que ocurrió antes de otra acción pasada.',
    },
  ],
  terms: [
    {
      term: { fr: 'auxiliaire', es: 'auxiliaire (auxiliar)' },
      definition: {
        fr: 'Le verbe être ou avoir quand il aide à conjuguer un autre verbe : « ai » dans « j’ai joué ».',
        es: 'El verbo être o avoir cuando ayuda a conjugar otro verbo: « ai » en « j’ai joué ».',
      },
    },
    {
      term: {
        fr: 'participe passé',
        es: 'participe passé (participio pasado)',
      },
      definition: {
        fr: 'La forme du verbe qui suit l’auxiliaire : joué, fini, pris.',
        es: 'La forma del verbo que va después del auxiliar: joué, fini, pris.',
      },
    },
    {
      term: {
        fr: 'temps composé',
        es: 'temps composé (tiempo compuesto)',
      },
      definition: {
        fr: 'Un temps où le verbe s’écrit en deux mots : auxiliaire + participe passé.',
        es: 'Un tiempo en el que el verbo se escribe en dos palabras: auxiliar + participio pasado.',
      },
    },
    {
      term: {
        fr: 'passé composé',
        es: 'passé composé (pretérito perfecto compuesto, por su forma)',
      },
      definition: {
        fr: 'Le temps composé qui raconte une action passée et terminée : j’ai joué.',
        es: 'El tiempo compuesto que cuenta una acción pasada y terminada: j’ai joué (jugué).',
      },
    },
    {
      term: {
        fr: 'plus-que-parfait',
        es: 'plus-que-parfait (pluscuamperfecto)',
      },
      definition: {
        fr: 'Le temps composé qui dit une action passée, plus ancienne qu’une autre : j’avais joué.',
        es: 'El tiempo compuesto que dice una acción pasada, más antigua que otra: j’avais joué (había jugado).',
      },
    },
  ],
  practice: [
    {
      id: 'classer-auxiliaires',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque verbe selon l’auxiliaire de son passé composé.',
        es: 'Coloca cada verbo según el auxiliar de su passé composé.',
      },
      categories: [
        { id: 'avoir', label: { fr: 'Avec avoir', es: 'Con avoir' } },
        { id: 'etre', label: { fr: 'Avec être', es: 'Con être' } },
      ],
      items: [
        { id: 'v1', text: 'manger', category: 'avoir' },
        { id: 'v2', text: 'aller', category: 'etre' },
        { id: 'v3', text: 'voir', category: 'avoir' },
        { id: 'v4', text: 'venir', category: 'etre' },
        { id: 'v5', text: 'prendre', category: 'avoir' },
        { id: 'v6', text: 'tomber', category: 'etre' },
        { id: 'v7', text: 'finir', category: 'avoir' },
        { id: 'v8', text: 'partir', category: 'etre' },
      ],
      hint: {
        fr: 'Dis chaque verbe avec « hier » et « je » : « hier, j’ai… » ou « hier, je suis… » ?',
        es: 'Di cada verbo con « hier » y « je »: ¿« hier, j’ai… » o « hier, je suis… »?',
      },
      explanation: {
        fr: 'J’ai mangé, j’ai vu, j’ai pris, j’ai fini. Je suis allé, je suis venu, je suis tombé, je suis parti.',
        es: 'J’ai mangé, j’ai vu, j’ai pris, j’ai fini. Je suis allé, je suis venu, je suis tombé, je suis parti.',
      },
    },
    {
      id: 'relier-participes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque infinitif à son participe passé.',
        es: 'Une cada infinitivo con su participio pasado.',
      },
      pairs: [
        { id: 'p1', left: 'faire', right: 'fait' },
        { id: 'p2', left: 'prendre', right: 'pris' },
        { id: 'p3', left: 'voir', right: 'vu' },
        { id: 'p4', left: 'être', right: 'été' },
        { id: 'p5', left: 'avoir', right: 'eu' },
        { id: 'p6', left: 'dire', right: 'dit' },
      ],
      hint: {
        fr: 'Dis chaque verbe au passé composé avec « j’ai ».',
        es: 'Di cada verbo en passé composé con « j’ai ».',
      },
      explanation: {
        fr: 'J’ai fait, j’ai pris, j’ai vu, j’ai été, j’ai eu, j’ai dit.',
        es: 'J’ai fait, j’ai pris, j’ai vu, j’ai été, j’ai eu, j’ai dit.',
      },
    },
    {
      id: 'choisir-forme',
      kind: 'choice',
      prompt: {
        fr: 'Complète au passé composé : « Hier, nous ___ un film. »',
        es: 'Completa en passé composé: « Hier, nous ___ un film. »',
      },
      options: [
        { id: 'a', text: 'avons regarder' },
        { id: 'b', text: 'avons regardé' },
        { id: 'c', text: 'sommes regardé' },
        { id: 'd', text: 'avons regardés' },
      ],
      answer: 'b',
      hint: {
        fr: 'Choisis d’abord l’auxiliaire, puis la fin du participe passé.',
        es: 'Elige primero el auxiliar y luego el final del participio pasado.',
      },
      explanation: {
        fr: '« Regarder » prend avoir. Après l’auxiliaire, le participe passé finit par -é. Il ne s’accorde pas avec « nous ».',
        es: '« Regarder » lleva avoir. Después del auxiliar, el participio pasado termina en -é. No concuerda con « nous ».',
      },
    },
    {
      id: 'completer-auxiliaires',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis l’auxiliaire de chaque verbe.',
        es: 'Elige el auxiliar de cada verbo.',
      },
      text: 'Ce matin, Tomás {1} tombé de vélo. Il {2} eu peur, mais il n’{3} pas pleuré.',
      gaps: [
        { id: '1', options: ['a', 'est', 'es'], answer: 1 },
        { id: '2', options: ['a', 'est', 'à'], answer: 0 },
        { id: '3', options: ['est', 'as', 'a'], answer: 2 },
      ],
      hint: {
        fr: 'Un seul de ces trois verbes fait partie de la famille d’être.',
        es: 'Solo uno de estos tres verbos pertenece a la familia de être.',
      },
      explanation: {
        fr: '« Tomber » prend être : il est tombé. « Avoir » et « pleurer » prennent avoir : il a eu, il n’a pas pleuré.',
        es: '« Tomber » lleva être: il est tombé. « Avoir » y « pleurer » llevan avoir: il a eu, il n’a pas pleuré.',
      },
    },
    {
      id: 'ecrire-pu',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le participe passé du verbe « pouvoir ».',
        es: 'Escribe el participio pasado del verbo « pouvoir ».',
      },
      answers: ['pu'],
      hint: {
        fr: 'Complète dans ta tête : « Hier, j’ai … venir. »',
        es: 'Completa mentalmente: « Hier, j’ai … venir. »',
      },
      explanation: {
        fr: 'Le participe passé de pouvoir est « pu » : j’ai pu venir.',
        es: 'El participio pasado de pouvoir es « pu »: j’ai pu venir.',
      },
    },
    {
      id: 'vrai-faux-avoir',
      kind: 'truefalse',
      prompt: {
        fr: 'Au passé composé, tous les verbes se conjuguent avec l’auxiliaire avoir.',
        es: 'En passé composé, todos los verbos se conjugan con el auxiliar avoir.',
      },
      answer: false,
      hint: {
        fr: 'Essaie avec le verbe aller.',
        es: 'Prueba con el verbo aller.',
      },
      explanation: {
        fr: 'Faux. Une famille de verbes prend être : je suis allé, elle est venue, ils sont partis.',
        es: 'Falso. Una familia de verbos lleva être: je suis allé, elle est venue, ils sont partis.',
      },
    },
    {
      id: 'ordre-negation',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour écrire une phrase négative au passé composé.',
        es: 'Ordena las palabras para escribir una frase negativa en passé composé.',
      },
      items: [
        { id: 'a', text: 'Je' },
        { id: 'b', text: 'n’ai' },
        { id: 'c', text: 'pas' },
        { id: 'd', text: 'fini' },
        { id: 'e', text: 'mon dessin.' },
      ],
      hint: {
        fr: '« Ne » et « pas » entourent l’auxiliaire.',
        es: '« Ne » y « pas » rodean al auxiliar.',
      },
      explanation: {
        fr: '« Je n’ai pas fini mon dessin. » Le mot « pas » se place entre l’auxiliaire et le participe passé.',
        es: '« Je n’ai pas fini mon dessin. » La palabra « pas » va entre el auxiliar y el participio pasado.',
      },
    },
    {
      id: 'e-ou-er',
      kind: 'choice',
      prompt: {
        fr: 'Complète : « Elle a ___ son cahier. »',
        es: 'Completa: « Elle a ___ son cahier. »',
      },
      options: [
        { id: 'a', text: 'fermer' },
        { id: 'b', text: 'fermé' },
        { id: 'c', text: 'fermait' },
        { id: 'd', text: 'fermez' },
      ],
      answer: 'b',
      hint: {
        fr: 'Remplace par « pris » ou « prendre » : laquelle des deux phrases se dit ?',
        es: 'Reemplaza por « pris » o « prendre »: ¿cuál de las dos frases se puede decir?',
      },
      explanation: {
        fr: '« Elle a pris son cahier » se dit, « elle a prendre son cahier » ne se dit pas. Il faut le participe passé : « fermé ».',
        es: '« Elle a pris son cahier » se puede decir, « elle a prendre son cahier » no. Hace falta el participio pasado: « fermé ».',
      },
    },
    {
      id: 'reperer-plus-que-parfait',
      kind: 'multi',
      prompt: {
        fr: 'Coche toutes les phrases au plus-que-parfait.',
        es: 'Marca todas las frases en plus-que-parfait.',
      },
      options: [
        { id: 'a', text: 'Nous avions fini.' },
        { id: 'b', text: 'Nous avons fini.' },
        { id: 'c', text: 'Elle était partie.' },
        { id: 'd', text: 'Elle est partie.' },
        { id: 'e', text: 'Ils avaient vu la mer.' },
        { id: 'f', text: 'Ils voyaient la mer.' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Il faut deux mots : un auxiliaire à l’imparfait et un participe passé.',
        es: 'Hacen falta dos palabras: un auxiliar en imparfait y un participio pasado.',
      },
      explanation: {
        fr: 'Avions fini, était partie, avaient vu : auxiliaire à l’imparfait + participe passé. Les phrases b et d sont au passé composé, la phrase f à l’imparfait.',
        es: 'Avions fini, était partie, avaient vu: auxiliar en imparfait + participio pasado. Las frases b y d están en passé composé y la frase f en imparfait.',
      },
    },
    {
      id: 'stade',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le verbe commencer au plus-que-parfait.',
        es: 'Completa con el verbo commencer en plus-que-parfait.',
      },
      text: 'Quand Samira est arrivée au stade, le match {1} déjà {2}.',
      gaps: [
        { id: '1', options: ['a', 'avait', 'avais'], answer: 1 },
        {
          id: '2',
          options: ['commencer', 'commençait', 'commencé'],
          answer: 2,
        },
      ],
      hint: {
        fr: 'L’auxiliaire se met à l’imparfait et s’accorde avec « le match ».',
        es: 'El auxiliar va en imparfait y concuerda con « le match ».',
      },
      explanation: {
        fr: 'Le match avait commencé : auxiliaire avoir à l’imparfait avec « il », puis participe passé en -é. Le match a débuté avant l’arrivée de Samira.',
        es: 'Le match avait commencé: auxiliar avoir en imparfait con « il » y luego participio pasado en -é. El partido empezó antes de que llegara Samira.',
      },
    },
    {
      id: 'probleme-soupe',
      kind: 'choice',
      prompt: {
        fr: '« Léo a mangé la soupe que sa grand-mère avait préparée. » Quelle action a eu lieu en premier ?',
        es: '« Léo a mangé la soupe que sa grand-mère avait préparée. » ¿Qué acción ocurrió primero?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Léo a mangé la soupe.', es: 'Léo se comió la sopa.' },
        },
        {
          id: 'b',
          text: {
            fr: 'La grand-mère a préparé la soupe.',
            es: 'La abuela preparó la sopa.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Les deux actions ont eu lieu en même temps.',
            es: 'Las dos acciones ocurrieron al mismo tiempo.',
          },
        },
      ],
      answer: 'b',
      hint: {
        fr: 'Repère le temps de chaque verbe. Lequel remonte le plus loin dans le passé ?',
        es: 'Fíjate en el tiempo de cada verbo. ¿Cuál va más atrás en el pasado?',
      },
      explanation: {
        fr: '« Avait préparée » est au plus-que-parfait et « a mangé » au passé composé. La soupe était prête avant que Léo la mange. Le e de « préparée » vient de « la soupe » : ce COD est placé avant le verbe, alors le participe passé s’accorde avec lui.',
        es: '« Avait préparée » está en plus-que-parfait y « a mangé » en passé composé. La sopa estaba lista antes de que Léo se la comiera. La e de « préparée » viene de « la soupe »: ese COD (objeto directo) está antes del verbo, por eso el participio pasado concuerda con él.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-formation',
      kind: 'choice',
      prompt: {
        fr: 'Comment forme-t-on le passé composé ?',
        es: '¿Cómo se forma el passé composé?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'être ou avoir à l’imparfait + participe passé',
            es: 'être o avoir en imparfait + participio pasado',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'être ou avoir au présent + participe passé',
            es: 'être o avoir en presente + participio pasado',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'aller au présent + infinitif',
            es: 'aller en presente + infinitivo',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'infinitif + -ai, -as, -a, -ons, -ez, -ont',
            es: 'infinitivo + -ai, -as, -a, -ons, -ez, -ont',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Passé composé : auxiliaire au présent + participe passé. La réponse a décrit le plus-que-parfait, la c le futur proche, la d le futur simple.',
        es: 'Passé composé: auxiliar en presente + participio pasado. La respuesta a describe el plus-que-parfait, la c el futur proche y la d el futur simple.',
      },
    },
    {
      id: 'quiz-pris',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le participe passé du verbe « prendre ».',
        es: 'Escribe el participio pasado del verbo « prendre ».',
      },
      answers: ['pris'],
      explanation: {
        fr: 'J’ai pris. Au féminin, on entend le s : prise.',
        es: 'J’ai pris. En femenino se oye la s: prise.',
      },
    },
    {
      id: 'quiz-auxiliaires',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis l’auxiliaire de chaque verbe.',
        es: 'Elige el auxiliar de cada verbo.',
      },
      text: 'Hier, mes cousins {1} venus et nous {2} fait un gâteau.',
      gaps: [
        { id: '1', options: ['ont', 'sont', 'son'], answer: 1 },
        { id: '2', options: ['avons', 'sommes', 'avont'], answer: 0 },
      ],
      explanation: {
        fr: '« Venir » prend être : mes cousins sont venus. « Faire » prend avoir : nous avons fait.',
        es: '« Venir » lleva être: mes cousins sont venus. « Faire » lleva avoir: nous avons fait.',
      },
    },
    {
      id: 'quiz-toucan',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase est bien écrite au passé composé ?',
        es: '¿Qué frase está bien escrita en passé composé?',
      },
      options: [
        { id: 'a', text: 'Je suis vu un toucan.' },
        { id: 'b', text: 'J’ai voir un toucan.' },
        { id: 'c', text: 'J’ai vu un toucan.' },
        { id: 'd', text: 'J’ai voyé un toucan.' },
      ],
      answer: 'c',
      explanation: {
        fr: '« Voir » prend avoir et son participe passé est « vu » : j’ai vu un toucan.',
        es: '« Voir » lleva avoir y su participio pasado es « vu »: j’ai vu un toucan.',
      },
    },
    {
      id: 'quiz-etions-arrives',
      kind: 'truefalse',
      prompt: {
        fr: '« Nous étions arrivés » est au plus-que-parfait.',
        es: '« Nous étions arrivés » está en plus-que-parfait.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. L’auxiliaire être est à l’imparfait (étions) et il est suivi du participe passé (arrivés).',
        es: 'Verdadero. El auxiliar être está en imparfait (étions) y va seguido del participio pasado (arrivés).',
      },
    },
    {
      id: 'quiz-avait-fini',
      kind: 'choice',
      prompt: {
        fr: 'Mets le verbe au plus-que-parfait : « Elle (finir) son livre. »',
        es: 'Pon el verbo en plus-que-parfait: « Elle (finir) son livre. »',
      },
      options: [
        { id: 'a', text: 'a fini' },
        { id: 'b', text: 'avait finit' },
        { id: 'c', text: 'était fini' },
        { id: 'd', text: 'avait fini' },
      ],
      answer: 'd',
      explanation: {
        fr: 'Auxiliaire avoir à l’imparfait + participe passé « fini », sans t : elle avait fini.',
        es: 'Auxiliar avoir en imparfait + participio pasado « fini », sin t: elle avait fini.',
      },
    },
    {
      id: 'quiz-ordre-actions',
      kind: 'choice',
      prompt: {
        fr: '« Quand le professeur est entré, les élèves avaient rangé la salle. » Quelle action a eu lieu en premier ?',
        es: '« Quand le professeur est entré, les élèves avaient rangé la salle. » ¿Qué acción ocurrió primero?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le professeur est entré.',
            es: 'El profesor entró.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Les élèves ont rangé la salle.',
            es: 'Los alumnos ordenaron el salón.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Les deux actions ont eu lieu en même temps.',
            es: 'Las dos acciones ocurrieron al mismo tiempo.',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: '« Avaient rangé » est au plus-que-parfait : la salle était rangée avant l’entrée du professeur.',
        es: '« Avaient rangé » está en plus-que-parfait: el salón estaba ordenado antes de que entrara el profesor.',
      },
    },
    {
      id: 'quiz-relier-temps',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque forme à son temps.',
        es: 'Une cada forma con su tiempo.',
      },
      pairs: [
        { id: 'p1', left: 'il a chanté', right: 'passé composé' },
        { id: 'p2', left: 'il avait chanté', right: 'plus-que-parfait' },
        { id: 'p3', left: 'il chantait', right: 'imparfait' },
        { id: 'p4', left: 'il chanta', right: 'passé simple' },
      ],
      explanation: {
        fr: 'Deux mots avec « a » : passé composé. Deux mots avec « avait » : plus-que-parfait. Un mot en -ait : imparfait. Un mot en -a : passé simple.',
        es: 'Dos palabras con « a »: passé composé. Dos palabras con « avait »: plus-que-parfait. Una palabra en -ait: imparfait. Una palabra en -a: passé simple.',
      },
    },
  ],
  flashcards: [
    {
      id: 'former-passe-compose',
      front: {
        fr: 'Comment forme-t-on le passé composé ?',
        es: '¿Cómo se forma el passé composé?',
      },
      back: {
        fr: 'Auxiliaire être ou avoir au présent + participe passé : j’ai joué, je suis venu.',
        es: 'Auxiliar être o avoir en presente + participio pasado: j’ai joué, je suis venu.',
      },
    },
    {
      id: 'former-plus-que-parfait',
      front: {
        fr: 'Comment forme-t-on le plus-que-parfait ?',
        es: '¿Cómo se forma el plus-que-parfait?',
      },
      back: {
        fr: 'Auxiliaire être ou avoir à l’imparfait + participe passé : j’avais joué, j’étais venu.',
        es: 'Auxiliar être o avoir en imparfait + participio pasado: j’avais joué, j’étais venu.',
      },
    },
    {
      id: 'participes-etre-avoir',
      front: {
        fr: 'Quels sont les participes passés d’être et d’avoir ?',
        es: '¿Cuáles son los participios pasados de être y de avoir?',
      },
      back: 'été, eu',
    },
    {
      id: 'participes-quatre-verbes',
      front: {
        fr: 'Quels sont les participes passés de faire, dire, prendre et voir ?',
        es: '¿Cuáles son los participios pasados de faire, dire, prendre y voir?',
      },
      back: 'fait, dit, pris, vu',
    },
    {
      id: 'verbes-avec-etre',
      front: {
        fr: 'Cite six verbes qui prennent l’auxiliaire être.',
        es: 'Nombra seis verbos que llevan el auxiliar être.',
      },
      back: 'aller, venir, arriver, partir, tomber, rester',
    },
    {
      id: 'test-e-er',
      front: {
        fr: '-é ou -er ? Quel test faire ?',
        es: '¿-é o -er? ¿Qué prueba hacer?',
      },
      back: {
        fr: 'Remplacer le verbe par « pris » (participe passé, -é) ou « prendre » (infinitif, -er).',
        es: 'Reemplazar el verbo por « pris » (participio pasado, -é) o « prendre » (infinitivo, -er).',
      },
    },
    {
      id: 'role-plus-que-parfait',
      front: {
        fr: 'À quoi sert le plus-que-parfait ?',
        es: '¿Para qué sirve el plus-que-parfait?',
      },
      back: {
        fr: 'À dire une action passée qui a eu lieu avant une autre action passée.',
        es: 'Para decir una acción pasada que ocurrió antes de otra acción pasada.',
      },
    },
  ],
}
