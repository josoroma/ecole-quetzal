import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_ANGLAIS_RIGHT_NOW_AND_YESTERDAY: Lesson = {
  slug: 'right-now-and-yesterday',
  title: {
    fr: 'Right now and yesterday : dire ce qui se passe et ce que tu as fait',
    es: 'Right now and yesterday: decir lo que pasa ahora y lo que hiciste',
  },
  summary: {
    fr: "Tu vas dire ce qui se passe en ce moment avec be + -ing, puis raconter ta journée d'hier au prétérit, avec was, were et les verbes en -ed. Tu apprendras aussi quelques verbes irréguliers très fréquents.",
    es: 'Vas a decir lo que pasa en este momento con be + -ing y después contar tu día de ayer en pasado simple, con was, were y los verbos en -ed. También vas a aprender algunos verbos irregulares muy frecuentes.',
  },
  minutes: 55,
  objectives: [
    {
      fr: 'Je sais dire ce qui se passe en ce moment avec am, is, are et un verbe en -ing.',
      es: 'Sé decir lo que pasa en este momento con am, is, are y un verbo en -ing.',
    },
    {
      fr: 'Je sais choisir entre le présent simple, pour une habitude, et be + -ing, pour ce qui se passe maintenant.',
      es: 'Sé elegir entre el presente simple, para una costumbre, y be + -ing, para lo que pasa ahora.',
    },
    {
      fr: 'Je sais employer was et were pour parler du passé.',
      es: 'Sé usar was y were para hablar del pasado.',
    },
    {
      fr: 'Je sais mettre un verbe régulier au prétérit et prononcer la terminaison -ed.',
      es: 'Sé poner un verbo regular en pasado simple y pronunciar la terminación -ed.',
    },
    {
      fr: "Je sais raconter ma journée d'hier avec quelques verbes irréguliers fréquents.",
      es: 'Sé contar mi día de ayer con algunos verbos irregulares frecuentes.',
    },
  ],
  programme: ['anglais-college-2025'],
  sections: [
    {
      id: 'right-now',
      title: {
        fr: 'Dire ce qui se passe en ce moment',
        es: 'Decir lo que pasa en este momento',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "C'est samedi. Mei vit à Manchester, en Angleterre. Diego vit à San José, au Costa Rica. Ils s'appellent en vidéo. À Manchester, il est quatre heures de l'après-midi ; à San José, il est dix heures du matin.\n\nDiego demande : *What are you doing?* Mei répond : *I'm sitting in the kitchen. It's raining. My dad is cooking.* Pour dire ce qui se passe **au moment où l'on parle**, l'anglais emploie **be + verbe en -ing** : *am*, *is* ou *are*, puis le verbe avec la terminaison *-ing*.",
            es: "Es sábado. Mei vive en Manchester, en Inglaterra. Diego vive en San José, Costa Rica. Hacen una videollamada. En Manchester son las cuatro de la tarde; en San José, las diez de la mañana.\n\nDiego pregunta: *What are you doing?* Mei responde: *I'm sitting in the kitchen. It's raining. My dad is cooking.* Para decir lo que pasa **en el momento en que se habla**, el inglés usa **be + verbo en -ing**: *am*, *is* o *are*, y después el verbo con la terminación *-ing*.",
          },
        },
        {
          kind: 'visual',
          title: { fr: 'read avec be + -ing', es: 'read con be + -ing' },
          visual: {
            kind: 'conjugation',
            verb: 'read',
            tense: { fr: 'présent en be + -ing', es: 'presente continuo' },
            forms: [
              { pronoun: 'I', stem: 'am read', ending: 'ing' },
              { pronoun: 'you', stem: 'are read', ending: 'ing' },
              { pronoun: 'he', stem: 'is read', ending: 'ing' },
              { pronoun: 'she', stem: 'is read', ending: 'ing' },
              { pronoun: 'we', stem: 'are read', ending: 'ing' },
              { pronoun: 'they', stem: 'are read', ending: 'ing' },
            ],
          },
          caption: {
            fr: "Be change avec le sujet ; le verbe garde toujours sa terminaison -ing. À l'oral : I'm, you're, he's, she's, we're, they're.",
            es: "Be cambia con el sujeto; el verbo conserva siempre su terminación -ing. Al hablar: I'm, you're, he's, she's, we're, they're.",
          },
        },
        {
          kind: 'lab',
          title: {
            fr: "Ce qu'ils sont en train de faire",
            es: 'Lo que están haciendo',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'reading',
                translation: {
                  fr: 'en train de lire (read)',
                  es: 'leyendo (read)',
                },
                picture: '📖',
              },
              {
                word: 'writing',
                translation: {
                  fr: "en train d'écrire (write)",
                  es: 'escribiendo (write)',
                },
                picture: '✏️',
              },
              {
                word: 'cooking',
                translation: {
                  fr: 'en train de cuisiner (cook)',
                  es: 'cocinando (cook)',
                },
                picture: '🍳',
              },
              {
                word: 'eating',
                translation: {
                  fr: 'en train de manger (eat)',
                  es: 'comiendo (eat)',
                },
                picture: '🍽️',
              },
              {
                word: 'sleeping',
                translation: {
                  fr: 'en train de dormir (sleep)',
                  es: 'durmiendo (sleep)',
                },
                picture: '😴',
              },
              {
                word: 'swimming',
                translation: {
                  fr: 'en train de nager (swim)',
                  es: 'nadando (swim)',
                },
                picture: '🏊',
              },
              {
                word: 'running',
                translation: {
                  fr: 'en train de courir (run)',
                  es: 'corriendo (run)',
                },
                picture: '🏃',
              },
              {
                word: 'dancing',
                translation: {
                  fr: 'en train de danser (dance)',
                  es: 'bailando (dance)',
                },
                picture: '💃',
              },
              {
                word: 'singing',
                translation: {
                  fr: 'en train de chanter (sing)',
                  es: 'cantando (sing)',
                },
                picture: '🎤',
              },
              {
                word: 'playing football',
                translation: {
                  fr: 'en train de jouer au foot (play)',
                  es: 'jugando al fútbol (play)',
                },
                picture: '⚽',
              },
              {
                word: 'watching TV',
                translation: {
                  fr: 'en train de regarder la télé (watch)',
                  es: 'viendo televisión (watch)',
                },
                picture: '📺',
              },
              {
                word: "It's raining.",
                translation: {
                  fr: 'Il pleut, en ce moment (rain).',
                  es: 'Está lloviendo (rain).',
                },
                picture: '🌧️',
              },
            ],
          },
          caption: {
            fr: 'Dis chaque mot à voix haute. Regarde comment s’écrivent swimming, running, writing et dancing.',
            es: 'Di cada palabra en voz alta. Fíjate en cómo se escriben swimming, running, writing y dancing.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Écrire la terminaison -ing',
            es: 'Escribir la terminación -ing',
          },
          headers: [
            { fr: 'Le verbe…', es: 'El verbo…' },
            { fr: 'On écrit', es: 'Se escribe' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'cas général', es: 'caso general' },
              '+ ing',
              'read → reading, play → playing',
            ],
            [
              { fr: 'finit par un e muet', es: 'termina en e muda' },
              { fr: 'on enlève le e', es: 'se quita la e' },
              'write → writing, dance → dancing',
            ],
            [
              {
                fr: "n'a qu'une syllabe et finit par une seule voyelle + une consonne (sauf w, x, y)",
                es: 'tiene una sola sílaba y termina en una sola vocal + consonante (salvo w, x, y)',
              },
              { fr: 'on double la consonne', es: 'se duplica la consonante' },
              'swim → swimming, run → running, sit → sitting',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Je lis » : deux traductions possibles',
            es: 'Ni sin be, ni sin sujeto',
          },
          body: {
            fr: "En français, « je lis » peut vouloir dire « je lis souvent » ou « je suis en train de lire ». L'anglais sépare les deux. Pour ce qui se passe maintenant, il faut **deux morceaux** : *be* et le verbe en *-ing*.\n\n*I reading* et *I am read* sont faux. La forme juste est *I am reading*, ou *I'm reading*.",
            es: "El español también tiene esta forma: «estoy leyendo». Por eso *I'm reading* te resultará familiar. La trampa está en el sujeto. En español dices «Está lloviendo», sin sujeto. En inglés el sujeto va siempre: *It's raining*, nunca *Is raining*.\n\nTampoco se puede quitar *be*: *I reading* es incorrecto. Se dice *I'm reading*.",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sleeping',
            kind: 'choice',
            prompt: {
              fr: 'Le bébé de la voisine dort, en ce moment. Quelle phrase le dit ?',
              es: 'El bebé de la vecina está durmiendo en este momento. ¿Qué frase lo dice?',
            },
            options: [
              { id: 'a', text: 'The baby is sleeping.' },
              { id: 'b', text: 'The baby sleeps.' },
              { id: 'c', text: 'The baby is sleep.' },
              { id: 'd', text: 'The baby sleeping.' },
            ],
            answer: 'a',
            hint: {
              fr: 'Il faut deux morceaux : be, et le verbe en -ing.',
              es: 'Hacen falta dos piezas: be y el verbo en -ing.',
            },
            explanation: {
              fr: '« The baby is sleeping. » : ça se passe maintenant, donc be + -ing. « The baby sleeps » dirait une habitude : le bébé dort, en général.',
              es: '«The baby is sleeping.»: pasa ahora, así que be + -ing. «The baby sleeps» diría una costumbre: el bebé duerme, en general.',
            },
          },
        },
      ],
    },
    {
      id: 'habit-or-now',
      title: {
        fr: 'Choisir entre habitude et maintenant',
        es: 'Elegir entre costumbre y ahora',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Tous les samedis matin, Diego joue au foot avec son équipe. Aujourd'hui, il ne joue pas : il parle avec Mei.\n\n*Diego plays football every Saturday.* C'est une **habitude** : présent simple. *Today he isn't playing. He's talking to Mei.* C'est **en ce moment** : be + -ing. Pour la négation, *not* se place après *be* ; pour la question, *be* passe devant le sujet : *Are you listening?*",
            es: "Todos los sábados por la mañana, Diego juega al fútbol con su equipo. Hoy no juega: está hablando con Mei.\n\n*Diego plays football every Saturday.* Es una **costumbre**: presente simple. *Today he isn't playing. He's talking to Mei.* Es **en este momento**: be + -ing. En la negación, *not* va después de *be*; en la pregunta, *be* va delante del sujeto: *Are you listening?*",
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les mots qui aident à choisir',
            es: 'Las palabras que ayudan a elegir',
          },
          headers: [
            {
              fr: 'Présent simple : une habitude',
              es: 'Presente simple: una costumbre',
            },
            {
              fr: 'be + -ing : en ce moment',
              es: 'be + -ing: en este momento',
            },
          ],
          rows: [
            ['every day, every Saturday', 'now, right now'],
            ['usually, often, sometimes', 'at the moment'],
            ['always, never, on Mondays', 'Look! Listen!'],
            [
              'I play football every Saturday.',
              "I'm talking to Mei right now.",
            ],
            ["He doesn't play on Sundays.", "He isn't playing today."],
            ['Do you play football?', 'Are you playing football?'],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Mei et Diego en appel vidéo',
            es: 'Mei y Diego en videollamada',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Diego',
                text: 'Hi, Mei. What are you doing?',
                translation: {
                  fr: "Salut, Mei. Qu'est-ce que tu fais ?",
                  es: 'Hola, Mei. ¿Qué estás haciendo?',
                },
              },
              {
                speaker: 'Mei',
                text: "I'm drinking hot chocolate in the kitchen. It's raining here.",
                translation: {
                  fr: 'Je bois un chocolat chaud dans la cuisine. Ici, il pleut.',
                  es: 'Estoy tomando chocolate caliente en la cocina. Aquí está lloviendo.',
                },
              },
              {
                speaker: 'Diego',
                text: "It's sunny here. I'm sitting in the garden with my dog.",
                translation: {
                  fr: 'Ici, il fait beau. Je suis assis dans le jardin avec mon chien.',
                  es: 'Aquí hace sol. Estoy sentado en el jardín con mi perro.',
                },
              },
              {
                speaker: 'Mei',
                text: 'Is your dog sleeping?',
                translation: {
                  fr: 'Ton chien dort ?',
                  es: '¿Tu perro está durmiendo?',
                },
              },
              {
                speaker: 'Diego',
                text: "No, he isn't. He's eating my shoe.",
                translation: {
                  fr: 'Non. Il est en train de manger ma chaussure.',
                  es: 'No. Se está comiendo mi zapato.',
                },
              },
              {
                speaker: 'Mei',
                text: 'Do you play football on Saturdays?',
                translation: {
                  fr: 'Tu joues au foot le samedi ?',
                  es: '¿Juegas al fútbol los sábados?',
                },
              },
              {
                speaker: 'Diego',
                text: "Yes, I usually play with my team. But today I'm not playing. I'm talking to you.",
                translation: {
                  fr: "Oui, d'habitude je joue avec mon équipe. Mais aujourd'hui, je ne joue pas. Je parle avec toi.",
                  es: 'Sí, normalmente juego con mi equipo. Pero hoy no estoy jugando. Estoy hablando contigo.',
                },
              },
              {
                speaker: 'Mei',
                text: "And your sister? What's she doing?",
                translation: {
                  fr: "Et ta sœur ? Qu'est-ce qu'elle fait ?",
                  es: '¿Y tu hermana? ¿Qué está haciendo?',
                },
              },
              {
                speaker: 'Diego',
                text: "She's doing her homework. She always does her homework on Saturday morning.",
                translation: {
                  fr: 'Elle fait ses devoirs. Elle fait toujours ses devoirs le samedi matin.',
                  es: 'Está haciendo la tarea. Siempre hace la tarea los sábados por la mañana.',
                },
              },
              {
                speaker: 'Mei',
                text: 'Listen! My brother is singing in the shower.',
                translation: {
                  fr: 'Écoute. Mon frère chante sous la douche.',
                  es: 'Escucha. Mi hermano está cantando en la ducha.',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute et répète chaque réplique. Pour chaque phrase, demande-toi : habitude ou en ce moment ? Rejoue ensuite la scène avec un adulte, en disant ce que tu fais vraiment.',
            es: 'Escucha y repite cada réplica. En cada frase pregúntate: ¿costumbre o en este momento? Después representa la escena con un adulto, diciendo lo que estás haciendo de verdad.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le test de « en train de »',
            es: '«¿Qué haces?» tiene dos respuestas',
          },
          body: {
            fr: "En français, « Je joue au foot » peut être une habitude ou ce que tu fais maintenant. Pour choisir en anglais, essaie de dire « je suis **en train de** jouer ». Si la phrase garde son sens, c'est be + -ing : *I'm playing*. Sinon, c'est le présent simple : *I play*.\n\nCertains verbes restent au présent simple, même pour maintenant : *like*, *love*, *want*, *know*. On dit *I like this song*, et non *I'm liking this song*.",
            es: 'En español, «¿Qué haces?» puede preguntar qué haces ahora o a qué te dedicas. El inglés separa las dos preguntas. *What are you doing?* pregunta qué haces en este momento. *What do you do?* pregunta por tus costumbres y, entre adultos, por su trabajo.\n\nAlgunos verbos se quedan en presente simple, incluso para ahora: *like*, *love*, *want*, *know*. Se dice *I like this song*, y no *I’m liking this song*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-habit-now',
            kind: 'cloze',
            prompt: {
              fr: 'Complète avec la bonne forme.',
              es: 'Completa con la forma correcta.',
            },
            text: 'Mei {1} to school every day. Right now, she {2} a film.',
            gaps: [
              { id: '1', options: ['walks', 'is walking'], answer: 0 },
              { id: '2', options: ['watches', 'is watching'], answer: 1 },
            ],
            hint: {
              fr: 'Cherche les mots qui disent quand : every day, right now.',
              es: 'Busca las palabras que dicen cuándo: every day, right now.',
            },
            explanation: {
              fr: '« Every day » annonce une habitude : walks, au présent simple. « Right now » annonce ce qui se passe maintenant : is watching.',
              es: '«Every day» anuncia una costumbre: walks, en presente simple. «Right now» anuncia lo que pasa ahora: is watching.',
            },
          },
        },
      ],
    },
    {
      id: 'was-were',
      title: {
        fr: 'Parler du passé avec was et were',
        es: 'Hablar del pasado con was y were',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Diego demande : *How was your Friday?* Mei raconte : *Yesterday was Bonfire Night. It was cold, but the fireworks were great.*\n\nAu passé, ici au **prétérit**, le verbe *be* a deux formes : **was** avec *I*, *he*, *she*, *it*, et **were** avec *you*, *we*, *they*. Elles servent pour tout ce qui était vrai hier, la semaine dernière ou il y a longtemps.',
            es: 'Diego pregunta: *How was your Friday?* Mei cuenta: *Yesterday was Bonfire Night. It was cold, but the fireworks were great.*\n\nEn pasado, aquí en **pasado simple**, el verbo *be* tiene dos formas: **was** con *I*, *he*, *she*, *it*, y **were** con *you*, *we*, *they*. Sirven para todo lo que fue verdad ayer, la semana pasada o hace mucho tiempo.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'be au prétérit', es: 'be en pasado simple' },
          visual: {
            kind: 'conjugation',
            verb: 'be',
            tense: { fr: 'prétérit', es: 'pasado simple' },
            forms: [
              { pronoun: 'I', stem: '', ending: 'was' },
              { pronoun: 'you', stem: '', ending: 'were' },
              { pronoun: 'he', stem: '', ending: 'was' },
              { pronoun: 'she', stem: '', ending: 'was' },
              { pronoun: 'it', stem: '', ending: 'was' },
              { pronoun: 'we', stem: '', ending: 'were' },
              { pronoun: 'they', stem: '', ending: 'were' },
            ],
          },
          caption: {
            fr: 'Deux formes seulement : was et were.',
            es: 'Solo dos formas: was y were.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Dire non et poser une question',
            es: 'Decir que no y preguntar',
          },
          headers: [
            { fr: 'Forme', es: 'Forma' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'affirmation', es: 'afirmación' },
              'It was cold. We were in the park.',
            ],
            [
              { fr: 'négation', es: 'negación' },
              "It wasn't hot. They weren't at home.",
            ],
            [
              { fr: 'question', es: 'pregunta' },
              'Was it cold? Were you tired?',
            ],
            [
              { fr: 'réponse courte', es: 'respuesta corta' },
              "Yes, it was. / No, I wasn't.",
            ],
          ],
        },
        {
          kind: 'list',
          items: [
            { fr: 'yesterday : hier', es: 'yesterday: ayer' },
            { fr: 'last night : hier soir', es: 'last night: anoche' },
            {
              fr: 'last week, last Saturday : la semaine dernière, samedi dernier',
              es: 'last week, last Saturday: la semana pasada, el sábado pasado',
            },
            {
              fr: 'two days ago : il y a deux jours',
              es: 'two days ago: hace dos días',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Il y a deux jours » se dit two days ago',
            es: '«Hace dos días» se dice two days ago',
          },
          body: {
            fr: "Ici, « il y a » ne se traduit pas par *there is*. Pour dire il y a combien de temps une chose s'est passée, l'anglais met la durée d'abord et **ago** à la fin : *two days ago*, *a week ago*.\n\n« Hier soir » se dit *last night*, et non *yesterday night*.",
            es: 'Aquí no aparece ningún verbo «hacer». El inglés pone primero el tiempo y **ago** al final: *two days ago*, *a week ago*.\n\nEl español tiene varias formas para el pasado de «ser» y «estar»: era, fue, estaba, estuvo. El inglés tiene una sola por persona: *It was cold* (hacía frío), *I was tired* (estaba cansada), *It was great* (fue genial).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-was-were',
            kind: 'cloze',
            prompt: {
              fr: 'Complète avec was ou were.',
              es: 'Completa con was o were.',
            },
            text: 'Yesterday {1} Bonfire Night. Mei and her brother {2} in the park. It {3} very cold.',
            gaps: [
              { id: '1', options: ['was', 'were'], answer: 0 },
              { id: '2', options: ['was', 'were'], answer: 1 },
              { id: '3', options: ['was', 'were'], answer: 0 },
            ],
            hint: {
              fr: 'Remplace chaque sujet par un pronom : it, they… Lequel va avec were ?',
              es: 'Reemplaza cada sujeto por un pronombre: it, they… ¿Cuál va con were?',
            },
            explanation: {
              fr: '« Yesterday » et « it » : une seule chose, donc was. « Mei and her brother », c’est they : were.',
              es: '«Yesterday» e «it»: una sola cosa, así que was. «Mei and her brother» es they: were.',
            },
          },
        },
      ],
    },
    {
      id: 'regular-past',
      title: {
        fr: 'Raconter avec les verbes en -ed',
        es: 'Contar con los verbos en -ed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour raconter ce qu'on a fait, la plupart des verbes ajoutent **-ed** : *watch* devient *watched*, *play* devient *played*. C'est le **prétérit des verbes réguliers**.\n\nLa forme est la même à toutes les personnes : *I watched*, *she watched*, *they watched*. Il n'y a ni -s ni terminaison différente pour chaque sujet.",
            es: 'Para contar lo que hiciste, la mayoría de los verbos añade **-ed**: *watch* se vuelve *watched*, *play* se vuelve *played*. Es el **pasado simple de los verbos regulares**.\n\nLa forma es la misma en todas las personas: *I watched*, *she watched*, *they watched*. No hay -s ni una terminación distinta para cada sujeto.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'watch au prétérit', es: 'watch en pasado simple' },
          visual: {
            kind: 'conjugation',
            verb: 'watch',
            tense: { fr: 'prétérit', es: 'pasado simple' },
            forms: [
              { pronoun: 'I', stem: 'watch', ending: 'ed' },
              { pronoun: 'you', stem: 'watch', ending: 'ed' },
              { pronoun: 'he', stem: 'watch', ending: 'ed' },
              { pronoun: 'she', stem: 'watch', ending: 'ed' },
              { pronoun: 'we', stem: 'watch', ending: 'ed' },
              { pronoun: 'they', stem: 'watch', ending: 'ed' },
            ],
          },
          caption: {
            fr: 'Une seule forme pour tout le monde.',
            es: 'Una sola forma para todos.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Écrire la terminaison -ed',
            es: 'Escribir la terminación -ed',
          },
          headers: [
            { fr: 'Le verbe…', es: 'El verbo…' },
            { fr: 'On écrit', es: 'Se escribe' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'cas général', es: 'caso general' },
              '+ ed',
              'watch → watched, play → played, visit → visited',
            ],
            [
              { fr: 'finit par e', es: 'termina en e' },
              '+ d',
              'like → liked, dance → danced',
            ],
            [
              { fr: 'finit par consonne + y', es: 'termina en consonante + y' },
              '-ied',
              'study → studied, try → tried',
            ],
            [
              {
                fr: "n'a qu'une syllabe et finit par une seule voyelle + une consonne (sauf w, x, y)",
                es: 'tiene una sola sílaba y termina en una sola vocal + consonante (salvo w, x, y)',
              },
              { fr: 'on double la consonne', es: 'se duplica la consonante' },
              'stop → stopped, plan → planned',
            ],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Prononcer la terminaison -ed',
            es: 'Pronunciar la terminación -ed',
          },
          headers: [
            { fr: 'Après le son…', es: 'Después del sonido…' },
            { fr: 'On entend', es: 'Se oye' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 't ou d', es: 't o d' },
              { fr: '[id], une syllabe de plus', es: '[id], una sílaba más' },
              'wanted, visited, needed',
            ],
            [
              'p, k, s, f, ch, sh',
              '[t]',
              'helped, cooked, danced, watched, washed',
            ],
            [
              { fr: 'tous les autres sons', es: 'todos los demás sonidos' },
              '[d]',
              'played, cleaned, lived, opened',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pour hier, pas de have',
            es: 'La -ed casi nunca suena como sílaba',
          },
          body: {
            fr: "En français, on raconte hier au passé composé : « J'ai regardé un film ». Ne le copie pas mot à mot. Avec *yesterday*, *last night* ou *ago*, l'anglais emploie le **prétérit** : *I watched a film yesterday*. La phrase *I have watched a film yesterday* est fausse.\n\nAutre piège : le *e* de *-ed* ne s'entend qu'après t ou d. *Watched* se dit en une seule syllabe.",
            es: 'En español casi todas las letras se pronuncian, por eso es tentador decir «uátch-ed» o «pléi-ed». En inglés, la *e* de *-ed* solo suena después de t o d: *wanted*. En los demás verbos, *-ed* se oye como una t o una d pegada al verbo: *watched* y *played* tienen una sola sílaba.\n\nTampoco olvides la terminación. «Ayer visité a mi abuela» es *Yesterday I visited my grandmother*, no *Yesterday I visit my grandmother*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-watched',
            kind: 'choice',
            prompt: {
              fr: 'Hier soir, tu as regardé un film avec ta sœur. Quelle phrase le dit ?',
              es: 'Anoche viste una película con tu hermana. ¿Qué frase lo dice?',
            },
            options: [
              { id: 'a', text: 'Last night, I watched a film with my sister.' },
              {
                id: 'b',
                text: 'Last night, I have watched a film with my sister.',
              },
              { id: 'c', text: 'Last night, I watch a film with my sister.' },
              {
                id: 'd',
                text: 'Last night, I watching a film with my sister.',
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Last night situe l’action à un moment passé et terminé.',
              es: 'Last night ubica la acción en un momento pasado y terminado.',
            },
            explanation: {
              fr: 'Avec « last night », on emploie le prétérit : watched. « I have watched » ne s’emploie pas avec un moment passé précis.',
              es: 'Con «last night» se usa el pasado simple: watched. «I have watched» no se usa con un momento pasado preciso.',
            },
          },
        },
      ],
    },
    {
      id: 'yesterday',
      title: {
        fr: "Raconter ta journée d'hier",
        es: 'Contar tu día de ayer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Les verbes les plus fréquents ne suivent pas la règle du -ed : ce sont des **verbes irréguliers**. *Go* devient *went*, *have* devient *had*, *see* devient *saw*. On les apprend un par un, à voix haute, comme des mots nouveaux.\n\nPour demander à quelqu'un ce qu'il a fait, on dit *What did you do yesterday?* Le mot **did** porte le passé ; le verbe *do* reste à sa forme de base.",
            es: 'Los verbos más frecuentes no siguen la regla del -ed: son **verbos irregulares**. *Go* se vuelve *went*, *have* se vuelve *had*, *see* se vuelve *saw*. Se aprenden uno por uno, en voz alta, como palabras nuevas.\n\nPara preguntarle a alguien qué hizo, se dice *What did you do yesterday?* La palabra **did** lleva el pasado; el verbo *do* queda en su forma base.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Huit verbes irréguliers',
            es: 'Ocho verbos irregulares',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'went',
                translation: {
                  fr: 'go → went : I went to the park, je suis allé(e) au parc',
                  es: 'go → went: I went to the park, fui al parque',
                },
                picture: '🚌',
              },
              {
                word: 'had',
                translation: {
                  fr: "have → had : I had lunch, j'ai déjeuné",
                  es: 'have → had: I had lunch, almorcé',
                },
                picture: '🥪',
              },
              {
                word: 'saw',
                translation: {
                  fr: "see → saw : I saw my friends, j'ai vu mes amis",
                  es: 'see → saw: I saw my friends, vi a mis amigos',
                },
                picture: '👀',
              },
              {
                word: 'ate',
                translation: {
                  fr: "eat → ate : I ate a mango, j'ai mangé une mangue",
                  es: 'eat → ate: I ate a mango, comí un mango',
                },
                picture: '🥭',
              },
              {
                word: 'got up',
                translation: {
                  fr: 'get up → got up : I got up at seven, je me suis levé(e) à sept heures',
                  es: 'get up → got up: I got up at seven, me levanté a las siete',
                },
                picture: '⏰',
              },
              {
                word: 'made',
                translation: {
                  fr: "make → made : I made a cake, j'ai fait un gâteau",
                  es: 'make → made: I made a cake, hice un pastel',
                },
                picture: '🎂',
              },
              {
                word: 'did',
                translation: {
                  fr: "do → did : I did my homework, j'ai fait mes devoirs",
                  es: 'do → did: I did my homework, hice la tarea',
                },
                picture: '📝',
              },
              {
                word: 'bought',
                translation: {
                  fr: "buy → bought : I bought bread, j'ai acheté du pain",
                  es: 'buy → bought: I bought bread, compré pan',
                },
                picture: '🛒',
              },
            ],
          },
          caption: {
            fr: 'Dis le verbe de base, puis sa forme au passé : go, went. Recommence jusqu’à ne plus avoir besoin de regarder.',
            es: 'Di el verbo base y después su forma en pasado: go, went. Repite hasta no necesitar mirar.',
          },
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'A message from Manchester',
          paragraphs: [
            'Hi Diego, yesterday was the fifth of November. In Britain, it’s Bonfire Night. After school, I was at home with my brother. We made toffee apples with Dad.',
            'In the evening, we went to the park with our friends. There was a big bonfire and there were hundreds of people. We watched the fireworks. They were beautiful. I ate a hot dog and my brother had a baked potato.',
            'We got home at nine o’clock. I was tired, but I was very happy. What did you do yesterday?',
          ],
          glossary: [
            {
              word: 'the fifth of November',
              meaning: { fr: 'le 5 novembre', es: 'el 5 de noviembre' },
            },
            {
              word: 'toffee apples',
              meaning: {
                fr: 'pommes enrobées de caramel',
                es: 'manzanas cubiertas de caramelo',
              },
            },
            {
              word: 'bonfire',
              meaning: { fr: 'grand feu de joie', es: 'fogata grande' },
            },
            {
              word: 'hundreds of people',
              meaning: {
                fr: 'des centaines de personnes',
                es: 'cientos de personas',
              },
            },
            {
              word: 'fireworks',
              meaning: { fr: "feu d'artifice", es: 'fuegos artificiales' },
            },
            {
              word: 'baked potato',
              meaning: {
                fr: 'pomme de terre cuite au four',
                es: 'papa al horno',
              },
            },
            {
              word: 'got home',
              meaning: { fr: 'sommes rentrés', es: 'llegamos a casa' },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Bonfire Night, le 5 novembre',
            es: 'Bonfire Night, el 5 de noviembre',
          },
          body: {
            fr: "En 1605, un groupe de conspirateurs voulait faire sauter le Parlement, à Londres. L'un d'eux, Guy Fawkes, a été découvert dans la nuit du 4 au 5 novembre, à côté des barils de poudre cachés sous le bâtiment. Le complot a échoué.\n\nDepuis, beaucoup de Britanniques fêtent le 5 novembre avec des feux de joie et des feux d'artifice. On l'appelle *Bonfire Night* ou *Guy Fawkes Night*.",
            es: 'En 1605, un grupo de conspiradores quería volar el Parlamento, en Londres. Uno de ellos, Guy Fawkes, fue descubierto en la noche del 4 al 5 de noviembre junto a los barriles de pólvora escondidos debajo del edificio. El complot fracasó.\n\nDesde entonces, muchos británicos celebran el 5 de noviembre con fogatas y fuegos artificiales. Se llama *Bonfire Night* o *Guy Fawkes Night*.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Diego raconte son vendredi',
            es: 'Diego cuenta su viernes',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Mei',
                text: 'What did you do yesterday, Diego?',
                translation: {
                  fr: "Qu'est-ce que tu as fait hier, Diego ?",
                  es: '¿Qué hiciste ayer, Diego?',
                },
              },
              {
                speaker: 'Diego',
                text: "I got up at six o'clock and I went to school.",
                translation: {
                  fr: "Je me suis levé à six heures et je suis allé à l'école.",
                  es: 'Me levanté a las seis y fui a la escuela.',
                },
              },
              {
                speaker: 'Mei',
                text: "Six o'clock? That's early.",
                translation: {
                  fr: "Six heures ? C'est tôt.",
                  es: '¿A las seis? Qué temprano.',
                },
              },
              {
                speaker: 'Diego',
                text: 'Yes, school starts at seven. For breakfast, I had gallo pinto: rice and beans.',
                translation: {
                  fr: "Oui, l'école commence à sept heures. Au petit-déjeuner, j'ai mangé du gallo pinto : du riz aux haricots.",
                  es: 'Sí, la escuela empieza a las siete. En el desayuno comí gallo pinto: arroz con frijoles.',
                },
              },
              {
                speaker: 'Mei',
                text: 'What did you do after school?',
                translation: {
                  fr: "Qu'est-ce que tu as fait après l'école ?",
                  es: '¿Qué hiciste después de la escuela?',
                },
              },
              {
                speaker: 'Diego',
                text: 'I played football with my friends. Then I did my homework.',
                translation: {
                  fr: "J'ai joué au foot avec mes amis. Ensuite, j'ai fait mes devoirs.",
                  es: 'Jugué al fútbol con mis amigos. Después hice la tarea.',
                },
              },
              {
                speaker: 'Mei',
                text: 'Did you watch TV in the evening?',
                translation: {
                  fr: 'Tu as regardé la télé le soir ?',
                  es: '¿Viste televisión en la noche?',
                },
              },
              {
                speaker: 'Diego',
                text: "No, I didn't. We visited my grandmother. She made a cake.",
                translation: {
                  fr: 'Non. Nous sommes allés voir ma grand-mère. Elle a fait un gâteau.',
                  es: 'No. Visitamos a mi abuela. Ella hizo un pastel.',
                },
              },
              {
                speaker: 'Mei',
                text: 'Lucky you. Was it a chocolate cake?',
                translation: {
                  fr: "Tu as de la chance. C'était un gâteau au chocolat ?",
                  es: 'Qué suerte. ¿Era un pastel de chocolate?',
                },
              },
              {
                speaker: 'Diego',
                text: 'Yes, it was. I ate two pieces.',
                translation: {
                  fr: "Oui. J'en ai mangé deux parts.",
                  es: 'Sí. Me comí dos pedazos.',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute et répète. Repère les verbes au passé : lesquels finissent par -ed, lesquels sont irréguliers ? Rejoue ensuite la scène avec un adulte : il lit la première question, tu racontes ta journée d’hier.',
            es: 'Escucha y repite. Busca los verbos en pasado: ¿cuáles terminan en -ed y cuáles son irregulares? Después representa la escena con un adulto: él lee la primera pregunta y tú cuentas tu día de ayer.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-went',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase est correcte ?',
              es: '¿Qué frase es correcta?',
            },
            options: [
              { id: 'a', text: 'Yesterday, I went to the cinema.' },
              { id: 'b', text: 'Yesterday, I goed to the cinema.' },
              { id: 'c', text: 'Yesterday, I go to the cinema.' },
              { id: 'd', text: 'Yesterday, I have gone to the cinema.' },
            ],
            answer: 'a',
            hint: {
              fr: 'Go fait partie des huit verbes irréguliers des cartes.',
              es: 'Go es uno de los ocho verbos irregulares de las tarjetas.',
            },
            explanation: {
              fr: 'Go est irrégulier : au prétérit, il devient « went ». « Goed » n’existe pas, et « have gone » ne va pas avec yesterday.',
              es: 'Go es irregular: en pasado simple se vuelve «went». «Goed» no existe, y «have gone» no va con yesterday.',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'À toi de parler', es: 'Te toca hablar' },
          body: {
            fr: "Raconte ta journée d'hier à un adulte de ta famille, en six phrases, sans lire. Emploie au moins deux verbes en -ed et deux verbes irréguliers.\n\n*Yesterday I got up at… I went to… I had… I played… I watched… It was…*\n\nPose-lui ensuite la question *What did you do yesterday?* et aide-le à répondre en anglais.",
            es: 'Cuéntale tu día de ayer a un adulto de tu familia, en seis frases, sin leer. Usa al menos dos verbos en -ed y dos verbos irregulares.\n\n*Yesterday I got up at… I went to… I had… I played… I watched… It was…*\n\nDespués hazle la pregunta *What did you do yesterday?* y ayúdalo a responder en inglés.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: "À toi d'écrire", es: 'Te toca escribir' },
          body: {
            fr: 'Réponds au message de Mei dans ton cahier, en six à huit phrases. Dis d’abord ce que tu fais en ce moment, puis raconte ta journée d’hier. Emploie be + -ing une fois, was ou were, deux verbes en -ed et deux verbes irréguliers. Termine par une question pour Mei.',
            es: 'Responde al mensaje de Mei en tu cuaderno, en seis a ocho frases. Di primero lo que estás haciendo en este momento y después cuenta tu día de ayer. Usa be + -ing una vez, was o were, dos verbos en -ed y dos verbos irregulares. Termina con una pregunta para Mei.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "Pour ce qui se passe en ce moment : **am, is, are + verbe en -ing**. *I'm reading. It's raining.*",
      es: "Para lo que pasa en este momento: **am, is, are + verbo en -ing**. *I'm reading. It's raining.*",
    },
    {
      fr: 'Pour une habitude, le présent simple (*every day*, *usually*) ; pour maintenant, be + -ing (*now*, *at the moment*, *Look!*).',
      es: 'Para una costumbre, el presente simple (*every day*, *usually*); para ahora, be + -ing (*now*, *at the moment*, *Look!*).',
    },
    {
      fr: 'Le prétérit de be : **was** avec I, he, she, it ; **were** avec you, we, they.',
      es: 'El pasado simple de be: **was** con I, he, she, it; **were** con you, we, they.',
    },
    {
      fr: 'Les verbes réguliers prennent **-ed** à toutes les personnes. On entend une syllabe de plus seulement après t ou d : *wanted*.',
      es: 'Los verbos regulares llevan **-ed** en todas las personas. Se oye una sílaba más solo después de t o d: *wanted*.',
    },
    {
      fr: 'Les verbes fréquents sont souvent irréguliers et s’apprennent par cœur : *go → went*, *have → had*, *see → saw*, *eat → ate*.',
      es: 'Los verbos frecuentes suelen ser irregulares y se aprenden de memoria: *go → went*, *have → had*, *see → saw*, *eat → ate*.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'présent en be + -ing (present continuous)',
        es: 'presente continuo (present continuous)',
      },
      definition: {
        fr: "Le temps de ce qui se passe au moment où l'on parle : I'm reading.",
        es: "El tiempo de lo que pasa en el momento en que se habla: I'm reading.",
      },
    },
    {
      term: {
        fr: 'prétérit (simple past)',
        es: 'pasado simple (simple past)',
      },
      definition: {
        fr: 'Le temps des actions terminées, à un moment passé : I watched a film yesterday.',
        es: 'El tiempo de las acciones terminadas, en un momento pasado: I watched a film yesterday.',
      },
    },
    {
      term: { fr: 'verbe régulier', es: 'verbo regular' },
      definition: {
        fr: 'Un verbe qui forme son prétérit avec -ed : play, played.',
        es: 'Un verbo que forma su pasado simple con -ed: play, played.',
      },
    },
    {
      term: { fr: 'verbe irrégulier', es: 'verbo irregular' },
      definition: {
        fr: 'Un verbe qui a sa propre forme au prétérit : go, went.',
        es: 'Un verbo que tiene su propia forma en pasado simple: go, went.',
      },
    },
    {
      term: 'ago',
      definition: {
        fr: 'Il y a, pour une durée passée. Il se place après la durée : two days ago.',
        es: 'Hace, para un tiempo pasado. Va después del tiempo: two days ago.',
      },
    },
    {
      term: 'Bonfire Night',
      definition: {
        fr: "La fête du 5 novembre en Grande-Bretagne, avec des feux de joie et des feux d'artifice.",
        es: 'La fiesta del 5 de noviembre en Gran Bretaña, con fogatas y fuegos artificiales.',
      },
    },
  ],
  practice: [
    {
      id: 'choice-raining',
      kind: 'choice',
      prompt: {
        fr: 'Tu regardes par la fenêtre : il pleut, en ce moment. Que dis-tu ?',
        es: 'Miras por la ventana: está lloviendo en este momento. ¿Qué dices?',
      },
      options: [
        { id: 'a', text: "It's raining." },
        { id: 'b', text: 'It rains.' },
        { id: 'c', text: 'Is raining.' },
        { id: 'd', text: "It's rain." },
      ],
      answer: 'a',
      hint: {
        fr: 'Ça se passe maintenant : il faut un sujet, be et le verbe en -ing.',
        es: 'Pasa ahora: hacen falta un sujeto, be y el verbo en -ing.',
      },
      explanation: {
        fr: "« It's raining » : it, puis is, puis rain + -ing. « It rains » dirait qu'il pleut souvent ; « Is raining » n'a pas de sujet.",
        es: '«It’s raining»: it, luego is, luego rain + -ing. «It rains» diría que llueve a menudo; «Is raining» no tiene sujeto.',
      },
    },
    {
      id: 'cloze-ing-spelling',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la forme bien écrite.',
        es: 'Elige la forma bien escrita.',
      },
      text: 'Look! Kofi is {1} in the sea. His sisters are {2} a sandcastle. Their dad is {3} under a tree.',
      gaps: [
        { id: '1', options: ['swiming', 'swimming'], answer: 1 },
        { id: '2', options: ['making', 'makeing'], answer: 0 },
        { id: '3', options: ['siting', 'sitting'], answer: 1 },
      ],
      hint: {
        fr: 'Regarde la fin de chaque verbe : un e muet ? Une seule voyelle, puis une consonne ?',
        es: 'Mira el final de cada verbo: ¿una e muda? ¿Una sola vocal y luego una consonante?',
      },
      explanation: {
        fr: 'Swim et sit doublent leur consonne : swimming, sitting. Make perd son e : making.',
        es: 'Swim y sit duplican su consonante: swimming, sitting. Make pierde su e: making.',
      },
    },
    {
      id: 'classify-habit-now',
      kind: 'classify',
      prompt: {
        fr: 'Habitude ou en ce moment ? Range chaque phrase.',
        es: '¿Costumbre o en este momento? Clasifica cada frase.',
      },
      categories: [
        {
          id: 'habit',
          label: {
            fr: 'Habitude (présent simple)',
            es: 'Costumbre (presente simple)',
          },
        },
        {
          id: 'now',
          label: {
            fr: 'En ce moment (be + -ing)',
            es: 'En este momento (be + -ing)',
          },
        },
      ],
      items: [
        {
          id: 's1',
          text: 'I play football every Saturday.',
          category: 'habit',
        },
        { id: 's2', text: "Look! It's snowing.", category: 'now' },
        { id: 's3', text: 'She usually walks to school.', category: 'habit' },
        {
          id: 's4',
          text: "They're watching a film right now.",
          category: 'now',
        },
        { id: 's5', text: 'We never eat meat.', category: 'habit' },
        { id: 's6', text: 'Listen! The baby is crying.', category: 'now' },
        { id: 's7', text: 'He goes swimming on Mondays.', category: 'habit' },
        { id: 's8', text: "I'm wearing a red jumper today.", category: 'now' },
      ],
      hint: {
        fr: 'Cherche les mots qui disent quand, puis regarde la forme du verbe.',
        es: 'Busca las palabras que dicen cuándo y después mira la forma del verbo.',
      },
      explanation: {
        fr: '« Every Saturday », « usually », « never » et « on Mondays » annoncent des habitudes : présent simple. « Look! », « right now », « Listen! » et « today », avec be + -ing, disent ce qui se passe maintenant.',
        es: '«Every Saturday», «usually», «never» y «on Mondays» anuncian costumbres: presente simple. «Look!», «right now», «Listen!» y «today», con be + -ing, dicen lo que pasa ahora.',
      },
    },
    {
      id: 'cloze-diego-saturday',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne forme.',
        es: 'Completa con la forma correcta.',
      },
      text: 'Diego {1} football every Saturday. Today he {2} football: he {3} to Mei.',
      gaps: [
        { id: '1', options: ['plays', 'is playing'], answer: 0 },
        { id: '2', options: ["doesn't play", "isn't playing"], answer: 1 },
        { id: '3', options: ['talks', 'is talking'], answer: 1 },
      ],
      hint: {
        fr: 'Every Saturday : une habitude. Today, pendant l’appel : en ce moment.',
        es: 'Every Saturday: una costumbre. Today, durante la llamada: en este momento.',
      },
      explanation: {
        fr: "Tous les samedis, c'est une habitude : plays. Aujourd'hui, pendant l'appel, il ne joue pas et il parle avec Mei : isn't playing, is talking.",
        es: 'Todos los sábados es una costumbre: plays. Hoy, durante la llamada, no juega y habla con Mei: isn’t playing, is talking.',
      },
    },
    {
      id: 'tf-ago',
      kind: 'truefalse',
      prompt: {
        fr: '« two days ago » veut dire « il y a deux jours ».',
        es: '«two days ago» significa «hace dos días».',
      },
      answer: true,
      hint: {
        fr: 'Ago se place après la durée.',
        es: 'Ago va después del tiempo.',
      },
      explanation: {
        fr: "Vrai. L'anglais met la durée d'abord, puis ago : two days ago, a week ago.",
        es: 'Verdadero. El inglés pone primero el tiempo y después ago: two days ago, a week ago.',
      },
    },
    {
      id: 'cloze-was-were',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec was ou were.',
        es: 'Completa con was o were.',
      },
      text: "The fireworks {1} beautiful. Mei {2} tired but happy. Diego and his sister {3} at their grandmother's house.",
      gaps: [
        { id: '1', options: ['was', 'were'], answer: 1 },
        { id: '2', options: ['was', 'were'], answer: 0 },
        { id: '3', options: ['was', 'were'], answer: 1 },
      ],
      hint: {
        fr: 'Une seule personne ou chose : was. Plusieurs : were.',
        es: 'Una sola persona o cosa: was. Varias: were.',
      },
      explanation: {
        fr: '« The fireworks » et « Diego and his sister » sont plusieurs : were. « Mei » est une seule personne : was.',
        es: '«The fireworks» y «Diego and his sister» son varios: were. «Mei» es una sola persona: was.',
      },
    },
    {
      id: 'input-visited',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe visit au prétérit : « Last weekend, I … my aunt. »',
        es: 'Escribe el verbo visit en pasado simple: «Last weekend, I … my aunt.»',
      },
      answers: ['visited'],
      hint: {
        fr: 'Visit est un verbe régulier. Quelle terminaison ajoute-t-on ?',
        es: 'Visit es un verbo regular. ¿Qué terminación se añade?',
      },
      explanation: {
        fr: 'Visit est régulier : on ajoute -ed, visited. Après le t, on entend une syllabe de plus : vi-si-ted.',
        es: 'Visit es regular: se añade -ed, visited. Después de la t se oye una sílaba más: vi-si-ted.',
      },
    },
    {
      id: 'classify-ed-sound',
      kind: 'classify',
      prompt: {
        fr: 'Dis chaque verbe à voix haute. Comment se prononce la fin ?',
        es: 'Di cada verbo en voz alta. ¿Cómo se pronuncia el final?',
      },
      categories: [
        { id: 't', label: { fr: '[t] comme walked', es: '[t] como walked' } },
        { id: 'd', label: { fr: '[d] comme played', es: '[d] como played' } },
        {
          id: 'id',
          label: { fr: '[id] comme wanted', es: '[id] como wanted' },
        },
      ],
      items: [
        { id: 'e1', text: 'watched', category: 't' },
        { id: 'e2', text: 'cooked', category: 't' },
        { id: 'e3', text: 'danced', category: 't' },
        { id: 'e4', text: 'cleaned', category: 'd' },
        { id: 'e5', text: 'lived', category: 'd' },
        { id: 'e6', text: 'opened', category: 'd' },
        { id: 'e7', text: 'visited', category: 'id' },
        { id: 'e8', text: 'needed', category: 'id' },
      ],
      hint: {
        fr: 'Dis le verbe de base à voix haute. Par quel son finit-il ?',
        es: 'Di el verbo base en voz alta. ¿En qué sonido termina?',
      },
      explanation: {
        fr: 'Après t ou d, -ed ajoute une syllabe : visited, needed. Après les sons ch, k et s : [t], comme watched, cooked, danced. Après les autres sons : [d], comme cleaned, lived, opened.',
        es: 'Después de t o d, -ed añade una sílaba: visited, needed. Después de los sonidos ch, k y s: [t], como watched, cooked, danced. Después de los demás sonidos: [d], como cleaned, lived, opened.',
      },
    },
    {
      id: 'match-irregular',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque verbe à sa forme au passé.',
        es: 'Une cada verbo con su forma en pasado.',
      },
      pairs: [
        { id: 'go', left: 'go', right: 'went' },
        { id: 'have', left: 'have', right: 'had' },
        { id: 'see', left: 'see', right: 'saw' },
        { id: 'eat', left: 'eat', right: 'ate' },
        { id: 'make', left: 'make', right: 'made' },
        { id: 'buy', left: 'buy', right: 'bought' },
      ],
      hint: {
        fr: 'Dis chaque paire à voix haute, comme avec les cartes : go, went.',
        es: 'Di cada par en voz alta, como con las tarjetas: go, went.',
      },
      explanation: {
        fr: 'go → went, have → had, see → saw, eat → ate, make → made, buy → bought. Ces verbes sont irréguliers : on les apprend par cœur.',
        es: 'go → went, have → had, see → saw, eat → ate, make → made, buy → bought. Estos verbos son irregulares: se aprenden de memoria.',
      },
    },
    {
      id: 'multi-irregular',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases sont correctes ?',
        es: '¿Qué frases son correctas?',
      },
      options: [
        { id: 'a', text: 'We went to the beach.' },
        { id: 'b', text: 'She ate a mango.' },
        { id: 'c', text: 'I goed to school.' },
        { id: 'd', text: 'They saw a film.' },
        { id: 'e', text: 'He buyed a cap.' },
        { id: 'f', text: 'I maked a cake.' },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Pour chaque verbe, demande-toi s’il est régulier ou irrégulier.',
        es: 'Con cada verbo, pregúntate si es regular o irregular.',
      },
      explanation: {
        fr: 'Go, eat, see, buy et make sont irréguliers : went, ate, saw, bought, made. « Goed », « buyed » et « maked » n’existent pas.',
        es: 'Go, eat, see, buy y make son irregulares: went, ate, saw, bought, made. «Goed», «buyed» y «maked» no existen.',
      },
    },
    {
      id: 'order-yesterday',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre.",
        es: 'Ordena las palabras.',
      },
      items: [
        { id: 'a', text: 'Yesterday,' },
        { id: 'b', text: 'I' },
        { id: 'c', text: 'went' },
        { id: 'd', text: 'to the park' },
        { id: 'e', text: 'with my cousin.' },
      ],
      hint: {
        fr: "Le moment d'abord, puis le sujet et le verbe.",
        es: 'Primero el momento, después el sujeto y el verbo.',
      },
      explanation: {
        fr: '« Yesterday, I went to the park with my cousin. » Le moment, le sujet, le verbe, puis le lieu et la personne.',
        es: '«Yesterday, I went to the park with my cousin.» El momento, el sujeto, el verbo y después el lugar y la persona.',
      },
    },
    {
      id: 'cloze-mixed',
      kind: 'cloze',
      prompt: {
        fr: 'Diego écrit à Mei. Choisis la bonne forme selon le moment.',
        es: 'Diego le escribe a Mei. Elige la forma correcta según el momento.',
      },
      text: 'Right now, {1} in the garden. Yesterday, {2} to the cinema with my mum. The film {3} great.',
      gaps: [
        { id: '1', options: ['I sit', "I'm sitting", 'I sat'], answer: 1 },
        { id: '2', options: ['I go', "I'm going", 'I went'], answer: 2 },
        { id: '3', options: ['is', 'was', 'were'], answer: 1 },
      ],
      hint: {
        fr: 'Pour chaque trou, cherche le mot qui dit quand : right now, yesterday.',
        es: 'En cada hueco, busca la palabra que dice cuándo: right now, yesterday.',
      },
      explanation: {
        fr: "Right now : be + -ing, I'm sitting. Yesterday : prétérit, I went. Le film, c'était hier et c'est une seule chose : was.",
        es: 'Right now: be + -ing, I’m sitting. Yesterday: pasado simple, I went. La película fue ayer y es una sola cosa: was.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-reading-now',
      kind: 'choice',
      prompt: {
        fr: 'Ta mère te demande ce que tu fais. Tu es en train de lire un livre. Que réponds-tu ?',
        es: 'Tu mamá te pregunta qué haces. Estás leyendo un libro. ¿Qué respondes?',
      },
      options: [
        { id: 'a', text: "I'm reading a book." },
        { id: 'b', text: 'I read a book.' },
        { id: 'c', text: "I'm read a book." },
        { id: 'd', text: 'I reading a book.' },
      ],
      answer: 'a',
      explanation: {
        fr: "Ça se passe maintenant : be + verbe en -ing. « I'm reading a book. »",
        es: 'Pasa ahora: be + verbo en -ing. «I’m reading a book.»',
      },
    },
    {
      id: 'quiz-habit-now',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne forme.',
        es: 'Completa con la forma correcta.',
      },
      text: 'Every morning, Mei {1} to school. Right now, she {2} her homework.',
      gaps: [
        { id: '1', options: ['walks', 'is walking'], answer: 0 },
        { id: '2', options: ['does', 'is doing'], answer: 1 },
      ],
      explanation: {
        fr: '« Every morning » : une habitude, walks. « Right now » : en ce moment, is doing.',
        es: '«Every morning»: una costumbre, walks. «Right now»: en este momento, is doing.',
      },
    },
    {
      id: 'quiz-question-now',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour demander à quelqu'un ce qu'il fait en ce moment.",
        es: 'Ordena las palabras para preguntarle a alguien qué está haciendo en este momento.',
      },
      items: [
        { id: 'a', text: 'What' },
        { id: 'b', text: 'are' },
        { id: 'c', text: 'you' },
        { id: 'd', text: 'doing' },
        { id: 'e', text: '?' },
      ],
      explanation: {
        fr: '« What are you doing? » Le mot interrogatif, puis be, puis le sujet et le verbe en -ing.',
        es: '«What are you doing?» La palabra interrogativa, luego be, luego el sujeto y el verbo en -ing.',
      },
    },
    {
      id: 'quiz-were',
      kind: 'choice',
      prompt: {
        fr: 'Complète : « Where … you yesterday? »',
        es: 'Completa: «Where … you yesterday?»',
      },
      options: [
        { id: 'a', text: 'were' },
        { id: 'b', text: 'was' },
        { id: 'c', text: 'did' },
        { id: 'd', text: 'are' },
      ],
      answer: 'a',
      explanation: {
        fr: "Avec you, le prétérit de be est were : « Where were you yesterday? » Did ne s'emploie pas avec be.",
        es: 'Con you, el pasado simple de be es were: «Where were you yesterday?» Did no se usa con be.',
      },
    },
    {
      id: 'quiz-watched',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe watch au prétérit : « Last night, we … a film. »',
        es: 'Escribe el verbo watch en pasado simple: «Last night, we … a film.»',
      },
      answers: ['watched'],
      explanation: {
        fr: 'Watch est régulier : on ajoute -ed, watched. La forme est la même avec we.',
        es: 'Watch es regular: se añade -ed, watched. La forma es la misma con we.',
      },
    },
    {
      id: 'quiz-irregular',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme au passé.',
        es: 'Elige la forma correcta en pasado.',
      },
      text: 'Yesterday, I {1} to the park and I {2} an ice cream.',
      gaps: [
        { id: '1', options: ['goed', 'went', 'go'], answer: 1 },
        { id: '2', options: ['ate', 'eated', 'eat'], answer: 0 },
      ],
      explanation: {
        fr: 'Go et eat sont irréguliers : went et ate.',
        es: 'Go y eat son irregulares: went y ate.',
      },
    },
    {
      id: 'quiz-ed-syllable',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel verbe la terminaison -ed ajoute-t-elle une syllabe ?',
        es: '¿En qué verbo la terminación -ed añade una sílaba?',
      },
      options: [
        { id: 'a', text: 'visited' },
        { id: 'b', text: 'played' },
        { id: 'c', text: 'watched' },
        { id: 'd', text: 'cleaned' },
      ],
      answer: 'a',
      explanation: {
        fr: "Visit finit par t : -ed s'entend comme une syllabe, vi-si-ted. Played, watched et cleaned gardent le même nombre de syllabes que le verbe de base.",
        es: 'Visit termina en t: -ed se oye como una sílaba, vi-si-ted. Played, watched y cleaned conservan el mismo número de sílabas que el verbo base.',
      },
    },
    {
      id: 'quiz-bonfire',
      kind: 'truefalse',
      prompt: {
        fr: 'En Grande-Bretagne, Bonfire Night se fête le 5 novembre.',
        es: 'En Gran Bretaña, Bonfire Night se celebra el 5 de noviembre.',
      },
      answer: true,
      explanation: {
        fr: "Vrai. Le 5 novembre, on rappelle l'échec du complot de 1605 contre le Parlement, avec des feux de joie et des feux d'artifice.",
        es: 'Verdadero. El 5 de noviembre se recuerda el fracaso del complot de 1605 contra el Parlamento, con fogatas y fuegos artificiales.',
      },
    },
  ],
  flashcards: [
    {
      id: 'be-ing',
      front: {
        fr: 'Comment dit-on ce qui se passe en ce moment ?',
        es: '¿Cómo se dice lo que pasa en este momento?',
      },
      back: {
        fr: "am, is ou are + verbe en -ing : I'm reading.",
        es: "am, is o are + verbo en -ing: I'm reading.",
      },
    },
    {
      id: 'do-or-doing',
      front: {
        fr: 'What do you do? ou What are you doing? : laquelle demande ce que tu fais maintenant ?',
        es: '¿Cuál de las dos pregunta qué haces ahora: What do you do? o What are you doing?',
      },
      back: 'What are you doing?',
    },
    {
      id: 'was-were',
      front: {
        fr: 'Prétérit de be : avec I, he, she, it ? Avec you, we, they ?',
        es: 'Pasado simple de be: ¿con I, he, she, it? ¿Con you, we, they?',
      },
      back: 'was / were',
    },
    {
      id: 'ago',
      front: {
        fr: 'Comment dit-on « il y a deux jours » ?',
        es: '¿Cómo se dice «hace dos días»?',
      },
      back: 'two days ago',
    },
    {
      id: 'last-night',
      front: {
        fr: 'Comment dit-on « hier soir » ?',
        es: '¿Cómo se dice «anoche»?',
      },
      back: 'last night',
    },
    {
      id: 'ed-syllable',
      front: {
        fr: 'Quand -ed ajoute-t-il une syllabe ?',
        es: '¿Cuándo añade -ed una sílaba?',
      },
      back: {
        fr: 'Après t ou d : wanted, visited, needed.',
        es: 'Después de t o d: wanted, visited, needed.',
      },
    },
    {
      id: 'irregular',
      front: {
        fr: 'Prétérit de go, have, see, eat ?',
        es: '¿Pasado simple de go, have, see, eat?',
      },
      back: 'went, had, saw, ate',
    },
    {
      id: 'yesterday-question',
      front: {
        fr: "Comment demander à quelqu'un ce qu'il a fait hier ?",
        es: '¿Cómo le preguntas a alguien qué hizo ayer?',
      },
      back: 'What did you do yesterday?',
    },
  ],
}
