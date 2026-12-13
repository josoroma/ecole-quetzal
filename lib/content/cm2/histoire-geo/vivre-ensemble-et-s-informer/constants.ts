import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_VIVRE_ENSEMBLE_ET_S_INFORMER: Lesson = {
  slug: 'vivre-ensemble-et-s-informer',
  title: {
    fr: 'Respecter chacun et vérifier ce qu’on lit',
    es: 'Respetar a cada persona y comprobar lo que se lee',
  },
  summary: {
    fr: 'Tu vas reconnaître une discrimination et un harcèlement, savoir à qui en parler, et défendre l’égalité entre filles et garçons. Puis tu sépareras les faits des opinions et des rumeurs, et tu vérifieras une source.',
    es: 'Vas a reconocer una discriminación y un acoso, saber con quién hablar y defender la igualdad entre niñas y niños. Luego separarás los hechos de las opiniones y los rumores, y comprobarás una fuente.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais reconnaître un stéréotype et une discrimination.',
      es: 'Sé reconocer un estereotipo y una discriminación.',
    },
    {
      fr: 'Je sais quoi faire et à qui parler si je suis victime ou témoin de harcèlement.',
      es: 'Sé qué hacer y con quién hablar si soy víctima o testigo de acoso.',
    },
    {
      fr: 'Je sais expliquer que les filles et les garçons ont les mêmes droits.',
      es: 'Sé explicar que las niñas y los niños tienen los mismos derechos.',
    },
    {
      fr: 'Je sais distinguer un fait, une opinion et une rumeur.',
      es: 'Sé distinguir un hecho, una opinión y un rumor.',
    },
    {
      fr: 'Je sais vérifier une source avant de croire ou de partager une information.',
      es: 'Sé comprobar una fuente antes de creer o compartir una información.',
    },
  ],
  programme: ['emc-2024'],
  sections: [
    {
      id: 'respecter-chacun',
      title: {
        fr: 'Reconnaître un préjugé et une discrimination',
        es: 'Reconocer un prejuicio y una discriminación',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Nour arrive dans une nouvelle école. Un élève dit tout de suite : « Elle vient d’ailleurs, elle ne doit pas être bonne en maths. » Il ne connaît pas Nour. Il la juge avant de savoir : c’est un **préjugé**.\n\nUn **stéréotype** est une idée toute faite collée sur tout un groupe : « les filles sont… », « les gens de tel pays sont… ». Quand on traite quelqu’un moins bien à cause de son origine, de son sexe, de sa religion, de son handicap ou de son apparence, c’est une **discrimination**.',
            es: 'Nour llega a una escuela nueva. Un alumno dice enseguida: «Viene de otro lugar, seguro que no es buena en matemáticas». No conoce a Nour. La juzga antes de saber: es un **prejuicio**.\n\nUn **estereotipo** es una idea preconcebida que se aplica a todo un grupo: «las niñas son…», «la gente de tal país es…». Cuando se trata peor a alguien por su origen, su sexo, su religión, su discapacidad o su aspecto, es una **discriminación**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Du préjugé à la discrimination',
            es: 'Del prejuicio a la discriminación',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Ce que c’est', es: 'Qué es' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              { fr: 'Stéréotype', es: 'Estereotipo' },
              {
                fr: 'Une idée toute faite sur un groupe entier',
                es: 'Una idea preconcebida sobre un grupo entero',
              },
              {
                fr: '« Les garçons ne pleurent pas. »',
                es: '«Los niños no lloran».',
              },
            ],
            [
              { fr: 'Préjugé', es: 'Prejuicio' },
              {
                fr: 'Juger une personne avant de la connaître',
                es: 'Juzgar a una persona antes de conocerla',
              },
              {
                fr: '« Il est nouveau, il doit être bizarre. »',
                es: '«Es nuevo, seguro que es raro».',
              },
            ],
            [
              { fr: 'Discrimination', es: 'Discriminación' },
              {
                fr: 'Traiter quelqu’un moins bien à cause de ce qu’il est',
                es: 'Tratar peor a alguien por lo que es',
              },
              {
                fr: 'Refuser un enfant dans un club à cause de sa religion',
                es: 'No aceptar a un niño en un club por su religión',
              },
            ],
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Le **racisme** rejette une personne à cause de son origine ou de sa couleur de peau.',
              es: 'El **racismo** rechaza a una persona por su origen o el color de su piel.',
            },
            {
              fr: 'L’**antisémitisme** vise les juifs. Rejeter quelqu’un à cause de sa religion, quelle qu’elle soit, est interdit.',
              es: 'El **antisemitismo** ataca a los judíos. Rechazar a alguien por su religión, sea cual sea, está prohibido.',
            },
            {
              fr: 'La **xénophobie** rejette les étrangers.',
              es: 'La **xenofobia** rechaza a los extranjeros.',
            },
            {
              fr: 'Le **sexisme** rabaisse une personne à cause de son sexe, le plus souvent les filles et les femmes.',
              es: 'El **sexismo** menosprecia a una persona por su sexo, casi siempre a las niñas y las mujeres.',
            },
            {
              fr: 'L’**homophobie** rejette une personne parce qu’elle aime quelqu’un du même sexe.',
              es: 'La **homofobia** rechaza a una persona porque ama a alguien de su mismo sexo.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Ce que dit la loi', es: 'Lo que dice la ley' },
          body: {
            fr: 'En France, la loi punit les discriminations et les insultes racistes, antisémites, sexistes ou homophobes.\n\nLa Déclaration universelle des droits de l’homme, adoptée par l’ONU en 1948, le dit pour le monde entier : chacun a les mêmes droits, sans distinction de couleur, de sexe, de langue ou de religion.',
            es: 'En Francia, la ley castiga las discriminaciones y los insultos racistas, antisemitas, sexistas u homófobos.\n\nLa Declaración Universal de los Derechos Humanos, aprobada por la ONU en 1948, lo dice para el mundo entero: cada persona tiene los mismos derechos, sin distinción de color, sexo, idioma o religión.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-stereotype',
            kind: 'choice',
            prompt: {
              fr: 'Rayan dit : « Tous les habitants de ce pays sont paresseux. » Qu’est-ce que c’est ?',
              es: 'Rayan dice: «Todos los habitantes de ese país son perezosos». ¿Qué es eso?',
            },
            options: [
              {
                id: 'stereotype',
                text: { fr: 'Un stéréotype', es: 'Un estereotipo' },
              },
              { id: 'fait', text: { fr: 'Un fait', es: 'Un hecho' } },
              {
                id: 'loi',
                text: { fr: 'Une règle de loi', es: 'Una regla de la ley' },
              },
            ],
            answer: 'stereotype',
            hint: {
              fr: 'Regarde le mot « tous » : de qui parle Rayan ?',
              es: 'Fíjate en la palabra «todos»: ¿de quién habla Rayan?',
            },
            explanation: {
              fr: 'Rayan colle une idée toute faite sur des millions de personnes qu’il ne connaît pas. C’est un stéréotype : aucun fait ne le montre.',
              es: 'Rayan le aplica una idea preconcebida a millones de personas que no conoce. Es un estereotipo: ningún hecho lo demuestra.',
            },
          },
        },
      ],
    },
    {
      id: 'harcelement',
      title: {
        fr: 'Repérer le harcèlement et savoir à qui parler',
        es: 'Detectar el acoso y saber con quién hablar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une dispute arrive une fois, puis on se réconcilie. Le **harcèlement** dure : des moqueries, des insultes, des bousculades ou une mise à l’écart qui **se répètent**, jour après jour, contre la même personne. Souvent, plusieurs élèves s’y mettent, et la victime n’arrive pas à se défendre.\n\nQuand cela passe par des messages, des photos ou des jeux en ligne, on parle de **cyberharcèlement**. Depuis 2022, en France, le harcèlement scolaire est un délit : la loi le punit.',
            es: 'Una pelea ocurre una vez y luego las personas se reconcilian. El **acoso** dura: burlas, insultos, empujones o exclusión que **se repiten**, día tras día, contra la misma persona. A menudo participan varios alumnos, y la víctima no logra defenderse.\n\nCuando pasa por mensajes, fotos o juegos en línea, se habla de **ciberacoso**. Desde 2022, en Francia, el acoso escolar es un delito: la ley lo castiga.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Agir quand on est victime ou témoin',
            es: 'Actuar si eres víctima o testigo',
          },
          steps: [
            {
              text: {
                fr: 'Si c’est toi qu’on harcèle, parles-en à un adulte de confiance : un parent, ton enseignant, un autre adulte de l’école. Tu n’y es pour rien.',
                es: 'Si te acosan a ti, habla con un adulto de confianza: tu mamá o tu papá, tu docente, otro adulto de la escuela. No es tu culpa.',
              },
            },
            {
              text: {
                fr: 'En ligne, ne réponds pas. Garde des preuves, par exemple une capture d’écran des messages, puis bloque le compte.',
                es: 'En línea, no respondas. Guarda pruebas, por ejemplo una captura de pantalla de los mensajes, y luego bloquea la cuenta.',
              },
            },
            {
              text: {
                fr: 'Si tu es **témoin**, ne ris pas et ne partage rien. Les rires des spectateurs encouragent ceux qui harcèlent.',
                es: 'Si eres **testigo**, no te rías ni compartas nada. Las risas de los que miran animan a quienes acosan.',
              },
            },
            {
              text: {
                fr: 'Va vers la victime, parle-lui, reste avec elle. Puis préviens un adulte.',
                es: 'Acércate a la víctima, háblale, quédate con ella. Luego avisa a un adulto.',
              },
            },
            {
              text: {
                fr: 'En France, deux numéros gratuits répondent aux enfants. Le **119** répond jour et nuit à un enfant en danger. Le **3018** aide contre le harcèlement, à l’école ou en ligne. On peut aussi écrire au 3018, sur son site ou dans son application. Si tu vis dans un autre pays, demande à un adulte de confiance quel numéro y existe.',
                es: 'En Francia, dos números gratuitos atienden a los niños. El **119** atiende de día y de noche a un niño en peligro. El **3018** ayuda contra el acoso, en la escuela o en línea. También se le puede escribir al 3018, en su sitio web o en su aplicación. Si vives en otro país, pregúntale a un adulto de confianza qué número existe allí.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Parler pour protéger', es: 'Hablar para proteger' },
          body: {
            fr: 'Certains enfants ont peur de « cafter ». Prévenir un adulte quand un camarade souffre, c’est le protéger. Cafter, c’est raconter pour faire punir ; toi, tu aides quelqu’un qui n’arrive plus à se défendre.',
            es: 'Algunos niños tienen miedo de ser «soplones». Avisar a un adulto cuando un compañero sufre es protegerlo. Un soplón cuenta algo para que castiguen a alguien; tú ayudas a alguien que ya no logra defenderse.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-repetition',
            kind: 'truefalse',
            prompt: {
              fr: 'Une seule dispute entre deux amis, c’est déjà du harcèlement.',
              es: 'Una sola pelea entre dos amigos ya es acoso.',
            },
            answer: false,
            hint: {
              fr: 'Quel mot en gras décrit le harcèlement dans le premier paragraphe ?',
              es: '¿Qué palabra en negrita describe el acoso en el primer párrafo?',
            },
            explanation: {
              fr: 'Faux. Une dispute peut faire mal, mais le harcèlement se répète, jour après jour, contre la même personne.',
              es: 'Falso. Una pelea puede doler, pero el acoso se repite, día tras día, contra la misma persona.',
            },
          },
        },
      ],
    },
    {
      id: 'filles-et-garcons',
      title: {
        fr: 'Défendre l’égalité entre filles et garçons',
        es: 'Defender la igualdad entre niñas y niños',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au parc, Inès veut jouer au foot. Un garçon lui dit : « Le foot, c’est pour les garçons. » Dans la même semaine, des élèves se moquent de Hugo parce qu’il fait de la danse.\n\nCes phrases sont des **stéréotypes** : des idées toutes faites sur ce que les filles ou les garçons « doivent » aimer ou faire. Elles enferment chacun dans une case. En France, la loi garantit aux femmes les mêmes droits qu’aux hommes, dans tous les domaines : l’école, le sport, le travail, le salaire, la politique.',
            es: 'En el parque, Inès quiere jugar fútbol. Un niño le dice: «El fútbol es para los niños». Esa misma semana, unos alumnos se burlan de Hugo porque baila.\n\nEstas frases son **estereotipos**: ideas preconcebidas sobre lo que las niñas o los niños «deben» querer o hacer. Encierran a cada persona en una caja. En Francia, la ley garantiza a las mujeres los mismos derechos que a los hombres en todos los ámbitos: la escuela, el deporte, el trabajo, el salario, la política.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un stéréotype, et ce qui est vrai',
            es: 'Un estereotipo y lo que es verdad',
          },
          headers: [
            { fr: 'Le stéréotype', es: 'El estereotipo' },
            { fr: 'Ce qui est vrai', es: 'Lo que es verdad' },
          ],
          rows: [
            [
              {
                fr: '« Le foot, c’est pour les garçons. »',
                es: '«El fútbol es para los niños».',
              },
              {
                fr: 'Des millions de filles et de femmes jouent au football, en club et en équipe nationale.',
                es: 'Millones de niñas y mujeres juegan fútbol, en clubes y en selecciones nacionales.',
              },
            ],
            [
              {
                fr: '« Les garçons ne pleurent pas. »',
                es: '«Los niños no lloran».',
              },
              {
                fr: 'Tout le monde peut avoir de la peine. Pleurer n’a rien à voir avec le fait d’être une fille ou un garçon.',
                es: 'Todo el mundo puede sentir tristeza. Llorar no tiene nada que ver con ser niña o niño.',
              },
            ],
            [
              {
                fr: '« Les filles sont moins fortes en maths. »',
                es: '«Las niñas son peores en matemáticas».',
              },
              {
                fr: 'Être une fille ou un garçon n’empêche personne de réussir en maths. Chacun progresse en s’entraînant.',
                es: 'Ser niña o niño no le impide a nadie tener éxito en matemáticas. Cada uno avanza practicando.',
              },
            ],
            [
              {
                fr: '« Ranger la maison, c’est le travail des mamans. »',
                es: '«Ordenar la casa es trabajo de las mamás».',
              },
              {
                fr: 'Les tâches de la maison se partagent entre tous ceux qui y vivent.',
                es: 'Las tareas de la casa se reparten entre todos los que viven en ella.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Le droit de vote des femmes',
            es: 'El derecho al voto de las mujeres',
          },
          body: {
            fr: 'La Nouvelle-Zélande a été le premier pays à donner le droit de vote aux femmes, en 1893. En France, les femmes l’ont obtenu en 1944. Au Costa Rica, c’est la Constitution de 1949 qui le leur a donné.',
            es: 'Nueva Zelanda fue el primer país en dar el derecho al voto a las mujeres, en 1893. En Francia, las mujeres lo obtuvieron en 1944. En Costa Rica, se lo dio la Constitución de 1949.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-foot',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi « Le foot, c’est pour les garçons » est-il un stéréotype ?',
              es: '¿Por qué «El fútbol es para los niños» es un estereotipo?',
            },
            options: [
              {
                id: 'idee-toute-faite',
                text: {
                  fr: 'C’est une idée toute faite sur un groupe entier, que les faits contredisent.',
                  es: 'Es una idea preconcebida sobre un grupo entero, que los hechos contradicen.',
                },
              },
              {
                id: 'dangereux',
                text: {
                  fr: 'Parce que le foot est un sport dangereux.',
                  es: 'Porque el fútbol es un deporte peligroso.',
                },
              },
              {
                id: 'aiment-pas',
                text: {
                  fr: 'Parce que les filles n’aiment pas le sport.',
                  es: 'Porque a las niñas no les gusta el deporte.',
                },
              },
            ],
            answer: 'idee-toute-faite',
            hint: {
              fr: 'Relis la définition du stéréotype, puis la première ligne du tableau.',
              es: 'Vuelve a leer la definición de estereotipo y luego la primera fila de la tabla.',
            },
            explanation: {
              fr: 'La phrase parle de toutes les filles à la fois, alors que des millions d’entre elles jouent au foot. C’est une idée toute faite.',
              es: 'La frase habla de todas las niñas a la vez, cuando millones de ellas juegan fútbol. Es una idea preconcebida.',
            },
          },
        },
      ],
    },
    {
      id: 'fait-opinion-rumeur',
      title: {
        fr: 'Distinguer un fait, une opinion et une rumeur',
        es: 'Distinguir un hecho, una opinión y un rumor',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Trois phrases entendues à la récréation : « Il a plu toute la nuit. » « La pluie, c’est triste. » « Il paraît que l’école va fermer à cause de la pluie. »\n\nLa première est un **fait** : on peut la vérifier, en regardant le sol mouillé ou un relevé météo. La deuxième est une **opinion** : elle dit ce que quelqu’un pense ou ressent, et une autre personne peut penser le contraire. La troisième est une **rumeur** : une information qui passe de bouche en bouche sans que personne sache d’où elle vient. Tant que personne ne l’a vérifiée, elle peut être vraie ou fausse.',
            es: 'Tres frases que se oyen en el recreo: «Llovió toda la noche». «La lluvia es triste». «Dicen que van a cerrar la escuela por la lluvia».\n\nLa primera es un **hecho**: se puede comprobar, mirando el suelo mojado o un registro del clima. La segunda es una **opinión**: dice lo que alguien piensa o siente, y otra persona puede pensar lo contrario. La tercera es un **rumor**: una información que pasa de boca en boca sin que nadie sepa de dónde viene. Mientras nadie la compruebe, puede ser verdadera o falsa.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Les mots qui annoncent une opinion ou une rumeur',
            es: 'Las palabras que anuncian una opinión o un rumor',
          },
          body: {
            fr: '« Je pense que », « à mon avis », « le meilleur », « nul », « magnifique » annoncent souvent une opinion.\n\n« Il paraît que » et « on m’a dit que » annoncent souvent une rumeur.',
            es: '«Creo que», «en mi opinión», «el mejor», «horrible», «precioso» anuncian a menudo una opinión.\n\n«Dicen que» y «me contaron que» anuncian a menudo un rumor.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Lis l’histoire suivante. Elle montre comment une rumeur peut devenir du harcèlement.',
            es: 'La historia que sigue está en francés, con un glosario. En resumen: en el grupo de mensajes de una clase circula un rumor, que Malik robó el balón nuevo del club. Nadie lo vio. Varios comparten el mensaje y, durante días, dejan a Malik solo en el recreo. Jade pregunta quién lo vio: nadie responde. Ella habla con la maestra, y el entrenador encuentra el balón en el depósito del club. Nunca lo habían robado.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le ballon du club',
          credit: {
            fr: 'Histoire écrite pour ce cours.',
            es: 'Historia escrita para este curso.',
          },
          paragraphs: [
            'Lundi soir, un message arrive dans le groupe de la classe : « Il paraît que Malik a volé le ballon neuf du club. » Personne ne sait qui l’a écrit en premier.',
            'Tom répond avec trois petits visages qui rient. Lucía transfère le message à ses cousins. En une heure, vingt personnes l’ont lu.',
            'Mardi, à la récréation, plus personne ne veut jouer avec Malik. Mercredi, quelqu’un écrit « voleur » sur son cahier. Malik ne dit rien, mais il ne mange plus à la cantine.',
            'Jeudi, Jade pose une question dans le groupe : « Qui a vu Malik prendre le ballon ? » Personne ne répond. Personne ne l’a vu.',
            'Jade en parle à la maîtresse. Vendredi, l’entraîneur retrouve le ballon dans le local du club, derrière les filets. Il n’avait jamais été volé.',
            'Le message a disparu du groupe. Malik, lui, se souvient de chaque jour de cette semaine.',
          ],
          glossary: [
            {
              word: 'il paraît que',
              meaning: {
                fr: 'on dit que, sans preuve',
                es: 'dicen que, sin pruebas',
              },
            },
            {
              word: 'transférer',
              meaning: {
                fr: 'envoyer à d’autres un message reçu',
                es: 'reenviar a otros un mensaje recibido',
              },
            },
            {
              word: 'la récréation',
              meaning: { fr: 'la pause dans la cour', es: 'el recreo' },
            },
            {
              word: 'la cantine',
              meaning: {
                fr: 'la salle où les élèves déjeunent',
                es: 'el comedor de la escuela',
              },
            },
            {
              word: 'l’entraîneur',
              meaning: {
                fr: 'l’adulte qui dirige les entraînements',
                es: 'el entrenador',
              },
            },
            {
              word: 'le local',
              meaning: {
                fr: 'la pièce où l’on range le matériel',
                es: 'el depósito donde se guarda el material',
              },
            },
          ],
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Qu’auraient pu faire Tom et Lucía avant de répondre ou de transférer le message ?',
              es: '¿Qué podrían haber hecho Tom y Lucía antes de responder o reenviar el mensaje?',
            },
            {
              fr: 'À partir de quel jour la rumeur est-elle devenue du harcèlement ? Pourquoi ?',
              es: '¿A partir de qué día el rumor se convirtió en acoso? ¿Por qué?',
            },
            {
              fr: 'Quelle question de Jade a montré que personne n’avait rien vu ?',
              es: '¿Qué pregunta de Jade mostró que nadie había visto nada?',
            },
            {
              fr: 'Que ressent Malik, à ton avis, et que pourrait-on faire pour lui maintenant ?',
              es: '¿Qué siente Malik, en tu opinión, y qué se podría hacer por él ahora?',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-rumeur-histoire',
            kind: 'choice',
            prompt: {
              fr: 'Dans l’histoire, quelle phrase est une rumeur ?',
              es: 'En la historia, ¿qué frase es un rumor?',
            },
            options: [
              {
                id: 'rumeur',
                text: '« Il paraît que Malik a volé le ballon neuf du club. »',
              },
              {
                id: 'question',
                text: '« Qui a vu Malik prendre le ballon ? »',
              },
              {
                id: 'fait',
                text: 'L’entraîneur retrouve le ballon dans le local du club.',
              },
            ],
            answer: 'rumeur',
            hint: {
              fr: 'Cherche la phrase qui commence par des mots qui annoncent souvent une rumeur.',
              es: 'Busca la frase que empieza con palabras que suelen anunciar un rumor.',
            },
            explanation: {
              fr: '« Il paraît que » : personne ne sait d’où vient l’information, et personne ne l’a vérifiée. Le ballon retrouvé, lui, est un fait.',
              es: '«Il paraît que» (dicen que): nadie sabe de dónde viene la información y nadie la comprobó. El balón encontrado, en cambio, es un hecho.',
            },
          },
        },
      ],
    },
    {
      id: 'verifier-une-source',
      title: {
        fr: 'Vérifier une source avant de croire ou de partager',
        es: 'Comprobar una fuente antes de creer o compartir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **source**, c’est l’endroit d’où vient une information : un journal, un site, un livre, une personne. Une source sérieuse dit qui elle est, date ce qu’elle publie et corrige ses erreurs.\n\nDans une démocratie, chacun vote et donne son avis. Pour bien choisir, il faut des informations vraies. Une fausse information inventée exprès pour tromper s’appelle de la **désinformation**.',
            es: 'Una **fuente** es el lugar de donde viene una información: un periódico, un sitio web, un libro, una persona. Una fuente seria dice quién es, pone fecha a lo que publica y corrige sus errores.\n\nEn una democracia, cada persona vota y da su opinión. Para elegir bien, hace falta información verdadera. Una información falsa inventada a propósito para engañar se llama **desinformación**.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Vérifier un message avant de le partager',
            es: 'Comprobar un mensaje antes de compartirlo',
          },
          steps: [
            {
              text: {
                fr: 'Tu reçois : « URGENT : demain, toutes les écoles du pays seront fermées. Partage vite. » D’abord, tu ne partages pas.',
                es: 'Recibes: «URGENTE: mañana cerrarán todas las escuelas del país. Compártelo rápido». Primero, no lo compartes.',
              },
            },
            {
              text: {
                fr: '**Qui parle ?** Un compte inconnu, sans nom ni site. Ce n’est ni ton école ni le ministère.',
                es: '**¿Quién habla?** Una cuenta desconocida, sin nombre ni sitio web. No es tu escuela ni el ministerio.',
              },
            },
            {
              text: {
                fr: '**De quand date-t-il ?** Le message n’a pas de date : il tourne peut-être depuis des mois.',
                es: '**¿De cuándo es?** El mensaje no tiene fecha: tal vez circula desde hace meses.',
              },
            },
            {
              text: {
                fr: '**D’autres sources sérieuses disent-elles la même chose ?** Le site de ton école et les journaux n’en parlent pas.',
                es: '**¿Otras fuentes serias dicen lo mismo?** El sitio de tu escuela y los periódicos no dicen nada.',
              },
            },
            {
              text: {
                fr: 'Aucune des trois réponses ne rassure. Tu ne partages pas, et tu en parles à un adulte.',
                es: 'Ninguna de las tres respuestas da confianza. No lo compartes y lo hablas con un adulto.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'S’exprimer, avec des limites',
            es: 'Expresarse, con límites',
          },
          body: {
            fr: 'En France, une loi de 1881 protège la liberté de la presse et la liberté d’expression. Elle punit aussi l’injure et la diffamation, c’est-à-dire accuser publiquement quelqu’un d’une faute sans pouvoir le prouver.\n\nUn pseudo ne donne pas le droit de blesser : derrière un écran, les mêmes règles s’appliquent.',
            es: 'En Francia, una ley de 1881 protege la libertad de prensa y la libertad de expresión. También castiga el insulto y la difamación, es decir, acusar públicamente a alguien de una falta sin poder probarlo.\n\nUn seudónimo no da derecho a herir: detrás de una pantalla se aplican las mismas reglas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-source-sure',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces sources est la plus sûre ?',
              es: '¿Cuál de estas fuentes es la más confiable?',
            },
            options: [
              {
                id: 'article',
                text: {
                  fr: 'Un article daté, signé, qui cite le service météo du pays, et que d’autres journaux confirment',
                  es: 'Un artículo con fecha y firma, que cita al servicio meteorológico del país, y que otros periódicos confirman',
                },
              },
              {
                id: 'video',
                text: {
                  fr: 'Une vidéo sans date, partagée 10 000 fois',
                  es: 'Un video sin fecha, compartido 10 000 veces',
                },
              },
              {
                id: 'vocal',
                text: {
                  fr: 'Un message vocal envoyé par l’ami d’un ami',
                  es: 'Un mensaje de voz enviado por el amigo de un amigo',
                },
              },
            ],
            answer: 'article',
            hint: {
              fr: 'Pose les trois questions à chaque source : qui ? quand ? d’autres sources ?',
              es: 'Hazle las tres preguntas a cada fuente: ¿quién?, ¿cuándo?, ¿otras fuentes?',
            },
            explanation: {
              fr: 'Seul l’article répond aux trois questions : on sait qui écrit, quand, et d’autres journaux disent la même chose. Le nombre de partages ne prouve rien.',
              es: 'Solo el artículo responde a las tres preguntas: se sabe quién escribe, cuándo, y otros periódicos dicen lo mismo. El número de veces que se comparte no prueba nada.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un **stéréotype** est une idée toute faite sur un groupe. Traiter quelqu’un moins bien à cause de ce qu’il est, c’est une **discrimination**, et la loi la punit.',
      es: 'Un **estereotipo** es una idea preconcebida sobre un grupo. Tratar peor a alguien por lo que es, es una **discriminación**, y la ley la castiga.',
    },
    {
      fr: 'Le **harcèlement**, ce sont des violences qui se répètent contre la même personne. Victime ou témoin, on en parle à un adulte de confiance.',
      es: 'El **acoso** son violencias que se repiten contra la misma persona. Víctima o testigo, se habla con un adulto de confianza.',
    },
    {
      fr: 'Les filles et les garçons, les femmes et les hommes ont les mêmes droits dans tous les domaines.',
      es: 'Las niñas y los niños, las mujeres y los hombres tienen los mismos derechos en todos los ámbitos.',
    },
    {
      fr: 'Un **fait** se vérifie, une **opinion** dit ce que quelqu’un pense, une **rumeur** circule sans avoir été vérifiée.',
      es: 'Un **hecho** se comprueba, una **opinión** dice lo que alguien piensa, un **rumor** circula sin que nadie lo haya comprobado.',
    },
    {
      fr: 'Avant de partager : qui parle ? de quand date l’information ? d’autres sources sérieuses disent-elles la même chose ?',
      es: 'Antes de compartir: ¿quién habla?, ¿de cuándo es la información?, ¿otras fuentes serias dicen lo mismo?',
    },
  ],
  terms: [
    {
      term: { fr: 'stéréotype', es: 'estereotipo' },
      definition: {
        fr: 'Une idée toute faite collée sur tout un groupe de personnes.',
        es: 'Una idea preconcebida que se aplica a todo un grupo de personas.',
      },
    },
    {
      term: { fr: 'discrimination', es: 'discriminación' },
      definition: {
        fr: 'Traiter une personne moins bien à cause de son origine, de son sexe, de sa religion, de son handicap ou de son apparence.',
        es: 'Tratar peor a una persona por su origen, su sexo, su religión, su discapacidad o su aspecto.',
      },
    },
    {
      term: { fr: 'harcèlement', es: 'acoso' },
      definition: {
        fr: 'Des moqueries ou des violences qui se répètent contre la même personne.',
        es: 'Burlas o violencias que se repiten contra la misma persona.',
      },
    },
    {
      term: { fr: 'témoin', es: 'testigo' },
      definition: {
        fr: 'Une personne qui voit ou entend ce qui arrive à quelqu’un d’autre.',
        es: 'Una persona que ve u oye lo que le pasa a otra.',
      },
    },
    {
      term: { fr: 'fait', es: 'hecho' },
      definition: {
        fr: 'Ce qui est arrivé ou ce qui est vrai, et que l’on peut vérifier.',
        es: 'Lo que pasó o lo que es verdad, y que se puede comprobar.',
      },
    },
    {
      term: { fr: 'opinion', es: 'opinión' },
      definition: {
        fr: 'Ce qu’une personne pense ou ressent. Une autre peut penser le contraire.',
        es: 'Lo que una persona piensa o siente. Otra puede pensar lo contrario.',
      },
    },
    {
      term: { fr: 'rumeur', es: 'rumor' },
      definition: {
        fr: 'Une information qui circule sans que personne l’ait vérifiée.',
        es: 'Una información que circula sin que nadie la haya comprobado.',
      },
    },
    {
      term: { fr: 'source', es: 'fuente' },
      definition: {
        fr: 'L’endroit d’où vient une information : un journal, un site, un livre, une personne.',
        es: 'El lugar de donde viene una información: un periódico, un sitio web, un libro, una persona.',
      },
    },
  ],
  practice: [
    {
      id: 'fait-ou-opinion',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase : est-ce un fait ou une opinion ?',
        es: 'Clasifica cada frase: ¿es un hecho o una opinión?',
      },
      categories: [
        { id: 'fait', label: { fr: 'Un fait', es: 'Un hecho' } },
        { id: 'opinion', label: { fr: 'Une opinion', es: 'Una opinión' } },
      ],
      items: [
        {
          id: 'costa-rica',
          text: {
            fr: 'Le Costa Rica est en Amérique centrale.',
            es: 'Costa Rica está en América Central.',
          },
          category: 'fait',
        },
        {
          id: 'eau',
          text: {
            fr: 'L’eau gèle à 0 °C.',
            es: 'El agua se congela a 0 °C.',
          },
          category: 'fait',
        },
        {
          id: 'semaine',
          text: {
            fr: 'Une semaine compte sept jours.',
            es: 'Una semana tiene siete días.',
          },
          category: 'fait',
        },
        {
          id: 'tour-eiffel',
          text: {
            fr: 'La tour Eiffel mesure plus de 300 mètres.',
            es: 'La torre Eiffel mide más de 300 metros.',
          },
          category: 'fait',
        },
        {
          id: 'dessert',
          text: {
            fr: 'Le riz au lait est le meilleur dessert.',
            es: 'El arroz con leche es el mejor postre.',
          },
          category: 'opinion',
        },
        {
          id: 'ecole',
          text: {
            fr: 'À mon avis, l’école devrait commencer plus tard.',
            es: 'En mi opinión, la escuela debería empezar más tarde.',
          },
          category: 'opinion',
        },
        {
          id: 'film',
          text: {
            fr: 'Ce film est trop ennuyeux.',
            es: 'Esta película es demasiado aburrida.',
          },
          category: 'opinion',
        },
        {
          id: 'volcan',
          text: {
            fr: 'Le volcan Arenal est le plus beau du monde.',
            es: 'El volcán Arenal es el más bonito del mundo.',
          },
          category: 'opinion',
        },
      ],
      hint: {
        fr: 'Peut-on vérifier la phrase, et sera-t-elle vraie pour tout le monde ? Cherche aussi les mots qui annoncent une opinion.',
        es: '¿Se puede comprobar la frase y será verdad para todo el mundo? Busca también las palabras que anuncian una opinión.',
      },
      explanation: {
        fr: 'La position d’un pays, la température où l’eau gèle, les jours de la semaine et la hauteur d’une tour se vérifient. « Le meilleur », « à mon avis », « trop ennuyeux », « le plus beau » disent ce que quelqu’un pense.',
        es: 'La ubicación de un país, la temperatura a la que se congela el agua, los días de la semana y la altura de una torre se comprueban. «El mejor», «en mi opinión», «demasiado aburrida», «el más bonito» dicen lo que alguien piensa.',
      },
    },
    {
      id: 'mots-et-definitions',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à sa définition.',
        es: 'Une cada palabra con su definición.',
      },
      pairs: [
        {
          id: 'stereotype',
          left: { fr: 'Stéréotype', es: 'Estereotipo' },
          right: {
            fr: 'Une idée toute faite sur tout un groupe',
            es: 'Una idea preconcebida sobre todo un grupo',
          },
        },
        {
          id: 'discrimination',
          left: { fr: 'Discrimination', es: 'Discriminación' },
          right: {
            fr: 'Traiter quelqu’un moins bien à cause de ce qu’il est',
            es: 'Tratar peor a alguien por lo que es',
          },
        },
        {
          id: 'harcelement',
          left: { fr: 'Harcèlement', es: 'Acoso' },
          right: {
            fr: 'Des moqueries ou des violences répétées contre la même personne',
            es: 'Burlas o violencias repetidas contra la misma persona',
          },
        },
        {
          id: 'source',
          left: { fr: 'Source', es: 'Fuente' },
          right: {
            fr: 'L’endroit d’où vient une information',
            es: 'El lugar de donde viene una información',
          },
        },
      ],
      hint: {
        fr: 'Commence par le mot dont tu es le plus sûr, puis élimine.',
        es: 'Empieza por la palabra de la que estás más seguro y luego descarta.',
      },
      explanation: {
        fr: 'Le stéréotype est une idée sur un groupe, la discrimination un traitement injuste, le harcèlement une violence qui se répète, la source l’origine d’une information.',
        es: 'El estereotipo es una idea sobre un grupo, la discriminación un trato injusto, el acoso una violencia que se repite y la fuente el origen de una información.',
      },
    },
    {
      id: 'reperer-discrimination',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces situations est une discrimination ?',
        es: '¿Cuál de estas situaciones es una discriminación?',
      },
      options: [
        {
          id: 'fille',
          text: {
            fr: 'Un club de basket refuse Awa parce qu’elle est une fille.',
            es: 'Un club de baloncesto no acepta a Awa porque es niña.',
          },
        },
        {
          id: 'complet',
          text: {
            fr: 'Un club de basket refuse Awa parce que l’équipe est complète.',
            es: 'Un club de baloncesto no acepta a Awa porque el equipo está completo.',
          },
        },
        {
          id: 'date',
          text: {
            fr: 'Un club de basket refuse Awa parce qu’elle s’est inscrite après la date limite.',
            es: 'Un club de baloncesto no acepta a Awa porque se inscribió después de la fecha límite.',
          },
        },
      ],
      answer: 'fille',
      hint: {
        fr: 'Dans quel cas Awa est-elle refusée à cause de ce qu’elle est, et non d’une règle valable pour tous ?',
        es: '¿En qué caso rechazan a Awa por lo que es, y no por una regla que vale para todos?',
      },
      explanation: {
        fr: 'Refuser Awa parce qu’elle est une fille, c’est une discrimination liée au sexe. Une équipe complète ou une date limite sont des règles valables pour tous les enfants.',
        es: 'No aceptar a Awa porque es niña es una discriminación por sexo. Un equipo completo o una fecha límite son reglas que valen para todos los niños.',
      },
    },
    {
      id: 'reperer-stereotype',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces phrases est un stéréotype ?',
        es: '¿Cuál de estas frases es un estereotipo?',
      },
      options: [
        {
          id: 'danser',
          text: {
            fr: 'Les garçons ne savent pas danser.',
            es: 'Los niños no saben bailar.',
          },
        },
        {
          id: 'hugo',
          text: {
            fr: 'Hugo fait de la danse depuis deux ans.',
            es: 'Hugo baila desde hace dos años.',
          },
        },
        {
          id: 'classe',
          text: {
            fr: 'Dans ma classe, il y a 13 filles et 12 garçons.',
            es: 'En mi clase hay 13 niñas y 12 niños.',
          },
        },
        {
          id: 'cousine',
          text: {
            fr: 'Ma cousine joue au rugby.',
            es: 'Mi prima juega rugby.',
          },
        },
      ],
      answer: 'danser',
      hint: {
        fr: 'Un stéréotype parle de tout un groupe à la fois.',
        es: 'Un estereotipo habla de todo un grupo a la vez.',
      },
      explanation: {
        fr: '« Les garçons ne savent pas danser » parle de tous les garçons, ce qui est faux. Les trois autres phrases parlent de personnes précises et peuvent se vérifier.',
        es: '«Los niños no saben bailar» habla de todos los niños, y es falso. Las otras tres frases hablan de personas concretas y se pueden comprobar.',
      },
    },
    {
      id: 'harcelement-en-ligne',
      kind: 'truefalse',
      prompt: {
        fr: 'Le harcèlement peut aussi se passer en ligne, par des messages ou des photos.',
        es: 'El acoso también puede ocurrir en línea, con mensajes o fotos.',
      },
      answer: true,
      hint: {
        fr: 'Relis la fin du premier paragraphe sur le harcèlement.',
        es: 'Vuelve a leer el final del primer párrafo sobre el acoso.',
      },
      explanation: {
        fr: 'Vrai. C’est le cyberharcèlement : les messages blessants se répètent, souvent devant beaucoup de monde, et suivent la victime jusque chez elle.',
        es: 'Verdadero. Es el ciberacoso: los mensajes hirientes se repiten, a menudo delante de mucha gente, y siguen a la víctima hasta su casa.',
      },
    },
    {
      id: 'fait-opinion-rumeur-guatemala',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon mot pour chaque phrase.',
        es: 'Elige la palabra correcta para cada frase.',
      },
      text: {
        fr: '« Le Guatemala est en Amérique centrale. » est {1}. « Le Guatemala est le plus beau pays du monde. » est {2}. « Il paraît que le Guatemala va changer de capitale. » est {3}.',
        es: '«Guatemala está en América Central» es {1}. «Guatemala es el país más bonito del mundo» es {2}. «Dicen que Guatemala va a cambiar de capital» es {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'un fait', es: 'un hecho' },
            { fr: 'une opinion', es: 'una opinión' },
            { fr: 'une rumeur', es: 'un rumor' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'un fait', es: 'un hecho' },
            { fr: 'une opinion', es: 'una opinión' },
            { fr: 'une rumeur', es: 'un rumor' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'un fait', es: 'un hecho' },
            { fr: 'une opinion', es: 'una opinión' },
            { fr: 'une rumeur', es: 'un rumor' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Se vérifie-t-elle ? Dit-elle ce que quelqu’un pense ? Commence-t-elle par « il paraît que » ?',
        es: '¿Se puede comprobar? ¿Dice lo que alguien piensa? ¿Empieza con «dicen que»?',
      },
      explanation: {
        fr: 'La place du Guatemala sur la carte se vérifie : c’est un fait. « Le plus beau » est une opinion. « Il paraît que » annonce une rumeur, que personne n’a vérifiée.',
        es: 'La ubicación de Guatemala en el mapa se comprueba: es un hecho. «El más bonito» es una opinión. «Dicen que» anuncia un rumor, que nadie comprobó.',
      },
    },
    {
      id: 'aider-en-temoin',
      kind: 'multi',
      prompt: {
        fr: 'Chaque jour, des élèves se moquent de Sami et l’empêchent de jouer. Tu en es témoin. Que peux-tu faire ?',
        es: 'Cada día, unos alumnos se burlan de Sami y no lo dejan jugar. Eres testigo. ¿Qué puedes hacer?',
      },
      options: [
        {
          id: 'adulte',
          text: {
            fr: 'Parler à un adulte de confiance.',
            es: 'Hablar con un adulto de confianza.',
          },
        },
        {
          id: 'rester',
          text: {
            fr: 'Aller vers Sami, lui parler, rester avec lui.',
            es: 'Acercarte a Sami, hablarle, quedarte con él.',
          },
        },
        {
          id: 'pas-rire',
          text: {
            fr: 'Ne pas rire et ne rien partager.',
            es: 'No reírte y no compartir nada.',
          },
        },
        {
          id: 'rire',
          text: {
            fr: 'Rire avec les autres pour ne pas être visé à ton tour.',
            es: 'Reírte con los demás para que no te ataquen a ti.',
          },
        },
        {
          id: 'insulter',
          text: {
            fr: 'Insulter ceux qui se moquent.',
            es: 'Insultar a los que se burlan.',
          },
        },
        {
          id: 'attendre',
          text: {
            fr: 'Attendre que ça passe tout seul.',
            es: 'Esperar a que se arregle solo.',
          },
        },
      ],
      answers: ['adulte', 'rester', 'pas-rire'],
      hint: {
        fr: 'Relis les étapes pour le témoin. Cherche ce qui aide Sami sans ajouter de violence.',
        es: 'Vuelve a leer los pasos para el testigo. Busca lo que ayuda a Sami sin añadir violencia.',
      },
      explanation: {
        fr: 'Soutenir Sami, ne pas rire et prévenir un adulte l’aident. Rire encourage ceux qui harcèlent, insulter ajoute de la violence, et attendre laisse Sami seul.',
        es: 'Apoyar a Sami, no reírse y avisar a un adulto lo ayudan. Reírse anima a quienes acosan, insultar añade violencia y esperar deja solo a Sami.',
      },
    },
    {
      id: 'numero-enfance',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En France, quel numéro gratuit un enfant en danger peut-il appeler ?',
        es: 'En Francia, ¿qué número gratuito puede llamar un niño en peligro?',
      },
      answers: ['119'],
      hint: {
        fr: 'Il a trois chiffres. Il est donné dans les étapes pour agir quand on est victime ou témoin.',
        es: 'Tiene tres cifras. Aparece en los pasos para actuar si eres víctima o testigo.',
      },
      explanation: {
        fr: 'Le 119 est gratuit et répond aux enfants en danger. Le 3018 répond pour le harcèlement, à l’école ou en ligne. Hors de France, un adulte de confiance peut t’aider à trouver le numéro de ton pays.',
        es: 'El 119 es gratuito y atiende a los niños en peligro. El 3018 atiende el acoso, en la escuela o en línea. Fuera de Francia, un adulto de confianza puede ayudarte a encontrar el número de tu país.',
      },
    },
    {
      id: 'etapes-pour-verifier',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes de la méthode pour vérifier une information.',
        es: 'Ordena los pasos del método para comprobar una información.',
      },
      items: [
        {
          id: 'attendre',
          text: {
            fr: 'Je ne partage pas tout de suite.',
            es: 'No comparto enseguida.',
          },
        },
        {
          id: 'qui',
          text: {
            fr: 'Je regarde qui a écrit l’information.',
            es: 'Miro quién escribió la información.',
          },
        },
        {
          id: 'quand',
          text: {
            fr: 'Je cherche sa date.',
            es: 'Busco su fecha.',
          },
        },
        {
          id: 'autres',
          text: {
            fr: 'Je vérifie si d’autres sources sérieuses disent la même chose.',
            es: 'Compruebo si otras fuentes serias dicen lo mismo.',
          },
        },
        {
          id: 'decider',
          text: {
            fr: 'Je décide de partager ou non, et j’en parle à un adulte si j’ai un doute.',
            es: 'Decido si comparto o no, y lo hablo con un adulto si tengo dudas.',
          },
        },
      ],
      hint: {
        fr: 'Relis l’ordre des trois questions dans « Vérifier un message avant de le partager ».',
        es: 'Vuelve a leer el orden de las tres preguntas en «Comprobar un mensaje antes de compartirlo».',
      },
      explanation: {
        fr: 'On s’arrête d’abord, puis on pose les trois questions dans l’ordre : qui ? quand ? d’autres sources ? On décide seulement à la fin.',
        es: 'Primero uno se detiene, luego hace las tres preguntas en orden: ¿quién?, ¿cuándo?, ¿otras fuentes? Solo al final se decide.',
      },
    },
    {
      id: 'tables-a-porter',
      kind: 'choice',
      prompt: {
        fr: 'À la fête du quartier, un adulte demande « deux garçons costauds » pour porter des tables. Mila lève la main. Que dit l’égalité ?',
        es: 'En la fiesta del barrio, un adulto pide «dos niños fuertes» para cargar mesas. Mila levanta la mano. ¿Qué dice la igualdad?',
      },
      options: [
        {
          id: 'deux-enfants',
          text: {
            fr: 'Mila peut aider aussi : l’adulte pourrait demander « deux enfants » tout simplement.',
            es: 'Mila también puede ayudar: el adulto podría pedir simplemente «dos niños o niñas».',
          },
        },
        {
          id: 'laisser',
          text: {
            fr: 'Mila doit laisser faire les garçons.',
            es: 'Mila tiene que dejar que lo hagan los niños.',
          },
        },
        {
          id: 'forts',
          text: {
            fr: 'Seuls les garçons sont assez forts pour porter des tables.',
            es: 'Solo los niños son lo bastante fuertes para cargar mesas.',
          },
        },
      ],
      answer: 'deux-enfants',
      hint: {
        fr: 'La force dépend-elle d’être une fille ou un garçon, ou de chaque personne ?',
        es: '¿La fuerza depende de ser niña o niño, o de cada persona?',
      },
      explanation: {
        fr: 'La demande de l’adulte repose sur un stéréotype. Filles et garçons peuvent porter une table : ce qui compte, c’est qui veut et peut aider.',
        es: 'El pedido del adulto se basa en un estereotipo. Niñas y niños pueden cargar una mesa: lo que cuenta es quién quiere y puede ayudar.',
      },
    },
    {
      id: 'chocolat-intelligent',
      kind: 'choice',
      prompt: {
        fr: 'Sofía lit sur un site : « Le chocolat rend plus intelligent, c’est prouvé. » Le site vend du chocolat, et elle ne trouve rien d’autre sur le sujet. Que fait-elle ?',
        es: 'Sofía lee en un sitio web: «El chocolate te hace más inteligente, está comprobado». El sitio vende chocolate y ella no encuentra nada más sobre el tema. ¿Qué hace?',
      },
      options: [
        {
          id: 'mefier',
          text: {
            fr: 'Elle se méfie : le site a intérêt à vendre, et aucune autre source sérieuse ne le dit.',
            es: 'Desconfía: el sitio quiere vender, y ninguna otra fuente seria lo dice.',
          },
        },
        {
          id: 'prouve',
          text: {
            fr: 'Elle le croit, puisque c’est écrit « c’est prouvé ».',
            es: 'Lo cree, porque dice «está comprobado».',
          },
        },
        {
          id: 'joli',
          text: {
            fr: 'Elle le croit, parce que le site est joli et bien fait.',
            es: 'Lo cree, porque el sitio es bonito y está bien hecho.',
          },
        },
        {
          id: 'partager',
          text: {
            fr: 'Elle le partage pour que ses amis décident.',
            es: 'Lo comparte para que sus amigos decidan.',
          },
        },
      ],
      answer: 'mefier',
      hint: {
        fr: 'Pose les trois questions. Qui parle ici, et qu’a-t-il à gagner ?',
        es: 'Haz las tres preguntas. ¿Quién habla aquí y qué gana con ello?',
      },
      explanation: {
        fr: 'Le site gagne de l’argent si on le croit, et personne d’autre ne confirme. « C’est prouvé » ne suffit pas : une preuve se montre et se retrouve ailleurs.',
        es: 'El sitio gana dinero si le creen, y nadie más lo confirma. «Está comprobado» no basta: una prueba se muestra y se encuentra en otras partes.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-opinion',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces phrases est une opinion ?',
        es: '¿Cuál de estas frases es una opinión?',
      },
      options: [
        {
          id: 'terre',
          text: {
            fr: 'La Terre tourne autour du Soleil.',
            es: 'La Tierra gira alrededor del Sol.',
          },
        },
        {
          id: 'nicaragua',
          text: {
            fr: 'Le Nicaragua a des volcans.',
            es: 'Nicaragua tiene volcanes.',
          },
        },
        {
          id: 'maths',
          text: {
            fr: 'Les maths, c’est la matière la plus intéressante.',
            es: 'Las matemáticas son la materia más interesante.',
          },
        },
        {
          id: 'senegal',
          text: {
            fr: 'On parle français au Sénégal.',
            es: 'En Senegal se habla francés.',
          },
        },
      ],
      answer: 'maths',
      explanation: {
        fr: '« La plus intéressante » dit ce que quelqu’un pense ; un autre élève peut préférer le dessin. Les trois autres phrases se vérifient.',
        es: '«La más interesante» dice lo que alguien piensa; otro alumno puede preferir el dibujo. Las otras tres frases se comprueban.',
      },
    },
    {
      id: 'quiz-rumeur',
      kind: 'truefalse',
      prompt: {
        fr: 'Une rumeur est toujours fausse.',
        es: 'Un rumor siempre es falso.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Une rumeur peut être vraie ou fausse. Ce qui en fait une rumeur, c’est que personne ne l’a vérifiée.',
        es: 'Falso. Un rumor puede ser verdadero o falso. Lo que lo convierte en rumor es que nadie lo comprobó.',
      },
    },
    {
      id: 'quiz-harcelement',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qui fait d’une moquerie du harcèlement ?',
        es: '¿Qué convierte una burla en acoso?',
      },
      options: [
        {
          id: 'repete',
          text: {
            fr: 'Elle se répète, jour après jour, contre la même personne.',
            es: 'Se repite, día tras día, contra la misma persona.',
          },
        },
        {
          id: 'rire',
          text: {
            fr: 'Elle fait rire beaucoup d’élèves.',
            es: 'Hace reír a muchos alumnos.',
          },
        },
        {
          id: 'une-fois',
          text: {
            fr: 'Elle arrive une seule fois, pendant une dispute.',
            es: 'Ocurre una sola vez, durante una pelea.',
          },
        },
        {
          id: 'grand',
          text: {
            fr: 'Elle vient d’un élève plus grand.',
            es: 'Viene de un alumno mayor.',
          },
        },
      ],
      answer: 'repete',
      explanation: {
        fr: 'Le harcèlement se reconnaît à la répétition contre la même personne, qui n’arrive pas à se défendre. Une dispute unique n’en est pas.',
        es: 'El acoso se reconoce por la repetición contra la misma persona, que no logra defenderse. Una pelea aislada no lo es.',
      },
    },
    {
      id: 'quiz-discriminations',
      kind: 'multi',
      prompt: {
        fr: 'Quelles situations sont des discriminations ?',
        es: '¿Qué situaciones son discriminaciones?',
      },
      options: [
        {
          id: 'religion',
          text: {
            fr: 'Refuser un enfant dans un club à cause de sa religion',
            es: 'No aceptar a un niño en un club por su religión',
          },
        },
        {
          id: 'nom',
          text: {
            fr: 'Refuser de louer un appartement à quelqu’un à cause de son nom',
            es: 'Negarse a alquilarle un apartamento a alguien por su apellido',
          },
        },
        {
          id: 'penalty',
          text: {
            fr: 'Choisir pour tirer le penalty le joueur qui marque le plus',
            es: 'Elegir para cobrar el penal al jugador que más goles mete',
          },
        },
        {
          id: 'atelier',
          text: {
            fr: 'Refuser un élève dans un atelier qui est déjà complet',
            es: 'No aceptar a un alumno en un taller que ya está lleno',
          },
        },
      ],
      answers: ['religion', 'nom'],
      explanation: {
        fr: 'La religion et le nom ne disent rien des qualités d’une personne : refuser pour ces raisons est une discrimination. Choisir le meilleur buteur ou fermer un atelier complet suit une règle valable pour tous.',
        es: 'La religión y el apellido no dicen nada de las cualidades de una persona: rechazar por esas razones es una discriminación. Elegir al mejor goleador o cerrar un taller lleno sigue una regla que vale para todos.',
      },
    },
    {
      id: 'quiz-trois-questions',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les trois questions à poser avant de partager.',
        es: 'Completa las tres preguntas que hay que hacer antes de compartir.',
      },
      text: {
        fr: '{1} parle ? De {2} date l’information ? D’autres {3} sérieuses disent-elles la même chose ?',
        es: '¿{1} habla? ¿{2} se publicó la información? ¿Otras {3} serias dicen lo mismo?',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'Qui', es: 'Quién' },
            { fr: 'Combien', es: 'Cuánto' },
            { fr: 'Pourquoi', es: 'Por qué' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'quand', es: 'Cuándo' },
            { fr: 'combien', es: 'Cuánto' },
            { fr: 'qui', es: 'Quién' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'sources', es: 'fuentes' },
            { fr: 'photos', es: 'fotos' },
            { fr: 'rumeurs', es: 'rumores' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Qui parle ? De quand date l’information ? D’autres sources sérieuses disent-elles la même chose ? Une rumeur répétée ne compte pas comme une source.',
        es: '¿Quién habla? ¿Cuándo se publicó la información? ¿Otras fuentes serias dicen lo mismo? Un rumor repetido no cuenta como fuente.',
      },
    },
    {
      id: 'quiz-memes-droits',
      kind: 'choice',
      prompt: {
        fr: 'Que dit la loi, en France, sur les femmes et les hommes ?',
        es: '¿Qué dice la ley en Francia sobre las mujeres y los hombres?',
      },
      options: [
        {
          id: 'memes-droits',
          text: {
            fr: 'Ils ont les mêmes droits dans tous les domaines.',
            es: 'Tienen los mismos derechos en todos los ámbitos.',
          },
        },
        {
          id: 'metiers',
          text: {
            fr: 'Certains métiers sont interdits aux femmes.',
            es: 'Algunos oficios están prohibidos para las mujeres.',
          },
        },
        {
          id: 'ecole',
          text: {
            fr: 'Les garçons ont plus de droits à l’école.',
            es: 'Los niños tienen más derechos en la escuela.',
          },
        },
        {
          id: 'vote',
          text: {
            fr: 'Les femmes doivent être plus âgées que les hommes pour voter.',
            es: 'Las mujeres votan a una edad mayor que los hombres.',
          },
        },
      ],
      answer: 'memes-droits',
      explanation: {
        fr: 'La loi garantit aux femmes les mêmes droits qu’aux hommes, à l’école, au travail, dans le sport et pour voter.',
        es: 'La ley garantiza a las mujeres los mismos derechos que a los hombres, en la escuela, en el trabajo, en el deporte y para votar.',
      },
    },
    {
      id: 'quiz-prevenir',
      kind: 'truefalse',
      prompt: {
        fr: 'Prévenir un adulte quand un camarade est harcelé, c’est « cafter » : mieux vaut se taire.',
        es: 'Avisar a un adulto cuando acosan a un compañero es ser «soplón»: es mejor callarse.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Prévenir un adulte protège la victime. Se taire laisse le harcèlement continuer.',
        es: 'Falso. Avisar a un adulto protege a la víctima. Callarse deja que el acoso continúe.',
      },
    },
    {
      id: 'quiz-pseudo',
      kind: 'choice',
      prompt: {
        fr: 'Sous un pseudo, Kenji veut écrire en ligne qu’un camarade est un voleur, sans aucune preuve. Est-ce permis ?',
        es: 'Con un seudónimo, Kenji quiere escribir en internet que un compañero es un ladrón, sin ninguna prueba. ¿Está permitido?',
      },
      options: [
        {
          id: 'interdit',
          text: {
            fr: 'Non : accuser quelqu’un sans preuve peut être puni, même sous un pseudo.',
            es: 'No: acusar a alguien sin pruebas puede castigarse, incluso con un seudónimo.',
          },
        },
        {
          id: 'internet',
          text: {
            fr: 'Oui : sur Internet, on peut tout écrire.',
            es: 'Sí: en internet se puede escribir cualquier cosa.',
          },
        },
        {
          id: 'pseudo',
          text: {
            fr: 'Oui, puisque personne ne connaît son vrai nom.',
            es: 'Sí, porque nadie conoce su nombre real.',
          },
        },
        {
          id: 'drole',
          text: {
            fr: 'Oui, si le message est drôle.',
            es: 'Sí, si el mensaje es gracioso.',
          },
        },
      ],
      answer: 'interdit',
      explanation: {
        fr: 'La liberté d’expression a des limites : la loi punit la diffamation, c’est-à-dire accuser publiquement sans preuve. Un pseudo ne change pas les règles.',
        es: 'La libertad de expresión tiene límites: la ley castiga la difamación, es decir, acusar públicamente sin pruebas. Un seudónimo no cambia las reglas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'reconnaitre-un-fait',
      front: {
        fr: 'Comment reconnaître un fait ?',
        es: '¿Cómo se reconoce un hecho?',
      },
      back: {
        fr: 'On peut le vérifier, et il est vrai pour tout le monde.',
        es: 'Se puede comprobar, y es verdad para todo el mundo.',
      },
    },
    {
      id: 'opinion',
      front: {
        fr: 'Qu’est-ce qu’une opinion ?',
        es: '¿Qué es una opinión?',
      },
      back: {
        fr: 'Ce que quelqu’un pense ou ressent. D’autres peuvent penser le contraire.',
        es: 'Lo que alguien piensa o siente. Otros pueden pensar lo contrario.',
      },
    },
    {
      id: 'rumeur',
      front: {
        fr: 'Qu’est-ce qu’une rumeur ?',
        es: '¿Qué es un rumor?',
      },
      back: {
        fr: 'Une information qui circule sans que personne l’ait vérifiée. Elle peut être vraie ou fausse.',
        es: 'Una información que circula sin que nadie la haya comprobado. Puede ser verdadera o falsa.',
      },
    },
    {
      id: 'discrimination',
      front: {
        fr: 'Qu’est-ce qu’une discrimination ?',
        es: '¿Qué es una discriminación?',
      },
      back: {
        fr: 'Traiter quelqu’un moins bien à cause de son origine, de son sexe, de sa religion, de son handicap ou de son apparence.',
        es: 'Tratar peor a alguien por su origen, su sexo, su religión, su discapacidad o su aspecto.',
      },
    },
    {
      id: 'harcelement',
      front: {
        fr: 'Qu’est-ce qui distingue le harcèlement d’une dispute ?',
        es: '¿Qué diferencia el acoso de una pelea?',
      },
      back: {
        fr: 'Il se répète contre la même personne, qui n’arrive pas à se défendre.',
        es: 'Se repite contra la misma persona, que no logra defenderse.',
      },
    },
    {
      id: 'role-du-temoin',
      front: {
        fr: 'Que fait le témoin d’un harcèlement ?',
        es: '¿Qué hace el testigo de un acoso?',
      },
      back: {
        fr: 'Il ne rit pas, ne partage rien, soutient la victime et prévient un adulte.',
        es: 'No se ríe, no comparte nada, apoya a la víctima y avisa a un adulto.',
      },
    },
    {
      id: 'trois-questions',
      front: {
        fr: 'Quelles questions poser avant de partager une information ?',
        es: '¿Qué preguntas hay que hacer antes de compartir una información?',
      },
      back: {
        fr: 'Qui parle ? De quand date-t-elle ? D’autres sources sérieuses disent-elles la même chose ?',
        es: '¿Quién habla? ¿De cuándo es? ¿Otras fuentes serias dicen lo mismo?',
      },
    },
  ],
}
