import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_METHODOLOGIE_BIENVENUE_AU_COLLEGE: Lesson = {
  slug: 'bienvenue-au-college',
  title: {
    fr: 'Entrer en 6e : te repérer au collège',
    es: 'Empezar la sixième: ubicarte en el colegio',
  },
  summary: {
    fr: 'Tu vas lire un emploi du temps, noter tes devoirs au bon endroit, savoir à quel adulte t’adresser et comprendre ton bilan. Tu verras aussi comment garder ces habitudes si tu suis la 6e à la maison.',
    es: 'Vas a leer un horario, anotar tus tareas en el lugar correcto, saber a qué adulto acudir y entender tu boletín. También verás cómo mantener esas costumbres si cursas la sixième en casa.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais lire un emploi du temps de 6e et préparer mon sac la veille.',
      es: 'Sé leer un horario de sixième y preparar mi mochila la víspera.',
    },
    {
      fr: 'Je sais noter un devoir dans l’agenda à la date où il est à rendre.',
      es: 'Sé anotar una tarea en la agenda en la fecha en que hay que entregarla.',
    },
    {
      fr: 'Je sais à quel adulte du collège m’adresser selon la situation.',
      es: 'Sé a qué adulto del colegio acudir según la situación.',
    },
    {
      fr: 'Je sais à quoi servent le conseil de classe et le bilan périodique.',
      es: 'Sé para qué sirven el consejo de clase y el boletín del periodo.',
    },
    {
      fr: 'Je sais organiser ma semaine de 6e si je travaille à la maison ou à distance.',
      es: 'Sé organizar mi semana de sixième si estudio en casa o a distancia.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'ce-qui-change',
      title: {
        fr: 'Ce qui change en entrant en 6e',
        es: 'Lo que cambia al empezar la sixième',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En CM2, un même adulte t’enseigne souvent presque tout : ton maître, ta maîtresse, ou un parent à la maison. En 6e, chaque matière a en général **son propre professeur**. Tu en as souvent huit ou neuf.\n\nLe ministère de l’Éducation nationale résume ce passage en trois idées : un nouvel établissement, plusieurs professeurs, d’autres façons de travailler. Personne ne connaît tout le premier jour. Les premières semaines servent à prendre tes repères.',
            es: 'En CM2, un mismo adulto suele enseñarte casi todo: tu maestro, tu maestra o un familiar en casa. En la *sixième* (primer año del *collège*, el colegio francés), cada materia suele tener **su propio profesor**. A menudo tienes ocho o nueve.\n\nEl Ministerio de Educación francés resume este paso en tres ideas: un nuevo establecimiento, varios profesores y otras maneras de trabajar. Nadie lo sabe todo el primer día. Las primeras semanas sirven para ubicarte.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Dans un collège en France. Un collège français à l’étranger peut s’organiser un peu autrement.',
            es: 'En un colegio en Francia. Un colegio francés en el extranjero puede organizarse de forma algo distinta.',
          },
          headers: [
            { fr: 'En CM2', es: 'En CM2' },
            { fr: 'En 6e', es: 'En sixième' },
          ],
          rows: [
            [
              {
                fr: 'Un adulte pour presque toutes les matières.',
                es: 'Un adulto para casi todas las materias.',
              },
              {
                fr: 'Un professeur pour chaque matière.',
                es: 'Un profesor para cada materia.',
              },
            ],
            [
              {
                fr: 'La même salle toute la journée.',
                es: 'La misma aula todo el día.',
              },
              {
                fr: 'Souvent une salle différente selon le cours.',
                es: 'A menudo un aula distinta según la clase.',
              },
            ],
            [
              {
                fr: 'L’adulte annonce le programme de la journée.',
                es: 'El adulto anuncia el programa del día.',
              },
              {
                fr: 'Un emploi du temps fixe : une matière à chaque heure.',
                es: 'Un horario fijo: una materia en cada hora.',
              },
            ],
            [
              {
                fr: 'Les devoirs viennent d’un seul adulte.',
                es: 'Las tareas vienen de un solo adulto.',
              },
              {
                fr: 'Chaque professeur donne les siens : tu les notes tous dans ton agenda.',
                es: 'Cada profesor deja las suyas: las anotas todas en tu agenda.',
              },
            ],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les heures de cours par semaine en 6e, d’après le guide du ministère pour les familles (année 2024-2025) : 25 heures en tout.',
            es: 'Las horas de clase por semana en sixième, según la guía del ministerio para las familias (año 2024-2025): 25 horas en total.',
          },
          headers: [
            { fr: 'Matière', es: 'Materia' },
            { fr: 'Heures par semaine', es: 'Horas por semana' },
          ],
          rows: [
            [
              { fr: 'Français', es: 'Francés' },
              { fr: '4 h 30', es: '4 h 30 min' },
            ],
            [
              { fr: 'Mathématiques', es: 'Matemáticas' },
              { fr: '4 h 30', es: '4 h 30 min' },
            ],
            [{ fr: 'Langue vivante', es: 'Lengua extranjera' }, '4 h'],
            [
              {
                fr: 'Éducation physique et sportive',
                es: 'Educación física',
              },
              '4 h',
            ],
            [
              {
                fr: 'Histoire-géographie et enseignement moral et civique',
                es: 'Historia-geografía y educación moral y cívica',
              },
              '3 h',
            ],
            [
              {
                fr: 'Sciences (SVT, physique-chimie)',
                es: 'Ciencias (biología, física y química)',
              },
              '3 h',
            ],
            [
              {
                fr: 'Arts plastiques et éducation musicale',
                es: 'Artes plásticas y música',
              },
              '1 h + 1 h',
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-meme-salle',
            kind: 'truefalse',
            prompt: {
              fr: 'En 6e, tous tes cours ont lieu dans la même salle, avec le même professeur.',
              es: 'En sixième, todas tus clases son en la misma aula, con el mismo profesor.',
            },
            answer: false,
            hint: {
              fr: 'Relis la première ligne du tableau, colonne « En 6e ».',
              es: 'Vuelve a leer la primera fila de la tabla, columna «En sixième».',
            },
            explanation: {
              fr: 'Faux. Chaque matière a en général son professeur, et la salle change souvent d’un cours à l’autre.',
              es: 'Falso. Cada materia suele tener su profesor, y el aula cambia a menudo de una clase a otra.',
            },
          },
        },
      ],
    },
    {
      id: 'emploi-du-temps',
      title: {
        fr: 'Lire ton emploi du temps et préparer ton sac',
        es: 'Leer tu horario y preparar tu mochila',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ton **emploi du temps** est le tableau de ta semaine. Pour chaque jour, il dit à quelle heure commence chaque cours, quelle matière et dans quelle salle. Il change d’une heure à l’autre, et d’un jour à l’autre.\n\nAu début de l’année, colle-le dans ton agenda. Affiche aussi une copie à la maison, près de l’endroit où tu ranges ton sac.',
            es: 'Tu *emploi du temps* (**horario**) es el cuadro de tu semana. Para cada día dice a qué hora empieza cada clase, qué materia es y en qué aula. Cambia de una hora a otra y de un día a otro.\n\nAl principio del año, pégalo en tu agenda. Pon también una copia en tu casa, cerca del lugar donde guardas la mochila.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un exemple : le lundi de Nour, en 6e.',
            es: 'Un ejemplo: el lunes de Nour, en sixième.',
          },
          headers: [
            { fr: 'Heure', es: 'Hora' },
            { fr: 'Cours', es: 'Clase' },
            { fr: 'Salle', es: 'Aula' },
          ],
          rows: [
            [
              { fr: '8 h 00', es: '8:00' },
              { fr: 'Mathématiques', es: 'Matemáticas' },
              'B12',
            ],
            [
              { fr: '9 h 00', es: '9:00' },
              { fr: 'Français', es: 'Francés' },
              'B12',
            ],
            [
              { fr: '10 h 00', es: '10:00' },
              { fr: 'Récréation', es: 'Recreo' },
              { fr: 'Cour', es: 'Patio' },
            ],
            [
              { fr: '10 h 15', es: '10:15' },
              { fr: 'Anglais', es: 'Inglés' },
              'A04',
            ],
            [
              { fr: '11 h 15', es: '11:15' },
              { fr: 'Histoire-géographie', es: 'Historia-geografía' },
              'B07',
            ],
            [
              { fr: '12 h 15', es: '12:15' },
              { fr: 'Déjeuner', es: 'Almuerzo' },
              { fr: 'Cantine', es: 'Comedor' },
            ],
            [
              { fr: '13 h 30', es: '13:30' },
              { fr: 'Sciences (SVT)', es: 'Ciencias (biología)' },
              { fr: 'Labo C2', es: 'Laboratorio C2' },
            ],
            [
              { fr: '14 h 30', es: '14:30' },
              {
                fr: 'Éducation physique (2 heures)',
                es: 'Educación física (2 horas)',
              },
              { fr: 'Gymnase', es: 'Gimnasio' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Préparer ton sac la veille',
            es: 'Preparar tu mochila la víspera',
          },
          steps: [
            {
              text: {
                fr: 'Ouvre ton emploi du temps au jour de demain.',
                es: 'Abre tu horario en el día de mañana.',
              },
            },
            {
              text: {
                fr: 'Ouvre ton agenda à la page de demain : les devoirs sont-ils faits ?',
                es: 'Abre tu agenda en la página de mañana: ¿están hechas las tareas?',
              },
            },
            {
              text: {
                fr: 'Sors du sac ce qui ne sert pas demain.',
                es: 'Saca de la mochila lo que no sirve mañana.',
              },
            },
            {
              text: {
                fr: 'Mets le cahier et le livre de chaque cours de demain, dans l’ordre de la journée.',
                es: 'Mete el cuaderno y el libro de cada clase de mañana, en el orden del día.',
              },
            },
            {
              text: {
                fr: 'Ajoute le matériel spécial (tenue de sport, calculatrice) et ton **carnet de correspondance**.',
                es: 'Añade el material especial (ropa de deporte, calculadora) y tu *carnet de correspondance* (**cuaderno de comunicaciones** entre el colegio y la familia).',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Le soir plutôt que le matin',
            es: 'En la noche y no en la mañana',
          },
          body: {
            fr: 'Le matin, tu es pressé et tu oublies plus facilement. La veille au soir, tu as le temps de vérifier. Cela prend environ cinq minutes : essaie dès ce soir.',
            es: 'En la mañana vas con prisa y olvidas más fácilmente. La noche anterior tienes tiempo de revisar. Toma unos cinco minutos: pruébalo desde esta noche.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-salle-anglais',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'D’après l’exemple, dans quelle salle Nour a-t-elle cours d’anglais le lundi ?',
              es: 'Según el ejemplo, ¿en qué aula tiene Nour la clase de inglés el lunes?',
            },
            answers: [
              'A04',
              'A 04',
              'salle A04',
              'la salle A04',
              'aula A04',
              'el aula A04',
            ],
            hint: {
              fr: 'Cherche la ligne « Anglais », puis lis la dernière colonne.',
              es: 'Busca la fila «Inglés» y lee la última columna.',
            },
            explanation: {
              fr: 'Le cours d’anglais commence à 10 h 15, en salle A04. Nour change de salle après la récréation.',
              es: 'La clase de inglés empieza a las 10:15, en el aula A04. Nour cambia de aula después del recreo.',
            },
          },
        },
      ],
    },
    {
      id: 'agenda',
      title: {
        fr: 'Noter tes devoirs dans l’agenda',
        es: 'Anotar tus tareas en la agenda',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En 6e, plusieurs professeurs donnent des devoirs, souvent à la fin du cours. Tu ne peux pas tous les garder en tête. Tu les notes dans ton **agenda** (certains collèges disent « cahier de textes »).\n\nLa règle : tu écris un devoir **à la date où il est à rendre**, pas au jour où on te le donne. Le soir, tu ouvres l’agenda au lendemain et tu vois tout de suite ce qui est attendu.',
            es: 'En la *sixième*, varios profesores dejan tareas, a menudo al final de la clase. No puedes recordarlas todas de memoria. Las anotas en tu **agenda** (algunos colegios dicen *cahier de textes*).\n\nLa regla: escribes una tarea **en la fecha en que hay que entregarla**, no el día en que te la dejan. En la noche abres la agenda en el día siguiente y ves enseguida lo que se espera.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Un devoir donné mardi pour jeudi',
            es: 'Una tarea dejada el martes para el jueves',
          },
          steps: [
            {
              text: {
                fr: 'Mardi, la professeure de maths dit : « Pour jeudi, exercices 3 et 4 page 52. »',
                es: 'El martes, la profesora de matemáticas dice: «Para el jueves, ejercicios 3 y 4 de la página 52».',
              },
            },
            {
              text: {
                fr: 'Tu tournes les pages de ton agenda jusqu’à **jeudi**.',
                es: 'Pasas las páginas de tu agenda hasta el **jueves**.',
              },
            },
            {
              text: {
                fr: 'Tu écris la matière, puis le travail précis : « Maths : ex. 3 et 4 p. 52 ».',
                es: 'Escribes la materia y luego el trabajo preciso: «Mate: ej. 3 y 4 p. 52».',
              },
            },
            {
              text: {
                fr: 'Mardi soir ou mercredi, tu fais les exercices, puis tu coches la ligne.',
                es: 'El martes en la noche o el miércoles haces los ejercicios y marcas la línea.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège : écrire à la page du jour',
            es: 'La trampa: escribir en la página del día',
          },
          body: {
            fr: 'Si tu notes le devoir mardi à la page de mardi, tu ne le revois pas mercredi soir en préparant jeudi. C’est ainsi qu’un devoir se perd.\n\nPour un travail long, comme un exposé, écris aussi des rappels les jours d’avant : « chercher les documents », « écrire le plan ».',
            es: 'Si anotas la tarea el martes en la página del martes, no la vuelves a ver el miércoles en la noche al preparar el jueves. Así es como se pierde una tarea.\n\nPara un trabajo largo, como una exposición, escribe también recordatorios los días anteriores: «buscar los documentos», «escribir el plan».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-page-agenda',
            kind: 'choice',
            prompt: {
              fr: 'Vendredi, ton professeur d’anglais donne une leçon à apprendre pour mardi. Sur quelle page de l’agenda l’écris-tu ?',
              es: 'El viernes, tu profesor de inglés deja una lección para aprender para el martes. ¿En qué página de la agenda la escribes?',
            },
            options: [
              { id: 'mardi', text: { fr: 'Mardi', es: 'Martes' } },
              { id: 'vendredi', text: { fr: 'Vendredi', es: 'Viernes' } },
              { id: 'lundi', text: { fr: 'Lundi', es: 'Lunes' } },
            ],
            answer: 'mardi',
            hint: {
              fr: 'Quel jour la leçon doit-elle être sue ?',
              es: '¿Qué día hay que saberse la lección?',
            },
            explanation: {
              fr: 'La leçon est à savoir mardi : tu l’écris à la page de mardi. En ouvrant l’agenda lundi soir, tu la verras.',
              es: 'Hay que saberse la lección el martes: la escribes en la página del martes. Al abrir la agenda el lunes en la noche, la verás.',
            },
          },
        },
      ],
    },
    {
      id: 'adultes-du-college',
      title: {
        fr: 'Savoir à quel adulte t’adresser',
        es: 'Saber a qué adulto acudir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au collège, beaucoup d’adultes travaillent avec toi, pas seulement les professeurs. Quand tu as une question ou un souci, quelqu’un est là pour t’aider. Ce tableau te dit vers qui aller.',
            es: 'En el colegio, muchos adultos trabajan contigo, no solo los profesores. Cuando tienes una pregunta o un problema, alguien está ahí para ayudarte. Esta tabla te dice a quién acudir.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les adultes et les élèves que tu rencontres dans un collège en France.',
            es: 'Los adultos y los alumnos que encuentras en un colegio en Francia.',
          },
          headers: [
            { fr: 'Qui', es: 'Quién' },
            { fr: 'Son rôle', es: 'Su papel' },
            { fr: 'Va le voir quand…', es: 'Acude cuando…' },
          ],
          rows: [
            [
              {
                fr: 'Le professeur principal',
                es: 'El *professeur principal* (profesor guía)',
              },
              {
                fr: 'Un de tes professeurs, chargé de suivre ta classe. Il présente le bilan de la classe au conseil de classe.',
                es: 'Uno de tus profesores, encargado de seguir a tu grupo. Presenta el balance del grupo en el consejo de clase.',
              },
              {
                fr: 'quelque chose ne va pas dans plusieurs matières.',
                es: 'algo no va bien en varias materias.',
              },
            ],
            [
              {
                fr: 'Le CPE et la vie scolaire',
                es: 'El *CPE* y la *vie scolaire* (oficina de vida escolar)',
              },
              {
                fr: 'Le conseiller principal d’éducation et son équipe s’occupent des absences, des retards et de la vie au collège.',
                es: 'El *conseiller principal d’éducation* y su equipo se ocupan de las ausencias, los retrasos y la vida en el colegio.',
              },
              {
                fr: 'tu étais absent, tu es en retard, tu as un souci dans la cour.',
                es: 'faltaste, llegas tarde o tienes un problema en el patio.',
              },
            ],
            [
              {
                fr: 'Le professeur documentaliste, au CDI',
                es: 'El profesor bibliotecario, en el *CDI*',
              },
              {
                fr: 'Le CDI est la bibliothèque du collège. Le professeur documentaliste t’aide à chercher des livres et des informations.',
                es: 'El *CDI* es la biblioteca del colegio. El profesor bibliotecario te ayuda a buscar libros e información.',
              },
              {
                fr: 'tu cherches un livre à lire ou des documents pour un exposé.',
                es: 'buscas un libro para leer o documentos para una exposición.',
              },
            ],
            [
              {
                fr: 'Le psychologue de l’Éducation nationale',
                es: 'El psicólogo escolar',
              },
              {
                fr: 'Il écoute les élèves et les aide à réfléchir à leur parcours.',
                es: 'Escucha a los alumnos y los ayuda a pensar en su camino escolar.',
              },
              {
                fr: 'quelque chose t’inquiète, ou tu te poses des questions sur ton avenir.',
                es: 'algo te preocupa o tienes preguntas sobre tu futuro.',
              },
            ],
            [
              { fr: 'Les délégués de classe', es: 'Los delegados de clase' },
              {
                fr: 'Deux élèves élus par la classe. Ils la représentent au conseil de classe.',
                es: 'Dos alumnos elegidos por el grupo. Lo representan en el consejo de clase.',
              },
              {
                fr: 'tu veux faire passer une idée ou une question de toute la classe.',
                es: 'quieres hacer llegar una idea o una pregunta de todo el grupo.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le carnet et le règlement',
            es: 'El cuaderno de comunicaciones y el reglamento',
          },
          body: {
            fr: 'Le **carnet de correspondance** relie le collège et ta famille : les adultes du collège y écrivent, tes parents y signent. Tu dois l’avoir à chaque cours, avec ton matériel.\n\nLe **règlement intérieur** dit les droits et les devoirs de chacun. En France, en 2026, les élèves n’ont pas le droit d’utiliser leur téléphone portable dans le collège, sauf besoin lié à la santé ou à un handicap (service-public.fr).',
            es: 'El *carnet de correspondance* une el colegio y tu familia: los adultos del colegio escriben en él y tus padres lo firman. Tienes que llevarlo a cada clase, con tu material.\n\nEl *règlement intérieur* (**reglamento interno**) dice los derechos y los deberes de cada uno. En Francia, en 2026, los alumnos no pueden usar el celular dentro del colegio, salvo por necesidades de salud o de discapacidad (service-public.fr).',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Si quelqu’un s’en prend à toi',
            es: 'Si alguien te molesta',
          },
          body: {
            fr: 'Si un élève se moque de toi chaque jour, t’insulte ou te frappe, au collège ou sur Internet, parles-en vite à un adulte : ton professeur principal, le CPE, tes parents. En parler te protège, et protège les autres.\n\nEn France, tous les collèges suivent un programme contre le harcèlement, et le 3018 est le numéro national pour en parler.',
            es: 'Si un alumno se burla de ti todos los días, te insulta o te pega, en el colegio o en internet, cuéntaselo pronto a un adulto: tu profesor guía, el *CPE*, tus padres. Contarlo te protege a ti y a los demás.\n\nEn Francia, todos los colegios siguen un programa contra el acoso escolar, y el 3018 es el número nacional para hablar de ello.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-absence',
            kind: 'choice',
            prompt: {
              fr: 'Tu étais malade hier et tu n’es pas venu au collège. En arrivant ce matin, où vas-tu d’abord ?',
              es: 'Ayer estabas enfermo y no fuiste al colegio. Al llegar esta mañana, ¿adónde vas primero?',
            },
            options: [
              {
                id: 'vie-scolaire',
                text: {
                  fr: 'À la vie scolaire, voir le CPE ou son équipe',
                  es: 'A la *vie scolaire*, con el *CPE* o su equipo',
                },
              },
              {
                id: 'cdi',
                text: { fr: 'Au CDI', es: 'Al *CDI*' },
              },
              {
                id: 'delegue',
                text: {
                  fr: 'Chez un délégué de classe',
                  es: 'Con un delegado de clase',
                },
              },
              {
                id: 'personne',
                text: {
                  fr: 'Nulle part : tu vas directement en cours',
                  es: 'A ningún lado: vas directo a clase',
                },
              },
            ],
            answer: 'vie-scolaire',
            hint: {
              fr: 'Dans le tableau, qui s’occupe des absences ?',
              es: 'En la tabla, ¿quién se ocupa de las ausencias?',
            },
            explanation: {
              fr: 'Le CPE et la vie scolaire s’occupent des absences. Tu leur montres le mot de tes parents dans le carnet de correspondance.',
              es: 'El *CPE* y la *vie scolaire* se ocupan de las ausencias. Les muestras la nota de tus padres en el *carnet de correspondance*.',
            },
          },
        },
      ],
    },
    {
      id: 'conseil-et-bilan',
      title: {
        fr: 'Comprendre le conseil de classe et ton bilan',
        es: 'Entender el consejo de clase y tu boletín',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au moins trois fois par an, le **conseil de classe** se réunit. Autour du chef d’établissement, il y a les professeurs de la classe, deux élèves délégués, deux parents délégués, le CPE et le psychologue de l’Éducation nationale.\n\nIls parlent d’abord de la classe entière, puis de chaque élève. Le conseil écrit une appréciation générale sur ton **bilan périodique**, le bulletin du collège. Il peut te féliciter, t’encourager ou proposer une aide. Il ne sert pas à punir.\n\nCes règles sont celles des collèges en France, telles que les décrit le site officiel service-public.fr en 2026.',
            es: 'Al menos tres veces al año se reúne el *conseil de classe* (**consejo de clase**). Alrededor del director están los profesores del grupo, dos alumnos delegados, dos padres delegados, el *CPE* y el psicólogo escolar.\n\nHablan primero de todo el grupo y luego de cada alumno. El consejo escribe una apreciación general en tu *bilan périodique* (**boletín del periodo**). Puede felicitarte, animarte o proponer una ayuda. No sirve para castigar.\n\nEstas son las reglas de los colegios en Francia, tal como las describe el sitio oficial service-public.fr en 2026.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Lire ton bilan et en tirer un objectif',
            es: 'Leer tu boletín y sacar un objetivo',
          },
          steps: [
            {
              text: {
                fr: 'Lis l’appréciation générale en entier.',
                es: 'Lee la apreciación general completa.',
              },
            },
            {
              text: {
                fr: 'Pour chaque matière, souligne ce qui est réussi.',
                es: 'En cada materia, subraya lo que está logrado.',
              },
            },
            {
              text: {
                fr: 'Entoure ce qui revient dans plusieurs matières, par exemple « leçons pas assez apprises ».',
                es: 'Encierra lo que se repite en varias materias, por ejemplo «lecciones poco estudiadas».',
              },
            },
            {
              text: {
                fr: 'Choisis **un** objectif précis, que tu peux faire chaque semaine : « Je me teste sur ma leçon de maths le mardi et le jeudi. »',
                es: 'Elige **un** objetivo preciso que puedas cumplir cada semana: «Me pongo a prueba con mi lección de mate el martes y el jueves».',
              },
            },
            {
              text: {
                fr: 'Écris-le sur la première page de ton agenda et parles-en avec un adulte.',
                es: 'Escríbelo en la primera página de tu agenda y habla de él con un adulto.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Un objectif que tu peux cocher',
            es: 'Un objetivo que puedes marcar',
          },
          body: {
            fr: '« Travailler plus » ne dit pas quoi faire lundi soir. « Refaire sans modèle un exercice du cours de maths, deux soirs par semaine » le dit. À la fin de la semaine, tu sais si tu l’as fait.',
            es: '«Estudiar más» no dice qué hacer el lunes en la noche. «Rehacer sin modelo un ejercicio de la clase de mate, dos noches por semana» sí lo dice. Al final de la semana sabes si lo hiciste.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Les délégués', es: 'Los delegados' },
          body: {
            fr: 'Avant la fin de la septième semaine de l’année, chaque classe élit deux délégués et deux suppléants, à bulletin secret. Tu peux te présenter : c’est une façon d’apprendre à représenter les autres.',
            es: 'Antes del final de la séptima semana del año, cada grupo elige a dos delegados y dos suplentes, por voto secreto. Puedes presentarte: es una manera de aprender a representar a los demás.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-conseil-punir',
            kind: 'truefalse',
            prompt: {
              fr: 'Le conseil de classe sert à punir les élèves qui ont de mauvais résultats.',
              es: 'El consejo de clase sirve para castigar a los alumnos que tienen malos resultados.',
            },
            answer: false,
            hint: {
              fr: 'Relis les trois choses que le conseil peut faire pour un élève.',
              es: 'Vuelve a leer las tres cosas que el consejo puede hacer por un alumno.',
            },
            explanation: {
              fr: 'Faux. Le conseil fait le bilan, peut féliciter ou encourager, et propose une aide si besoin. Il ne sert pas à punir.',
              es: 'Falso. El consejo hace el balance, puede felicitar o animar y propone una ayuda si hace falta. No sirve para castigar.',
            },
          },
        },
      ],
    },
    {
      id: 'a-la-maison-ou-a-distance',
      title: {
        fr: 'Suivre la 6e à la maison ou à distance',
        es: 'Cursar la sixième en casa o a distancia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu suis peut-être la 6e à la maison, avec un parent, ou avec une école à distance qui corrige tes devoirs. Tu n’as ni sonnerie ni salle B12. Les matières de la 6e restent les mêmes, et les habitudes du collège t’aident aussi.\n\nTrois outils comptent : un emploi du temps de la semaine, un agenda, et une personne à qui poser tes questions.',
            es: 'Tal vez cursas la *sixième* en casa, con un familiar, o con una escuela a distancia que corrige tus tareas. No tienes timbre ni aula B12. Las materias de la *sixième* son las mismas, y las costumbres del colegio también te ayudan.\n\nTres herramientas cuentan: un horario de la semana, una agenda y una persona a quien hacerle tus preguntas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis ta semaine de 6e à la maison',
            es: 'Construye tu semana de sixième en casa',
          },
          lab: { id: 'timetable' },
          caption: {
            fr: 'Comme au collège, change de matière d’un bloc à l’autre. Place du français et des maths chaque jour, et fais une pause après deux blocs au plus.',
            es: 'Como en el colegio, cambia de materia de un bloque a otro. Pon francés y mate cada día, y haz una pausa después de dos bloques como máximo.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Commence chaque jour à la même heure**, comme si une sonnerie t’appelait.',
              es: '**Empieza cada día a la misma hora**, como si sonara un timbre.',
            },
            {
              fr: '**Note chaque devoir à envoyer** dans ton agenda, à sa date.',
              es: '**Anota cada tarea que hay que enviar** en tu agenda, en su fecha.',
            },
            {
              fr: '**Garde une liste de questions** pour la personne qui corrige ou qui t’accompagne, et pose-les au moment prévu.',
              es: '**Lleva una lista de preguntas** para la persona que corrige o te acompaña, y házselas en el momento previsto.',
            },
            {
              fr: '**Lis chaque correction**, puis refais un exercice raté.',
              es: '**Lee cada corrección** y luego rehaz un ejercicio fallado.',
            },
            {
              fr: '**Range tes devoirs corrigés** avec leur date, dans un classeur par matière. Ils montrent le travail de ton année.',
              es: '**Guarda tus tareas corregidas** con su fecha, en una carpeta por materia. Muestran el trabajo de tu año.',
            },
            {
              fr: '**Bouge chaque jour** : au collège, la 6e compte 4 heures de sport par semaine.',
              es: '**Muévete cada día**: en el colegio, la *sixième* tiene 4 horas de deporte por semana.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Un bilan, même à distance',
            es: 'Un boletín, incluso a distancia',
          },
          body: {
            fr: 'Certaines écoles à distance envoient des bulletins ou des relevés de notes. Si c’est ton cas, lis-les comme un bilan périodique : ce qui est réussi, ce qui revient, puis un objectif précis.',
            es: 'Algunas escuelas a distancia envían boletines o reportes de notas. Si es tu caso, léelos como un *bilan périodique*: lo logrado, lo que se repite y luego un objetivo preciso.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-bloque-a-distance',
            kind: 'choice',
            prompt: {
              fr: 'Tu suis la 6e à distance. Ton devoir d’histoire est à envoyer vendredi. Mardi, tu bloques sur une question. Que fais-tu ?',
              es: 'Cursas la sixième a distancia. Tu tarea de historia hay que enviarla el viernes. El martes te trabas en una pregunta. ¿Qué haces?',
            },
            options: [
              {
                id: 'question',
                text: {
                  fr: 'Tu notes une question précise, tu la poses à la personne qui t’accompagne et tu avances sur le reste.',
                  es: 'Anotas una pregunta precisa, se la haces a la persona que te acompaña y avanzas con lo demás.',
                },
              },
              {
                id: 'attendre',
                text: {
                  fr: 'Tu attends vendredi et tu envoies le devoir incomplet sans rien dire.',
                  es: 'Esperas al viernes y envías la tarea incompleta sin decir nada.',
                },
              },
              {
                id: 'copier',
                text: {
                  fr: 'Tu recopies une réponse trouvée sur Internet.',
                  es: 'Copias una respuesta encontrada en internet.',
                },
              },
              {
                id: 'abandonner',
                text: {
                  fr: 'Tu laisses tomber tout le devoir.',
                  es: 'Abandonas toda la tarea.',
                },
              },
            ],
            answer: 'question',
            hint: {
              fr: 'Il reste trois jours. Qu’est-ce qui te permet d’envoyer un devoir complet et compris ?',
              es: 'Quedan tres días. ¿Qué te permite enviar una tarea completa y entendida?',
            },
            explanation: {
              fr: 'Mardi, il reste le temps de demander. Une question précise reçoit une réponse utile, et le reste du devoir avance pendant ce temps.',
              es: 'El martes todavía hay tiempo para preguntar. Una pregunta precisa recibe una respuesta útil, y el resto de la tarea avanza mientras tanto.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'En 6e, chaque matière a son professeur et souvent sa salle : l’**emploi du temps** te dit où aller à chaque heure.',
      es: 'En la *sixième*, cada materia tiene su profesor y a menudo su aula: el **horario** te dice adónde ir a cada hora.',
    },
    {
      fr: 'Dans l’**agenda**, un devoir s’écrit à la date où il est à rendre.',
      es: 'En la **agenda**, una tarea se escribe en la fecha en que hay que entregarla.',
    },
    {
      fr: 'Le sac se prépare la veille, avec l’emploi du temps et l’agenda ouverts au lendemain.',
      es: 'La mochila se prepara la víspera, con el horario y la agenda abiertos en el día siguiente.',
    },
    {
      fr: 'Pour chaque souci, un adulte du collège peut t’aider : professeur principal, CPE, professeur documentaliste, psychologue.',
      es: 'Para cada problema, un adulto del colegio puede ayudarte: profesor guía, *CPE*, profesor bibliotecario, psicólogo.',
    },
    {
      fr: 'Le **conseil de classe** fait le bilan au moins trois fois par an. Tire de ton bilan un objectif précis.',
      es: 'El **consejo de clase** hace el balance al menos tres veces al año. Saca de tu boletín un objetivo preciso.',
    },
  ],
  terms: [
    {
      term: { fr: 'emploi du temps', es: 'emploi du temps (horario)' },
      definition: {
        fr: 'Le tableau de ta semaine : pour chaque heure, la matière et la salle.',
        es: 'El cuadro de tu semana: para cada hora, la materia y el aula.',
      },
    },
    {
      term: { fr: 'agenda', es: 'agenda' },
      definition: {
        fr: 'Le carnet où tu notes chaque devoir à la date où il est à rendre.',
        es: 'El cuaderno donde anotas cada tarea en la fecha en que hay que entregarla.',
      },
    },
    {
      term: {
        fr: 'carnet de correspondance',
        es: 'carnet de correspondance (cuaderno de comunicaciones)',
      },
      definition: {
        fr: 'Le carnet qui relie le collège et ta famille. Tu l’as à chaque cours.',
        es: 'El cuaderno que une el colegio y tu familia. Lo llevas a cada clase.',
      },
    },
    {
      term: {
        fr: 'professeur principal',
        es: 'professeur principal (profesor guía)',
      },
      definition: {
        fr: 'Le professeur chargé de suivre ta classe toute l’année.',
        es: 'El profesor encargado de seguir a tu grupo todo el año.',
      },
    },
    {
      term: 'CPE',
      definition: {
        fr: 'Le conseiller principal d’éducation : il s’occupe de la vie scolaire, des absences et des retards.',
        es: 'El *conseiller principal d’éducation*: se ocupa de la vida escolar, las ausencias y los retrasos.',
      },
    },
    {
      term: 'CDI',
      definition: {
        fr: 'Le centre de documentation et d’information : la bibliothèque du collège.',
        es: 'El *centre de documentation et d’information*: la biblioteca del colegio.',
      },
    },
    {
      term: {
        fr: 'conseil de classe',
        es: 'conseil de classe (consejo de clase)',
      },
      definition: {
        fr: 'La réunion qui fait le bilan de la classe et de chaque élève, au moins trois fois par an.',
        es: 'La reunión que hace el balance del grupo y de cada alumno, al menos tres veces al año.',
      },
    },
    {
      term: {
        fr: 'bilan périodique',
        es: 'bilan périodique (boletín del periodo)',
      },
      definition: {
        fr: 'Le bulletin du collège, avec une appréciation par matière et une appréciation générale.',
        es: 'El boletín del colegio, con una apreciación por materia y una apreciación general.',
      },
    },
  ],
  practice: [
    {
      id: 'qui-fait-quoi',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque personne à son rôle.',
        es: 'Une cada persona con su papel.',
      },
      pairs: [
        {
          id: 'principal',
          left: { fr: 'Professeur principal', es: 'Profesor guía' },
          right: {
            fr: 'Suit ta classe et présente son bilan au conseil de classe',
            es: 'Sigue a tu grupo y presenta su balance en el consejo de clase',
          },
        },
        {
          id: 'cpe',
          left: 'CPE',
          right: {
            fr: 'S’occupe des absences, des retards et de la vie au collège',
            es: 'Se ocupa de las ausencias, los retrasos y la vida en el colegio',
          },
        },
        {
          id: 'documentaliste',
          left: {
            fr: 'Professeur documentaliste',
            es: 'Profesor bibliotecario',
          },
          right: {
            fr: 'T’aide à trouver des livres et des informations au CDI',
            es: 'Te ayuda a encontrar libros e información en el CDI',
          },
        },
        {
          id: 'delegues',
          left: { fr: 'Délégués de classe', es: 'Delegados de clase' },
          right: {
            fr: 'Deux élèves élus qui représentent la classe',
            es: 'Dos alumnos elegidos que representan al grupo',
          },
        },
        {
          id: 'psychologue',
          left: {
            fr: 'Psychologue de l’Éducation nationale',
            es: 'Psicólogo escolar',
          },
          right: {
            fr: 'T’écoute et t’aide à réfléchir à ton parcours',
            es: 'Te escucha y te ayuda a pensar en tu camino escolar',
          },
        },
      ],
      hint: {
        fr: 'Commence par les délégués : ce sont les seuls élèves de la liste.',
        es: 'Empieza por los delegados: son los únicos alumnos de la lista.',
      },
      explanation: {
        fr: 'Le professeur principal suit la classe, le CPE la vie scolaire, le professeur documentaliste le CDI. Les délégués sont des élèves élus. Le psychologue écoute et aide à réfléchir au parcours.',
        es: 'El profesor guía sigue al grupo, el CPE la vida escolar y el profesor bibliotecario el CDI. Los delegados son alumnos elegidos. El psicólogo escucha y ayuda a pensar en el camino escolar.',
      },
    },
    {
      id: 'agenda-ligne',
      kind: 'choice',
      prompt: {
        fr: 'Quelle ligne d’agenda t’aidera le plus, le soir venu ?',
        es: '¿Qué línea de la agenda te ayudará más cuando llegue la noche?',
      },
      options: [
        {
          id: 'precise',
          text: { fr: 'Maths : ex. 3 et 4 p. 52', es: 'Mate: ej. 3 y 4 p. 52' },
        },
        { id: 'matiere', text: { fr: 'Maths', es: 'Mate' } },
        { id: 'exercices', text: { fr: 'Exercices', es: 'Ejercicios' } },
        {
          id: 'devoirs',
          text: { fr: 'Faire les devoirs', es: 'Hacer las tareas' },
        },
      ],
      answer: 'precise',
      hint: {
        fr: 'Le soir, de quoi as-tu besoin pour te mettre au travail sans demander à personne ?',
        es: 'En la noche, ¿qué necesitas para ponerte a trabajar sin preguntarle a nadie?',
      },
      explanation: {
        fr: 'La bonne ligne dit la matière et le travail exact : quels exercices, quelle page. Les autres t’obligent à deviner.',
        es: 'La buena línea dice la materia y el trabajo exacto: qué ejercicios y qué página. Las otras te obligan a adivinar.',
      },
    },
    {
      id: 'vocabulaire-college',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon outil.',
        es: 'Completa con la herramienta correcta.',
      },
      text: {
        fr: 'Mon {1} me dit à quelle heure et dans quelle salle j’ai cours. J’écris mes devoirs dans mon {2}. Mes parents signent les mots des professeurs dans mon {3}.',
        es: 'Mi {1} me dice a qué hora y en qué aula tengo clase. Escribo mis tareas en mi {2}. Mis padres firman las notas de los profesores en mi {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'emploi du temps', es: 'horario' },
            'agenda',
            { fr: 'bilan', es: 'boletín' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: ['agenda', { fr: 'emploi du temps', es: 'horario' }, 'CDI'],
          answer: 0,
        },
        {
          id: '3',
          options: [
            {
              fr: 'carnet de correspondance',
              es: 'cuaderno de comunicaciones',
            },
            { fr: 'bilan', es: 'boletín' },
            { fr: 'emploi du temps', es: 'horario' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Un outil pour savoir où aller, un pour les devoirs, un pour la famille.',
        es: 'Una herramienta para saber adónde ir, una para las tareas y una para la familia.',
      },
      explanation: {
        fr: 'L’emploi du temps donne les heures et les salles. L’agenda garde les devoirs. Le carnet de correspondance relie le collège et la famille.',
        es: 'El horario da las horas y las aulas. La agenda guarda las tareas. El cuaderno de comunicaciones une el colegio y la familia.',
      },
    },
    {
      id: 'sac-de-lundi',
      kind: 'classify',
      prompt: {
        fr: 'Dimanche soir, Nour prépare son sac pour le lundi de l’exemple. Que met-elle dedans ?',
        es: 'El domingo en la noche, Nour prepara su mochila para el lunes del ejemplo. ¿Qué mete?',
      },
      categories: [
        { id: 'sac', label: { fr: 'Dans le sac', es: 'En la mochila' } },
        {
          id: 'maison',
          label: { fr: 'Reste à la maison', es: 'Se queda en casa' },
        },
      ],
      items: [
        {
          id: 'sport',
          text: { fr: 'La tenue de sport', es: 'La ropa de deporte' },
          category: 'sac',
        },
        {
          id: 'maths',
          text: { fr: 'Le cahier de maths', es: 'El cuaderno de mate' },
          category: 'sac',
        },
        {
          id: 'anglais',
          text: { fr: 'Le cahier d’anglais', es: 'El cuaderno de inglés' },
          category: 'sac',
        },
        {
          id: 'carnet',
          text: {
            fr: 'Le carnet de correspondance',
            es: 'El cuaderno de comunicaciones',
          },
          category: 'sac',
        },
        {
          id: 'musique',
          text: { fr: 'Le cahier de musique', es: 'El cuaderno de música' },
          category: 'maison',
        },
        {
          id: 'arts',
          text: {
            fr: 'Les peintures d’arts plastiques',
            es: 'Las pinturas de artes plásticas',
          },
          category: 'maison',
        },
      ],
      hint: {
        fr: 'Relis l’emploi du temps du lundi de Nour. Le carnet de correspondance, lui, vient tous les jours.',
        es: 'Vuelve a leer el horario del lunes de Nour. El cuaderno de comunicaciones va todos los días.',
      },
      explanation: {
        fr: 'Lundi, Nour a maths, anglais et éducation physique : cahiers et tenue vont dans le sac, avec le carnet. Il n’y a ni musique ni arts plastiques ce jour-là.',
        es: 'El lunes, Nour tiene mate, inglés y educación física: los cuadernos y la ropa van en la mochila, con el cuaderno de comunicaciones. Ese día no hay música ni artes plásticas.',
      },
    },
    {
      id: 'ordre-preparer-sac',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre la préparation du sac, la veille au soir.',
        es: 'Ordena la preparación de la mochila, la noche anterior.',
      },
      items: [
        {
          id: 'emploi',
          text: {
            fr: 'Ouvrir l’emploi du temps au lendemain',
            es: 'Abrir el horario en el día siguiente',
          },
        },
        {
          id: 'agenda',
          text: {
            fr: 'Vérifier dans l’agenda que les devoirs sont faits',
            es: 'Revisar en la agenda que las tareas están hechas',
          },
        },
        {
          id: 'vider',
          text: {
            fr: 'Sortir ce qui ne sert pas demain',
            es: 'Sacar lo que no sirve mañana',
          },
        },
        {
          id: 'remplir',
          text: {
            fr: 'Mettre les cahiers et les livres de chaque cours',
            es: 'Meter los cuadernos y los libros de cada clase',
          },
        },
        {
          id: 'special',
          text: {
            fr: 'Ajouter le matériel spécial et le carnet',
            es: 'Añadir el material especial y el cuaderno de comunicaciones',
          },
        },
      ],
      hint: {
        fr: 'Tu dois d’abord savoir quels cours tu as demain.',
        es: 'Primero tienes que saber qué clases tienes mañana.',
      },
      explanation: {
        fr: 'D’abord savoir ce qui t’attend (emploi du temps, agenda), puis vider, puis remplir, et finir par ce qu’on oublie le plus : le matériel spécial et le carnet.',
        es: 'Primero saber lo que te espera (horario, agenda), luego vaciar, luego llenar, y terminar por lo que más se olvida: el material especial y el cuaderno de comunicaciones.',
      },
    },
    {
      id: 'francais-maths',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'D’après le tableau des heures, combien d’heures par semaine la 6e compte-t-elle en français et en maths réunis ?',
        es: 'Según la tabla de horas, ¿cuántas horas por semana tiene la sixième en francés y matemáticas juntas?',
      },
      answers: ['9'],
      suffix: { fr: 'heures', es: 'horas' },
      hint: {
        fr: '4 h 30, c’est 4 heures et une demi-heure. Additionne deux fois.',
        es: '4 h 30 min son 4 horas y media. Súmalas dos veces.',
      },
      explanation: {
        fr: '4 h 30 + 4 h 30 = 9 heures, sur 25 heures de cours par semaine.',
        es: '4 h 30 min + 4 h 30 min = 9 horas, de 25 horas de clase por semana.',
      },
    },
    {
      id: 'conseil-trois-fois',
      kind: 'truefalse',
      prompt: {
        fr: 'Le conseil de classe se réunit au moins trois fois par an.',
        es: 'El consejo de clase se reúne al menos tres veces al año.',
      },
      answer: true,
      hint: {
        fr: 'Relis la première phrase de la section sur le conseil de classe.',
        es: 'Vuelve a leer la primera frase de la sección sobre el consejo de clase.',
      },
      explanation: {
        fr: 'Vrai. Il se réunit au moins trois fois par an et écrit chaque fois une appréciation sur le bilan périodique.',
        es: 'Verdadero. Se reúne al menos tres veces al año y escribe cada vez una apreciación en el boletín del periodo.',
      },
    },
    {
      id: 'bilan-objectif',
      kind: 'multi',
      prompt: {
        fr: 'Le bilan de Diego dit en maths : « Des leçons pas assez apprises. » Quels objectifs sont assez précis pour être cochés chaque semaine ?',
        es: 'El boletín de Diego dice en mate: «Lecciones poco estudiadas». ¿Qué objetivos son lo bastante precisos para marcarlos cada semana?',
      },
      options: [
        {
          id: 'tester',
          text: {
            fr: 'Me tester sur la leçon de maths le mardi et le jeudi',
            es: 'Ponerme a prueba con la lección de mate el martes y el jueves',
          },
        },
        {
          id: 'refaire',
          text: {
            fr: 'Refaire sans modèle un exercice du cours, deux soirs par semaine',
            es: 'Rehacer sin modelo un ejercicio de la clase, dos noches por semana',
          },
        },
        {
          id: 'plus',
          text: { fr: 'Travailler plus', es: 'Estudiar más' },
        },
        {
          id: 'notes',
          text: { fr: 'Avoir de meilleures notes', es: 'Sacar mejores notas' },
        },
        {
          id: 'serieux',
          text: { fr: 'Être plus sérieux', es: 'Ser más serio' },
        },
      ],
      answers: ['tester', 'refaire'],
      hint: {
        fr: 'Un bon objectif dit quoi faire et quand. Le soir venu, tu sais si tu l’as fait.',
        es: 'Un buen objetivo dice qué hacer y cuándo. Al llegar la noche sabes si lo hiciste.',
      },
      explanation: {
        fr: 'Les deux premiers disent une action et des jours. « Travailler plus », « de meilleures notes » et « plus sérieux » sont des souhaits : ils ne disent pas quoi faire.',
        es: 'Los dos primeros dicen una acción y unos días. «Estudiar más», «mejores notas» y «más serio» son deseos: no dicen qué hacer.',
      },
    },
    {
      id: 'routine-a-distance',
      kind: 'classify',
      prompt: {
        fr: 'Tu suis la 6e à la maison. Range chaque habitude.',
        es: 'Cursas la sixième en casa. Clasifica cada costumbre.',
      },
      categories: [
        { id: 'aide', label: { fr: 'M’aide', es: 'Me ayuda' } },
        {
          id: 'piege',
          label: { fr: 'Me piège', es: 'Me hace caer en la trampa' },
        },
      ],
      items: [
        {
          id: 'heure',
          text: {
            fr: 'Commencer chaque jour à la même heure',
            es: 'Empezar cada día a la misma hora',
          },
          category: 'aide',
        },
        {
          id: 'agenda',
          text: {
            fr: 'Noter chaque devoir à envoyer à sa date',
            es: 'Anotar cada tarea que hay que enviar en su fecha',
          },
          category: 'aide',
        },
        {
          id: 'classeur',
          text: {
            fr: 'Ranger ses devoirs corrigés avec la date',
            es: 'Guardar las tareas corregidas con la fecha',
          },
          category: 'aide',
        },
        {
          id: 'dimanche',
          text: {
            fr: 'Faire toutes les matières le dimanche soir',
            es: 'Hacer todas las materias el domingo en la noche',
          },
          category: 'piege',
        },
        {
          id: 'corrections',
          text: {
            fr: 'Regarder la note sans lire les corrections',
            es: 'Mirar la nota sin leer las correcciones',
          },
          category: 'piege',
        },
        {
          id: 'tele',
          text: {
            fr: 'Travailler avec la télévision allumée',
            es: 'Estudiar con la televisión encendida',
          },
          category: 'piege',
        },
      ],
      hint: {
        fr: 'Demande-toi si l’habitude t’aide à travailler un peu chaque jour, avec ta tête au même endroit que tes yeux.',
        es: 'Pregúntate si la costumbre te ayuda a trabajar un poco cada día, con la cabeza en el mismo lugar que los ojos.',
      },
      explanation: {
        fr: 'Une heure fixe, un agenda et un classeur daté t’aident chaque jour. Tout entasser le dimanche, sauter les corrections ou travailler devant la télévision te font perdre ce que tu as appris.',
        es: 'Una hora fija, una agenda y una carpeta con fechas te ayudan cada día. Amontonar todo el domingo, saltarse las correcciones o estudiar frente a la televisión te hacen perder lo que aprendiste.',
      },
    },
    {
      id: 'probleme-moquerie',
      kind: 'choice',
      prompt: {
        fr: 'Depuis deux semaines, un élève se moque de Samuel tous les jours dans la cour. Que doit faire Samuel ?',
        es: 'Desde hace dos semanas, un alumno se burla de Samuel todos los días en el patio. ¿Qué debe hacer Samuel?',
      },
      options: [
        {
          id: 'adulte',
          text: {
            fr: 'En parler à un adulte : son professeur principal, le CPE ou ses parents',
            es: 'Contárselo a un adulto: su profesor guía, el CPE o sus padres',
          },
        },
        {
          id: 'attendre',
          text: {
            fr: 'Attendre que ça passe tout seul',
            es: 'Esperar a que pase solo',
          },
        },
        {
          id: 'repondre',
          text: {
            fr: 'Se moquer de lui à son tour',
            es: 'Burlarse de él también',
          },
        },
        {
          id: 'silence',
          text: {
            fr: 'N’en parler à personne pour ne pas « rapporter »',
            es: 'No contárselo a nadie para no ser «chismoso»',
          },
        },
      ],
      answer: 'adulte',
      hint: {
        fr: 'Relis l’encadré « Si quelqu’un s’en prend à toi ».',
        es: 'Vuelve a leer el recuadro «Si alguien te molesta».',
      },
      explanation: {
        fr: 'Des moqueries répétées doivent être dites à un adulte, qui peut agir. En parler protège Samuel et les autres élèves.',
        es: 'Las burlas repetidas hay que contárselas a un adulto, que puede actuar. Contarlo protege a Samuel y a los demás alumnos.',
      },
    },
    {
      id: 'probleme-theo',
      kind: 'choice',
      prompt: {
        fr: 'Mercredi soir, Théo ouvre son agenda à la page de jeudi : rien. Jeudi, son professeur ramasse l’exercice donné mardi. Où était l’erreur ?',
        es: 'El miércoles en la noche, Théo abre su agenda en la página del jueves: nada. El jueves, su profesor recoge el ejercicio dejado el martes. ¿Dónde estuvo el error?',
      },
      options: [
        {
          id: 'page-mardi',
          text: {
            fr: 'Théo avait écrit le devoir à la page de mardi, le jour où il a été donné.',
            es: 'Théo había escrito la tarea en la página del martes, el día en que se la dejaron.',
          },
        },
        {
          id: 'matin',
          text: {
            fr: 'Théo aurait dû ouvrir son agenda le matin plutôt que le soir.',
            es: 'Théo debió abrir su agenda en la mañana y no en la noche.',
          },
        },
        {
          id: 'professeur',
          text: {
            fr: 'Le professeur a oublié de donner le devoir.',
            es: 'El profesor olvidó dejar la tarea.',
          },
        },
      ],
      answer: 'page-mardi',
      hint: {
        fr: 'Théo a bien regardé la page de jeudi. Où le devoir pouvait-il être écrit ?',
        es: 'Théo sí miró la página del jueves. ¿Dónde podía estar escrita la tarea?',
      },
      explanation: {
        fr: 'Le devoir était pour jeudi mais noté à la page de mardi. En l’écrivant à la date où il est à rendre, Théo l’aurait vu mercredi soir.',
        es: 'La tarea era para el jueves pero estaba anotada en la página del martes. Si la hubiera escrito en la fecha de entrega, Théo la habría visto el miércoles en la noche.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-un-prof-par-matiere',
      kind: 'truefalse',
      prompt: {
        fr: 'En 6e, chaque matière a en général son propre professeur.',
        es: 'En sixième, cada materia suele tener su propio profesor.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Tu as souvent huit ou neuf professeurs, un par matière.',
        es: 'Verdadero. A menudo tienes ocho o nueve profesores, uno por materia.',
      },
    },
    {
      id: 'quiz-expose',
      kind: 'choice',
      prompt: {
        fr: 'Mardi, on te donne un exposé à rendre dans deux semaines. Que notes-tu dans ton agenda ?',
        es: 'El martes te dejan una exposición para entregar en dos semanas. ¿Qué anotas en tu agenda?',
      },
      options: [
        {
          id: 'date-et-rappels',
          text: {
            fr: 'L’exposé à la page du jour où il est à rendre, et des rappels les jours d’avant',
            es: 'La exposición en la página del día de entrega, y recordatorios los días anteriores',
          },
        },
        {
          id: 'page-mardi',
          text: {
            fr: 'L’exposé à la page de mardi',
            es: 'La exposición en la página del martes',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Rien : deux semaines, c’est loin',
            es: 'Nada: dos semanas es mucho tiempo',
          },
        },
      ],
      answer: 'date-et-rappels',
      explanation: {
        fr: 'La date de remise va à sa page. Pour un travail long, des rappels les jours d’avant t’aident à commencer tôt.',
        es: 'La fecha de entrega va en su página. Para un trabajo largo, los recordatorios de los días anteriores te ayudan a empezar pronto.',
      },
    },
    {
      id: 'quiz-retard',
      kind: 'choice',
      prompt: {
        fr: 'Qui s’occupe des retards et des absences au collège ?',
        es: '¿Quién se ocupa de los retrasos y las ausencias en el colegio?',
      },
      options: [
        {
          id: 'cpe',
          text: {
            fr: 'Le CPE et la vie scolaire',
            es: 'El CPE y la vie scolaire',
          },
        },
        {
          id: 'documentaliste',
          text: {
            fr: 'Le professeur documentaliste',
            es: 'El profesor bibliotecario',
          },
        },
        {
          id: 'delegues',
          text: { fr: 'Les délégués de classe', es: 'Los delegados de clase' },
        },
        {
          id: 'psychologue',
          text: { fr: 'Le psychologue', es: 'El psicólogo' },
        },
      ],
      answer: 'cpe',
      explanation: {
        fr: 'Le conseiller principal d’éducation et la vie scolaire suivent les absences et les retards.',
        es: 'El conseiller principal d’éducation y la vie scolaire siguen las ausencias y los retrasos.',
      },
    },
    {
      id: 'quiz-membres-conseil',
      kind: 'multi',
      prompt: {
        fr: 'Qui participe au conseil de classe ?',
        es: '¿Quién participa en el consejo de clase?',
      },
      options: [
        {
          id: 'profs',
          text: {
            fr: 'Les professeurs de la classe',
            es: 'Los profesores del grupo',
          },
        },
        {
          id: 'eleves-delegues',
          text: { fr: 'Deux élèves délégués', es: 'Dos alumnos delegados' },
        },
        {
          id: 'cpe',
          text: { fr: 'Le CPE', es: 'El CPE' },
        },
        {
          id: 'toute-la-classe',
          text: {
            fr: 'Tous les élèves de la classe',
            es: 'Todos los alumnos del grupo',
          },
        },
        {
          id: 'tous-les-parents',
          text: {
            fr: 'Les parents de chaque élève',
            es: 'Los padres de cada alumno',
          },
        },
      ],
      answers: ['profs', 'eleves-delegues', 'cpe'],
      explanation: {
        fr: 'Le conseil réunit, autour du chef d’établissement, les professeurs, deux élèves délégués, deux parents délégués, le CPE et le psychologue. Les autres élèves et parents n’y sont pas.',
        es: 'El consejo reúne, alrededor del director, a los profesores, dos alumnos delegados, dos padres delegados, el CPE y el psicólogo. Los demás alumnos y padres no están.',
      },
    },
    {
      id: 'quiz-ordre-bilan',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre ce que tu fais quand tu reçois ton bilan.',
        es: 'Ordena lo que haces cuando recibes tu boletín.',
      },
      items: [
        {
          id: 'lire',
          text: {
            fr: 'Lire l’appréciation générale',
            es: 'Leer la apreciación general',
          },
        },
        {
          id: 'reussi',
          text: {
            fr: 'Souligner ce qui est réussi',
            es: 'Subrayar lo que está logrado',
          },
        },
        {
          id: 'revient',
          text: {
            fr: 'Entourer ce qui revient dans plusieurs matières',
            es: 'Encerrar lo que se repite en varias materias',
          },
        },
        {
          id: 'objectif',
          text: {
            fr: 'Choisir un objectif précis',
            es: 'Elegir un objetivo preciso',
          },
        },
        {
          id: 'ecrire',
          text: {
            fr: 'L’écrire dans l’agenda et en parler à un adulte',
            es: 'Escribirlo en la agenda y hablarlo con un adulto',
          },
        },
      ],
      explanation: {
        fr: 'Tu lis tout, tu repères le réussi puis ce qui revient, et tu en tires un objectif que tu notes et partages.',
        es: 'Lees todo, identificas lo logrado y luego lo que se repite, y sacas un objetivo que anotas y compartes.',
      },
    },
    {
      id: 'quiz-corrections-distance',
      kind: 'choice',
      prompt: {
        fr: 'Tu suis la 6e à distance. Ton devoir corrigé revient avec des commentaires. Que fais-tu ?',
        es: 'Cursas la sixième a distancia. Tu tarea corregida vuelve con comentarios. ¿Qué haces?',
      },
      options: [
        {
          id: 'lire-refaire',
          text: {
            fr: 'Je lis chaque commentaire et je refais un exercice raté.',
            es: 'Leo cada comentario y rehago un ejercicio fallado.',
          },
        },
        {
          id: 'note',
          text: {
            fr: 'Je regarde la note et je range le devoir.',
            es: 'Miro la nota y guardo la tarea.',
          },
        },
        {
          id: 'adulte',
          text: {
            fr: 'Je demande à un adulte de refaire les exercices à ma place.',
            es: 'Le pido a un adulto que rehaga los ejercicios por mí.',
          },
        },
      ],
      answer: 'lire-refaire',
      explanation: {
        fr: 'Les commentaires disent quoi changer. Refaire toi-même un exercice raté montre si tu as compris.',
        es: 'Los comentarios dicen qué cambiar. Rehacer tú mismo un ejercicio fallado muestra si entendiste.',
      },
    },
    {
      id: 'quiz-telephone',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans un collège en France, tu peux te servir de ton téléphone portable pendant la récréation.',
        es: 'En un colegio en Francia puedes usar tu celular durante el recreo.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. En 2026, les élèves n’ont pas le droit d’utiliser leur téléphone portable dans le collège, récréation comprise, sauf besoin lié à la santé ou à un handicap.',
        es: 'Falso. En 2026, los alumnos no pueden usar el celular dentro del colegio, tampoco en el recreo, salvo por necesidades de salud o de discapacidad.',
      },
    },
    {
      id: 'quiz-delegues',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de délégués chaque classe élit-elle, sans compter les suppléants ?',
        es: '¿Cuántos delegados elige cada grupo, sin contar a los suplentes?',
      },
      answers: ['2'],
      explanation: {
        fr: 'Chaque classe élit deux délégués et deux suppléants, avant la fin de la septième semaine.',
        es: 'Cada grupo elige a dos delegados y dos suplentes, antes del final de la séptima semana.',
      },
    },
  ],
  flashcards: [
    {
      id: 'emploi-du-temps',
      front: {
        fr: 'Que te dit l’emploi du temps ?',
        es: '¿Qué te dice el horario?',
      },
      back: {
        fr: 'Pour chaque heure de la semaine : la matière et la salle.',
        es: 'Para cada hora de la semana: la materia y el aula.',
      },
    },
    {
      id: 'agenda-date',
      front: {
        fr: 'À quelle page de l’agenda notes-tu un devoir ?',
        es: '¿En qué página de la agenda anotas una tarea?',
      },
      back: {
        fr: 'À la page du jour où il est à rendre.',
        es: 'En la página del día en que hay que entregarla.',
      },
    },
    {
      id: 'sac',
      front: {
        fr: 'Quand et avec quoi prépares-tu ton sac ?',
        es: '¿Cuándo y con qué preparas tu mochila?',
      },
      back: {
        fr: 'La veille au soir, avec l’emploi du temps et l’agenda.',
        es: 'La noche anterior, con el horario y la agenda.',
      },
    },
    {
      id: 'cpe',
      front: {
        fr: 'De quoi s’occupe le CPE ?',
        es: '¿De qué se ocupa el CPE?',
      },
      back: {
        fr: 'De la vie scolaire : absences, retards, vie au collège.',
        es: 'De la vida escolar: ausencias, retrasos, vida en el colegio.',
      },
    },
    {
      id: 'cdi',
      front: {
        fr: 'Qu’est-ce que le CDI ?',
        es: '¿Qué es el CDI?',
      },
      back: {
        fr: 'La bibliothèque du collège, avec un professeur documentaliste.',
        es: 'La biblioteca del colegio, con un profesor bibliotecario.',
      },
    },
    {
      id: 'conseil',
      front: {
        fr: 'Que fait le conseil de classe ?',
        es: '¿Qué hace el consejo de clase?',
      },
      back: {
        fr: 'Il fait le bilan de la classe et de chaque élève, au moins trois fois par an.',
        es: 'Hace el balance del grupo y de cada alumno, al menos tres veces al año.',
      },
    },
    {
      id: 'objectif',
      front: {
        fr: 'À quoi reconnais-tu un bon objectif ?',
        es: '¿Cómo reconoces un buen objetivo?',
      },
      back: {
        fr: 'Il dit quoi faire et quand : tu peux le cocher.',
        es: 'Dice qué hacer y cuándo: puedes marcarlo.',
      },
    },
  ],
}
