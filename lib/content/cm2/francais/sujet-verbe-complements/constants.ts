import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_SUJET_VERBE_COMPLEMENTS: Lesson = {
  slug: 'sujet-verbe-complements',
  title: {
    fr: 'Trouver le sujet, le verbe et les compléments',
    es: 'Encontrar el sujeto, el verbo y los complementos',
  },
  summary: {
    fr: 'Qui fait quoi, où, quand et pourquoi ? Tu vas découper une phrase en groupes et donner à chacun sa fonction.',
    es: '¿Quién hace qué, dónde, cuándo y por qué? Vas a cortar una oración en grupos y darle a cada uno su función.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais trouver le verbe conjugué et son sujet, même quand le sujet est après le verbe.',
      es: 'Sé encontrar el verbo conjugado y su sujeto, incluso cuando el sujeto está después del verbo.',
    },
    {
      fr: 'Je sais reconnaître un complément d’objet direct (COD) et un complément d’objet indirect (COI).',
      es: 'Sé reconocer un complemento de objeto directo (COD) y un complemento de objeto indirecto (COI).',
    },
    {
      fr: 'Je sais reconnaître un complément circonstanciel de lieu, de temps ou de cause.',
      es: 'Sé reconocer un complemento circunstancial de lugar, de tiempo o de causa.',
    },
    {
      fr: 'Je sais utiliser les tests (supprimer, déplacer, remplacer par un pronom) pour distinguer ces compléments.',
      es: 'Sé usar las pruebas (suprimir, desplazar, reemplazar por un pronombre) para distinguir esos complementos.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'verbe-et-sujet',
      title: {
        fr: 'Le verbe et son sujet',
        es: 'El verbo y su sujeto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Le gardien arrête le ballon. » Pour comprendre cette phrase, tu te poses deux questions : que se passe-t-il, et qui le fait ?\n\nLe mot qui dit ce qui se passe et qui change avec le temps est le **verbe** : « arrête ». Le groupe qui dit qui fait l’action et qui commande l’accord du verbe est le **sujet** : « Le gardien ». Pour le trouver, encadre-le avec « C’est… qui » : « C’est le gardien qui arrête le ballon. »',
            es: '« Le gardien arrête le ballon. » Para entender esta oración te haces dos preguntas: ¿qué pasa y quién lo hace?\n\nLa palabra que dice lo que pasa y que cambia con el tiempo es el **verbo**: « arrête ». El grupo que dice quién hace la acción y que manda en la concordancia del verbo es el **sujeto** (*sujet*): « Le gardien ». Para encontrarlo, enciérralo entre « C’est… qui »: « C’est le gardien qui arrête le ballon. »',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trouver le sujet de « Chaque soir, les pêcheurs du village rentrent au port. »',
            es: 'Encontrar el sujeto de « Chaque soir, les pêcheurs du village rentrent au port. »',
          },
          steps: [
            {
              text: {
                fr: 'Cherche d’abord le verbe. Au futur, on dirait « rentreront » : le verbe est « rentrent ».',
                es: 'Busca primero el verbo. En futuro se diría « rentreront »: el verbo es « rentrent ».',
              },
            },
            {
              text: {
                fr: 'Encadre avec « Ce sont… qui » : « Ce sont les pêcheurs du village qui rentrent au port. »',
                es: 'Encierra con « Ce sont… qui »: « Ce sont les pêcheurs du village qui rentrent au port. »',
              },
            },
            {
              text: {
                fr: 'Remplace le groupe par un pronom : « Ils rentrent au port. » Le sujet est tout le groupe « les pêcheurs du village ».',
                es: 'Reemplaza el grupo por un pronombre: « Ils rentrent au port. » El sujeto es todo el grupo « les pêcheurs du village ».',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Chaque soir,' },
                  { text: 'les pêcheurs du village', tag: 'sujet' },
                  { text: 'rentrent', tag: 'verbe' },
                  { text: 'au port.' },
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le sujet n’est pas toujours au début',
            es: 'El sujeto no siempre está al principio',
          },
          body: {
            fr: 'Un autre groupe peut ouvrir la phrase : « Chaque soir, les pêcheurs rentrent. » Le sujet peut aussi passer après le verbe : « Où vont les oiseaux ? », « Dans la cour jouent les enfants. »\n\nLe test « Ce sont… qui » marche dans tous ces cas : « Ce sont les enfants qui jouent dans la cour. »',
            es: 'Otro grupo puede abrir la oración: « Chaque soir, les pêcheurs rentrent. » El sujeto también puede ir después del verbo: « Où vont les oiseaux ? », « Dans la cour jouent les enfants. »\n\nLa prueba « Ce sont… qui » funciona en todos esos casos: « Ce sont les enfants qui jouent dans la cour. »',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Si tu parles espagnol',
            es: 'Comparado con el español',
          },
          body: {
            fr: 'En espagnol, le sujet peut rester caché dans le verbe : « Llegan tarde. » En français, il est écrit : « Ils arrivent tard. » Dans une phrase qui raconte ou qui questionne, tu trouveras donc toujours un sujet écrit.',
            es: 'En español el sujeto puede quedar escondido en el verbo: « Llegan tarde. » En francés se escribe: « Ils arrivent tard. » En una oración que cuenta o que pregunta, siempre vas a encontrar un sujeto escrito.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère le verbe, puis son sujet',
            es: 'Encuentra el verbo y luego su sujeto',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe'],
            sentences: [
              {
                tokens: [
                  { text: 'Le gardien', tag: 'sujet' },
                  { text: 'arrête', tag: 'verbe' },
                  { text: 'le ballon.' },
                ],
              },
              {
                tokens: [
                  { text: 'Chaque matin,' },
                  { text: 'ma grand-mère', tag: 'sujet' },
                  { text: 'prépare', tag: 'verbe' },
                  { text: 'du thé.' },
                ],
              },
              {
                tokens: [
                  { text: 'Les élèves de la classe', tag: 'sujet' },
                  { text: 'écoutent', tag: 'verbe' },
                  { text: 'une histoire.' },
                ],
              },
              {
                tokens: [
                  { text: 'Sous le pont' },
                  { text: 'passe', tag: 'verbe' },
                  { text: 'une barque.', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Où' },
                  { text: 'dorment', tag: 'verbe' },
                  { text: 'les chauves-souris ?', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Nous', tag: 'sujet' },
                  { text: 'attendons', tag: 'verbe' },
                  { text: 'le bus.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Dans deux phrases, le sujet est placé après le verbe. Le test « C’est… qui » te le montre.',
            es: 'En dos oraciones el sujeto está después del verbo. La prueba « C’est… qui » te lo muestra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sujet-inverse',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le sujet dans « Au bord du lac nagent trois canards » ?',
              es: '¿Cuál es el sujeto en « Au bord du lac nagent trois canards »?',
            },
            options: [
              { id: 'a', text: 'Au bord du lac' },
              { id: 'b', text: 'trois canards' },
              { id: 'c', text: 'nagent' },
              { id: 'd', text: 'le lac' },
            ],
            answer: 'b',
            hint: {
              fr: 'Complète : « Ce sont … qui nagent. »',
              es: 'Completa: « Ce sont … qui nagent. »',
            },
            explanation: {
              fr: '« Ce sont trois canards qui nagent au bord du lac. » Le sujet est « trois canards », placé après le verbe. « Au bord du lac » indique le lieu.',
              es: '« Ce sont trois canards qui nagent au bord du lac. » El sujeto es « trois canards », colocado después del verbo. « Au bord du lac » indica el lugar.',
            },
          },
        },
      ],
    },
    {
      id: 'complement-objet-direct',
      title: {
        fr: 'Le complément d’objet direct',
        es: 'El complemento de objeto directo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Maya épluche. » Il manque une information : elle épluche quoi ? « Maya épluche une orange. » Le groupe « une orange » complète le verbe. Il lui est relié directement, sans préposition : c’est un **complément d’objet direct**, ou **COD**.\n\nPour le repérer, pose la question « qui ? » ou « quoi ? » juste après le verbe. Vérifie ensuite avec les tests.',
            es: '« Maya épluche. » Falta una información: ¿qué pela? « Maya épluche une orange. » El grupo « une orange » completa el verbo. Está unido a él directamente, sin preposición: es un *complément d’objet direct* (**objeto directo**), o **COD**.\n\nPara encontrarlo, haz la pregunta « qui ? » (¿a quién?) o « quoi ? » (¿qué?) justo después del verbo. Luego comprueba con las pruebas.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un verbe et son COD',
            es: 'Un verbo y su COD',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Maya', tag: 'sujet' },
              { text: 'épluche', tag: 'verbe' },
              { text: 'une orange.', tag: 'cod' },
            ],
          },
          caption: {
            fr: 'Aucune préposition entre le verbe et son complément.',
            es: 'Ninguna preposición entre el verbo y su complemento.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Le COD **ne se déplace pas** : « Une orange Maya épluche » n’est pas une phrase correcte.',
              es: 'El COD **no se desplaza**: « Une orange Maya épluche » no es una oración correcta.',
            },
            {
              fr: 'Le COD **se supprime mal** : « Maya épluche » laisse la phrase en attente.',
              es: 'El COD **se suprime mal**: « Maya épluche » deja la oración incompleta.',
            },
            {
              fr: 'Le COD **se remplace par un pronom** placé devant le verbe : « le », « la », « l’ » ou « les ». « Maya l’épluche. »',
              es: 'El COD **se reemplaza por un pronombre** colocado delante del verbo: « le », « la », « l’ » o « les ». « Maya l’épluche. »',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pronom-cod',
            kind: 'choice',
            prompt: {
              fr: '« Le facteur distribue le courrier. » Quelle phrase remplace correctement le COD par un pronom ?',
              es: '« Le facteur distribue le courrier. » ¿Qué oración reemplaza correctamente el COD por un pronombre?',
            },
            options: [
              { id: 'a', text: 'Le facteur le distribue.' },
              { id: 'b', text: 'Le facteur lui distribue.' },
              { id: 'c', text: 'Il distribue le courrier.' },
              { id: 'd', text: 'Le facteur distribue lui.' },
            ],
            answer: 'a',
            hint: {
              fr: 'Le COD est « le courrier », masculin singulier. Le pronom se place devant le verbe.',
              es: 'El COD es « le courrier », masculino singular. El pronombre va delante del verbo.',
            },
            explanation: {
              fr: '« le courrier » devient « le », placé devant le verbe : « Le facteur le distribue. » Dans « Il distribue le courrier », c’est le sujet qui a été remplacé.',
              es: '« le courrier » se vuelve « le », colocado delante del verbo: « Le facteur le distribue. » En « Il distribue le courrier » se reemplazó el sujeto.',
            },
          },
        },
      ],
    },
    {
      id: 'complement-objet-indirect',
      title: {
        fr: 'Le complément d’objet indirect',
        es: 'El complemento de objeto indirecto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Idriss téléphone à sa sœur. » « Elle rêve de la mer. » Ici, le complément du verbe commence par une préposition, « à » ou « de ». Il est relié au verbe indirectement : c’est un **complément d’objet indirect**, ou **COI**.\n\nIl répond à la question « à qui ? », « à quoi ? », « de qui ? » ou « de quoi ? ». Quand il commence par « à » et désigne une personne, on le remplace par « lui » ou « leur » : « Idriss lui téléphone. »',
            es: '« Idriss téléphone à sa sœur. » « Elle rêve de la mer. » Aquí el complemento del verbo empieza con una preposición, « à » o « de ». Está unido al verbo indirectamente: es un *complément d’objet indirect* (**objeto indirecto**), o **COI**.\n\nResponde a la pregunta « à qui ? », « à quoi ? », « de qui ? » o « de quoi ? ». Cuando empieza con « à » y designa a una persona, se reemplaza por « lui » o « leur »: « Idriss lui téléphone. »',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un verbe, deux compléments d’objet',
            es: 'Un verbo, dos complementos de objeto',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Sofia', tag: 'sujet' },
              { text: 'prête', tag: 'verbe' },
              { text: 'son vélo', tag: 'cod' },
              { text: 'à Tom.', tag: 'coi' },
            ],
          },
          caption: {
            fr: 'Elle prête quoi ? Son vélo (COD). À qui ? À Tom (COI).',
            es: '¿Qué presta? Son vélo (COD). ¿A quién? À Tom (COI).',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Direct ou indirect ?', es: '¿Directo o indirecto?' },
          body: {
            fr: 'Regarde le premier mot du complément. S’il n’y a pas de préposition, c’est un COD. S’il commence par « à » ou « de », c’est un COI.\n\nVérifie avec le pronom : « le », « la », « les » pour un COD, « lui », « leur » pour un COI.',
            es: 'Mira la primera palabra del complemento. Si no hay preposición, es un COD. Si empieza con « à » o « de », es un COI.\n\nComprueba con el pronombre: « le », « la », « les » para un COD; « lui », « leur » para un COI.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« au » et « aux » contiennent « à »',
            es: '« au » y « aux » contienen « à »',
          },
          body: {
            fr: '« au » remplace « à le » et « aux » remplace « à les ». Dans « Le guide parle aux visiteurs », le complément commence donc par une préposition : c’est un COI.',
            es: '« au » reemplaza a « à le » y « aux » reemplaza a « à les ». En « Le guide parle aux visiteurs », el complemento empieza entonces con una preposición: es un COI.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Si tu parles espagnol',
            es: 'Comparado con el español',
          },
          body: {
            fr: 'En espagnol, on dit « Veo a María », avec « a » devant une personne. En français, on dit « Je vois Marie », sans préposition : « Marie » est un COD.\n\nLes verbes voir, écouter, aider, attendre et chercher se construisent ainsi : « J’aide mon frère », « Nous attendons le professeur ».',
            es: 'En español se dice « Veo a María », con « a » delante de una persona. En francés se dice « Je vois Marie », sin preposición: « Marie » es un COD.\n\nLos verbos voir, écouter, aider, attendre y chercher se construyen así: « J’aide mon frère », « Nous attendons le professeur ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'COD ou COI ?',
            es: '¿COD o COI?',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'cod', 'coi'],
            sentences: [
              {
                tokens: [
                  { text: 'Sofia', tag: 'sujet' },
                  { text: 'prête', tag: 'verbe' },
                  { text: 'son vélo', tag: 'cod' },
                  { text: 'à Tom.', tag: 'coi' },
                ],
              },
              {
                tokens: [
                  { text: 'Les enfants', tag: 'sujet' },
                  { text: 'obéissent', tag: 'verbe' },
                  { text: 'à leur entraîneur.', tag: 'coi' },
                ],
              },
              {
                tokens: [
                  { text: 'Le boulanger', tag: 'sujet' },
                  { text: 'vend', tag: 'verbe' },
                  { text: 'des galettes.', tag: 'cod' },
                ],
              },
              {
                tokens: [
                  { text: 'Mon oncle', tag: 'sujet' },
                  { text: 'téléphone', tag: 'verbe' },
                  { text: 'à ses parents.', tag: 'coi' },
                ],
              },
              {
                tokens: [
                  { text: 'Tu', tag: 'sujet' },
                  { text: 'racontes', tag: 'verbe' },
                  { text: 'une histoire', tag: 'cod' },
                  { text: 'à ton frère.', tag: 'coi' },
                ],
              },
              {
                tokens: [
                  { text: 'Ce chien', tag: 'sujet' },
                  { text: 'ressemble', tag: 'verbe' },
                  { text: 'à un loup.', tag: 'coi' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Regarde le premier mot de chaque complément avant de choisir.',
            es: 'Mira la primera palabra de cada complemento antes de elegir.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-coi',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Karim écrit à ses cousins », quelle est la fonction de « à ses cousins » ?',
              es: 'En « Karim écrit à ses cousins », ¿cuál es la función de « à ses cousins »?',
            },
            options: [
              { id: 'a', text: 'COD' },
              { id: 'b', text: 'COI' },
              { id: 'c', text: { fr: 'sujet', es: 'sujeto' } },
              {
                id: 'd',
                text: {
                  fr: 'complément circonstanciel de lieu',
                  es: 'complemento circunstancial de lugar',
                },
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Quel est le premier mot du groupe ? Par quel pronom peux-tu le remplacer ?',
              es: '¿Cuál es la primera palabra del grupo? ¿Por qué pronombre puedes reemplazarlo?',
            },
            explanation: {
              fr: 'Le groupe commence par la préposition « à » et se remplace par « leur » : « Karim leur écrit. » C’est un COI.',
              es: 'El grupo empieza con la preposición « à » y se reemplaza por « leur »: « Karim leur écrit. » Es un COI.',
            },
          },
        },
      ],
    },
    {
      id: 'complements-circonstanciels',
      title: {
        fr: 'Les compléments circonstanciels : où, quand, pourquoi',
        es: 'Los complementos circunstanciales: dónde, cuándo, por qué',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Nous mangeons. » La phrase est complète, mais tu peux lui ajouter des précisions : « À midi, nous mangeons sous le manguier à cause de la chaleur. »\n\nCes trois groupes donnent les circonstances de l’action : le moment, l’endroit, la raison. Ce sont des **compléments circonstanciels** (CC).',
            es: '« Nous mangeons. » La oración está completa, pero puedes agregarle precisiones: « À midi, nous mangeons sous le manguier à cause de la chaleur. »\n\nEsos tres grupos dan las circunstancias de la acción: el momento, el lugar, la razón. Son *compléments circonstanciels* (**complementos circunstanciales**), o CC.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Trois circonstances dans une phrase',
            es: 'Tres circunstancias en una oración',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'À midi,', tag: 'cc-temps' },
              { text: 'nous', tag: 'sujet' },
              { text: 'mangeons', tag: 'verbe' },
              { text: 'sous le manguier', tag: 'cc-lieu' },
              { text: 'à cause de la chaleur.', tag: 'cc' },
            ],
          },
          caption: {
            fr: 'Le dernier groupe est un complément circonstanciel de cause : il répond à « pourquoi ? ».',
            es: 'El último grupo es un complemento circunstancial de causa: responde a « pourquoi ? » (¿por qué?).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois circonstances à reconnaître',
            es: 'Tres circunstancias que hay que reconocer',
          },
          headers: [
            {
              fr: 'Complément circonstanciel',
              es: 'Complemento circunstancial',
            },
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'de lieu', es: 'de lugar (lieu)' },
              { fr: 'où ?', es: 'où ? (¿dónde?)' },
              'sous le manguier, dans la cour, à Dakar',
            ],
            [
              { fr: 'de temps', es: 'de tiempo (temps)' },
              { fr: 'quand ?', es: 'quand ? (¿cuándo?)' },
              'à midi, hier, pendant la nuit',
            ],
            [
              { fr: 'de cause', es: 'de causa (cause)' },
              { fr: 'pourquoi ?', es: 'pourquoi ? (¿por qué?)' },
              'à cause de la chaleur, grâce à toi',
            ],
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Supprimer** : « Nous mangeons. » Sans ses compléments circonstanciels, la phrase reste correcte.',
              es: '**Suprimir**: « Nous mangeons. » Sin sus complementos circunstanciales, la oración sigue siendo correcta.',
            },
            {
              fr: '**Déplacer** : « Sous le manguier, nous mangeons à midi. » Le groupe change de place et le sens reste le même.',
              es: '**Desplazar**: « Sous le manguier, nous mangeons à midi. » El grupo cambia de lugar y el sentido sigue igual.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une préposition ne suffit pas pour un COI',
            es: 'Una preposición no basta para un COI',
          },
          body: {
            fr: '« Léo ressemble à son père » et « Léo dort à la maison » ont un groupe qui commence par « à ».\n\n« à son père » ne se supprime pas et ne se déplace pas : c’est un COI. « à la maison » se supprime et se déplace (« À la maison, Léo dort ») : c’est un complément circonstanciel de lieu.',
            es: '« Léo ressemble à son père » y « Léo dort à la maison » tienen un grupo que empieza con « à ».\n\n« à son père » no se suprime ni se desplaza: es un COI. « à la maison » se suprime y se desplaza (« À la maison, Léo dort »): es un complemento circunstancial de lugar.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'D’autres circonstances existent',
            es: 'Existen otras circunstancias',
          },
          body: {
            fr: 'Un complément circonstanciel peut aussi dire comment se fait l’action : « Elle avance avec prudence. » C’est la manière. Les tests sont les mêmes : le groupe se supprime et se déplace.',
            es: 'Un complemento circunstancial también puede decir cómo se hace la acción: « Elle avance avec prudence. » Es el modo (*manière*). Las pruebas son las mismas: el grupo se suprime y se desplaza.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Lieu ou temps ?',
            es: '¿Lugar o tiempo?',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'cc-lieu', 'cc-temps'],
            sentences: [
              {
                tokens: [
                  { text: 'Hier,', tag: 'cc-temps' },
                  { text: 'mon cousin', tag: 'sujet' },
                  { text: 'a pêché', tag: 'verbe' },
                  { text: 'dans la rivière.', tag: 'cc-lieu' },
                ],
              },
              {
                tokens: [
                  { text: 'Le marché', tag: 'sujet' },
                  { text: 'ouvre', tag: 'verbe' },
                  { text: 'à six heures', tag: 'cc-temps' },
                  { text: 'sur la grande place.', tag: 'cc-lieu' },
                ],
              },
              {
                tokens: [
                  { text: 'Pendant la récréation,', tag: 'cc-temps' },
                  { text: 'les élèves', tag: 'sujet' },
                  { text: 'courent', tag: 'verbe' },
                  { text: 'sous le préau.', tag: 'cc-lieu' },
                ],
              },
              {
                tokens: [
                  { text: 'Chez ma tante,', tag: 'cc-lieu' },
                  { text: 'nous', tag: 'sujet' },
                  { text: 'dînons', tag: 'verbe' },
                  { text: 'tard.', tag: 'cc-temps' },
                ],
              },
              {
                tokens: [
                  { text: 'Les hirondelles', tag: 'sujet' },
                  { text: 'reviendront', tag: 'verbe' },
                  { text: 'au printemps.', tag: 'cc-temps' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Pose la question « où ? » ou « quand ? » après le verbe.',
            es: 'Haz la pregunta « où ? » o « quand ? » después del verbo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lieu-temps-cause',
            kind: 'classify',
            prompt: {
              fr: 'Quelle circonstance chaque groupe indique-t-il ?',
              es: '¿Qué circunstancia indica cada grupo?',
            },
            categories: [
              { id: 'lieu', label: { fr: 'Lieu', es: 'Lugar' } },
              { id: 'temps', label: { fr: 'Temps', es: 'Tiempo' } },
              { id: 'cause', label: { fr: 'Cause', es: 'Causa' } },
            ],
            items: [
              { id: 'g1', text: 'près du fleuve', category: 'lieu' },
              { id: 'g2', text: 'depuis lundi', category: 'temps' },
              { id: 'g3', text: 'à cause du vent', category: 'cause' },
              { id: 'g4', text: 'dans le bus', category: 'lieu' },
              { id: 'g5', text: 'grâce à son frère', category: 'cause' },
              { id: 'g6', text: 'ce matin', category: 'temps' },
            ],
            hint: {
              fr: 'Pose trois questions : où ? quand ? pourquoi ?',
              es: 'Haz tres preguntas: ¿dónde?, ¿cuándo?, ¿por qué?',
            },
            explanation: {
              fr: '« près du fleuve » et « dans le bus » répondent à « où ? ». « depuis lundi » et « ce matin » répondent à « quand ? ». « à cause du vent » et « grâce à son frère » répondent à « pourquoi ? ».',
              es: '« près du fleuve » y « dans le bus » responden a « où ? ». « depuis lundi » y « ce matin » responden a « quand ? ». « à cause du vent » y « grâce à son frère » responden a « pourquoi ? ».',
            },
          },
        },
      ],
    },
    {
      id: 'analyser-une-phrase',
      title: {
        fr: 'Analyser une phrase entière',
        es: 'Analizar una oración entera',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour donner la fonction de chaque groupe, garde toujours le même ordre : le verbe, le sujet, les groupes que l’on peut déplacer, puis ceux qui restent près du verbe.',
            es: 'Para dar la función de cada grupo, sigue siempre el mismo orden: el verbo, el sujeto, los grupos que se pueden desplazar y luego los que se quedan cerca del verbo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Analyser « Ce matin, Aïcha a offert un dessin à son maître dans la classe. »',
            es: 'Analizar « Ce matin, Aïcha a offert un dessin à son maître dans la classe. »',
          },
          steps: [
            {
              text: {
                fr: 'Le verbe : demain, on dirait « offrira ». Le verbe est « a offert ».',
                es: 'El verbo: mañana se diría « offrira ». El verbo es « a offert ».',
              },
            },
            {
              text: {
                fr: 'Le sujet : « C’est Aïcha qui a offert un dessin. » Le sujet est « Aïcha ».',
                es: 'El sujeto: « C’est Aïcha qui a offert un dessin. » El sujeto es « Aïcha ».',
              },
            },
            {
              text: {
                fr: 'Les groupes que l’on peut supprimer et déplacer : « Ce matin » (quand ?) et « dans la classe » (où ?). Ce sont des compléments circonstanciels.',
                es: 'Los grupos que se pueden suprimir y desplazar: « Ce matin » (¿cuándo?) y « dans la classe » (¿dónde?). Son complementos circunstanciales.',
              },
            },
            {
              text: {
                fr: 'Il reste « un dessin » : pas de préposition, et on peut dire « Aïcha l’a offert ». C’est le COD.',
                es: 'Queda « un dessin »: no hay preposición y se puede decir « Aïcha l’a offert ». Es el COD.',
              },
            },
            {
              text: {
                fr: 'Il reste « à son maître » : préposition « à », et on peut dire « Aïcha lui a offert un dessin ». C’est le COI.',
                es: 'Queda « à son maître »: preposición « à », y se puede decir « Aïcha lui a offert un dessin ». Es el COI.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Ce matin,', tag: 'cc-temps' },
                  { text: 'Aïcha', tag: 'sujet' },
                  { text: 'a offert', tag: 'verbe' },
                  { text: 'un dessin', tag: 'cod' },
                  { text: 'à son maître', tag: 'coi' },
                  { text: 'dans la classe.', tag: 'cc-lieu' },
                ],
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les tests qui séparent les compléments',
            es: 'Las pruebas que separan los complementos',
          },
          headers: [
            { fr: 'Fonction', es: 'Función' },
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Tests', es: 'Pruebas' },
          ],
          rows: [
            [
              'COD',
              'qui ? quoi ?',
              {
                fr: 'Ne se déplace pas. Pas de préposition. Se remplace par le, la, l’, les.',
                es: 'No se desplaza. Sin preposición. Se reemplaza por le, la, l’, les.',
              },
            ],
            [
              'COI',
              'à qui ? à quoi ? de qui ? de quoi ?',
              {
                fr: 'Ne se déplace pas. Commence par « à » ou « de ». Se remplace souvent par lui, leur.',
                es: 'No se desplaza. Empieza con « à » o « de ». Se reemplaza a menudo por lui, leur.',
              },
            ],
            [
              {
                fr: 'Complément circonstanciel',
                es: 'Complemento circunstancial',
              },
              'où ? quand ? pourquoi ?',
              {
                fr: 'Se supprime et se déplace.',
                es: 'Se suprime y se desplaza.',
              },
            ],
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
            tags: ['sujet', 'verbe', 'cod', 'coi', 'cc'],
            sentences: [
              {
                tokens: [
                  { text: 'Dimanche,', tag: 'cc' },
                  { text: 'Pablo', tag: 'sujet' },
                  { text: 'a montré', tag: 'verbe' },
                  { text: 'ses photos', tag: 'cod' },
                  { text: 'à ses amis.', tag: 'coi' },
                ],
              },
              {
                tokens: [
                  { text: 'L’arbitre', tag: 'sujet' },
                  { text: 'arrête', tag: 'verbe' },
                  { text: 'le match', tag: 'cod' },
                  { text: 'à cause de la pluie.', tag: 'cc' },
                ],
              },
              {
                tokens: [
                  { text: 'Dans le jardin,', tag: 'cc' },
                  { text: 'les poules', tag: 'sujet' },
                  { text: 'picorent', tag: 'verbe' },
                  { text: 'des graines.', tag: 'cod' },
                ],
              },
              {
                tokens: [
                  { text: 'Grâce à sa lampe,', tag: 'cc' },
                  { text: 'Inès', tag: 'sujet' },
                  { text: 'lit', tag: 'verbe' },
                  { text: 'un roman', tag: 'cod' },
                  { text: 'sous la couverture.', tag: 'cc' },
                ],
              },
              {
                tokens: [
                  { text: 'Le guide', tag: 'sujet' },
                  { text: 'parle', tag: 'verbe' },
                  { text: 'aux visiteurs', tag: 'coi' },
                  { text: 'devant le musée.', tag: 'cc' },
                ],
              },
              {
                tokens: [
                  { text: 'Chaque soir,', tag: 'cc' },
                  { text: 'Malia', tag: 'sujet' },
                  { text: 'téléphone', tag: 'verbe' },
                  { text: 'à sa grand-mère.', tag: 'coi' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Ici, tous les compléments circonstanciels portent la même étiquette, qu’ils disent le lieu, le temps ou la cause.',
            es: 'Aquí todos los complementos circunstanciales llevan la misma etiqueta, digan el lugar, el tiempo o la causa.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le **sujet** commande l’accord du verbe. On le trouve en l’encadrant avec « C’est… qui » ou « Ce sont… qui ».',
      es: 'El **sujeto** manda en la concordancia del verbo. Se encuentra encerrándolo entre « C’est… qui » o « Ce sont… qui ».',
    },
    {
      fr: 'Le **COD** complète le verbe sans préposition. On le remplace par « le », « la », « l’ » ou « les ».',
      es: 'El **COD** completa el verbo sin preposición. Se reemplaza por « le », « la », « l’ » o « les ».',
    },
    {
      fr: 'Le **COI** complète le verbe avec la préposition « à » ou « de ». On le remplace souvent par « lui » ou « leur ».',
      es: 'El **COI** completa el verbo con la preposición « à » o « de ». Se reemplaza a menudo por « lui » o « leur ».',
    },
    {
      fr: 'Un **complément circonstanciel** dit où, quand ou pourquoi. On peut le supprimer et le déplacer.',
      es: 'Un **complemento circunstancial** dice dónde, cuándo o por qué. Se puede suprimir y desplazar.',
    },
  ],
  terms: [
    {
      term: { fr: 'fonction', es: 'fonction (función)' },
      definition: {
        fr: 'Le rôle d’un mot ou d’un groupe dans une phrase : sujet, COD, complément circonstanciel.',
        es: 'El papel de una palabra o de un grupo en una oración: sujeto, COD, complemento circunstancial.',
      },
    },
    {
      term: { fr: 'sujet', es: 'sujet (sujeto)' },
      definition: {
        fr: 'Le mot ou le groupe qui commande l’accord du verbe. Il dit souvent qui fait l’action.',
        es: 'La palabra o el grupo que manda en la concordancia del verbo. Suele decir quién hace la acción.',
      },
    },
    {
      term: {
        fr: 'complément d’objet direct (COD)',
        es: 'complément d’objet direct, COD (objeto directo)',
      },
      definition: {
        fr: 'Complément relié au verbe sans préposition. Il répond à « qui ? » ou « quoi ? ».',
        es: 'Complemento unido al verbo sin preposición. Responde a « qui ? » o « quoi ? ».',
      },
    },
    {
      term: {
        fr: 'complément d’objet indirect (COI)',
        es: 'complément d’objet indirect, COI (objeto indirecto)',
      },
      definition: {
        fr: 'Complément relié au verbe par la préposition « à » ou « de ».',
        es: 'Complemento unido al verbo por la preposición « à » o « de ».',
      },
    },
    {
      term: {
        fr: 'complément circonstanciel (CC)',
        es: 'complément circonstanciel, CC (complemento circunstancial)',
      },
      definition: {
        fr: 'Groupe qui précise le lieu, le temps ou la cause de l’action. On peut le supprimer et le déplacer.',
        es: 'Grupo que precisa el lugar, el tiempo o la causa de la acción. Se puede suprimir y desplazar.',
      },
    },
    {
      term: { fr: 'verbe conjugué', es: 'verbe conjugué (verbo conjugado)' },
      definition: {
        fr: 'Le verbe tel qu’il apparaît dans la phrase, avec son temps et sa personne : « arrête », « a offert ».',
        es: 'El verbo tal como aparece en la oración, con su tiempo y su persona: « arrête », « a offert ».',
      },
    },
  ],
  practice: [
    {
      id: 'trouver-verbe',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le verbe conjugué dans « Les pirogues glissent sur le fleuve » ?',
        es: '¿Cuál es el verbo conjugado en « Les pirogues glissent sur le fleuve »?',
      },
      options: [
        { id: 'a', text: 'pirogues' },
        { id: 'b', text: 'glissent' },
        { id: 'c', text: 'sur' },
        { id: 'd', text: 'fleuve' },
      ],
      answer: 'b',
      hint: {
        fr: 'Mets la phrase au futur : quel mot change ?',
        es: 'Pon la oración en futuro: ¿qué palabra cambia?',
      },
      explanation: {
        fr: 'Au futur : « Les pirogues glisseront sur le fleuve. » Le mot qui change, « glissent », est le verbe.',
        es: 'En futuro: « Les pirogues glisseront sur le fleuve. » La palabra que cambia, « glissent », es el verbo.',
      },
    },
    {
      id: 'ecrire-sujet',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le sujet de cette phrase : « Dans la forêt chantent mille oiseaux. »',
        es: 'Escribe el sujeto de esta oración: « Dans la forêt chantent mille oiseaux. »',
      },
      answers: ['mille oiseaux'],
      hint: {
        fr: 'Complète : « Ce sont … qui chantent. »',
        es: 'Completa: « Ce sont … qui chantent. »',
      },
      explanation: {
        fr: '« Ce sont mille oiseaux qui chantent dans la forêt. » Le sujet « mille oiseaux » est placé après le verbe.',
        es: '« Ce sont mille oiseaux qui chantent dans la forêt. » El sujeto « mille oiseaux » está después del verbo.',
      },
    },
    {
      id: 'trier-cod-coi',
      kind: 'classify',
      prompt: {
        fr: 'Le groupe entre crochets est-il un COD ou un COI ?',
        es: 'El grupo entre corchetes, ¿es un COD o un COI?',
      },
      categories: [
        { id: 'cod', label: 'COD' },
        { id: 'coi', label: 'COI' },
      ],
      items: [
        { id: 'c1', text: 'Elle regarde [la lune].', category: 'cod' },
        { id: 'c2', text: 'Tu réponds [à la maîtresse].', category: 'coi' },
        { id: 'c3', text: 'Nous attendons [le bus].', category: 'cod' },
        { id: 'c4', text: 'Il obéit [à ses parents].', category: 'coi' },
        { id: 'c5', text: 'Je range [mes affaires].', category: 'cod' },
        { id: 'c6', text: 'Vous parlez [de votre voyage].', category: 'coi' },
      ],
      hint: {
        fr: 'Regarde le premier mot du groupe : est-ce une préposition ?',
        es: 'Mira la primera palabra del grupo: ¿es una preposición?',
      },
      explanation: {
        fr: '« la lune », « le bus » et « mes affaires » suivent le verbe sans préposition : COD. Les trois autres commencent par « à » ou « de » : COI.',
        es: '« la lune », « le bus » y « mes affaires » siguen al verbo sin preposición: COD. Los otros tres empiezan con « à » o « de »: COI.',
      },
    },
    {
      id: 'vrai-faux-aide',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Zoé aide son voisin », le groupe « son voisin » est un COI.',
        es: 'En « Zoé aide son voisin », el grupo « son voisin » es un COI.',
      },
      answer: false,
      hint: {
        fr: 'Y a-t-il une préposition devant « son voisin » ? Essaie le pronom « le ».',
        es: '¿Hay una preposición delante de « son voisin »? Prueba con el pronombre « le ».',
      },
      explanation: {
        fr: 'Faux. Il n’y a pas de préposition et on dit « Zoé l’aide » : « son voisin » est un COD. En espagnol, on dirait « ayuda a su vecino », mais en français on ne met pas « à ».',
        es: 'Falso. No hay preposición y se dice « Zoé l’aide »: « son voisin » es un COD. En español se diría « ayuda a su vecino », pero en francés no se pone « à ».',
      },
    },
    {
      id: 'pronoms-le-leur',
      kind: 'cloze',
      prompt: {
        fr: 'Remplace chaque complément par le bon pronom.',
        es: 'Reemplaza cada complemento por el pronombre correcto.',
      },
      text: '« Le facteur dépose le colis. » → « Le facteur {1} dépose. » « Nina écrit à ses cousins. » → « Nina {2} écrit. »',
      gaps: [
        { id: '1', options: ['le', 'lui', 'leur'], answer: 0 },
        { id: '2', options: ['les', 'lui', 'leur'], answer: 2 },
      ],
      hint: {
        fr: 'Cherche d’abord si le complément commence par une préposition.',
        es: 'Busca primero si el complemento empieza con una preposición.',
      },
      explanation: {
        fr: '« le colis » est un COD masculin singulier : « le ». « à ses cousins » est un COI au pluriel : « leur ».',
        es: '« le colis » es un COD masculino singular: « le ». « à ses cousins » es un COI en plural: « leur ».',
      },
    },
    {
      id: 'relier-question-fonction',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque question à la fonction qu’elle aide à trouver.',
        es: 'Une cada pregunta con la función que ayuda a encontrar.',
      },
      pairs: [
        { id: 'q1', left: 'qui ? quoi ?', right: 'COD' },
        { id: 'q2', left: 'à qui ? de quoi ?', right: 'COI' },
        {
          id: 'q3',
          left: 'où ?',
          right: { fr: 'CC de lieu', es: 'CC de lugar' },
        },
        {
          id: 'q4',
          left: 'quand ?',
          right: { fr: 'CC de temps', es: 'CC de tiempo' },
        },
        {
          id: 'q5',
          left: 'pourquoi ?',
          right: { fr: 'CC de cause', es: 'CC de causa' },
        },
      ],
      hint: {
        fr: 'Pose chaque question après le verbe de « Hier, Tom a écrit une lettre à Léa dans sa chambre. »',
        es: 'Haz cada pregunta después del verbo de « Hier, Tom a écrit une lettre à Léa dans sa chambre. »',
      },
      explanation: {
        fr: 'Sans préposition dans la question : COD. Avec « à » ou « de » : COI. « où ? », « quand ? » et « pourquoi ? » trouvent les compléments circonstanciels de lieu, de temps et de cause.',
        es: 'Sin preposición en la pregunta: COD. Con « à » o « de »: COI. « où ? », « quand ? » y « pourquoi ? » encuentran los complementos circunstanciales de lugar, de tiempo y de causa.',
      },
    },
    {
      id: 'cc-de-temps',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Le soir, les grenouilles chantent près de la mare », quel groupe est un complément circonstanciel de temps ?',
        es: 'En « Le soir, les grenouilles chantent près de la mare », ¿qué grupo es un complemento circunstancial de tiempo?',
      },
      options: [
        { id: 'a', text: 'Le soir' },
        { id: 'b', text: 'les grenouilles' },
        { id: 'c', text: 'près de la mare' },
      ],
      answer: 'a',
      hint: {
        fr: 'Quel groupe répond à la question « quand ? » ?',
        es: '¿Qué grupo responde a la pregunta « quand ? »?',
      },
      explanation: {
        fr: '« Le soir » répond à « quand ? » : c’est un CC de temps. « près de la mare » répond à « où ? » : c’est un CC de lieu. « les grenouilles » est le sujet.',
        es: '« Le soir » responde a « quand ? »: es un CC de tiempo. « près de la mare » responde a « où ? »: es un CC de lugar. « les grenouilles » es el sujeto.',
      },
    },
    {
      id: 'groupes-supprimables',
      kind: 'multi',
      prompt: {
        fr: 'Dans « Hier, Omar a perdu ses clés dans le bus à cause de sa poche trouée », coche les groupes que l’on peut supprimer.',
        es: 'En « Hier, Omar a perdu ses clés dans le bus à cause de sa poche trouée », marca los grupos que se pueden suprimir.',
      },
      options: [
        { id: 'a', text: 'Hier' },
        { id: 'b', text: 'Omar' },
        { id: 'c', text: 'ses clés' },
        { id: 'd', text: 'dans le bus' },
        { id: 'e', text: 'à cause de sa poche trouée' },
      ],
      answers: ['a', 'd', 'e'],
      hint: {
        fr: 'Les groupes que l’on peut supprimer sont les compléments circonstanciels.',
        es: 'Los grupos que se pueden suprimir son los complementos circunstanciales.',
      },
      explanation: {
        fr: '« Omar a perdu ses clés. » reste une phrase correcte. « Hier » (temps), « dans le bus » (lieu) et « à cause de sa poche trouée » (cause) sont des compléments circonstanciels.',
        es: '« Omar a perdu ses clés. » sigue siendo una oración correcta. « Hier » (tiempo), « dans le bus » (lugar) y « à cause de sa poche trouée » (causa) son complementos circunstanciales.',
      },
    },
    {
      id: 'ordre-des-fonctions',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Forme une phrase dans cet ordre : sujet, verbe, COD, COI, complément circonstanciel de temps.',
        es: 'Forma una oración en este orden: sujeto, verbo, COD, COI, complemento circunstancial de tiempo.',
      },
      items: [
        { id: 'o1', text: 'Ma tante' },
        { id: 'o2', text: 'envoie' },
        { id: 'o3', text: 'un colis' },
        { id: 'o4', text: 'à ses neveux' },
        { id: 'o5', text: 'chaque mois.' },
      ],
      hint: {
        fr: 'Le COD n’a pas de préposition. Le COI commence par « à ».',
        es: 'El COD no tiene preposición. El COI empieza con « à ».',
      },
      explanation: {
        fr: '« Ma tante envoie un colis à ses neveux chaque mois. » Elle envoie quoi ? Un colis (COD). À qui ? À ses neveux (COI). Quand ? Chaque mois (CC de temps).',
        es: '« Ma tante envoie un colis à ses neveux chaque mois. » ¿Qué envía? Un colis (COD). ¿A quién? À ses neveux (COI). ¿Cuándo? Chaque mois (CC de tiempo).',
      },
    },
    {
      id: 'coi-ou-cc',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle phrase le groupe qui commence par « à » est-il un complément circonstanciel ?',
        es: '¿En qué oración el grupo que empieza con « à » es un complemento circunstancial?',
      },
      options: [
        { id: 'a', text: 'Lucas pense à son match.' },
        { id: 'b', text: 'Lucas téléphone à son oncle.' },
        { id: 'c', text: 'Lucas déjeune à la cantine.' },
      ],
      answer: 'c',
      hint: {
        fr: 'Essaie de déplacer le groupe au début de chaque phrase.',
        es: 'Intenta desplazar el grupo al principio de cada oración.',
      },
      explanation: {
        fr: '« À la cantine, Lucas déjeune. » Le groupe se déplace et se supprime : c’est un CC de lieu. Dans les deux autres phrases, le groupe reste attaché au verbe : c’est un COI.',
        es: '« À la cantine, Lucas déjeune. » El grupo se desplaza y se suprime: es un CC de lugar. En las otras dos oraciones el grupo sigue pegado al verbo: es un COI.',
      },
    },
    {
      id: 'probleme-voir-a',
      kind: 'choice',
      prompt: {
        fr: 'Amina écrit : « Je vois à mon amie tous les jours. » Son professeur barre un mot. Lequel, et pourquoi ?',
        es: 'Amina escribe: « Je vois à mon amie tous les jours. » Su profesor tacha una palabra. ¿Cuál, y por qué?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: '« à » : le verbe « voir » se construit avec un COD, sans préposition.',
            es: '« à »: el verbo « voir » se construye con un COD, sin preposición.',
          },
        },
        {
          id: 'b',
          text: {
            fr: '« mon » : il faudrait « ma » devant « amie ».',
            es: '« mon »: debería ser « ma » delante de « amie ».',
          },
        },
        {
          id: 'c',
          text: {
            fr: '« tous » : ce mot ne s’accorde pas.',
            es: '« tous »: esa palabra no concuerda.',
          },
        },
        {
          id: 'd',
          text: {
            fr: '« les » : il manque un nom après lui.',
            es: '« les »: falta un sustantivo después.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Remplace « mon amie » par un pronom : dis-tu « je la vois » ou « je lui vois » ?',
        es: 'Reemplaza « mon amie » por un pronombre: ¿se dice « je la vois » o « je lui vois »?',
      },
      explanation: {
        fr: 'On écrit « Je vois mon amie tous les jours ». « mon amie » est un COD : « Je la vois ». On garde « mon » devant « amie » parce que ce nom commence par une voyelle.',
        es: 'Se escribe « Je vois mon amie tous les jours ». « mon amie » es un COD: « Je la vois ». Se conserva « mon » delante de « amie » porque ese sustantivo empieza con vocal.',
      },
    },
    {
      id: 'probleme-ecrire-cod',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le COD de cette phrase : « À la fin du match, l’entraîneur félicite ses joueuses. »',
        es: 'Escribe el COD de esta oración: « À la fin du match, l’entraîneur félicite ses joueuses. »',
      },
      answers: ['ses joueuses'],
      hint: {
        fr: 'Quel groupe peux-tu remplacer par « les » devant le verbe ?',
        es: '¿Qué grupo puedes reemplazar por « les » delante del verbo?',
      },
      explanation: {
        fr: '« L’entraîneur les félicite » : « ses joueuses » est le COD. « À la fin du match » se déplace et se supprime : c’est un CC de temps.',
        es: '« L’entraîneur les félicite »: « ses joueuses » es el COD. « À la fin du match » se desplaza y se suprime: es un CC de tiempo.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-sujet-inverse',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le sujet de « Sur la colline brille une petite lumière » ?',
        es: '¿Cuál es el sujeto de « Sur la colline brille une petite lumière »?',
      },
      options: [
        { id: 'a', text: 'Sur la colline' },
        { id: 'b', text: 'une petite lumière' },
        { id: 'c', text: 'la colline' },
        { id: 'd', text: 'brille' },
      ],
      answer: 'b',
      explanation: {
        fr: '« C’est une petite lumière qui brille sur la colline. » Le sujet est placé après le verbe. « Sur la colline » indique le lieu.',
        es: '« C’est une petite lumière qui brille sur la colline. » El sujeto está después del verbo. « Sur la colline » indica el lugar.',
      },
    },
    {
      id: 'quiz-cod',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Ibrahim nourrit les chèvres », quelle est la fonction de « les chèvres » ?',
        es: 'En « Ibrahim nourrit les chèvres », ¿cuál es la función de « les chèvres »?',
      },
      options: [
        { id: 'a', text: 'COD' },
        { id: 'b', text: 'COI' },
        { id: 'c', text: { fr: 'sujet', es: 'sujeto' } },
        {
          id: 'd',
          text: {
            fr: 'complément circonstanciel de lieu',
            es: 'complemento circunstancial de lugar',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Il nourrit qui ? Les chèvres. Pas de préposition, et on peut dire « Ibrahim les nourrit » : c’est un COD.',
        es: 'Il nourrit qui ? Les chèvres. No hay preposición y se puede decir « Ibrahim les nourrit »: es un COD.',
      },
    },
    {
      id: 'quiz-coi',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Elle sourit à son petit frère », le groupe « à son petit frère » est un COI.',
        es: 'En « Elle sourit à son petit frère », el grupo « à son petit frère » es un COI.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Le groupe commence par « à » et se remplace par « lui » : « Elle lui sourit. »',
        es: 'Verdadero. El grupo empieza con « à » y se reemplaza por « lui »: « Elle lui sourit. »',
      },
    },
    {
      id: 'quiz-circonstances',
      kind: 'classify',
      prompt: {
        fr: 'Quelle circonstance chaque groupe indique-t-il ?',
        es: '¿Qué circunstancia indica cada grupo?',
      },
      categories: [
        { id: 'lieu', label: { fr: 'Lieu', es: 'Lugar' } },
        { id: 'temps', label: { fr: 'Temps', es: 'Tiempo' } },
        { id: 'cause', label: { fr: 'Cause', es: 'Causa' } },
      ],
      items: [
        { id: 'k1', text: 'devant la gare', category: 'lieu' },
        { id: 'k2', text: 'la semaine prochaine', category: 'temps' },
        { id: 'k3', text: 'à cause du bruit', category: 'cause' },
        { id: 'k4', text: 'en Bolivie', category: 'lieu' },
        { id: 'k5', text: 'depuis hier', category: 'temps' },
        { id: 'k6', text: 'grâce à ses amis', category: 'cause' },
      ],
      explanation: {
        fr: '« devant la gare » et « en Bolivie » répondent à « où ? ». « la semaine prochaine » et « depuis hier » répondent à « quand ? ». « à cause du bruit » et « grâce à ses amis » répondent à « pourquoi ? ».',
        es: '« devant la gare » y « en Bolivie » responden a « où ? ». « la semaine prochaine » y « depuis hier » responden a « quand ? ». « à cause du bruit » y « grâce à ses amis » responden a « pourquoi ? ».',
      },
    },
    {
      id: 'quiz-pronoms',
      kind: 'cloze',
      prompt: {
        fr: 'Remplace chaque complément par le bon pronom.',
        es: 'Reemplaza cada complemento por el pronombre correcto.',
      },
      text: '« Tu ranges tes jouets. » → « Tu {1} ranges. » « Il parle à sa voisine. » → « Il {2} parle. »',
      gaps: [
        { id: '1', options: ['les', 'leur', 'lui'], answer: 0 },
        { id: '2', options: ['la', 'lui', 'leur'], answer: 1 },
      ],
      explanation: {
        fr: '« tes jouets » est un COD au pluriel : « les ». « à sa voisine » est un COI au singulier : « lui », pour une fille comme pour un garçon.',
        es: '« tes jouets » es un COD en plural: « les ». « à sa voisine » es un COI en singular: « lui », tanto para una chica como para un chico.',
      },
    },
    {
      id: 'quiz-cc',
      kind: 'multi',
      prompt: {
        fr: 'Dans « Mardi, Chloé a prêté sa gomme à Hugo dans la classe », coche les compléments circonstanciels.',
        es: 'En « Mardi, Chloé a prêté sa gomme à Hugo dans la classe », marca los complementos circunstanciales.',
      },
      options: [
        { id: 'a', text: 'Mardi' },
        { id: 'b', text: 'Chloé' },
        { id: 'c', text: 'sa gomme' },
        { id: 'd', text: 'à Hugo' },
        { id: 'e', text: 'dans la classe' },
      ],
      answers: ['a', 'e'],
      explanation: {
        fr: '« Mardi » (quand ?) et « dans la classe » (où ?) se suppriment et se déplacent. « sa gomme » est le COD et « à Hugo » le COI.',
        es: '« Mardi » (¿cuándo?) y « dans la classe » (¿dónde?) se suprimen y se desplazan. « sa gomme » es el COD y « à Hugo » el COI.',
      },
    },
    {
      id: 'quiz-test-deplacement',
      kind: 'choice',
      prompt: {
        fr: 'Quel test prouve que « dans le parc » est un complément circonstanciel dans « Les enfants courent dans le parc » ?',
        es: '¿Qué prueba demuestra que « dans le parc » es un complemento circunstancial en « Les enfants courent dans le parc »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'On peut le déplacer : « Dans le parc, les enfants courent. »',
            es: 'Se puede desplazar: « Dans le parc, les enfants courent. »',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'On peut le remplacer par « le ».',
            es: 'Se puede reemplazar por « le ».',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Il commence par une préposition.',
            es: 'Empieza con una preposición.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Il est placé après le verbe.',
            es: 'Está colocado después del verbo.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Parmi ces quatre réponses, seul le déplacement le prouve. Un COI commence aussi par une préposition, et un COD est aussi placé après le verbe.',
        es: 'Entre estas cuatro respuestas, solo el desplazamiento lo demuestra. Un COI también empieza con una preposición, y un COD también va después del verbo.',
      },
    },
    {
      id: 'quiz-analyse',
      kind: 'match',
      prompt: {
        fr: 'Dans « Demain, Paul écrira une carte à sa marraine », relie chaque groupe à sa fonction.',
        es: 'En « Demain, Paul écrira une carte à sa marraine », une cada grupo con su función.',
      },
      pairs: [
        {
          id: 'a1',
          left: 'Demain',
          right: { fr: 'CC de temps', es: 'CC de tiempo' },
        },
        { id: 'a2', left: 'Paul', right: { fr: 'sujet', es: 'sujeto' } },
        { id: 'a3', left: 'écrira', right: { fr: 'verbe', es: 'verbo' } },
        { id: 'a4', left: 'une carte', right: 'COD' },
        { id: 'a5', left: 'à sa marraine', right: 'COI' },
      ],
      explanation: {
        fr: 'Paul fait l’action : sujet. Il écrira quoi ? Une carte (COD). À qui ? À sa marraine (COI). Quand ? Demain (CC de temps).',
        es: 'Paul hace la acción: sujeto. ¿Qué escribirá? Une carte (COD). ¿A quién? À sa marraine (COI). ¿Cuándo? Demain (CC de tiempo).',
      },
    },
  ],
  flashcards: [
    {
      id: 'trouver-sujet',
      front: {
        fr: 'Comment trouver le sujet d’un verbe ?',
        es: '¿Cómo se encuentra el sujeto de un verbo?',
      },
      back: {
        fr: 'En l’encadrant avec « C’est… qui » ou « Ce sont… qui ».',
        es: 'Encerrándolo entre « C’est… qui » o « Ce sont… qui ».',
      },
    },
    {
      id: 'definition-cod',
      front: { fr: 'Qu’est-ce qu’un COD ?', es: '¿Qué es un COD?' },
      back: {
        fr: 'Un complément du verbe sans préposition. On le remplace par le, la, l’, les.',
        es: 'Un complemento del verbo sin preposición. Se reemplaza por le, la, l’, les.',
      },
    },
    {
      id: 'definition-coi',
      front: { fr: 'Qu’est-ce qu’un COI ?', es: '¿Qué es un COI?' },
      back: {
        fr: 'Un complément du verbe introduit par « à » ou « de ». On le remplace souvent par lui, leur.',
        es: 'Un complemento del verbo introducido por « à » o « de ». Se reemplaza a menudo por lui, leur.',
      },
    },
    {
      id: 'tests-cc',
      front: {
        fr: 'Quels tests reconnaissent un complément circonstanciel ?',
        es: '¿Qué pruebas reconocen un complemento circunstancial?',
      },
      back: {
        fr: 'On peut le supprimer et le déplacer.',
        es: 'Se puede suprimir y desplazar.',
      },
    },
    {
      id: 'questions-cc',
      front: {
        fr: 'Quelles questions trouvent le lieu, le temps et la cause ?',
        es: '¿Qué preguntas encuentran el lugar, el tiempo y la causa?',
      },
      back: {
        fr: 'Où ? Quand ? Pourquoi ?',
        es: 'Où ? (¿dónde?) Quand ? (¿cuándo?) Pourquoi ? (¿por qué?)',
      },
    },
    {
      id: 'je-vois-marie',
      front: {
        fr: '« Je vois Marie » : « Marie » est-il un COD ou un COI ?',
        es: '« Je vois Marie »: ¿« Marie » es un COD o un COI?',
      },
      back: {
        fr: 'Un COD : il n’y a pas de préposition, et on dit « Je la vois ».',
        es: 'Un COD: no hay preposición y se dice « Je la vois ».',
      },
    },
    {
      id: 'au-aux',
      front: {
        fr: 'Quelle préposition se cache dans « au » et « aux » ?',
        es: '¿Qué preposición se esconde en « au » y « aux »?',
      },
      back: {
        fr: '« à » : au = à + le, aux = à + les.',
        es: '« à »: au = à + le, aux = à + les.',
      },
    },
  ],
}
