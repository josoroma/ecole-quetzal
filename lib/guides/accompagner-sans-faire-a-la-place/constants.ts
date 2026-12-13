import type { Guide } from '@/lib/guides/schema'

export const GUIDE_ACCOMPAGNER_SANS_FAIRE_A_LA_PLACE: Guide = {
  slug: 'accompagner-sans-faire-a-la-place',
  title: {
    fr: 'Accompagner sans faire à la place',
    es: 'Acompañar sin hacer el trabajo por el niño',
  },
  summary: {
    fr: 'La place de l’adulte pendant les séances : les questions qui aident, que faire quand l’enfant bloque ou se décourage, comment féliciter, ce que disent les études sur les récompenses, comment aider dans une matière ou une langue que l’on ne maîtrise pas, et quand s’arrêter pour la journée.',
    es: 'El lugar del adulto durante las sesiones: las preguntas que ayudan, qué hacer cuando el niño se traba o se desanima, cómo felicitar, lo que dicen los estudios sobre las recompensas, cómo ayudar en una materia o un idioma que uno no domina y cuándo parar por hoy.',
  },
  minutes: 10,
  reviewed: '2026-12-13',
  sources: [
    'hill-tyson-2009',
    'patall-2008',
    'pomerantz-2007',
    'eef-parents-2018',
    'ryan-deci-2000',
    'dunlosky-2013',
    'rosenshine-2012',
    'sweller-1988',
    'csen-passeur-2022',
    'deci-koestner-ryan-1999',
    'wisniewski-2020',
    'sailer-homner-2020',
    'huang-chalmers-2023',
    'melby-lervag-2011',
    'montrul-2026',
  ],
  sections: [
    {
      id: 'votre-place',
      title: {
        fr: 'Votre place à côté de l’enfant',
        es: 'Su lugar al lado del niño',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les études sur l’engagement des parents distinguent plusieurs façons d’aider, qui n’ont pas le même effet. La méta-analyse de Hill et Tyson (2009), sur 50 études menées au début de l’adolescence, trouve un lien positif avec la réussite pour la plupart d’entre elles, sauf pour l’aide directe aux devoirs. Le lien le plus fort concerne ce que les auteurs appellent la socialisation scolaire : les parents disent à quoi sert l’école et parlent avec l’enfant de ses projets. Dans la synthèse de Patall, Cooper et Robinson (2008), les règles fixées par les parents ont le lien positif le plus fort.\n\nCes études observent des liens et ne prouvent pas qu’une forme d’aide cause un résultat. Pomerantz et ses collègues (2007) concluent que la manière d’aider et la raison pour laquelle on aide comptent plus que la quantité d’aide. Le guide de l’Education Endowment Foundation (EEF, 2018) appelle à la prudence sur l’aide directe aux devoirs, surtout pour les enfants plus âgés. Il juge souvent plus utile d’aider l’enfant à se fixer des buts, à planifier, et à gérer son temps, ses efforts et ses émotions.',
            es: 'Los estudios sobre la participación de los padres distinguen varias maneras de ayudar, que no tienen el mismo efecto. El metaanálisis de Hill y Tyson (2009), con 50 estudios hechos al comienzo de la adolescencia, encuentra una relación positiva con el rendimiento para la mayoría de ellas, salvo para la ayuda directa con las tareas. La relación más fuerte corresponde a lo que los autores llaman socialización académica: los padres dicen para qué sirve la escuela y hablan con el niño de sus proyectos. En la síntesis de Patall, Cooper y Robinson (2008), las reglas que fijan los padres tienen la relación positiva más fuerte.\n\nEstos estudios observan relaciones y no prueban que una forma de ayuda cause un resultado. Pomerantz y sus colegas (2007) concluyen que la manera de ayudar y el motivo de la ayuda cuentan más que la cantidad de ayuda. La guía de la Education Endowment Foundation (EEF, 2018), en Inglaterra, pide prudencia con la ayuda directa en las tareas, sobre todo con los niños más grandes. Considera que suele ser más útil ayudar al niño a ponerse metas, a planificar y a manejar su tiempo, su esfuerzo y sus emociones.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Une répartition possible des rôles pendant une séance.',
            es: 'Un reparto posible de los papeles durante una sesión.',
          },
          headers: [
            { fr: 'L’adulte', es: 'El adulto' },
            { fr: 'L’enfant', es: 'El niño' },
          ],
          rows: [
            [
              {
                fr: 'Fixe l’heure, le lieu et la durée de la séance.',
                es: 'Fija la hora, el lugar y la duración de la sesión.',
              },
              {
                fr: 'Choisit, dans le plan de la semaine, par quoi il commence.',
                es: 'Elige, en el plan de la semana, por dónde empieza.',
              },
            ],
            [
              {
                fr: 'Dit à quoi sert ce travail et parle de ce que l’enfant veut faire plus tard.',
                es: 'Dice para qué sirve este trabajo y habla de lo que el niño quiere hacer más adelante.',
              },
              {
                fr: 'Lit la consigne et la redit avec ses mots.',
                es: 'Lee las instrucciones y las repite con sus palabras.',
              },
            ],
            [
              { fr: 'Pose des questions.', es: 'Hace preguntas.' },
              {
                fr: 'Écrit lui-même ses réponses, même fausses.',
                es: 'Escribe él mismo sus respuestas, aunque estén mal.',
              },
            ],
            [
              {
                fr: 'Regarde le plan et les progrès avec lui une fois par semaine.',
                es: 'Mira el plan y el progreso con él una vez por semana.',
              },
              {
                fr: 'Corrige ses erreurs à partir de l’explication du cours.',
                es: 'Corrige sus errores a partir de la explicación del curso.',
              },
            ],
            [
              {
                fr: 'Remarque l’effort et la méthode.',
                es: 'Señala el esfuerzo y el método.',
              },
              {
                fr: 'Dit ce qui était difficile et ce qu’il fera autrement.',
                es: 'Dice qué fue difícil y qué hará distinto.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Ryan et Deci (2000) comptent l’autonomie parmi les trois besoins qui soutiennent la motivation, avec le sentiment de compétence et le lien avec les autres. Un vrai choix à l’intérieur d’un cadre fixe donne à l’enfant une part d’autonomie : l’ordre des matières, la leçon du jour parmi deux, la place de la pause.',
            es: 'Ryan y Deci (2000) cuentan la autonomía entre las tres necesidades que sostienen la motivación, junto con el sentimiento de competencia y el vínculo con los demás. Una elección real dentro de un marco fijo le da al niño una parte de autonomía: el orden de las materias, la lección del día entre dos posibles, el momento de la pausa.',
          },
        },
      ],
    },
    {
      id: 'questions',
      title: {
        fr: 'Des questions qui font réfléchir',
        es: 'Preguntas que hacen pensar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dunlosky et ses collègues (2013) jugent moyennement utiles deux techniques qui passent par des questions : se demander pourquoi une chose est vraie, et s’expliquer chaque étape d’une solution. Rosenshine (2012) observe que les enseignants efficaces posent beaucoup de questions et vérifient la réponse de chaque élève. Ces questions se posent sans connaître la réponse.',
            es: 'Dunlosky y sus colegas (2013) consideran de utilidad media dos técnicas que pasan por preguntas: preguntarse por qué algo es cierto y explicarse cada paso de una solución. Rosenshine (2012) observa que los docentes eficaces hacen muchas preguntas y revisan la respuesta de cada alumno. Estas preguntas se pueden hacer sin conocer la respuesta.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des questions pour chaque moment de la séance, à dire dans la langue que vous parlez avec l’enfant.',
            es: 'Preguntas para cada momento de la sesión, para decirlas en el idioma que usted habla con el niño.',
          },
          headers: [
            { fr: 'Moment', es: 'Momento' },
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Ce qu’elle fait', es: 'Lo que logra' },
          ],
          rows: [
            [
              { fr: 'Avant', es: 'Antes' },
              {
                fr: '« Qu’est-ce que l’exercice te demande ? Dis-le avec tes mots. »',
                es: '«¿Qué te pide el ejercicio? Dilo con tus palabras».',
              },
              {
                fr: 'Il vérifie qu’il a compris ce qu’on attend de lui.',
                es: 'Comprueba que entendió lo que se espera de él.',
              },
            ],
            [
              { fr: 'Avant', es: 'Antes' },
              {
                fr: '« Par quoi vas-tu commencer ? »',
                es: '«¿Por dónde vas a empezar?»',
              },
              { fr: 'Il planifie.', es: 'Planifica.' },
            ],
            [
              { fr: 'Pendant', es: 'Durante' },
              { fr: '« Comment le sais-tu ? »', es: '«¿Cómo lo sabes?»' },
              {
                fr: 'Il justifie sa réponse, juste ou fausse.',
                es: 'Justifica su respuesta, correcta o no.',
              },
            ],
            [
              { fr: 'Pendant', es: 'Durante' },
              {
                fr: '« Quel exemple de la leçon ressemble à cet exercice ? »',
                es: '«¿Qué ejemplo de la lección se parece a este ejercicio?»',
              },
              {
                fr: 'Il cherche une méthode au lieu d’essayer au hasard.',
                es: 'Busca un método en lugar de probar al azar.',
              },
            ],
            [
              { fr: 'Après', es: 'Después' },
              {
                fr: '« Explique-moi comme si je n’avais jamais vu cette leçon. »',
                es: '«Explícamelo como si yo nunca hubiera visto esta lección».',
              },
              {
                fr: 'Il s’explique les étapes.',
                es: 'Se explica los pasos a sí mismo.',
              },
            ],
            [
              { fr: 'Après', es: 'Después' },
              {
                fr: '« Qu’est-ce qui était difficile ? Que feras-tu autrement ? »',
                es: '«¿Qué fue difícil? ¿Qué harás distinto?»',
              },
              {
                fr: 'Il repère lui-même ses obstacles.',
                es: 'Detecta él mismo sus obstáculos.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'La même question pour toutes les réponses',
            es: 'La misma pregunta para todas las respuestas',
          },
          body: {
            fr: 'Posez « Comment le sais-tu ? » après une bonne réponse aussi. Si la question ne vient qu’après une erreur, l’enfant comprend vite qu’elle veut dire « c’est faux ».',
            es: 'Pregunte «¿Cómo lo sabes?» también después de una respuesta correcta. Si la pregunta solo llega después de un error, el niño entiende rápido que significa «está mal».',
          },
        },
      ],
    },
    {
      id: 'quand-il-bloque',
      title: {
        fr: 'Quand l’enfant bloque ou se décourage',
        es: 'Cuando el niño se traba o se desanima',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sweller (1988) a montré que chercher une solution sans méthode occupe la mémoire de travail et laisse peu de place pour apprendre. Un enfant qui bloque depuis plusieurs minutes apprend donc peu à rester seul devant l’exercice. Rosenshine (2012) décrit ce que font les enseignants efficaces : des étapes plus petites, et un appui pour les tâches difficiles.',
            es: 'Sweller (1988) mostró que buscar una solución sin método ocupa la memoria de trabajo y deja poco espacio para aprender. Un niño que lleva varios minutos trabado aprende entonces poco si se queda solo frente al ejercicio. Rosenshine (2012) describe lo que hacen los docentes eficaces: pasos más pequeños y un apoyo para las tareas difíciles.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Quand il bloque, étape par étape',
            es: 'Cuando se traba, paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Attendez une minute ou deux avant d’intervenir : chercher un peu fait partie du travail.',
                es: 'Espere uno o dos minutos antes de intervenir: buscar un poco es parte del trabajo.',
              },
            },
            {
              text: {
                fr: 'Demandez-lui jusqu’où il comprend : « Montre-moi la dernière ligne dont tu es sûr. »',
                es: 'Pregúntele hasta dónde entiende: «Muéstrame la última línea de la que estás seguro».',
              },
            },
            {
              text: {
                fr: 'Ouvrez avec lui l’exemple de la leçon qui ressemble à l’exercice et suivez-le ensemble, étape par étape.',
                es: 'Abra con él el ejemplo de la lección que se parece al ejercicio y síganlo juntos, paso a paso.',
              },
            },
            {
              text: {
                fr: 'Faites ensemble la première étape de l’exercice. Il fait la suivante seul.',
                es: 'Hagan juntos el primer paso del ejercicio. Él hace el siguiente solo.',
              },
            },
            {
              text: {
                fr: 'Si cela bloque encore, revenez à une leçon plus ancienne ou au laboratoire de la leçon.',
                es: 'Si sigue trabado, vuelvan a una lección anterior o al laboratorio de la lección.',
              },
            },
            {
              text: {
                fr: 'Notez la question sur un papier pour demain et finissez la séance par une tâche qu’il réussit : une manche de calcul mental, quelques cartes de révision.',
                es: 'Anote la pregunta en un papel para mañana y termine la sesión con una tarea que le salga bien: una ronda de cálculo mental, unas tarjetas de repaso.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Le découragement demande une autre réponse. Ryan et Deci (2000) placent le sentiment de compétence parmi les besoins qui soutiennent la motivation, et le CSEN, le conseil scientifique de l’éducation nationale en France, conseille de viser la maîtrise : l’enfant se compare à lui-même. Le guide de l’EEF compte la gestion des émotions parmi ce que l’adulte peut aider l’enfant à apprendre.\n\nQuand il dit « je suis nul », ouvrez « Mes progrès » et montrez-lui une leçon qui avait une étoile et en a deux maintenant. Ou donnez-lui un fait précis : « Lundi, tu ne savais pas encore poser cette division. Aujourd’hui, tu as fait seul les deux premières étapes. »',
            es: 'El desánimo pide otra respuesta. Ryan y Deci (2000) ubican el sentimiento de competencia entre las necesidades que sostienen la motivación, y el CSEN, el consejo científico del ministerio francés de educación, aconseja apuntar al dominio: el niño se compara consigo mismo. La guía de la EEF cuenta el manejo de las emociones entre lo que el adulto puede ayudar al niño a aprender.\n\nCuando diga «no sirvo para esto», abra «Mi progreso» y muéstrele una lección que tenía una estrella y ahora tiene dos. O dele un hecho preciso: «El lunes todavía no sabías plantear esta división. Hoy hiciste solo los dos primeros pasos».',
          },
        },
      ],
    },
    {
      id: 'feliciter',
      title: {
        fr: 'Féliciter le travail et la méthode',
        es: 'Felicitar el trabajo y el método',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans la méta-analyse de Deci, Koestner et Ryan (1999), les commentaires positifs dits à l’enfant augmentaient son intérêt pour l’activité, mais moins chez les enfants que chez les étudiants. Wisniewski et ses collègues (2020) trouvent que les retours agissent surtout par l’information qu’ils apportent. Ce cours a donc fait un choix : féliciter ce que l’enfant a fait, avec des mots précis, plutôt que ce qu’il est.',
            es: 'En el metaanálisis de Deci, Koestner y Ryan (1999), los comentarios positivos dichos al alumno aumentaban su interés por la actividad, aunque menos en los niños que en los estudiantes universitarios. Wisniewski y sus colegas (2020) encuentran que los comentarios actúan sobre todo por la información que aportan. Este curso tomó entonces una decisión: felicitar lo que el niño hizo, con palabras precisas, más que lo que él es.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des félicitations qui disent ce qui a été bien fait.',
            es: 'Felicitaciones que dicen qué se hizo bien.',
          },
          headers: [
            { fr: 'Au lieu de', es: 'En lugar de' },
            { fr: 'Dites plutôt', es: 'Diga mejor' },
          ],
          rows: [
            [
              { fr: '« Tu es intelligent. »', es: '«Eres muy inteligente».' },
              {
                fr: '« Tu as vérifié ton résultat avec un calcul approché. »',
                es: '«Comprobaste tu resultado con un cálculo aproximado».',
              },
            ],
            [
              {
                fr: '« Bravo, c’est parfait. »',
                es: '«Muy bien, está perfecto».',
              },
              {
                fr: '« Tu as relu ta dictée et trouvé seul deux accords oubliés. »',
                es: '«Releíste tu dictado y encontraste solo dos concordancias que faltaban».',
              },
            ],
            [
              {
                fr: '« Pourtant, c’est facile. »',
                es: '«Pero si es fácil».',
              },
              {
                fr: '« Celui-là était difficile, et tu as essayé une autre méthode. »',
                es: '«Ese era difícil y probaste otro método».',
              },
            ],
            [
              {
                fr: '« Tu vas plus vite que ta sœur. »',
                es: '«Vas más rápido que tu hermana».',
              },
              {
                fr: '« Quatorze calculs cette fois, onze lundi dernier. »',
                es: '«Catorce cálculos esta vez, once el lunes pasado».',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Vous n’avez pas non plus à paraître parfait devant l’enfant. « Je ne sais pas, cherchons dans la leçon » lui montre comment on s’y prend quand on ne sait pas.',
            es: 'Usted tampoco tiene que parecer perfecto delante del niño. «No sé, busquemos en la lección» le muestra cómo se procede cuando uno no sabe.',
          },
        },
      ],
    },
    {
      id: 'recompenses',
      title: {
        fr: 'Ce que disent les études sur les récompenses',
        es: 'Lo que dicen los estudios sobre las recompensas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deci, Koestner et Ryan (1999) ont réuni 128 études. Les récompenses données pour faire une activité, pour la finir ou pour la réussir diminuaient ensuite l’envie de la faire librement, pour elle-même. Les récompenses matérielles et celles annoncées d’avance avaient le même effet, et les récompenses matérielles nuisaient davantage aux enfants qu’aux étudiants.\n\nPour les points, les badges et les séries de jours, la méta-analyse de Sailer et Homner (2020) sur la ludification trouve de petits effets positifs. Seul l’effet sur les apprentissages tient dans les études les plus rigoureuses, et la méta-analyse mêle des âges et des contextes variés. Nous n’avons trouvé aucune étude sur ces dispositifs pour des enfants de dix à douze ans.',
            es: 'Deci, Koestner y Ryan (1999) reunieron 128 estudios. Las recompensas dadas por hacer una actividad, por terminarla o por hacerla bien reducían después las ganas de hacerla libremente, por sí misma. Las recompensas materiales y las anunciadas de antemano tenían el mismo efecto, y las materiales perjudicaban más a los niños que a los estudiantes universitarios.\n\nEn cuanto a los puntos, las insignias y las rachas de días, el metaanálisis de Sailer y Homner (2020) sobre la ludificación encuentra pequeños efectos positivos. Solo el efecto sobre el aprendizaje se mantiene en los estudios más rigurosos, y el metaanálisis mezcla edades y contextos distintos. No encontramos ningún estudio sobre estos mecanismos con niños de diez a doce años.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Évitez les marchés du type « une leçon finie, un jouet » ou « une heure de travail, une pièce ».',
              es: 'Evite los tratos del tipo «una lección terminada, un juguete» o «una hora de trabajo, una moneda».',
            },
            {
              fr: 'Les étoiles de Quetzal disent où en est une leçon : commencée, comprise, maîtrisée. Elles ne s’échangent contre rien.',
              es: 'Las estrellas de Quetzal dicen en qué punto está una lección: empezada, comprendida, dominada. No se cambian por nada.',
            },
            {
              fr: 'Ce que les mêmes sources soutiennent : un commentaire précis sur le travail fait, et un choix réel laissé à l’enfant à l’intérieur du cadre.',
              es: 'Lo que esas mismas fuentes respaldan: un comentario preciso sobre el trabajo hecho y una elección real que se deja al niño dentro del marco.',
            },
          ],
        },
      ],
    },
    {
      id: 'matiere',
      title: {
        fr: 'Aider dans une matière que vous ne maîtrisez pas',
        es: 'Ayudar en una materia que usted no domina',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Vous n’avez pas besoin de connaître la réponse : le cours explique la leçon et corrige les exercices. Dans la synthèse de Patall et ses collègues (2008), l’engagement des parents dans les devoirs était lié négativement aux résultats en mathématiques et positivement aux résultats en lecture et en langue. Ce sont des corrélations, qui vont dans le même sens que Hill et Tyson (2009) sur l’aide directe aux devoirs.\n\nLe CSEN note que l’anxiété face aux mathématiques se transmet des adultes aux enfants. Évitez de dire devant l’enfant que les mathématiques vous ont toujours fait peur, ou que « dans la famille, on n’est pas doué pour ça ».',
            es: 'Usted no necesita conocer la respuesta: el curso explica la lección y corrige los ejercicios. En la síntesis de Patall y sus colegas (2008), la participación de los padres en las tareas estaba relacionada negativamente con los resultados en matemáticas y positivamente con los resultados en lectura y lengua. Son correlaciones, que van en el mismo sentido que Hill y Tyson (2009) sobre la ayuda directa con las tareas.\n\nEl CSEN señala que la ansiedad ante las matemáticas se transmite de los adultos a los niños. Evite decir delante del niño que las matemáticas siempre le dieron miedo, o que «en esta familia no somos buenos para eso».',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Lisez l’explication et l’exemple de la leçon en même temps que lui, comme un élève de plus.',
              es: 'Lea la explicación y el ejemplo de la lección al mismo tiempo que él, como un alumno más.',
            },
            {
              fr: 'Si vous avez appris une autre méthode, demandez-lui d’abord de vous montrer celle de la leçon : c’est celle du programme français.',
              es: 'Si usted aprendió otro método, pídale primero que le muestre el de la lección: es el del programa francés.',
            },
            {
              fr: 'Posez les questions du tableau plus haut : elles marchent dans toutes les matières.',
              es: 'Haga las preguntas de la tabla anterior: sirven para todas las materias.',
            },
            {
              fr: 'Laissez le cours corriger. Votre rôle est de faire lire l’explication, pas de donner la bonne réponse.',
              es: 'Deje que el curso corrija. Su papel es hacer leer la explicación, no dar la respuesta correcta.',
            },
          ],
        },
      ],
    },
    {
      id: 'langue',
      title: {
        fr: 'Aider dans une langue que vous ne parlez pas',
        es: 'Ayudar en un idioma que usted no habla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Si vous parlez espagnol et que l’enfant étudie en français, vous pouvez quand même suivre son travail. Le bouton de langue affiche la même page en espagnol : vous lisez l’explication en espagnol pendant qu’il travaille en français. Les dictées sont lues par l’appareil, et les exercices sont corrigés par le cours.\n\nLa revue de Huang et Chalmers (2023) sur l’usage de deux langues dans des classes d’anglais langue étrangère ne trouve que dix études, de qualité souvent faible : elle ne permet de dire ni que passer par une autre langue nuit, ni que cela fait progresser. Aucune ne porte sur le français. Chez les enfants bilingues, la méta-analyse de Melby-Lervåg et Lervåg (2011) trouve que le déchiffrage dans une langue va de pair avec le déchiffrage dans l’autre ; le vocabulaire et la compréhension orale, beaucoup moins. Le vocabulaire français se construit donc surtout en français. Montrul et ses collègues (2026) notent que l’attitude des parents envers le bilinguisme et la lecture à la maison, dans les deux langues, comptent pour garder la langue de la maison.',
            es: 'Si usted habla español y el niño estudia en francés, igual puede seguir su trabajo. El botón de idioma muestra la misma página en español: usted lee la explicación en español mientras él trabaja en francés. Los dictados los lee el aparato y los ejercicios los corrige el curso.\n\nLa revisión de Huang y Chalmers (2023) sobre el uso de dos idiomas en clases de inglés como lengua extranjera encuentra solo diez estudios, de calidad a menudo baja: no permite decir que pasar por otro idioma perjudique, ni que haga progresar. Ninguno trata del francés. En los niños bilingües, el metaanálisis de Melby-Lervåg y Lervåg (2011) encuentra que la decodificación en un idioma va de la mano con la decodificación en el otro; el vocabulario y la comprensión oral, mucho menos. El vocabulario francés se construye entonces sobre todo en francés. Montrul y sus colegas (2026) señalan que la actitud de los padres hacia el bilingüismo y la lectura en casa, en los dos idiomas, cuentan para conservar el idioma de la casa.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Demandez à l’enfant de vous expliquer en espagnol ce que dit la leçon. Vous saurez s’il a compris, sans lire le français.',
              es: 'Pídale al niño que le explique en español lo que dice la lección. Usted sabrá si entendió, sin leer francés.',
            },
            {
              fr: 'Écoutez-le lire en français à voix haute, même sans tout comprendre : vous entendez s’il hésite, s’il s’arrête aux points, s’il lit plus vite qu’il y a un mois.',
              es: 'Escúchelo leer en francés en voz alta, aunque no lo entienda todo: usted oye si duda, si hace pausa en los puntos, si lee más rápido que hace un mes.',
            },
            {
              fr: 'Laissez-le traduire un mot difficile en espagnol, puis demandez-lui de réemployer le mot français dans une phrase en français.',
              es: 'Deje que traduzca una palabra difícil al español y después pídale que vuelva a usar la palabra francesa en una oración en francés.',
            },
            {
              fr: 'Montrez de l’intérêt pour le français : demandez-lui de vous apprendre un mot par jour.',
              es: 'Muestre interés por el francés: pídale que le enseñe una palabra por día.',
            },
          ],
        },
      ],
    },
    {
      id: 'quand-s-arreter',
      title: {
        fr: 'Quand s’arrêter pour aujourd’hui',
        es: 'Cuándo parar por hoy',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Aucune étude lue pour ce guide ne dit à quel moment arrêter une séance. Ce qui suit est la pratique de ce cours, à ajuster en regardant l’enfant. La durée des séances est dans le guide « Organiser l’année et la semaine ». Arrêtez quand vous voyez l’un de ces signes :',
            es: 'Ningún estudio leído para esta guía dice en qué momento parar una sesión. Lo que sigue es la práctica de este curso, para ajustar observando al niño. La duración de las sesiones está en la guía «Organizar el año y la semana». Pare cuando vea una de estas señales:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'La même erreur revient deux ou trois fois après votre aide.',
              es: 'El mismo error vuelve dos o tres veces después de su ayuda.',
            },
            {
              fr: 'Il relit la même ligne sans la voir, bâille, se frotte les yeux.',
              es: 'Relee la misma línea sin verla, bosteza, se frota los ojos.',
            },
            {
              fr: 'La colère ou les larmes montent, chez lui ou chez vous.',
              es: 'Suben el enojo o las lágrimas, en él o en usted.',
            },
            {
              fr: 'Il a faim, ou l’heure du coucher approche.',
              es: 'Tiene hambre, o se acerca la hora de dormir.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Finir sur une réussite',
            es: 'Terminar con un acierto',
          },
          body: {
            fr: 'Terminez par quelque chose qu’il sait faire : trois cartes de révision, une manche de calcul mental. Rosenshine (2012) compte un taux de réussite élevé parmi les principes des enseignants efficaces. Notez ensuite avec lui, sur un papier, où reprendre demain.',
            es: 'Termine con algo que él sabe hacer: tres tarjetas de repaso, una ronda de cálculo mental. Rosenshine (2012) cuenta una tasa de acierto alta entre los principios de los docentes eficaces. Después anoten juntos, en un papel, por dónde retomar mañana.',
          },
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Poser au moins une fois par séance la question « Comment le sais-tu ? », après une bonne réponse aussi.',
      es: 'Hacer al menos una vez por sesión la pregunta «¿Cómo lo sabes?», también después de una respuesta correcta.',
    },
    {
      fr: 'Remplacer une félicitation générale par une phrase sur ce que l’enfant a fait.',
      es: 'Reemplazar una felicitación general por una frase sobre lo que el niño hizo.',
    },
    {
      fr: 'Ne promettre ni objet ni argent contre des leçons finies.',
      es: 'No prometer objetos ni dinero a cambio de lecciones terminadas.',
    },
    {
      fr: 'Quand il bloque, rouvrir avec lui l’exemple de la leçon avant d’expliquer.',
      es: 'Cuando se trabe, volver a abrir con él el ejemplo de la lección antes de explicar.',
    },
    {
      fr: 'Convenir avec lui d’un signal qui veut dire « on s’arrête pour aujourd’hui ».',
      es: 'Acordar con él una señal que quiera decir «paramos por hoy».',
    },
  ],
}
