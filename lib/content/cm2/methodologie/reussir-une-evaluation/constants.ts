import type { Lesson } from '@/lib/content/schema'

export const CM2_METHODOLOGIE_REUSSIR_UNE_EVALUATION: Lesson = {
  slug: 'reussir-une-evaluation',
  title: {
    fr: 'Préparer une évaluation et la réussir',
    es: 'Preparar una evaluación y que te salga bien',
  },
  summary: {
    fr: 'Tu vas planifier tes révisions sur plusieurs jours, lire une consigne, partager ton temps, vérifier tes réponses et te servir de tes erreurs.',
    es: 'Vas a planear tus repasos en varios días, leer una instrucción, repartir tu tiempo, comprobar tus respuestas y aprovechar tus errores.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais répartir mes révisions sur plusieurs jours avant une évaluation.',
      es: 'Sé repartir mis repasos en varios días antes de una evaluación.',
    },
    {
      fr: 'Je sais lire une consigne et compter ce qu’elle demande.',
      es: 'Sé leer una instrucción y contar lo que pide.',
    },
    {
      fr: 'Je sais partager mon temps entre les exercices et garder un moment pour vérifier.',
      es: 'Sé repartir mi tiempo entre los ejercicios y guardar un momento para comprobar.',
    },
    {
      fr: 'Je sais chercher la cause d’une erreur et décider quoi faire ensuite.',
      es: 'Sé buscar la causa de un error y decidir qué hacer después.',
    },
    {
      fr: 'Je sais lire une note sur 20 et les quatre niveaux du livret scolaire.',
      es: 'Sé leer una nota sobre 20 y los cuatro niveles del informe escolar francés.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'preparer-sur-plusieurs-jours',
      title: {
        fr: 'Préparer sur plusieurs jours',
        es: 'Preparar en varios días',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Vendredi prochain, Samuel a une évaluation de mathématiques sur les fractions. Il peut tout réviser jeudi soir, ou commencer dès samedi par petites séances. Le temps de travail est le même. Avec les petites séances, il en retiendra plus.\n\nUn **plan de révision** écrit les jours où tu te testes avant l’évaluation. La veille sert à un dernier test léger et à préparer tes affaires.',
            es: 'El próximo viernes, Samuel tiene una evaluación de matemáticas sobre las fracciones. Puede repasar todo el jueves por la noche o empezar desde el sábado con sesiones pequeñas. El tiempo de trabajo es el mismo. Con las sesiones pequeñas va a recordar más.\n\nUn **plan de repaso** anota los días en que te pones a prueba antes de la evaluación. La víspera sirve para una última prueba ligera y para preparar tus útiles.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le plan de Samuel pour son évaluation de vendredi',
            es: 'El plan de Samuel para su evaluación del viernes',
          },
          headers: [
            { fr: 'Jour', es: 'Día' },
            { fr: 'Ce qu’il fait', es: 'Lo que hace' },
            { fr: 'Durée', es: 'Duración' },
          ],
          rows: [
            [
              { fr: 'Samedi', es: 'Sábado' },
              {
                fr: 'Il liste ce qu’il y a à savoir et se teste une première fois.',
                es: 'Hace la lista de lo que hay que saber y se pone a prueba por primera vez.',
              },
              '15 min',
            ],
            [
              { fr: 'Lundi', es: 'Lunes' },
              {
                fr: 'Il refait deux exercices, cahier fermé.',
                es: 'Vuelve a hacer dos ejercicios con el cuaderno cerrado.',
              },
              '15 min',
            ],
            [
              { fr: 'Mercredi', es: 'Miércoles' },
              {
                fr: 'Il se teste avec ses cartes et reprend ce qui a raté lundi.',
                es: 'Se pone a prueba con sus tarjetas y retoma lo que falló el lunes.',
              },
              '15 min',
            ],
            [
              { fr: 'Jeudi', es: 'Jueves' },
              {
                fr: 'Dernier test léger. Affaires prêtes. Coucher à l’heure habituelle.',
                es: 'Última prueba ligera. Útiles listos. A dormir a la hora de siempre.',
              },
              '10 min',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'L’écart qui convient pour une semaine',
            es: 'La separación que conviene para una semana',
          },
          body: {
            fr: 'En 2008, Nicholas Cepeda et son équipe ont testé plus de 1 350 personnes. Pour un contrôle passé une semaine plus tard, le meilleur écart entre deux révisions était d’un à trois jours environ. Le plan de Samuel laisse un ou deux jours entre ses séances.',
            es: 'En 2008, Nicholas Cepeda y su equipo pusieron a prueba a más de 1 350 personas. Para un examen hecho una semana después, la mejor separación entre dos repasos era de uno a tres días aproximadamente. El plan de Samuel deja uno o dos días entre sus sesiones.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place tes révisions dans la semaine',
            es: 'Coloca tus repasos en la semana',
          },
          lab: { id: 'timetable' },
          caption: {
            fr: 'Construis une semaine où la matière de l’évaluation revient plusieurs jours, par petits blocs.',
            es: 'Construye una semana en la que la materia de la evaluación vuelva varios días, en bloques pequeños.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'La veille, dormir', es: 'La víspera, dormir' },
          body: {
            fr: 'En France, le Conseil scientifique de l’éducation nationale compte l’attention au sommeil parmi les gestes que la recherche soutient pour apprendre. La veille d’une évaluation, tu peux te coucher à ton heure habituelle plutôt que réviser tard.',
            es: 'En Francia, el Consejo Científico de la Educación Nacional cuenta el cuidado del sueño entre los gestos que la investigación respalda para aprender. La víspera de una evaluación puedes acostarte a tu hora de siempre en lugar de repasar hasta tarde.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-plan',
            kind: 'order',
            prompt: {
              fr: 'Remets le plan de révision dans l’ordre.',
              es: 'Ordena el plan de repaso.',
            },
            items: [
              {
                id: 'lister',
                text: {
                  fr: 'Lister ce qu’il y a à savoir',
                  es: 'Hacer la lista de lo que hay que saber',
                },
              },
              {
                id: 'premier-test',
                text: {
                  fr: 'Me tester une première fois',
                  es: 'Ponerme a prueba por primera vez',
                },
              },
              {
                id: 'reprendre',
                text: {
                  fr: 'Deux jours plus tard, reprendre ce qui a raté',
                  es: 'Dos días después, retomar lo que falló',
                },
              },
              {
                id: 'veille',
                text: {
                  fr: 'La veille, faire un dernier test léger',
                  es: 'La víspera, hacer una última prueba ligera',
                },
              },
            ],
            hint: {
              fr: 'On ne peut reprendre ce qui a raté qu’après un premier test.',
              es: 'Solo se puede retomar lo que falló después de una primera prueba.',
            },
            explanation: {
              fr: 'La liste dit quoi réviser. Le premier test montre ce qui manque. Tu le reprends deux jours plus tard, et la veille reste légère.',
              es: 'La lista dice qué repasar. La primera prueba muestra lo que falta. Lo retomas dos días después y la víspera queda ligera.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-la-consigne',
      title: {
        fr: 'Lire la consigne jusqu’au bout',
        es: 'Leer la instrucción hasta el final',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **consigne** est la phrase qui dit ce que tu as à faire. Il arrive qu’on sache la leçon et qu’on réponde à une autre question que celle qui est posée.\n\nLis la consigne deux fois. Souligne ses **verbes** : chacun dit une action à faire. Puis compte les tâches, car une consigne en demande parfois deux ou trois.',
            es: 'Una *consigne* (**instrucción**) es la frase que dice lo que tienes que hacer. A veces uno se sabe la lección y responde otra pregunta, distinta de la que se hizo.\n\nLee la instrucción dos veces. Subraya sus **verbos**: cada uno dice una acción que hacer. Luego cuenta las tareas, porque una instrucción a veces pide dos o tres.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Lire une consigne en quatre gestes',
            es: 'Leer una instrucción en cuatro gestos',
          },
          steps: [
            {
              text: {
                fr: 'Lis la consigne en entier : « Souligne les verbes en rouge, puis recopie la phrase au pluriel. »',
                es: 'Lee la instrucción entera: « Souligne les verbes en rouge, puis recopie la phrase au pluriel. » (Subraya los verbos con rojo y luego copia la frase en plural.)',
              },
            },
            {
              text: {
                fr: 'Repère les verbes de la consigne : « souligne » et « recopie ». Il y a **deux tâches**.',
                es: 'Ubica los verbos de la instrucción: « souligne » y « recopie ». Hay **dos tareas**.',
              },
            },
            {
              text: {
                fr: 'Repère les détails : « en rouge », « au pluriel ». Chacun fait partie de la réponse.',
                es: 'Ubica los detalles: « en rouge » (con rojo), « au pluriel » (en plural). Cada uno forma parte de la respuesta.',
              },
            },
            {
              text: {
                fr: 'Quand tu as fini, relis la consigne et coche chaque tâche faite.',
                es: 'Cuando termines, vuelve a leer la instrucción y marca cada tarea hecha.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six verbes de consigne et ce qu’ils demandent',
            es: 'Seis verbos de instrucción en francés y lo que piden',
          },
          headers: [
            { fr: 'Verbe', es: 'Verbo' },
            { fr: 'Ce que tu fais', es: 'Lo que haces' },
          ],
          rows: [
            [
              'entoure',
              {
                fr: 'Tu traces un rond autour.',
                es: 'Trazas un círculo alrededor.',
              },
            ],
            [
              'souligne',
              {
                fr: 'Tu traces un trait dessous.',
                es: 'Trazas una línea debajo.',
              },
            ],
            [
              'relie',
              {
                fr: 'Tu traces un trait entre deux éléments qui vont ensemble.',
                es: 'Trazas una línea entre dos elementos que van juntos.',
              },
            ],
            [
              'complète',
              {
                fr: 'Tu écris ce qui manque.',
                es: 'Escribes lo que falta.',
              },
            ],
            [
              'calcule',
              {
                fr: 'Tu fais l’opération et tu écris le résultat.',
                es: 'Haces la operación y escribes el resultado.',
              },
            ],
            [
              'justifie',
              {
                fr: 'Tu expliques pourquoi ta réponse est juste.',
                es: 'Explicas por qué tu respuesta es correcta.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-compter-taches',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: '« Calcule le périmètre du rectangle, écris l’unité et justifie ta réponse. » Combien de tâches cette consigne demande-t-elle ?',
              es: '« Calcule le périmètre du rectangle, écris l’unité et justifie ta réponse. » ¿Cuántas tareas pide esta instrucción?',
            },
            answers: ['3'],
            hint: {
              fr: 'Compte les verbes qui donnent un ordre.',
              es: 'Cuenta los verbos que dan una orden.',
            },
            explanation: {
              fr: 'Trois verbes, trois tâches : « calcule », « écris », « justifie ». Un résultat sans unité ou sans explication ne répond qu’à une partie de la consigne.',
              es: 'Tres verbos, tres tareas: « calcule » (calcula), « écris » (escribe), « justifie » (justifica). Un resultado sin unidad o sin explicación responde solo una parte de la instrucción.',
            },
          },
        },
      ],
    },
    {
      id: 'temps-et-verification',
      title: {
        fr: 'Partager ton temps et vérifier',
        es: 'Repartir tu tiempo y comprobar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Aïcha passe vingt minutes sur le premier exercice, qui lui résiste. Quand elle lève la tête, il reste dix minutes pour les quatre autres, qu’elle savait faire.\n\nAvant d’écrire, parcours toute la feuille. Commence par ce que tu sais faire. Si un exercice te bloque, marque-le d’une croix et avance : tu y reviendras. Garde les cinq dernières minutes pour vérifier.',
            es: 'Aïcha pasa veinte minutos en el primer ejercicio, que se le resiste. Cuando levanta la cabeza, quedan diez minutos para los otros cuatro, que sí sabía hacer.\n\nAntes de escribir, recorre toda la hoja. Empieza por lo que sabes hacer. Si un ejercicio te detiene, márcalo con una cruz y avanza: ya volverás. Guarda los últimos cinco minutos para comprobar.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Partager 45 minutes entre 5 exercices',
            es: 'Repartir 45 minutos entre 5 ejercicios',
          },
          steps: [
            {
              text: {
                fr: 'L’évaluation dure 45 minutes et compte 5 exercices.',
                es: 'La evaluación dura 45 minutos y tiene 5 ejercicios.',
              },
            },
            {
              text: {
                fr: 'Mets de côté 5 minutes pour parcourir la feuille et 5 minutes pour vérifier. Il reste 45 − 10 = 35 minutes.',
                es: 'Aparta 5 minutos para recorrer la hoja y 5 minutos para comprobar. Quedan 45 − 10 = 35 minutos.',
              },
            },
            {
              text: {
                fr: '35 ÷ 5 = 7. Tu as environ **7 minutes par exercice**.',
                es: '35 ÷ 5 = 7. Tienes unos **7 minutos por ejercicio**.',
              },
            },
            {
              text: {
                fr: 'Si un exercice dépasse ses 7 minutes, marque-le d’une croix et passe au suivant.',
                es: 'Si un ejercicio pasa de sus 7 minutos, márcalo con una cruz y pasa al siguiente.',
              },
            },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Ai-je répondu à toutes les questions, y compris celles marquées d’une croix ?',
              es: '¿Respondí todas las preguntas, incluidas las que marqué con una cruz?',
            },
            {
              fr: 'Ai-je fait tout ce que demande chaque consigne ?',
              es: '¿Hice todo lo que pide cada instrucción?',
            },
            {
              fr: 'En mathématiques : mon résultat est-il possible ? Ai-je écrit l’unité ?',
              es: 'En matemáticas: ¿mi resultado es posible? ¿Escribí la unidad?',
            },
            {
              fr: 'En français : chaque verbe est-il accordé avec son sujet ? Les pluriels ont-ils leur marque ?',
              es: 'En francés: ¿cada verbo concuerda con su sujeto? ¿Los plurales llevan su marca?',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Où se cachent les erreurs d’orthographe',
            es: 'Dónde se esconden los errores de ortografía',
          },
          body: {
            fr: 'Le ministère français de l’Éducation nationale a fait écrire la même dictée à des élèves de CM2 en 1987, 2007, 2015 et 2021. En 2021, les erreurs sur l’orthographe des mots restaient les moins nombreuses. La difficulté principale venait des accords : le verbe avec son sujet, les mots du groupe nominal, le participe passé. Ta relecture a donc plus de chances de trouver une erreur dans les accords.',
            es: 'El Ministerio de Educación francés hizo escribir el mismo dictado a alumnos de CM2 en 1987, 2007, 2015 y 2021. En 2021, los errores en la ortografía de las palabras seguían siendo los menos numerosos. La dificultad principal venía de las concordancias: el verbo con su sujeto, las palabras del grupo nominal, el participio pasado. Por eso tu relectura tiene más posibilidades de encontrar un error en las concordancias.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-minutes-par-exercice',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Une évaluation dure 30 minutes et compte 4 exercices. Tu gardes 6 minutes en tout pour parcourir la feuille et vérifier. Combien de minutes as-tu par exercice ?',
              es: 'Una evaluación dura 30 minutos y tiene 4 ejercicios. Guardas 6 minutos en total para recorrer la hoja y comprobar. ¿Cuántos minutos tienes por ejercicio?',
            },
            answers: ['6'],
            suffix: 'min',
            hint: {
              fr: 'Retire d’abord les minutes gardées, puis partage le reste.',
              es: 'Quita primero los minutos guardados y luego reparte lo que queda.',
            },
            explanation: {
              fr: '30 − 6 = 24 minutes pour les exercices. 24 ÷ 4 = 6 minutes par exercice.',
              es: '30 − 6 = 24 minutos para los ejercicios. 24 ÷ 4 = 6 minutos por ejercicio.',
            },
          },
        },
      ],
    },
    {
      id: 'se-servir-de-ses-erreurs',
      title: {
        fr: 'Te servir de tes erreurs',
        es: 'Aprovechar tus errores',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La feuille revient corrigée. On regarde la note, on range la feuille, et la même erreur revient à l’évaluation suivante. Une erreur dit où tu en es : c’est une information à utiliser.\n\nPour chaque erreur, cherche d’où elle vient. Selon sa cause, la suite n’est pas la même.',
            es: 'La hoja vuelve corregida. Uno mira la nota, guarda la hoja, y el mismo error vuelve en la evaluación siguiente. Un error dice cómo vas: es una información para usar.\n\nPara cada error, busca de dónde viene. Según su causa, lo que sigue no es lo mismo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre causes d’erreur et la suite à leur donner',
            es: 'Cuatro causas de error y qué hacer con cada una',
          },
          headers: [
            { fr: 'D’où vient l’erreur', es: 'De dónde viene el error' },
            { fr: 'Ce que tu fais ensuite', es: 'Lo que haces después' },
          ],
          rows: [
            [
              {
                fr: 'La leçon : cette partie n’était pas sue.',
                es: 'La lección: esa parte no estaba aprendida.',
              },
              {
                fr: 'Tu la reprends et tu te testes dans deux jours.',
                es: 'La retomas y te pones a prueba dentro de dos días.',
              },
            ],
            [
              {
                fr: 'La consigne : tu as répondu à une autre question.',
                es: 'La instrucción: respondiste otra pregunta.',
              },
              {
                fr: 'Tu soulignes les verbes de chaque consigne.',
                es: 'Subrayas los verbos de cada instrucción.',
              },
            ],
            [
              {
                fr: 'L’attention : tu savais faire, un calcul ou un accord a glissé.',
                es: 'La atención: sabías hacerlo, pero se te fue un cálculo o una concordancia.',
              },
              {
                fr: 'Tu gardes cinq minutes pour vérifier.',
                es: 'Guardas cinco minutos para comprobar.',
              },
            ],
            [
              {
                fr: 'Le temps : tu es resté trop longtemps sur un exercice.',
                es: 'El tiempo: te quedaste demasiado en un ejercicio.',
              },
              {
                fr: 'Tu partages ton temps avant de commencer.',
                es: 'Repartes tu tiempo antes de empezar.',
              },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Corriger une erreur pour de bon',
            es: 'Corregir un error de verdad',
          },
          steps: [
            {
              text: {
                fr: 'Lis la correction et dis avec tes mots pourquoi ta réponse était fausse.',
                es: 'Lee la corrección y di con tus palabras por qué tu respuesta estaba mal.',
              },
            },
            {
              text: {
                fr: 'Cache la correction et refais l’exercice.',
                es: 'Tapa la corrección y vuelve a hacer el ejercicio.',
              },
            },
            {
              text: {
                fr: 'Note la cause à côté : leçon, consigne, attention ou temps.',
                es: 'Anota la causa al lado: lección, instrucción, atención o tiempo.',
              },
            },
            {
              text: {
                fr: 'Refais le même exercice dans trois jours, sans regarder.',
                es: 'Vuelve a hacer el mismo ejercicio dentro de tres días, sin mirar.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Ce que disent les études sur les corrections',
            es: 'Lo que dicen los estudios sobre las correcciones',
          },
          body: {
            fr: 'En 2007, les chercheurs John Hattie et Helen Timperley ont passé en revue les études sur le retour donné aux élèves : corrections, commentaires, explications. Ce retour compte parmi ce qui influence le plus les apprentissages, et son effet dépend de la manière dont il est donné. Une correction que tu ne lis pas ne peut pas t’aider.',
            es: 'En 2007, los investigadores John Hattie y Helen Timperley revisaron los estudios sobre la retroalimentación que reciben los alumnos: correcciones, comentarios, explicaciones. Esa retroalimentación está entre lo que más influye en el aprendizaje, y su efecto depende de la manera en que se da. Una corrección que no lees no puede ayudarte.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-causes-erreurs',
            kind: 'classify',
            prompt: {
              fr: 'Range chaque erreur selon sa cause.',
              es: 'Coloca cada error según su causa.',
            },
            categories: [
              {
                id: 'lecon',
                label: { fr: 'Leçon pas sue', es: 'Lección no aprendida' },
              },
              {
                id: 'consigne',
                label: { fr: 'Consigne mal lue', es: 'Instrucción mal leída' },
              },
              {
                id: 'attention',
                label: { fr: 'Erreur d’attention', es: 'Error de atención' },
              },
            ],
            items: [
              {
                id: 'entoure',
                text: {
                  fr: 'J’ai entouré les verbes alors qu’il fallait les souligner.',
                  es: 'Encerré los verbos en un círculo cuando había que subrayarlos.',
                },
                category: 'consigne',
              },
              {
                id: 'definition',
                text: {
                  fr: 'Je ne connaissais pas la définition demandée.',
                  es: 'No conocía la definición que pedían.',
                },
                category: 'lecon',
              },
              {
                id: 'table',
                text: {
                  fr: 'J’ai écrit 7 × 8 = 54 alors que je connais ma table.',
                  es: 'Escribí 7 × 8 = 54 aunque me sé la tabla.',
                },
                category: 'attention',
              },
              {
                id: 'seconde',
                text: {
                  fr: 'J’ai oublié la seconde tâche de la consigne.',
                  es: 'Olvidé la segunda tarea de la instrucción.',
                },
                category: 'consigne',
              },
              {
                id: 'table-9',
                text: {
                  fr: 'Je n’avais jamais appris la table de 9.',
                  es: 'Nunca había aprendido la tabla del 9.',
                },
                category: 'lecon',
              },
              {
                id: 'pluriel',
                text: {
                  fr: 'J’ai oublié un s du pluriel que je mets d’habitude.',
                  es: 'Olvidé una s del plural que normalmente pongo.',
                },
                category: 'attention',
              },
            ],
            hint: {
              fr: 'Demande-toi : est-ce que je savais ? Est-ce que j’ai fait ce qui était demandé ?',
              es: 'Pregúntate: ¿lo sabía? ¿Hice lo que se pedía?',
            },
            explanation: {
              fr: 'Entourer au lieu de souligner et oublier une tâche viennent de la consigne. Une définition ou une table jamais apprise viennent de la leçon. 54 au lieu de 56 et le s oublié sont des erreurs d’attention : la vérification les rattrape.',
              es: 'Encerrar en lugar de subrayar y olvidar una tarea vienen de la instrucción. Una definición o una tabla que nunca se aprendió vienen de la lección. 54 en lugar de 56 y la s olvidada son errores de atención: la comprobación los atrapa.',
            },
          },
        },
      ],
    },
    {
      id: 'notes-et-niveaux',
      title: {
        fr: 'Lire une note et un niveau',
        es: 'Leer una nota y un nivel',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **note sur 20** compte des points : 15/20 veut dire 15 points obtenus sur 20 possibles. Pour comparer deux notes qui n’ont pas le même total, ramène-les sur 20. 7/10, c’est 14/20, parce que 10 × 2 = 20 et 7 × 2 = 14.\n\nLe quiz de chaque leçon de ce cours est noté sur 20. À la fin du collège, l’examen du brevet donne lui aussi une moyenne sur 20.',
            es: 'Una **nota sobre 20** cuenta puntos: 15/20 quiere decir 15 puntos obtenidos de 20 posibles. Para comparar dos notas que no tienen el mismo total, pásalas a 20. 7/10 es 14/20, porque 10 × 2 = 20 y 7 × 2 = 14.\n\nEl quiz de cada lección de este curso se califica sobre 20. Al final del *collège* (los cuatro primeros años de secundaria), el examen llamado *brevet* también da un promedio sobre 20.',
          },
        },
        {
          kind: 'visual',
          title: { fr: '15 points sur 20', es: '15 puntos de 20' },
          visual: { kind: 'grid', rows: 2, cols: 10, filled: 15 },
          caption: {
            fr: '15 cases coloriées sur 20 : les trois quarts des points.',
            es: '15 casillas coloreadas de 20: las tres cuartas partes de los puntos.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'En France, le **livret scolaire** de l’école primaire ne donne pas seulement des notes. Pour chaque matière, il situe l’élève par rapport aux objectifs de la période, sur quatre niveaux. À la fin d’un cycle, une autre échelle à quatre niveaux décrit la maîtrise : insuffisante, fragile, satisfaisante, très bonne.',
            es: 'En Francia, el *livret scolaire* (**informe escolar**) de la escuela primaria no da solamente notas. Para cada materia, ubica al alumno con respecto a los objetivos del período, en cuatro niveles. Al final de un ciclo, otra escala de cuatro niveles describe el dominio: insuficiente, frágil, satisfactorio, muy bueno.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les quatre niveaux du livret scolaire pour une période (fiche du ministère, 2016)',
            es: 'Los cuatro niveles del informe escolar francés para un período (ficha del ministerio, 2016)',
          },
          headers: [
            { fr: 'Niveau', es: 'Nivel' },
            { fr: 'Ce que cela veut dire', es: 'Lo que quiere decir' },
          ],
          rows: [
            [
              {
                fr: 'Objectifs non atteints',
                es: 'Objectifs non atteints (objetivos no alcanzados)',
              },
              {
                fr: 'Ce n’est pas encore acquis : on reprend.',
                es: 'Todavía no está aprendido: se retoma.',
              },
            ],
            [
              {
                fr: 'Objectifs partiellement atteints',
                es: 'Objectifs partiellement atteints (parcialmente alcanzados)',
              },
              {
                fr: 'Une partie est acquise, une autre reste à travailler.',
                es: 'Una parte está aprendida y otra falta trabajarla.',
              },
            ],
            [
              {
                fr: 'Objectifs atteints',
                es: 'Objectifs atteints (alcanzados)',
              },
              {
                fr: 'Ce qui était attendu est acquis.',
                es: 'Lo que se esperaba está aprendido.',
              },
            ],
            [
              {
                fr: 'Objectifs dépassés',
                es: 'Objectifs dépassés (superados)',
              },
              {
                fr: 'L’élève va plus loin que ce qui était attendu.',
                es: 'El alumno va más lejos de lo que se esperaba.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Viser la maîtrise',
            es: 'Apuntar al dominio',
          },
          body: {
            fr: 'Une note montre ce que tu savais faire ce jour-là, sur ces exercices-là. Le Conseil scientifique de l’éducation nationale conseille des objectifs de maîtrise plutôt que de performance : chercher à savoir faire, plus qu’à obtenir un chiffre. Après une note, deux questions t’aident. Qu’est-ce que je sais faire maintenant ? Qu’est-ce que je travaille ensuite ?',
            es: 'Una nota muestra lo que sabías hacer ese día, en esos ejercicios. El Consejo Científico de la Educación Nacional aconseja objetivos de dominio más que de rendimiento: buscar saber hacer, más que obtener un número. Después de una nota, dos preguntas te ayudan. ¿Qué sé hacer ahora? ¿Qué trabajo después?',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-note-sur-20',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Naïma obtient 8 sur 10 à une dictée. Combien cela fait-il sur 20 ?',
              es: 'Naïma obtiene 8 sobre 10 en un dictado. ¿Cuánto es sobre 20?',
            },
            answers: ['16'],
            suffix: '/20',
            hint: {
              fr: 'Par combien multiplies-tu 10 pour obtenir 20 ?',
              es: '¿Por cuánto multiplicas 10 para obtener 20?',
            },
            explanation: {
              fr: '10 × 2 = 20, donc tu multiplies aussi la note par 2 : 8 × 2 = 16. 8/10, c’est 16/20.',
              es: '10 × 2 = 20, así que también multiplicas la nota por 2: 8 × 2 = 16. 8/10 es 16/20.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Prépare une évaluation **sur plusieurs jours** : de petits tests espacés d’un à trois jours.',
      es: 'Prepara una evaluación **en varios días**: pruebas pequeñas separadas por uno a tres días.',
    },
    {
      fr: 'Lis la consigne deux fois, repère ses verbes et compte les tâches.',
      es: 'Lee la instrucción dos veces, ubica sus verbos y cuenta las tareas.',
    },
    {
      fr: 'Parcours la feuille, commence par ce que tu sais faire et garde cinq minutes pour vérifier.',
      es: 'Recorre la hoja, empieza por lo que sabes hacer y guarda cinco minutos para comprobar.',
    },
    {
      fr: 'Pour chaque erreur, cherche sa cause : leçon, consigne, attention ou temps. Puis refais l’exercice.',
      es: 'Para cada error, busca su causa: lección, instrucción, atención o tiempo. Luego vuelve a hacer el ejercicio.',
    },
    {
      fr: 'Une note dit ce que tu savais faire ce jour-là. Pour comparer deux notes, ramène-les sur 20.',
      es: 'Una nota dice lo que sabías hacer ese día. Para comparar dos notas, pásalas a 20.',
    },
  ],
  terms: [
    {
      term: { fr: 'évaluation', es: 'évaluation (evaluación)' },
      definition: {
        fr: 'Un travail fait seul, sans aide, qui montre ce que tu sais faire à ce moment-là.',
        es: 'Un trabajo que haces solo, sin ayuda, y que muestra lo que sabes hacer en ese momento.',
      },
    },
    {
      term: { fr: 'consigne', es: 'consigne (instrucción)' },
      definition: {
        fr: 'La phrase qui dit ce que tu as à faire dans un exercice.',
        es: 'La frase que dice lo que tienes que hacer en un ejercicio.',
      },
    },
    {
      term: { fr: 'justifier', es: 'justifier (justificar)' },
      definition: {
        fr: 'Expliquer pourquoi sa réponse est juste.',
        es: 'Explicar por qué la respuesta es correcta.',
      },
    },
    {
      term: { fr: 'plan de révision', es: 'plan de repaso' },
      definition: {
        fr: 'La liste des jours où tu te testes avant une évaluation.',
        es: 'La lista de los días en que te pones a prueba antes de una evaluación.',
      },
    },
    {
      term: { fr: 'note sur 20', es: 'nota sobre 20' },
      definition: {
        fr: 'Le nombre de points obtenus quand le total possible est 20.',
        es: 'El número de puntos obtenidos cuando el total posible es 20.',
      },
    },
    {
      term: { fr: 'livret scolaire', es: 'livret scolaire (informe escolar)' },
      definition: {
        fr: 'Le document de l’école qui dit, matière par matière, où en est l’élève.',
        es: 'El documento de la escuela que dice, materia por materia, cómo va el alumno.',
      },
    },
  ],
  practice: [
    {
      id: 'verbes-de-consigne',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque verbe de consigne à ce que tu fais.',
        es: 'Une cada verbo de instrucción en francés con lo que haces.',
      },
      pairs: [
        {
          id: 'entoure',
          left: 'entoure',
          right: {
            fr: 'Je trace un rond autour.',
            es: 'Trazo un círculo alrededor.',
          },
        },
        {
          id: 'souligne',
          left: 'souligne',
          right: {
            fr: 'Je trace un trait dessous.',
            es: 'Trazo una línea debajo.',
          },
        },
        {
          id: 'relie',
          left: 'relie',
          right: {
            fr: 'Je trace un trait entre deux éléments.',
            es: 'Trazo una línea entre dos elementos.',
          },
        },
        {
          id: 'justifie',
          left: 'justifie',
          right: {
            fr: 'J’explique pourquoi ma réponse est juste.',
            es: 'Explico por qué mi respuesta es correcta.',
          },
        },
      ],
      hint: {
        fr: 'Pense au geste que ta main fait pour chaque verbe.',
        es: 'Piensa en el gesto que hace tu mano con cada verbo.',
      },
      explanation: {
        fr: 'Entourer, c’est un rond. Souligner, c’est un trait dessous. Relier, c’est un trait entre deux éléments. Justifier, c’est expliquer.',
        es: '« Entoure » es un círculo. « Souligne » es una línea debajo. « Relie » es una línea entre dos elementos. « Justifie » es explicar.',
      },
    },
    {
      id: 'tout-la-veille',
      kind: 'truefalse',
      prompt: {
        fr: 'Réviser toute l’évaluation la veille au soir fait retenir aussi longtemps que réviser un peu sur plusieurs jours.',
        es: 'Repasar toda la evaluación la víspera por la noche hace recordar tanto tiempo como repasar un poco en varios días.',
      },
      answer: false,
      hint: {
        fr: 'Pense au plan de Samuel et à l’écart entre ses séances.',
        es: 'Piensa en el plan de Samuel y en la separación entre sus sesiones.',
      },
      explanation: {
        fr: 'Faux. Des révisions espacées font retenir plus longtemps que des révisions groupées. Pour une évaluation dans une semaine, un à trois jours entre deux séances conviennent.',
        es: 'Falso. Los repasos espaciados hacen recordar más tiempo que los repasos agrupados. Para una evaluación dentro de una semana, convienen de uno a tres días entre dos sesiones.',
      },
    },
    {
      id: 'compter-taches',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '« Entoure le sujet, souligne le verbe et récris la phrase au futur. » Combien de tâches cette consigne demande-t-elle ?',
        es: '« Entoure le sujet, souligne le verbe et récris la phrase au futur. » ¿Cuántas tareas pide esta instrucción?',
      },
      answers: ['3'],
      hint: {
        fr: 'Compte les verbes qui donnent un ordre.',
        es: 'Cuenta los verbos que dan una orden.',
      },
      explanation: {
        fr: 'Trois verbes, trois tâches : « entoure », « souligne », « récris ».',
        es: 'Tres verbos, tres tareas: « entoure » (encierra), « souligne » (subraya), « récris » (vuelve a escribir).',
      },
    },
    {
      id: 'ordre-pendant-evaluation',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre ce que tu fais pendant l’évaluation.',
        es: 'Ordena lo que haces durante la evaluación.',
      },
      items: [
        {
          id: 'parcourir',
          text: {
            fr: 'Parcourir toute la feuille',
            es: 'Recorrer toda la hoja',
          },
        },
        {
          id: 'sais-faire',
          text: {
            fr: 'Commencer par les exercices que je sais faire',
            es: 'Empezar por los ejercicios que sé hacer',
          },
        },
        {
          id: 'croix',
          text: {
            fr: 'Revenir aux exercices marqués d’une croix',
            es: 'Volver a los ejercicios marcados con una cruz',
          },
        },
        {
          id: 'verifier',
          text: {
            fr: 'Vérifier pendant les cinq dernières minutes',
            es: 'Comprobar durante los últimos cinco minutos',
          },
        },
      ],
      hint: {
        fr: 'La vérification vient en dernier, quand tout est écrit.',
        es: 'La comprobación va al final, cuando todo está escrito.',
      },
      explanation: {
        fr: 'Tu regardes d’abord toute la feuille, tu fais ce que tu sais, tu reviens sur ce qui bloquait, puis tu vérifies.',
        es: 'Primero miras toda la hoja, haces lo que sabes, vuelves a lo que te detenía y luego compruebas.',
      },
    },
    {
      id: 'minutes-par-exercice',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une évaluation dure 50 minutes et compte 5 exercices. Tu gardes 10 minutes en tout pour parcourir la feuille et vérifier. Combien de minutes as-tu par exercice ?',
        es: 'Una evaluación dura 50 minutos y tiene 5 ejercicios. Guardas 10 minutos en total para recorrer la hoja y comprobar. ¿Cuántos minutos tienes por ejercicio?',
      },
      answers: ['8'],
      suffix: 'min',
      hint: {
        fr: 'Retire les 10 minutes gardées, puis partage le reste en 5.',
        es: 'Quita los 10 minutos guardados y luego reparte lo que queda entre 5.',
      },
      explanation: {
        fr: '50 − 10 = 40 minutes pour les exercices. 40 ÷ 5 = 8 minutes par exercice.',
        es: '50 − 10 = 40 minutos para los ejercicios. 40 ÷ 5 = 8 minutos por ejercicio.',
      },
    },
    {
      id: 'avant-pendant-apres',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque geste au bon moment.',
        es: 'Coloca cada gesto en su momento.',
      },
      categories: [
        {
          id: 'avant',
          label: { fr: 'Avant l’évaluation', es: 'Antes de la evaluación' },
        },
        {
          id: 'pendant',
          label: { fr: 'Pendant', es: 'Durante' },
        },
        {
          id: 'apres',
          label: { fr: 'Après', es: 'Después' },
        },
      ],
      items: [
        {
          id: 'plan',
          text: {
            fr: 'Écrire un plan de révision',
            es: 'Escribir un plan de repaso',
          },
          category: 'avant',
        },
        {
          id: 'verbes',
          text: {
            fr: 'Repérer les verbes de la consigne',
            es: 'Ubicar los verbos de la instrucción',
          },
          category: 'pendant',
        },
        {
          id: 'cause',
          text: {
            fr: 'Chercher la cause de chaque erreur',
            es: 'Buscar la causa de cada error',
          },
          category: 'apres',
        },
        {
          id: 'affaires',
          text: {
            fr: 'Préparer ses affaires la veille',
            es: 'Preparar los útiles la víspera',
          },
          category: 'avant',
        },
        {
          id: 'cinq-minutes',
          text: {
            fr: 'Garder cinq minutes pour vérifier',
            es: 'Guardar cinco minutos para comprobar',
          },
          category: 'pendant',
        },
        {
          id: 'refaire',
          text: {
            fr: 'Refaire l’exercice raté trois jours plus tard',
            es: 'Volver a hacer el ejercicio fallado tres días después',
          },
          category: 'apres',
        },
      ],
      hint: {
        fr: 'Demande-toi si la feuille d’évaluation est déjà devant toi, ou déjà corrigée.',
        es: 'Pregúntate si la hoja de la evaluación ya está delante de ti, o ya corregida.',
      },
      explanation: {
        fr: 'Le plan et les affaires se préparent avant. Les consignes et la vérification se font pendant. Les causes d’erreur et l’exercice refait viennent après, quand la feuille est corrigée.',
        es: 'El plan y los útiles se preparan antes. Las instrucciones y la comprobación van durante. Las causas de error y el ejercicio rehecho vienen después, cuando la hoja está corregida.',
      },
    },
    {
      id: 'notes-a-trous',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les deux égalités.',
        es: 'Completa las dos igualdades.',
      },
      text: {
        fr: '9/10, c’est {1}/20. 12/20, c’est {2}/10.',
        es: '9/10 es {1}/20. 12/20 es {2}/10.',
      },
      gaps: [
        { id: '1', options: ['19', '18', '90'], answer: 1 },
        { id: '2', options: ['6', '24', '2'], answer: 0 },
      ],
      hint: {
        fr: 'De 10 à 20, tu multiplies par 2. De 20 à 10, tu divises par 2.',
        es: 'De 10 a 20, multiplicas por 2. De 20 a 10, divides entre 2.',
      },
      explanation: {
        fr: '9 × 2 = 18, donc 9/10 = 18/20. 12 ÷ 2 = 6, donc 12/20 = 6/10.',
        es: '9 × 2 = 18, entonces 9/10 = 18/20. 12 ÷ 2 = 6, entonces 12/20 = 6/10.',
      },
    },
    {
      id: 'verifier-quoi',
      kind: 'multi',
      prompt: {
        fr: 'Que vérifies-tu pendant les cinq dernières minutes ?',
        es: '¿Qué compruebas durante los últimos cinco minutos?',
      },
      options: [
        {
          id: 'toutes',
          text: {
            fr: 'Que j’ai répondu à toutes les questions',
            es: 'Que respondí todas las preguntas',
          },
        },
        {
          id: 'consignes',
          text: {
            fr: 'Que chaque consigne est entièrement faite',
            es: 'Que cada instrucción está hecha por completo',
          },
        },
        {
          id: 'accords',
          text: {
            fr: 'Les accords et les unités',
            es: 'Las concordancias y las unidades',
          },
        },
        {
          id: 'stylo',
          text: {
            fr: 'La couleur de mon stylo',
            es: 'El color de mi bolígrafo',
          },
        },
        {
          id: 'voisin',
          text: {
            fr: 'Ce qu’a répondu mon voisin',
            es: 'Lo que respondió mi vecino',
          },
        },
      ],
      answers: ['toutes', 'consignes', 'accords'],
      hint: {
        fr: 'Garde ce qui peut te faire retrouver un point perdu sur ta propre feuille.',
        es: 'Quédate con lo que puede hacerte recuperar un punto perdido en tu propia hoja.',
      },
      explanation: {
        fr: 'Les questions oubliées, les consignes à moitié faites, les accords et les unités sont les endroits où une relecture retrouve des points.',
        es: 'Las preguntas olvidadas, las instrucciones hechas a medias, las concordancias y las unidades son los lugares donde una relectura recupera puntos.',
      },
    },
    {
      id: 'exercice-bloque',
      kind: 'choice',
      prompt: {
        fr: 'Tomás bloque depuis huit minutes sur l’exercice 2. Il reste trois exercices et vingt minutes. Que fait-il ?',
        es: 'Tomás lleva ocho minutos detenido en el ejercicio 2. Quedan tres ejercicios y veinte minutos. ¿Qué hace?',
      },
      options: [
        {
          id: 'croix',
          text: {
            fr: 'Il marque l’exercice 2 d’une croix et passe au suivant.',
            es: 'Marca el ejercicio 2 con una cruz y pasa al siguiente.',
          },
        },
        {
          id: 'rester',
          text: {
            fr: 'Il reste sur l’exercice 2 jusqu’à trouver.',
            es: 'Se queda en el ejercicio 2 hasta encontrar la respuesta.',
          },
        },
        {
          id: 'rendre',
          text: {
            fr: 'Il rend sa feuille tout de suite.',
            es: 'Entrega su hoja enseguida.',
          },
        },
        {
          id: 'effacer',
          text: {
            fr: 'Il efface ce qu’il a déjà écrit.',
            es: 'Borra lo que ya escribió.',
          },
        },
      ],
      answer: 'croix',
      hint: {
        fr: 'Pense aux trois exercices qu’il n’a pas encore lus.',
        es: 'Piensa en los tres ejercicios que todavía no leyó.',
      },
      explanation: {
        fr: 'En avançant, Tomás peut gagner les points des trois exercices suivants, puis revenir à l’exercice 2 s’il reste du temps.',
        es: 'Al avanzar, Tomás puede ganar los puntos de los tres ejercicios siguientes y luego volver al ejercicio 2 si le queda tiempo.',
      },
    },
    {
      id: 'cause-erreur-linh',
      kind: 'choice',
      prompt: {
        fr: 'Linh connaît bien les adjectifs. Elle a pourtant eu faux : elle les a entourés alors que la consigne demandait de les souligner. Que change-t-elle la prochaine fois ?',
        es: 'Linh conoce bien los adjetivos. Sin embargo, le salió mal: los encerró en un círculo cuando la instrucción pedía subrayarlos. ¿Qué cambia la próxima vez?',
      },
      options: [
        {
          id: 'verbes',
          text: {
            fr: 'Elle repère le verbe de chaque consigne avant de commencer.',
            es: 'Ubica el verbo de cada instrucción antes de empezar.',
          },
        },
        {
          id: 'lecon',
          text: {
            fr: 'Elle réapprend toute la leçon sur les adjectifs.',
            es: 'Vuelve a aprender toda la lección sobre los adjetivos.',
          },
        },
        {
          id: 'vite',
          text: {
            fr: 'Elle écrit plus vite.',
            es: 'Escribe más rápido.',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Rien : c’était de la malchance.',
            es: 'Nada: fue mala suerte.',
          },
        },
      ],
      answer: 'verbes',
      hint: {
        fr: 'Cherche d’abord la cause : la leçon, la consigne, l’attention ou le temps ?',
        es: 'Busca primero la causa: ¿la lección, la instrucción, la atención o el tiempo?',
      },
      explanation: {
        fr: 'Linh savait reconnaître les adjectifs : la cause est la consigne. Repérer le verbe (« souligne ») avant de commencer répond à cette cause.',
        es: 'Linh sabía reconocer los adjetivos: la causa es la instrucción. Ubicar el verbo (« souligne ») antes de empezar responde a esa causa.',
      },
    },
    {
      id: 'comparer-notes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Kofi a 13/20 en histoire et 7/10 en sciences. Pour comparer, ramène sa note de sciences sur 20. Combien obtient-il ?',
        es: 'Kofi tiene 13/20 en historia y 7/10 en ciencias. Para comparar, pasa su nota de ciencias a 20. ¿Cuánto obtiene?',
      },
      answers: ['14'],
      suffix: '/20',
      hint: {
        fr: 'Multiplie le total et la note par le même nombre.',
        es: 'Multiplica el total y la nota por el mismo número.',
      },
      explanation: {
        fr: '7 × 2 = 14 et 10 × 2 = 20 : 7/10, c’est 14/20. Sa note de sciences est un peu au-dessus de son 13/20 en histoire.',
        es: '7 × 2 = 14 y 10 × 2 = 20: 7/10 es 14/20. Su nota de ciencias está un poco por encima de su 13/20 en historia.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-plan',
      kind: 'choice',
      prompt: {
        fr: 'Awa a une évaluation jeudi prochain. Quel plan lui fera retenir le plus ?',
        es: 'Awa tiene una evaluación el próximo jueves. ¿Qué plan le hará recordar más?',
      },
      options: [
        {
          id: 'espace',
          text: {
            fr: 'De petits tests samedi, lundi et mercredi',
            es: 'Pruebas pequeñas el sábado, el lunes y el miércoles',
          },
        },
        {
          id: 'veille',
          text: {
            fr: 'Deux heures mercredi soir',
            es: 'Dos horas el miércoles por la noche',
          },
        },
        {
          id: 'une-fois',
          text: {
            fr: 'Une heure aujourd’hui, puis plus rien',
            es: 'Una hora hoy y luego nada más',
          },
        },
      ],
      answer: 'espace',
      explanation: {
        fr: 'Samedi, lundi, mercredi : deux jours séparent les séances, l’écart qui convient pour une évaluation dans la semaine.',
        es: 'Sábado, lunes, miércoles: dos días separan las sesiones, la separación que conviene para una evaluación en la semana.',
      },
    },
    {
      id: 'quiz-veille',
      kind: 'truefalse',
      prompt: {
        fr: 'La veille d’une évaluation, se coucher à l’heure habituelle fait partie de la préparation.',
        es: 'La víspera de una evaluación, acostarse a la hora de siempre forma parte de la preparación.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Le sommeil compte parmi ce que la recherche soutient pour apprendre. La veille sert à un test léger, aux affaires et au repos.',
        es: 'Verdadero. El sueño está entre lo que la investigación respalda para aprender. La víspera sirve para una prueba ligera, los útiles y el descanso.',
      },
    },
    {
      id: 'quiz-taches',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '« Relie chaque mot à sa définition, puis recopie les deux mots les plus longs. » Combien de tâches cette consigne demande-t-elle ?',
        es: '« Relie chaque mot à sa définition, puis recopie les deux mots les plus longs. » ¿Cuántas tareas pide esta instrucción?',
      },
      answers: ['2'],
      explanation: {
        fr: 'Deux verbes donnent un ordre : « relie » et « recopie ». Il y a deux tâches.',
        es: 'Dos verbos dan una orden: « relie » (une) y « recopie » (copia). Hay dos tareas.',
      },
    },
    {
      id: 'quiz-justifie',
      kind: 'choice',
      prompt: {
        fr: 'Que te demande le verbe « justifie » ?',
        es: '¿Qué te pide el verbo « justifie »?',
      },
      options: [
        {
          id: 'expliquer',
          text: {
            fr: 'Expliquer pourquoi ma réponse est juste',
            es: 'Explicar por qué mi respuesta es correcta',
          },
        },
        {
          id: 'resultat',
          text: {
            fr: 'Écrire seulement le résultat',
            es: 'Escribir solamente el resultado',
          },
        },
        {
          id: 'recopier',
          text: {
            fr: 'Recopier la question',
            es: 'Copiar la pregunta',
          },
        },
        {
          id: 'souligner',
          text: {
            fr: 'Souligner ma réponse',
            es: 'Subrayar mi respuesta',
          },
        },
      ],
      answer: 'expliquer',
      explanation: {
        fr: 'Justifier, c’est donner la raison : un calcul, une règle, une phrase qui explique. Le résultat seul ne suffit pas.',
        es: 'Justificar es dar la razón: un cálculo, una regla, una frase que explica. El resultado solo no alcanza.',
      },
    },
    {
      id: 'quiz-temps',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une évaluation dure 40 minutes et compte 3 exercices. Tu gardes 10 minutes en tout pour parcourir la feuille et vérifier. Combien de minutes as-tu par exercice ?',
        es: 'Una evaluación dura 40 minutos y tiene 3 ejercicios. Guardas 10 minutos en total para recorrer la hoja y comprobar. ¿Cuántos minutos tienes por ejercicio?',
      },
      answers: ['10'],
      suffix: 'min',
      explanation: {
        fr: '40 − 10 = 30 minutes pour les exercices. 30 ÷ 3 = 10 minutes par exercice.',
        es: '40 − 10 = 30 minutos para los ejercicios. 30 ÷ 3 = 10 minutos por ejercicio.',
      },
    },
    {
      id: 'quiz-causes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque cause d’erreur à ce que tu fais ensuite.',
        es: 'Une cada causa de error con lo que haces después.',
      },
      pairs: [
        {
          id: 'lecon',
          left: { fr: 'Leçon pas sue', es: 'Lección no aprendida' },
          right: {
            fr: 'Je la reprends et je me teste dans deux jours.',
            es: 'La retomo y me pongo a prueba dentro de dos días.',
          },
        },
        {
          id: 'consigne',
          left: { fr: 'Consigne mal lue', es: 'Instrucción mal leída' },
          right: {
            fr: 'Je repère les verbes de chaque consigne.',
            es: 'Ubico los verbos de cada instrucción.',
          },
        },
        {
          id: 'attention',
          left: { fr: 'Erreur d’attention', es: 'Error de atención' },
          right: {
            fr: 'Je garde cinq minutes pour vérifier.',
            es: 'Guardo cinco minutos para comprobar.',
          },
        },
        {
          id: 'temps',
          left: { fr: 'Pas eu le temps', es: 'No alcanzó el tiempo' },
          right: {
            fr: 'Je partage mon temps avant de commencer.',
            es: 'Reparto mi tiempo antes de empezar.',
          },
        },
      ],
      explanation: {
        fr: 'À chaque cause sa suite : apprendre, mieux lire, vérifier ou partager son temps.',
        es: 'A cada causa, lo suyo: aprender, leer mejor, comprobar o repartir el tiempo.',
      },
    },
    {
      id: 'quiz-meilleure-note',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces notes est la meilleure ?',
        es: '¿Cuál de estas notas es la mejor?',
      },
      options: [
        { id: 'a', text: '15/20' },
        { id: 'b', text: '8/10' },
        { id: 'c', text: '7/10' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Sur 20, 8/10 devient 16/20 et 7/10 devient 14/20. 16/20 est au-dessus de 15/20.',
        es: 'Sobre 20, 8/10 se convierte en 16/20 y 7/10 en 14/20. 16/20 está por encima de 15/20.',
      },
    },
    {
      id: 'quiz-niveaux',
      kind: 'order',
      prompt: {
        fr: 'Range les quatre niveaux du livret scolaire, du moins avancé au plus avancé.',
        es: 'Ordena los cuatro niveles del informe escolar francés, del menos avanzado al más avanzado.',
      },
      items: [
        { id: 'non', text: 'Objectifs non atteints' },
        { id: 'partiel', text: 'Objectifs partiellement atteints' },
        { id: 'atteints', text: 'Objectifs atteints' },
        { id: 'depasses', text: 'Objectifs dépassés' },
      ],
      explanation: {
        fr: 'Non atteints, partiellement atteints, atteints, dépassés : chaque niveau dit où en est l’élève par rapport à ce qui était attendu.',
        es: '« Non atteints » (no alcanzados), « partiellement atteints » (parcialmente alcanzados), « atteints » (alcanzados), « dépassés » (superados): cada nivel dice cómo va el alumno con respecto a lo que se esperaba.',
      },
    },
  ],
  flashcards: [
    {
      id: 'quand-reviser',
      front: {
        fr: 'Quand commences-tu à réviser une évaluation ?',
        es: '¿Cuándo empiezas a repasar una evaluación?',
      },
      back: {
        fr: 'Plusieurs jours avant, par petits tests espacés d’un à trois jours.',
        es: 'Varios días antes, con pruebas pequeñas separadas por uno a tres días.',
      },
    },
    {
      id: 'lire-consigne',
      front: {
        fr: 'Que fais-tu avec une consigne ?',
        es: '¿Qué haces con una instrucción?',
      },
      back: {
        fr: 'Je la lis deux fois, je repère ses verbes et je compte les tâches.',
        es: 'La leo dos veces, ubico sus verbos y cuento las tareas.',
      },
    },
    {
      id: 'exercice-qui-bloque',
      front: {
        fr: 'Un exercice te bloque pendant l’évaluation. Que fais-tu ?',
        es: 'Un ejercicio te detiene durante la evaluación. ¿Qué haces?',
      },
      back: {
        fr: 'Je le marque d’une croix, j’avance et j’y reviens ensuite.',
        es: 'Lo marco con una cruz, avanzo y vuelvo después.',
      },
    },
    {
      id: 'cinq-dernieres-minutes',
      front: {
        fr: 'À quoi servent les cinq dernières minutes ?',
        es: '¿Para qué sirven los últimos cinco minutos?',
      },
      back: {
        fr: 'À vérifier : toutes les questions, les consignes, les accords, les unités.',
        es: 'Para comprobar: todas las preguntas, las instrucciones, las concordancias, las unidades.',
      },
    },
    {
      id: 'causes-erreur',
      front: {
        fr: 'Quelles sont les quatre causes d’erreur à chercher ?',
        es: '¿Cuáles son las cuatro causas de error que hay que buscar?',
      },
      back: {
        fr: 'La leçon, la consigne, l’attention, le temps.',
        es: 'La lección, la instrucción, la atención, el tiempo.',
      },
    },
    {
      id: 'sept-sur-dix',
      front: {
        fr: '7/10, combien cela fait-il sur 20 ?',
        es: '7/10, ¿cuánto es sobre 20?',
      },
      back: '14/20',
    },
    {
      id: 'quatre-niveaux',
      front: {
        fr: 'Quels sont les quatre niveaux du livret scolaire pour une période ?',
        es: '¿Cuáles son los cuatro niveles del informe escolar francés para un período?',
      },
      back: {
        fr: 'Objectifs non atteints, partiellement atteints, atteints, dépassés.',
        es: 'Objectifs non atteints, partiellement atteints, atteints, dépassés (no alcanzados, parcialmente alcanzados, alcanzados, superados).',
      },
    },
  ],
}
