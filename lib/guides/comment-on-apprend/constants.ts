import type { Guide } from '@/lib/guides/schema'

export const GUIDE_COMMENT_ON_APPREND: Guide = {
  slug: 'comment-on-apprend',
  title: {
    fr: 'Comment on apprend et ce qui aide à retenir',
    es: 'Cómo se aprende y qué ayuda a recordar',
  },
  summary: {
    fr: 'Ce que les études lues pour ce cours permettent d’affirmer : se tester fait plus retenir que relire, étaler le travail vaut mieux que tout faire d’un coup, un retour utile dit quoi faire ensuite, une erreur montre où reprendre, et le sommeil compte. Ce que cela change dans l’usage de Quetzal, et ce que les sources déconseillent.',
    es: 'Lo que los estudios leídos para este curso permiten afirmar: ponerse a prueba hace recordar más que releer, repartir el trabajo es mejor que hacerlo todo de una vez, un comentario útil dice qué hacer después, un error muestra por dónde retomar y el sueño cuenta. Lo que esto cambia en el uso de Quetzal y lo que las fuentes desaconsejan.',
  },
  minutes: 10,
  reviewed: '2026-12-13',
  sources: [
    'roediger-karpicke-2006',
    'dunlosky-2013',
    'cepeda-2006',
    'cepeda-2008',
    'rohrer-2015',
    'hattie-timperley-2007',
    'wisniewski-2020',
    'csen-passeur-2022',
    'sweller-1988',
    'rosenshine-2012',
    'enfants-ecrans-2024',
    'aap-medias-2016',
    'oms-activite-2020',
    'deci-koestner-ryan-1999',
    'carbonneau-2013',
    'ies-maths-2021',
  ],
  sections: [
    {
      id: 'ce-que-valent-ces-etudes',
      title: {
        fr: 'Ce que valent ces études',
        es: 'Lo que valen estos estudios',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les résultats de ce guide viennent d’études publiées dans des revues scientifiques, de synthèses qui en réunissent des dizaines ou des centaines, et des recommandations du Conseil scientifique de l’éducation nationale (CSEN), en France. Beaucoup de ces études ont été faites aux États-Unis ou en Europe, souvent avec des élèves plus âgés que les vôtres.\n\nPour la plupart, nous avons lu le résumé publié de l’étude, et non l’article entier. La liste en bas de page dit ce qui a été lu pour chaque source. Une moyenne décrit ce qui aide la plupart des élèves : l’enfant que vous accompagnez peut s’en écarter, et c’est en le regardant travailler que vous le verrez.',
            es: 'Los resultados de esta guía vienen de estudios publicados en revistas científicas, de síntesis que reúnen decenas o cientos de ellos y de las recomendaciones del CSEN (*Conseil scientifique de l’éducation nationale*), el consejo científico del ministerio francés de educación. Muchos de estos estudios se hicieron en Estados Unidos o en Europa, a menudo con alumnos mayores que los suyos.\n\nEn la mayoría de los casos leímos el resumen publicado del estudio, no el artículo completo. La lista al final de la página indica qué se leyó de cada fuente. Un promedio describe lo que ayuda a la mayoría de los alumnos: el niño que usted acompaña puede apartarse de él, y lo verá al observarlo trabajar.',
          },
        },
      ],
    },
    {
      id: 'se-tester',
      title: {
        fr: 'Se tester fait plus retenir que relire',
        es: 'Ponerse a prueba hace recordar más que releer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans l’étude de Roediger et Karpicke (2006), des étudiants lisaient un texte, puis soit le relisaient, soit essayaient de s’en rappeler sans le regarder. Cinq minutes plus tard, la relecture donnait de meilleurs résultats, et ceux qui avaient relu se sentaient plus sûrs d’eux. Deux jours et une semaine plus tard, ceux qui s’étaient testés retenaient davantage.\n\nRelire donne donc une impression de savoir qui ne dure pas. Aller chercher la réponse dans sa mémoire la fait tenir plus longtemps.',
            es: 'En el estudio de Roediger y Karpicke (2006), unos estudiantes leían un texto y después, o bien lo releían, o bien intentaban recordarlo sin mirarlo. Cinco minutos más tarde, la relectura daba mejores resultados y quienes habían releído se sentían más seguros. Dos días y una semana después, quienes se habían puesto a prueba recordaban más.\n\nReleer da entonces una sensación de saber que no dura. Buscar la respuesta en la memoria hace que se mantenga por más tiempo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Dix techniques d’étude classées selon leur utilité par Dunlosky et ses collègues (2013), avec un exemple à la maison.',
            es: 'Diez técnicas de estudio clasificadas según su utilidad por Dunlosky y sus colegas (2013), con un ejemplo en casa.',
          },
          headers: [
            { fr: 'Utilité', es: 'Utilidad' },
            { fr: 'Techniques', es: 'Técnicas' },
            { fr: 'Exemple à la maison', es: 'Ejemplo en casa' },
          ],
          rows: [
            [
              { fr: 'Élevée', es: 'Alta' },
              {
                fr: 'Se tester ; étaler le travail dans le temps.',
                es: 'Ponerse a prueba; repartir el trabajo en el tiempo.',
              },
              {
                fr: 'Répondre au quiz, chercher la réponse avant de retourner une carte de révision, revenir sur une leçon plusieurs jours de suite.',
                es: 'Responder el quiz, buscar la respuesta antes de dar vuelta a una tarjeta de repaso, volver a una lección varios días seguidos.',
              },
            ],
            [
              { fr: 'Moyenne', es: 'Media' },
              {
                fr: 'Se demander pourquoi c’est vrai ; s’expliquer chaque étape ; mélanger les types d’exercices.',
                es: 'Preguntarse por qué algo es cierto; explicarse cada paso; mezclar los tipos de ejercicios.',
              },
              {
                fr: 'Dire à voix haute pourquoi on garde le dénominateur, raconter comment on a trouvé, alterner divisions et fractions dans une même séance.',
                es: 'Decir en voz alta por qué se conserva el denominador, contar cómo se encontró la respuesta, alternar divisiones y fracciones en una misma sesión.',
              },
            ],
            [
              { fr: 'Faible', es: 'Baja' },
              {
                fr: 'Résumer, surligner, retenir par un mot-clé, se faire une image mentale d’un texte, relire.',
                es: 'Resumir, subrayar, recordar con una palabra clave, hacerse una imagen mental de un texto, releer.',
              },
              {
                fr: 'Relire la leçon trois fois, passer le texte au surligneur.',
                es: 'Releer la lección tres veces, pasar el resaltador por el texto.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'etaler',
      title: {
        fr: 'Étaler les révisions dans le temps',
        es: 'Repartir los repasos en el tiempo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Cepeda et ses collègues (2006) ont réuni 839 mesures tirées de 317 expériences. Le même temps d’étude, réparti en plusieurs séances, fait mieux retenir que concentré en une seule. Plus on veut retenir longtemps, plus l’écart entre deux révisions doit être grand.\n\nUne autre étude de la même équipe (Cepeda et al., 2008), avec plus de 1 350 participants suivis jusqu’à un an, donne un ordre de grandeur. Pour un test une semaine plus tard, le meilleur écart entre deux séances était d’environ 20 à 40 % de ce délai. Pour un test un an plus tard, il était d’environ 5 à 10 %. Un écart trop court ou trop long faisait perdre dans les deux cas.',
            es: 'Cepeda y sus colegas (2006) reunieron 839 mediciones tomadas de 317 experimentos. El mismo tiempo de estudio, repartido en varias sesiones, hace recordar mejor que concentrado en una sola. Cuanto más tiempo se quiere recordar, más grande debe ser el intervalo entre dos repasos.\n\nOtro estudio del mismo equipo (Cepeda y otros, 2008), con más de 1350 participantes seguidos hasta un año, da un orden de magnitud. Para una prueba una semana después, el mejor intervalo entre dos sesiones era de alrededor del 20 al 40 % de ese plazo. Para una prueba un año después, era de alrededor del 5 al 10 %. Un intervalo demasiado corto o demasiado largo hacía perder en ambos casos.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Notre calcul pour une évaluation dans une semaine : revoir la leçon environ deux jours après l’avoir apprise, et pas seulement la veille.',
              es: 'Nuestro cálculo para una evaluación dentro de una semana: repasar la lección unos dos días después de haberla aprendido, y no solo la víspera.',
            },
            {
              fr: 'Notre calcul pour retenir jusqu’à l’année suivante : revoir aussi la leçon trois à cinq semaines plus tard.',
              es: 'Nuestro cálculo para recordar hasta el año siguiente: repasar también la lección entre tres y cinco semanas más tarde.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les cartes de « Révisions » suivent cette logique : chaque carte revient après 1, 2, 4, 8 puis 16 jours. Cinq minutes chaque jour de la semaine font mieux retenir que la même durée réunie le dimanche.\n\nMélanger les types d’exercices aide aussi. Rohrer et ses collègues (2015) ont suivi pendant trois mois 126 élèves de septième année (*grade 7*) aux États-Unis. Ceux qui travaillaient des problèmes de types mélangés ont mieux réussi un test surprise un jour plus tard, et l’écart était presque deux fois plus grand trente jours plus tard. Mélangez des types d’exercices que l’enfant a déjà appris un par un.',
            es: 'Las tarjetas de «Repasos» siguen esta lógica: cada tarjeta vuelve después de 1, 2, 4, 8 y 16 días. Cinco minutos cada día de la semana hacen recordar mejor que el mismo tiempo junto el domingo.\n\nMezclar los tipos de ejercicios también ayuda. Rohrer y sus colegas (2015) siguieron durante tres meses a 126 alumnos de séptimo grado en Estados Unidos. Quienes trabajaban problemas de tipos mezclados obtuvieron mejores resultados en una prueba sorpresa un día después, y la diferencia era casi el doble treinta días después. Mezcle tipos de ejercicios que el niño ya aprendió uno por uno.',
          },
        },
      ],
    },
    {
      id: 'retour',
      title: {
        fr: 'Un retour qui dit quoi faire ensuite',
        es: 'Un comentario que dice qué hacer después',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Hattie et Timperley (2007) placent le retour fait à l’élève parmi ce qui pèse le plus sur l’apprentissage, mais son effet peut être positif ou négatif selon sa forme. Une méta-analyse plus récente, sur 435 études (Wisniewski et al., 2020), trouve un effet positif de taille moyenne, très variable d’une étude à l’autre, plus net sur les connaissances et les savoir-faire que sur la motivation. Ce qui fait la différence est l’information que le retour apporte. Le CSEN recommande de tester souvent les élèves, avec des retours bienveillants et informatifs.\n\nUn retour utile dit ce qui est juste, ce qui ne l’est pas encore, et quoi regarder ensuite.',
            es: 'Hattie y Timperley (2007) ubican el comentario que recibe el alumno entre lo que más pesa en el aprendizaje, pero su efecto puede ser positivo o negativo según su forma. Un metaanálisis más reciente, con 435 estudios (Wisniewski y otros, 2020), encuentra un efecto positivo de tamaño medio, muy variable de un estudio a otro, más claro en los conocimientos y las habilidades que en la motivación. Lo que marca la diferencia es la información que aporta el comentario. El CSEN recomienda poner a prueba a los alumnos con frecuencia, con comentarios amables e informativos.\n\nUn comentario útil dice qué está bien, qué todavía no y qué mirar después.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le même travail, deux façons de le commenter.',
            es: 'El mismo trabajo, dos maneras de comentarlo.',
          },
          headers: [
            { fr: 'Peu d’information', es: 'Poca información' },
            { fr: 'Plus d’information', es: 'Más información' },
          ],
          rows: [
            [
              { fr: '« Bien. »', es: '«Bien.»' },
              {
                fr: '« Tu as aligné les virgules avant d’additionner : c’est pour ça que le résultat est juste. »',
                es: '«Alineaste las comas antes de sumar: por eso el resultado es correcto.»',
              },
            ],
            [
              { fr: '« C’est faux. »', es: '«Está mal.»' },
              {
                fr: '« Relis la question : elle demande le périmètre, et tu as calculé l’aire. »',
                es: '«Vuelve a leer la pregunta: pide el perímetro y tú calculaste el área.»',
              },
            ],
            [
              {
                fr: '« Fais attention à l’orthographe. »',
                es: '«Fíjate en la ortografía.»',
              },
              {
                fr: '« Il reste un accord à corriger dans la deuxième phrase. Cherche le sujet du verbe. »',
                es: '«Queda una concordancia por corregir en la segunda oración. Busca el sujeto del verbo.»',
              },
            ],
            [
              {
                fr: '« Tu ne sais pas tes tables. »',
                es: '«No te sabes las tablas.»',
              },
              {
                fr: '« Les tables de 2 à 5 sont sues. Cette semaine, on travaille celle de 7. »',
                es: '«Ya te sabes las tablas del 2 al 5. Esta semana trabajamos la del 7.»',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans Quetzal, chaque exercice affiche une explication après la réponse. Demandez à l’enfant de la lire, puis de dire avec ses mots ce qu’il fera autrement la prochaine fois.',
            es: 'En Quetzal, cada ejercicio muestra una explicación después de la respuesta. Pídale al niño que la lea y que diga con sus palabras qué hará distinto la próxima vez.',
          },
        },
      ],
    },
    {
      id: 'erreurs',
      title: {
        fr: 'Une erreur montre où reprendre',
        es: 'Un error muestra por dónde retomar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le CSEN conseille d’aider les élèves à repérer eux-mêmes leurs obstacles : erreurs, lacunes, incompréhensions. Il recommande aussi de viser la maîtrise plutôt que la performance : l’enfant se compare à ce qu’il savait faire la semaine dernière, et non aux autres.\n\nSweller (1988) a montré que chercher la solution d’un problème sans méthode occupe la mémoire de travail et laisse peu de place pour apprendre. Rosenshine (2012) observe que les enseignants efficaces avancent par petites étapes, avec un exercice après chacune, et visent un taux de réussite élevé. Quand les erreurs s’accumulent, l’enfant a besoin d’une étape plus petite ou d’un exemple, pas de dix essais de plus.',
            es: 'El CSEN aconseja ayudar a los alumnos a detectar ellos mismos sus obstáculos: errores, vacíos, malentendidos. También recomienda apuntar al dominio más que al rendimiento: el niño se compara con lo que sabía hacer la semana pasada, y no con los demás.\n\nSweller (1988) mostró que buscar la solución de un problema sin método ocupa la memoria de trabajo y deja poco espacio para aprender. Rosenshine (2012) observa que los docentes eficaces avanzan en pasos pequeños, con un ejercicio después de cada uno, y buscan una tasa de acierto alta. Cuando los errores se acumulan, el niño necesita un paso más pequeño o un ejemplo, no diez intentos más.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Laissez-le trouver l’erreur : « Une de ces trois réponses est à revoir. Laquelle ? »',
              es: 'Deje que él encuentre el error: «Una de estas tres respuestas hay que revisarla. ¿Cuál?»',
            },
            {
              fr: 'Demandez-lui d’où elle vient : une question mal lue, une étape oubliée, un calcul, une règle pas encore sue.',
              es: 'Pregúntele de dónde viene: una pregunta mal leída, un paso olvidado, un cálculo, una regla que todavía no sabe.',
            },
            {
              fr: 'Revenez avec lui à l’exemple de la leçon qui ressemble à l’exercice, puis laissez-le refaire l’exercice seul.',
              es: 'Vuelva con él al ejemplo de la lección que se parece al ejercicio y después deje que lo rehaga solo.',
            },
            {
              fr: 'Si la règle n’est pas encore sue, rouvrez la leçon avant de refaire des exercices.',
              es: 'Si todavía no sabe la regla, vuelva a abrir la lección antes de hacer más ejercicios.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Refaire une évaluation',
            es: 'Repetir una evaluación',
          },
          body: {
            fr: 'Les évaluations de Quetzal peuvent se refaire. Quelques jours après une révision, proposez à l’enfant de refaire celle qui s’était mal passée : il compare sa note à la sienne, et non à celle d’un autre.',
            es: 'Las evaluaciones de Quetzal se pueden repetir. Unos días después de un repaso, propóngale al niño repetir la que le salió mal: compara su nota con la suya propia, y no con la de otro.',
          },
        },
      ],
    },
    {
      id: 'sommeil-et-mouvement',
      title: {
        fr: 'Le sommeil et le mouvement',
        es: 'El sueño y el movimiento',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le CSEN range l’attention au sommeil parmi les pratiques appuyées par la recherche. La synthèse du rapport « Enfants et écrans » (2024) cite le sommeil parmi les risques liés aux écrans, avec la sédentarité et le manque d’activité physique. L’Académie américaine de pédiatrie (2016) cite elle aussi les effets des écrans sur le sommeil. L’Organisation mondiale de la santé recommande aux enfants au moins 60 minutes par jour en moyenne d’activité physique d’intensité modérée à soutenue.\n\nLes sources lues pour ce guide ne donnent pas de nombre d’heures de sommeil pour un enfant de dix à douze ans. Pour cette question, adressez-vous au médecin de l’enfant.',
            es: 'El CSEN incluye el cuidado del sueño entre las prácticas respaldadas por la investigación. La síntesis del informe «Enfants et écrans» (Francia, 2024) cita el sueño entre los riesgos de las pantallas, junto con el sedentarismo y la falta de actividad física. La Academia Estadounidense de Pediatría (2016) también menciona los efectos de las pantallas en el sueño. La Organización Mundial de la Salud recomienda a los niños al menos 60 minutos diarios en promedio de actividad física de intensidad moderada a vigorosa.\n\nLas fuentes leídas para esta guía no dan un número de horas de sueño para un niño de diez a doce años. Para esa pregunta, consulte al médico del niño.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Placez les séances de travail sur écran loin de l’heure du coucher.',
              es: 'Ubique las sesiones de trabajo en pantalla lejos de la hora de dormir.',
            },
            {
              fr: 'Entre deux séances, l’enfant se lève et bouge quelques minutes.',
              es: 'Entre dos sesiones, el niño se levanta y se mueve unos minutos.',
            },
            {
              fr: 'Gardez chaque jour un temps de jeu ou de sport dehors, en plus des séances.',
              es: 'Reserve cada día un rato de juego o de deporte al aire libre, además de las sesiones.',
            },
          ],
        },
      ],
    },
    {
      id: 'ce-que-les-sources-deconseillent',
      title: {
        fr: 'Ce que les sources déconseillent',
        es: 'Lo que las fuentes desaconsejan',
      },
      blocks: [
        {
          kind: 'list',
          items: [
            {
              fr: 'Relire et surligner. Dunlosky et ses collègues (2013) classent ces deux techniques parmi les moins utiles, avec le résumé. Relire rassure sans faire retenir longtemps.',
              es: 'Releer y subrayar. Dunlosky y sus colegas (2013) clasifican estas dos técnicas entre las menos útiles, junto con el resumen. Releer tranquiliza, pero no hace recordar por mucho tiempo.',
            },
            {
              fr: 'Tout réviser la veille. La même durée répartie sur plusieurs jours fait mieux retenir (Cepeda et al., 2006).',
              es: 'Repasar todo la víspera. El mismo tiempo repartido en varios días hace recordar mejor (Cepeda y otros, 2006).',
            },
            {
              fr: 'Classer l’enfant selon un « style d’apprentissage », visuel ou auditif par exemple. Le CSEN range cette idée parmi celles à éviter.',
              es: 'Clasificar al niño según un «estilo de aprendizaje», visual o auditivo por ejemplo. El CSEN incluye esta idea entre las que hay que evitar.',
            },
            {
              fr: 'Laisser l’enfant tout découvrir seul, comme méthode principale. Le CSEN déconseille cette méthode, et Rosenshine (2012) note que les enseignants efficaces faisaient manipuler après l’explication de base, pas avant.',
              es: 'Dejar que el niño lo descubra todo solo, como método principal. El CSEN lo desaconseja, y Rosenshine (2012) señala que los docentes eficaces hacían manipular después de la explicación básica, no antes.',
            },
            {
              fr: 'Tout miser sur la technologie, autre idée que le CSEN déconseille. Quetzal est un écran : la lecture à voix haute, le cahier, les dictées entre vous et les expériences de cuisine font partie du travail.',
              es: 'Apostarlo todo a la tecnología, otra idea que el CSEN desaconseja. Quetzal es una pantalla: la lectura en voz alta, el cuaderno, los dictados entre ustedes y los experimentos de cocina son parte del trabajo.',
            },
            {
              fr: 'Promettre un objet ou de l’argent contre le travail. Dans la méta-analyse de Deci, Koestner et Ryan (1999), les récompenses matérielles annoncées d’avance diminuent ensuite l’envie de faire l’activité pour elle-même, plus chez les enfants que chez les étudiants. Le guide « Accompagner sans faire à la place » en dit plus.',
              es: 'Prometer un objeto o dinero a cambio del trabajo. En el metaanálisis de Deci, Koestner y Ryan (1999), las recompensas materiales anunciadas de antemano reducen después las ganas de hacer la actividad por sí misma, más en los niños que en los estudiantes universitarios. La guía «Acompañar sin hacer el trabajo por el niño» lo explica con más detalle.',
            },
          ],
        },
      ],
    },
    {
      id: 'dans-quetzal',
      title: {
        fr: 'Ce que cela change dans l’usage de Quetzal',
        es: 'Lo que esto cambia en el uso de Quetzal',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Chaque résultat, l’outil du cours qui l’applique et ce que vous pouvez faire.',
            es: 'Cada resultado, la herramienta del curso que lo aplica y lo que usted puede hacer.',
          },
          headers: [
            { fr: 'Résultat', es: 'Resultado' },
            { fr: 'Dans Quetzal', es: 'En Quetzal' },
            { fr: 'Ce que vous pouvez faire', es: 'Lo que usted puede hacer' },
          ],
          rows: [
            [
              { fr: 'Se tester', es: 'Ponerse a prueba' },
              {
                fr: 'Le quiz de fin de leçon, les cartes de révision, le calcul mental.',
                es: 'El quiz al final de la lección, las tarjetas de repaso, el cálculo mental.',
              },
              {
                fr: 'Faire le quiz même quand l’enfant pense savoir. Lui demander de répondre à voix haute avant de retourner une carte.',
                es: 'Hacer el quiz aunque el niño crea que ya sabe. Pedirle que responda en voz alta antes de dar vuelta a una tarjeta.',
              },
            ],
            [
              { fr: 'Étaler', es: 'Repartir' },
              {
                fr: '« Révisions » : chaque carte revient après 1, 2, 4, 8 puis 16 jours.',
                es: '«Repasos»: cada tarjeta vuelve después de 1, 2, 4, 8 y 16 días.',
              },
              {
                fr: 'Ouvrir « Révisions » quelques minutes chaque jour, même pendant une semaine chargée.',
                es: 'Abrir «Repasos» unos minutos cada día, incluso en una semana cargada.',
              },
            ],
            [
              { fr: 'Mélanger', es: 'Mezclar' },
              {
                fr: 'Les cartes de « Révisions » viennent de toutes les leçons déjà vues.',
                es: 'Las tarjetas de «Repasos» vienen de todas las lecciones ya vistas.',
              },
              {
                fr: 'Entre deux leçons nouvelles, refaire le quiz d’une leçon du mois dernier.',
                es: 'Entre dos lecciones nuevas, repetir el quiz de una lección del mes pasado.',
              },
            ],
            [
              { fr: 'Un retour informatif', es: 'Un comentario informativo' },
              {
                fr: 'L’explication affichée après chaque réponse ; la correction des dictées, erreur par erreur.',
                es: 'La explicación que aparece después de cada respuesta; la corrección de los dictados, error por error.',
              },
              {
                fr: 'Faire lire l’explication, puis demander ce qui changera la prochaine fois.',
                es: 'Hacer leer la explicación y después preguntar qué cambiará la próxima vez.',
              },
            ],
            [
              {
                fr: 'Un exemple avant les exercices',
                es: 'Un ejemplo antes de los ejercicios',
              },
              {
                fr: 'Chaque leçon donne une explication courte et un exemple avant les exercices.',
                es: 'Cada lección da una explicación corta y un ejemplo antes de los ejercicios.',
              },
              {
                fr: 'Ne pas sauter l’exemple pour arriver plus vite aux exercices.',
                es: 'No saltarse el ejemplo para llegar más rápido a los ejercicios.',
              },
            ],
            [
              {
                fr: 'Manipuler après l’explication',
                es: 'Manipular después de la explicación',
              },
              {
                fr: 'Les laboratoires des leçons, et « Le labo ».',
                es: 'Los laboratorios de las lecciones y «El laboratorio».',
              },
              {
                fr: 'Ouvrir le laboratoire une fois l’explication lue.',
                es: 'Abrir el laboratorio una vez leída la explicación.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Sur les objets à manipuler en mathématiques, une méta-analyse de 55 études (Carbonneau et al., 2013) trouve un avantage faible à moyen par rapport aux seuls symboles, qui dépend de la façon dont on s’en sert. Un guide pratique américain pour les élèves en difficulté en mathématiques (IES, 2021) recommande des représentations concrètes et la droite graduée. Plusieurs laboratoires du cours montrent les fractions et les décimaux avec des barres et sur une droite graduée.',
            es: 'Sobre los objetos manipulables en matemáticas, un metaanálisis de 55 estudios (Carbonneau y otros, 2013) encuentra una ventaja pequeña a moderada frente a los solos símbolos, que depende de la manera de usarlos. Una guía práctica estadounidense para los alumnos con dificultades en matemáticas (IES, 2021) recomienda representaciones concretas y la recta numérica. Varios laboratorios del curso muestran las fracciones y los decimales con barras y sobre una recta numérica.',
          },
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Avant de relire une leçon, faire son quiz.',
      es: 'Antes de releer una lección, hacer su quiz.',
    },
    {
      fr: 'Ouvrir « Révisions » cinq minutes chaque jour de la semaine.',
      es: 'Abrir «Repasos» cinco minutos cada día de la semana.',
    },
    {
      fr: 'Remplacer « C’est faux » par une phrase qui dit quoi regarder.',
      es: 'Reemplazar «Está mal» por una frase que diga qué mirar.',
    },
    {
      fr: 'Refaire le quiz d’une leçon ancienne entre deux leçons nouvelles.',
      es: 'Repetir el quiz de una lección antigua entre dos lecciones nuevas.',
    },
    {
      fr: 'Placer les séances sur écran loin de l’heure du coucher.',
      es: 'Ubicar las sesiones en pantalla lejos de la hora de dormir.',
    },
  ],
}
