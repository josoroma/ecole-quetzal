import type { Lesson } from '@/lib/content/schema'

export const CM2_ANGLAIS_HELLO: Lesson = {
  slug: 'hello',
  title: {
    fr: 'Saluer et te présenter en anglais',
    es: 'Saludar y presentarte en inglés',
  },
  summary: {
    fr: "Tu vas dire bonjour, donner ton nom, ton âge et ta ville, et dire comment tu vas. Tu poseras aussi ces questions à quelqu'un.",
    es: 'Vas a saludar, decir tu nombre, tu edad y tu ciudad, y contar cómo estás. También le harás esas preguntas a otra persona.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais saluer et dire au revoir selon le moment de la journée.',
      es: 'Sé saludar y despedirme según el momento del día.',
    },
    {
      fr: "Je sais dire mon nom, mon âge, où j'habite et comment je vais.",
      es: 'Sé decir mi nombre, mi edad, dónde vivo y cómo estoy.',
    },
    {
      fr: "Je sais poser ces questions à quelqu'un et comprendre sa réponse.",
      es: 'Sé hacerle esas preguntas a alguien y entender su respuesta.',
    },
    {
      fr: 'Je sais comprendre les consignes de la classe en anglais.',
      es: 'Sé entender las instrucciones de la clase en inglés.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'saluer',
      title: {
        fr: 'Dire bonjour et au revoir',
        es: 'Decir hola y adiós',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une nouvelle élève arrive dans ton club de football. Elle vient de Nairobi, au Kenya, et parle anglais. Le premier mot à lui dire est **Hello**.\n\nAvec un ami, tu peux dire « Hi », qui est plus familier. Pour partir, tu dis « Goodbye » ou, plus court, « Bye ».',
            es: 'Una alumna nueva llega a tu club de fútbol. Viene de Nairobi, en Kenia, y habla inglés. La primera palabra que le dices es **Hello**.\n\nCon un amigo puedes decir « Hi », que es más informal. Para irte dices « Goodbye » o, más corto, « Bye ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le mot change avec le moment de la journée.',
            es: 'La palabra cambia según el momento del día.',
          },
          headers: [
            { fr: 'Anglais', es: 'Inglés' },
            { fr: 'Quand ?', es: '¿Cuándo?' },
            { fr: 'En français', es: 'En español' },
          ],
          rows: [
            [
              'Good morning',
              {
                fr: "le matin, jusqu'à midi",
                es: 'por la mañana, hasta el mediodía',
              },
              { fr: 'Bonjour', es: 'Buenos días' },
            ],
            [
              'Good afternoon',
              { fr: "l'après-midi", es: 'por la tarde' },
              { fr: 'Bonjour', es: 'Buenas tardes' },
            ],
            [
              'Good evening',
              {
                fr: 'le soir, quand tu arrives',
                es: 'por la noche, cuando llegas',
              },
              { fr: 'Bonsoir', es: 'Buenas noches' },
            ],
            [
              'Good night',
              {
                fr: "le soir, en partant ou avant d'aller dormir",
                es: 'por la noche, al irte o antes de ir a dormir',
              },
              { fr: 'Bonne nuit', es: 'Buenas noches' },
            ],
            [
              'See you tomorrow',
              { fr: 'quand tu pars', es: 'cuando te vas' },
              { fr: 'À demain', es: 'Hasta mañana' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un seul « bonjour », deux mots anglais',
            es: '« Buenas noches » son dos expresiones en inglés',
          },
          body: {
            fr: "En français, « bonjour » sert du matin jusqu'à la fin de l'après-midi. En anglais, tu changes à midi : « Good morning » le matin, « Good afternoon » l'après-midi.\n\n« Good night » ne sert jamais à saluer en arrivant. Il se dit en partant le soir ou avant d'aller dormir, comme « bonne nuit ».",
            es: 'En español, « buenas noches » sirve para llegar y para despedirse. En inglés hay dos expresiones: « Good evening » cuando llegas y « Good night » cuando te vas a dormir.\n\nSi saludas con « Good night », la otra persona entiende que ya te vas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-apres-midi',
            kind: 'choice',
            prompt: {
              fr: 'Il est 3 heures de l’après-midi. Tu entres dans une boutique à Londres. Que dis-tu ?',
              es: 'Son las 3 de la tarde. Entras en una tienda en Londres. ¿Qué dices?',
            },
            options: [
              { id: 'afternoon', text: 'Good afternoon' },
              { id: 'morning', text: 'Good morning' },
              { id: 'night', text: 'Good night' },
              { id: 'bye', text: 'Goodbye' },
            ],
            answer: 'afternoon',
            hint: {
              fr: 'Midi est passé, mais ce n’est pas encore le soir.',
              es: 'Ya pasó el mediodía, pero todavía no es de noche.',
            },
            explanation: {
              fr: 'Après midi, on salue avec « Good afternoon ». « Good morning » sert le matin et « Good night » sert pour aller dormir.',
              es: 'Después del mediodía se saluda con « Good afternoon ». « Good morning » es para la mañana y « Good night » es para ir a dormir.',
            },
          },
        },
      ],
    },
    {
      id: 'nom-et-age',
      title: {
        fr: 'Donner ton nom et ton âge',
        es: 'Decir tu nombre y tu edad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Après « Hello », l'autre personne veut savoir qui tu es. Tu réponds **My name is…** ou, plus court, **I'm…** suivi de ton prénom.\n\nPour ton âge, tu dis **I'm ten** ou **I'm ten years old**. Les deux phrases veulent dire « J'ai dix ans ».",
            es: "Después de « Hello », la otra persona quiere saber quién eres. Respondes **My name is…** o, más corto, **I'm…** seguido de tu nombre.\n\nPara tu edad dices **I'm ten** o **I'm ten years old**. Las dos frases significan « Tengo diez años ».",
          },
        },
        {
          kind: 'table',
          caption: {
            fr: "À l'oral, on raccourcit : l'apostrophe prend la place de la lettre qui disparaît.",
            es: 'Al hablar se acorta: el apóstrofo ocupa el lugar de la letra que desaparece.',
          },
          headers: [
            { fr: 'Forme longue', es: 'Forma larga' },
            { fr: 'Forme courte', es: 'Forma corta' },
            { fr: 'Sens', es: 'Significado' },
          ],
          rows: [
            ['I am', "I'm", { fr: 'je suis', es: 'yo soy, yo estoy' }],
            ['You are', "You're", { fr: 'tu es', es: 'tú eres, tú estás' }],
            ['My name is', "My name's", { fr: "je m'appelle", es: 'me llamo' }],
            ['What is', "What's", { fr: 'quel est', es: 'cuál es' }],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: "L'âge se dit avec « be »",
            es: 'La edad se dice con « be »',
          },
          body: {
            fr: "En français, tu dis « j'ai dix ans » avec le verbe avoir. En anglais, l'âge se dit avec le verbe **be** (être) : « I am ten ». La phrase « I have ten years » est une erreur.\n\nAutre piège : le **h** de « hello » se prononce. Souffle un peu d'air, comme pour faire de la buée sur une vitre.",
            es: 'En español dices « tengo diez años » con el verbo tener. En inglés la edad se dice con el verbo **be** (ser o estar): « I am ten ». La frase « I have ten years » es un error.\n\nOtra trampa: en inglés el sujeto se dice siempre. « Soy Ana » es « I am Ana », nunca « Am Ana ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-age',
            kind: 'choice',
            prompt: {
              fr: 'Comment dis-tu « J’ai onze ans » ?',
              es: '¿Cómo dices « Tengo once años »?',
            },
            options: [
              { id: 'be', text: "I'm eleven." },
              { id: 'have', text: 'I have eleven years.' },
              { id: 'years', text: "I'm eleven years." },
              { id: 'sans-verbe', text: 'I eleven.' },
            ],
            answer: 'be',
            hint: {
              fr: 'Quel verbe l’anglais emploie-t-il pour l’âge ?',
              es: '¿Qué verbo usa el inglés para la edad?',
            },
            explanation: {
              fr: 'L’âge se dit avec be : « I’m eleven » ou « I’m eleven years old ». Si tu écris « years », il faut aussi « old ».',
              es: 'La edad se dice con be: « I’m eleven » o « I’m eleven years old ». Si escribes « years », también hace falta « old ».',
            },
          },
        },
      ],
    },
    {
      id: 'ville-et-humeur',
      title: {
        fr: 'Dire où tu habites et comment tu vas',
        es: 'Decir dónde vives y cómo estás',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour dire où tu habites, tu dis **I live in** suivi de ta ville ou de ton pays : « I live in Dakar », « I live in Costa Rica ».\n\nQuand on te demande « How are you? », tu réponds avec **I'm** et un mot qui dit comment tu vas : « I'm fine, thank you ».",
            es: "Para decir dónde vives dices **I live in** seguido de tu ciudad o de tu país: « I live in Dakar », « I live in Costa Rica ».\n\nCuando te preguntan « How are you? », respondes con **I'm** y una palabra que dice cómo estás: « I'm fine, thank you ».",
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les mots pour dire comment tu vas',
            es: 'Las palabras para decir cómo estás',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'fine',
                translation: { fr: 'bien', es: 'bien' },
                picture: '🙂',
              },
              {
                word: 'great',
                translation: { fr: 'très bien', es: 'muy bien' },
                picture: '😀',
              },
              {
                word: 'happy',
                translation: {
                  fr: 'content, contente',
                  es: 'contento, contenta',
                },
                picture: '😊',
              },
              {
                word: 'sad',
                translation: { fr: 'triste', es: 'triste' },
                picture: '😢',
              },
              {
                word: 'tired',
                translation: {
                  fr: 'fatigué, fatiguée',
                  es: 'cansado, cansada',
                },
                picture: '😴',
              },
              {
                word: 'hungry',
                translation: { fr: 'qui a faim', es: 'con hambre' },
                picture: '😋',
              },
              {
                word: 'cold',
                translation: { fr: 'qui a froid', es: 'con frío' },
                picture: '🥶',
              },
              {
                word: 'ill',
                translation: { fr: 'malade', es: 'enfermo, enferma' },
                picture: '🤒',
              },
            ],
          },
          caption: {
            fr: "Écoute chaque mot, puis dis la phrase entière à voix haute : « I'm tired ». Aux États-Unis, « ill » se dit plutôt « sick ».",
            es: "Escucha cada palabra y luego di la frase completa en voz alta: « I'm tired ». En Estados Unidos, « ill » se dice más bien « sick ».",
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: '« Be » là où le français dit « avoir »',
            es: '« Be » donde el español dice « tener »',
          },
          body: {
            fr: "J'ai dix ans, j'ai faim, j'ai froid : le français emploie avoir. L'anglais emploie **be** dans les trois cas : « I'm ten », « I'm hungry », « I'm cold ».",
            es: "Tengo diez años, tengo hambre, tengo frío: el español usa tener. El inglés usa **be** en los tres casos: « I'm ten », « I'm hungry », « I'm cold ».",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ville',
            kind: 'cloze',
            prompt: {
              fr: 'Complète la présentation de Malik.',
              es: 'Completa la presentación de Malik.',
            },
            text: "Hello, I'm Malik. I {1} in Dakar. I'm {2}, thank you.",
            gaps: [
              { id: '1', options: ['live', 'is', 'have'], answer: 0 },
              { id: '2', options: ['fine', 'live', 'name'], answer: 0 },
            ],
            hint: {
              fr: 'Le premier trou parle de la ville, le second dit comment va Malik.',
              es: 'El primer espacio habla de la ciudad; el segundo dice cómo está Malik.',
            },
            explanation: {
              fr: '« I live in Dakar » dit où Malik habite. « I’m fine, thank you » dit qu’il va bien.',
              es: '« I live in Dakar » dice dónde vive Malik. « I’m fine, thank you » dice que está bien.',
            },
          },
        },
      ],
    },
    {
      id: 'poser-les-questions',
      title: {
        fr: 'Poser les questions à ton tour',
        es: 'Hacer tú las preguntas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Tu sais répondre. Pour qu'il y ait une conversation, il te reste à poser les questions. Chaque réponse que tu connais a la sienne.",
            es: 'Ya sabes responder. Para que haya una conversación te falta hacer las preguntas. Cada respuesta que conoces tiene la suya.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre questions et leur réponse.',
            es: 'Cuatro preguntas y su respuesta.',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Réponse', es: 'Respuesta' },
            { fr: 'Sens de la question', es: 'Significado de la pregunta' },
          ],
          rows: [
            [
              "What's your name?",
              'My name is Lina.',
              { fr: "Comment t'appelles-tu ?", es: '¿Cómo te llamas?' },
            ],
            [
              'How old are you?',
              "I'm ten.",
              { fr: 'Quel âge as-tu ?', es: '¿Cuántos años tienes?' },
            ],
            [
              'Where do you live?',
              'I live in Lima.',
              { fr: 'Où habites-tu ?', es: '¿Dónde vives?' },
            ],
            [
              'How are you?',
              "I'm fine, thank you.",
              { fr: 'Comment vas-tu ?', es: '¿Cómo estás?' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Renvoyer la question',
            es: 'Devolver la pregunta',
          },
          body: {
            fr: "Pour renvoyer une question sans la répéter, tu dis **And you?** : « I'm fine, thank you. And you? »",
            es: "Para devolver una pregunta sin repetirla dices **And you?**: « I'm fine, thank you. And you? »",
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: "Le point d'interrogation est collé au mot",
            es: 'Un solo signo de pregunta',
          },
          body: {
            fr: "En français, tu laisses une espace avant le point d'interrogation. En anglais, il est collé au dernier mot : « How are you? »",
            es: 'En inglés no existen los signos « ¿ » ni « ¡ ». La pregunta lleva un solo signo, al final: « How are you? »',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Lina et Kofi font connaissance',
            es: 'Lina y Kofi se conocen',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Lina',
                text: "Hello! My name's Lina. What's your name?",
                translation: {
                  fr: "Bonjour ! Je m'appelle Lina. Comment t'appelles-tu ?",
                  es: '¡Hola! Me llamo Lina. ¿Cómo te llamas?',
                },
              },
              {
                speaker: 'Kofi',
                text: "Hi, Lina. I'm Kofi.",
                translation: {
                  fr: "Salut, Lina. Moi, c'est Kofi.",
                  es: 'Hola, Lina. Yo soy Kofi.',
                },
              },
              {
                speaker: 'Lina',
                text: 'How are you, Kofi?',
                translation: {
                  fr: 'Comment vas-tu, Kofi ?',
                  es: '¿Cómo estás, Kofi?',
                },
              },
              {
                speaker: 'Kofi',
                text: "I'm fine, thank you. And you?",
                translation: {
                  fr: 'Je vais bien, merci. Et toi ?',
                  es: 'Estoy bien, gracias. ¿Y tú?',
                },
              },
              {
                speaker: 'Lina',
                text: "I'm great. How old are you?",
                translation: {
                  fr: 'Très bien. Quel âge as-tu ?',
                  es: 'Muy bien. ¿Cuántos años tienes?',
                },
              },
              {
                speaker: 'Kofi',
                text: "I'm eleven. And you?",
                translation: {
                  fr: "J'ai onze ans. Et toi ?",
                  es: 'Tengo once años. ¿Y tú?',
                },
              },
              {
                speaker: 'Lina',
                text: "I'm ten. Where do you live?",
                translation: {
                  fr: "J'ai dix ans. Où habites-tu ?",
                  es: 'Tengo diez años. ¿Dónde vives?',
                },
              },
              {
                speaker: 'Kofi',
                text: 'I live in Accra, in Ghana.',
                translation: {
                  fr: "J'habite à Accra, au Ghana.",
                  es: 'Vivo en Accra, en Ghana.',
                },
              },
              {
                speaker: 'Lina',
                text: 'I live in San José, in Costa Rica.',
                translation: {
                  fr: "J'habite à San José, au Costa Rica.",
                  es: 'Vivo en San José, en Costa Rica.',
                },
              },
              {
                speaker: 'Kofi',
                text: 'Nice to meet you, Lina.',
                translation: {
                  fr: 'Content de te rencontrer, Lina.',
                  es: 'Mucho gusto, Lina.',
                },
              },
              {
                speaker: 'Lina',
                text: 'Nice to meet you too. Goodbye!',
                translation: {
                  fr: 'Moi aussi. Au revoir !',
                  es: 'Igualmente. ¡Adiós!',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute le dialogue en entier. Rejoue-le ensuite avec quelqu’un : tu es Lina, puis tu es Kofi.',
            es: 'Escucha el diálogo completo. Después repítelo con alguien: primero eres Lina y luego eres Kofi.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-age',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Remets les mots dans l’ordre pour demander son âge à quelqu’un.',
              es: 'Ordena las palabras para preguntarle la edad a alguien.',
            },
            items: [
              { id: 'how', text: 'How' },
              { id: 'old', text: 'old' },
              { id: 'are', text: 'are' },
              { id: 'you', text: 'you?' },
            ],
            hint: {
              fr: 'La question commence par le mot qui porte la majuscule.',
              es: 'La pregunta empieza con la palabra que lleva mayúscula.',
            },
            explanation: {
              fr: '« How old are you? » Mot à mot : « combien vieux es-tu ? ». La question emploie be, comme la réponse « I’m ten ».',
              es: '« How old are you? » Palabra por palabra: « ¿qué tan viejo eres? ». La pregunta usa be, igual que la respuesta « I’m ten ».',
            },
          },
        },
      ],
    },
    {
      id: 'en-classe',
      title: {
        fr: 'Comprendre les consignes de la classe',
        es: 'Entender las instrucciones de la clase',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Dans un cours d'anglais, l'enseignant donne ses consignes en anglais. Elles sont courtes et commencent par un verbe : « Listen », « Look », « Sit down ».\n\nAjoute **please** pour demander poliment, et dis **thank you** quand on t'aide.",
            es: 'En una clase de inglés, el maestro da sus instrucciones en inglés. Son cortas y empiezan con un verbo: « Listen », « Look », « Sit down ».\n\nAñade **please** para pedir con amabilidad y di **thank you** cuando te ayudan.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les consignes de la classe',
            es: 'Las instrucciones de la clase',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'Listen',
                translation: { fr: 'Écoute', es: 'Escucha' },
                picture: '👂',
              },
              {
                word: 'Look',
                translation: { fr: 'Regarde', es: 'Mira' },
                picture: '👀',
              },
              {
                word: 'Read',
                translation: { fr: 'Lis', es: 'Lee' },
                picture: '📖',
              },
              {
                word: 'Write',
                translation: { fr: 'Écris', es: 'Escribe' },
                picture: '✏️',
              },
              {
                word: 'Repeat',
                translation: { fr: 'Répète', es: 'Repite' },
                picture: '🔁',
              },
              {
                word: 'Sit down',
                translation: { fr: 'Assieds-toi', es: 'Siéntate' },
                picture: '🪑',
              },
              {
                word: 'Stand up',
                translation: { fr: 'Lève-toi', es: 'Ponte de pie' },
                picture: '🧍',
              },
              {
                word: 'Open your book',
                translation: { fr: 'Ouvre ton livre', es: 'Abre tu libro' },
                picture: '📗',
              },
              {
                word: 'Close your book',
                translation: { fr: 'Ferme ton livre', es: 'Cierra tu libro' },
                picture: '📕',
              },
              {
                word: 'Put your hand up',
                translation: { fr: 'Lève la main', es: 'Levanta la mano' },
                picture: '✋',
              },
            ],
          },
          caption: {
            fr: 'Écoute une consigne et fais le geste. Demande ensuite à quelqu’un de te donner les consignes dans le désordre.',
            es: 'Escucha una instrucción y haz el gesto. Después pídele a alguien que te dé las instrucciones en desorden.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-consigne',
            kind: 'choice',
            prompt: {
              fr: 'Ton enseignant dit « Listen, please ». Que fais-tu ?',
              es: 'Tu maestro dice « Listen, please ». ¿Qué haces?',
            },
            options: [
              { id: 'ecouter', text: { fr: 'J’écoute.', es: 'Escucho.' } },
              { id: 'regarder', text: { fr: 'Je regarde.', es: 'Miro.' } },
              { id: 'lire', text: { fr: 'Je lis.', es: 'Leo.' } },
              { id: 'repeter', text: { fr: 'Je répète.', es: 'Repito.' } },
            ],
            answer: 'ecouter',
            hint: {
              fr: 'Deux consignes commencent par la lettre L. L’une est pour les yeux, l’autre pour les oreilles.',
              es: 'Dos instrucciones empiezan con la letra L. Una es para los ojos y la otra para los oídos.',
            },
            explanation: {
              fr: '« Listen » veut dire « écoute ». « Look » veut dire « regarde ».',
              es: '« Listen » significa « escucha ». « Look » significa « mira ».',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Avoir dix ans dans une école anglaise',
            es: 'Tener diez años en una escuela inglesa',
          },
          body: {
            fr: "En Angleterre, un élève de dix ou onze ans est en **Year 6**, la dernière année de l'école primaire. Aux États-Unis, il est en « fifth grade ».\n\nDans beaucoup d'écoles anglaises, les élèves appellent leur enseignante « Miss » et leur enseignant « Sir ».",
            es: 'En Inglaterra, un alumno de diez u once años está en **Year 6**, el último año de la escuela primaria. En Estados Unidos está en « fifth grade ».\n\nEn muchas escuelas inglesas, los alumnos llaman « Miss » a su maestra y « Sir » a su maestro.',
          },
        },
      ],
    },
    {
      id: 'lire-et-parler',
      title: {
        fr: 'Lire un message et te présenter',
        es: 'Leer un mensaje y presentarte',
      },
      blocks: [
        {
          kind: 'reading',
          language: 'en',
          title: 'A message from Aroha',
          paragraphs: [
            'Hello! My name is Aroha. I am eleven years old.',
            'I live in Wellington, in New Zealand.',
            'Today I am happy, but I am a little tired.',
            'What is your name? How are you?',
          ],
          glossary: [
            { word: 'today', meaning: { fr: "aujourd'hui", es: 'hoy' } },
            { word: 'but', meaning: { fr: 'mais', es: 'pero' } },
            { word: 'a little', meaning: { fr: 'un peu', es: 'un poco' } },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lecture',
            kind: 'choice',
            prompt: {
              fr: 'Comment Aroha va-t-elle aujourd’hui ?',
              es: '¿Cómo está Aroha hoy?',
            },
            options: [
              {
                id: 'contente-fatiguee',
                text: {
                  fr: 'Elle est contente, mais un peu fatiguée.',
                  es: 'Está contenta, pero un poco cansada.',
                },
              },
              {
                id: 'triste-fatiguee',
                text: {
                  fr: 'Elle est triste et un peu fatiguée.',
                  es: 'Está triste y un poco cansada.',
                },
              },
              {
                id: 'contente-faim',
                text: {
                  fr: 'Elle est contente, mais elle a faim.',
                  es: 'Está contenta, pero tiene hambre.',
                },
              },
              {
                id: 'malade',
                text: { fr: 'Elle est malade.', es: 'Está enferma.' },
              },
            ],
            answer: 'contente-fatiguee',
            hint: {
              fr: 'Relis la phrase qui commence par « Today ».',
              es: 'Vuelve a leer la frase que empieza con « Today ».',
            },
            explanation: {
              fr: '« Happy » veut dire contente et « tired » veut dire fatiguée. « A little » veut dire un peu.',
              es: '« Happy » significa contenta y « tired » significa cansada. « A little » significa un poco.',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'À toi : parle, puis écris',
            es: 'Tu turno: habla y luego escribe',
          },
          body: {
            fr: 'Présente-toi à voix haute à un adulte ou à un ami : ton nom, ton âge, ta ville, comment tu vas. Pose-lui ensuite deux questions du tableau.\n\nÉcris enfin ta réponse à Aroha dans ton cahier, en quatre phrases, sur le modèle de son message.',
            es: 'Preséntate en voz alta ante un adulto o un amigo: tu nombre, tu edad, tu ciudad, cómo estás. Después hazle dos preguntas de la tabla.\n\nPor último, escribe en tu cuaderno tu respuesta a Aroha, en cuatro frases, siguiendo el modelo de su mensaje.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "**Good morning** le matin, **Good afternoon** l'après-midi, **Good evening** le soir en arrivant, **Good night** pour aller dormir.",
      es: '**Good morning** por la mañana, **Good afternoon** por la tarde, **Good evening** al llegar por la noche, **Good night** para ir a dormir.',
    },
    {
      fr: "Pour te présenter : **My name is…**, **I'm ten**, **I live in…**, **I'm fine**.",
      es: "Para presentarte: **My name is…**, **I'm ten**, **I live in…**, **I'm fine**.",
    },
    {
      fr: "L'âge se dit avec **be** : « I'm ten » ou « I'm ten years old ». On n'emploie pas « have ».",
      es: "La edad se dice con **be**: « I'm ten » o « I'm ten years old ». No se usa « have ».",
    },
    {
      fr: "Chaque réponse a sa question : **What's your name?**, **How old are you?**, **Where do you live?**, **How are you?**",
      es: "Cada respuesta tiene su pregunta: **What's your name?**, **How old are you?**, **Where do you live?**, **How are you?**",
    },
    {
      fr: '« And you? » renvoie la question. « Please » et « thank you » rendent la demande polie.',
      es: '« And you? » devuelve la pregunta. « Please » y « thank you » vuelven amable la petición.',
    },
  ],
  terms: [
    {
      term: 'be',
      definition: {
        fr: 'Le verbe être. Il sert à dire son nom, son âge et comment on va.',
        es: 'El verbo ser o estar. Sirve para decir el nombre, la edad y cómo está uno.',
      },
    },
    {
      term: { fr: 'forme courte', es: 'forma corta' },
      definition: {
        fr: "Deux mots réunis par une apostrophe : « I am » devient « I'm ».",
        es: "Dos palabras unidas por un apóstrofo: « I am » se convierte en « I'm ».",
      },
    },
    {
      term: 'years old',
      definition: {
        fr: "Les mots que l'on peut ajouter après l'âge : « I'm ten years old ».",
        es: "Las palabras que se pueden añadir después de la edad: « I'm ten years old ».",
      },
    },
    {
      term: 'please',
      definition: {
        fr: "S'il te plaît ou s'il vous plaît : le mot qui rend une demande polie.",
        es: 'Por favor: la palabra que vuelve amable una petición.',
      },
    },
    {
      term: 'Nice to meet you',
      definition: {
        fr: "Ce que l'on dit à quelqu'un que l'on rencontre pour la première fois.",
        es: 'Lo que se le dice a alguien al conocerlo por primera vez.',
      },
    },
  ],
  practice: [
    {
      id: 'salutations-sens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot anglais à son sens.',
        es: 'Une cada palabra inglesa con su significado.',
      },
      pairs: [
        {
          id: 'morning',
          left: 'Good morning',
          right: { fr: 'Bonjour (le matin)', es: 'Buenos días' },
        },
        {
          id: 'bye',
          left: 'Goodbye',
          right: { fr: 'Au revoir', es: 'Adiós' },
        },
        {
          id: 'night',
          left: 'Good night',
          right: {
            fr: 'Bonne nuit',
            es: 'Buenas noches (para ir a dormir)',
          },
        },
        {
          id: 'thanks',
          left: 'Thank you',
          right: { fr: 'Merci', es: 'Gracias' },
        },
        {
          id: 'please',
          left: 'Please',
          right: { fr: "S'il te plaît", es: 'Por favor' },
        },
      ],
      hint: {
        fr: 'Commence par les mots dont tu es sûr. Les autres se placent ensuite.',
        es: 'Empieza por las palabras de las que estás seguro. Las demás se colocan después.',
      },
      explanation: {
        fr: '« Good morning » salue le matin, « Good night » se dit avant de dormir. « Please » demande, « Thank you » remercie.',
        es: '« Good morning » saluda por la mañana y « Good night » se dice antes de dormir. « Please » pide y « Thank you » agradece.',
      },
    },
    {
      id: 'moment-coucher',
      kind: 'choice',
      prompt: {
        fr: 'Tu vas te coucher. Que dis-tu à ta famille ?',
        es: 'Te vas a acostar. ¿Qué le dices a tu familia?',
      },
      options: [
        { id: 'night', text: 'Good night' },
        { id: 'evening', text: 'Good evening' },
        { id: 'morning', text: 'Good morning' },
        { id: 'hello', text: 'Hello' },
      ],
      answer: 'night',
      hint: {
        fr: 'Deux salutations servent le soir. Une seule se dit avant de dormir.',
        es: 'Dos saludos sirven por la noche. Solo uno se dice antes de dormir.',
      },
      explanation: {
        fr: '« Good night » se dit en allant dormir. « Good evening » se dit le soir en arrivant.',
        es: '« Good night » se dice al ir a dormir. « Good evening » se dice por la noche al llegar.',
      },
    },
    {
      id: 'arriver-partir',
      kind: 'classify',
      prompt: {
        fr: 'Dis-tu ce mot quand tu arrives ou quand tu pars ?',
        es: '¿Dices esta palabra cuando llegas o cuando te vas?',
      },
      categories: [
        { id: 'arriver', label: { fr: 'Quand j’arrive', es: 'Cuando llego' } },
        { id: 'partir', label: { fr: 'Quand je pars', es: 'Cuando me voy' } },
      ],
      items: [
        { id: 'hello', text: 'Hello', category: 'arriver' },
        { id: 'goodbye', text: 'Goodbye', category: 'partir' },
        { id: 'hi', text: 'Hi', category: 'arriver' },
        { id: 'tomorrow', text: 'See you tomorrow', category: 'partir' },
        { id: 'evening', text: 'Good evening', category: 'arriver' },
        { id: 'night', text: 'Good night', category: 'partir' },
        { id: 'morning', text: 'Good morning', category: 'arriver' },
        { id: 'bye', text: 'Bye', category: 'partir' },
      ],
      hint: {
        fr: 'Pense au tableau des salutations : laquelle se dit avant de dormir ?',
        es: 'Piensa en la tabla de los saludos: ¿cuál se dice antes de dormir?',
      },
      explanation: {
        fr: '« Hello », « Hi », « Good morning » et « Good evening » ouvrent la rencontre. « Goodbye », « Bye », « See you tomorrow » et « Good night » la terminent.',
        es: '« Hello », « Hi », « Good morning » y « Good evening » abren el encuentro. « Goodbye », « Bye », « See you tomorrow » y « Good night » lo terminan.',
      },
    },
    {
      id: 'completer-presentation',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la présentation de Yuki.',
        es: 'Completa la presentación de Yuki.',
      },
      text: 'Hello, my {1} is Yuki. I {2} ten years old. I {3} in Osaka.',
      gaps: [
        { id: '1', options: ['name', 'am', 'old'], answer: 0 },
        { id: '2', options: ['am', 'have', 'is'], answer: 0 },
        { id: '3', options: ['live', 'have', 'name'], answer: 0 },
      ],
      hint: {
        fr: 'Une phrase donne le nom, une autre l’âge, la dernière la ville.',
        es: 'Una frase da el nombre, otra la edad y la última la ciudad.',
      },
      explanation: {
        fr: '« My name is Yuki », « I am ten years old », « I live in Osaka ». L’âge se dit avec « am », pas avec « have ».',
        es: '« My name is Yuki », « I am ten years old », « I live in Osaka ». La edad se dice con « am », no con « have ».',
      },
    },
    {
      id: 'ordre-nom',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander son nom à quelqu’un.',
        es: 'Ordena las palabras para preguntarle el nombre a alguien.',
      },
      items: [
        { id: 'what', text: 'What' },
        { id: 'is', text: 'is' },
        { id: 'your', text: 'your' },
        { id: 'name', text: 'name?' },
      ],
      hint: {
        fr: 'Le verbe « is » vient juste après le mot interrogatif.',
        es: 'El verbo « is » va justo después de la palabra interrogativa.',
      },
      explanation: {
        fr: '« What is your name? » À l’oral, on raccourcit : « What’s your name? »',
        es: '« What is your name? » Al hablar se acorta: « What’s your name? »',
      },
    },
    {
      id: 'question-reponse',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque question à sa réponse.',
        es: 'Une cada pregunta con su respuesta.',
      },
      pairs: [
        { id: 'nom', left: "What's your name?", right: "I'm Samir." },
        { id: 'age', left: 'How old are you?', right: "I'm eleven." },
        { id: 'ville', left: 'Where do you live?', right: 'I live in Tunis.' },
        {
          id: 'humeur',
          left: 'How are you?',
          right: "I'm fine, thank you.",
        },
      ],
      hint: {
        fr: 'Regarde le début de chaque question : What, How old, Where, How.',
        es: 'Mira el principio de cada pregunta: What, How old, Where, How.',
      },
      explanation: {
        fr: '« What » demande le nom, « How old » l’âge, « Where » le lieu. « How are you? » demande comment tu vas.',
        es: '« What » pregunta el nombre, « How old » la edad y « Where » el lugar. « How are you? » pregunta cómo estás.',
      },
    },
    {
      id: 'ecrire-verbe-age',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le mot qui manque : « I ___ ten years old. »',
        es: 'Escribe la palabra que falta: « I ___ ten years old. »',
      },
      answers: ['am', "'m"],
      hint: {
        fr: 'C’est le verbe be, à la forme qui va avec « I ».',
        es: 'Es el verbo be, en la forma que va con « I ».',
      },
      explanation: {
        fr: '« I am ten years old. » L’âge se dit avec be. La forme courte est « I’m ».',
        es: '« I am ten years old. » La edad se dice con be. La forma corta es « I’m ».',
      },
    },
    {
      id: 'have-pour-age',
      kind: 'truefalse',
      prompt: {
        fr: '« I have ten years » est une phrase correcte pour dire son âge.',
        es: '« I have ten years » es una frase correcta para decir la edad.',
      },
      answer: false,
      hint: {
        fr: 'Compare avec la phrase de Kofi dans le dialogue.',
        es: 'Compara con la frase de Kofi en el diálogo.',
      },
      explanation: {
        fr: 'Faux. L’âge se dit avec be : « I’m ten » ou « I’m ten years old ».',
        es: 'Falso. La edad se dice con be: « I’m ten » o « I’m ten years old ».',
      },
    },
    {
      id: 'reponses-how-are-you',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases répondent à « How are you? » ?',
        es: '¿Qué frases responden a « How are you? »?',
      },
      options: [
        { id: 'fine', text: "I'm fine, thank you." },
        { id: 'tired', text: "I'm tired." },
        { id: 'ten', text: "I'm ten." },
        { id: 'great', text: "I'm great." },
        { id: 'quito', text: 'I live in Quito.' },
      ],
      answers: ['fine', 'tired', 'great'],
      hint: {
        fr: '« How are you? » demande comment tu vas, pas ton âge ni ta ville.',
        es: '« How are you? » pregunta cómo estás, no tu edad ni tu ciudad.',
      },
      explanation: {
        fr: '« Fine », « tired » et « great » disent comment on va. « I’m ten » répond à « How old are you? » et « I live in Quito » à « Where do you live? ».',
        es: '« Fine », « tired » y « great » dicen cómo está uno. « I’m ten » responde a « How old are you? » y « I live in Quito » a « Where do you live? ».',
      },
    },
    {
      id: 'consigne-livre',
      kind: 'choice',
      prompt: {
        fr: 'Ton enseignante dit « Open your book, please ». Que fais-tu ?',
        es: 'Tu maestra dice « Open your book, please ». ¿Qué haces?',
      },
      options: [
        {
          id: 'ouvrir',
          text: { fr: 'J’ouvre mon livre.', es: 'Abro mi libro.' },
        },
        {
          id: 'fermer',
          text: { fr: 'Je ferme mon livre.', es: 'Cierro mi libro.' },
        },
        {
          id: 'lire',
          text: { fr: 'Je lis à voix haute.', es: 'Leo en voz alta.' },
        },
        { id: 'lever', text: { fr: 'Je me lève.', es: 'Me pongo de pie.' } },
      ],
      answer: 'ouvrir',
      hint: {
        fr: '« Open » et « close » sont deux contraires.',
        es: '« Open » y « close » son dos contrarios.',
      },
      explanation: {
        fr: '« Open your book » veut dire « ouvre ton livre ». Pour le fermer, la consigne est « Close your book ».',
        es: '« Open your book » significa « abre tu libro ». Para cerrarlo, la instrucción es « Close your book ».',
      },
    },
    {
      id: 'probleme-zoe',
      kind: 'choice',
      prompt: {
        fr: 'Zoé a onze ans et habite à Montréal. Quelle présentation est correcte ?',
        es: 'Zoé tiene once años y vive en Montreal. ¿Qué presentación es correcta?',
      },
      options: [
        {
          id: 'juste',
          text: "Hello, I'm Zoé. I'm eleven. I live in Montreal.",
        },
        {
          id: 'have',
          text: "Hello, I'm Zoé. I have eleven years. I live in Montreal.",
        },
        {
          id: 'sans-is',
          text: "Hello, my name Zoé. I'm eleven. I live in Montreal.",
        },
        {
          id: 'at',
          text: "Hello, I'm Zoé. I'm eleven years. I live at Montreal.",
        },
      ],
      answer: 'juste',
      hint: {
        fr: 'Vérifie trois choses : le verbe du nom, le verbe de l’âge, le petit mot devant la ville.',
        es: 'Revisa tres cosas: el verbo del nombre, el verbo de la edad y la palabra corta delante de la ciudad.',
      },
      explanation: {
        fr: 'Le nom et l’âge se disent avec be : « I’m Zoé », « I’m eleven ». Devant une ville, on dit « in » : « I live in Montreal ».',
        es: 'El nombre y la edad se dicen con be: « I’m Zoé », « I’m eleven ». Delante de una ciudad se dice « in »: « I live in Montreal ».',
      },
    },
    {
      id: 'probleme-rencontre',
      kind: 'cloze',
      prompt: {
        fr: 'Tu rencontres Alex. Choisis le début de chaque question pour qu’elle aille avec sa réponse.',
        es: 'Conoces a Alex. Elige el principio de cada pregunta para que corresponda a su respuesta.',
      },
      text: "{1} your name? My name's Alex. {2} are you? I'm eleven. {3} do you live? I live in Lima.",
      gaps: [
        { id: '1', options: ["What's", 'How', 'Where'], answer: 0 },
        { id: '2', options: ['How old', 'How', 'What'], answer: 0 },
        { id: '3', options: ['Where', 'What', 'How old'], answer: 0 },
      ],
      hint: {
        fr: 'Lis d’abord la réponse d’Alex, puis cherche la question qui la demande.',
        es: 'Lee primero la respuesta de Alex y luego busca la pregunta que la pide.',
      },
      explanation: {
        fr: 'Alex donne son nom, puis son âge, puis sa ville. Les questions sont « What’s your name? », « How old are you? » et « Where do you live? ».',
        es: 'Alex da su nombre, luego su edad y luego su ciudad. Las preguntas son « What’s your name? », « How old are you? » y « Where do you live? ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-matin',
      kind: 'choice',
      prompt: {
        fr: 'Il est 8 heures du matin. Tu arrives à l’école. Que dis-tu ?',
        es: 'Son las 8 de la mañana. Llegas a la escuela. ¿Qué dices?',
      },
      options: [
        { id: 'morning', text: 'Good morning' },
        { id: 'afternoon', text: 'Good afternoon' },
        { id: 'night', text: 'Good night' },
        { id: 'bye', text: 'Goodbye' },
      ],
      answer: 'morning',
      explanation: {
        fr: 'Le matin, jusqu’à midi, on salue avec « Good morning ».',
        es: 'Por la mañana, hasta el mediodía, se saluda con « Good morning ».',
      },
    },
    {
      id: 'quiz-good-night',
      kind: 'truefalse',
      prompt: {
        fr: '« Good night » se dit pour saluer quelqu’un que l’on rencontre le soir.',
        es: '« Good night » se dice para saludar a alguien con quien te encuentras por la noche.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. En arrivant le soir, on dit « Good evening ». « Good night » se dit pour aller dormir.',
        es: 'Falso. Al llegar por la noche se dice « Good evening ». « Good night » se dice para ir a dormir.',
      },
    },
    {
      id: 'quiz-se-presenter',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la présentation d’Omar.',
        es: 'Completa la presentación de Omar.',
      },
      text: 'My name {1} Omar. I {2} eleven. I live {3} Cairo.',
      gaps: [
        { id: '1', options: ['is', 'am', 'are'], answer: 0 },
        { id: '2', options: ['am', 'have', 'is'], answer: 0 },
        { id: '3', options: ['in', 'at', 'to'], answer: 0 },
      ],
      explanation: {
        fr: '« My name is Omar », « I am eleven », « I live in Cairo ». Le nom et l’âge se disent avec be, la ville avec « in ».',
        es: '« My name is Omar », « I am eleven », « I live in Cairo ». El nombre y la edad se dicen con be; la ciudad, con « in ».',
      },
    },
    {
      id: 'quiz-age',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases sont correctes pour dire « J’ai douze ans » ?',
        es: '¿Qué frases son correctas para decir « Tengo doce años »?',
      },
      options: [
        { id: 'court', text: "I'm twelve." },
        { id: 'long', text: 'I am twelve years old.' },
        { id: 'have', text: 'I have twelve years.' },
        { id: 'years', text: "I'm twelve years." },
      ],
      answers: ['court', 'long'],
      explanation: {
        fr: 'L’âge se dit avec be. On peut s’arrêter au nombre ou ajouter « years old », mais pas « years » tout seul.',
        es: 'La edad se dice con be. Puedes detenerte en el número o añadir « years old », pero no « years » solo.',
      },
    },
    {
      id: 'quiz-ou-habites-tu',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander à quelqu’un où il habite.',
        es: 'Ordena las palabras para preguntarle a alguien dónde vive.',
      },
      items: [
        { id: 'where', text: 'Where' },
        { id: 'do', text: 'do' },
        { id: 'you', text: 'you' },
        { id: 'live', text: 'live?' },
      ],
      explanation: {
        fr: '« Where do you live? » La réponse commence par « I live in… ».',
        es: '« Where do you live? » La respuesta empieza con « I live in… ».',
      },
    },
    {
      id: 'quiz-questions',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque question à son sens.',
        es: 'Une cada pregunta con su significado.',
      },
      pairs: [
        {
          id: 'nom',
          left: "What's your name?",
          right: { fr: "Comment t'appelles-tu ?", es: '¿Cómo te llamas?' },
        },
        {
          id: 'age',
          left: 'How old are you?',
          right: { fr: 'Quel âge as-tu ?', es: '¿Cuántos años tienes?' },
        },
        {
          id: 'humeur',
          left: 'How are you?',
          right: { fr: 'Comment vas-tu ?', es: '¿Cómo estás?' },
        },
        {
          id: 'ville',
          left: 'Where do you live?',
          right: { fr: 'Où habites-tu ?', es: '¿Dónde vives?' },
        },
      ],
      explanation: {
        fr: '« How old are you? » demande l’âge et « How are you? » demande comment tu vas. Le mot « old » fait la différence.',
        es: '« How old are you? » pregunta la edad y « How are you? » pregunta cómo estás. La palabra « old » marca la diferencia.',
      },
    },
    {
      id: 'quiz-please',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le mot anglais qui veut dire « s’il te plaît ».',
        es: 'Escribe la palabra inglesa que significa « por favor ».',
      },
      answers: ['please'],
      explanation: {
        fr: '« Please » rend une demande polie : « Sit down, please ».',
        es: '« Please » vuelve amable una petición: « Sit down, please ».',
      },
    },
    {
      id: 'quiz-consigne',
      kind: 'choice',
      prompt: {
        fr: 'Ton enseignant dit « Sit down, please ». Que fais-tu ?',
        es: 'Tu maestro dice « Sit down, please ». ¿Qué haces?',
      },
      options: [
        { id: 'asseoir', text: { fr: 'Je m’assieds.', es: 'Me siento.' } },
        { id: 'lever', text: { fr: 'Je me lève.', es: 'Me pongo de pie.' } },
        {
          id: 'main',
          text: { fr: 'Je lève la main.', es: 'Levanto la mano.' },
        },
        {
          id: 'fermer',
          text: { fr: 'Je ferme mon livre.', es: 'Cierro mi libro.' },
        },
      ],
      answer: 'asseoir',
      explanation: {
        fr: '« Sit down » veut dire « assieds-toi ». Son contraire est « Stand up », « lève-toi ».',
        es: '« Sit down » significa « siéntate ». Su contrario es « Stand up », « ponte de pie ».',
      },
    },
  ],
  flashcards: [
    {
      id: 'bonjour-matin',
      front: {
        fr: 'Comment salues-tu quelqu’un le matin ?',
        es: '¿Cómo saludas a alguien por la mañana?',
      },
      back: 'Good morning',
    },
    {
      id: 'dire-nom',
      front: {
        fr: 'Comment dis-tu « Je m’appelle… » ?',
        es: '¿Cómo dices « Me llamo… »?',
      },
      back: "My name is… / I'm…",
    },
    {
      id: 'dire-age',
      front: {
        fr: 'Comment dis-tu « J’ai dix ans » ?',
        es: '¿Cómo dices « Tengo diez años »?',
      },
      back: {
        fr: "I'm ten. Avec be, pas avec have.",
        es: "I'm ten. Con be, no con have.",
      },
    },
    {
      id: 'demander-age',
      front: {
        fr: 'Comment demandes-tu son âge à quelqu’un ?',
        es: '¿Cómo le preguntas la edad a alguien?',
      },
      back: 'How old are you?',
    },
    {
      id: 'demander-ville',
      front: {
        fr: 'Comment demandes-tu à quelqu’un où il habite ?',
        es: '¿Cómo le preguntas a alguien dónde vive?',
      },
      back: 'Where do you live?',
    },
    {
      id: 'how-are-you',
      front: {
        fr: 'Que réponds-tu à « How are you? » quand tu vas bien ?',
        es: '¿Qué respondes a « How are you? » cuando estás bien?',
      },
      back: "I'm fine, thank you. And you?",
    },
    {
      id: 'sit-down',
      front: {
        fr: 'Que veut dire « Sit down, please » ?',
        es: '¿Qué significa « Sit down, please »?',
      },
      back: {
        fr: "Assieds-toi, s'il te plaît.",
        es: 'Siéntate, por favor.',
      },
    },
  ],
}
