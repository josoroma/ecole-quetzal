import type { Lesson } from '@/lib/content/schema'

export const CM2_METHODOLOGIE_MEMORISER_POUR_LONGTEMPS: Lesson = {
  slug: 'memoriser-pour-longtemps',
  title: {
    fr: 'Mémoriser pour longtemps : te tester et espacer',
    es: 'Memorizar por mucho tiempo: ponerte a prueba y espaciar',
  },
  summary: {
    fr: 'Tu vas voir pourquoi un souvenir s’efface, puis apprendre à te tester cahier fermé et à espacer tes révisions avec des cartes.',
    es: 'Vas a ver por qué un recuerdo se borra y luego aprender a ponerte a prueba con el cuaderno cerrado y a espaciar tus repasos con tarjetas.',
  },
  minutes: 35,
  objectives: [
    {
      fr: 'Je sais expliquer pourquoi j’oublie une leçon que je ne revois pas.',
      es: 'Sé explicar por qué olvido una lección que no repaso.',
    },
    {
      fr: 'Je sais me tester cahier fermé au lieu de relire.',
      es: 'Sé ponerme a prueba con el cuaderno cerrado en lugar de releer.',
    },
    {
      fr: 'Je sais espacer mes révisions sur plusieurs jours.',
      es: 'Sé espaciar mis repasos en varios días.',
    },
    {
      fr: 'Je sais fabriquer une carte question-réponse et utiliser les boîtes de révision de ce cours.',
      es: 'Sé hacer una tarjeta de pregunta y respuesta y usar las cajas de repaso de este curso.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'oublier',
      title: {
        fr: 'Pourquoi tu oublies ce que tu savais',
        es: 'Por qué olvidas lo que sabías',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Lundi, Tomás récite la table de 8 sans une erreur. Vendredi, il hésite à 8 × 7. Il n’a rien fait de travers : entre lundi et vendredi, il ne s’est plus servi de cette table.\n\nTa mémoire garde mieux ce qui revient. Un souvenir dont tu ne te sers plus devient de plus en plus difficile à retrouver. Quand tu vas le rechercher dans ta tête, il tient plus longtemps.',
            es: 'El lunes, Tomás recita la tabla del 8 sin un error. El viernes duda en 8 × 7. No hizo nada mal: entre el lunes y el viernes no volvió a usar esa tabla.\n\nTu memoria guarda mejor lo que vuelve. Un recuerdo que ya no usas se vuelve cada vez más difícil de encontrar. Cuando vas a buscarlo en tu cabeza, dura más tiempo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Regarde un souvenir s’effacer, puis reviens-y',
            es: 'Mira cómo se borra un recuerdo y luego vuelve a él',
          },
          lab: { id: 'memory-curve' },
          caption: {
            fr: 'Place une révision sur un jour et regarde la courbe remonter. C’est un modèle simplifié pour montrer l’idée, pas une mesure de ta mémoire.',
            es: 'Coloca un repaso en un día y mira cómo sube la curva. Es un modelo simplificado para mostrar la idea, no una medida de tu memoria.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Oublier est normal', es: 'Olvidar es normal' },
          body: {
            fr: 'Oublier une leçon vue une seule fois arrive à tout le monde. Cela ne dit rien de toi. Cela t’indique qu’il est temps d’y revenir.',
            es: 'Olvidar una lección que viste una sola vez le pasa a todo el mundo. Eso no dice nada de ti. Te indica que es hora de volver a ella.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-oubli',
            kind: 'choice',
            prompt: {
              fr: 'Vendredi, Tomás hésite sur la table de 8 qu’il savait lundi. Quelle est l’explication la plus probable ?',
              es: 'El viernes, Tomás duda en la tabla del 8 que se sabía el lunes. ¿Cuál es la explicación más probable?',
            },
            options: [
              {
                id: 'rappel',
                text: {
                  fr: 'Il ne s’en est pas servi depuis lundi.',
                  es: 'No la usó desde el lunes.',
                },
              },
              {
                id: 'doue',
                text: {
                  fr: 'Il n’est pas fait pour les mathématiques.',
                  es: 'No está hecho para las matemáticas.',
                },
              },
              {
                id: 'trop',
                text: {
                  fr: 'Il l’a trop bien apprise lundi.',
                  es: 'La aprendió demasiado bien el lunes.',
                },
              },
            ],
            answer: 'rappel',
            hint: {
              fr: 'Que s’est-il passé avec cette table entre lundi et vendredi ?',
              es: '¿Qué pasó con esa tabla entre el lunes y el viernes?',
            },
            explanation: {
              fr: 'Tomás savait sa table lundi : il est donc capable de l’apprendre. Elle s’est en partie effacée parce qu’il ne s’en est pas servi pendant quatre jours. Une courte révision l’aidera à revenir.',
              es: 'Tomás se sabía la tabla el lunes: entonces es capaz de aprenderla. Se borró en parte porque no la usó durante cuatro días. Un repaso corto la ayudará a volver.',
            },
          },
        },
      ],
    },
    {
      id: 'se-tester',
      title: {
        fr: 'Te tester au lieu de relire',
        es: 'Ponerte a prueba en lugar de releer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Relire sa leçon trois fois est agréable. Les phrases deviennent familières et on a l’impression de savoir. Mais reconnaître une phrase sous ses yeux et la retrouver seul sont deux choses différentes. Le jour de l’évaluation, le cahier est fermé.\n\n**Se tester**, c’est fermer le cahier et chercher la réponse dans sa tête : réciter, écrire sur un brouillon, répondre à une question.',
            es: 'Releer la lección tres veces es agradable. Las frases se vuelven familiares y uno tiene la impresión de saber. Pero reconocer una frase que tienes delante y encontrarla solo son dos cosas distintas. El día de la evaluación, el cuaderno está cerrado.\n\n**Ponerte a prueba** es cerrar el cuaderno y buscar la respuesta en tu cabeza: recitar, escribir en un borrador, responder una pregunta.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Une expérience de 2006',
            es: 'Un experimento de 2006',
          },
          body: {
            fr: 'En 2006, deux chercheurs américains, Henry Roediger et Jeffrey Karpicke, ont fait lire un texte à des étudiants. Un groupe l’a ensuite relu. L’autre a essayé de le rappeler sans le regarder.\n\nCinq minutes plus tard, le groupe qui avait relu réussissait mieux. Deux jours plus tard, puis une semaine plus tard, c’était l’inverse : ceux qui s’étaient testés se souvenaient de plus de choses. Dans une seconde expérience, ceux qui avaient seulement relu étaient pourtant les plus sûrs de bien se souvenir.',
            es: 'En 2006, dos investigadores estadounidenses, Henry Roediger y Jeffrey Karpicke, pidieron a unos estudiantes que leyeran un texto. Luego un grupo lo releyó. El otro trató de recordarlo sin mirarlo.\n\nCinco minutos después, al grupo que había releído le iba mejor. Dos días después, y luego una semana después, fue al revés: los que se habían puesto a prueba recordaban más cosas. Sin embargo, en un segundo experimento, los que solo habían releído eran los más seguros de que iban a recordar.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Te tester sur une leçon en quatre temps',
            es: 'Ponerte a prueba con una lección en cuatro tiempos',
          },
          steps: [
            {
              text: {
                fr: 'Lis la leçon une fois, attentivement.',
                es: 'Lee la lección una vez, con atención.',
              },
            },
            {
              text: {
                fr: '**Ferme le cahier.** Dis à voix haute ou écris sur un brouillon tout ce dont tu te souviens.',
                es: '**Cierra el cuaderno.** Di en voz alta o escribe en un borrador todo lo que recuerdas.',
              },
            },
            {
              text: {
                fr: 'Rouvre le cahier et compare. Coche ce que tu avais, entoure ce qui manquait.',
                es: 'Vuelve a abrir el cuaderno y compara. Marca lo que tenías y encierra en un círculo lo que faltaba.',
              },
            },
            {
              text: {
                fr: 'Referme le cahier et recommence avec ce qui manquait.',
                es: 'Cierra otra vez el cuaderno y empieza de nuevo con lo que faltaba.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quelques-unes des dix techniques d’étude classées en 2013 par John Dunlosky et quatre autres chercheurs',
            es: 'Algunas de las diez técnicas de estudio clasificadas en 2013 por John Dunlosky y otros cuatro investigadores',
          },
          headers: [
            { fr: 'Technique', es: 'Técnica' },
            { fr: 'Utilité pour apprendre', es: 'Utilidad para aprender' },
          ],
          rows: [
            [
              {
                fr: 'Se tester (réciter, répondre à des questions)',
                es: 'Ponerse a prueba (recitar, responder preguntas)',
              },
              { fr: 'Élevée', es: 'Alta' },
            ],
            [
              {
                fr: 'Espacer les révisions sur plusieurs jours',
                es: 'Espaciar los repasos en varios días',
              },
              { fr: 'Élevée', es: 'Alta' },
            ],
            [
              {
                fr: 'S’expliquer la leçon, se demander « pourquoi ? »',
                es: 'Explicarse la lección, preguntarse « ¿por qué? »',
              },
              { fr: 'Moyenne', es: 'Media' },
            ],
            [
              {
                fr: 'Mélanger plusieurs types d’exercices',
                es: 'Mezclar varios tipos de ejercicios',
              },
              { fr: 'Moyenne', es: 'Media' },
            ],
            [
              { fr: 'Relire', es: 'Releer' },
              { fr: 'Faible', es: 'Baja' },
            ],
            [
              { fr: 'Surligner', es: 'Resaltar con marcador' },
              { fr: 'Faible', es: 'Baja' },
            ],
            [
              { fr: 'Résumer', es: 'Resumir' },
              { fr: 'Faible', es: 'Baja' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'L’impression de savoir',
            es: 'La impresión de saber',
          },
          body: {
            fr: 'Après une relecture, tu te sens prêt parce que le texte t’est devenu familier. Cette impression ne dit pas ce que tu retrouveras seul. Pour savoir où tu en es, ferme le cahier et teste-toi.',
            es: 'Después de releer te sientes listo porque el texto se te hizo familiar. Esa impresión no dice lo que vas a encontrar solo. Para saber cómo vas, cierra el cuaderno y ponte a prueba.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-conseil-aicha',
            kind: 'choice',
            prompt: {
              fr: 'Aïcha a une leçon de géographie à savoir pour jeudi. Que lui conseilles-tu ?',
              es: 'Aïcha tiene que saberse una lección de geografía para el jueves. ¿Qué le aconsejas?',
            },
            options: [
              {
                id: 'tester',
                text: {
                  fr: 'Lire la leçon, fermer le cahier et écrire ce dont elle se souvient.',
                  es: 'Leer la lección, cerrar el cuaderno y escribir lo que recuerda.',
                },
              },
              {
                id: 'relire',
                text: {
                  fr: 'Relire la leçon cinq fois de suite.',
                  es: 'Releer la lección cinco veces seguidas.',
                },
              },
              {
                id: 'surligner',
                text: {
                  fr: 'Surligner toute la leçon en jaune.',
                  es: 'Resaltar toda la lección con amarillo.',
                },
              },
              {
                id: 'recopier',
                text: {
                  fr: 'Recopier la leçon mot à mot en la regardant.',
                  es: 'Copiar la lección palabra por palabra mirándola.',
                },
              },
            ],
            answer: 'tester',
            hint: {
              fr: 'Dans quelle proposition Aïcha cherche-t-elle la réponse dans sa tête ?',
              es: '¿En cuál propuesta Aïcha busca la respuesta en su cabeza?',
            },
            explanation: {
              fr: 'Écrire cahier fermé est un test : Aïcha retrouve la leçon seule, comme jeudi. Dans les trois autres propositions, la leçon reste sous ses yeux.',
              es: 'Escribir con el cuaderno cerrado es una prueba: Aïcha encuentra la lección sola, como el jueves. En las otras tres propuestas, la lección sigue delante de sus ojos.',
            },
          },
        },
      ],
    },
    {
      id: 'espacer',
      title: {
        fr: 'Espacer tes révisions sur plusieurs jours',
        es: 'Espaciar tus repasos en varios días',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Naïma et Linh ont la même évaluation lundi prochain. Naïma révise 40 minutes dimanche soir. Linh révise 10 minutes lundi, 10 minutes mardi, 10 minutes jeudi et 10 minutes dimanche. Elles ont travaillé le même temps.\n\nLinh **espace** ses révisions : elle laisse passer un ou plusieurs jours entre deux séances sur la même leçon.',
            es: 'Naïma y Linh tienen la misma evaluación el próximo lunes. Naïma repasa 40 minutos el domingo por la noche. Linh repasa 10 minutos el lunes, 10 el martes, 10 el jueves y 10 el domingo. Las dos trabajaron el mismo tiempo.\n\nLinh **espacia** sus repasos: deja pasar uno o varios días entre dos sesiones sobre la misma lección.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le même temps, réparti autrement',
            es: 'El mismo tiempo, repartido de otra manera',
          },
          visual: {
            kind: 'table',
            headers: [{ fr: 'Jour', es: 'Día' }, 'Naïma', 'Linh'],
            rows: [
              [{ fr: 'Lundi', es: 'Lunes' }, '0 min', '10 min'],
              [{ fr: 'Mardi', es: 'Martes' }, '0 min', '10 min'],
              [{ fr: 'Jeudi', es: 'Jueves' }, '0 min', '10 min'],
              [{ fr: 'Dimanche', es: 'Domingo' }, '40 min', '10 min'],
              ['Total', '40 min', '40 min'],
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: '317 expériences comparées',
            es: '317 experimentos comparados',
          },
          body: {
            fr: 'En 2006, Nicholas Cepeda et quatre autres chercheurs ont rassemblé les résultats de 317 expériences. Leur conclusion : des révisions espacées font retenir plus longtemps que des révisions groupées en une seule fois.\n\nEn 2008, la même équipe a montré que le bon écart dépend de la date du contrôle. Pour retenir pendant une semaine, le meilleur écart entre deux révisions était d’un à trois jours environ. Pour retenir pendant un an, il se comptait en semaines.',
            es: 'En 2006, Nicholas Cepeda y otros cuatro investigadores reunieron los resultados de 317 experimentos. Su conclusión: los repasos espaciados hacen recordar más tiempo que los repasos agrupados en una sola vez.\n\nEn 2008, el mismo equipo mostró que la separación adecuada depende de la fecha del examen. Para recordar durante una semana, la mejor separación entre dos repasos era de uno a tres días aproximadamente. Para recordar durante un año, se contaba en semanas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Garde la courbe au-dessus de la ligne',
            es: 'Mantén la curva por encima de la línea',
          },
          lab: { id: 'memory-curve' },
          caption: {
            fr: 'Essaie d’abord une seule révision, puis plusieurs révisions espacées. Compare les deux courbes.',
            es: 'Prueba primero con un solo repaso y luego con varios repasos espaciados. Compara las dos curvas.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Tout réviser la veille',
            es: 'Repasar todo la víspera',
          },
          body: {
            fr: 'Tout garder pour la veille peut marcher pour le lendemain matin. Les semaines suivantes, il en reste moins qu’avec des révisions espacées. Or la leçon suivante s’appuie souvent sur celle-là.',
            es: 'Dejar todo para la víspera puede funcionar para la mañana siguiente. En las semanas que siguen queda menos que con repasos espaciados. Y la lección siguiente muchas veces se apoya en esa.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-plan-diego',
            kind: 'choice',
            prompt: {
              fr: 'Diego a une évaluation dans une semaine. Il peut y consacrer 40 minutes en tout. Quel plan choisit-il ?',
              es: 'Diego tiene una evaluación dentro de una semana. Puede dedicarle 40 minutos en total. ¿Qué plan elige?',
            },
            options: [
              {
                id: 'etale',
                text: {
                  fr: '4 séances de 10 minutes, à deux jours d’écart',
                  es: '4 sesiones de 10 minutos, con dos días de separación',
                },
              },
              {
                id: 'veille',
                text: {
                  fr: '40 minutes la veille au soir',
                  es: '40 minutos la víspera por la noche',
                },
              },
              {
                id: 'aujourdhui',
                text: {
                  fr: '40 minutes aujourd’hui, puis plus rien',
                  es: '40 minutos hoy y luego nada más',
                },
              },
              {
                id: 'meme-jour',
                text: {
                  fr: '20 minutes ce matin et 20 minutes cet après-midi',
                  es: '20 minutos esta mañana y 20 minutos esta tarde',
                },
              },
            ],
            answer: 'etale',
            hint: {
              fr: 'Cherche le plan où plusieurs jours séparent les séances.',
              es: 'Busca el plan en el que varios días separan las sesiones.',
            },
            explanation: {
              fr: 'Les quatre séances sont espacées d’environ deux jours, l’écart qui convenait pour retenir une semaine dans l’étude de 2008. Les autres plans groupent tout le travail sur une seule journée.',
              es: 'Las cuatro sesiones están separadas por unos dos días, la separación que convenía para recordar una semana en el estudio de 2008. Los otros planes agrupan todo el trabajo en un solo día.',
            },
          },
        },
      ],
    },
    {
      id: 'cartes-et-boites',
      title: {
        fr: 'Fabriquer des cartes et utiliser les boîtes de révision',
        es: 'Hacer tarjetas y usar las cajas de repaso',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **carte question-réponse** est un petit carton. Au recto, une question. Au verso, la réponse. Tu lis la question, tu réponds à voix haute, puis tu retournes la carte pour vérifier. C’est un test de deux minutes que tu peux refaire n’importe où.',
            es: 'Una **tarjeta de pregunta y respuesta** es un cartoncito. Al frente, una pregunta. Al reverso, la respuesta. Lees la pregunta, respondes en voz alta y luego le das vuelta a la tarjeta para comprobar. Es una prueba de dos minutos que puedes repetir en cualquier lugar.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Fabriquer une bonne carte',
            es: 'Hacer una buena tarjeta',
          },
          steps: [
            {
              text: {
                fr: 'Choisis **une seule idée** par carte. Une carte qui contient toute la leçon est impossible à réciter.',
                es: 'Elige **una sola idea** por tarjeta. Una tarjeta que contiene toda la lección es imposible de recitar.',
              },
            },
            {
              text: {
                fr: 'Écris au recto une vraie question : « Qu’est-ce qu’un nombre pair ? »',
                es: 'Escribe al frente una pregunta de verdad: « ¿Qué es un número par? »',
              },
            },
            {
              text: {
                fr: 'Écris au verso une réponse courte, que tu peux dire à voix haute.',
                es: 'Escribe al reverso una respuesta corta, que puedas decir en voz alta.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'Recto', es: 'Frente' },
                  { fr: 'Verso', es: 'Reverso' },
                ],
                rows: [
                  [
                    {
                      fr: 'Qu’est-ce qu’un nombre pair ?',
                      es: '¿Qué es un número par?',
                    },
                    {
                      fr: 'Un nombre entier qui se termine par 0, 2, 4, 6 ou 8.',
                      es: 'Un número entero que termina en 0, 2, 4, 6 u 8.',
                    },
                  ],
                  ['7 × 8 = ?', '56'],
                ],
              },
            },
            {
              text: {
                fr: 'Pour t’en servir, réponds **avant** de retourner la carte. Mets de côté les cartes ratées et refais-les à la fin.',
                es: 'Para usarla, responde **antes** de darle vuelta a la tarjeta. Aparta las tarjetas falladas y vuelve a hacerlas al final.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Chaque leçon de ce cours a ses cartes. Tu les retrouves dans la page Révisions, rangées dans cinq **boîtes**. Une carte commence dans la boîte 1. Quand tu réponds juste, elle monte d’une boîte et attend plus longtemps avant de revenir. Une carte que tu ne sais plus revient plus tôt.',
            es: 'Cada lección de este curso tiene sus tarjetas. Las encuentras en la página Repasos, guardadas en cinco **cajas**. Una tarjeta empieza en la caja 1. Cuando respondes bien, sube una caja y espera más tiempo antes de volver. Una tarjeta que ya no te sabes vuelve antes.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les cinq boîtes de la page Révisions',
            es: 'Las cinco cajas de la página Repasos',
          },
          headers: [
            { fr: 'Boîte', es: 'Caja' },
            {
              fr: 'La carte revient après',
              es: 'La tarjeta vuelve después de',
            },
          ],
          rows: [
            ['1', { fr: '1 jour', es: '1 día' }],
            ['2', { fr: '2 jours', es: '2 días' }],
            ['3', { fr: '4 jours', es: '4 días' }],
            ['4', { fr: '8 jours', es: '8 días' }],
            ['5', { fr: '16 jours', es: '16 días' }],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Des boîtes qui espacent à ta place',
            es: 'Unas cajas que espacian por ti',
          },
          body: {
            fr: 'D’une boîte à la suivante, l’attente double. Les boîtes espacent tes révisions sans que tu aies à tenir un calendrier. Ton travail : ouvrir la page Révisions quelques minutes chaque jour et répondre avant de regarder.',
            es: 'De una caja a la siguiente, la espera se duplica. Las cajas espacian tus repasos sin que tengas que llevar un calendario. Tu trabajo: abrir la página Repasos unos minutos cada día y responder antes de mirar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-boite-4',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Une carte attend dans la boîte 4. D’après le tableau, après combien de jours revient-elle ?',
              es: 'Una tarjeta espera en la caja 4. Según la tabla, ¿después de cuántos días vuelve?',
            },
            answers: ['8'],
            suffix: { fr: 'jours', es: 'días' },
            hint: {
              fr: 'L’attente double à chaque boîte : 1, 2, 4…',
              es: 'La espera se duplica en cada caja: 1, 2, 4…',
            },
            explanation: {
              fr: 'Boîte 1 : 1 jour. Boîte 2 : 2 jours. Boîte 3 : 4 jours. Boîte 4 : 8 jours.',
              es: 'Caja 1: 1 día. Caja 2: 2 días. Caja 3: 4 días. Caja 4: 8 días.',
            },
          },
        },
      ],
    },
    {
      id: 'plan-de-revision',
      title: {
        fr: 'Écrire un plan de révision pour une leçon',
        es: 'Escribir un plan de repaso para una lección',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **plan de révision** réunit les deux gestes : se tester et espacer. Il dit quels jours tu reviens sur une leçon. Il tient en une ligne dans ton cahier.',
            es: 'Un **plan de repaso** reúne los dos gestos: ponerse a prueba y espaciar. Dice qué días vuelves a una lección. Cabe en una línea de tu cuaderno.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le plan de Lina pour la table de 7',
            es: 'El plan de Lina para la tabla del 7',
          },
          steps: [
            {
              text: {
                fr: 'Lundi, Lina apprend la table de 7 et se teste une première fois avec ses cartes.',
                es: 'El lunes, Lina aprende la tabla del 7 y se pone a prueba por primera vez con sus tarjetas.',
              },
            },
            {
              text: {
                fr: 'Elle note dans son cahier les jours où elle y reviendra : **mardi, jeudi, puis le lundi suivant**.',
                es: 'Anota en su cuaderno los días en que va a volver: **martes, jueves y luego el lunes siguiente**.',
              },
            },
            {
              text: {
                fr: 'Mardi, elle se teste trois minutes, cartes mélangées. Elle met de côté les cartes ratées et les refait.',
                es: 'El martes se pone a prueba tres minutos, con las tarjetas mezcladas. Aparta las tarjetas falladas y las vuelve a hacer.',
              },
            },
            {
              text: {
                fr: 'Jeudi, puis le lundi suivant, elle recommence. Les écarts grandissent : 1 jour, 2 jours, 4 jours.',
                es: 'El jueves, y luego el lunes siguiente, vuelve a empezar. Las separaciones crecen: 1 día, 2 días, 4 días.',
              },
            },
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les jours où Lina se teste',
            es: 'Los días en que Lina se pone a prueba',
          },
          visual: {
            kind: 'number-line',
            min: 0,
            max: 8,
            step: 1,
            marks: [{ value: 0 }, { value: 1 }, { value: 3 }, { value: 7 }],
          },
          caption: {
            fr: 'Le jour 0 est le lundi où elle apprend la table. Les flèches montrent ses tests : jour 0, jour 1, jour 3 et jour 7.',
            es: 'El día 0 es el lunes en que aprende la tabla. Las flechas muestran sus pruebas: día 0, día 1, día 3 y día 7.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-plan-sofia',
            kind: 'choice',
            prompt: {
              fr: 'Sofía apprend une leçon mercredi. Quel plan espace le mieux ses révisions ?',
              es: 'Sofía aprende una lección el miércoles. ¿Qué plan espacia mejor sus repasos?',
            },
            options: [
              {
                id: 'espace',
                text: {
                  fr: 'Jeudi, samedi, puis le mercredi suivant',
                  es: 'Jueves, sábado y luego el miércoles siguiente',
                },
              },
              {
                id: 'soir',
                text: {
                  fr: 'Trois fois de suite mercredi soir',
                  es: 'Tres veces seguidas el miércoles por la noche',
                },
              },
              {
                id: 'tard',
                text: {
                  fr: 'Une seule fois, dans un mois',
                  es: 'Una sola vez, dentro de un mes',
                },
              },
            ],
            answer: 'espace',
            hint: {
              fr: 'Compte les jours entre deux révisions dans chaque plan.',
              es: 'Cuenta los días entre dos repasos en cada plan.',
            },
            explanation: {
              fr: 'Jeudi, samedi, mercredi suivant : les écarts sont de 1, 2 puis 4 jours. Trois fois le même soir, ce n’est pas espacé. Une seule fois dans un mois, c’est trop tard et trop peu.',
              es: 'Jueves, sábado, miércoles siguiente: las separaciones son de 1, 2 y luego 4 días. Tres veces la misma noche no es espaciar. Una sola vez dentro de un mes es demasiado tarde y demasiado poco.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Oublier une leçon vue une seule fois est normal : un souvenir dont tu ne te sers pas s’efface.',
      es: 'Olvidar una lección que viste una sola vez es normal: un recuerdo que no usas se borra.',
    },
    {
      fr: '**Se tester** cahier fermé fait retenir plus longtemps que relire.',
      es: '**Ponerte a prueba** con el cuaderno cerrado hace recordar más tiempo que releer.',
    },
    {
      fr: '**Espacer** : plusieurs petites révisions sur plusieurs jours plutôt qu’une longue la veille.',
      es: '**Espaciar**: varios repasos pequeños en varios días en lugar de uno largo la víspera.',
    },
    {
      fr: 'Une bonne carte porte une seule idée : une question au recto, une réponse courte au verso.',
      es: 'Una buena tarjeta lleva una sola idea: una pregunta al frente y una respuesta corta al reverso.',
    },
    {
      fr: 'Dans la page Révisions, une carte réussie revient de plus en plus tard : après 1, 2, 4, 8 puis 16 jours.',
      es: 'En la página Repasos, una tarjeta acertada vuelve cada vez más tarde: después de 1, 2, 4, 8 y 16 días.',
    },
  ],
  terms: [
    {
      term: { fr: 'se tester', es: 'ponerse a prueba' },
      definition: {
        fr: 'Fermer le cahier et retrouver la réponse dans sa tête.',
        es: 'Cerrar el cuaderno y encontrar la respuesta en la cabeza.',
      },
    },
    {
      term: { fr: 'espacer', es: 'espaciar' },
      definition: {
        fr: 'Laisser passer un ou plusieurs jours entre deux révisions de la même leçon.',
        es: 'Dejar pasar uno o varios días entre dos repasos de la misma lección.',
      },
    },
    {
      term: {
        fr: 'carte question-réponse',
        es: 'tarjeta de pregunta y respuesta',
      },
      definition: {
        fr: 'Un carton avec une question d’un côté et sa réponse de l’autre.',
        es: 'Un cartón con una pregunta de un lado y su respuesta del otro.',
      },
    },
    {
      term: { fr: 'recto, verso', es: 'frente, reverso' },
      definition: {
        fr: 'Les deux côtés d’une carte ou d’une feuille : le devant et le dos.',
        es: 'Los dos lados de una tarjeta o de una hoja: el de adelante y el de atrás.',
      },
    },
    {
      term: { fr: 'boîte de révision', es: 'caja de repaso' },
      definition: {
        fr: 'Dans ce cours, l’endroit où une carte attend avant de revenir. Plus le numéro est grand, plus l’attente est longue.',
        es: 'En este curso, el lugar donde una tarjeta espera antes de volver. Cuanto mayor es el número, más larga es la espera.',
      },
    },
    {
      term: { fr: 'plan de révision', es: 'plan de repaso' },
      definition: {
        fr: 'La liste des jours où tu reviens sur une leçon.',
        es: 'La lista de los días en que vuelves a una lección.',
      },
    },
  ],
  practice: [
    {
      id: 'oubli-normal',
      kind: 'truefalse',
      prompt: {
        fr: 'Oublier une leçon vue une seule fois veut dire qu’on est un mauvais élève.',
        es: 'Olvidar una lección que se vio una sola vez quiere decir que uno es mal alumno.',
      },
      answer: false,
      hint: {
        fr: 'Pense à ce qui arrive à un souvenir dont on ne se sert pas.',
        es: 'Piensa en lo que le pasa a un recuerdo que no se usa.',
      },
      explanation: {
        fr: 'Faux. Un souvenir dont on ne se sert pas s’efface chez tout le monde. Y revenir le fait tenir plus longtemps.',
        es: 'Falso. Un recuerdo que no se usa se le borra a todo el mundo. Volver a él lo hace durar más.',
      },
    },
    {
      id: 'relire-ou-tester',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces actions est un test ?',
        es: '¿Cuál de estas acciones es una prueba?',
      },
      options: [
        {
          id: 'reciter',
          text: {
            fr: 'Fermer le cahier et réciter la leçon',
            es: 'Cerrar el cuaderno y recitar la lección',
          },
        },
        {
          id: 'relire',
          text: {
            fr: 'Relire la leçon à voix haute',
            es: 'Releer la lección en voz alta',
          },
        },
        {
          id: 'surligner',
          text: {
            fr: 'Surligner les mots importants',
            es: 'Resaltar las palabras importantes',
          },
        },
        {
          id: 'recopier',
          text: {
            fr: 'Recopier le titre et les sous-titres',
            es: 'Copiar el título y los subtítulos',
          },
        },
      ],
      answer: 'reciter',
      hint: {
        fr: 'Dans un test, la leçon n’est plus sous tes yeux.',
        es: 'En una prueba, la lección ya no está delante de tus ojos.',
      },
      explanation: {
        fr: 'Réciter cahier fermé t’oblige à retrouver la leçon dans ta tête. Relire, surligner et recopier se font avec la leçon sous les yeux.',
        es: 'Recitar con el cuaderno cerrado te obliga a encontrar la lección en tu cabeza. Releer, resaltar y copiar se hacen con la lección delante.',
      },
    },
    {
      id: 'classer-techniques',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque technique selon le classement de 2013.',
        es: 'Coloca cada técnica según la clasificación de 2013.',
      },
      categories: [
        {
          id: 'elevee',
          label: { fr: 'Utilité élevée', es: 'Utilidad alta' },
        },
        {
          id: 'faible',
          label: { fr: 'Utilité faible', es: 'Utilidad baja' },
        },
      ],
      items: [
        {
          id: 'questions',
          text: {
            fr: 'Répondre à des questions cahier fermé',
            es: 'Responder preguntas con el cuaderno cerrado',
          },
          category: 'elevee',
        },
        {
          id: 'relire',
          text: { fr: 'Relire la leçon', es: 'Releer la lección' },
          category: 'faible',
        },
        {
          id: 'espacer',
          text: {
            fr: 'Réviser un peu sur plusieurs jours',
            es: 'Repasar un poco en varios días',
          },
          category: 'elevee',
        },
        {
          id: 'surligner',
          text: { fr: 'Surligner', es: 'Resaltar con marcador' },
          category: 'faible',
        },
        {
          id: 'cartes',
          text: {
            fr: 'Se tester avec des cartes',
            es: 'Ponerse a prueba con tarjetas',
          },
          category: 'elevee',
        },
      ],
      hint: {
        fr: 'Les deux techniques les mieux classées : se tester et espacer.',
        es: 'Las dos técnicas mejor clasificadas: ponerse a prueba y espaciar.',
      },
      explanation: {
        fr: 'Répondre à des questions et utiliser des cartes sont des tests. Réviser sur plusieurs jours, c’est espacer. Relire et surligner sont classés « utilité faible ».',
        es: 'Responder preguntas y usar tarjetas son pruebas. Repasar en varios días es espaciar. Releer y resaltar están clasificados como « utilidad baja ».',
      },
    },
    {
      id: 'ordre-se-tester',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les quatre temps du test.',
        es: 'Ordena los cuatro tiempos de la prueba.',
      },
      items: [
        {
          id: 'lire',
          text: {
            fr: 'Lire la leçon une fois, attentivement',
            es: 'Leer la lección una vez, con atención',
          },
        },
        {
          id: 'fermer',
          text: {
            fr: 'Fermer le cahier et dire ce dont je me souviens',
            es: 'Cerrar el cuaderno y decir lo que recuerdo',
          },
        },
        {
          id: 'comparer',
          text: {
            fr: 'Rouvrir le cahier et comparer',
            es: 'Volver a abrir el cuaderno y comparar',
          },
        },
        {
          id: 'recommencer',
          text: {
            fr: 'Recommencer avec ce qui manquait',
            es: 'Empezar de nuevo con lo que faltaba',
          },
        },
      ],
      hint: {
        fr: 'On ne peut comparer qu’après avoir essayé de se souvenir.',
        es: 'Solo se puede comparar después de haber tratado de recordar.',
      },
      explanation: {
        fr: 'Tu lis, tu fermes et tu cherches dans ta tête, tu vérifies, puis tu reprends ce qui manquait.',
        es: 'Lees, cierras y recuerdas, compruebas y luego retomas lo que faltaba.',
      },
    },
    {
      id: 'boites-delais',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque boîte de la page Révisions à son attente.',
        es: 'Une cada caja de la página Repasos con su espera.',
      },
      pairs: [
        {
          id: 'b1',
          left: { fr: 'Boîte 1', es: 'Caja 1' },
          right: { fr: '1 jour', es: '1 día' },
        },
        {
          id: 'b2',
          left: { fr: 'Boîte 2', es: 'Caja 2' },
          right: { fr: '2 jours', es: '2 días' },
        },
        {
          id: 'b3',
          left: { fr: 'Boîte 3', es: 'Caja 3' },
          right: { fr: '4 jours', es: '4 días' },
        },
        {
          id: 'b5',
          left: { fr: 'Boîte 5', es: 'Caja 5' },
          right: { fr: '16 jours', es: '16 días' },
        },
      ],
      hint: {
        fr: 'L’attente double d’une boîte à la suivante.',
        es: 'La espera se duplica de una caja a la siguiente.',
      },
      explanation: {
        fr: 'Les attentes sont 1, 2, 4, 8 et 16 jours. La boîte 4, absente ici, correspond à 8 jours.',
        es: 'Las esperas son 1, 2, 4, 8 y 16 días. La caja 4, que no aparece aquí, corresponde a 8 días.',
      },
    },
    {
      id: 'texte-experience',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le récit de l’expérience de 2006.',
        es: 'Completa el relato del experimento de 2006.',
      },
      text: {
        fr: 'Cinq minutes après, le groupe qui avait {1} réussissait mieux. Une semaine plus tard, le groupe qui s’était {2} se souvenait de plus de choses.',
        es: 'Cinco minutos después, al grupo que había {1} le iba mejor. Una semana más tarde, el grupo que se había {2} recordaba más cosas.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'relu', es: 'releído' },
            { fr: 'dormi', es: 'dormido' },
            { fr: 'chanté', es: 'cantado' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'reposé', es: 'descansado' },
            { fr: 'testé', es: 'puesto a prueba' },
            { fr: 'trompé', es: 'equivocado' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Un groupe gagne tout de suite, l’autre gagne plus tard.',
        es: 'Un grupo gana enseguida, el otro gana más tarde.',
      },
      explanation: {
        fr: 'Relire donnait un avantage au bout de cinq minutes. Au bout d’une semaine, l’avantage était passé au groupe qui s’était testé.',
        es: 'Releer daba ventaja a los cinco minutos. Una semana después, la ventaja había pasado al grupo que se había puesto a prueba.',
      },
    },
    {
      id: 'bonne-carte',
      kind: 'multi',
      prompt: {
        fr: 'Quelles cartes sont bien faites ?',
        es: '¿Qué tarjetas están bien hechas?',
      },
      options: [
        {
          id: 'calcul',
          text: {
            fr: 'Recto : « 7 × 8 = ? ». Verso : « 56 ».',
            es: 'Frente: « 7 × 8 = ? ». Reverso: « 56 ».',
          },
        },
        {
          id: 'pair',
          text: {
            fr: 'Recto : « Qu’est-ce qu’un nombre pair ? ». Verso : une phrase courte.',
            es: 'Frente: « ¿Qué es un número par? ». Reverso: una frase corta.',
          },
        },
        {
          id: 'tout',
          text: {
            fr: 'Recto : « Les fractions ». Verso : toute la leçon recopiée.',
            es: 'Frente: « Las fracciones ». Reverso: toda la lección copiada.',
          },
        },
        {
          id: 'vide',
          text: {
            fr: 'Recto : « Les nombres ». Verso : rien.',
            es: 'Frente: « Los números ». Reverso: nada.',
          },
        },
      ],
      answers: ['calcul', 'pair'],
      hint: {
        fr: 'Une bonne carte pose une question précise et donne une réponse courte.',
        es: 'Una buena tarjeta hace una pregunta precisa y da una respuesta corta.',
      },
      explanation: {
        fr: 'Les deux premières cartes posent une question précise avec une réponse courte. La troisième contient toute une leçon, la quatrième ne pose aucune question.',
        es: 'Las dos primeras tarjetas hacen una pregunta precisa con una respuesta corta. La tercera contiene toda una lección y la cuarta no pregunta nada.',
      },
    },
    {
      id: 'jours-ecoules',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Lina se teste 1 jour après avoir appris sa table, puis 2 jours plus tard, puis 4 jours plus tard. Combien de jours se sont écoulés depuis le jour où elle l’a apprise ?',
        es: 'Lina se pone a prueba 1 día después de aprender su tabla, luego 2 días más tarde y luego 4 días más tarde. ¿Cuántos días pasaron desde el día en que la aprendió?',
      },
      answers: ['7'],
      suffix: { fr: 'jours', es: 'días' },
      hint: {
        fr: 'Additionne les trois écarts.',
        es: 'Suma las tres separaciones.',
      },
      explanation: {
        fr: '1 + 2 + 4 = 7. Son troisième test tombe une semaine après le jour où elle a appris la table.',
        es: '1 + 2 + 4 = 7. Su tercera prueba cae una semana después del día en que aprendió la tabla.',
      },
    },
    {
      id: 'impression-de-savoir',
      kind: 'choice',
      prompt: {
        fr: 'Tomás a relu sa leçon trois fois. Il dit : « Je la sais. » Comment peut-il le vérifier ?',
        es: 'Tomás releyó su lección tres veces. Dice: « Ya me la sé. » ¿Cómo puede comprobarlo?',
      },
      options: [
        {
          id: 'ecrire',
          text: {
            fr: 'Fermer le cahier et écrire tout ce dont il se souvient',
            es: 'Cerrar el cuaderno y escribir todo lo que recuerda',
          },
        },
        {
          id: 'quatre',
          text: {
            fr: 'La relire une quatrième fois',
            es: 'Releerla una cuarta vez',
          },
        },
        {
          id: 'titres',
          text: {
            fr: 'Regarder s’il reconnaît les titres',
            es: 'Mirar si reconoce los títulos',
          },
        },
        {
          id: 'sentir',
          text: {
            fr: 'Se demander s’il se sent prêt',
            es: 'Preguntarse si se siente listo',
          },
        },
      ],
      answer: 'ecrire',
      hint: {
        fr: 'L’impression de savoir vient de la relecture. Cherche ce qui la met à l’épreuve.',
        es: 'La impresión de saber viene de releer. Busca lo que la pone a prueba.',
      },
      explanation: {
        fr: 'Écrire cahier fermé montre ce que Tomás retrouve seul. Relire, reconnaître les titres ou se sentir prêt ne mesurent que la familiarité.',
        es: 'Escribir con el cuaderno cerrado muestra lo que Tomás encuentra solo. Releer, reconocer los títulos o sentirse listo solo miden la familiaridad.',
      },
    },
    {
      id: 'plan-naima',
      kind: 'choice',
      prompt: {
        fr: 'Naïma a 30 minutes en tout pour apprendre une liste de mots avant la dictée de lundi prochain. Quel plan lui fait retenir le plus longtemps ?',
        es: 'Naïma tiene 30 minutos en total para aprender una lista de palabras antes del dictado del próximo lunes. ¿Qué plan le hace recordar más tiempo?',
      },
      options: [
        {
          id: 'trois-jours',
          text: {
            fr: '10 minutes mardi, 10 minutes jeudi, 10 minutes dimanche',
            es: '10 minutos el martes, 10 el jueves y 10 el domingo',
          },
        },
        {
          id: 'dimanche',
          text: {
            fr: '30 minutes dimanche soir',
            es: '30 minutos el domingo por la noche',
          },
        },
        {
          id: 'aujourdhui',
          text: {
            fr: '30 minutes aujourd’hui, puis plus rien',
            es: '30 minutos hoy y luego nada más',
          },
        },
        {
          id: 'matin-soir',
          text: {
            fr: '15 minutes dimanche matin et 15 minutes dimanche soir',
            es: '15 minutos el domingo por la mañana y 15 por la noche',
          },
        },
      ],
      answer: 'trois-jours',
      hint: {
        fr: 'Le temps total est le même partout. Regarde comment il est réparti.',
        es: 'El tiempo total es el mismo en todos. Mira cómo está repartido.',
      },
      explanation: {
        fr: 'Mardi, jeudi, dimanche : deux à trois jours séparent les séances. Les autres plans mettent tout le travail sur une seule journée.',
        es: 'Martes, jueves, domingo: dos o tres días separan las sesiones. Los otros planes ponen todo el trabajo en un solo día.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-oubli',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi oublie-t-on une leçon apprise il y a un mois et jamais revue ?',
        es: '¿Por qué se olvida una lección aprendida hace un mes y nunca repasada?',
      },
      options: [
        {
          id: 'efface',
          text: {
            fr: 'Un souvenir dont on ne se sert pas s’efface peu à peu.',
            es: 'Un recuerdo que no se usa se borra poco a poco.',
          },
        },
        {
          id: 'pleine',
          text: {
            fr: 'La mémoire est pleine.',
            es: 'La memoria está llena.',
          },
        },
        {
          id: 'doue',
          text: {
            fr: 'On n’est pas doué pour cette matière.',
            es: 'Uno no tiene talento para esa materia.',
          },
        },
      ],
      answer: 'efface',
      explanation: {
        fr: 'Sans révision, le souvenir devient de plus en plus difficile à retrouver. Cela arrive à tout le monde, dans toutes les matières.',
        es: 'Sin repaso, el recuerdo se vuelve cada vez más difícil de encontrar. Le pasa a todo el mundo, en todas las materias.',
      },
    },
    {
      id: 'quiz-relire',
      kind: 'truefalse',
      prompt: {
        fr: 'Relire sa leçon plusieurs fois fait retenir plus longtemps que se tester.',
        es: 'Releer la lección varias veces hace recordar más tiempo que ponerse a prueba.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Dans l’expérience de 2006, ceux qui s’étaient testés se souvenaient mieux deux jours et une semaine plus tard.',
        es: 'Falso. En el experimento de 2006, los que se habían puesto a prueba recordaban mejor dos días y una semana después.',
      },
    },
    {
      id: 'quiz-surs',
      kind: 'choice',
      prompt: {
        fr: 'Dans l’étude de Roediger et Karpicke, quel groupe était le plus sûr de lui ?',
        es: 'En el estudio de Roediger y Karpicke, ¿qué grupo estaba más seguro de sí mismo?',
      },
      options: [
        {
          id: 'relu',
          text: {
            fr: 'Celui qui avait relu',
            es: 'El que había releído',
          },
        },
        {
          id: 'teste',
          text: {
            fr: 'Celui qui s’était testé',
            es: 'El que se había puesto a prueba',
          },
        },
        {
          id: 'aucun',
          text: {
            fr: 'Les deux groupes, autant l’un que l’autre',
            es: 'Los dos grupos, tanto uno como el otro',
          },
        },
      ],
      answer: 'relu',
      explanation: {
        fr: 'Le groupe qui avait relu était le plus confiant, alors qu’il se souvenait moins bien une semaine plus tard. L’impression de savoir peut tromper.',
        es: 'El grupo que había releído era el más confiado, aunque recordaba menos una semana después. La impresión de saber puede engañar.',
      },
    },
    {
      id: 'quiz-ordre-carte',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre l’utilisation d’une carte.',
        es: 'Ordena el uso de una tarjeta.',
      },
      items: [
        {
          id: 'lire',
          text: {
            fr: 'Lire la question au recto',
            es: 'Leer la pregunta al frente',
          },
        },
        {
          id: 'repondre',
          text: {
            fr: 'Répondre à voix haute sans regarder',
            es: 'Responder en voz alta sin mirar',
          },
        },
        {
          id: 'retourner',
          text: {
            fr: 'Retourner la carte et vérifier',
            es: 'Darle vuelta a la tarjeta y comprobar',
          },
        },
        {
          id: 'cote',
          text: {
            fr: 'Mettre la carte de côté si la réponse était fausse',
            es: 'Apartar la tarjeta si la respuesta era incorrecta',
          },
        },
      ],
      explanation: {
        fr: 'La réponse vient avant le verso : c’est ce qui fait de la carte un test. Les cartes ratées sont mises de côté pour être refaites.',
        es: 'La respuesta va antes del reverso: eso convierte la tarjeta en una prueba. Las tarjetas falladas se apartan para volver a hacerlas.',
      },
    },
    {
      id: 'quiz-jours',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une carte revient 1 jour après la première fois, puis 2 jours plus tard, puis 4 jours plus tard, puis 8 jours plus tard. Combien de jours se sont écoulés en tout ?',
        es: 'Una tarjeta vuelve 1 día después de la primera vez, luego 2 días más tarde, luego 4 días más tarde y luego 8 días más tarde. ¿Cuántos días pasaron en total?',
      },
      answers: ['15'],
      suffix: { fr: 'jours', es: 'días' },
      explanation: {
        fr: '1 + 2 + 4 + 8 = 15 jours. En quatre révisions, la carte a couvert plus de deux semaines.',
        es: '1 + 2 + 4 + 8 = 15 días. En cuatro repasos, la tarjeta cubrió más de dos semanas.',
      },
    },
    {
      id: 'quiz-espacer',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque plan dans la bonne boîte.',
        es: 'Coloca cada plan en la caja correcta.',
      },
      categories: [
        {
          id: 'espacees',
          label: { fr: 'Révisions espacées', es: 'Repasos espaciados' },
        },
        {
          id: 'groupees',
          label: { fr: 'Révisions groupées', es: 'Repasos agrupados' },
        },
      ],
      items: [
        {
          id: 'lms',
          text: {
            fr: '10 minutes lundi, mercredi et samedi',
            es: '10 minutos el lunes, el miércoles y el sábado',
          },
          category: 'espacees',
        },
        {
          id: 'veille',
          text: {
            fr: 'Une heure la veille au soir',
            es: 'Una hora la víspera por la noche',
          },
          category: 'groupees',
        },
        {
          id: 'trois-jours',
          text: {
            fr: 'Un test aujourd’hui, un autre dans trois jours',
            es: 'Una prueba hoy y otra dentro de tres días',
          },
          category: 'espacees',
        },
        {
          id: 'apres-midi',
          text: {
            fr: 'Trois relectures de suite le même après-midi',
            es: 'Tres relecturas seguidas la misma tarde',
          },
          category: 'groupees',
        },
      ],
      explanation: {
        fr: 'Dans un plan espacé, un ou plusieurs jours séparent les révisions. Une heure la veille ou trois relectures de suite sont groupées sur un seul moment.',
        es: 'En un plan espaciado, uno o varios días separan los repasos. Una hora la víspera o tres relecturas seguidas están agrupadas en un solo momento.',
      },
    },
    {
      id: 'quiz-carte',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les deux règles d’une carte.',
        es: 'Completa las dos reglas de una tarjeta.',
      },
      text: {
        fr: 'Une bonne carte porte {1}. Je réponds {2}.',
        es: 'Una buena tarjeta lleva {1}. Respondo {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'toute la leçon', es: 'toda la lección' },
            { fr: 'une seule idée', es: 'una sola idea' },
            { fr: 'seulement un titre', es: 'solo un título' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            {
              fr: 'avant de retourner la carte',
              es: 'antes de darle vuelta a la tarjeta',
            },
            {
              fr: 'après avoir lu le verso',
              es: 'después de leer el reverso',
            },
            {
              fr: 'sans jamais vérifier',
              es: 'sin comprobar nunca',
            },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Une idée par carte, pour une réponse courte. Et la réponse se donne avant de regarder le verso, sinon ce n’est plus un test.',
        es: 'Una idea por tarjeta, para una respuesta corta. Y la respuesta se da antes de mirar el reverso; si no, ya no es una prueba.',
      },
    },
  ],
  flashcards: [
    {
      id: 'se-tester',
      front: {
        fr: 'Que veut dire « se tester » ?',
        es: '¿Qué quiere decir « ponerse a prueba »?',
      },
      back: {
        fr: 'Fermer le cahier et retrouver la réponse dans sa tête.',
        es: 'Cerrar el cuaderno y encontrar la respuesta en la cabeza.',
      },
    },
    {
      id: 'espacer',
      front: {
        fr: 'Que veut dire « espacer ses révisions » ?',
        es: '¿Qué quiere decir « espaciar los repasos »?',
      },
      back: {
        fr: 'Laisser passer un ou plusieurs jours entre deux révisions de la même leçon.',
        es: 'Dejar pasar uno o varios días entre dos repasos de la misma lección.',
      },
    },
    {
      id: 'relire-ou-tester',
      front: {
        fr: 'Relire ou se tester : qu’est-ce qui fait retenir le plus longtemps ?',
        es: 'Releer o ponerse a prueba: ¿qué hace recordar más tiempo?',
      },
      back: { fr: 'Se tester.', es: 'Ponerse a prueba.' },
    },
    {
      id: 'bonne-carte',
      front: {
        fr: 'Qu’y a-t-il sur une bonne carte ?',
        es: '¿Qué hay en una buena tarjeta?',
      },
      back: {
        fr: 'Une seule idée : une question au recto, une réponse courte au verso.',
        es: 'Una sola idea: una pregunta al frente y una respuesta corta al reverso.',
      },
    },
    {
      id: 'attentes-boites',
      front: {
        fr: 'Après combien de jours les cartes reviennent-elles dans la page Révisions ?',
        es: '¿Después de cuántos días vuelven las tarjetas en la página Repasos?',
      },
      back: {
        fr: 'Après 1, 2, 4, 8 puis 16 jours.',
        es: 'Después de 1, 2, 4, 8 y 16 días.',
      },
    },
    {
      id: 'verifier-que-je-sais',
      front: {
        fr: 'Tu as relu ta leçon et tu te sens prêt. Comment le vérifier ?',
        es: 'Releíste tu lección y te sientes listo. ¿Cómo comprobarlo?',
      },
      back: {
        fr: 'Je ferme le cahier et je dis ou j’écris tout ce dont je me souviens.',
        es: 'Cierro el cuaderno y digo o escribo todo lo que recuerdo.',
      },
    },
  ],
}
