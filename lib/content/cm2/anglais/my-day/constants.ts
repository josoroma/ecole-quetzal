import type { Lesson } from '@/lib/content/schema'

export const CM2_ANGLAIS_MY_DAY: Lesson = {
  slug: 'my-day',
  title: {
    fr: "Raconter ta journée et dire l'heure",
    es: 'Contar tu día y decir la hora',
  },
  summary: {
    fr: "Tu vas nommer les jours de la semaine, lire l'heure et raconter ta journée. Tu sauras aussi raconter celle de quelqu'un d'autre.",
    es: 'Vas a nombrar los días de la semana, decir la hora y contar tu día. También sabrás contar el de otra persona.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais dire les jours de la semaine et les écrire avec une majuscule.',
      es: 'Sé decir los días de la semana y escribirlos con mayúscula.',
    },
    {
      fr: "Je sais lire et dire l'heure avec « o'clock », « half past », « a quarter past » et « a quarter to ».",
      es: "Sé leer y decir la hora con « o'clock », « half past », « a quarter past » y « a quarter to ».",
    },
    {
      fr: 'Je sais raconter ma journée au présent simple.',
      es: 'Sé contar mi día en presente simple.',
    },
    {
      fr: 'Je sais ajouter le -s du verbe avec « he » et « she ».',
      es: 'Sé añadir la -s del verbo con « he » y « she ».',
    },
    {
      fr: 'Je sais demander « What time do you…? » et répondre.',
      es: 'Sé preguntar « What time do you…? » y responder.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'jours',
      title: {
        fr: 'Dire les jours de la semaine',
        es: 'Decir los días de la semana',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Ton entraînement de natation a lieu deux fois par semaine. Pour le dire en anglais, il te faut les jours : « I swim on Tuesday and on Friday. »\n\nLes sept jours finissent par **-day** et s'écrivent toujours avec une majuscule.",
            es: 'Tu entrenamiento de natación es dos veces por semana. Para decirlo en inglés necesitas los días: « I swim on Tuesday and on Friday. »\n\nLos siete días terminan en **-day** y siempre se escriben con mayúscula.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'La semaine, du lundi au dimanche.',
            es: 'La semana, de lunes a domingo.',
          },
          headers: [
            { fr: 'Anglais', es: 'Inglés' },
            { fr: 'Français', es: 'Español' },
          ],
          rows: [
            ['Monday', { fr: 'lundi', es: 'lunes' }],
            ['Tuesday', { fr: 'mardi', es: 'martes' }],
            ['Wednesday', { fr: 'mercredi', es: 'miércoles' }],
            ['Thursday', { fr: 'jeudi', es: 'jueves' }],
            ['Friday', { fr: 'vendredi', es: 'viernes' }],
            ['Saturday', { fr: 'samedi', es: 'sábado' }],
            ['Sunday', { fr: 'dimanche', es: 'domingo' }],
          ],
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'The days of the week',
          paragraphs: [
            'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
            'On Monday I go to school. On Saturday I play football.',
          ],
          glossary: [
            {
              word: 'on Monday',
              meaning: { fr: 'lundi, le lundi', es: 'el lunes' },
            },
            {
              word: 'I go to school',
              meaning: { fr: "je vais à l'école", es: 'voy a la escuela' },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une majuscule et le mot « on »',
            es: 'Mayúscula y la palabra « on »',
          },
          body: {
            fr: 'En français, « lundi » s’écrit avec une minuscule. En anglais, le jour prend toujours une majuscule : « Monday ».\n\nPour dire « lundi » ou « le lundi », l’anglais ajoute **on** : « on Monday ». On ne dit pas « the Monday ».',
            es: 'En español, « lunes » se escribe con minúscula. En inglés, el día siempre lleva mayúscula: « Monday ».\n\nPara decir « el lunes », el inglés usa **on**: « on Monday ». No se dice « the Monday ».',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Deux jours à bien écouter',
            es: 'Dos días para escuchar bien',
          },
          body: {
            fr: 'Dans « Wednesday », le premier d ne se prononce pas : on entend « wenz-day ». « Tuesday » (mardi) et « Thursday » (jeudi) se ressemblent. Écoute bien leur début.',
            es: 'En « Wednesday », la primera d no se pronuncia: se oye « wenz-day ». « Tuesday » (martes) y « Thursday » (jueves) se parecen. Escucha bien cómo empiezan.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-jours',
            kind: 'order',
            prompt: {
              fr: 'Range ces jours dans l’ordre de la semaine, en commençant par lundi.',
              es: 'Ordena estos días según la semana, empezando por el lunes.',
            },
            items: [
              { id: 'lundi', text: 'Monday' },
              { id: 'mardi', text: 'Tuesday' },
              { id: 'jeudi', text: 'Thursday' },
              { id: 'vendredi', text: 'Friday' },
              { id: 'dimanche', text: 'Sunday' },
            ],
            hint: {
              fr: 'Récite la semaine en anglais à voix haute et arrête-toi à chaque jour de la liste.',
              es: 'Recita la semana en inglés en voz alta y detente en cada día de la lista.',
            },
            explanation: {
              fr: 'Monday (lundi), Tuesday (mardi), Thursday (jeudi), Friday (vendredi), Sunday (dimanche).',
              es: 'Monday (lunes), Tuesday (martes), Thursday (jueves), Friday (viernes), Sunday (domingo).',
            },
          },
        },
      ],
    },
    {
      id: 'heure',
      title: {
        fr: "Lire l'heure sur une horloge",
        es: 'Leer la hora en un reloj',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour demander l'heure, tu dis **What time is it?** La réponse commence par « It's ».\n\nQuand la grande aiguille est sur le 12, tu dis l'heure suivie de **o'clock** : « It's seven o'clock. » Quand elle est sur le 6, tu dis **half past** : « It's half past seven. »",
            es: "Para preguntar la hora dices **What time is it?** La respuesta empieza con « It's ».\n\nCuando la aguja larga está en el 12, dices la hora seguida de **o'clock**: « It's seven o'clock. » Cuando está en el 6, dices **half past**: « It's half past seven. »",
          },
        },
        {
          kind: 'visual',
          title: "It's half past seven.",
          visual: { kind: 'clock', hour: 7, minute: 30 },
          caption: {
            fr: 'La grande aiguille est sur le 6 : il est sept heures et demie.',
            es: 'La aguja larga está en el 6: son las siete y media.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Avec « past », tu nommes l’heure qui vient de passer. Avec « to », tu nommes l’heure qui arrive.',
            es: 'Con « past » nombras la hora que acaba de pasar. Con « to » nombras la hora que viene.',
          },
          headers: [
            { fr: 'Heure', es: 'Hora' },
            { fr: 'En anglais', es: 'En inglés' },
            { fr: 'En français', es: 'En español' },
          ],
          rows: [
            [
              { fr: '7 h 00', es: '7:00' },
              "seven o'clock",
              { fr: 'sept heures', es: 'las siete en punto' },
            ],
            [
              { fr: '7 h 10', es: '7:10' },
              'ten past seven',
              { fr: 'sept heures dix', es: 'las siete y diez' },
            ],
            [
              { fr: '7 h 15', es: '7:15' },
              'a quarter past seven',
              { fr: 'sept heures et quart', es: 'las siete y cuarto' },
            ],
            [
              { fr: '7 h 30', es: '7:30' },
              'half past seven',
              { fr: 'sept heures et demie', es: 'las siete y media' },
            ],
            [
              { fr: '7 h 45', es: '7:45' },
              'a quarter to eight',
              {
                fr: 'huit heures moins le quart',
                es: 'las ocho menos cuarto',
              },
            ],
            [
              { fr: '7 h 50', es: '7:50' },
              'ten to eight',
              { fr: 'huit heures moins dix', es: 'las ocho menos diez' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Dire 8 h 45 en anglais',
            es: 'Decir las 8:45 en inglés',
          },
          steps: [
            {
              text: {
                fr: "La grande aiguille est sur le 9 : il manque un quart d'heure avant l'heure suivante.",
                es: 'La aguja larga está en el 9: falta un cuarto de hora para la hora siguiente.',
              },
              visual: { kind: 'clock', hour: 8, minute: 45 },
            },
            {
              text: {
                fr: "L'heure qui arrive est 9 heures : « nine ».",
                es: 'La hora que viene son las 9: « nine ».',
              },
            },
            {
              text: {
                fr: 'Tu dis donc **a quarter to nine**, « neuf heures moins le quart ».',
                es: 'Entonces dices **a quarter to nine**, « las nueve menos cuarto ».',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Lire les deux nombres', es: 'Leer los dos números' },
          body: {
            fr: "Tu peux aussi dire l'heure en lisant les deux nombres : 7 h 30 se dit « seven thirty », 8 h 45 se dit « eight forty-five ».",
            es: 'También puedes decir la hora leyendo los dos números: las 7:30 se dice « seven thirty » y las 8:45 se dice « eight forty-five ».',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pas de « quinze heures » en anglais',
            es: "« It's » no se quita",
          },
          body: {
            fr: "En français, tu dis souvent « quinze heures ». Dans l'anglais de tous les jours, l'horloge s'arrête à douze : 15 h se dit « three o'clock ».\n\nPour préciser, tu ajoutes « in the morning », « in the afternoon » ou « in the evening ». À l'écrit, on trouve aussi « am » avant midi et « pm » après : « 3 pm ».",
            es: "En español dices « Son las siete » sin sujeto. En inglés, la frase necesita **It's**: « It's seven o'clock », nunca « Is seven o'clock ».\n\nPara precisar añades « in the morning », « in the afternoon » o « in the evening ». Por escrito también se usa « am » antes del mediodía y « pm » después: « 3 pm ».",
          },
        },
        {
          kind: 'lab',
          title: {
            fr: "Lis l'heure en anglais",
            es: 'Lee la hora en inglés',
          },
          lab: { id: 'clock', mode: 'lire', language: 'en' },
          caption: {
            fr: "Dis chaque heure à voix haute en commençant par « It's ».",
            es: "Di cada hora en voz alta empezando con « It's ».",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-heure-demie',
            kind: 'choice',
            prompt: {
              fr: 'Quelle heure est-il ?',
              es: '¿Qué hora es?',
            },
            visual: { kind: 'clock', hour: 4, minute: 30 },
            options: [
              { id: 'juste', text: "It's half past four." },
              { id: 'cinq', text: "It's half past five." },
              { id: 'pile', text: "It's four o'clock." },
              { id: 'quart', text: "It's a quarter past four." },
            ],
            answer: 'juste',
            hint: {
              fr: 'Regarde la grande aiguille : sur quel nombre est-elle ?',
              es: 'Mira la aguja larga: ¿en qué número está?',
            },
            explanation: {
              fr: 'La grande aiguille est sur le 6 et la petite a dépassé le 4 : « half past four ».',
              es: 'La aguja larga está en el 6 y la corta ya pasó el 4: « half past four ».',
            },
          },
        },
      ],
    },
    {
      id: 'ma-journee',
      title: { fr: 'Raconter ta journée', es: 'Contar tu día' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Les jours d'école, tu fais les mêmes choses aux mêmes heures : tu te lèves, tu manges, tu pars. Pour raconter ces habitudes, l'anglais emploie le **présent simple**. Après « I », le verbe ne change pas.\n\nTu ajoutes l'heure avec **at** : « I get up at seven o'clock. »",
            es: "Los días de escuela haces las mismas cosas a las mismas horas: te levantas, comes, sales. Para contar esas costumbres, el inglés usa el **presente simple**. Después de « I », el verbo no cambia.\n\nAñades la hora con **at**: « I get up at seven o'clock. »",
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les moments de la journée',
            es: 'Los momentos del día',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'get up',
                translation: { fr: 'se lever', es: 'levantarse' },
                picture: '⏰',
              },
              {
                word: 'have breakfast',
                translation: {
                  fr: 'prendre le petit déjeuner',
                  es: 'desayunar',
                },
                picture: '🥣',
              },
              {
                word: 'go to school',
                translation: { fr: "aller à l'école", es: 'ir a la escuela' },
                picture: '🏫',
              },
              {
                word: 'have lunch',
                translation: { fr: 'déjeuner', es: 'almorzar' },
                picture: '🍽️',
              },
              {
                word: 'go home',
                translation: {
                  fr: 'rentrer à la maison',
                  es: 'volver a casa',
                },
                picture: '🏠',
              },
              {
                word: 'do my homework',
                translation: { fr: 'faire mes devoirs', es: 'hacer mi tarea' },
                picture: '📝',
              },
              {
                word: 'play football',
                translation: {
                  fr: 'jouer au football',
                  es: 'jugar al fútbol',
                },
                picture: '⚽',
              },
              {
                word: 'have a shower',
                translation: { fr: 'prendre une douche', es: 'ducharse' },
                picture: '🚿',
              },
              {
                word: 'have dinner',
                translation: { fr: 'dîner', es: 'cenar' },
                picture: '🍲',
              },
              {
                word: 'brush my teeth',
                translation: {
                  fr: 'me brosser les dents',
                  es: 'cepillarme los dientes',
                },
                picture: '🪥',
              },
              {
                word: 'go to bed',
                translation: { fr: 'aller au lit', es: 'ir a la cama' },
                picture: '🛏️',
              },
            ],
          },
          caption: {
            fr: 'Écoute chaque expression, puis mime-la en la répétant. Aux États-Unis, ce football se dit « soccer » et « have a shower » se dit « take a shower ».',
            es: 'Escucha cada expresión y luego represéntala con gestos mientras la repites. En Estados Unidos, este fútbol se dice « soccer » y « have a shower » se dice « take a shower ».',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les repas se disent avec « have »',
            es: 'Las comidas van con « have »',
          },
          body: {
            fr: "En français, tu « prends » ton petit déjeuner. En anglais, les repas se disent avec **have** : « I have breakfast », « I have lunch », « I have dinner ». On ne dit pas « I take breakfast ».\n\nDevant l'heure, le petit mot est **at** : « at eight o'clock ».",
            es: "En español dices « desayuno » o « tomo el desayuno ». En inglés, las comidas van con **have**: « I have breakfast », « I have lunch », « I have dinner ». No se dice « I take breakfast ».\n\nDelante de la hora, la palabra es **at**: « at eight o'clock ». El sujeto « I » no se quita.",
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'La journée de Sana. En anglais, 16 h se dit « four o’clock ».',
            es: 'El día de Sana.',
          },
          headers: [
            { fr: 'Heure', es: 'Hora' },
            { fr: 'Sana dit', es: 'Sana dice' },
          ],
          rows: [
            [{ fr: '7 h 00', es: '7:00' }, "I get up at seven o'clock."],
            [
              { fr: '7 h 15', es: '7:15' },
              'I have breakfast at a quarter past seven.',
            ],
            [{ fr: '8 h 00', es: '8:00' }, "I go to school at eight o'clock."],
            [
              { fr: '12 h 30', es: '12:30' },
              'I have lunch at half past twelve.',
            ],
            [
              { fr: '16 h 00', es: '4:00 de la tarde' },
              "I do my homework at four o'clock.",
            ],
            [
              { fr: '20 h 45', es: '8:45 de la noche' },
              'I go to bed at a quarter to nine.',
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-journee',
            kind: 'cloze',
            prompt: {
              fr: 'Complète le début de la journée.',
              es: 'Completa el principio del día.',
            },
            text: "I get {1} at seven o'clock. I {2} breakfast at half past seven. I go {3} school at eight o'clock.",
            gaps: [
              { id: '1', options: ['up', 'on', 'at'], answer: 0 },
              { id: '2', options: ['have', 'take', 'am'], answer: 0 },
              { id: '3', options: ['to', 'at', 'in'], answer: 0 },
            ],
            hint: {
              fr: 'Retrouve les trois expressions dans les cartes : se lever, prendre le petit déjeuner, aller à l’école.',
              es: 'Busca las tres expresiones en las tarjetas: levantarse, desayunar, ir a la escuela.',
            },
            explanation: {
              fr: '« Get up », « have breakfast », « go to school ». Les repas se disent avec « have ».',
              es: '« Get up », « have breakfast », « go to school ». Las comidas van con « have ».',
            },
          },
        },
      ],
    },
    {
      id: 'he-she-s',
      title: {
        fr: "Raconter la journée de quelqu'un d'autre",
        es: 'Contar el día de otra persona',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Tu racontes maintenant la journée de ta sœur ou d'un ami. Le sujet devient **he** ou **she**, et le verbe prend un **-s** : « I get up » devient « She gets up ».\n\nAvec « I » et « you », le verbe ne change pas.",
            es: 'Ahora cuentas el día de tu hermana o de un amigo. El sujeto pasa a ser **he** o **she**, y el verbo lleva una **-s**: « I get up » se convierte en « She gets up ».\n\nCon « I » y « you », el verbo no cambia.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le -s de he et she',
            es: 'La -s de he y she',
          },
          visual: {
            kind: 'conjugation',
            verb: 'play',
            tense: { fr: 'présent simple', es: 'presente simple' },
            forms: [
              { pronoun: 'I', stem: 'play', ending: '' },
              { pronoun: 'you', stem: 'play', ending: '' },
              { pronoun: 'he', stem: 'play', ending: 's' },
              { pronoun: 'she', stem: 'play', ending: 's' },
            ],
          },
        },
        {
          kind: 'table',
          caption: {
            fr: '« Go » et « do » prennent -es. « Have » devient « has ».',
            es: '« Go » y « do » llevan -es. « Have » se convierte en « has ».',
          },
          headers: [
            { fr: 'Avec I ou you', es: 'Con I o you' },
            { fr: 'Avec he ou she', es: 'Con he o she' },
          ],
          rows: [
            ['I play', 'he plays'],
            ['I get up', 'she gets up'],
            ['I go', 'he goes'],
            ['I do', 'she does'],
            ['I have', 'he has'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le -s change de personne',
            es: 'La -s cambia de persona',
          },
          body: {
            fr: 'En français, le -s est la marque de « tu » : tu joues. En anglais, « you play » n’a pas de -s. Le -s va avec « he » et « she » : « she plays ».\n\nCe -s se prononce toujours.',
            es: 'En español, la -s es la marca de « tú »: tú juegas. En inglés, « you play » no lleva -s. La -s va con « he » y « she »: « she plays ».\n\nEl sujeto se dice siempre: « Juega al fútbol » es « He plays football ».',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Passer de I à she', es: 'Pasar de I a she' },
          steps: [
            {
              text: {
                fr: 'Sana dit : « I have lunch at half past twelve. »',
                es: 'Sana dice: « I have lunch at half past twelve. »',
              },
            },
            {
              text: {
                fr: 'Tu parles de Sana, qui est une fille : le sujet devient « She ».',
                es: 'Hablas de Sana, que es una niña: el sujeto pasa a ser « She ».',
              },
            },
            {
              text: {
                fr: 'Avec « she », « have » devient « has » : **She has lunch at half past twelve.**',
                es: 'Con « she », « have » se convierte en « has »: **She has lunch at half past twelve.**',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-goes',
            kind: 'choice',
            prompt: {
              fr: 'Complète : « My brother ___ to bed at nine o’clock. »',
              es: 'Completa: « My brother ___ to bed at nine o’clock. »',
            },
            options: [
              { id: 'goes', text: 'goes' },
              { id: 'go', text: 'go' },
              { id: 'gos', text: 'gos' },
              { id: 'going', text: 'going' },
            ],
            answer: 'goes',
            hint: {
              fr: '« My brother », c’est « he ». Regarde le verbe « go » dans le tableau.',
              es: '« My brother » es « he ». Mira el verbo « go » en la tabla.',
            },
            explanation: {
              fr: 'Avec « he », le verbe prend la marque de la troisième personne. « Go » prend -es : « goes ».',
              es: 'Con « he », el verbo lleva la marca de la tercera persona. « Go » lleva -es: « goes ».',
            },
          },
        },
      ],
    },
    {
      id: 'what-time-do-you',
      title: {
        fr: 'Demander à quelle heure',
        es: 'Preguntar a qué hora',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour demander à quelqu'un l'heure d'une habitude, tu dis **What time do you…?** suivi du verbe : « What time do you get up? »\n\nLa réponse reprend le verbe et ajoute l'heure : « I get up at seven o'clock. »",
            es: "Para preguntarle a alguien la hora de una costumbre dices **What time do you…?** seguido del verbo: « What time do you get up? »\n\nLa respuesta repite el verbo y añade la hora: « I get up at seven o'clock. »",
          },
        },
        {
          kind: 'visual',
          title: {
            fr: "L'ordre des mots dans la question",
            es: 'El orden de las palabras en la pregunta',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'What time' },
              { text: 'do' },
              { text: 'you', tag: 'sujet' },
              { text: 'get up?', tag: 'verbe' },
            ],
          },
          caption: {
            fr: 'Le petit mot « do » se place avant le sujet. Il ne se traduit pas.',
            es: 'La palabra corta « do » va antes del sujeto. No se traduce.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Sana et Ben comparent leur journée',
            es: 'Sana y Ben comparan su día',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Ben',
                text: 'What time do you get up, Sana?',
                translation: {
                  fr: 'À quelle heure te lèves-tu, Sana ?',
                  es: '¿A qué hora te levantas, Sana?',
                },
              },
              {
                speaker: 'Sana',
                text: "I get up at seven o'clock. And you?",
                translation: {
                  fr: 'Je me lève à sept heures. Et toi ?',
                  es: 'Me levanto a las siete. ¿Y tú?',
                },
              },
              {
                speaker: 'Ben',
                text: 'I get up at half past six. My school is far away.',
                translation: {
                  fr: 'Je me lève à six heures et demie. Mon école est loin.',
                  es: 'Me levanto a las seis y media. Mi escuela queda lejos.',
                },
              },
              {
                speaker: 'Sana',
                text: 'What time do you have lunch?',
                translation: {
                  fr: 'À quelle heure déjeunes-tu ?',
                  es: '¿A qué hora almuerzas?',
                },
              },
              {
                speaker: 'Ben',
                text: 'I have lunch at a quarter past twelve, at school.',
                translation: {
                  fr: "Je déjeune à midi et quart, à l'école.",
                  es: 'Almuerzo a las doce y cuarto, en la escuela.',
                },
              },
              {
                speaker: 'Sana',
                text: 'What time do you go home?',
                translation: {
                  fr: 'À quelle heure rentres-tu à la maison ?',
                  es: '¿A qué hora vuelves a casa?',
                },
              },
              {
                speaker: 'Ben',
                text: 'I go home at half past three. Then I do my homework.',
                translation: {
                  fr: 'Je rentre à trois heures et demie. Ensuite, je fais mes devoirs.',
                  es: 'Vuelvo a las tres y media. Después hago mi tarea.',
                },
              },
              {
                speaker: 'Sana',
                text: "On Wednesday I play football at four o'clock.",
                translation: {
                  fr: 'Le mercredi, je joue au football à quatre heures.',
                  es: 'Los miércoles juego al fútbol a las cuatro.',
                },
              },
              {
                speaker: 'Ben',
                text: 'My sister plays football too. She plays on Saturday.',
                translation: {
                  fr: 'Ma sœur joue aussi au football. Elle joue le samedi.',
                  es: 'Mi hermana también juega al fútbol. Juega los sábados.',
                },
              },
              {
                speaker: 'Sana',
                text: 'What time do you go to bed?',
                translation: {
                  fr: 'À quelle heure te couches-tu ?',
                  es: '¿A qué hora te acuestas?',
                },
              },
              {
                speaker: 'Ben',
                text: "I go to bed at nine o'clock. Good night, Sana!",
                translation: {
                  fr: 'Je me couche à neuf heures. Bonne nuit, Sana !',
                  es: 'Me acuesto a las nueve. ¡Buenas noches, Sana!',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute le dialogue. Réponds ensuite à voix haute aux quatre questions de Sana et de Ben avec tes propres heures.',
            es: 'Escucha el diálogo. Después responde en voz alta a las cuatro preguntas de Sana y de Ben con tus propias horas.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: "Le déjeuner à l'école en Angleterre",
            es: 'El almuerzo en la escuela en Inglaterra',
          },
          body: {
            fr: "En Angleterre, beaucoup d'élèves déjeunent à l'école. Certains mangent le repas de la cantine, appelé « school dinner ». D'autres apportent un repas préparé à la maison, le « packed lunch ».\n\nLa journée de classe finit souvent entre 15 h et 15 h 30.",
            es: 'En Inglaterra, muchos alumnos almuerzan en la escuela. Algunos comen la comida del comedor, llamada « school dinner ». Otros llevan una comida preparada en casa, el « packed lunch ».\n\nLa jornada escolar suele terminar entre las 3:00 y las 3:30 de la tarde.',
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
            fr: 'Pose trois questions à un adulte avec « What time do you…? » et écoute ses réponses. Raconte ensuite sa journée à voix haute avec « he » ou « she ».\n\nDans ton cahier, écris quatre phrases sur ta journée. Chacune donne une heure.',
            es: 'Hazle tres preguntas a un adulto con « What time do you…? » y escucha sus respuestas. Después cuenta su día en voz alta con « he » o « she ».\n\nEn tu cuaderno, escribe cuatro frases sobre tu día. Cada una da una hora.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-question',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Remets les mots dans l’ordre pour demander à quelqu’un à quelle heure il dîne.',
              es: 'Ordena las palabras para preguntarle a alguien a qué hora cena.',
            },
            items: [
              { id: 'what', text: 'What' },
              { id: 'time', text: 'time' },
              { id: 'do', text: 'do' },
              { id: 'you', text: 'you' },
              { id: 'have', text: 'have' },
              { id: 'dinner', text: 'dinner?' },
            ],
            hint: {
              fr: 'Après « What time » vient « do », puis le sujet, puis le verbe.',
              es: 'Después de « What time » va « do », luego el sujeto y luego el verbo.',
            },
            explanation: {
              fr: '« What time do you have dinner? » Le mot « do » se place entre « What time » et le sujet « you ».',
              es: '« What time do you have dinner? » La palabra « do » va entre « What time » y el sujeto « you ».',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Les jours s’écrivent avec une majuscule et se disent avec **on** : « on Monday ».',
      es: 'Los días se escriben con mayúscula y se dicen con **on**: « on Monday ».',
    },
    {
      fr: "**o'clock** pour l'heure pile, **half past** pour la demie, **a quarter past** et **a quarter to** pour les quarts.",
      es: "**o'clock** para la hora en punto, **half past** para la media, **a quarter past** y **a quarter to** para los cuartos.",
    },
    {
      fr: 'Au présent simple, le verbe prend un **-s** avec « he » et « she » : « I play », « she plays ».',
      es: 'En presente simple, el verbo lleva una **-s** con « he » y « she »: « I play », « she plays ».',
    },
    {
      fr: 'Avec « he » et « she », **go**, **do** et **have** deviennent **goes**, **does** et **has**.',
      es: 'Con « he » y « she », **go**, **do** y **have** se convierten en **goes**, **does** y **has**.',
    },
    {
      fr: "**What time do you…?** demande l'heure d'une habitude. La réponse donne l'heure avec **at**.",
      es: '**What time do you…?** pregunta la hora de una costumbre. La respuesta da la hora con **at**.',
    },
  ],
  terms: [
    {
      term: { fr: 'présent simple', es: 'presente simple' },
      definition: {
        fr: 'Le temps des habitudes : ce que tu fais tous les jours.',
        es: 'El tiempo de las costumbres: lo que haces todos los días.',
      },
    },
    {
      term: "o'clock",
      definition: {
        fr: "Le mot qui suit l'heure pile : « seven o'clock ».",
        es: "La palabra que sigue a la hora en punto: « seven o'clock ».",
      },
    },
    {
      term: 'half past',
      definition: {
        fr: 'Et demie : la grande aiguille est sur le 6.',
        es: 'Y media: la aguja larga está en el 6.',
      },
    },
    {
      term: 'a quarter to',
      definition: {
        fr: "Moins le quart : il manque quinze minutes avant l'heure suivante.",
        es: 'Menos cuarto: faltan quince minutos para la hora siguiente.',
      },
    },
    {
      term: 'am / pm',
      definition: {
        fr: "Deux lettres qui disent si l'heure est avant midi (am) ou après midi (pm).",
        es: 'Dos letras que dicen si la hora es antes del mediodía (am) o después (pm).',
      },
    },
    {
      term: 'at',
      definition: {
        fr: "Le petit mot placé devant l'heure : « at eight o'clock ».",
        es: "La palabra corta que va delante de la hora: « at eight o'clock ».",
      },
    },
    {
      term: 'packed lunch',
      definition: {
        fr: "Un repas préparé à la maison et emporté à l'école.",
        es: 'Una comida preparada en casa que se lleva a la escuela.',
      },
    },
  ],
  practice: [
    {
      id: 'jours-sens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque jour à son nom en français.',
        es: 'Une cada día con su nombre en español.',
      },
      pairs: [
        { id: 'lundi', left: 'Monday', right: { fr: 'lundi', es: 'lunes' } },
        { id: 'mardi', left: 'Tuesday', right: { fr: 'mardi', es: 'martes' } },
        {
          id: 'mercredi',
          left: 'Wednesday',
          right: { fr: 'mercredi', es: 'miércoles' },
        },
        {
          id: 'jeudi',
          left: 'Thursday',
          right: { fr: 'jeudi', es: 'jueves' },
        },
        {
          id: 'samedi',
          left: 'Saturday',
          right: { fr: 'samedi', es: 'sábado' },
        },
        {
          id: 'dimanche',
          left: 'Sunday',
          right: { fr: 'dimanche', es: 'domingo' },
        },
      ],
      hint: {
        fr: '« Tuesday » et « Thursday » commencent par la même lettre : place d’abord les autres jours.',
        es: '« Tuesday » y « Thursday » empiezan con la misma letra: coloca primero los otros días.',
      },
      explanation: {
        fr: '« Tuesday » est mardi et « Thursday » est jeudi. Entre les deux vient « Wednesday », mercredi.',
        es: '« Tuesday » es martes y « Thursday » es jueves. Entre los dos está « Wednesday », miércoles.',
      },
    },
    {
      id: 'jour-apres-jeudi',
      kind: 'input',
      mode: 'exact',
      prompt: {
        fr: 'Quel jour vient juste après « Thursday » ? Écris-le en anglais, comme il s’écrit dans une phrase.',
        es: '¿Qué día viene justo después de « Thursday »? Escríbelo en inglés, como se escribe en una frase.',
      },
      answers: ['Friday'],
      hint: {
        fr: 'Regarde bien la première lettre des jours dans le tableau.',
        es: 'Fíjate bien en la primera letra de los días en la tabla.',
      },
      explanation: {
        fr: 'Après jeudi vient vendredi : « Friday ». En anglais, les jours prennent toujours une majuscule.',
        es: 'Después del jueves viene el viernes: « Friday ». En inglés, los días siempre llevan mayúscula.',
      },
    },
    {
      id: 'lire-neuf-heures',
      kind: 'choice',
      prompt: { fr: 'Quelle heure est-il ?', es: '¿Qué hora es?' },
      visual: { kind: 'clock', hour: 9, minute: 0 },
      options: [
        { id: 'juste', text: "It's nine o'clock." },
        { id: 'douze', text: "It's twelve o'clock." },
        { id: 'demie', text: "It's half past nine." },
        { id: 'moins-quart', text: "It's a quarter to nine." },
      ],
      answer: 'juste',
      hint: {
        fr: 'La petite aiguille donne l’heure. La grande dit si l’heure est pile.',
        es: 'La aguja corta da la hora. La larga dice si la hora es en punto.',
      },
      explanation: {
        fr: 'La petite aiguille est sur le 9 et la grande sur le 12 : « nine o’clock ».',
        es: 'La aguja corta está en el 9 y la larga en el 12: « nine o’clock ».',
      },
    },
    {
      id: 'lire-deux-heures-et-quart',
      kind: 'choice',
      prompt: { fr: 'Quelle heure est-il ?', es: '¿Qué hora es?' },
      visual: { kind: 'clock', hour: 2, minute: 15 },
      options: [
        { id: 'juste', text: "It's a quarter past two." },
        { id: 'to', text: "It's a quarter to two." },
        { id: 'demie', text: "It's half past two." },
        { id: 'trois', text: "It's a quarter past three." },
      ],
      answer: 'juste',
      hint: {
        fr: 'La grande aiguille est sur le 3 : le quart est-il passé ou manque-t-il ?',
        es: 'La aguja larga está en el 3: ¿el cuarto ya pasó o falta?',
      },
      explanation: {
        fr: 'Il est 2 h 15. Le quart est passé : « a quarter past two ».',
        es: 'Son las 2:15. El cuarto ya pasó: « a quarter past two ».',
      },
    },
    {
      id: 'heures-chiffres',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque heure à son écriture en chiffres.',
        es: 'Une cada hora con su escritura en cifras.',
      },
      pairs: [
        {
          id: 'pile',
          left: "ten o'clock",
          right: { fr: '10 h 00', es: '10:00' },
        },
        {
          id: 'et-quart',
          left: 'a quarter past ten',
          right: { fr: '10 h 15', es: '10:15' },
        },
        {
          id: 'demie',
          left: 'half past ten',
          right: { fr: '10 h 30', es: '10:30' },
        },
        {
          id: 'moins-quart',
          left: 'a quarter to ten',
          right: { fr: '9 h 45', es: '9:45' },
        },
      ],
      hint: {
        fr: 'Avec « to », l’heure nommée n’est pas encore arrivée.',
        es: 'Con « to », la hora nombrada todavía no ha llegado.',
      },
      explanation: {
        fr: '« A quarter to ten » est un quart d’heure avant dix heures : 9 h 45. Les trois autres sont à dix heures ou après.',
        es: '« A quarter to ten » es un cuarto de hora antes de las diez: las 9:45. Las otras tres son a las diez o después.',
      },
    },
    {
      id: 'verbe-avec-qui',
      kind: 'classify',
      prompt: {
        fr: 'Avec quel sujet va chaque forme du verbe ?',
        es: '¿Con qué sujeto va cada forma del verbo?',
      },
      categories: [
        { id: 'i-you', label: 'I / you' },
        { id: 'he-she', label: 'he / she' },
      ],
      items: [
        { id: 'play', text: 'play', category: 'i-you' },
        { id: 'plays', text: 'plays', category: 'he-she' },
        { id: 'goes', text: 'goes', category: 'he-she' },
        { id: 'go', text: 'go', category: 'i-you' },
        { id: 'has', text: 'has', category: 'he-she' },
        { id: 'have', text: 'have', category: 'i-you' },
        { id: 'does', text: 'does', category: 'he-she' },
        { id: 'get-up', text: 'get up', category: 'i-you' },
        { id: 'gets-up', text: 'gets up', category: 'he-she' },
      ],
      hint: {
        fr: 'Cherche la marque de « he » et « she » à la fin du verbe.',
        es: 'Busca la marca de « he » y « she » al final del verbo.',
      },
      explanation: {
        fr: 'Avec « he » et « she », le verbe finit par -s : plays, goes, has, does, gets up. Avec « I » et « you », il ne change pas.',
        es: 'Con « he » y « she », el verbo termina en -s: plays, goes, has, does, gets up. Con « I » y « you » no cambia.',
      },
    },
    {
      id: 'journee-leo',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la journée de Leo.',
        es: 'Completa el día de Leo.',
      },
      text: "Leo {1} up at seven o'clock. He {2} breakfast at half past seven. He {3} to school at eight o'clock.",
      gaps: [
        { id: '1', options: ['gets', 'get', 'getes'], answer: 0 },
        { id: '2', options: ['has', 'have', 'haves'], answer: 0 },
        { id: '3', options: ['goes', 'go', 'gos'], answer: 0 },
      ],
      hint: {
        fr: 'Leo, c’est « he ». Deux des trois verbes sont dans le tableau des verbes qui changent.',
        es: 'Leo es « he ». Dos de los tres verbos están en la tabla de los verbos que cambian.',
      },
      explanation: {
        fr: 'Avec « he » : « gets up », « has breakfast », « goes to school ».',
        es: 'Con « he »: « gets up », « has breakfast », « goes to school ».',
      },
    },
    {
      id: 'ordre-phrase-heure',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour dire « Je vais au lit à neuf heures ».',
        es: 'Ordena las palabras para decir « Voy a la cama a las nueve ».',
      },
      items: [
        { id: 'i', text: 'I' },
        { id: 'go', text: 'go' },
        { id: 'to', text: 'to' },
        { id: 'bed', text: 'bed' },
        { id: 'at', text: 'at' },
        { id: 'nine', text: 'nine' },
        { id: 'oclock', text: "o'clock." },
      ],
      hint: {
        fr: 'Dis d’abord ce que tu fais, puis l’heure.',
        es: 'Di primero lo que haces y luego la hora.',
      },
      explanation: {
        fr: '« I go to bed at nine o’clock. » L’heure vient à la fin, après « at ».',
        es: '« I go to bed at nine o’clock. » La hora va al final, después de « at ».',
      },
    },
    {
      id: 'ordre-question-lever',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander à quelqu’un à quelle heure il se lève.',
        es: 'Ordena las palabras para preguntarle a alguien a qué hora se levanta.',
      },
      items: [
        { id: 'what', text: 'What' },
        { id: 'time', text: 'time' },
        { id: 'do', text: 'do' },
        { id: 'you', text: 'you' },
        { id: 'get', text: 'get' },
        { id: 'up', text: 'up?' },
      ],
      hint: {
        fr: 'Le petit mot « do » se place avant le sujet « you ».',
        es: 'La palabra corta « do » va antes del sujeto « you ».',
      },
      explanation: {
        fr: '« What time do you get up? »',
        es: '« What time do you get up? »',
      },
    },
    {
      id: 'the-monday',
      kind: 'truefalse',
      prompt: {
        fr: '« I play football the Monday » est une phrase correcte.',
        es: '« I play football the Monday » es una frase correcta.',
      },
      answer: false,
      hint: {
        fr: 'Quel petit mot l’anglais place-t-il devant un jour ?',
        es: '¿Qué palabra corta pone el inglés delante de un día?',
      },
      explanation: {
        fr: 'Faux. Devant un jour, on dit « on » : « I play football on Monday ».',
        es: 'Falso. Delante de un día se dice « on »: « I play football on Monday ».',
      },
    },
    {
      id: 'verbe-does',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe à la bonne forme : « She (do) her homework at five o’clock. »',
        es: 'Escribe el verbo en la forma correcta: « She (do) her homework at five o’clock. »',
      },
      answers: ['does'],
      hint: {
        fr: '« Do » se comporte comme « go » avec « he » et « she ».',
        es: '« Do » se comporta como « go » con « he » y « she ».',
      },
      explanation: {
        fr: 'Avec « she », « do » prend -es : « She does her homework ».',
        es: 'Con « she », « do » lleva -es: « She does her homework ».',
      },
    },
    {
      id: 'probleme-duree',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Amara dit : « I get up at a quarter to seven and I go to school at half past seven. » Combien de minutes passent entre les deux ?',
        es: 'Amara dice: « I get up at a quarter to seven and I go to school at half past seven. » ¿Cuántos minutos pasan entre las dos cosas?',
      },
      answers: ['45'],
      suffix: { fr: 'minutes', es: 'minutos' },
      hint: {
        fr: 'Écris d’abord les deux heures en chiffres.',
        es: 'Escribe primero las dos horas en cifras.',
      },
      explanation: {
        fr: '« A quarter to seven », c’est 6 h 45. « Half past seven », c’est 7 h 30. De 6 h 45 à 7 h 30, il y a 45 minutes.',
        es: '« A quarter to seven » son las 6:45. « Half past seven » son las 7:30. De las 6:45 a las 7:30 pasan 45 minutos.',
      },
    },
    {
      id: 'probleme-raconter-yan',
      kind: 'choice',
      prompt: {
        fr: 'Yan dit : « I have dinner at seven o’clock. » Comment racontes-tu cela à un ami ?',
        es: 'Yan dice: « I have dinner at seven o’clock. » ¿Cómo se lo cuentas a un amigo?',
      },
      options: [
        { id: 'has', text: "Yan has dinner at seven o'clock." },
        { id: 'have', text: "Yan have dinner at seven o'clock." },
        { id: 'haves', text: "Yan haves dinner at seven o'clock." },
        { id: 'is', text: "Yan is dinner at seven o'clock." },
      ],
      answer: 'has',
      hint: {
        fr: 'Tu parles de Yan : le sujet n’est plus « I ».',
        es: 'Hablas de Yan: el sujeto ya no es « I ».',
      },
      explanation: {
        fr: 'Yan, c’est « he ». Avec « he », « have » devient « has ».',
        es: 'Yan es « he ». Con « he », « have » se convierte en « has ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-jours',
      kind: 'order',
      prompt: {
        fr: 'Range ces jours dans l’ordre de la semaine.',
        es: 'Ordena estos días según la semana.',
      },
      items: [
        { id: 'mardi', text: 'Tuesday' },
        { id: 'mercredi', text: 'Wednesday' },
        { id: 'vendredi', text: 'Friday' },
        { id: 'samedi', text: 'Saturday' },
      ],
      explanation: {
        fr: 'Tuesday (mardi), Wednesday (mercredi), Friday (vendredi), Saturday (samedi).',
        es: 'Tuesday (martes), Wednesday (miércoles), Friday (viernes), Saturday (sábado).',
      },
    },
    {
      id: 'quiz-majuscule',
      kind: 'truefalse',
      prompt: {
        fr: 'En anglais, les jours de la semaine s’écrivent avec une majuscule.',
        es: 'En inglés, los días de la semana se escriben con mayúscula.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : « Monday », « Sunday ». En français, ils s’écrivent avec une minuscule.',
        es: 'Verdadero: « Monday », « Sunday ». En español se escriben con minúscula.',
      },
    },
    {
      id: 'quiz-heure-demie',
      kind: 'choice',
      prompt: { fr: 'Quelle heure est-il ?', es: '¿Qué hora es?' },
      visual: { kind: 'clock', hour: 6, minute: 30 },
      options: [
        { id: 'juste', text: "It's half past six." },
        { id: 'sept', text: "It's half past seven." },
        { id: 'pile', text: "It's six o'clock." },
        { id: 'quart', text: "It's a quarter past six." },
      ],
      answer: 'juste',
      explanation: {
        fr: 'Il est 6 h 30. La grande aiguille est sur le 6 : « half past six ».',
        es: 'Son las 6:30. La aguja larga está en el 6: « half past six ».',
      },
    },
    {
      id: 'quiz-moins-le-quart',
      kind: 'choice',
      prompt: { fr: 'Quelle heure est-il ?', es: '¿Qué hora es?' },
      visual: { kind: 'clock', hour: 10, minute: 45 },
      options: [
        { id: 'juste', text: "It's a quarter to eleven." },
        { id: 'dix', text: "It's a quarter to ten." },
        { id: 'past-dix', text: "It's a quarter past ten." },
        { id: 'past-onze', text: "It's a quarter past eleven." },
      ],
      answer: 'juste',
      explanation: {
        fr: 'Il est 10 h 45. Il manque un quart d’heure avant onze heures : « a quarter to eleven ».',
        es: 'Son las 10:45. Falta un cuarto de hora para las once: « a quarter to eleven ».',
      },
    },
    {
      id: 'quiz-journee',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne forme du verbe.',
        es: 'Completa con la forma correcta del verbo.',
      },
      text: "I {1} lunch at half past twelve. My friend Zoe {2} lunch at one o'clock. She {3} home at four o'clock.",
      gaps: [
        { id: '1', options: ['have', 'has', 'am'], answer: 0 },
        { id: '2', options: ['has', 'have', 'is'], answer: 0 },
        { id: '3', options: ['goes', 'go', 'going'], answer: 0 },
      ],
      explanation: {
        fr: '« I have lunch ». Zoe, c’est « she » : « has lunch », « goes home ».',
        es: '« I have lunch ». Zoe es « she »: « has lunch », « goes home ».',
      },
    },
    {
      id: 'quiz-verbe',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe à la bonne forme : « He (play) football on Sunday. »',
        es: 'Escribe el verbo en la forma correcta: « He (play) football on Sunday. »',
      },
      answers: ['plays'],
      explanation: {
        fr: 'Avec « he », le verbe prend un -s : « He plays football ».',
        es: 'Con « he », el verbo lleva una -s: « He plays football ».',
      },
    },
    {
      id: 'quiz-on',
      kind: 'choice',
      prompt: {
        fr: 'Complète : « I play football ___ Saturday. »',
        es: 'Completa: « I play football ___ Saturday. »',
      },
      options: [
        { id: 'on', text: 'on' },
        { id: 'the', text: 'the' },
        { id: 'at', text: 'at' },
        { id: 'in', text: 'in' },
      ],
      answer: 'on',
      explanation: {
        fr: 'Devant un jour, on dit « on ». Le mot « at » sert devant une heure.',
        es: 'Delante de un día se dice « on ». La palabra « at » sirve delante de una hora.',
      },
    },
    {
      id: 'quiz-question',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander à quelqu’un à quelle heure il va à l’école.',
        es: 'Ordena las palabras para preguntarle a alguien a qué hora va a la escuela.',
      },
      items: [
        { id: 'what', text: 'What' },
        { id: 'time', text: 'time' },
        { id: 'do', text: 'do' },
        { id: 'you', text: 'you' },
        { id: 'go', text: 'go' },
        { id: 'to', text: 'to' },
        { id: 'school', text: 'school?' },
      ],
      explanation: {
        fr: '« What time do you go to school? » Le mot « do » vient avant le sujet « you ».',
        es: '« What time do you go to school? » La palabra « do » va antes del sujeto « you ».',
      },
    },
  ],
  flashcards: [
    {
      id: 'sept-jours',
      front: {
        fr: 'Récite les sept jours en anglais.',
        es: 'Recita los siete días en inglés.',
      },
      back: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday',
    },
    {
      id: 'demander-heure',
      front: {
        fr: 'Comment demandes-tu l’heure ?',
        es: '¿Cómo preguntas la hora?',
      },
      back: 'What time is it?',
    },
    {
      id: 'sept-heures-et-demie',
      front: {
        fr: 'Comment dis-tu « Il est sept heures et demie » ?',
        es: '¿Cómo dices « Son las siete y media »?',
      },
      back: "It's half past seven.",
    },
    {
      id: 'neuf-heures-moins-le-quart',
      front: {
        fr: 'Comment dis-tu « neuf heures moins le quart » ?',
        es: '¿Cómo dices « las nueve menos cuarto »?',
      },
      back: 'a quarter to nine',
    },
    {
      id: 's-he-she',
      front: {
        fr: 'Quand le verbe prend-il un -s au présent simple ?',
        es: '¿Cuándo lleva -s el verbo en presente simple?',
      },
      back: {
        fr: 'Avec he et she : she plays.',
        es: 'Con he y she: she plays.',
      },
    },
    {
      id: 'go-do-have',
      front: {
        fr: 'Que deviennent « go », « do » et « have » avec he ou she ?',
        es: '¿En qué se convierten « go », « do » y « have » con he o she?',
      },
      back: 'goes, does, has',
    },
    {
      id: 'what-time-do-you',
      front: {
        fr: 'Comment demandes-tu à quelqu’un à quelle heure il se lève ?',
        es: '¿Cómo le preguntas a alguien a qué hora se levanta?',
      },
      back: 'What time do you get up?',
    },
  ],
}
