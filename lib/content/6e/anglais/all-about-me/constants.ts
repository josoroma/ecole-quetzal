import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_ANGLAIS_ALL_ABOUT_ME: Lesson = {
  slug: 'all-about-me',
  title: {
    fr: "All about me : se présenter et présenter quelqu'un",
    es: 'All about me: presentarte y presentar a alguien',
  },
  summary: {
    fr: "Tu vas dire qui tu es, d'où tu viens et ce que tu as, puis présenter un ami en quelques phrases. Tu sauras aussi épeler ton prénom.",
    es: 'Vas a decir quién eres, de dónde vienes y qué tienes, y después presentar a un amigo en unas frases. También sabrás deletrear tu nombre.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais me présenter en quelques phrases : prénom, âge, pays, nationalité.',
      es: 'Sé presentarme en unas frases: nombre, edad, país, nacionalidad.',
    },
    {
      fr: 'Je sais épeler mon prénom à voix haute.',
      es: 'Sé deletrear mi nombre en voz alta.',
    },
    {
      fr: 'Je sais conjuguer be et have got à toutes les personnes.',
      es: 'Sé conjugar be y have got en todas las personas.',
    },
    {
      fr: 'Je sais poser une question avec be ou have got et donner une réponse courte.',
      es: 'Sé hacer una pregunta con be o have got y dar una respuesta corta.',
    },
    {
      fr: "Je sais présenter quelqu'un d'autre avec he, she, his et her.",
      es: 'Sé presentar a otra persona con he, she, his y her.',
    },
  ],
  programme: ['anglais-college-2025'],
  sections: [
    {
      id: 'hello',
      title: { fr: 'Dire qui tu es', es: 'Decir quién eres' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Amira vient d'arriver dans une nouvelle école, à Glasgow, en Écosse. À la récréation, un garçon s'approche. En quelques questions, chacun connaît le prénom, l'âge et le pays de l'autre.\n\nTu as peut-être déjà rencontré ces phrases en CM2. Cette année, tu apprends à les enchaîner sans t'arrêter.",
            es: 'Amira acaba de llegar a una escuela nueva, en Glasgow, Escocia. En el recreo se le acerca un chico. Con unas pocas preguntas, cada uno conoce el nombre, la edad y el país del otro.\n\nQuizá ya viste estas frases el año pasado. Este año aprendes a decirlas seguidas, sin detenerte.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Amira rencontre Tom', es: 'Amira conoce a Tom' },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Tom',
                text: "Hello! I'm Tom. What's your name?",
                translation: {
                  fr: "Bonjour ! Je suis Tom. Comment tu t'appelles ?",
                  es: '¡Hola! Soy Tom. ¿Cómo te llamas?',
                },
              },
              {
                speaker: 'Amira',
                text: "Hi, Tom. My name's Amira.",
                translation: {
                  fr: "Salut, Tom. Je m'appelle Amira.",
                  es: 'Hola, Tom. Me llamo Amira.',
                },
              },
              {
                speaker: 'Tom',
                text: 'How old are you, Amira?',
                translation: {
                  fr: 'Quel âge as-tu, Amira ?',
                  es: '¿Cuántos años tienes, Amira?',
                },
              },
              {
                speaker: 'Amira',
                text: "I'm eleven. And you?",
                translation: {
                  fr: "J'ai onze ans. Et toi ?",
                  es: 'Tengo once años. ¿Y tú?',
                },
              },
              {
                speaker: 'Tom',
                text: "I'm twelve. Where are you from?",
                translation: {
                  fr: "J'ai douze ans. D'où viens-tu ?",
                  es: 'Tengo doce. ¿De dónde eres?',
                },
              },
              {
                speaker: 'Amira',
                text: "I'm from Morocco. I'm Moroccan.",
                translation: {
                  fr: 'Je viens du Maroc. Je suis marocaine.',
                  es: 'Soy de Marruecos. Soy marroquí.',
                },
              },
              {
                speaker: 'Tom',
                text: "Cool! I'm from Scotland. I'm Scottish.",
                translation: {
                  fr: "Super ! Moi, je viens d'Écosse. Je suis écossais.",
                  es: '¡Qué bien! Yo soy de Escocia. Soy escocés.',
                },
              },
              {
                speaker: 'Amira',
                text: 'Nice to meet you, Tom.',
                translation: {
                  fr: 'Contente de te rencontrer, Tom.',
                  es: 'Encantada de conocerte, Tom.',
                },
              },
              {
                speaker: 'Tom',
                text: 'Nice to meet you too.',
                translation: { fr: 'Moi aussi.', es: 'Igualmente.' },
              },
            ],
          },
          caption: {
            fr: "Écoute chaque réplique et répète-la à voix haute. Ensuite, joue le rôle d'Amira avec tes propres réponses.",
            es: 'Escucha cada réplica y repítela en voz alta. Después, haz el papel de Amira con tus propias respuestas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois questions pour faire connaissance',
            es: 'Tres preguntas para conocerse',
          },
          headers: [
            'Question',
            'Answer',
            { fr: 'En français', es: 'En español' },
          ],
          rows: [
            [
              "What's your name?",
              "My name's Amira. / I'm Amira.",
              {
                fr: "Comment t'appelles-tu ? Je m'appelle Amira.",
                es: '¿Cómo te llamas? Me llamo Amira.',
              },
            ],
            [
              'How old are you?',
              "I'm eleven.",
              {
                fr: "Quel âge as-tu ? J'ai onze ans.",
                es: '¿Cuántos años tienes? Tengo once años.',
              },
            ],
            [
              'Where are you from?',
              "I'm from Morocco. I'm Moroccan.",
              {
                fr: "D'où viens-tu ? Je viens du Maroc. Je suis marocaine.",
                es: '¿De dónde eres? Soy de Marruecos. Soy marroquí.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "En français, on **a** un âge : « J'ai onze ans ». En anglais, on **est** son âge : *I'm eleven.* Les phrases *I have eleven years* et *I've got eleven years* sont fausses.\n\nLe **h** de *hello*, *hi* et *how* s'entend. Souffle un peu d'air, comme pour faire de la buée sur une vitre.",
            es: "En español **tienes** una edad: «Tengo once años». En inglés **eres** tu edad: *I'm eleven.* Las frases *I have eleven years* y *I've got eleven years* son incorrectas.\n\nEn español puedes decir «Soy de Costa Rica» sin «yo». En inglés el sujeto va siempre: *I'm from Costa Rica*, nunca *Am from Costa Rica*.",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-how-old',
            kind: 'choice',
            prompt: {
              fr: 'Tom demande : « How old are you? » Que réponds-tu ?',
              es: 'Tom pregunta: «How old are you?». ¿Qué respondes?',
            },
            options: [
              { id: 'a', text: "I'm eleven." },
              { id: 'b', text: 'I have eleven years.' },
              { id: 'c', text: "I'm fine, thank you." },
              { id: 'd', text: "I'm from France." },
            ],
            answer: 'a',
            hint: {
              fr: "« How old » demande un nombre d'années.",
              es: '«How old» pide un número de años.',
            },
            explanation: {
              fr: "« How old are you? » demande l'âge, et l'âge se dit avec be : « I'm eleven. » La réponse « I'm fine » va avec une autre question : « How are you? »",
              es: "«How old are you?» pregunta la edad, y la edad se dice con be: «I'm eleven.» La respuesta «I'm fine» va con otra pregunta: «How are you?»",
            },
          },
        },
      ],
    },
    {
      id: 'spelling',
      title: { fr: 'Épeler ton prénom', es: 'Deletrear tu nombre' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un prénom venu d'un autre pays est difficile à écrire pour quelqu'un qui l'entend pour la première fois. En classe ou à l'accueil d'un club, on te demandera souvent : *How do you spell it?* (Comment ça s'écrit ?). Tu réponds lettre par lettre.\n\nL'alphabet anglais a les mêmes 26 lettres que le français, mais elles portent d'autres noms. On les retient mieux en les rangeant par son.",
            es: 'Un nombre que viene de otro país es difícil de escribir para quien lo oye por primera vez. En clase o en la recepción de un club te preguntarán a menudo: *How do you spell it?* (¿Cómo se escribe?). Respondes letra por letra.\n\nEl alfabeto inglés tiene 26 letras, las del español sin la ñ, pero se llaman de otra manera. Se recuerdan mejor agrupadas por sonido.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les 26 lettres rangées par son',
            es: 'Las 26 letras agrupadas por sonido',
          },
          headers: [
            {
              fr: 'Le nom de la lettre contient le son de…',
              es: 'El nombre de la letra tiene el sonido de…',
            },
            { fr: 'Lettres', es: 'Letras' },
          ],
          rows: [
            [{ fr: 'name (nom)', es: 'name (nombre)' }, 'A  H  J  K'],
            [{ fr: 'see (voir)', es: 'see (ver)' }, 'B  C  D  E  G  P  T  V'],
            [{ fr: 'ten (dix)', es: 'ten (diez)' }, 'F  L  M  N  S  X  Z'],
            [{ fr: 'five (cinq)', es: 'five (cinco)' }, 'I  Y'],
            [{ fr: 'go (aller)', es: 'go (ir)' }, 'O'],
            [{ fr: 'you (tu, vous)', es: 'you (tú, usted)' }, 'Q  U  W'],
            [{ fr: 'car (voiture)', es: 'car (auto)' }, 'R'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Zed ou zee ?', es: '¿Zed o zee?' },
          body: {
            fr: "La dernière lettre se dit « zed » au Royaume-Uni et « zi » aux États-Unis. Dans le tableau, elle est rangée à la britannique, avec le son de *ten*.\n\nDeux lettres identiques qui se suivent se disent avec *double* : Anna s'épelle *A, double N, A*.",
            es: 'La última letra se dice «zed» en el Reino Unido y «zi» en Estados Unidos. En la tabla está colocada a la británica, con el sonido de *ten*.\n\nDos letras iguales seguidas se dicen con *double*: Anna se deletrea *A, double N, A*.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "Trois voyelles piègent les francophones. **A** se dit « éï », **E** se dit « i », **I** se dit « aï ». Quand quelqu'un épelle « i » en anglais, écris un E.\n\nMême prudence avec **G** (« dji ») et **J** (« djéï ») : ils sonnent à l'envers du français.",
            es: 'Tres vocales confunden a quien habla español. **A** se dice «ei», **E** se dice «i», **I** se dice «ai». Cuando alguien deletrea «i» en inglés, escribe una E.\n\nOtras letras cambian mucho: **G** («yi»), **J** («yei»), **H** («eich») e **Y** («uai»).',
          },
        },
        {
          kind: 'lab',
          title: { fr: "Comment ça s'écrit ?", es: '¿Cómo se escribe?' },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Teacher',
                text: "What's your name?",
                translation: {
                  fr: "Comment t'appelles-tu ?",
                  es: '¿Cómo te llamas?',
                },
              },
              {
                speaker: 'Amira',
                text: "My name's Amira.",
                translation: {
                  fr: "Je m'appelle Amira.",
                  es: 'Me llamo Amira.',
                },
              },
              {
                speaker: 'Teacher',
                text: 'How do you spell it?',
                translation: {
                  fr: "Comment ça s'écrit ?",
                  es: '¿Cómo se escribe?',
                },
              },
              {
                speaker: 'Amira',
                text: 'A, M, I, R, A.',
                translation: 'A, M, I, R, A.',
              },
              {
                speaker: 'Teacher',
                text: "Thank you. And your friend's name?",
                translation: {
                  fr: 'Merci. Et le prénom de ton amie ?',
                  es: 'Gracias. ¿Y el nombre de tu amiga?',
                },
              },
              {
                speaker: 'Amira',
                text: "Her name's Anna. A, double N, A.",
                translation: {
                  fr: "Elle s'appelle Anna. A, deux N, A.",
                  es: 'Se llama Anna. A, doble N, A.',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute bien le nom de chaque lettre, puis répète. Les voyelles A et I ne sonnent pas comme en français.',
            es: 'Escucha bien el nombre de cada letra y repite. Las vocales A e I no suenan como en español.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'À toi de parler', es: 'Te toca hablar' },
          body: {
            fr: "Épelle ton prénom à voix haute devant un adulte, puis celui d'une personne de ta famille. Si personne ne connaît l'alphabet anglais autour de toi, enregistre-toi. Réécoute le lendemain et écris les lettres que tu entends : retrouves-tu le prénom ?",
            es: 'Deletrea tu nombre en voz alta delante de un adulto y después el de alguien de tu familia. Si nadie cerca de ti conoce el alfabeto inglés, grábate. Escucha la grabación al día siguiente y escribe las letras que oyes: ¿te sale el nombre?',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-letter-e',
            kind: 'choice',
            prompt: {
              fr: "Quelqu'un épelle un mot en anglais. Tu entends le son « i » du français. Quelle lettre écris-tu ?",
              es: 'Alguien deletrea una palabra en inglés. Oyes el sonido «i» del español. ¿Qué letra escribes?',
            },
            options: [
              { id: 'e', text: 'E' },
              { id: 'i', text: 'I' },
              { id: 'a', text: 'A' },
              { id: 'y', text: 'Y' },
            ],
            answer: 'e',
            hint: {
              fr: 'Relis la ligne du tableau qui contient le son de « see ».',
              es: 'Vuelve a leer la fila de la tabla que tiene el sonido de «see».',
            },
            explanation: {
              fr: 'La lettre E se dit « i », comme dans « see ». La lettre I se dit « aï », comme dans « five ».',
              es: 'La letra E se dice «i», como en «see». La letra I se dice «ai», como en «five».',
            },
          },
        },
      ],
    },
    {
      id: 'countries',
      title: { fr: 'Pays et nationalités', es: 'Países y nacionalidades' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour dire d'où tu viens, tu as deux phrases. Avec le **pays** : *I'm from Senegal.* Avec la **nationalité** : *I'm Senegalese.* Le pays est un nom, la nationalité est un adjectif.\n\nLa nationalité se forme souvent en ajoutant une terminaison au nom du pays : **-an** ou **-ian**, **-ish**, **-ese**. Quelques-unes ne suivent aucun modèle, comme *French*.",
            es: "Para decir de dónde vienes tienes dos frases. Con el **país**: *I'm from Senegal.* Con la **nacionalidad**: *I'm Senegalese.* El país es un sustantivo y la nacionalidad es un adjetivo.\n\nLa nacionalidad se forma muchas veces añadiendo una terminación al nombre del país: **-an** o **-ian**, **-ish**, **-ese**. Algunas no siguen ningún modelo, como *French*.",
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Douze nationalités', es: 'Doce nacionalidades' },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'French',
                translation: {
                  fr: 'français, française',
                  es: 'francés, francesa',
                },
                picture: '🇫🇷',
              },
              {
                word: 'Spanish',
                translation: {
                  fr: 'espagnol, espagnole',
                  es: 'español, española',
                },
                picture: '🇪🇸',
              },
              {
                word: 'British',
                translation: { fr: 'britannique', es: 'británico, británica' },
                picture: '🇬🇧',
              },
              {
                word: 'Irish',
                translation: {
                  fr: 'irlandais, irlandaise',
                  es: 'irlandés, irlandesa',
                },
                picture: '🇮🇪',
              },
              {
                word: 'American',
                translation: {
                  fr: 'américain, américaine',
                  es: 'estadounidense',
                },
                picture: '🇺🇸',
              },
              {
                word: 'Canadian',
                translation: { fr: 'canadien, canadienne', es: 'canadiense' },
                picture: '🇨🇦',
              },
              {
                word: 'Australian',
                translation: {
                  fr: 'australien, australienne',
                  es: 'australiano, australiana',
                },
                picture: '🇦🇺',
              },
              {
                word: 'Mexican',
                translation: {
                  fr: 'mexicain, mexicaine',
                  es: 'mexicano, mexicana',
                },
                picture: '🇲🇽',
              },
              {
                word: 'Costa Rican',
                translation: {
                  fr: 'costaricien, costaricienne',
                  es: 'costarricense',
                },
                picture: '🇨🇷',
              },
              {
                word: 'Moroccan',
                translation: { fr: 'marocain, marocaine', es: 'marroquí' },
                picture: '🇲🇦',
              },
              {
                word: 'Senegalese',
                translation: {
                  fr: 'sénégalais, sénégalaise',
                  es: 'senegalés, senegalesa',
                },
                picture: '🇸🇳',
              },
              {
                word: 'Vietnamese',
                translation: {
                  fr: 'vietnamien, vietnamienne',
                  es: 'vietnamita',
                },
                picture: '🇻🇳',
              },
            ],
          },
          caption: {
            fr: 'Dis chaque nationalité à voix haute. Le drapeau te rappelle le pays.',
            es: 'Di cada nacionalidad en voz alta. La bandera te recuerda el país.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Du pays à la nationalité',
            es: 'Del país a la nacionalidad',
          },
          headers: [
            { fr: 'Terminaison', es: 'Terminación' },
            { fr: 'Pays → nationalité', es: 'País → nacionalidad' },
          ],
          rows: [
            [
              '-an, -ian',
              'Mexico → Mexican, Morocco → Moroccan, Costa Rica → Costa Rican, Canada → Canadian',
            ],
            [
              '-ish',
              'Spain → Spanish, Ireland → Irish, Scotland → Scottish, England → English',
            ],
            [
              '-ese',
              'Senegal → Senegalese, Vietnam → Vietnamese, Japan → Japanese',
            ],
            [
              { fr: 'à part', es: 'aparte' },
              'France → French, Wales → Welsh, the United Kingdom → British, the United States → American',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "« Elle est française », « je parle espagnol » : pas de majuscule en français. En anglais, la nationalité et la langue prennent **toujours** une majuscule : *She's French. I speak Spanish.*\n\nL'adjectif ne change jamais. *He's French*, *she's French*, *they're French* : ni féminin ni pluriel.",
            es: "«Ella es mexicana», «hablo francés»: sin mayúscula en español. En inglés la nacionalidad y el idioma llevan **siempre** mayúscula: *She's Mexican. I speak French.*\n\nEl adjetivo no cambia nunca: *He's Mexican*, *she's Mexican*, *they're Mexican*. Y en *Spain*, *Spanish* o *Scotland* no se pone una «e» delante de la s: no es «Espain».",
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Quatre pays dans un seul royaume',
            es: 'Cuatro países en un solo reino',
          },
          body: {
            fr: "Tom dit *I'm Scottish*, pas *I'm English*. Le Royaume-Uni (*the United Kingdom*, ou *the UK*) réunit quatre pays : l'Angleterre (*England*), l'Écosse (*Scotland*), le pays de Galles (*Wales*) et l'Irlande du Nord (*Northern Ireland*). *English* ne désigne que ce qui vient d'Angleterre. Pour le royaume entier, le mot est *British*.\n\nChaque pays a sa capitale : Londres, Édimbourg, Cardiff et Belfast.",
            es: "Tom dice *I'm Scottish*, no *I'm English*. El Reino Unido (*the United Kingdom* o *the UK*) reúne cuatro países: Inglaterra (*England*), Escocia (*Scotland*), Gales (*Wales*) e Irlanda del Norte (*Northern Ireland*). *English* solo se usa para lo que viene de Inglaterra. Para todo el reino, la palabra es *British*.\n\nCada país tiene su capital: Londres, Edimburgo, Cardiff y Belfast.",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-spanish',
            kind: 'choice',
            prompt: {
              fr: "Sofia vient d'Espagne. Quelle phrase est correcte ?",
              es: 'Sofia viene de España. ¿Qué frase es correcta?',
            },
            options: [
              { id: 'a', text: 'She is Spanish.' },
              { id: 'b', text: 'She is spanish.' },
              { id: 'c', text: 'She is Spain.' },
              { id: 'd', text: 'She is from Spanish.' },
            ],
            answer: 'a',
            hint: {
              fr: 'Vérifie deux choses : le mot choisi (pays ou nationalité) et sa première lettre.',
              es: 'Revisa dos cosas: la palabra elegida (país o nacionalidad) y su primera letra.',
            },
            explanation: {
              fr: '« Spanish » est la nationalité, avec une majuscule. « Spain » est le pays : on dirait « She is from Spain ».',
              es: '«Spanish» es la nacionalidad, con mayúscula. «Spain» es el país: se diría «She is from Spain».',
            },
          },
        },
      ],
    },
    {
      id: 'be',
      title: {
        fr: 'Le verbe be à toutes les personnes',
        es: 'El verbo be en todas las personas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Dans *I'm Tom*, *you're eleven*, *she's Moroccan*, le verbe est le même : **be** (être). Il a trois formes au présent : **am** avec *I*, **is** avec *he*, *she* et *it*, **are** avec tout le reste.\n\nÀ l'oral, on colle presque toujours le verbe au pronom : *I am* devient *I'm*, *she is* devient *she's*. L'apostrophe remplace la lettre qui disparaît.",
            es: "En *I'm Tom*, *you're eleven*, *she's Moroccan*, el verbo es el mismo: **be** (ser o estar). Tiene tres formas en presente: **am** con *I*, **is** con *he*, *she* e *it*, **are** con todo lo demás.\n\nAl hablar, casi siempre se pega el verbo al pronombre: *I am* se vuelve *I'm*, *she is* se vuelve *she's*. El apóstrofo ocupa el lugar de la letra que desaparece.",
          },
        },
        {
          kind: 'visual',
          title: { fr: 'be au présent', es: 'be en presente' },
          visual: {
            kind: 'conjugation',
            verb: 'be',
            tense: { fr: 'présent', es: 'presente' },
            forms: [
              { pronoun: 'I', stem: '', ending: 'am' },
              { pronoun: 'you', stem: '', ending: 'are' },
              { pronoun: 'he', stem: '', ending: 'is' },
              { pronoun: 'she', stem: '', ending: 'is' },
              { pronoun: 'it', stem: '', ending: 'is' },
              { pronoun: 'we', stem: '', ending: 'are' },
              { pronoun: 'they', stem: '', ending: 'are' },
            ],
          },
          caption: {
            fr: '« You » sert pour une personne ou pour plusieurs : la forme est toujours « are ».',
            es: '«You» sirve para una persona o para varias: la forma es siempre «are».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'be : forme complète, forme courte, négation, question',
            es: 'be: forma completa, forma corta, negación, pregunta',
          },
          headers: [
            { fr: 'Forme complète', es: 'Forma completa' },
            { fr: 'Forme courte', es: 'Forma corta' },
            { fr: 'Négation', es: 'Negación' },
            { fr: 'Question', es: 'Pregunta' },
          ],
          rows: [
            ['I am', "I'm", "I'm not", 'Am I…?'],
            ['you are', "you're", "you aren't", 'Are you…?'],
            ['she is', "she's", "she isn't", 'Is she…?'],
            ['we are', "we're", "we aren't", 'Are we…?'],
            ['they are', "they're", "they aren't", 'Are they…?'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Pour poser une question, le verbe passe **devant** le sujet : *She is Irish.* devient *Is she Irish?* On répond avec le pronom et le verbe : *Yes, she is.* ou *No, she isn't.* C'est la **réponse courte**.\n\nDans une réponse courte positive, on garde la forme complète : *Yes, I am*, jamais *Yes, I'm*.",
            es: "Para hacer una pregunta, el verbo pasa **delante** del sujeto: *She is Irish.* se vuelve *Is she Irish?* Se responde con el pronombre y el verbo: *Yes, she is.* o *No, she isn't.* Es la **respuesta corta**.\n\nEn una respuesta corta positiva se conserva la forma completa: *Yes, I am*, nunca *Yes, I'm*.",
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "En français, il suffit de monter la voix : « Tu es français ? ». En anglais, la question se construit : *Are you French?* Le verbe d'abord, le sujet ensuite.\n\n« Il » et « elle » servent aussi pour les objets en français : « Où est ma trousse ? Elle est sur la table. » En anglais, un objet se dit **it** : *Where's my pencil case? It's on the table.*",
            es: "En español el verbo basta: «Es mi amigo», «¿Eres de México?». En inglés el sujeto va siempre: *He is my friend*, *Are you from Mexico?* Decir *Is my friend* es un error.\n\n**Be** traduce a la vez **ser** y **estar**: *I'm Mexican* (soy mexicano), *I'm at school* (estoy en la escuela).",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-be',
            kind: 'cloze',
            prompt: {
              fr: 'Complète avec la bonne forme de be.',
              es: 'Completa con la forma correcta de be.',
            },
            text: 'Amira {1} from Morocco. Tom and Amira {2} in Glasgow. {3} you Scottish, Tom? Yes, I {4}.',
            gaps: [
              { id: '1', options: ['am', 'is', 'are'], answer: 1 },
              { id: '2', options: ['am', 'is', 'are'], answer: 2 },
              { id: '3', options: ['Am', 'Is', 'Are'], answer: 2 },
              { id: '4', options: ['am', 'is', 'are'], answer: 0 },
            ],
            hint: {
              fr: 'Cherche le sujet de chaque verbe : une personne, plusieurs, ou I ?',
              es: 'Busca el sujeto de cada verbo: ¿una persona, varias o I?',
            },
            explanation: {
              fr: '« Amira » est une seule personne : is. « Tom and Amira » sont deux : are. Avec « you » : are, placé devant le sujet dans la question. Avec « I » : am.',
              es: '«Amira» es una sola persona: is. «Tom and Amira» son dos: are. Con «you»: are, que va delante del sujeto en la pregunta. Con «I»: am.',
            },
          },
        },
      ],
    },
    {
      id: 'have-got',
      title: {
        fr: 'Dire ce que tu as avec have got',
        es: 'Decir lo que tienes con have got',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un frère, deux sœurs, un chien, un vélo : pour dire ce que tu **as**, l'anglais britannique utilise **have got**. *I've got a brother. We've got a dog.* Avec *he*, *she* et *it*, *have* devient **has** : *She's got two sisters.*\n\nLa négation se met sur *have* : *I haven't got a bike. He hasn't got a pet* (un animal de compagnie). Dans une question, *have* ou *has* passe devant le sujet : *Have you got a pet?* On répond *Yes, I have.* ou *No, I haven't.*",
            es: "Un hermano, dos hermanas, un perro, una bicicleta: para decir lo que **tienes**, el inglés británico usa **have got**. *I've got a brother. We've got a dog.* Con *he*, *she* e *it*, *have* se vuelve **has**: *She's got two sisters.*\n\nLa negación va en *have*: *I haven't got a bike. He hasn't got a pet* (una mascota). En una pregunta, *have* o *has* pasa delante del sujeto: *Have you got a pet?* Se responde *Yes, I have.* o *No, I haven't.*",
          },
        },
        {
          kind: 'visual',
          title: { fr: 'have got au présent', es: 'have got en presente' },
          visual: {
            kind: 'conjugation',
            verb: 'have got',
            tense: { fr: 'présent', es: 'presente' },
            forms: [
              { pronoun: 'I', stem: 'have got', ending: '' },
              { pronoun: 'you', stem: 'have got', ending: '' },
              { pronoun: 'he', stem: '', ending: 'has got' },
              { pronoun: 'she', stem: '', ending: 'has got' },
              { pronoun: 'it', stem: '', ending: 'has got' },
              { pronoun: 'we', stem: 'have got', ending: '' },
              { pronoun: 'they', stem: 'have got', ending: '' },
            ],
          },
          caption: {
            fr: 'Une seule forme change : « has got » avec he, she et it.',
            es: 'Solo cambia una forma: «has got» con he, she e it.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'have got : forme courte, négation, question',
            es: 'have got: forma corta, negación, pregunta',
          },
          headers: [
            { fr: 'Forme courte', es: 'Forma corta' },
            { fr: 'Négation', es: 'Negación' },
            { fr: 'Question', es: 'Pregunta' },
          ],
          rows: [
            ["I've got", "I haven't got", 'Have I got…?'],
            ["you've got", "you haven't got", 'Have you got…?'],
            ["she's got", "she hasn't got", 'Has she got…?'],
            ["we've got", "we haven't got", 'Have we got…?'],
            ["they've got", "they haven't got", 'Have they got…?'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: "Deux verbes derrière 's",
            es: "Dos verbos detrás de 's",
          },
          body: {
            fr: "*He's* peut cacher deux verbes. Dans *He's twelve*, c'est **is** : il a douze ans. Dans *He's got a dog*, c'est **has** : il a un chien. Le mot *got*, juste après, te dit que c'est *has*.",
            es: "*He's* puede esconder dos verbos. En *He's twelve* es **is**: tiene doce años. En *He's got a dog* es **has**: tiene un perro. La palabra *got*, justo después, te dice que es *has*.",
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Et aux États-Unis ?', es: '¿Y en Estados Unidos?' },
          body: {
            fr: 'Les Américains disent plus souvent *I have a brother* et *Do you have a brother?* Les deux façons de parler sont comprises partout. Ce cours commence par la forme britannique.',
            es: 'Los estadounidenses dicen más a menudo *I have a brother* y *Do you have a brother?* Las dos maneras se entienden en todas partes. Este curso empieza por la forma británica.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'En français, « son » ou « sa » dépend du nom qui suit : **son** frère, **sa** sœur. En anglais, on regarde le **possesseur** : *his* si c’est un garçon, *her* si c’est une fille.\n\nTom → *his brother*, *his sister*. Amira → *her brother*, *her sister*.',
            es: 'En español «su» sirve para todo: su hermano (de él), su hermano (de ella). En inglés hay que elegir según el **dueño**: *his* si es un chico, *her* si es una chica.\n\nTom → *his brother*, *his sister*. Amira → *her brother*, *her sister*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-her-name',
            kind: 'choice',
            prompt: {
              fr: "Tom a une sœur. Elle s'appelle Isla. Quelle paire de phrases est correcte ?",
              es: 'Tom tiene una hermana. Se llama Isla. ¿Qué par de frases es correcto?',
            },
            options: [
              { id: 'a', text: "Tom's got a sister. Her name is Isla." },
              { id: 'b', text: "Tom's got a sister. His name is Isla." },
              { id: 'c', text: 'Tom have got a sister. Her name is Isla.' },
              { id: 'd', text: 'Tom is got a sister. His name is Isla.' },
            ],
            answer: 'a',
            hint: {
              fr: 'À qui appartient le prénom Isla : à Tom ou à sa sœur ?',
              es: '¿De quién es el nombre Isla: de Tom o de su hermana?',
            },
            explanation: {
              fr: "Tom est une seule personne : has got, ou 's got. Le prénom Isla est celui de la sœur, une fille : her name.",
              es: "Tom es una sola persona: has got, o 's got. El nombre Isla es el de la hermana, una chica: her name.",
            },
          },
        },
      ],
    },
    {
      id: 'someone-else',
      title: {
        fr: "Présenter quelqu'un d'autre",
        es: 'Presentar a otra persona',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour présenter un ami, tu commences par *This is…* (Voici…). Tu donnes ensuite les mêmes informations que pour toi, avec *he* ou *she* : le prénom, l'âge, le pays, ce qu'il ou elle a.\n\nAmira montre une photo à Tom. Écoute ses réponses.",
            es: 'Para presentar a un amigo empiezas por *This is…* (Este es…, Esta es…). Después das la misma información que para ti, con *he* o *she*: el nombre, la edad, el país, lo que tiene.\n\nAmira le enseña una foto a Tom. Escucha sus respuestas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Amira présente Lucía',
            es: 'Amira presenta a Lucía',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Amira',
                text: 'Look at this photo. This is my friend Lucía.',
                translation: {
                  fr: 'Regarde cette photo. Voici mon amie Lucía.',
                  es: 'Mira esta foto. Esta es mi amiga Lucía.',
                },
              },
              {
                speaker: 'Tom',
                text: 'Is she Moroccan too?',
                translation: {
                  fr: 'Elle est marocaine aussi ?',
                  es: '¿También es marroquí?',
                },
              },
              {
                speaker: 'Amira',
                text: "No, she isn't. She's from Costa Rica.",
                translation: {
                  fr: 'Non. Elle vient du Costa Rica.',
                  es: 'No. Es de Costa Rica.',
                },
              },
              {
                speaker: 'Tom',
                text: 'How old is she?',
                translation: {
                  fr: 'Quel âge a-t-elle ?',
                  es: '¿Cuántos años tiene?',
                },
              },
              {
                speaker: 'Amira',
                text: "She's eleven, like me.",
                translation: {
                  fr: 'Elle a onze ans, comme moi.',
                  es: 'Tiene once años, como yo.',
                },
              },
              {
                speaker: 'Tom',
                text: 'Has she got brothers and sisters?',
                translation: {
                  fr: "Est-ce qu'elle a des frères et sœurs ?",
                  es: '¿Tiene hermanos?',
                },
              },
              {
                speaker: 'Amira',
                text: "Yes, she has. She's got two brothers.",
                translation: {
                  fr: 'Oui. Elle a deux frères.',
                  es: 'Sí. Tiene dos hermanos.',
                },
              },
              {
                speaker: 'Tom',
                text: 'And has she got a pet?',
                translation: {
                  fr: "Et est-ce qu'elle a un animal ?",
                  es: '¿Y tiene una mascota?',
                },
              },
              {
                speaker: 'Amira',
                text: 'Yes, a dog. His name is Coco.',
                translation: {
                  fr: "Oui, un chien. Il s'appelle Coco.",
                  es: 'Sí, un perro. Se llama Coco.',
                },
              },
            ],
          },
          caption: {
            fr: 'Repère les deux réponses courtes d’Amira, puis rejoue la scène avec la photo d’une personne que tu connais.',
            es: 'Busca las dos respuestas cortas de Amira y después representa la escena con la foto de alguien que conoces.',
          },
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'A message from Lucía',
          paragraphs: [
            "Hello! My name's Lucía. I'm eleven and I'm from Costa Rica. I'm Costa Rican. I live in San José with my family.",
            "I've got two brothers. Their names are Diego and Mateo. I haven't got a sister. We've got a dog. His name is Coco and he's very funny.",
            "My best friend is Kenji. He's from Japan, but he lives in San José too. He's twelve. He's got a sister. Her name is Hana.",
            'And you? Where are you from? Have you got brothers and sisters?',
          ],
          glossary: [
            { word: 'I live', meaning: { fr: "j'habite", es: 'vivo' } },
            {
              word: 'their',
              meaning: { fr: 'leur, leurs', es: 'su, sus (de ellos)' },
            },
            { word: 'funny', meaning: { fr: 'drôle', es: 'gracioso' } },
            {
              word: 'best friend',
              meaning: {
                fr: 'meilleur ami, meilleure amie',
                es: 'mejor amigo, mejor amiga',
              },
            },
            { word: 'but', meaning: { fr: 'mais', es: 'pero' } },
            { word: 'too', meaning: { fr: 'aussi', es: 'también' } },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-hana',
            kind: 'choice',
            prompt: {
              fr: 'Dans le message de Lucía, qui est Hana ?',
              es: 'En el mensaje de Lucía, ¿quién es Hana?',
            },
            options: [
              {
                id: 'a',
                text: { fr: 'la sœur de Kenji', es: 'la hermana de Kenji' },
              },
              {
                id: 'b',
                text: { fr: 'la sœur de Lucía', es: 'la hermana de Lucía' },
              },
              {
                id: 'c',
                text: { fr: 'le chien de Lucía', es: 'el perro de Lucía' },
              },
              {
                id: 'd',
                text: { fr: 'une amie de Diego', es: 'una amiga de Diego' },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Retrouve la phrase « Her name is Hana » et lis celle qui la précède.',
              es: 'Busca la frase «Her name is Hana» y lee la anterior.',
            },
            explanation: {
              fr: "« He's got a sister. Her name is Hana. » : « he » est Kenji, donc Hana est la sœur de Kenji. Lucía écrit « I haven't got a sister ».",
              es: "«He's got a sister. Her name is Hana.»: «he» es Kenji, así que Hana es la hermana de Kenji. Lucía escribe «I haven't got a sister».",
            },
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'À toi de parler', es: 'Te toca hablar' },
          body: {
            fr: "Choisis la photo d'un ami ou de quelqu'un de ta famille. Montre-la à un adulte et présente la personne en anglais, à voix haute, en cinq phrases : *This is… He's / She's… (âge). He's / She's from… He's / She's got… His / Her name is…*",
            es: "Elige la foto de un amigo o de alguien de tu familia. Enséñasela a un adulto y presenta a la persona en inglés, en voz alta, con cinco frases: *This is… He's / She's… (edad). He's / She's from… He's / She's got… His / Her name is…*",
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: "À toi d'écrire", es: 'Te toca escribir' },
          body: {
            fr: 'Réponds à Lucía dans ton cahier. Écris six phrases : ton prénom, ton âge, ton pays, ta nationalité, ce que tu as (frères, sœurs, animal), puis une question pour elle.\n\nRelis-toi avec deux questions. Chaque phrase a-t-elle un sujet ? Chaque nationalité a-t-elle sa majuscule ?',
            es: 'Respóndele a Lucía en tu cuaderno. Escribe seis frases: tu nombre, tu edad, tu país, tu nacionalidad, lo que tienes (hermanos, hermanas, mascota) y una pregunta para ella.\n\nRevisa tu texto con dos preguntas. ¿Cada frase tiene sujeto? ¿Cada nacionalidad lleva mayúscula?',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "On se présente avec **be** : *I'm Amira. I'm eleven. I'm from Morocco. I'm Moroccan.* L'âge se dit avec *be*, jamais avec *have*.",
      es: "Uno se presenta con **be**: *I'm Amira. I'm eleven. I'm from Morocco. I'm Moroccan.* La edad se dice con *be*, nunca con *have*.",
    },
    {
      fr: '**be** a trois formes au présent : *am* (I), *is* (he, she, it), *are* (you, we, they). **have got** devient *has got* avec he, she, it.',
      es: '**be** tiene tres formas en presente: *am* (I), *is* (he, she, it), *are* (you, we, they). **have got** se vuelve *has got* con he, she, it.',
    },
    {
      fr: "Dans une question, le verbe passe devant le sujet : *Are you…? Has she got…?* On répond par une réponse courte : *Yes, I am. No, she hasn't.*",
      es: "En una pregunta, el verbo pasa delante del sujeto: *Are you…? Has she got…?* Se responde con una respuesta corta: *Yes, I am. No, she hasn't.*",
    },
    {
      fr: '*his* = à lui, *her* = à elle : on regarde le possesseur, pas le nom qui suit.',
      es: '*his* = de él, *her* = de ella: se mira al dueño, no a la palabra que sigue.',
    },
    {
      fr: 'Les pays, les nationalités et les langues prennent une majuscule : *Spain*, *Spanish*.',
      es: 'Los países, las nacionalidades y los idiomas llevan mayúscula: *Spain*, *Spanish*.',
    },
  ],
  terms: [
    {
      term: 'be',
      definition: {
        fr: 'Le verbe être. Au présent : am, is, are.',
        es: 'El verbo ser o estar. En presente: am, is, are.',
      },
    },
    {
      term: 'have got',
      definition: {
        fr: 'Avoir, posséder. Avec he, she, it : has got.',
        es: 'Tener. Con he, she, it: has got.',
      },
    },
    {
      term: {
        fr: 'forme courte (short form)',
        es: 'forma corta (short form)',
      },
      definition: {
        fr: "Le pronom et le verbe collés avec une apostrophe : I'm, she's, we've.",
        es: "El pronombre y el verbo pegados con un apóstrofo: I'm, she's, we've.",
      },
    },
    {
      term: {
        fr: 'réponse courte (short answer)',
        es: 'respuesta corta (short answer)',
      },
      definition: {
        fr: "Yes ou No, suivi du pronom et du verbe : Yes, I am. No, he hasn't.",
        es: "Yes o No, seguido del pronombre y del verbo: Yes, I am. No, he hasn't.",
      },
    },
    {
      term: 'his / her',
      definition: {
        fr: "Son, sa, ses : his si le possesseur est un garçon, her si c'est une fille.",
        es: 'Su, sus: his si el dueño es un chico, her si es una chica.',
      },
    },
    {
      term: 'to spell',
      definition: {
        fr: "Épeler : dire une par une les lettres d'un mot.",
        es: 'Deletrear: decir una por una las letras de una palabra.',
      },
    },
  ],
  practice: [
    {
      id: 'match-questions',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque question à sa réponse.',
        es: 'Une cada pregunta con su respuesta.',
      },
      pairs: [
        { id: 'name', left: "What's your name?", right: "My name's Linh." },
        { id: 'age', left: 'How old are you?', right: "I'm ten." },
        { id: 'from', left: 'Where are you from?', right: "I'm from Vietnam." },
        {
          id: 'pet',
          left: 'Have you got a pet?',
          right: "Yes, I have. I've got a cat.",
        },
        { id: 'spell', left: 'How do you spell it?', right: 'L, I, N, H.' },
      ],
      hint: {
        fr: 'Repère le début de chaque question : what, how old, where, have you got.',
        es: 'Fíjate en el principio de cada pregunta: what, how old, where, have you got.',
      },
      explanation: {
        fr: '« What » demande le prénom, « How old » l’âge, « Where… from » le pays. « Have you got…? » appelle une réponse courte avec have. « How do you spell it? » appelle des lettres.',
        es: '«What» pregunta el nombre, «How old» la edad, «Where… from» el país. «Have you got…?» pide una respuesta corta con have. «How do you spell it?» pide letras.',
      },
    },
    {
      id: 'classify-country-nationality',
      kind: 'classify',
      prompt: {
        fr: 'Pays ou nationalité ? Range chaque mot.',
        es: '¿País o nacionalidad? Coloca cada palabra.',
      },
      categories: [
        { id: 'country', label: { fr: 'Pays', es: 'País' } },
        { id: 'nationality', label: { fr: 'Nationalité', es: 'Nacionalidad' } },
      ],
      items: [
        { id: 'w1', text: 'Spain', category: 'country' },
        { id: 'w2', text: 'Spanish', category: 'nationality' },
        { id: 'w3', text: 'Irish', category: 'nationality' },
        { id: 'w4', text: 'Ireland', category: 'country' },
        { id: 'w5', text: 'Senegal', category: 'country' },
        { id: 'w6', text: 'Senegalese', category: 'nationality' },
        { id: 'w7', text: 'Canadian', category: 'nationality' },
        { id: 'w8', text: 'Canada', category: 'country' },
      ],
      hint: {
        fr: 'Essaie chaque mot dans « I’m from… » puis dans « I’m… ».',
        es: 'Prueba cada palabra en «I’m from…» y después en «I’m…».',
      },
      explanation: {
        fr: 'Après « I’m from », on met le pays : Spain, Ireland, Senegal, Canada. Après « I’m », on met la nationalité : Spanish, Irish, Senegalese, Canadian.',
        es: 'Después de «I’m from» va el país: Spain, Ireland, Senegal, Canada. Después de «I’m» va la nacionalidad: Spanish, Irish, Senegalese, Canadian.',
      },
    },
    {
      id: 'cloze-be',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec am, is ou are.',
        es: 'Completa con am, is o are.',
      },
      text: 'Hello! I {1} Sofia. My brother {2} nine. We {3} from Spain.',
      gaps: [
        { id: '1', options: ['am', 'is', 'are'], answer: 0 },
        { id: '2', options: ['am', 'is', 'are'], answer: 1 },
        { id: '3', options: ['am', 'is', 'are'], answer: 2 },
      ],
      hint: {
        fr: 'Regarde le sujet : I, une seule personne, ou plusieurs ?',
        es: 'Mira el sujeto: ¿I, una sola persona o varias?',
      },
      explanation: {
        fr: '« I am », « my brother is » (une seule personne, comme he), « we are ».',
        es: '«I am», «my brother is» (una sola persona, como he), «we are».',
      },
    },
    {
      id: 'choice-age',
      kind: 'choice',
      prompt: {
        fr: "Comment dit-on « J'ai onze ans » en anglais ?",
        es: '¿Cómo se dice «Tengo once años» en inglés?',
      },
      options: [
        { id: 'a', text: "I'm eleven." },
        { id: 'b', text: 'I have eleven years.' },
        { id: 'c', text: "I've got eleven years." },
        { id: 'd', text: "I'm eleven years." },
      ],
      answer: 'a',
      hint: {
        fr: "Quel verbe l'anglais emploie-t-il pour l'âge : be ou have ?",
        es: '¿Qué verbo usa el inglés para la edad: be o have?',
      },
      explanation: {
        fr: "L'âge se dit avec be : « I'm eleven. » La forme longue est « I'm eleven years old », avec « old » à la fin.",
        es: "La edad se dice con be: «I'm eleven.» La forma larga es «I'm eleven years old», con «old» al final.",
      },
    },
    {
      id: 'cloze-have-got',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne forme de have.',
        es: 'Completa con la forma correcta de have.',
      },
      text: 'I {1} got two sisters. My friend Tom {2} got a brother. He {3} got a pet.',
      gaps: [
        { id: '1', options: ['have', 'has'], answer: 0 },
        { id: '2', options: ['have', 'has'], answer: 1 },
        { id: '3', options: ["haven't", "hasn't"], answer: 1 },
      ],
      hint: {
        fr: 'Avec he, she, it ou un prénom, have change de forme.',
        es: 'Con he, she, it o un nombre, have cambia de forma.',
      },
      explanation: {
        fr: "« I have got ». « My friend Tom » est une seule personne : « has got ». À la forme négative, avec he : « hasn't got ».",
        es: "«I have got». «My friend Tom» es una sola persona: «has got». En negativo, con he: «hasn't got».",
      },
    },
    {
      id: 'order-question',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour poser une question.",
        es: 'Ordena las palabras para hacer una pregunta.',
      },
      items: [
        { id: 'a', text: 'Has' },
        { id: 'b', text: 'your friend' },
        { id: 'c', text: 'got' },
        { id: 'd', text: 'a bike' },
        { id: 'e', text: '?' },
      ],
      hint: {
        fr: 'Dans une question, has passe devant le sujet.',
        es: 'En una pregunta, has pasa delante del sujeto.',
      },
      explanation: {
        fr: '« Has your friend got a bike? » Le verbe has vient en premier, puis le sujet « your friend », puis got.',
        es: '«Has your friend got a bike?» El verbo has va primero, luego el sujeto «your friend» y luego got.',
      },
    },
    {
      id: 'choice-short-answer',
      kind: 'choice',
      prompt: {
        fr: 'Choisis la réponse courte correcte à « Are you from Canada? ».',
        es: 'Elige la respuesta corta correcta a «Are you from Canada?».',
      },
      options: [
        { id: 'a', text: "No, I'm not." },
        { id: 'b', text: "No, I aren't." },
        { id: 'c', text: "No, I haven't." },
        { id: 'd', text: 'No, I not.' },
      ],
      answer: 'a',
      hint: {
        fr: 'La réponse reprend le verbe de la question, à la bonne personne.',
        es: 'La respuesta repite el verbo de la pregunta, en la persona correcta.',
      },
      explanation: {
        fr: "La question est posée avec be. Avec I, be donne am : « No, I'm not. » La réponse « No, I haven't » va avec une question en « Have you got…? ».",
        es: "La pregunta se hace con be. Con I, be da am: «No, I'm not.» La respuesta «No, I haven't» va con una pregunta con «Have you got…?».",
      },
    },
    {
      id: 'cloze-his-her',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec his ou her.',
        es: 'Completa con his o her.',
      },
      text: 'This is Amira and this is {1} brother. This is Tom and this is {2} sister.',
      gaps: [
        { id: '1', options: ['his', 'her'], answer: 1 },
        { id: '2', options: ['his', 'her'], answer: 0 },
      ],
      hint: {
        fr: 'Regarde à qui appartient le frère ou la sœur : à une fille ou à un garçon ?',
        es: 'Mira de quién es el hermano o la hermana: ¿de una chica o de un chico?',
      },
      explanation: {
        fr: 'Le frère est celui d’Amira, une fille : her brother. La sœur est celle de Tom, un garçon : his sister.',
        es: 'El hermano es de Amira, una chica: her brother. La hermana es de Tom, un chico: his sister.',
      },
    },
    {
      id: 'tf-apostrophe-s',
      kind: 'truefalse',
      prompt: {
        fr: "Dans « She's got a parrot », 's remplace « is ».",
        es: "En «She's got a parrot», 's reemplaza a «is».",
      },
      answer: false,
      hint: {
        fr: "Regarde le mot qui suit 's.",
        es: "Mira la palabra que sigue a 's.",
      },
      explanation: {
        fr: "Faux. Devant « got », 's remplace « has » : She has got a parrot (elle a un perroquet).",
        es: "Falso. Delante de «got», 's reemplaza a «has»: She has got a parrot (tiene un loro).",
      },
    },
    {
      id: 'input-letter',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: "Quelle lettre de l'alphabet anglais se prononce comme le mot « eye » (œil) ?",
        es: '¿Qué letra del alfabeto inglés se pronuncia como la palabra «eye» (ojo)?',
      },
      answers: ['I'],
      hint: {
        fr: 'Pense au pronom que tu emploies pour parler de toi.',
        es: 'Piensa en el pronombre que usas para hablar de ti.',
      },
      explanation: {
        fr: 'La lettre I se dit « aï », comme le mot « eye » et comme le pronom « I ».',
        es: 'La letra I se dice «ai», como la palabra «eye» y como el pronombre «I».',
      },
    },
    {
      id: 'input-nationality',
      kind: 'input',
      mode: 'exact',
      prompt: {
        fr: 'Traduis en anglais, avec les majuscules : « Elle est mexicaine. »',
        es: 'Traduce al inglés, con las mayúsculas: «Ella es mexicana.»',
      },
      answers: [
        'She is Mexican.',
        "She's Mexican.",
        'She is Mexican',
        "She's Mexican",
      ],
      hint: {
        fr: 'Un sujet, le verbe be, puis la nationalité.',
        es: 'Un sujeto, el verbo be y después la nacionalidad.',
      },
      explanation: {
        fr: "« She is Mexican. » ou « She's Mexican. » La nationalité prend une majuscule et ne se met pas au féminin.",
        es: "«She is Mexican.» o «She's Mexican.» La nacionalidad lleva mayúscula y no cambia en femenino.",
      },
    },
    {
      id: 'multi-profile',
      kind: 'multi',
      prompt: {
        fr: "Lis la fiche : « This is Kenji. He's twelve. He's from Japan. He's got a sister, but he hasn't got a pet. » Quelles phrases sont vraies ?",
        es: "Lee la ficha: «This is Kenji. He's twelve. He's from Japan. He's got a sister, but he hasn't got a pet.» ¿Qué frases son verdaderas?",
      },
      options: [
        { id: 'a', text: 'Kenji is Japanese.' },
        { id: 'b', text: 'He has got a sister.' },
        { id: 'c', text: 'He is eleven.' },
        { id: 'd', text: 'He has got a dog.' },
      ],
      answers: ['a', 'b'],
      hint: {
        fr: 'Compare chaque phrase avec la fiche, et cherche la négation.',
        es: 'Compara cada frase con la ficha y busca la negación.',
      },
      explanation: {
        fr: "Kenji vient du Japon : il est Japanese. « He's got a sister » : il a une sœur. Il a douze ans, pas onze, et « he hasn't got a pet » : il n'a pas d'animal.",
        es: "Kenji es de Japón: es Japanese. «He's got a sister»: tiene una hermana. Tiene doce años, no once, y «he hasn't got a pet»: no tiene mascota.",
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-where-from',
      kind: 'choice',
      prompt: {
        fr: 'Quelle réponse va avec la question « Where are you from? » ?',
        es: '¿Qué respuesta corresponde a la pregunta «Where are you from?»?',
      },
      options: [
        { id: 'a', text: "I'm from Vietnam." },
        { id: 'b', text: "I'm Vietnam." },
        { id: 'c', text: "I'm eleven." },
        { id: 'd', text: 'I from Vietnam.' },
      ],
      answer: 'a',
      explanation: {
        fr: "« Where… from » demande le pays. On répond « I'm from » suivi du pays. Il faut le verbe be et le mot from.",
        es: "«Where… from» pregunta el país. Se responde «I'm from» seguido del país. Hacen falta el verbo be y la palabra from.",
      },
    },
    {
      id: 'quiz-be',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec am, is ou are.',
        es: 'Completa con am, is o are.',
      },
      text: 'Tom and I {1} friends. He {2} Scottish. I {3} Moroccan.',
      gaps: [
        { id: '1', options: ['am', 'is', 'are'], answer: 2 },
        { id: '2', options: ['am', 'is', 'are'], answer: 1 },
        { id: '3', options: ['am', 'is', 'are'], answer: 0 },
      ],
      explanation: {
        fr: '« Tom and I », c’est « we » : are. « He is ». « I am ».',
        es: '«Tom and I» es «we»: are. «He is». «I am».',
      },
    },
    {
      id: 'quiz-have-got-negative',
      kind: 'choice',
      prompt: {
        fr: "Kenji n'a pas de frère. Complète : « Kenji … a brother. »",
        es: 'Kenji no tiene hermano. Completa: «Kenji … a brother.»',
      },
      options: [
        { id: 'a', text: "hasn't got" },
        { id: 'b', text: "haven't got" },
        { id: 'c', text: "isn't got" },
        { id: 'd', text: 'not has got' },
      ],
      answer: 'a',
      explanation: {
        fr: "Kenji est une seule personne : has. La négation se met sur has : « Kenji hasn't got a brother. »",
        es: "Kenji es una sola persona: has. La negación va en has: «Kenji hasn't got a brother.»",
      },
    },
    {
      id: 'quiz-order',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour poser une question.",
        es: 'Ordena las palabras para hacer una pregunta.',
      },
      items: [
        { id: 'a', text: 'Is' },
        { id: 'b', text: 'she' },
        { id: 'c', text: 'from' },
        { id: 'd', text: 'Canada' },
        { id: 'e', text: '?' },
      ],
      explanation: {
        fr: '« Is she from Canada? » Dans une question avec be, le verbe passe devant le sujet.',
        es: '«Is she from Canada?» En una pregunta con be, el verbo pasa delante del sujeto.',
      },
    },
    {
      id: 'quiz-short-answer',
      kind: 'choice',
      prompt: {
        fr: 'Choisis la réponse courte correcte à « Has Lucía got a dog? ».',
        es: 'Elige la respuesta corta correcta a «Has Lucía got a dog?».',
      },
      options: [
        { id: 'a', text: 'Yes, she has.' },
        { id: 'b', text: 'Yes, she is.' },
        { id: 'c', text: 'Yes, she has got.' },
        { id: 'd', text: 'Yes, she have.' },
      ],
      answer: 'a',
      explanation: {
        fr: 'La réponse courte reprend has, sans got : « Yes, she has. »',
        es: 'La respuesta corta repite has, sin got: «Yes, she has.»',
      },
    },
    {
      id: 'quiz-his-her',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la présentation de Sofia.',
        es: 'Completa la presentación de Sofia.',
      },
      text: 'This is my friend Sofia. {1} from Spain. {2} brother is called Pablo.',
      gaps: [
        { id: '1', options: ["She's", "He's", 'Her'], answer: 0 },
        { id: '2', options: ['His', 'Her', 'She'], answer: 1 },
      ],
      explanation: {
        fr: "Sofia est une fille : « She's from Spain. » Le frère est celui de Sofia : « Her brother ».",
        es: "Sofia es una chica: «She's from Spain.» El hermano es de Sofia: «Her brother».",
      },
    },
    {
      id: 'quiz-letters',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque lettre au mot qui contient le son de son nom.',
        es: 'Une cada letra con la palabra que tiene el sonido de su nombre.',
      },
      pairs: [
        { id: 'a', left: 'A', right: 'name' },
        { id: 'e', left: 'E', right: 'see' },
        { id: 'i', left: 'I', right: 'five' },
        { id: 'u', left: 'U', right: 'you' },
        { id: 'r', left: 'R', right: 'car' },
      ],
      explanation: {
        fr: 'A se dit comme dans « name », E comme dans « see », I comme dans « five », U comme « you » et R comme dans « car ».',
        es: 'A se dice como en «name», E como en «see», I como en «five», U como «you» y R como en «car».',
      },
    },
    {
      id: 'quiz-write',
      kind: 'input',
      mode: 'exact',
      prompt: {
        fr: 'Traduis en anglais, avec les majuscules : « Je suis espagnol. »',
        es: 'Traduce al inglés, con las mayúsculas: «Soy español.»',
      },
      answers: ['I am Spanish.', "I'm Spanish.", 'I am Spanish', "I'm Spanish"],
      explanation: {
        fr: "« I am Spanish. » ou « I'm Spanish. » Le sujet I est obligatoire et la nationalité prend une majuscule.",
        es: "«I am Spanish.» o «I'm Spanish.» El sujeto I es obligatorio y la nacionalidad lleva mayúscula.",
      },
    },
  ],
  flashcards: [
    {
      id: 'age',
      front: {
        fr: "Comment dit-on « J'ai onze ans » en anglais ?",
        es: '¿Cómo se dice «Tengo once años» en inglés?',
      },
      back: {
        fr: "I'm eleven. L'âge se dit avec be.",
        es: "I'm eleven. La edad se dice con be.",
      },
    },
    {
      id: 'be-forms',
      front: {
        fr: 'Quelles sont les trois formes de be au présent ?',
        es: '¿Cuáles son las tres formas de be en presente?',
      },
      back: {
        fr: 'am avec I ; is avec he, she, it ; are avec you, we, they.',
        es: 'am con I; is con he, she, it; are con you, we, they.',
      },
    },
    {
      id: 'has-got',
      front: {
        fr: 'Que devient have got avec he, she ou it ?',
        es: '¿En qué se convierte have got con he, she o it?',
      },
      back: {
        fr: "has got : She has got a cat, ou She's got a cat.",
        es: "has got: She has got a cat, o She's got a cat.",
      },
    },
    {
      id: 'short-answer',
      front: {
        fr: 'Donne les deux réponses courtes à « Are you French? ».',
        es: 'Da las dos respuestas cortas a «Are you French?».',
      },
      back: "Yes, I am. / No, I'm not.",
    },
    {
      id: 'his-her',
      front: {
        fr: 'his ou her : comment choisir ?',
        es: 'his o her: ¿cómo elegir?',
      },
      back: {
        fr: 'On regarde le possesseur : his pour un garçon, her pour une fille.',
        es: 'Se mira al dueño: his para un chico, her para una chica.',
      },
    },
    {
      id: 'vowels',
      front: {
        fr: 'Comment se disent les lettres A, E et I en anglais ?',
        es: '¿Cómo se dicen las letras A, E e I en inglés?',
      },
      back: {
        fr: 'A comme dans « name », E comme dans « see », I comme dans « five ».',
        es: 'A como en «name», E como en «see», I como en «five».',
      },
    },
    {
      id: 'uk',
      front: {
        fr: 'Quels sont les quatre pays du Royaume-Uni ?',
        es: '¿Cuáles son los cuatro países del Reino Unido?',
      },
      back: 'England, Scotland, Wales, Northern Ireland',
    },
  ],
}
