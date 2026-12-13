import type { Lesson } from '@/lib/content/schema'

export const CM2_METHODOLOGIE_ORGANISER_SA_SEMAINE: Lesson = {
  slug: 'organiser-sa-semaine',
  title: {
    fr: 'Organiser ta semaine de travail à la maison',
    es: 'Organizar tu semana de trabajo en casa',
  },
  summary: {
    fr: 'Tu vas choisir tes heures, découper ton travail en séances courtes avec des pauses, préparer ton coin et décider par quoi commencer.',
    es: 'Vas a elegir tus horas, dividir tu trabajo en sesiones cortas con pausas, preparar tu rincón y decidir por dónde empezar.',
  },
  minutes: 30,
  objectives: [
    {
      fr: 'Je sais choisir une heure fixe pour commencer et la garder chaque jour.',
      es: 'Sé elegir una hora fija para empezar y mantenerla cada día.',
    },
    {
      fr: 'Je sais découper mon travail en séances courtes séparées par des pauses.',
      es: 'Sé dividir mi trabajo en sesiones cortas separadas por pausas.',
    },
    {
      fr: 'Je sais préparer mon coin de travail et mes affaires la veille.',
      es: 'Sé preparar mi rincón de trabajo y mis útiles la víspera.',
    },
    {
      fr: 'Je sais décider par quoi commencer une séance.',
      es: 'Sé decidir por dónde empezar una sesión.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'heures-fixes',
      title: {
        fr: 'Travailler aux mêmes heures chaque jour',
        es: 'Trabajar a las mismas horas cada día',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chez Awa, le travail commence un jour à 8 heures, le lendemain à 11 heures, parfois après le déjeuner. Chaque matin, elle discute avec son père pour savoir quand s’y mettre. Cette discussion la fatigue avant le premier exercice.\n\nChez Mateo, le travail commence à 8 h 30 du lundi au vendredi. Personne ne discute. À 8 h 30, il s’assoit et il ouvre son cahier, comme il se brosse les dents le soir. C’est une **routine** : une action faite au même moment chaque jour, qui finit par démarrer presque toute seule.',
            es: 'En casa de Awa, el trabajo empieza un día a las 8, al día siguiente a las 11 y a veces después del almuerzo. Cada mañana conversa con su papá para saber cuándo empezar. Esa conversación la cansa antes del primer ejercicio.\n\nEn casa de Mateo, el trabajo empieza a las 8:30 de lunes a viernes. Nadie discute. A las 8:30 se sienta y abre su cuaderno, igual que se cepilla los dientes por la noche. Es una **rutina**: una acción que se hace a la misma hora cada día y que termina por arrancar casi sola.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'L’heure de départ de Mateo',
            es: 'La hora de inicio de Mateo',
          },
          visual: { kind: 'clock', hour: 8, minute: 30 },
          caption: {
            fr: 'Ton heure peut être différente. Elle t’aide si elle reste la même du lundi au vendredi.',
            es: 'Tu hora puede ser otra. Te ayuda si es la misma de lunes a viernes.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Ce que conseille un guide pour les écoles',
            es: 'Lo que aconseja una guía para las escuelas',
          },
          body: {
            fr: 'En 2018, l’Education Endowment Foundation, un organisme anglais qui étudie ce qui aide les élèves, a publié un guide sur le travail avec les familles. Ce guide conseille d’installer à la maison une routine régulière et de bonnes habitudes de travail.',
            es: 'En 2018, la Education Endowment Foundation, un organismo inglés que estudia qué ayuda a los alumnos, publicó una guía sobre el trabajo con las familias. Esa guía aconseja instalar en casa una rutina regular y buenos hábitos de trabajo.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'À essayer aujourd’hui', es: 'Para probar hoy' },
          body: {
            fr: 'Choisis ton heure de départ avec l’adulte qui t’accompagne. Écris-la sur une feuille et affiche-la près de ta table.',
            es: 'Elige tu hora de inicio con el adulto que te acompaña. Escríbela en una hoja y pégala cerca de tu mesa.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-routine',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces phrases décrit une routine ?',
              es: '¿Cuál de estas frases describe una rutina?',
            },
            options: [
              {
                id: 'fixe',
                text: {
                  fr: 'Je commence à 9 h chaque matin, du lundi au vendredi.',
                  es: 'Empiezo a las 9:00 cada mañana, de lunes a viernes.',
                },
              },
              {
                id: 'jeu',
                text: {
                  fr: 'Je commence quand j’ai fini de jouer.',
                  es: 'Empiezo cuando termino de jugar.',
                },
              },
              {
                id: 'rappel',
                text: {
                  fr: 'Je commence quand un adulte me le rappelle.',
                  es: 'Empiezo cuando un adulto me lo recuerda.',
                },
              },
              {
                id: 'dimanche',
                text: {
                  fr: 'Je travaille surtout le dimanche soir pour rattraper la semaine.',
                  es: 'Trabajo sobre todo el domingo por la noche para ponerme al día.',
                },
              },
            ],
            answer: 'fixe',
            hint: {
              fr: 'Cherche la phrase où le moment ne change pas d’un jour à l’autre.',
              es: 'Busca la frase en la que el momento no cambia de un día a otro.',
            },
            explanation: {
              fr: 'Une routine revient au même moment chaque jour. Dans les autres phrases, l’heure dépend du jeu, d’un rappel ou du retard pris.',
              es: 'Una rutina vuelve a la misma hora cada día. En las otras frases, la hora depende del juego, de un recordatorio o del atraso acumulado.',
            },
          },
        },
      ],
    },
    {
      id: 'seances-courtes',
      title: {
        fr: 'Découper le travail en séances courtes',
        es: 'Dividir el trabajo en sesiones cortas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deux heures de travail sans arrêt, c’est long. Au bout d’un moment, tes yeux lisent encore mais ta tête est ailleurs. Tu peux couper ce temps en plusieurs **séances** courtes séparées par des **pauses**.\n\nUn repère pour commencer : 25 à 30 minutes de travail, puis 5 à 10 minutes de pause. Aucune étude ne fixe ces nombres, c’est un repère pratique. Ajuste-le avec l’adulte qui t’accompagne : une séance plus courte pour une tâche difficile, un peu plus longue pour une lecture qui te plaît.',
            es: 'Dos horas de trabajo sin parar es mucho. Al cabo de un rato, tus ojos siguen leyendo pero tu cabeza está en otra parte. Puedes cortar ese tiempo en varias **sesiones** cortas separadas por **pausas**.\n\nUna referencia para empezar: de 25 a 30 minutos de trabajo y luego de 5 a 10 minutos de pausa. Ningún estudio fija esos números, es una referencia práctica. Ajústala con el adulto que te acompaña: una sesión más corta para una tarea difícil, un poco más larga para una lectura que te gusta.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Découper la matinée de Lina',
            es: 'Dividir la mañana de Lina',
          },
          steps: [
            {
              text: {
                fr: 'Lina a trois tâches : des calculs, une dictée à préparer et une lecture. Elle prévoit une séance de **30 minutes** pour chacune.',
                es: 'Lina tiene tres tareas: unos cálculos, un dictado que preparar y una lectura. Prevé una sesión de **30 minutos** para cada una.',
              },
            },
            {
              text: {
                fr: 'Entre deux séances, elle place une pause de 10 minutes. Trois séances demandent **deux pauses**, pas trois.',
                es: 'Entre dos sesiones pone una pausa de 10 minutos. Tres sesiones piden **dos pausas**, no tres.',
              },
            },
            {
              text: {
                fr: 'Elle additionne : 3 × 30 = 90 minutes de travail et 2 × 10 = 20 minutes de pause. En tout 110 minutes, soit 1 h 50.',
                es: 'Suma: 3 × 30 = 90 minutos de trabajo y 2 × 10 = 20 minutos de pausa. En total 110 minutos, es decir, 1 hora y 50 minutos.',
              },
            },
            {
              text: {
                fr: 'Elle commence à 9 h 00. Elle aura fini à **10 h 50**.',
                es: 'Empieza a las 9:00. Habrá terminado a las **10:50**.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'Heure', es: 'Hora' },
                  { fr: 'Ce que fait Lina', es: 'Lo que hace Lina' },
                ],
                rows: [
                  [
                    { fr: '9 h 00 à 9 h 30', es: '9:00 a 9:30' },
                    { fr: 'Calculs', es: 'Cálculos' },
                  ],
                  [
                    { fr: '9 h 30 à 9 h 40', es: '9:30 a 9:40' },
                    { fr: 'Pause', es: 'Pausa' },
                  ],
                  [
                    { fr: '9 h 40 à 10 h 10', es: '9:40 a 10:10' },
                    { fr: 'Dictée à préparer', es: 'Dictado que preparar' },
                  ],
                  [
                    { fr: '10 h 10 à 10 h 20', es: '10:10 a 10:20' },
                    { fr: 'Pause', es: 'Pausa' },
                  ],
                  [
                    { fr: '10 h 20 à 10 h 50', es: '10:20 a 10:50' },
                    { fr: 'Lecture', es: 'Lectura' },
                  ],
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Une pause où tu bouges',
            es: 'Una pausa en la que te mueves',
          },
          body: {
            fr: 'Pendant la pause, lève-toi. Bois de l’eau, étire-toi, marche, regarde au loin par la fenêtre.\n\nL’Organisation mondiale de la santé recommande aux enfants de bouger en moyenne 60 minutes par jour, assez fort pour que le cœur batte plus vite (recommandations de 2020). Courir dehors ou sauter à la corde pendant une pause t’en rapproche.',
            es: 'Durante la pausa, levántate. Toma agua, estírate, camina, mira a lo lejos por la ventana.\n\nLa Organización Mundial de la Salud recomienda que los niños se muevan en promedio 60 minutos al día, con suficiente fuerza para que el corazón lata más rápido (recomendaciones de 2020). Correr afuera o saltar la cuerda durante una pausa te acerca a esa meta.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-duree-matinee',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Samuel prévoit 4 séances de 25 minutes, avec une pause de 5 minutes entre deux séances. Combien de minutes dure sa matinée ?',
              es: 'Samuel prevé 4 sesiones de 25 minutos, con una pausa de 5 minutos entre dos sesiones. ¿Cuántos minutos dura su mañana?',
            },
            answers: ['115'],
            suffix: 'min',
            hint: {
              fr: 'Compte les pauses : il y en a une entre deux séances, pas après la dernière.',
              es: 'Cuenta las pausas: hay una entre dos sesiones, no después de la última.',
            },
            explanation: {
              fr: '4 × 25 = 100 minutes de travail. Entre 4 séances il y a 3 pauses : 3 × 5 = 15 minutes. 100 + 15 = 115 minutes.',
              es: '4 × 25 = 100 minutos de trabajo. Entre 4 sesiones hay 3 pausas: 3 × 5 = 15 minutos. 100 + 15 = 115 minutos.',
            },
          },
        },
      ],
    },
    {
      id: 'equilibrer-la-semaine',
      title: {
        fr: 'Répartir les matières dans la semaine',
        es: 'Repartir las materias en la semana',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Toutes les matières ne reçoivent pas le même temps. À l’école en France, une semaine de CM2 compte 24 heures de classe. Le français en prend 8 et les mathématiques 5.\n\nÀ la maison, ta semaine n’a pas à durer 24 heures : l’adulte qui t’accompagne en fixe la durée avec toi. Garde les **proportions**. Du français et des mathématiques chaque jour, les autres matières une à trois fois par semaine.',
            es: 'No todas las materias reciben el mismo tiempo. En la escuela en Francia, una semana de CM2 tiene 24 horas de clase. El francés ocupa 8 y las matemáticas 5.\n\nEn casa, tu semana no tiene que durar 24 horas: el adulto que te acompaña decide contigo cuánto dura. Conserva las **proporciones**. Francés y matemáticas cada día, y las otras materias de una a tres veces por semana.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les 24 heures d’une semaine de CM2 à l’école',
            es: 'Las 24 horas de una semana de CM2 en la escuela',
          },
          visual: {
            kind: 'bars',
            unit: { fr: 'heures par semaine', es: 'horas por semana' },
            data: [
              { label: { fr: 'Français', es: 'Francés' }, value: 8 },
              { label: { fr: 'Maths', es: 'Matem.' }, value: 5 },
              { label: { fr: 'Sport', es: 'Deporte' }, value: 3 },
              { label: { fr: 'Hist.-géo', es: 'Hist.-geo' }, value: 2.5 },
              { label: { fr: 'Sciences', es: 'Ciencias' }, value: 2 },
              { label: { fr: 'Arts', es: 'Artes' }, value: 2 },
              { label: { fr: 'Langue', es: 'Idioma' }, value: 1.5 },
            ],
          },
          caption: {
            fr: 'Horaires de l’école en France, fixés en 2015. L’histoire-géographie compte aussi l’enseignement moral et civique. C’est un repère, pas un total à atteindre à la maison.',
            es: 'Horarios de la escuela en Francia, fijados en 2015. Historia-geografía incluye también la enseñanza moral y cívica. Es una referencia, no un total que alcanzar en casa.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Construis ta semaine', es: 'Construye tu semana' },
          lab: { id: 'timetable' },
          caption: {
            fr: 'Place les matières dans les cases du lundi au vendredi, puis regarde le total de chacune.',
            es: 'Coloca las materias en las casillas de lunes a viernes y luego mira el total de cada una.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège du vendredi', es: 'La trampa del viernes' },
          body: {
            fr: 'Garder pour le vendredi tout ce qui te plaît le moins rend cette journée très lourde. Une matière laissée de côté quatre jours est aussi plus dure à reprendre. Place-la plutôt en petits morceaux dans la semaine.',
            es: 'Dejar para el viernes todo lo que menos te gusta vuelve ese día muy pesado. Una materia abandonada cuatro días también cuesta más retomarla. Colócala mejor en trozos pequeños a lo largo de la semana.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-24-heures',
            kind: 'truefalse',
            prompt: {
              fr: 'À la maison, une semaine de CM2 dure obligatoirement 24 heures, comme à l’école.',
              es: 'En casa, una semana de CM2 dura obligatoriamente 24 horas, como en la escuela.',
            },
            answer: false,
            hint: {
              fr: 'Relis ce que montrent les barres : un total à atteindre ou des proportions ?',
              es: 'Vuelve a leer lo que muestran las barras: ¿un total que alcanzar o unas proporciones?',
            },
            explanation: {
              fr: 'Faux. Les 24 heures sont l’horaire de l’école. À la maison, tu gardes les proportions : plus de français et de mathématiques que du reste.',
              es: 'Falso. Las 24 horas son el horario de la escuela. En casa conservas las proporciones: más francés y matemáticas que lo demás.',
            },
          },
        },
      ],
    },
    {
      id: 'coin-et-affaires',
      title: {
        fr: 'Préparer ton coin et tes affaires',
        es: 'Preparar tu rincón y tus útiles',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Minh cherche sa règle, puis son cahier de brouillon, puis un crayon taillé. Quand tout est enfin là, dix minutes sont passées et son envie de commencer aussi.\n\nUn **coin de travail** est l’endroit où tu t’installes toujours pour travailler : une table, une chaise, de la lumière. Un bout de la table de la cuisine convient, s’il reste dégagé pendant ta séance.',
            es: 'Minh busca su regla, luego su cuaderno de borrador, luego un lápiz con punta. Cuando por fin está todo, pasaron diez minutos y también sus ganas de empezar.\n\nUn **rincón de trabajo** es el lugar donde siempre te instalas para trabajar: una mesa, una silla, luz. Una parte de la mesa de la cocina sirve, si queda despejada durante tu sesión.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Préparer la séance de demain en quatre gestes',
            es: 'Preparar la sesión de mañana en cuatro gestos',
          },
          steps: [
            {
              text: {
                fr: 'La veille, lis ton plan du lendemain : quelles matières, quelles pages.',
                es: 'La víspera, lee tu plan del día siguiente: qué materias, qué páginas.',
              },
            },
            {
              text: {
                fr: 'Pose sur ta table ce que le plan demande : cahiers, livre, règle, brouillon.',
                es: 'Pon sobre tu mesa lo que pide el plan: cuadernos, libro, regla, borrador.',
              },
            },
            {
              text: {
                fr: 'Ouvre ta trousse et vérifie : un crayon taillé, une gomme, un stylo qui écrit.',
                es: 'Abre tu estuche y revisa: un lápiz con punta, una goma de borrar, un bolígrafo que escriba.',
              },
            },
            {
              text: {
                fr: 'Éloigne ce qui distrait : jouets, tablette, téléphone. Demain, tu n’auras plus qu’à t’asseoir.',
                es: 'Aleja lo que distrae: juguetes, tableta, celular. Mañana solo tendrás que sentarte.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Moins de distractions, plus d’attention',
            es: 'Menos distracciones, más atención',
          },
          body: {
            fr: 'En France, le Conseil scientifique de l’éducation nationale range la réduction des distractions parmi les gestes qui aident à rester attentif. Un téléphone qui vibre ou une télévision allumée tirent ton attention ailleurs. Pendant la séance, ils peuvent attendre dans une autre pièce.',
            es: 'En Francia, el Consejo Científico de la Educación Nacional cuenta la reducción de las distracciones entre los gestos que ayudan a mantener la atención. Un celular que vibra o un televisor encendido se llevan tu atención a otra parte. Durante la sesión pueden esperar en otra habitación.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-affaires-geometrie',
            kind: 'multi',
            prompt: {
              fr: 'Demain matin, Sofía a une séance de géométrie. Que pose-t-elle sur sa table la veille ?',
              es: 'Mañana por la mañana, Sofía tiene una sesión de geometría. ¿Qué pone sobre su mesa la víspera?',
            },
            options: [
              {
                id: 'regle',
                text: {
                  fr: 'Sa règle et son compas',
                  es: 'Su regla y su compás',
                },
              },
              {
                id: 'cahier',
                text: {
                  fr: 'Son cahier de mathématiques',
                  es: 'Su cuaderno de matemáticas',
                },
              },
              {
                id: 'crayon',
                text: { fr: 'Un crayon taillé', es: 'Un lápiz con punta' },
              },
              {
                id: 'console',
                text: {
                  fr: 'Sa console de jeux',
                  es: 'Su consola de videojuegos',
                },
              },
              {
                id: 'telecommande',
                text: {
                  fr: 'La télécommande de la télévision',
                  es: 'El control remoto del televisor',
                },
              },
            ],
            answers: ['regle', 'cahier', 'crayon'],
            hint: {
              fr: 'Garde ce qui sert à tracer et à écrire. Écarte ce qui distrait.',
              es: 'Quédate con lo que sirve para trazar y escribir. Aparta lo que distrae.',
            },
            explanation: {
              fr: 'La règle, le compas, le cahier et le crayon servent à la séance. La console et la télécommande tirent l’attention ailleurs : elles restent dans une autre pièce.',
              es: 'La regla, el compás, el cuaderno y el lápiz sirven para la sesión. La consola y el control remoto se llevan la atención a otra parte: se quedan en otra habitación.',
            },
          },
        },
      ],
    },
    {
      id: 'par-quoi-commencer',
      title: {
        fr: 'Décider par quoi commencer',
        es: 'Decidir por dónde empezar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Devant trois tâches, on a souvent envie de commencer par la plus agréable et de repousser la plus dure. En fin de matinée, la tâche difficile attend toujours, et toi, tu es fatigué.\n\nEssaie cet ordre. D’abord cinq minutes pour revoir ce que tu as appris la veille. Ensuite la tâche qui te demande le plus d’effort, pendant que tu es en forme. Pour finir, une tâche plus légère.',
            es: 'Frente a tres tareas, muchas veces dan ganas de empezar por la más agradable y dejar la más dura para después. Al final de la mañana, la tarea difícil sigue esperando y tú estás cansado.\n\nPrueba este orden. Primero cinco minutos para repasar lo que aprendiste la víspera. Luego la tarea que te pide más esfuerzo, mientras estás en forma. Para terminar, una tarea más ligera.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Commencer par revoir la veille',
            es: 'Empezar repasando la víspera',
          },
          body: {
            fr: 'En 2012, le chercheur américain Barak Rosenshine a réuni dix principes d’enseignement appuyés sur la recherche. Il note que les enseignants les plus efficaces commencent leurs leçons par cinq à huit minutes de révision de ce qui a été appris avant.\n\nLe reste de l’ordre proposé ici (le plus difficile d’abord, le plus léger à la fin) est un conseil pratique.',
            es: 'En 2012, el investigador estadounidense Barak Rosenshine reunió diez principios de enseñanza apoyados en la investigación. Señala que los docentes más eficaces empiezan sus lecciones con cinco a ocho minutos de repaso de lo aprendido antes.\n\nEl resto del orden propuesto aquí (lo más difícil primero, lo más ligero al final) es un consejo práctico.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le plan de Youssef pour mardi matin',
            es: 'El plan de Youssef para el martes por la mañana',
          },
          steps: [
            {
              text: {
                fr: 'Youssef écrit ses tâches : une leçon de sciences à apprendre, un problème de mathématiques, dix minutes de lecture.',
                es: 'Youssef escribe sus tareas: una lección de ciencias que aprender, un problema de matemáticas, diez minutos de lectura.',
              },
            },
            {
              text: {
                fr: 'Il se demande laquelle lui coûte le plus d’effort. Pour lui, c’est le problème.',
                es: 'Se pregunta cuál le cuesta más esfuerzo. Para él, es el problema.',
              },
            },
            {
              text: {
                fr: 'Il numérote son plan : 1. revoir la leçon d’hier, 2. le problème, 3. la leçon de sciences, 4. la lecture.',
                es: 'Numera su plan: 1. repasar la lección de ayer, 2. el problema, 3. la lección de ciencias, 4. la lectura.',
              },
            },
            {
              text: {
                fr: 'À la fin, il coche chaque ligne et il dit à voix haute une chose qu’il a apprise ce matin.',
                es: 'Al final marca cada línea y dice en voz alta una cosa que aprendió esta mañana.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cinq-minutes',
            kind: 'choice',
            prompt: {
              fr: 'À quoi servent les cinq premières minutes de la séance ?',
              es: '¿Para qué sirven los cinco primeros minutos de la sesión?',
            },
            options: [
              {
                id: 'revoir',
                text: {
                  fr: 'À revoir ce que j’ai appris hier',
                  es: 'Para repasar lo que aprendí ayer',
                },
              },
              {
                id: 'dur',
                text: {
                  fr: 'À faire tout de suite la tâche la plus dure',
                  es: 'Para hacer enseguida la tarea más dura',
                },
              },
              {
                id: 'pause',
                text: {
                  fr: 'À faire une première pause',
                  es: 'Para hacer una primera pausa',
                },
              },
            ],
            answer: 'revoir',
            hint: {
              fr: 'Pense à ce que font les enseignants décrits par Rosenshine.',
              es: 'Piensa en lo que hacen los docentes que describe Rosenshine.',
            },
            explanation: {
              fr: 'La séance commence par une courte révision de la veille. La tâche la plus difficile vient juste après.',
              es: 'La sesión empieza con un repaso corto de la víspera. La tarea más difícil viene justo después.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une **routine**, c’est commencer à la même heure chaque jour : tu n’as plus à décider quand t’y mettre.',
      es: 'Una **rutina** es empezar a la misma hora cada día: ya no tienes que decidir cuándo ponerte a trabajar.',
    },
    {
      fr: 'Travaille par **séances courtes** séparées par des pauses où tu te lèves et tu bouges.',
      es: 'Trabaja en **sesiones cortas** separadas por pausas en las que te levantas y te mueves.',
    },
    {
      fr: 'Du français et des mathématiques **chaque jour** ; les autres matières réparties dans la semaine.',
      es: 'Francés y matemáticas **cada día**; las otras materias repartidas en la semana.',
    },
    {
      fr: 'La veille, prépare ton coin et tes affaires, et éloigne ce qui distrait.',
      es: 'La víspera, prepara tu rincón y tus útiles, y aleja lo que distrae.',
    },
    {
      fr: 'Commence par revoir la veille, puis fais la tâche la plus difficile pendant que tu es en forme.',
      es: 'Empieza repasando la víspera y luego haz la tarea más difícil mientras estás en forma.',
    },
  ],
  terms: [
    {
      term: { fr: 'routine', es: 'rutina' },
      definition: {
        fr: 'Une action faite au même moment chaque jour, qui devient une habitude.',
        es: 'Una acción que se hace a la misma hora cada día y que se vuelve un hábito.',
      },
    },
    {
      term: { fr: 'séance', es: 'sesión' },
      definition: {
        fr: 'Un moment de travail sans interruption, avec un début et une fin prévus.',
        es: 'Un momento de trabajo sin interrupción, con un principio y un final previstos.',
      },
    },
    {
      term: { fr: 'pause', es: 'pausa' },
      definition: {
        fr: 'Quelques minutes entre deux séances pour se lever, boire et bouger.',
        es: 'Unos minutos entre dos sesiones para levantarse, tomar agua y moverse.',
      },
    },
    {
      term: { fr: 'emploi du temps', es: 'horario' },
      definition: {
        fr: 'Le tableau qui dit quelle matière tu travailles, quel jour et à quelle heure.',
        es: 'El cuadro que dice qué materia trabajas, qué día y a qué hora.',
      },
    },
    {
      term: { fr: 'coin de travail', es: 'rincón de trabajo' },
      definition: {
        fr: 'L’endroit où tu t’installes toujours pour travailler, avec tes affaires à portée de main.',
        es: 'El lugar donde siempre te instalas para trabajar, con tus útiles a la mano.',
      },
    },
  ],
  practice: [
    {
      id: 'reconnaitre-routine',
      kind: 'choice',
      prompt: {
        fr: 'Qui a une routine de travail ?',
        es: '¿Quién tiene una rutina de trabajo?',
      },
      options: [
        {
          id: 'ines',
          text: {
            fr: 'Inès, qui s’installe à 9 h tous les matins de la semaine.',
            es: 'Inès, que se instala a las 9:00 todas las mañanas de la semana.',
          },
        },
        {
          id: 'diego',
          text: {
            fr: 'Diego, qui travaille tard le soir quand il a pris du retard.',
            es: 'Diego, que trabaja tarde por la noche cuando se atrasó.',
          },
        },
        {
          id: 'valeria',
          text: {
            fr: 'Valeria, qui attend d’avoir envie pour commencer.',
            es: 'Valeria, que espera a tener ganas para empezar.',
          },
        },
      ],
      answer: 'ines',
      hint: {
        fr: 'Une routine revient au même moment, jour après jour.',
        es: 'Una rutina vuelve a la misma hora, día tras día.',
      },
      explanation: {
        fr: 'Inès commence à la même heure chaque matin. Diego et Valeria commencent à des moments qui changent selon le retard ou l’envie.',
        es: 'Inès empieza a la misma hora cada mañana. Diego y Valeria empiezan en momentos que cambian según el atraso o las ganas.',
      },
    },
    {
      id: 'pause-utile',
      kind: 'truefalse',
      prompt: {
        fr: 'Une pause entre deux séances est du temps perdu.',
        es: 'Una pausa entre dos sesiones es tiempo perdido.',
      },
      answer: false,
      hint: {
        fr: 'Pense à ton attention après un long moment sans t’arrêter.',
        es: 'Piensa en tu atención después de mucho rato sin parar.',
      },
      explanation: {
        fr: 'Faux. Pendant la pause tu te lèves et tu bouges, puis tu repars attentif pour la séance suivante.',
        es: 'Falso. Durante la pausa te levantas y te mueves, y luego vuelves atento a la sesión siguiente.',
      },
    },
    {
      id: 'classer-distractions',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque élément dans la bonne boîte.',
        es: 'Coloca cada elemento en la caja correcta.',
      },
      categories: [
        {
          id: 'aide',
          label: { fr: 'Aide à rester attentif', es: 'Ayuda a estar atento' },
        },
        {
          id: 'distrait',
          label: {
            fr: 'Tire l’attention ailleurs',
            es: 'Se lleva la atención a otra parte',
          },
        },
      ],
      items: [
        {
          id: 'table',
          text: { fr: 'Une table dégagée', es: 'Una mesa despejada' },
          category: 'aide',
        },
        {
          id: 'telephone',
          text: {
            fr: 'Un téléphone qui vibre à côté du cahier',
            es: 'Un celular que vibra al lado del cuaderno',
          },
          category: 'distrait',
        },
        {
          id: 'affaires',
          text: {
            fr: 'Les affaires prêtes depuis la veille',
            es: 'Los útiles listos desde la víspera',
          },
          category: 'aide',
        },
        {
          id: 'television',
          text: {
            fr: 'La télévision allumée dans la pièce',
            es: 'El televisor encendido en la habitación',
          },
          category: 'distrait',
        },
        {
          id: 'plan',
          text: {
            fr: 'Un plan écrit de la séance',
            es: 'Un plan escrito de la sesión',
          },
          category: 'aide',
        },
        {
          id: 'tablette',
          text: {
            fr: 'Une tablette qui affiche des notifications',
            es: 'Una tableta que muestra notificaciones',
          },
          category: 'distrait',
        },
      ],
      hint: {
        fr: 'Demande-toi si l’objet sert à la séance ou s’il t’appelle vers autre chose.',
        es: 'Pregúntate si el objeto sirve para la sesión o si te llama hacia otra cosa.',
      },
      explanation: {
        fr: 'La table dégagée, les affaires prêtes et le plan te laissent penser à ton travail. Le téléphone, la télévision et les notifications t’appellent ailleurs.',
        es: 'La mesa despejada, los útiles listos y el plan te dejan pensar en tu trabajo. El celular, el televisor y las notificaciones te llaman hacia otra parte.',
      },
    },
    {
      id: 'ordre-preparation',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre ce que fait Minh, de la veille jusqu’au travail.',
        es: 'Ordena lo que hace Minh, desde la víspera hasta el trabajo.',
      },
      items: [
        {
          id: 'plan',
          text: {
            fr: 'La veille au soir, il lit son plan du lendemain.',
            es: 'La víspera por la noche, lee su plan del día siguiente.',
          },
        },
        {
          id: 'table',
          text: {
            fr: 'Puis il pose sur la table ce que le plan demande.',
            es: 'Luego pone sobre la mesa lo que pide el plan.',
          },
        },
        {
          id: 'heure',
          text: {
            fr: 'Le matin, il s’assoit à l’heure prévue.',
            es: 'Por la mañana, se sienta a la hora prevista.',
          },
        },
        {
          id: 'revision',
          text: {
            fr: 'Il revoit cinq minutes la leçon d’hier.',
            es: 'Repasa cinco minutos la lección de ayer.',
          },
        },
        {
          id: 'difficile',
          text: {
            fr: 'Il passe à la tâche la plus difficile.',
            es: 'Pasa a la tarea más difícil.',
          },
        },
      ],
      hint: {
        fr: 'Commence par ce qui se fait la veille. Le matin, la révision vient avant la tâche difficile.',
        es: 'Empieza por lo que se hace la víspera. Por la mañana, el repaso va antes de la tarea difícil.',
      },
      explanation: {
        fr: 'Le plan dit quoi préparer, donc il se lit en premier. Le matin, Minh s’assoit à l’heure, revoit la veille, puis fait le plus difficile.',
        es: 'El plan dice qué preparar, así que se lee primero. Por la mañana, Minh se sienta a la hora, repasa la víspera y luego hace lo más difícil.',
      },
    },
    {
      id: 'calcul-matinee',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Awa prévoit 3 séances de 25 minutes, avec une pause de 10 minutes entre deux séances. Combien de minutes dure sa matinée ?',
        es: 'Awa prevé 3 sesiones de 25 minutos, con una pausa de 10 minutos entre dos sesiones. ¿Cuántos minutos dura su mañana?',
      },
      answers: ['95'],
      suffix: 'min',
      hint: {
        fr: 'Entre trois séances, combien y a-t-il de pauses ?',
        es: 'Entre tres sesiones, ¿cuántas pausas hay?',
      },
      explanation: {
        fr: '3 × 25 = 75 minutes de travail. Entre 3 séances il y a 2 pauses : 2 × 10 = 20 minutes. 75 + 20 = 95 minutes.',
        es: '3 × 25 = 75 minutos de trabajo. Entre 3 sesiones hay 2 pausas: 2 × 10 = 20 minutos. 75 + 20 = 95 minutos.',
      },
    },
    {
      id: 'moments-seance',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque moment de la séance à ce que tu y fais.',
        es: 'Une cada momento de la sesión con lo que haces en él.',
      },
      pairs: [
        {
          id: 'debut',
          left: {
            fr: 'Les cinq premières minutes',
            es: 'Los cinco primeros minutos',
          },
          right: {
            fr: 'Revoir la leçon d’hier',
            es: 'Repasar la lección de ayer',
          },
        },
        {
          id: 'forme',
          left: {
            fr: 'Juste après, en pleine forme',
            es: 'Justo después, en plena forma',
          },
          right: {
            fr: 'La tâche la plus difficile',
            es: 'La tarea más difícil',
          },
        },
        {
          id: 'entre',
          left: { fr: 'Entre deux séances', es: 'Entre dos sesiones' },
          right: {
            fr: 'Se lever, boire, bouger',
            es: 'Levantarse, tomar agua, moverse',
          },
        },
        {
          id: 'fin',
          left: { fr: 'La dernière minute', es: 'El último minuto' },
          right: {
            fr: 'Cocher ce qui est fait',
            es: 'Marcar lo que está hecho',
          },
        },
      ],
      hint: {
        fr: 'Suis l’ordre de la séance : révision, effort, pause, bilan.',
        es: 'Sigue el orden de la sesión: repaso, esfuerzo, pausa, balance.',
      },
      explanation: {
        fr: 'La séance s’ouvre sur la révision de la veille, continue avec le plus difficile, laisse une pause pour bouger et se termine quand tu coches ta liste.',
        es: 'La sesión se abre con el repaso de la víspera, sigue con lo más difícil, deja una pausa para moverse y termina cuando marcas tu lista.',
      },
    },
    {
      id: 'texte-a-trous',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le résumé.',
        es: 'Completa el resumen.',
      },
      text: {
        fr: 'Je commence chaque jour à la même {1}. Je travaille par séances {2}. Entre deux séances, je fais une {3}.',
        es: 'Empiezo cada día a la misma {1}. Trabajo en sesiones {2}. Entre dos sesiones hago una {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'page', es: 'página' },
            { fr: 'heure', es: 'hora' },
            { fr: 'vitesse', es: 'velocidad' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'courtes', es: 'cortas' },
            { fr: 'interminables', es: 'interminables' },
            { fr: 'rares', es: 'escasas' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'dictée', es: 'dictado' },
            { fr: 'colère', es: 'rabieta' },
            { fr: 'pause', es: 'pausa' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Retrouve les trois idées : la routine, la durée des séances, ce qui les sépare.',
        es: 'Recuerda las tres ideas: la rutina, la duración de las sesiones y lo que las separa.',
      },
      explanation: {
        fr: 'La routine fixe l’heure. Les séances sont courtes. Une pause les sépare.',
        es: 'La rutina fija la hora. Las sesiones son cortas. Una pausa las separa.',
      },
    },
    {
      id: 'preparer-affaires',
      kind: 'multi',
      prompt: {
        fr: 'Demain, Kofi a une dictée puis des calculs. Que pose-t-il sur sa table la veille ?',
        es: 'Mañana, Kofi tiene un dictado y luego unos cálculos. ¿Qué pone sobre su mesa la víspera?',
      },
      options: [
        {
          id: 'francais',
          text: {
            fr: 'Son cahier de français',
            es: 'Su cuaderno de francés',
          },
        },
        {
          id: 'maths',
          text: {
            fr: 'Son cahier de mathématiques',
            es: 'Su cuaderno de matemáticas',
          },
        },
        {
          id: 'stylo',
          text: {
            fr: 'Un stylo qui écrit et un crayon taillé',
            es: 'Un bolígrafo que escriba y un lápiz con punta',
          },
        },
        {
          id: 'cartes',
          text: {
            fr: 'Ses cartes à collectionner',
            es: 'Sus cartas coleccionables',
          },
        },
        {
          id: 'telephone',
          text: {
            fr: 'Le téléphone de sa sœur',
            es: 'El celular de su hermana',
          },
        },
      ],
      answers: ['francais', 'maths', 'stylo'],
      hint: {
        fr: 'Relis les deux tâches de demain et demande-toi ce que chacune utilise.',
        es: 'Vuelve a leer las dos tareas de mañana y pregúntate qué usa cada una.',
      },
      explanation: {
        fr: 'La dictée demande le cahier de français, les calculs le cahier de mathématiques, et les deux de quoi écrire. Les cartes et le téléphone distraient.',
        es: 'El dictado pide el cuaderno de francés, los cálculos el de matemáticas, y los dos algo con que escribir. Las cartas y el celular distraen.',
      },
    },
    {
      id: 'quelle-tache-d-abord',
      kind: 'choice',
      prompt: {
        fr: 'Il est 9 h et Inès est en forme. Elle a revu la leçon d’hier. Il lui reste un problème de mathématiques qui lui résiste, une carte à colorier et dix minutes de lecture. Par quoi continue-t-elle ?',
        es: 'Son las 9:00 e Inès está en forma. Ya repasó la lección de ayer. Le quedan un problema de matemáticas que se le resiste, un mapa para colorear y diez minutos de lectura. ¿Con qué sigue?',
      },
      options: [
        {
          id: 'probleme',
          text: {
            fr: 'Le problème de mathématiques',
            es: 'El problema de matemáticas',
          },
        },
        {
          id: 'carte',
          text: { fr: 'La carte à colorier', es: 'El mapa para colorear' },
        },
        {
          id: 'lecture',
          text: { fr: 'La lecture', es: 'La lectura' },
        },
        {
          id: 'egal',
          text: {
            fr: 'Peu importe, l’ordre ne change rien.',
            es: 'Da igual, el orden no cambia nada.',
          },
        },
      ],
      answer: 'probleme',
      hint: {
        fr: 'Quelle tâche lui demande le plus d’effort ?',
        es: '¿Qué tarea le pide más esfuerzo?',
      },
      explanation: {
        fr: 'Le problème lui résiste : c’est la tâche qui demande le plus d’effort. Elle la fait pendant qu’elle est en forme et garde le coloriage et la lecture pour la suite.',
        es: 'El problema se le resiste: es la tarea que pide más esfuerzo. La hace mientras está en forma y deja el mapa y la lectura para después.',
      },
    },
    {
      id: 'heure-de-fin',
      kind: 'choice',
      prompt: {
        fr: 'Youssef commence à 8 h 30. Il fait 3 séances de 30 minutes et 2 pauses de 10 minutes. À quelle heure a-t-il fini ?',
        es: 'Youssef empieza a las 8:30. Hace 3 sesiones de 30 minutos y 2 pausas de 10 minutos. ¿A qué hora termina?',
      },
      options: [
        { id: 'a', text: { fr: '10 h 00', es: '10:00' } },
        { id: 'b', text: { fr: '10 h 10', es: '10:10' } },
        { id: 'c', text: { fr: '10 h 20', es: '10:20' } },
        { id: 'd', text: { fr: '10 h 30', es: '10:30' } },
      ],
      answer: 'c',
      hint: {
        fr: 'Additionne d’abord toutes les minutes, puis ajoute-les à 8 h 30.',
        es: 'Suma primero todos los minutos y luego añádelos a las 8:30.',
      },
      explanation: {
        fr: '3 × 30 = 90 minutes de travail et 2 × 10 = 20 minutes de pause : 110 minutes, soit 1 h 50. 8 h 30 + 1 h 50 = 10 h 20.',
        es: '3 × 30 = 90 minutos de trabajo y 2 × 10 = 20 minutos de pausa: 110 minutos, es decir, 1 hora y 50 minutos. 8:30 + 1:50 = 10:20.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-routine',
      kind: 'choice',
      prompt: {
        fr: 'Mateo commence à 8 h 30 tous les jours. Qu’est-ce que cette habitude lui évite ?',
        es: 'Mateo empieza a las 8:30 todos los días. ¿Qué le evita ese hábito?',
      },
      options: [
        {
          id: 'decider',
          text: {
            fr: 'De décider chaque matin quand s’y mettre',
            es: 'Decidir cada mañana cuándo ponerse a trabajar',
          },
        },
        {
          id: 'pauses',
          text: { fr: 'De faire des pauses', es: 'Hacer pausas' },
        },
        {
          id: 'affaires',
          text: {
            fr: 'De préparer ses affaires',
            es: 'Preparar sus útiles',
          },
        },
        {
          id: 'maths',
          text: {
            fr: 'De travailler les mathématiques',
            es: 'Trabajar las matemáticas',
          },
        },
      ],
      answer: 'decider',
      explanation: {
        fr: 'Avec une heure fixe, la question « quand est-ce que je commence ? » ne se pose plus. Les pauses, les affaires et les mathématiques restent au programme.',
        es: 'Con una hora fija, la pregunta « ¿cuándo empiezo? » ya no se plantea. Las pausas, los útiles y las matemáticas siguen en el programa.',
      },
    },
    {
      id: 'quiz-heures-variables',
      kind: 'truefalse',
      prompt: {
        fr: 'Changer d’heure de travail tous les jours aide à installer une habitude.',
        es: 'Cambiar de hora de trabajo todos los días ayuda a instalar un hábito.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Une habitude s’installe quand l’action revient au même moment, jour après jour.',
        es: 'Falso. Un hábito se instala cuando la acción vuelve a la misma hora, día tras día.',
      },
    },
    {
      id: 'quiz-duree',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Lina fait 4 séances de 30 minutes, avec une pause de 10 minutes entre deux séances. Combien de minutes dure sa matinée ?',
        es: 'Lina hace 4 sesiones de 30 minutos, con una pausa de 10 minutos entre dos sesiones. ¿Cuántos minutos dura su mañana?',
      },
      answers: ['150'],
      suffix: 'min',
      explanation: {
        fr: '4 × 30 = 120 minutes de travail. Entre 4 séances il y a 3 pauses : 3 × 10 = 30 minutes. 120 + 30 = 150 minutes.',
        es: '4 × 30 = 120 minutos de trabajo. Entre 4 sesiones hay 3 pausas: 3 × 10 = 30 minutos. 120 + 30 = 150 minutos.',
      },
    },
    {
      id: 'quiz-pauses',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque idée de pause dans la bonne boîte.',
        es: 'Coloca cada idea de pausa en la caja correcta.',
      },
      categories: [
        {
          id: 'courte',
          label: {
            fr: 'Pause courte où tu bouges',
            es: 'Pausa corta en la que te mueves',
          },
        },
        {
          id: 'longue',
          label: {
            fr: 'Pause difficile à arrêter',
            es: 'Pausa difícil de detener',
          },
        },
      ],
      items: [
        {
          id: 'eau',
          text: { fr: 'Boire un verre d’eau', es: 'Tomar un vaso de agua' },
          category: 'courte',
        },
        {
          id: 'dessin-anime',
          text: {
            fr: 'Lancer un dessin animé',
            es: 'Poner unos dibujos animados',
          },
          category: 'longue',
        },
        {
          id: 'sauts',
          text: {
            fr: 'Faire quelques sauts dehors',
            es: 'Dar unos saltos afuera',
          },
          category: 'courte',
        },
        {
          id: 'jeu-video',
          text: {
            fr: 'Commencer une partie de jeu vidéo',
            es: 'Empezar una partida de videojuego',
          },
          category: 'longue',
        },
        {
          id: 'fenetre',
          text: {
            fr: 'S’étirer et regarder par la fenêtre',
            es: 'Estirarse y mirar por la ventana',
          },
          category: 'courte',
        },
      ],
      explanation: {
        fr: 'Boire, sauter et s’étirer durent quelques minutes et te font bouger. Un dessin animé ou une partie de jeu vidéo durent plus longtemps que la pause prévue.',
        es: 'Tomar agua, saltar y estirarse duran unos minutos y te hacen mover. Unos dibujos animados o una partida de videojuego duran más que la pausa prevista.',
      },
    },
    {
      id: 'quiz-chaque-jour',
      kind: 'choice',
      prompt: {
        fr: 'Tu construis ta semaine. Quelles matières places-tu chaque jour ?',
        es: 'Estás construyendo tu semana. ¿Qué materias pones cada día?',
      },
      options: [
        {
          id: 'fm',
          text: {
            fr: 'Le français et les mathématiques',
            es: 'El francés y las matemáticas',
          },
        },
        {
          id: 'as',
          text: { fr: 'Les arts et le sport', es: 'Las artes y el deporte' },
        },
        {
          id: 'sh',
          text: {
            fr: 'Les sciences et l’histoire',
            es: 'Las ciencias y la historia',
          },
        },
        {
          id: 'une',
          text: {
            fr: 'Une seule matière différente par jour',
            es: 'Una sola materia distinta por día',
          },
        },
      ],
      answer: 'fm',
      explanation: {
        fr: 'À l’école, le français et les mathématiques prennent 13 des 24 heures de la semaine. À la maison, ils reviennent chaque jour.',
        es: 'En la escuela, el francés y las matemáticas ocupan 13 de las 24 horas de la semana. En casa vuelven cada día.',
      },
    },
    {
      id: 'quiz-coin',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce qui fait un bon coin de travail ?',
        es: '¿Qué hace que un rincón de trabajo sea bueno?',
      },
      options: [
        {
          id: 'table',
          text: { fr: 'Une table dégagée', es: 'Una mesa despejada' },
        },
        {
          id: 'lumiere',
          text: { fr: 'De la lumière', es: 'Luz' },
        },
        {
          id: 'affaires',
          text: {
            fr: 'Les affaires de la séance à portée de main',
            es: 'Los útiles de la sesión a la mano',
          },
        },
        {
          id: 'tele',
          text: {
            fr: 'La télévision allumée en fond',
            es: 'El televisor encendido de fondo',
          },
        },
        {
          id: 'telephone',
          text: {
            fr: 'Un téléphone posé à côté du cahier',
            es: 'Un celular puesto al lado del cuaderno',
          },
        },
      ],
      answers: ['table', 'lumiere', 'affaires'],
      explanation: {
        fr: 'Une table dégagée, de la lumière et les affaires prêtes te laissent travailler. La télévision et le téléphone tirent ton attention ailleurs.',
        es: 'Una mesa despejada, luz y los útiles listos te dejan trabajar. El televisor y el celular se llevan tu atención a otra parte.',
      },
    },
    {
      id: 'quiz-ordre-seance',
      kind: 'order',
      prompt: {
        fr: 'Remets la séance dans l’ordre conseillé.',
        es: 'Pon la sesión en el orden aconsejado.',
      },
      items: [
        {
          id: 'revoir',
          text: {
            fr: 'Revoir cinq minutes la leçon d’hier',
            es: 'Repasar cinco minutos la lección de ayer',
          },
        },
        {
          id: 'difficile',
          text: {
            fr: 'Faire la tâche la plus difficile',
            es: 'Hacer la tarea más difícil',
          },
        },
        {
          id: 'pause',
          text: { fr: 'Faire une pause', es: 'Hacer una pausa' },
        },
        {
          id: 'legere',
          text: {
            fr: 'Faire une tâche plus légère',
            es: 'Hacer una tarea más ligera',
          },
        },
        {
          id: 'cocher',
          text: {
            fr: 'Cocher la liste et dire ce que j’ai appris',
            es: 'Marcar la lista y decir lo que aprendí',
          },
        },
      ],
      explanation: {
        fr: 'La révision ouvre la séance. Le plus difficile vient quand tu es en forme, la pause te relance, le plus léger passe en dernier, et tu finis en cochant ta liste.',
        es: 'El repaso abre la sesión. Lo más difícil va cuando estás en forma, la pausa te relanza, lo más ligero pasa al final y terminas marcando tu lista.',
      },
    },
  ],
  flashcards: [
    {
      id: 'routine',
      front: {
        fr: 'Qu’est-ce qu’une routine de travail ?',
        es: '¿Qué es una rutina de trabajo?',
      },
      back: {
        fr: 'Commencer à la même heure chaque jour, sans avoir à le décider.',
        es: 'Empezar a la misma hora cada día, sin tener que decidirlo.',
      },
    },
    {
      id: 'duree-seance',
      front: {
        fr: 'Quel repère de durée pour une séance et sa pause ?',
        es: '¿Qué duración de referencia para una sesión y su pausa?',
      },
      back: {
        fr: '25 à 30 minutes de travail, puis 5 à 10 minutes de pause. Un repère à ajuster.',
        es: 'De 25 a 30 minutos de trabajo y luego de 5 a 10 minutos de pausa. Una referencia que se ajusta.',
      },
    },
    {
      id: 'bonne-pause',
      front: {
        fr: 'Que fais-tu pendant une pause ?',
        es: '¿Qué haces durante una pausa?',
      },
      back: {
        fr: 'Je me lève, je bois de l’eau, je bouge, je regarde au loin.',
        es: 'Me levanto, tomo agua, me muevo, miro a lo lejos.',
      },
    },
    {
      id: 'chaque-jour',
      front: {
        fr: 'Quelles matières reviennent chaque jour dans ta semaine ?',
        es: '¿Qué materias vuelven cada día en tu semana?',
      },
      back: {
        fr: 'Le français et les mathématiques.',
        es: 'El francés y las matemáticas.',
      },
    },
    {
      id: 'la-veille',
      front: {
        fr: 'Que prépares-tu la veille d’une séance ?',
        es: '¿Qué preparas la víspera de una sesión?',
      },
      back: {
        fr: 'Je lis mon plan, je pose mes affaires sur la table et j’éloigne ce qui distrait.',
        es: 'Leo mi plan, pongo mis útiles sobre la mesa y alejo lo que distrae.',
      },
    },
    {
      id: 'debut-seance',
      front: {
        fr: 'Par quoi commences-tu une séance ?',
        es: '¿Por dónde empiezas una sesión?',
      },
      back: {
        fr: 'Cinq minutes pour revoir la veille, puis la tâche la plus difficile.',
        es: 'Cinco minutos para repasar la víspera y luego la tarea más difícil.',
      },
    },
  ],
}
