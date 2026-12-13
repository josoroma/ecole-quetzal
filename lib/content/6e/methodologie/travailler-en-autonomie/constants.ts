import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_METHODOLOGIE_TRAVAILLER_EN_AUTONOMIE: Lesson = {
  slug: 'travailler-en-autonomie',
  title: {
    fr: 'Travailler seul : planifier, prendre des notes, réviser',
    es: 'Trabajar solo: planificar, tomar apuntes, repasar',
  },
  summary: {
    fr: 'Tu vas répartir tes devoirs sur la semaine, prendre des notes courtes, préparer deux contrôles à la fois, demander de l’aide au bon moment et protéger ton sommeil des écrans.',
    es: 'Vas a repartir tus tareas en la semana, tomar apuntes cortos, preparar dos exámenes a la vez, pedir ayuda en el momento oportuno y proteger tu sueño de las pantallas.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais planifier mes devoirs sur une semaine et découper une grosse tâche.',
      es: 'Sé planificar mis tareas en una semana y dividir una tarea grande.',
    },
    {
      fr: 'Je sais prendre des notes courtes avec des mots-clés et des abréviations.',
      es: 'Sé tomar apuntes cortos con palabras clave y abreviaturas.',
    },
    {
      fr: 'Je sais préparer deux contrôles la même semaine en me testant et en espaçant mes révisions.',
      es: 'Sé preparar dos exámenes en la misma semana poniéndome a prueba y espaciando mis repasos.',
    },
    {
      fr: 'Je sais demander de l’aide après avoir essayé, avec une question précise.',
      es: 'Sé pedir ayuda después de intentarlo, con una pregunta precisa.',
    },
    {
      fr: 'Je sais organiser mes écrans, mon sommeil et mon temps pour bouger.',
      es: 'Sé organizar mis pantallas, mi sueño y mi tiempo para moverme.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'planifier-la-semaine',
      title: {
        fr: 'Planifier tes devoirs sur la semaine',
        es: 'Planificar tus tareas en la semana',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Lundi, l’agenda de Maëlle annonce des exercices de maths pour mardi, une leçon d’anglais pour jeudi et une rédaction pour vendredi. Si elle attend le dernier soir pour chaque chose, jeudi soir sera très chargé.\n\nUn **plan de la semaine** répartit le travail sur plusieurs jours. Tu le fais une fois, le dimanche soir ou le lundi, en dix minutes environ.',
            es: 'El lunes, la agenda de Maëlle anuncia ejercicios de mate para el martes, una lección de inglés para el jueves y una redacción para el viernes. Si espera a la última noche para cada cosa, el jueves en la noche estará muy cargado.\n\nUn **plan de la semana** reparte el trabajo en varios días. Lo haces una vez, el domingo en la noche o el lunes, en unos diez minutos.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Faire ton plan en cinq gestes',
            es: 'Hacer tu plan en cinco pasos',
          },
          steps: [
            {
              text: {
                fr: 'Ouvre l’agenda et liste tout ce qui est à rendre ou à savoir cette semaine.',
                es: 'Abre la agenda y haz la lista de todo lo que hay que entregar o saber esta semana.',
              },
            },
            {
              text: {
                fr: 'À côté de chaque tâche, écris sa date et le temps qu’elle te prendra, à peu près.',
                es: 'Al lado de cada tarea, escribe su fecha y el tiempo que te tomará, más o menos.',
              },
            },
            {
              text: {
                fr: 'Coupe les grosses tâches en morceaux. Une rédaction : chercher des idées, faire le plan, écrire, relire.',
                es: 'Divide las tareas grandes en partes. Una redacción: buscar ideas, hacer el plan, escribir, releer.',
              },
            },
            {
              text: {
                fr: 'Place chaque morceau dans un jour, **avant** la date. Le dernier morceau tombe au plus tard la veille.',
                es: 'Pon cada parte en un día, **antes** de la fecha. La última parte cae a más tardar la víspera.',
              },
            },
            {
              text: {
                fr: 'Garde un soir plus léger pour l’imprévu : un devoir de dernière minute, une sortie.',
                es: 'Deja una noche más ligera para lo imprevisto: una tarea de última hora, una salida.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le plan de Maëlle. La rédaction commence dès lundi, en petits morceaux.',
            es: 'El plan de Maëlle. La redacción empieza desde el lunes, en partes pequeñas.',
          },
          headers: [
            { fr: 'Jour', es: 'Día' },
            { fr: 'Travail prévu', es: 'Trabajo previsto' },
          ],
          rows: [
            [
              { fr: 'Lundi', es: 'Lunes' },
              {
                fr: 'Maths : exercices pour mardi. Rédaction : chercher des idées.',
                es: 'Mate: ejercicios para el martes. Redacción: buscar ideas.',
              },
            ],
            [
              { fr: 'Mardi', es: 'Martes' },
              {
                fr: 'Anglais : apprendre la leçon. Rédaction : faire le plan.',
                es: 'Inglés: estudiar la lección. Redacción: hacer el plan.',
              },
            ],
            [
              { fr: 'Mercredi', es: 'Miércoles' },
              {
                fr: 'Anglais : me tester sans regarder. Rédaction : écrire le brouillon.',
                es: 'Inglés: ponerme a prueba sin mirar. Redacción: escribir el borrador.',
              },
            ],
            [
              { fr: 'Jeudi', es: 'Jueves' },
              {
                fr: 'Rédaction : relire, corriger, recopier.',
                es: 'Redacción: releer, corregir, pasar en limpio.',
              },
            ],
            [
              { fr: 'Vendredi', es: 'Viernes' },
              {
                fr: 'Rédaction rendue. Soirée légère.',
                es: 'Redacción entregada. Noche ligera.',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place tes blocs de travail dans la semaine',
            es: 'Coloca tus bloques de trabajo en la semana',
          },
          lab: { id: 'timetable' },
          caption: {
            fr: 'Répartis les matières du lundi au vendredi. Garde des pauses : jamais plus de deux blocs de travail à la suite.',
            es: 'Reparte las materias de lunes a viernes. Deja pausas: nunca más de dos bloques de trabajo seguidos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-redaction-lundi',
            kind: 'choice',
            prompt: {
              fr: 'La rédaction est pour vendredi. Pourquoi Maëlle s’y met-elle dès lundi ?',
              es: 'La redacción es para el viernes. ¿Por qué Maëlle empieza desde el lunes?',
            },
            options: [
              {
                id: 'morceaux',
                text: {
                  fr: 'Pour la faire en petits morceaux et ne pas tout faire jeudi soir.',
                  es: 'Para hacerla en partes pequeñas y no hacerlo todo el jueves en la noche.',
                },
              },
              {
                id: 'facile',
                text: {
                  fr: 'Parce que la rédaction est le devoir le plus facile.',
                  es: 'Porque la redacción es la tarea más fácil.',
                },
              },
              {
                id: 'finir',
                text: {
                  fr: 'Pour la finir lundi et ne plus y penser.',
                  es: 'Para terminarla el lunes y no pensar más en ella.',
                },
              },
            ],
            answer: 'morceaux',
            hint: {
              fr: 'Regarde ce que fait Maëlle pour la rédaction chaque jour du plan.',
              es: 'Mira lo que hace Maëlle con la redacción cada día del plan.',
            },
            explanation: {
              fr: 'Lundi, elle ne cherche que des idées. Chaque jour, un morceau : le travail ne s’entasse pas sur un seul soir.',
              es: 'El lunes solo busca ideas. Cada día, una parte: el trabajo no se amontona en una sola noche.',
            },
          },
        },
      ],
    },
    {
      id: 'prendre-des-notes',
      title: {
        fr: 'Prendre des notes courtes',
        es: 'Tomar apuntes cortos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En 6e, certains professeurs dictent. D’autres parlent et écrivent seulement quelques mots au tableau. Tu ne peux pas tout écrire : la phrase suivante arrive déjà. **Prendre des notes**, c’est garder les mots qui portent le sens, en abrégé.\n\nTes notes servent ensuite à te tester : cache-les, redis ce dont tu te souviens, puis vérifie.',
            es: 'En la *sixième*, algunos profesores dictan. Otros hablan y escriben solo unas pocas palabras en la pizarra. No puedes escribirlo todo: la frase siguiente ya llega. **Tomar apuntes** es quedarte con las palabras que llevan el sentido, abreviadas.\n\nTus apuntes sirven después para ponerte a prueba: tápalos, repite lo que recuerdas y luego verifica.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'De la phrase du professeur à la note',
            es: 'De la frase del profesor al apunte',
          },
          steps: [
            {
              text: {
                fr: 'Le professeur dit : « Le Nil est le plus long fleuve d’Afrique. Il traverse l’Égypte et se jette dans la mer Méditerranée. »',
                es: 'El profesor dice: «El Nilo es el río más largo de África. Atraviesa Egipto y desemboca en el mar Mediterráneo.»',
              },
            },
            {
              text: {
                fr: 'Tu gardes les mots qui portent le sens : Nil, plus long fleuve, Afrique, traverse l’Égypte, mer Méditerranée.',
                es: 'Te quedas con las palabras que llevan el sentido: Nilo, río más largo, África, atraviesa Egipto, mar Mediterráneo.',
              },
            },
            {
              text: {
                fr: 'Tu abrèges : « Nil = + long fleuve Afrique → traverse Égypte → mer Méditerranée ».',
                es: 'Abrevias: «Nilo = río + largo África → atraviesa Egipto → mar Mediterráneo».',
              },
            },
            {
              text: {
                fr: 'Le soir même, tu relis et tu complètes ce qui manque, tant que tu t’en souviens.',
                es: 'Esa misma noche relees y completas lo que falta, mientras todavía lo recuerdas.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des abréviations courantes. Garde toujours les mêmes, pour pouvoir te relire.',
            es: 'Abreviaturas comunes en los apuntes en francés. Usa siempre las mismas, para poder releerte.',
          },
          headers: [
            { fr: 'Signe', es: 'Signo' },
            { fr: 'Sens', es: 'Significado' },
          ],
          rows: [
            ['+', { fr: 'plus', es: 'más' }],
            ['=', { fr: 'égal, c’est', es: 'igual, es' }],
            ['→', { fr: 'donne, entraîne', es: 'da, provoca' }],
            ['ex.', { fr: 'exemple', es: 'exemple (ejemplo)' }],
            ['déf.', { fr: 'définition', es: 'définition (definición)' }],
            ['qqch', { fr: 'quelque chose', es: 'quelque chose (algo)' }],
            ['pb', { fr: 'problème', es: 'problème (problema)' }],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège : tout recopier ou tout surligner',
            es: 'La trampa: copiarlo todo o resaltarlo todo',
          },
          body: {
            fr: 'Recopier chaque mot te fait perdre la suite du cours. Surligner tout un texte ne t’aide pas non plus à retenir : en 2013, John Dunlosky et quatre autres chercheurs ont classé le surlignage parmi les techniques d’étude peu utiles.',
            es: 'Copiar cada palabra te hace perder lo que sigue de la clase. Resaltar todo un texto tampoco te ayuda a recordar: en 2013, John Dunlosky y otros cuatro investigadores clasificaron el resaltado entre las técnicas de estudio poco útiles.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-note-grece',
            kind: 'choice',
            prompt: {
              fr: 'Le professeur dit : « Les Grecs de l’Antiquité vivaient dans des cités indépendantes, comme Athènes et Sparte. » Quelle note garde le mieux le sens ?',
              es: 'El profesor dice: «Los griegos de la Antigüedad vivían en ciudades independientes, como Atenas y Esparta.» ¿Qué apunte conserva mejor el sentido?',
            },
            options: [
              {
                id: 'cles',
                text: {
                  fr: 'Grecs Antiquité → cités indépendantes (ex. Athènes, Sparte)',
                  es: 'Griegos Antigüedad → ciudades independientes (ex. Atenas, Esparta)',
                },
              },
              {
                id: 'copie',
                text: {
                  fr: 'Les Grecs de l’Antiquité vivaient dans des',
                  es: 'Los griegos de la Antigüedad vivían en',
                },
              },
              {
                id: 'court',
                text: { fr: 'Grecs, Athènes', es: 'Griegos, Atenas' },
              },
            ],
            answer: 'cles',
            hint: {
              fr: 'Une bonne note se comprend encore le soir, sans le professeur.',
              es: 'Un buen apunte se entiende todavía en la noche, sin el profesor.',
            },
            explanation: {
              fr: 'La première garde l’idée entière en peu de mots. La deuxième a commencé à tout recopier et s’arrête au milieu. La troisième a perdu l’idée de cité indépendante.',
              es: 'El primero conserva la idea entera en pocas palabras. El segundo empezó a copiarlo todo y se queda a la mitad. El tercero perdió la idea de ciudad independiente.',
            },
          },
        },
      ],
    },
    {
      id: 'preparer-deux-controles',
      title: {
        fr: 'Préparer deux contrôles la même semaine',
        es: 'Preparar dos exámenes en la misma semana',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Yanis a un contrôle de maths jeudi et un contrôle d’histoire vendredi. Il pourrait tout relire mercredi et jeudi soir. Relire donne l’impression de savoir, et cette impression trompe.\n\nDeux habitudes marchent mieux : **te tester** (répondre sans regarder, puis vérifier) et **espacer** tes révisions (un peu chaque jour plutôt que tout d’un coup). Avec deux matières, tu peux aussi les **alterner** chaque jour.',
            es: 'Yanis tiene un examen de mate el jueves y uno de historia el viernes. Podría releerlo todo el miércoles y el jueves en la noche. Releer da la impresión de saber, y esa impresión engaña.\n\nDos costumbres funcionan mejor: **ponerte a prueba** (responder sin mirar y luego verificar) y **espaciar** tus repasos (un poco cada día en vez de todo de una vez). Con dos materias, también puedes **alternarlas** cada día.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce que montrent trois études',
            es: 'Lo que muestran tres estudios',
          },
          body: {
            fr: 'En 2013, John Dunlosky et quatre autres chercheurs ont classé dix techniques d’étude. Deux sont très utiles : se tester et espacer les révisions. Relire et surligner le sont peu.\n\nEn 2008, Nicholas Cepeda et son équipe ont trouvé que, pour un contrôle une semaine plus tard, le meilleur écart entre deux révisions était d’un à trois jours environ.\n\nEn 2015, Doug Rohrer et deux collègues ont suivi 126 collégiens américains. Ceux qui mélangeaient les types de problèmes de maths ont mieux réussi un test surprise, passé un jour ou un mois plus tard, que ceux qui les faisaient par paquets.',
            es: 'En 2013, John Dunlosky y otros cuatro investigadores clasificaron diez técnicas de estudio. Dos son muy útiles: ponerse a prueba y espaciar los repasos. Releer y resaltar lo son poco.\n\nEn 2008, Nicholas Cepeda y su equipo encontraron que, para un examen una semana después, la mejor separación entre dos repasos era de uno a tres días aproximadamente.\n\nEn 2015, Doug Rohrer y dos colegas siguieron a 126 alumnos de secundaria de Estados Unidos. Los que mezclaban los tipos de problemas de matemáticas tuvieron mejores resultados en una prueba sorpresa, hecha un día o un mes después, que los que los hacían por bloques.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Espace tes révisions et regarde la courbe',
            es: 'Espacia tus repasos y mira la curva',
          },
          lab: { id: 'memory-curve' },
          caption: {
            fr: 'Place des révisions sur des jours différents et regarde ce qui reste. C’est un modèle simplifié pour montrer l’idée, pas une mesure de ta mémoire.',
            es: 'Coloca repasos en días distintos y mira lo que queda. Es un modelo simplificado para mostrar la idea, no una medida de tu memoria.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le plan de Yanis : les deux matières presque chaque jour, en séances courtes où il se teste.',
            es: 'El plan de Yanis: las dos materias casi todos los días, en sesiones cortas en las que se pone a prueba.',
          },
          headers: [
            { fr: 'Jour', es: 'Día' },
            { fr: 'Maths (jeudi)', es: 'Mate (jueves)' },
            { fr: 'Histoire (vendredi)', es: 'Historia (viernes)' },
          ],
          rows: [
            [
              { fr: 'Lundi', es: 'Lunes' },
              {
                fr: 'Refaire 3 exercices sans modèle (15 min)',
                es: 'Rehacer 3 ejercicios sin modelo (15 min)',
              },
              {
                fr: 'Répondre aux questions de la leçon sans regarder (15 min)',
                es: 'Responder las preguntas de la lección sin mirar (15 min)',
              },
            ],
            [
              { fr: 'Mardi', es: 'Martes' },
              {
                fr: 'Me tester sur les définitions (10 min)',
                es: 'Ponerme a prueba con las definiciones (10 min)',
              },
              {
                fr: 'Refaire la frise de mémoire (15 min)',
                es: 'Rehacer la línea de tiempo de memoria (15 min)',
              },
            ],
            [
              { fr: 'Mercredi', es: 'Miércoles' },
              {
                fr: 'Exercices mélangés, puis corriger (20 min)',
                es: 'Ejercicios mezclados y luego corregir (20 min)',
              },
              {
                fr: 'Revoir ce que j’ai raté lundi (10 min)',
                es: 'Repasar lo que fallé el lunes (10 min)',
              },
            ],
            [
              { fr: 'Jeudi', es: 'Jueves' },
              { fr: 'Contrôle', es: 'Examen' },
              {
                fr: 'Un dernier test rapide, puis dormir à mon heure (10 min)',
                es: 'Una última prueba rápida y luego dormir a mi hora (10 min)',
              },
            ],
            [
              { fr: 'Vendredi', es: 'Viernes' },
              '—',
              { fr: 'Contrôle', es: 'Examen' },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-mercredi-yanis',
            kind: 'choice',
            prompt: {
              fr: 'Mercredi soir, Yanis a 20 minutes pour les maths. Que fait-il de plus utile ?',
              es: 'El miércoles en la noche, Yanis tiene 20 minutos para mate. ¿Qué es lo más útil que puede hacer?',
            },
            options: [
              {
                id: 'melanges',
                text: {
                  fr: 'Des exercices mélangés sans regarder le cours, puis il corrige.',
                  es: 'Ejercicios mezclados sin mirar la clase, y luego corrige.',
                },
              },
              {
                id: 'relire',
                text: {
                  fr: 'Il relit trois fois sa leçon.',
                  es: 'Relee tres veces su lección.',
                },
              },
              {
                id: 'surligner',
                text: {
                  fr: 'Il surligne les mots importants de la leçon.',
                  es: 'Resalta las palabras importantes de la lección.',
                },
              },
              {
                id: 'recopier',
                text: {
                  fr: 'Il recopie sa leçon au propre.',
                  es: 'Pasa su lección en limpio.',
                },
              },
            ],
            answer: 'melanges',
            hint: {
              fr: 'Laquelle de ces activités l’oblige à chercher la réponse dans sa tête ?',
              es: '¿Cuál de estas actividades lo obliga a buscar la respuesta en su cabeza?',
            },
            explanation: {
              fr: 'Faire des exercices mélangés sans regarder, c’est se tester. Relire, surligner et recopier font travailler les yeux et la main plus que la mémoire.',
              es: 'Hacer ejercicios mezclados sin mirar es ponerse a prueba. Releer, resaltar y pasar en limpio hacen trabajar los ojos y la mano más que la memoria.',
            },
          },
        },
      ],
    },
    {
      id: 'demander-de-l-aide',
      title: {
        fr: 'Demander de l’aide au bon moment',
        es: 'Pedir ayuda en el momento oportuno',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Bloquer sur un exercice arrive à tout le monde, et demander de l’aide fait partie du travail. Demande **après avoir essayé**, avec une **question précise**.\n\n« Je ne comprends rien » ne dit pas où tu en es. « J’ai trouvé le prix d’un cahier, mais je ne sais pas s’il faut multiplier ou diviser pour cinq cahiers » le dit. La personne qui t’aide sait tout de suite par où commencer.',
            es: 'Trabarse en un ejercicio le pasa a todo el mundo, y pedir ayuda es parte del trabajo. Pide **después de intentarlo**, con una **pregunta precisa**.\n\n«No entiendo nada» no dice dónde estás. «Encontré el precio de un cuaderno, pero no sé si hay que multiplicar o dividir para cinco cuadernos» sí lo dice. La persona que te ayuda sabe enseguida por dónde empezar.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Avant de demander',
            es: 'Antes de pedir ayuda',
          },
          steps: [
            {
              text: {
                fr: 'Relis la consigne et souligne ce qu’on te demande.',
                es: 'Vuelve a leer la consigna y subraya lo que te piden.',
              },
            },
            {
              text: {
                fr: 'Cherche dans la leçon un exemple qui ressemble.',
                es: 'Busca en la lección un ejemplo parecido.',
              },
            },
            {
              text: {
                fr: 'Essaie pendant une dizaine de minutes et note où tu bloques.',
                es: 'Inténtalo unos diez minutos y anota dónde te atascas.',
              },
            },
            {
              text: {
                fr: 'Pose ta question : ce que tu as fait, où tu bloques, ce que tu ne comprends pas.',
                es: 'Haz tu pregunta: lo que hiciste, dónde te atascas, lo que no entiendes.',
              },
            },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Le professeur**, à la fin du cours ou au moment qu’il propose.',
              es: '**El profesor**, al final de la clase o en el momento que él proponga.',
            },
            {
              fr: '**Devoirs faits** : dans les collèges en France, les élèves de 6e ont chaque semaine un temps pour faire leurs devoirs avec l’aide d’un adulte.',
              es: '**Devoirs faits** (tareas hechas): en los colegios de Francia, los alumnos de *sixième* tienen cada semana un rato para hacer sus tareas con la ayuda de un adulto.',
            },
            {
              fr: '**Un camarade** : expliquez-vous les étapes l’un à l’autre, sans recopier.',
              es: '**Un compañero**: explíquense los pasos el uno al otro, sin copiar.',
            },
            {
              fr: '**À distance** : écris ta question précise à la personne qui corrige tes devoirs.',
              es: '**A distancia**: escríbele tu pregunta precisa a la persona que corrige tus tareas.',
            },
            {
              fr: '**Un parent** : demande-lui de t’écouter expliquer ce que tu as fait, pas de faire l’exercice à ta place.',
              es: '**Tu mamá o tu papá**: pídele que te escuche explicar lo que hiciste, no que haga el ejercicio por ti.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce qu’une étude dit de l’aide des parents',
            es: 'Lo que un estudio dice de la ayuda de los padres',
          },
          body: {
            fr: 'En 2009, Nancy Hill et Diana Tyson ont rassemblé 50 études sur des collégiens. La plupart des façons dont les parents s’impliquent allaient avec de meilleurs résultats. L’aide directe pour faire les devoirs était l’exception. Parler avec ses parents de l’école, de son intérêt et de ses projets avait le lien le plus fort.\n\nUn parent t’aide donc surtout en t’écoutant, en t’aidant à tenir ton plan et en parlant avec toi de ce que tu apprends.',
            es: 'En 2009, Nancy Hill y Diana Tyson reunieron 50 estudios sobre alumnos de secundaria. La mayoría de las formas en que los padres participan iban junto con mejores resultados. La ayuda directa para hacer las tareas era la excepción. Hablar con los padres de la escuela, de para qué sirve y de los proyectos propios tenía el vínculo más fuerte.\n\nAsí que tu mamá o tu papá te ayuda sobre todo escuchándote, ayudándote a cumplir tu plan y hablando contigo de lo que aprendes.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-question-precise',
            kind: 'choice',
            prompt: {
              fr: 'Inès bloque sur un problème de maths. Quelle question aidera le plus la personne qui l’aide ?',
              es: 'Inès se atasca en un problema de mate. ¿Qué pregunta ayudará más a la persona que la ayuda?',
            },
            options: [
              {
                id: 'precise',
                text: {
                  fr: '« J’ai calculé le prix d’un ticket, mais je ne sais pas comment trouver le prix de quatre tickets. »',
                  es: '«Calculé el precio de un boleto, pero no sé cómo encontrar el precio de cuatro boletos.»',
                },
              },
              {
                id: 'rien',
                text: {
                  fr: '« Je ne comprends rien. »',
                  es: '«No entiendo nada.»',
                },
              },
              {
                id: 'reponse',
                text: {
                  fr: '« Tu peux me donner la réponse ? »',
                  es: '«¿Me das la respuesta?»',
                },
              },
              {
                id: 'nul',
                text: {
                  fr: '« Je suis nulle en maths. »',
                  es: '«Soy mala para las mate.»',
                },
              },
            ],
            answer: 'precise',
            hint: {
              fr: 'Quelle phrase dit ce qu’Inès a déjà fait et où elle bloque ?',
              es: '¿Qué frase dice lo que Inès ya hizo y dónde se atasca?',
            },
            explanation: {
              fr: 'La première dit ce qui est fait et ce qui manque. On peut l’aider sur cette étape précise, sans faire le problème à sa place.',
              es: 'La primera dice lo que está hecho y lo que falta. Se le puede ayudar en ese paso preciso, sin hacerle el problema.',
            },
          },
        },
      ],
    },
    {
      id: 'sommeil-et-ecrans',
      title: {
        fr: 'Garder du temps pour dormir, bouger et couper les écrans',
        es: 'Guardar tiempo para dormir, moverte y apagar las pantallas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Apprendre ne se passe pas seulement au bureau. Ton sommeil, ton temps pour bouger et la place des écrans comptent aussi.\n\nPendant tes devoirs, un téléphone qui vibre te sort de ce que tu fais. À chaque message, tu dois retrouver où tu en étais.',
            es: 'Aprender no pasa solo en el escritorio. Tu sueño, tu tiempo para moverte y el lugar de las pantallas también cuentan.\n\nDurante tus tareas, un celular que vibra te saca de lo que estás haciendo. Con cada mensaje tienes que volver a encontrar dónde ibas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que disent quatre sources sérieuses. Aucune ne donne un nombre d’heures d’écran par jour pour ton âge.',
            es: 'Lo que dicen cuatro fuentes serias. Ninguna da un número de horas de pantalla por día para tu edad.',
          },
          headers: [
            { fr: 'Source', es: 'Fuente' },
            { fr: 'Ce qu’elle dit', es: 'Lo que dice' },
          ],
          rows: [
            [
              {
                fr: 'Conseil scientifique de l’éducation nationale (France)',
                es: 'Consejo científico de la educación nacional (Francia)',
              },
              {
                fr: 'Il compte le sommeil et la baisse des distractions parmi ce qui aide à apprendre.',
                es: 'Cuenta el sueño y la reducción de distracciones entre lo que ayuda a aprender.',
              },
            ],
            [
              {
                fr: 'Commission « Enfants et écrans », rapport remis au président de la République (avril 2024)',
                es: 'Comisión «Niños y pantallas», informe entregado al presidente de Francia (abril de 2024)',
              },
              {
                fr: 'Des écrans en quantité modérée, à leur place parmi d’autres activités. Pas de téléphone portable avant 11 ans, puis un téléphone sans Internet. Elle signale des risques pour le sommeil, la vue et le manque d’activité physique.',
                es: 'Pantallas en cantidad moderada, en su lugar entre otras actividades. Nada de celular antes de los 11 años, y luego un celular sin internet. Señala riesgos para el sueño, la vista y la falta de actividad física.',
              },
            ],
            [
              {
                fr: 'Organisation mondiale de la santé (2020)',
                es: 'Organización Mundial de la Salud (2020)',
              },
              {
                fr: 'Pour les enfants et les adolescents : en moyenne 60 minutes par jour d’activité physique modérée à intense, et moins de temps assis.',
                es: 'Para niños y adolescentes: en promedio 60 minutos por día de actividad física moderada a intensa, y menos tiempo sentado.',
              },
            ],
            [
              {
                fr: 'Académie américaine de pédiatrie (2016)',
                es: 'Academia Estadounidense de Pediatría (2016)',
              },
              {
                fr: 'Pas de limite unique pour tous : elle conseille à chaque famille d’écrire un plan qui fixe la place des écrans.',
                es: 'No hay un límite único para todos: aconseja a cada familia escribir un plan que fije el lugar de las pantallas.',
              },
            ],
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Pendant les devoirs, **le téléphone reste dans une autre pièce**.',
              es: 'Durante las tareas, **el celular se queda en otro cuarto**.',
            },
            {
              fr: '**Une seule fenêtre ouverte** sur l’ordinateur : celle du travail.',
              es: '**Una sola ventana abierta** en la computadora: la del trabajo.',
            },
            {
              fr: '**Une heure de coucher fixe**, la même tous les soirs de classe.',
              es: '**Una hora fija para acostarte**, la misma todas las noches de clases.',
            },
            {
              fr: '**Les écrans s’éteignent un moment avant le coucher.** Choisis ce moment avec ta famille.',
              es: '**Las pantallas se apagan un rato antes de acostarte.** Elige ese momento con tu familia.',
            },
            {
              fr: '**Bouge chaque jour** : vélo, jeu dehors, danse, marche.',
              es: '**Muévete cada día**: bicicleta, juegos al aire libre, baile, caminar.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'À toi : le plan des écrans de ta famille',
            es: 'Tu turno: el plan de pantallas de tu familia',
          },
          body: {
            fr: 'Ce soir, écris avec ta famille un petit plan sur une feuille. Quand les écrans sont-ils permis ? Où dorment-ils la nuit ? Que faites-vous à la place ?\n\nAffichez la feuille. Au bout d’une semaine, regardez ensemble ce qui a marché.',
            es: 'Esta noche, escribe con tu familia un pequeño plan en una hoja. ¿Cuándo se permiten las pantallas? ¿Dónde duermen en la noche? ¿Qué hacen en su lugar?\n\nPeguen la hoja en la pared. Después de una semana, miren juntos qué funcionó.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-telephone-onze-ans',
            kind: 'truefalse',
            prompt: {
              fr: 'La commission française de 2024 conseille, à partir de 11 ans, un téléphone sans accès à Internet.',
              es: 'La comisión francesa de 2024 aconseja, a partir de los 11 años, un celular sin acceso a internet.',
            },
            answer: true,
            hint: {
              fr: 'Relis la deuxième ligne du tableau.',
              es: 'Vuelve a leer la segunda fila de la tabla.',
            },
            explanation: {
              fr: 'Vrai. Le rapport propose de ne pas donner de téléphone avant 11 ans, puis un téléphone sans Internet.',
              es: 'Verdadero. El informe propone no dar celular antes de los 11 años, y luego un celular sin internet.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un **plan de la semaine** place chaque devoir, coupé en morceaux, avant sa date.',
      es: 'Un **plan de la semana** pone cada tarea, dividida en partes, antes de su fecha.',
    },
    {
      fr: 'Une bonne note garde les mots qui portent le sens, avec des abréviations. Relis-la le soir même.',
      es: 'Un buen apunte conserva las palabras que llevan el sentido, con abreviaturas. Reléelo esa misma noche.',
    },
    {
      fr: 'Pour un contrôle : **te tester**, **espacer** tes révisions et **alterner** les matières. Relire et surligner aident peu.',
      es: 'Para un examen: **ponerte a prueba**, **espaciar** tus repasos y **alternar** las materias. Releer y resaltar ayudan poco.',
    },
    {
      fr: 'Demande de l’aide **après avoir essayé**, avec une question qui dit où tu bloques.',
      es: 'Pide ayuda **después de intentarlo**, con una pregunta que diga dónde te atascas.',
    },
    {
      fr: 'Téléphone loin pendant le travail, heure de coucher fixe, du mouvement chaque jour.',
      es: 'Celular lejos durante el trabajo, hora fija para acostarte, movimiento cada día.',
    },
  ],
  terms: [
    {
      term: { fr: 'plan de la semaine', es: 'plan de la semana' },
      definition: {
        fr: 'La liste de tes devoirs, placés jour par jour avant leur date.',
        es: 'La lista de tus tareas, colocadas día por día antes de su fecha.',
      },
    },
    {
      term: { fr: 'prendre des notes', es: 'tomar apuntes' },
      definition: {
        fr: 'Écrire en abrégé les mots qui portent le sens de ce qu’on entend.',
        es: 'Escribir abreviadas las palabras que llevan el sentido de lo que se oye.',
      },
    },
    {
      term: { fr: 'mot-clé', es: 'palabra clave' },
      definition: {
        fr: 'Un mot sans lequel la phrase perd son sens.',
        es: 'Una palabra sin la cual la frase pierde su sentido.',
      },
    },
    {
      term: { fr: 'se tester', es: 'ponerse a prueba' },
      definition: {
        fr: 'Répondre sans regarder le cours, puis vérifier.',
        es: 'Responder sin mirar la clase y luego verificar.',
      },
    },
    {
      term: { fr: 'révisions espacées', es: 'repasos espaciados' },
      definition: {
        fr: 'Réviser un peu sur plusieurs jours, plutôt que tout en une fois.',
        es: 'Repasar un poco en varios días, en vez de todo de una vez.',
      },
    },
    {
      term: { fr: 'alterner', es: 'alternar' },
      definition: {
        fr: 'Passer d’une matière ou d’un type d’exercice à l’autre.',
        es: 'Pasar de una materia o de un tipo de ejercicio a otro.',
      },
    },
    {
      term: 'Devoirs faits',
      definition: {
        fr: 'Dans les collèges en France, un temps chaque semaine pour faire ses devoirs avec l’aide d’un adulte.',
        es: 'En los colegios de Francia, un rato cada semana para hacer las tareas con la ayuda de un adulto.',
      },
    },
  ],
  practice: [
    {
      id: 'strategies',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque façon de réviser.',
        es: 'Clasifica cada manera de repasar.',
      },
      categories: [
        {
          id: 'efficace',
          label: {
            fr: 'Fait retenir longtemps',
            es: 'Hace recordar mucho tiempo',
          },
        },
        {
          id: 'peu',
          label: { fr: 'Aide peu', es: 'Ayuda poco' },
        },
      ],
      items: [
        {
          id: 'questions',
          text: {
            fr: 'Me poser les questions de la leçon sans regarder',
            es: 'Hacerme las preguntas de la lección sin mirar',
          },
          category: 'efficace',
        },
        {
          id: 'espacer',
          text: {
            fr: 'Réviser un peu sur plusieurs jours',
            es: 'Repasar un poco en varios días',
          },
          category: 'efficace',
        },
        {
          id: 'melanger',
          text: {
            fr: 'Mélanger des exercices de types différents',
            es: 'Mezclar ejercicios de tipos distintos',
          },
          category: 'efficace',
        },
        {
          id: 'relire',
          text: {
            fr: 'Relire le cours plusieurs fois',
            es: 'Releer la clase varias veces',
          },
          category: 'peu',
        },
        {
          id: 'surligner',
          text: {
            fr: 'Surligner presque tout le texte',
            es: 'Resaltar casi todo el texto',
          },
          category: 'peu',
        },
        {
          id: 'veille',
          text: {
            fr: 'Tout réviser la veille au soir',
            es: 'Repasar todo la noche anterior',
          },
          category: 'peu',
        },
      ],
      hint: {
        fr: 'Une bonne méthode t’oblige à chercher dans ta mémoire, et revient plusieurs jours.',
        es: 'Un buen método te obliga a buscar en tu memoria, y vuelve varios días.',
      },
      explanation: {
        fr: 'Se tester, espacer et mélanger obligent à retrouver les réponses. Relire, surligner et tout faire la veille donnent l’impression de savoir, mais on retient moins longtemps.',
        es: 'Ponerse a prueba, espaciar y mezclar obligan a recuperar las respuestas. Releer, resaltar y hacerlo todo la víspera dan la impresión de saber, pero se recuerda menos tiempo.',
      },
    },
    {
      id: 'abreviations',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque abréviation à son sens.',
        es: 'Une cada abreviatura con su significado.',
      },
      pairs: [
        { id: 'plus', left: '+', right: { fr: 'plus', es: 'más' } },
        {
          id: 'egal',
          left: '=',
          right: { fr: 'égal, c’est', es: 'igual, es' },
        },
        {
          id: 'fleche',
          left: '→',
          right: { fr: 'donne, entraîne', es: 'da, provoca' },
        },
        {
          id: 'exemple',
          left: 'ex.',
          right: { fr: 'exemple', es: 'ejemplo' },
        },
        {
          id: 'qqch',
          left: 'qqch',
          right: { fr: 'quelque chose', es: 'algo (quelque chose)' },
        },
      ],
      hint: {
        fr: 'Les trois signes viennent des maths et des schémas. Les deux autres sont des mots raccourcis.',
        es: 'Los tres signos vienen de las matemáticas y de los esquemas. Los otros dos son palabras acortadas.',
      },
      explanation: {
        fr: '+ veut dire plus, = égal, → donne ou entraîne. « ex. » abrège « exemple » et « qqch » abrège « quelque chose ».',
        es: '+ quiere decir más, = igual, → da o provoca. «ex.» abrevia «exemple» (ejemplo) y «qqch» abrevia «quelque chose» (algo).',
      },
    },
    {
      id: 'decouper-redaction',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les morceaux d’une rédaction, du premier jour au dernier.',
        es: 'Ordena las partes de una redacción, del primer día al último.',
      },
      items: [
        {
          id: 'idees',
          text: { fr: 'Chercher des idées', es: 'Buscar ideas' },
        },
        {
          id: 'plan',
          text: { fr: 'Faire le plan', es: 'Hacer el plan' },
        },
        {
          id: 'brouillon',
          text: { fr: 'Écrire le brouillon', es: 'Escribir el borrador' },
        },
        {
          id: 'relire',
          text: { fr: 'Relire et corriger', es: 'Releer y corregir' },
        },
        {
          id: 'propre',
          text: { fr: 'Recopier au propre', es: 'Pasar en limpio' },
        },
      ],
      hint: {
        fr: 'Pour écrire, il faut savoir quoi dire. Pour corriger, il faut un texte.',
        es: 'Para escribir hay que saber qué decir. Para corregir hace falta un texto.',
      },
      explanation: {
        fr: 'Les idées, puis le plan qui les range, puis le brouillon. On relit le brouillon avant de le recopier.',
        es: 'Las ideas, luego el plan que las ordena, luego el borrador. Se relee el borrador antes de pasarlo en limpio.',
      },
    },
    {
      id: 'ordre-plan-semaine',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les étapes du plan de la semaine.',
        es: 'Ordena los pasos del plan de la semana.',
      },
      items: [
        {
          id: 'lister',
          text: {
            fr: 'Lister tout ce qui est à rendre ou à savoir',
            es: 'Hacer la lista de todo lo que hay que entregar o saber',
          },
        },
        {
          id: 'dates',
          text: {
            fr: 'Écrire la date et le temps de chaque tâche',
            es: 'Escribir la fecha y el tiempo de cada tarea',
          },
        },
        {
          id: 'couper',
          text: {
            fr: 'Couper les grosses tâches en morceaux',
            es: 'Dividir las tareas grandes en partes',
          },
        },
        {
          id: 'placer',
          text: {
            fr: 'Placer chaque morceau avant la date',
            es: 'Poner cada parte antes de la fecha',
          },
        },
        {
          id: 'leger',
          text: {
            fr: 'Garder un soir léger pour l’imprévu',
            es: 'Dejar una noche ligera para lo imprevisto',
          },
        },
      ],
      hint: {
        fr: 'Avant de placer quoi que ce soit, il faut savoir tout ce qu’il y a à faire.',
        es: 'Antes de colocar nada, hay que saber todo lo que hay que hacer.',
      },
      explanation: {
        fr: 'Tu listes, tu dates, tu découpes, puis tu places les morceaux. Le soir léger se décide à la fin, quand tu vois la semaine entière.',
        es: 'Haces la lista, pones fechas, divides y luego colocas las partes. La noche ligera se decide al final, cuando ves la semana entera.',
      },
    },
    {
      id: 'avant-de-demander',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la méthode pour demander de l’aide.',
        es: 'Completa el método para pedir ayuda.',
      },
      text: {
        fr: 'Avant de demander, je {1} la consigne, je cherche un {2} dans la leçon et j’essaie. Puis je dis où je {3}.',
        es: 'Antes de pedir ayuda, {1} la consigna, busco un {2} en la lección y lo intento. Luego digo dónde me {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'relis', es: 'releo' },
            { fr: 'recopie', es: 'copio' },
            { fr: 'saute', es: 'salto' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'exemple', es: 'ejemplo' },
            { fr: 'corrigé', es: 'solucionario' },
            { fr: 'dessin', es: 'dibujo' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'bloque', es: 'atasco' },
            { fr: 'commence', es: 'empiezo' },
            { fr: 'arrête', es: 'detengo' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Reprends les quatre étapes « Avant de demander ».',
        es: 'Vuelve a los cuatro pasos «Antes de pedir ayuda».',
      },
      explanation: {
        fr: 'Je relis la consigne, je cherche un exemple qui ressemble, j’essaie, puis je dis où je bloque. Un corrigé donnerait la réponse sans te faire comprendre.',
        es: 'Releo la consigna, busco un ejemplo parecido, lo intento y luego digo dónde me atasco. Un solucionario daría la respuesta sin hacerte entender.',
      },
    },
    {
      id: 'parent-a-ta-place',
      kind: 'truefalse',
      prompt: {
        fr: 'Quand tu bloques, le plus utile est qu’un parent fasse l’exercice à ta place.',
        es: 'Cuando te atascas, lo más útil es que tu mamá o tu papá haga el ejercicio por ti.',
      },
      answer: false,
      hint: {
        fr: 'Relis l’encadré sur l’étude de Hill et Tyson.',
        es: 'Vuelve a leer el recuadro sobre el estudio de Hill y Tyson.',
      },
      explanation: {
        fr: 'Faux. Un parent t’aide mieux en t’écoutant expliquer ce que tu as fait. L’exercice fait à ta place ne t’apprend pas à le faire.',
        es: 'Falso. Tu mamá o tu papá te ayuda mejor escuchándote explicar lo que hiciste. El ejercicio hecho por otro no te enseña a hacerlo.',
      },
    },
    {
      id: 'concentration',
      kind: 'multi',
      prompt: {
        fr: 'Quelles habitudes t’aident à rester concentré pendant tes devoirs ?',
        es: '¿Qué costumbres te ayudan a mantenerte concentrado durante tus tareas?',
      },
      options: [
        {
          id: 'piece',
          text: {
            fr: 'Laisser le téléphone dans une autre pièce',
            es: 'Dejar el celular en otro cuarto',
          },
        },
        {
          id: 'fenetre',
          text: {
            fr: 'Garder une seule fenêtre ouverte sur l’ordinateur',
            es: 'Dejar una sola ventana abierta en la computadora',
          },
        },
        {
          id: 'une-tache',
          text: {
            fr: 'Faire une seule tâche à la fois',
            es: 'Hacer una sola tarea a la vez',
          },
        },
        {
          id: 'video',
          text: {
            fr: 'Mettre une vidéo en fond',
            es: 'Poner un video de fondo',
          },
        },
        {
          id: 'messages',
          text: {
            fr: 'Répondre aux messages entre deux exercices',
            es: 'Responder mensajes entre dos ejercicios',
          },
        },
      ],
      answers: ['piece', 'fenetre', 'une-tache'],
      hint: {
        fr: 'Demande-toi ce qui pourrait attirer ton attention ailleurs.',
        es: 'Pregúntate qué podría llevarse tu atención a otra parte.',
      },
      explanation: {
        fr: 'Le téléphone loin, une seule fenêtre et une seule tâche enlèvent des distractions. Une vidéo ou des messages te sortent sans cesse de ton travail.',
        es: 'El celular lejos, una sola ventana y una sola tarea quitan distracciones. Un video o los mensajes te sacan una y otra vez de tu trabajo.',
      },
    },
    {
      id: 'oms-minutes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'D’après l’Organisation mondiale de la santé, combien de minutes d’activité physique par jour, en moyenne, pour les enfants et les adolescents ?',
        es: 'Según la Organización Mundial de la Salud, ¿cuántos minutos de actividad física por día, en promedio, para niños y adolescentes?',
      },
      answers: ['60'],
      suffix: { fr: 'minutes', es: 'minutos' },
      hint: {
        fr: 'Cherche la ligne de l’OMS dans le tableau des sources.',
        es: 'Busca la fila de la OMS en la tabla de fuentes.',
      },
      explanation: {
        fr: '60 minutes par jour en moyenne, d’activité modérée à intense : de quoi être un peu essoufflé.',
        es: '60 minutos por día en promedio, de actividad moderada a intensa: lo suficiente para quedar un poco sin aliento.',
      },
    },
    {
      id: 'probleme-hugo',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ce soir, Hugo a trois devoirs : des exercices de maths (25 min), une leçon d’anglais (15 min) et une carte d’histoire (20 min). Il prévoit une pause de 5 minutes. Combien de minutes lui faut-il en tout ?',
        es: 'Esta noche, Hugo tiene tres tareas: ejercicios de mate (25 min), una lección de inglés (15 min) y un mapa de historia (20 min). Prevé una pausa de 5 minutos. ¿Cuántos minutos necesita en total?',
      },
      answers: ['65'],
      suffix: { fr: 'minutes', es: 'minutos' },
      hint: {
        fr: 'Additionne les trois devoirs, puis la pause.',
        es: 'Suma las tres tareas y luego la pausa.',
      },
      explanation: {
        fr: '25 + 15 + 20 = 60 minutes de travail, plus 5 minutes de pause : 65 minutes. S’il n’a qu’une heure, il avance un devoir à un autre soir.',
        es: '25 + 15 + 20 = 60 minutos de trabajo, más 5 minutos de pausa: 65 minutos. Si solo tiene una hora, adelanta una tarea a otra noche.',
      },
    },
    {
      id: 'probleme-yasmine',
      kind: 'choice',
      prompt: {
        fr: 'Lundi, Yasmine apprend qu’elle a un contrôle de sciences jeudi et un contrôle de français vendredi. Quel plan choisir ?',
        es: 'El lunes, Yasmine se entera de que tiene un examen de ciencias el jueves y uno de francés el viernes. ¿Qué plan elegir?',
      },
      options: [
        {
          id: 'alterne',
          text: {
            fr: 'Du lundi au jeudi, un peu des deux matières chaque soir, en se testant.',
            es: 'De lunes a jueves, un poco de las dos materias cada noche, poniéndose a prueba.',
          },
        },
        {
          id: 'veilles',
          text: {
            fr: 'Mercredi soir, toutes les sciences ; jeudi soir, tout le français.',
            es: 'El miércoles en la noche todas las ciencias, el jueves en la noche todo el francés.',
          },
        },
        {
          id: 'relire',
          text: {
            fr: 'Relire les deux cours en entier chaque soir.',
            es: 'Releer las dos clases completas cada noche.',
          },
        },
        {
          id: 'lundi',
          text: {
            fr: 'Tout réviser lundi soir pour être tranquille.',
            es: 'Repasarlo todo el lunes en la noche para estar tranquila.',
          },
        },
      ],
      answer: 'alterne',
      hint: {
        fr: 'Cherche le plan qui espace, alterne et fait chercher les réponses.',
        es: 'Busca el plan que espacia, alterna y obliga a buscar las respuestas.',
      },
      explanation: {
        fr: 'Le premier plan espace les révisions, alterne les deux matières et utilise le test. Les autres entassent tout sur un soir ou se contentent de relire.',
        es: 'El primer plan espacia los repasos, alterna las dos materias y usa la prueba. Los otros amontonan todo en una noche o se limitan a releer.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-redaction-tot',
      kind: 'choice',
      prompt: {
        fr: 'Une rédaction est à rendre dans dix jours. Quand commences-tu ?',
        es: 'Hay que entregar una redacción dentro de diez días. ¿Cuándo empiezas?',
      },
      options: [
        {
          id: 'semaine',
          text: {
            fr: 'Cette semaine, en la coupant en morceaux placés avant la date',
            es: 'Esta semana, dividiéndola en partes colocadas antes de la fecha',
          },
        },
        {
          id: 'veille',
          text: { fr: 'La veille', es: 'La víspera' },
        },
        {
          id: 'rappel',
          text: {
            fr: 'Quand le professeur la rappelle en classe',
            es: 'Cuando el profesor la recuerde en clase',
          },
        },
      ],
      answer: 'semaine',
      explanation: {
        fr: 'Une grosse tâche se découpe et commence tôt. Chaque morceau trouve sa place avant la date.',
        es: 'Una tarea grande se divide y empieza pronto. Cada parte encuentra su lugar antes de la fecha.',
      },
    },
    {
      id: 'quiz-tres-utiles',
      kind: 'multi',
      prompt: {
        fr: 'Dans le classement de Dunlosky et de ses collègues (2013), quelles techniques sont très utiles ?',
        es: 'En la clasificación de Dunlosky y sus colegas (2013), ¿qué técnicas son muy útiles?',
      },
      options: [
        {
          id: 'tester',
          text: { fr: 'Se tester', es: 'Ponerse a prueba' },
        },
        {
          id: 'espacer',
          text: { fr: 'Espacer les révisions', es: 'Espaciar los repasos' },
        },
        {
          id: 'surligner',
          text: { fr: 'Surligner', es: 'Resaltar' },
        },
        {
          id: 'relire',
          text: { fr: 'Relire', es: 'Releer' },
        },
      ],
      answers: ['tester', 'espacer'],
      explanation: {
        fr: 'Se tester et espacer les révisions sont les deux techniques très utiles. Surligner et relire sont classés peu utiles.',
        es: 'Ponerse a prueba y espaciar los repasos son las dos técnicas muy útiles. Resaltar y releer se clasifican como poco útiles.',
      },
    },
    {
      id: 'quiz-notes',
      kind: 'truefalse',
      prompt: {
        fr: 'Prendre des notes, c’est recopier toutes les phrases du professeur.',
        es: 'Tomar apuntes es copiar todas las frases del profesor.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Tu gardes les mots qui portent le sens, en abrégé, puis tu complètes le soir même.',
        es: 'Falso. Te quedas con las palabras que llevan el sentido, abreviadas, y luego completas esa misma noche.',
      },
    },
    {
      id: 'quiz-question-precise',
      kind: 'choice',
      prompt: {
        fr: 'Tu bloques sur un exercice de grammaire. Quelle question poses-tu ?',
        es: 'Te atascas en un ejercicio de gramática. ¿Qué pregunta haces?',
      },
      options: [
        {
          id: 'precise',
          text: {
            fr: '« J’ai trouvé le verbe, mais je ne sais pas comment trouver son sujet. »',
            es: '«Encontré el verbo, pero no sé cómo encontrar su sujeto.»',
          },
        },
        {
          id: 'rien',
          text: {
            fr: '« Je n’y arrive pas. »',
            es: '«No me sale.»',
          },
        },
        {
          id: 'reponses',
          text: {
            fr: '« Tu peux me dire les réponses ? »',
            es: '«¿Me dices las respuestas?»',
          },
        },
      ],
      answer: 'precise',
      explanation: {
        fr: 'La bonne question dit ce qui est fait et l’étape qui bloque. La personne qui t’aide part de là.',
        es: 'La buena pregunta dice lo que ya está hecho y el paso en el que te atascas. La persona que te ayuda parte de ahí.',
      },
    },
    {
      id: 'quiz-ordre-controle',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre la préparation d’un contrôle.',
        es: 'Ordena la preparación de un examen.',
      },
      items: [
        {
          id: 'date',
          text: {
            fr: 'Noter la date du contrôle dans l’agenda',
            es: 'Anotar la fecha del examen en la agenda',
          },
        },
        {
          id: 'lister',
          text: {
            fr: 'Lister ce qui est à savoir',
            es: 'Hacer la lista de lo que hay que saber',
          },
        },
        {
          id: 'tester',
          text: {
            fr: 'Se tester sur une partie chaque jour',
            es: 'Ponerse a prueba con una parte cada día',
          },
        },
        {
          id: 'rate',
          text: {
            fr: 'Revoir ce qui a été raté',
            es: 'Repasar lo que se falló',
          },
        },
        {
          id: 'dormir',
          text: {
            fr: 'Se coucher à son heure la veille',
            es: 'Acostarse a su hora la víspera',
          },
        },
      ],
      explanation: {
        fr: 'Tu notes la date, tu listes, tu te testes un peu chaque jour, tu reprends tes erreurs, et la veille tu dors à ton heure.',
        es: 'Anotas la fecha, haces la lista, te pones a prueba un poco cada día, retomas tus errores y la víspera duermes a tu hora.',
      },
    },
    {
      id: 'quiz-telephone',
      kind: 'truefalse',
      prompt: {
        fr: 'La commission française « Enfants et écrans » (2024) propose de ne pas donner de téléphone portable avant 11 ans.',
        es: 'La comisión francesa «Niños y pantallas» (2024) propone no dar celular antes de los 11 años.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Elle propose de ne pas donner de téléphone avant 11 ans, puis un téléphone sans Internet.',
        es: 'Verdadero. Propone no dar celular antes de los 11 años, y luego un celular sin internet.',
      },
    },
    {
      id: 'quiz-rohrer',
      kind: 'choice',
      prompt: {
        fr: 'Dans l’étude de Rohrer (2015), quels élèves ont le mieux réussi le test un mois plus tard ?',
        es: 'En el estudio de Rohrer (2015), ¿qué alumnos tuvieron mejores resultados en la prueba un mes después?',
      },
      options: [
        {
          id: 'melange',
          text: {
            fr: 'Ceux qui mélangeaient les types de problèmes',
            es: 'Los que mezclaban los tipos de problemas',
          },
        },
        {
          id: 'paquets',
          text: {
            fr: 'Ceux qui faisaient un seul type de problème à la fois',
            es: 'Los que hacían un solo tipo de problema a la vez',
          },
        },
        {
          id: 'pareil',
          text: {
            fr: 'Les deux groupes ont eu les mêmes résultats',
            es: 'Los dos grupos tuvieron los mismos resultados',
          },
        },
      ],
      answer: 'melange',
      explanation: {
        fr: 'Les élèves qui mélangeaient les types de problèmes ont mieux réussi, au test passé un jour plus tard comme à celui passé un mois plus tard.',
        es: 'Los alumnos que mezclaban los tipos de problemas tuvieron mejores resultados, tanto en la prueba de un día después como en la de un mes después.',
      },
    },
    {
      id: 'quiz-mots-anglais',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Lina doit savoir 12 mots d’anglais pour vendredi. Elle en apprend 4 nouveaux chaque soir, puis se teste sur tous la veille. Combien de soirs lui faut-il pour apprendre les 12 mots ?',
        es: 'Lina tiene que saberse 12 palabras de inglés para el viernes. Aprende 4 nuevas cada noche y se pone a prueba con todas la víspera. ¿Cuántas noches necesita para aprender las 12 palabras?',
      },
      answers: ['3'],
      suffix: { fr: 'soirs', es: 'noches' },
      explanation: {
        fr: '12 ÷ 4 = 3 soirs. En commençant lundi, elle a fini mercredi, et jeudi soir elle se teste sur les 12.',
        es: '12 ÷ 4 = 3 noches. Si empieza el lunes, termina el miércoles, y el jueves en la noche se pone a prueba con las 12.',
      },
    },
  ],
  flashcards: [
    {
      id: 'grosse-tache',
      front: {
        fr: 'Que fais-tu d’une grosse tâche à rendre dans dix jours ?',
        es: '¿Qué haces con una tarea grande para dentro de diez días?',
      },
      back: {
        fr: 'Je la coupe en morceaux et je les place avant la date.',
        es: 'La divido en partes y las coloco antes de la fecha.',
      },
    },
    {
      id: 'bonne-note',
      front: {
        fr: 'Qu’est-ce qu’une bonne note de cours ?',
        es: '¿Qué es un buen apunte de clase?',
      },
      back: {
        fr: 'Les mots qui portent le sens, abrégés, relus le soir même.',
        es: 'Las palabras que llevan el sentido, abreviadas, releídas esa misma noche.',
      },
    },
    {
      id: 'deux-techniques',
      front: {
        fr: 'Quelles sont les deux techniques les plus utiles pour retenir ?',
        es: '¿Cuáles son las dos técnicas más útiles para recordar?',
      },
      back: {
        fr: 'Se tester et espacer les révisions.',
        es: 'Ponerse a prueba y espaciar los repasos.',
      },
    },
    {
      id: 'deux-controles',
      front: {
        fr: 'Deux contrôles la même semaine : comment réviser ?',
        es: 'Dos exámenes en la misma semana: ¿cómo repasar?',
      },
      back: {
        fr: 'Un peu des deux chaque jour, en me testant.',
        es: 'Un poco de los dos cada día, poniéndome a prueba.',
      },
    },
    {
      id: 'avant-aide',
      front: {
        fr: 'Que fais-tu avant de demander de l’aide ?',
        es: '¿Qué haces antes de pedir ayuda?',
      },
      back: {
        fr: 'Je relis la consigne, je cherche un exemple, j’essaie et je note où je bloque.',
        es: 'Releo la consigna, busco un ejemplo, lo intento y anoto dónde me atasco.',
      },
    },
    {
      id: 'question-aide',
      front: {
        fr: 'Que contient une bonne question d’aide ?',
        es: '¿Qué contiene una buena pregunta de ayuda?',
      },
      back: {
        fr: 'Ce que j’ai fait et l’étape où je bloque.',
        es: 'Lo que hice y el paso en el que me atasco.',
      },
    },
    {
      id: 'telephone-devoirs',
      front: {
        fr: 'Où est ton téléphone pendant tes devoirs ?',
        es: '¿Dónde está tu celular durante tus tareas?',
      },
      back: {
        fr: 'Dans une autre pièce.',
        es: 'En otro cuarto.',
      },
    },
  ],
}
