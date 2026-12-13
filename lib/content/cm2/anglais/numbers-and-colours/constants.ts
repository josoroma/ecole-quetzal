import type { Lesson } from '@/lib/content/schema'

export const CM2_ANGLAIS_NUMBERS_AND_COLOURS: Lesson = {
  slug: 'numbers-and-colours',
  title: {
    fr: "Compter jusqu'à 100 et dire les couleurs",
    es: 'Contar hasta 100 y decir los colores',
  },
  summary: {
    fr: "Tu vas compter de 1 à 100, nommer les couleurs et les affaires de l'école. Tu sauras demander « combien ? » et « de quelle couleur ? ».",
    es: 'Vas a contar del 1 al 100 y a nombrar los colores y los útiles escolares. Sabrás preguntar « ¿cuántos? » y « ¿de qué color? ».',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais compter de 1 à 100 en anglais et écrire les nombres en lettres.',
      es: 'Sé contar del 1 al 100 en inglés y escribir los números con letras.',
    },
    {
      fr: "Je sais nommer les couleurs et les affaires de l'école.",
      es: 'Sé nombrar los colores y los útiles escolares.',
    },
    {
      fr: "Je sais demander et dire la couleur d'un objet avec « What colour is…? ».",
      es: 'Sé preguntar y decir el color de un objeto con « What colour is…? ».',
    },
    {
      fr: 'Je sais demander et dire combien il y en a avec « How many…? ».',
      es: 'Sé preguntar y decir cuántos hay con « How many…? ».',
    },
    {
      fr: 'Je sais mettre un nom au pluriel avec -s.',
      es: 'Sé poner un sustantivo en plural con -s.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'un-a-vingt',
      title: { fr: 'Compter de 1 à 20', es: 'Contar del 1 al 20' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Tu joues au loto avec une correspondante anglaise. Elle tire les numéros et les annonce : « seven », « twelve », « nineteen ». Pour cocher ta grille, il te faut les nombres.\n\nLes nombres de 1 à 12 s'apprennent un par un. De 13 à 19, ils finissent tous par **-teen**.",
            es: 'Juegas al bingo con una amiga inglesa. Ella saca los números y los anuncia: « seven », « twelve », « nineteen ». Para marcar tu cartón necesitas los números.\n\nLos números del 1 al 12 se aprenden uno por uno. Del 13 al 19, todos terminan en **-teen**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Lis chaque colonne de haut en bas.',
            es: 'Lee cada columna de arriba hacia abajo.',
          },
          headers: [
            { fr: '1 à 5', es: '1 a 5' },
            { fr: '6 à 10', es: '6 a 10' },
            { fr: '11 à 15', es: '11 a 15' },
            { fr: '16 à 20', es: '16 a 20' },
          ],
          rows: [
            ['1 one', '6 six', '11 eleven', '16 sixteen'],
            ['2 two', '7 seven', '12 twelve', '17 seventeen'],
            ['3 three', '8 eight', '13 thirteen', '18 eighteen'],
            ['4 four', '9 nine', '14 fourteen', '19 nineteen'],
            ['5 five', '10 ten', '15 fifteen', '20 twenty'],
          ],
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'Count with me',
          paragraphs: [
            'One, two, three, four, five, six, seven, eight, nine, ten.',
            'Eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.',
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: "Trois nombres changent d'orthographe",
            es: 'Tres números cambian de ortografía',
          },
          body: {
            fr: 'Devant -teen, « three » donne « thirteen » et « five » donne « fifteen ». « Eighteen » s’écrit avec un seul t.\n\nPour le « th » de « three », place le bout de la langue entre les dents et souffle.',
            es: 'Delante de -teen, « three » da « thirteen » y « five » da « fifteen ». « Eighteen » se escribe con una sola t.\n\nPara la « th » de « three », pon la punta de la lengua entre los dientes y sopla.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-quinze',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Écris en lettres, en anglais : 15',
              es: 'Escribe con letras, en inglés: 15',
            },
            answers: ['fifteen'],
            hint: {
              fr: 'Pars de « five ». Ce nombre change un peu devant -teen.',
              es: 'Parte de « five ». Este número cambia un poco delante de -teen.',
            },
            explanation: {
              fr: '15 s’écrit « fifteen » : « five » devient « fif » devant -teen.',
              es: '15 se escribe « fifteen »: « five » se convierte en « fif » delante de -teen.',
            },
          },
        },
      ],
    },
    {
      id: 'jusqu-a-cent',
      title: {
        fr: "Aller jusqu'à 100 avec les dizaines",
        es: 'Llegar hasta 100 con las decenas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Les dizaines finissent par **-ty** : « twenty », « thirty », « forty ». Cent se dit **a hundred** ou « one hundred ».\n\nPour les nombres entre deux dizaines, tu dis la dizaine puis l'unité. À l'écrit, un trait d'union les relie : 47 s'écrit « forty-seven ».",
            es: 'Las decenas terminan en **-ty**: « twenty », « thirty », « forty ». Cien se dice **a hundred** o « one hundred ».\n\nPara los números entre dos decenas dices la decena y luego la unidad. Al escribir, un guion las une: 47 se escribe « forty-seven ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: '« Twenty », « thirty » et « fifty » changent un peu. « Forty » perd le u de « four ».',
            es: '« Twenty », « thirty » y « fifty » cambian un poco. « Forty » pierde la u de « four ».',
          },
          headers: [
            { fr: 'Nombre', es: 'Número' },
            { fr: 'En anglais', es: 'En inglés' },
            { fr: 'Nombre', es: 'Número' },
            { fr: 'En anglais', es: 'En inglés' },
          ],
          rows: [
            ['10', 'ten', '60', 'sixty'],
            ['20', 'twenty', '70', 'seventy'],
            ['30', 'thirty', '80', 'eighty'],
            ['40', 'forty', '90', 'ninety'],
            ['50', 'fifty', '100', 'a hundred'],
          ],
        },
        {
          kind: 'steps',
          title: { fr: 'Dire 68 en anglais', es: 'Decir 68 en inglés' },
          steps: [
            {
              text: {
                fr: 'Repère la dizaine : 60 se dit « sixty ».',
                es: 'Busca la decena: 60 se dice « sixty ».',
              },
            },
            {
              text: {
                fr: "Ajoute l'unité : 8 se dit « eight ».",
                es: 'Añade la unidad: 8 se dice « eight ».',
              },
            },
            {
              text: {
                fr: "Relie les deux par un trait d'union : **sixty-eight**.",
                es: 'Une las dos con un guion: **sixty-eight**.',
              },
            },
          ],
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'Count in tens',
          paragraphs: [
            'Ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, a hundred.',
            'Thirteen, thirty. Fourteen, forty. Fifteen, fifty.',
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Thirteen ou thirty ?', es: '¿Thirteen o thirty?' },
          body: {
            fr: "À l'oreille, « thirteen » (13) et « thirty » (30) se ressemblent. Dans « thirteen », la voix appuie sur la fin. Dans « thirty », elle appuie sur le début.\n\nEn anglais, 70, 80 et 90 se forment comme les autres dizaines : « seventy », « eighty », « ninety ». Rien ne ressemble à « soixante-dix » ou à « quatre-vingts ».",
            es: 'Al oído, « thirteen » (13) y « thirty » (30) se parecen. En « thirteen », la voz se apoya en el final. En « thirty », se apoya en el principio.\n\nEn español dices « cuarenta y siete ». En inglés no hay « y »: se escribe « forty-seven », con un guion.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-quarante-sept',
            kind: 'choice',
            prompt: {
              fr: 'Comment écris-tu 47 ?',
              es: '¿Cómo escribes 47?',
            },
            options: [
              { id: 'juste', text: 'forty-seven' },
              { id: 'avec-u', text: 'fourty-seven' },
              { id: 'inverse', text: 'seventy-four' },
              { id: 'teen', text: 'fourteen-seven' },
            ],
            answer: 'juste',
            hint: {
              fr: 'Écris d’abord la dizaine. Regarde bien son orthographe dans le tableau.',
              es: 'Escribe primero la decena. Fíjate bien en su ortografía en la tabla.',
            },
            explanation: {
              fr: '40 s’écrit « forty », sans u. On ajoute l’unité après un trait d’union : « forty-seven ».',
              es: '40 se escribe « forty », sin u. La unidad va después de un guion: « forty-seven ».',
            },
          },
        },
      ],
    },
    {
      id: 'couleurs',
      title: {
        fr: "Dire la couleur d'un objet",
        es: 'Decir el color de un objeto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Dans ta trousse, il y a peut-être un stylo bleu et un crayon rouge. En anglais, la couleur se place **avant** le nom : « a blue pen », « a red pencil ».\n\nPour demander une couleur, tu dis **What colour is…?** La réponse commence par « It's » : « What colour is the pen? It's blue. »",
            es: "En tu estuche quizá hay un bolígrafo azul y un lápiz rojo. En inglés, el color va **antes** del sustantivo: « a blue pen », « a red pencil ».\n\nPara preguntar por un color dices **What colour is…?** La respuesta empieza con « It's »: « What colour is the pen? It's blue. »",
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Les couleurs', es: 'Los colores' },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'red',
                translation: { fr: 'rouge', es: 'rojo' },
                picture: '🔴',
              },
              {
                word: 'blue',
                translation: { fr: 'bleu', es: 'azul' },
                picture: '🔵',
              },
              {
                word: 'green',
                translation: { fr: 'vert', es: 'verde' },
                picture: '🟢',
              },
              {
                word: 'yellow',
                translation: { fr: 'jaune', es: 'amarillo' },
                picture: '🟡',
              },
              {
                word: 'orange',
                translation: { fr: 'orange', es: 'anaranjado' },
                picture: '🟠',
              },
              {
                word: 'purple',
                translation: { fr: 'violet', es: 'morado' },
                picture: '🟣',
              },
              {
                word: 'brown',
                translation: { fr: 'marron', es: 'café, marrón' },
                picture: '🟤',
              },
              {
                word: 'black',
                translation: { fr: 'noir', es: 'negro' },
                picture: '⚫',
              },
              {
                word: 'white',
                translation: { fr: 'blanc', es: 'blanco' },
                picture: '⚪',
              },
              {
                word: 'pink',
                translation: { fr: 'rose', es: 'rosado' },
                picture: '🌸',
              },
              {
                word: 'grey',
                translation: { fr: 'gris', es: 'gris' },
                picture: '🐘',
              },
            ],
          },
          caption: {
            fr: 'Écoute chaque couleur, répète-la, puis montre dans la pièce un objet de cette couleur.',
            es: 'Escucha cada color, repítelo y luego señala en la habitación un objeto de ese color.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La couleur avant le nom, et sans -s',
            es: 'El color antes del sustantivo, y sin -s',
          },
          body: {
            fr: "En français, tu dis « un stylo bleu » et « deux stylos bleus ». En anglais, l'adjectif passe devant le nom et ne prend jamais de -s : « a blue pen », « two blue pens ».\n\nLe mot « colour » s'écrit avec un u au Royaume-Uni. Aux États-Unis, on écrit « color », et « grey » s'écrit « gray ».",
            es: 'En español dices « un bolígrafo azul » y « dos bolígrafos azules ». En inglés, el adjetivo va delante del sustantivo y nunca lleva -s: « a blue pen », « two blue pens ».\n\nLa palabra « colour » se escribe con u en el Reino Unido. En Estados Unidos se escribe « color », como en español, y « grey » se escribe « gray ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-couleur',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Remets les mots dans l’ordre pour dire « C’est un stylo rouge ».',
              es: 'Ordena las palabras para decir « Es un bolígrafo rojo ».',
            },
            items: [
              { id: 'its', text: "It's" },
              { id: 'a', text: 'a' },
              { id: 'red', text: 'red' },
              { id: 'pen', text: 'pen.' },
            ],
            hint: {
              fr: 'Où se place la couleur par rapport au nom ?',
              es: '¿Dónde va el color con respecto al sustantivo?',
            },
            explanation: {
              fr: '« It’s a red pen. » La couleur « red » se place avant le nom « pen ».',
              es: '« It’s a red pen. » El color « red » va antes del sustantivo « pen ».',
            },
          },
        },
      ],
    },
    {
      id: 'affaires-et-pluriel',
      title: {
        fr: 'Nommer tes affaires et les compter',
        es: 'Nombrar tus útiles y contarlos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour compter des objets, tu demandes **How many…?** suivi du nom au pluriel : « How many pencils? » La réponse donne le nombre : « Three pencils. »\n\nLe pluriel se forme en ajoutant **-s** au nom : « one pen », « two pens ». En français, le -s du pluriel est muet. En anglais, il se prononce.',
            es: 'Para contar objetos preguntas **How many…?** seguido del sustantivo en plural: « How many pencils? » La respuesta da el número: « Three pencils. »\n\nEl plural se forma añadiendo **-s** al sustantivo: « one pen », « two pens ». Después de la mayoría de las consonantes también se añade solo -s: « pencils », y no « penciles ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: "Les affaires de l'école",
            es: 'Los útiles escolares',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'pencil',
                translation: { fr: 'un crayon à papier', es: 'un lápiz' },
                picture: '✏️',
              },
              {
                word: 'pen',
                translation: { fr: 'un stylo', es: 'un bolígrafo' },
                picture: '🖊️',
              },
              {
                word: 'ruler',
                translation: { fr: 'une règle', es: 'una regla' },
                picture: '📏',
              },
              {
                word: 'book',
                translation: { fr: 'un livre', es: 'un libro' },
                picture: '📕',
              },
              {
                word: 'exercise book',
                translation: { fr: 'un cahier', es: 'un cuaderno' },
                picture: '📓',
              },
              {
                word: 'schoolbag',
                translation: { fr: 'un cartable', es: 'una mochila' },
                picture: '🎒',
              },
              {
                word: 'scissors',
                translation: { fr: 'des ciseaux', es: 'unas tijeras' },
                picture: '✂️',
              },
              {
                word: 'crayon',
                translation: {
                  fr: 'un crayon de cire',
                  es: 'un crayón de cera',
                },
                picture: '🖍️',
              },
              {
                word: 'paintbrush',
                translation: { fr: 'un pinceau', es: 'un pincel' },
                picture: '🖌️',
              },
              {
                word: 'chair',
                translation: { fr: 'une chaise', es: 'una silla' },
                picture: '🪑',
              },
              {
                word: 'computer',
                translation: { fr: 'un ordinateur', es: 'una computadora' },
                picture: '💻',
              },
            ],
          },
          caption: {
            fr: 'Aux États-Unis, « an exercise book » se dit « a notebook ».',
            es: 'En Estados Unidos, « an exercise book » se dice « a notebook ».',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un faux ami dans la trousse',
            es: 'Un falso amigo en la mochila',
          },
          body: {
            fr: 'En anglais, « a crayon » est un crayon de cire, pour colorier. Le crayon à papier se dit « a pencil ».\n\nLa gomme se dit « a rubber » au Royaume-Uni et « an eraser » aux États-Unis. Le mot « gum » désigne le chewing-gum.',
            es: 'En inglés, « a carpet » es una alfombra. La carpeta de la escuela se dice « a folder ».\n\nLa goma de borrar se dice « a rubber » en el Reino Unido y « an eraser » en Estados Unidos. La palabra « gum » es el chicle.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'En classe : combien, et de quelle couleur ?',
            es: 'En clase: ¿cuántos y de qué color?',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Mr Okoro',
                text: 'Look at the table. How many pencils?',
                translation: {
                  fr: 'Regardez la table. Combien de crayons ?',
                  es: 'Miren la mesa. ¿Cuántos lápices?',
                },
              },
              {
                speaker: 'Mia',
                text: 'Four pencils.',
                translation: { fr: 'Quatre crayons.', es: 'Cuatro lápices.' },
              },
              {
                speaker: 'Mr Okoro',
                text: 'What colour is the ruler?',
                translation: {
                  fr: 'De quelle couleur est la règle ?',
                  es: '¿De qué color es la regla?',
                },
              },
              {
                speaker: 'Mia',
                text: "It's yellow.",
                translation: { fr: 'Elle est jaune.', es: 'Es amarilla.' },
              },
              {
                speaker: 'Mr Okoro',
                text: 'How many books?',
                translation: {
                  fr: 'Combien de livres ?',
                  es: '¿Cuántos libros?',
                },
              },
              {
                speaker: 'Dev',
                text: 'Twelve books. Six red books and six green books.',
                translation: {
                  fr: 'Douze livres. Six livres rouges et six livres verts.',
                  es: 'Doce libros. Seis libros rojos y seis libros verdes.',
                },
              },
              {
                speaker: 'Mr Okoro',
                text: 'What colour is your schoolbag, Dev?',
                translation: {
                  fr: 'De quelle couleur est ton cartable, Dev ?',
                  es: '¿De qué color es tu mochila, Dev?',
                },
              },
              {
                speaker: 'Dev',
                text: "It's black and orange.",
                translation: {
                  fr: 'Il est noir et orange.',
                  es: 'Es negra y anaranjada.',
                },
              },
              {
                speaker: 'Mr Okoro',
                text: 'Well done. Now open your exercise books, please.',
                translation: {
                  fr: "Très bien. Maintenant, ouvrez vos cahiers, s'il vous plaît.",
                  es: 'Muy bien. Ahora abran sus cuadernos, por favor.',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute les questions de Mr Okoro. Réponds à voix haute avant Mia et Dev.',
            es: 'Escucha las preguntas de Mr Okoro. Responde en voz alta antes que Mia y Dev.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pluriel-couleur',
            kind: 'choice',
            prompt: {
              fr: 'Quelle expression est correcte ?',
              es: '¿Qué expresión es correcta?',
            },
            options: [
              { id: 'juste', text: 'two green pens' },
              { id: 'adjectif-s', text: 'two greens pens' },
              { id: 'apres', text: 'two pens green' },
              { id: 'sans-s', text: 'two green pen' },
            ],
            answer: 'juste',
            hint: {
              fr: 'Regarde deux choses : la place de la couleur et le mot qui porte le -s.',
              es: 'Fíjate en dos cosas: el lugar del color y la palabra que lleva la -s.',
            },
            explanation: {
              fr: 'La couleur se place avant le nom et ne prend pas de -s. Le nom, lui, prend le -s du pluriel : « two green pens ».',
              es: 'El color va antes del sustantivo y no lleva -s. El sustantivo sí lleva la -s del plural: « two green pens ».',
            },
          },
        },
      ],
    },
    {
      id: 'drapeau-et-trousse',
      title: {
        fr: 'Décrire un drapeau et ta trousse',
        es: 'Describir una bandera y tu estuche',
      },
      blocks: [
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Un drapeau à six couleurs',
            es: 'Una bandera de seis colores',
          },
          body: {
            fr: "L'Afrique du Sud a plusieurs langues officielles, dont l'anglais. Son drapeau a six couleurs : rouge, blanc, bleu, vert, jaune et noir.",
            es: 'Sudáfrica tiene varios idiomas oficiales, entre ellos el inglés. Su bandera tiene seis colores: rojo, blanco, azul, verde, amarillo y negro.',
          },
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'The flag of South Africa',
          paragraphs: [
            'Look at the flag of South Africa.',
            'How many colours? Six colours: red, white, blue, green, yellow and black.',
            'What colour is your flag?',
          ],
          glossary: [
            { word: 'flag', meaning: { fr: 'drapeau', es: 'bandera' } },
            { word: 'look at', meaning: { fr: 'regarde', es: 'mira' } },
            { word: 'your', meaning: { fr: 'ton, ta', es: 'tu' } },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-drapeau',
            kind: 'choice',
            prompt: {
              fr: 'Quelle couleur n’est pas sur le drapeau de l’Afrique du Sud ?',
              es: '¿Qué color no está en la bandera de Sudáfrica?',
            },
            options: [
              { id: 'purple', text: 'purple' },
              { id: 'green', text: 'green' },
              { id: 'black', text: 'black' },
              { id: 'yellow', text: 'yellow' },
            ],
            answer: 'purple',
            hint: {
              fr: 'Relis la liste des six couleurs dans le texte anglais.',
              es: 'Vuelve a leer la lista de los seis colores en el texto en inglés.',
            },
            explanation: {
              fr: 'Le texte cite « red, white, blue, green, yellow and black ». « Purple », le violet, n’y est pas.',
              es: 'El texto nombra « red, white, blue, green, yellow and black ». « Purple », el morado, no está.',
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
            fr: "Ouvre ta trousse. Montre trois objets à un adulte et dis leur couleur à voix haute : « It's a blue pen. » Demande-lui ensuite « How many pencils? » et écoute sa réponse.\n\nDans ton cahier, écris en lettres ton âge, le nombre de chaises de ta maison et le nombre 100.",
            es: "Abre tu estuche. Muéstrale tres objetos a un adulto y di su color en voz alta: « It's a blue pen. » Después pregúntale « How many pencils? » y escucha su respuesta.\n\nEn tu cuaderno, escribe con letras tu edad, el número de sillas de tu casa y el número 100.",
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'De 13 à 19, les nombres finissent par **-teen**. Les dizaines finissent par **-ty**.',
      es: 'Del 13 al 19, los números terminan en **-teen**. Las decenas terminan en **-ty**.',
    },
    {
      fr: "Entre deux dizaines, tu dis la dizaine puis l'unité, avec un trait d'union : **forty-seven**.",
      es: 'Entre dos decenas dices la decena y luego la unidad, con un guion: **forty-seven**.',
    },
    {
      fr: 'La couleur se place avant le nom et ne prend pas de -s : **two blue pens**.',
      es: 'El color va antes del sustantivo y no lleva -s: **two blue pens**.',
    },
    {
      fr: '**What colour is…?** demande une couleur. **How many…?** demande un nombre, avec le nom au pluriel.',
      es: '**What colour is…?** pregunta por un color. **How many…?** pregunta por un número, con el sustantivo en plural.',
    },
    {
      fr: 'Le pluriel se forme avec **-s**, et ce -s se prononce : « one pen », « two pens ».',
      es: 'El plural se forma con **-s**: « one pen », « two pens ».',
    },
  ],
  terms: [
    {
      term: '-teen',
      definition: {
        fr: 'La fin des nombres de 13 à 19.',
        es: 'La terminación de los números del 13 al 19.',
      },
    },
    {
      term: '-ty',
      definition: {
        fr: 'La fin des dizaines, de 20 à 90.',
        es: 'La terminación de las decenas, del 20 al 90.',
      },
    },
    {
      term: 'a hundred',
      definition: { fr: 'Cent.', es: 'Cien.' },
    },
    {
      term: 'How many…?',
      definition: {
        fr: 'La question qui demande un nombre : combien ?',
        es: 'La pregunta que pide un número: ¿cuántos?',
      },
    },
    {
      term: 'What colour is…?',
      definition: {
        fr: "La question qui demande la couleur d'un objet.",
        es: 'La pregunta que pide el color de un objeto.',
      },
    },
    {
      term: { fr: 'pluriel', es: 'plural' },
      definition: {
        fr: 'La forme du nom quand il y a plusieurs objets. En anglais, on ajoute -s.',
        es: 'La forma del sustantivo cuando hay varios objetos. En inglés se añade -s.',
      },
    },
    {
      term: 'a rubber / an eraser',
      definition: {
        fr: 'Une gomme. Le premier mot est britannique, le second américain.',
        es: 'Una goma de borrar. La primera palabra es británica y la segunda, estadounidense.',
      },
    },
  ],
  practice: [
    {
      id: 'nombres-chiffres',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque nombre écrit en lettres à son écriture en chiffres.',
        es: 'Une cada número escrito con letras con su escritura en cifras.',
      },
      pairs: [
        { id: 'sept', left: 'seven', right: '7' },
        { id: 'douze', left: 'twelve', right: '12' },
        { id: 'quinze', left: 'fifteen', right: '15' },
        { id: 'vingt', left: 'twenty', right: '20' },
        { id: 'cinquante', left: 'fifty', right: '50' },
      ],
      hint: {
        fr: 'Regarde la fin du mot : -teen ou -ty ?',
        es: 'Mira el final de la palabra: ¿-teen o -ty?',
      },
      explanation: {
        fr: '« Fifteen » finit par -teen : c’est 15. « Fifty » finit par -ty : c’est 50.',
        es: '« Fifteen » termina en -teen: es 15. « Fifty » termina en -ty: es 50.',
      },
    },
    {
      id: 'couleurs-sens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque couleur à son nom en français.',
        es: 'Une cada color con su nombre en español.',
      },
      pairs: [
        { id: 'red', left: 'red', right: { fr: 'rouge', es: 'rojo' } },
        {
          id: 'yellow',
          left: 'yellow',
          right: { fr: 'jaune', es: 'amarillo' },
        },
        { id: 'green', left: 'green', right: { fr: 'vert', es: 'verde' } },
        { id: 'black', left: 'black', right: { fr: 'noir', es: 'negro' } },
        { id: 'white', left: 'white', right: { fr: 'blanc', es: 'blanco' } },
        {
          id: 'purple',
          left: 'purple',
          right: { fr: 'violet', es: 'morado' },
        },
      ],
      hint: {
        fr: 'Méfie-toi de « black » : il ressemble à un mot français qui désigne une autre couleur.',
        es: 'Cuidado con « black »: se parece a una palabra española que nombra otro color.',
      },
      explanation: {
        fr: '« Black » veut dire noir, même s’il ressemble à « blanc ». Blanc se dit « white ».',
        es: '« Black » significa negro, aunque se parece a « blanco ». Blanco se dice « white ».',
      },
    },
    {
      id: 'ordre-croissant',
      kind: 'order',
      prompt: {
        fr: 'Range ces nombres du plus petit au plus grand.',
        es: 'Ordena estos números del menor al mayor.',
      },
      items: [
        { id: 'huit', text: 'eight' },
        { id: 'onze', text: 'eleven' },
        { id: 'treize', text: 'thirteen' },
        { id: 'trente', text: 'thirty' },
        { id: 'quatre-vingts', text: 'eighty' },
      ],
      hint: {
        fr: 'Écris chaque nombre en chiffres sur un brouillon avant de ranger.',
        es: 'Escribe cada número en cifras en un borrador antes de ordenar.',
      },
      explanation: {
        fr: 'Eight vaut 8, eleven 11, thirteen 13, thirty 30 et eighty 80.',
        es: 'Eight es 8, eleven es 11, thirteen es 13, thirty es 30 y eighty es 80.',
      },
    },
    {
      id: 'ecrire-douze',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris en lettres, en anglais : 12',
        es: 'Escribe con letras, en inglés: 12',
      },
      answers: ['twelve'],
      hint: {
        fr: 'Ce nombre ne finit pas par -teen. Il s’apprend tel quel, comme « eleven ».',
        es: 'Este número no termina en -teen. Se aprende tal cual, como « eleven ».',
      },
      explanation: {
        fr: '12 s’écrit « twelve ». Les nombres en -teen commencent à 13.',
        es: '12 se escribe « twelve ». Los números en -teen empiezan en 13.',
      },
    },
    {
      id: 'ecrire-quarante',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris en lettres, en anglais : 40',
        es: 'Escribe con letras, en inglés: 40',
      },
      answers: ['forty'],
      hint: {
        fr: 'Ce mot vient de « four », mais il perd une lettre.',
        es: 'Esta palabra viene de « four », pero pierde una letra.',
      },
      explanation: {
        fr: '40 s’écrit « forty », sans u. « Four » et « fourteen » gardent leur u.',
        es: '40 se escribe « forty », sin u. « Four » y « fourteen » conservan su u.',
      },
    },
    {
      id: 'dire-soixante-treize',
      kind: 'choice',
      prompt: {
        fr: 'Comment dis-tu 73 ?',
        es: '¿Cómo dices 73?',
      },
      options: [
        { id: 'juste', text: 'seventy-three' },
        { id: 'calque-fr', text: 'sixty-thirteen' },
        { id: 'calque-es', text: 'seventy and three' },
        { id: 'inverse', text: 'thirty-seven' },
      ],
      answer: 'juste',
      hint: {
        fr: 'Dis d’abord la dizaine de 70, puis l’unité.',
        es: 'Di primero la decena de 70 y luego la unidad.',
      },
      explanation: {
        fr: '70 se dit « seventy » et 3 se dit « three » : « seventy-three ». On ne calcule pas comme dans « soixante-treize ».',
        es: '70 se dice « seventy » y 3 se dice « three »: « seventy-three ». No se pone « and » entre los dos.',
      },
    },
    {
      id: 'trier-mots',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mot dans la bonne boîte.',
        es: 'Coloca cada palabra en la caja correcta.',
      },
      categories: [
        { id: 'nombre', label: { fr: 'Un nombre', es: 'Un número' } },
        { id: 'couleur', label: { fr: 'Une couleur', es: 'Un color' } },
        {
          id: 'affaire',
          label: { fr: "Une affaire d'école", es: 'Un útil escolar' },
        },
      ],
      items: [
        { id: 'eleven', text: 'eleven', category: 'nombre' },
        { id: 'brown', text: 'brown', category: 'couleur' },
        { id: 'ruler', text: 'ruler', category: 'affaire' },
        { id: 'ninety', text: 'ninety', category: 'nombre' },
        { id: 'pink', text: 'pink', category: 'couleur' },
        { id: 'scissors', text: 'scissors', category: 'affaire' },
        { id: 'grey', text: 'grey', category: 'couleur' },
        { id: 'pencil', text: 'pencil', category: 'affaire' },
        { id: 'forty', text: 'forty', category: 'nombre' },
      ],
      hint: {
        fr: 'Les mots qui finissent par -ty sont des dizaines.',
        es: 'Las palabras que terminan en -ty son decenas.',
      },
      explanation: {
        fr: '« Eleven », « ninety » et « forty » sont des nombres. « Brown », « pink » et « grey » sont des couleurs. « Ruler », « scissors » et « pencil » sont dans le cartable.',
        es: '« Eleven », « ninety » y « forty » son números. « Brown », « pink » y « grey » son colores. « Ruler », « scissors » y « pencil » están en la mochila.',
      },
    },
    {
      id: 'question-couleur-nombre',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le début de chaque question.',
        es: 'Elige el principio de cada pregunta.',
      },
      text: "{1} is the book? It's green.     {2} pencils? Six pencils.",
      gaps: [
        {
          id: '1',
          options: ['What colour', 'How many', 'How old'],
          answer: 0,
        },
        {
          id: '2',
          options: ['How many', 'What colour', 'How old'],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Lis la réponse : donne-t-elle une couleur ou un nombre ?',
        es: 'Lee la respuesta: ¿da un color o un número?',
      },
      explanation: {
        fr: '« It’s green » donne une couleur : la question est « What colour is the book? ». « Six pencils » donne un nombre : la question est « How many pencils? ».',
        es: '« It’s green » da un color: la pregunta es « What colour is the book? ». « Six pencils » da un número: la pregunta es « How many pencils? ».',
      },
    },
    {
      id: 'ordre-question-couleur',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander la couleur du cartable.',
        es: 'Ordena las palabras para preguntar el color de la mochila.',
      },
      items: [
        { id: 'what', text: 'What' },
        { id: 'colour', text: 'colour' },
        { id: 'is', text: 'is' },
        { id: 'the', text: 'the' },
        { id: 'schoolbag', text: 'schoolbag?' },
      ],
      hint: {
        fr: 'La question commence par « What colour ». Le verbe vient juste après.',
        es: 'La pregunta empieza con « What colour ». El verbo va justo después.',
      },
      explanation: {
        fr: '« What colour is the schoolbag? » Le verbe « is » se place avant « the schoolbag ».',
        es: '« What colour is the schoolbag? » El verbo « is » va antes de « the schoolbag ».',
      },
    },
    {
      id: 'pluriel-regle',
      kind: 'choice',
      prompt: {
        fr: 'Complète : « one ruler, three ___ »',
        es: 'Completa: « one ruler, three ___ »',
      },
      options: [
        { id: 'rulers', text: 'rulers' },
        { id: 'ruler', text: 'ruler' },
        { id: 'ruleres', text: 'ruleres' },
        { id: 'rules', text: 'rules' },
      ],
      answer: 'rulers',
      hint: {
        fr: 'Garde le mot entier et ajoute la marque du pluriel.',
        es: 'Conserva la palabra entera y añade la marca del plural.',
      },
      explanation: {
        fr: 'On ajoute -s au nom entier : « rulers ». « Rules » est un autre mot, qui veut dire « règles du jeu ».',
        es: 'Se añade -s a la palabra entera: « rulers ». « Rules » es otra palabra, que significa « reglas del juego ».',
      },
    },
    {
      id: 'expressions-correctes',
      kind: 'multi',
      prompt: {
        fr: 'Quelles expressions sont correctes ?',
        es: '¿Qué expresiones son correctas?',
      },
      options: [
        { id: 'a', text: 'a red pencil' },
        { id: 'b', text: 'a pencil red' },
        { id: 'c', text: 'three black pens' },
        { id: 'd', text: 'three blacks pens' },
        { id: 'e', text: 'ten yellow chairs' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Dans chaque expression, cherche la couleur : est-elle avant le nom, et sans -s ?',
        es: 'En cada expresión busca el color: ¿está antes del sustantivo y sin -s?',
      },
      explanation: {
        fr: 'La couleur se place avant le nom et ne s’accorde pas : « a red pencil », « three black pens », « ten yellow chairs ».',
        es: 'El color va antes del sustantivo y no cambia: « a red pencil », « three black pens », « ten yellow chairs ».',
      },
    },
    {
      id: 'probleme-trousse',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Dans la trousse de Kenji, il y a 4 stylos bleus, 3 stylos rouges et 5 crayons. « How many pens? » Écris le nombre en lettres, en anglais.',
        es: 'En el estuche de Kenji hay 4 bolígrafos azules, 3 bolígrafos rojos y 5 lápices. « How many pens? » Escribe el número con letras, en inglés.',
      },
      answers: ['seven', 'seven pens'],
      hint: {
        fr: 'La question porte sur les « pens ». Les « pencils » sont un autre objet.',
        es: 'La pregunta es sobre los « pens ». Los « pencils » son otro objeto.',
      },
      explanation: {
        fr: '« Pens » désigne les stylos : 4 + 3 = 7, « seven ». Les 5 crayons sont des « pencils » et ne comptent pas.',
        es: '« Pens » son los bolígrafos: 4 + 3 = 7, « seven ». Los 5 lápices son « pencils » y no cuentan.',
      },
    },
    {
      id: 'probleme-drapeau-irlande',
      kind: 'choice',
      prompt: {
        fr: 'Le drapeau de l’Irlande est vert, blanc et orange. Quelle phrase le décrit ?',
        es: 'La bandera de Irlanda es verde, blanca y anaranjada. ¿Qué frase la describe?',
      },
      options: [
        { id: 'juste', text: "It's green, white and orange." },
        { id: 'grey', text: "It's grey, white and orange." },
        { id: 'black', text: "It's green, black and orange." },
        { id: 'yellow', text: "It's green, white and yellow." },
      ],
      answer: 'juste',
      hint: {
        fr: 'Traduis les trois couleurs une par une. Deux mots anglais commencent par « gr ».',
        es: 'Traduce los tres colores uno por uno. Dos palabras inglesas empiezan con « gr ».',
      },
      explanation: {
        fr: 'Vert se dit « green », blanc se dit « white » et orange se dit « orange ». « Grey » veut dire gris et « black » veut dire noir.',
        es: 'Verde se dice « green », blanco se dice « white » y anaranjado se dice « orange ». « Grey » significa gris y « black » significa negro.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-dix-huit',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris en lettres, en anglais : 18',
        es: 'Escribe con letras, en inglés: 18',
      },
      answers: ['eighteen'],
      explanation: {
        fr: '18 s’écrit « eighteen », avec un seul t.',
        es: '18 se escribe « eighteen », con una sola t.',
      },
    },
    {
      id: 'quiz-ninety',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre est « ninety » ?',
        es: '¿Qué número es « ninety »?',
      },
      options: [
        { id: 'a', text: '90' },
        { id: 'b', text: '19' },
        { id: 'c', text: '9' },
        { id: 'd', text: '99' },
      ],
      answer: 'a',
      explanation: {
        fr: '« Ninety » finit par -ty : c’est la dizaine de « nine », donc 90. « Nineteen » est 19.',
        es: '« Ninety » termina en -ty: es la decena de « nine », o sea 90. « Nineteen » es 19.',
      },
    },
    {
      id: 'quiz-cinquante-six',
      kind: 'choice',
      prompt: {
        fr: 'Comment écris-tu 56 ?',
        es: '¿Cómo escribes 56?',
      },
      options: [
        { id: 'juste', text: 'fifty-six' },
        { id: 'fivety', text: 'fivety-six' },
        { id: 'teen', text: 'fifteen-six' },
        { id: 'inverse', text: 'sixty-five' },
      ],
      answer: 'juste',
      explanation: {
        fr: '50 s’écrit « fifty ». On ajoute l’unité après un trait d’union : « fifty-six ».',
        es: '50 se escribe « fifty ». La unidad va después de un guion: « fifty-six ».',
      },
    },
    {
      id: 'quiz-couleurs',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque couleur à son nom en français.',
        es: 'Une cada color con su nombre en español.',
      },
      pairs: [
        { id: 'blue', left: 'blue', right: { fr: 'bleu', es: 'azul' } },
        {
          id: 'brown',
          left: 'brown',
          right: { fr: 'marron', es: 'café, marrón' },
        },
        { id: 'pink', left: 'pink', right: { fr: 'rose', es: 'rosado' } },
        { id: 'grey', left: 'grey', right: { fr: 'gris', es: 'gris' } },
        {
          id: 'orange',
          left: 'orange',
          right: { fr: 'orange', es: 'anaranjado' },
        },
      ],
      explanation: {
        fr: '« Brown » est marron, « pink » est rose et « grey » est gris.',
        es: '« Brown » es café, « pink » es rosado y « grey » es gris.',
      },
    },
    {
      id: 'quiz-objet',
      kind: 'choice',
      prompt: {
        fr: 'Comment s’appelle cet objet en anglais ?',
        es: '¿Cómo se llama este objeto en inglés?',
      },
      visual: { kind: 'picture', glyph: '✂️' },
      options: [
        { id: 'scissors', text: 'scissors' },
        { id: 'ruler', text: 'a ruler' },
        { id: 'pencil', text: 'a pencil' },
        { id: 'pen', text: 'a pen' },
      ],
      answer: 'scissors',
      explanation: {
        fr: 'Les ciseaux se disent « scissors ». Le mot est toujours au pluriel, comme en français.',
        es: 'Las tijeras se dicen « scissors ». La palabra siempre está en plural, como en español.',
      },
    },
    {
      id: 'quiz-questions',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le début de chaque question.',
        es: 'Elige el principio de cada pregunta.',
      },
      text: "{1} is the chair? It's brown.     {2} chairs? Four chairs.",
      gaps: [
        {
          id: '1',
          options: ['What colour', 'How many', 'How old'],
          answer: 0,
        },
        { id: '2', options: ['How many', 'What colour', 'What'], answer: 0 },
      ],
      explanation: {
        fr: '« What colour is…? » demande une couleur. « How many…? » demande un nombre.',
        es: '« What colour is…? » pregunta por un color. « How many…? » pregunta por un número.',
      },
    },
    {
      id: 'quiz-ordre',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour dire « C’est un crayon jaune ».',
        es: 'Ordena las palabras para decir « Es un lápiz amarillo ».',
      },
      items: [
        { id: 'its', text: "It's" },
        { id: 'a', text: 'a' },
        { id: 'yellow', text: 'yellow' },
        { id: 'pencil', text: 'pencil.' },
      ],
      explanation: {
        fr: '« It’s a yellow pencil. » La couleur se place avant le nom.',
        es: '« It’s a yellow pencil. » El color va antes del sustantivo.',
      },
    },
    {
      id: 'quiz-pluriel',
      kind: 'choice',
      prompt: {
        fr: 'Quelle expression est correcte ?',
        es: '¿Qué expresión es correcta?',
      },
      options: [
        { id: 'juste', text: 'five white books' },
        { id: 'adjectif-s', text: 'five whites books' },
        { id: 'apres', text: 'five books white' },
        { id: 'sans-s', text: 'five white book' },
      ],
      answer: 'juste',
      explanation: {
        fr: 'Le nom prend le -s du pluriel : « books ». La couleur reste devant le nom, sans -s.',
        es: 'El sustantivo lleva la -s del plural: « books ». El color queda delante del sustantivo, sin -s.',
      },
    },
  ],
  flashcards: [
    {
      id: 'treize-trente',
      front: {
        fr: 'Quelle est la différence entre « thirteen » et « thirty » ?',
        es: '¿Cuál es la diferencia entre « thirteen » y « thirty »?',
      },
      back: {
        fr: 'Thirteen, c’est 13. Thirty, c’est 30.',
        es: 'Thirteen es 13. Thirty es 30.',
      },
    },
    {
      id: 'quarante',
      front: {
        fr: 'Comment écris-tu 40 en anglais ?',
        es: '¿Cómo escribes 40 en inglés?',
      },
      back: { fr: 'forty, sans u', es: 'forty, sin u' },
    },
    {
      id: 'cent',
      front: { fr: 'Comment dis-tu 100 ?', es: '¿Cómo dices 100?' },
      back: 'a hundred',
    },
    {
      id: 'quatre-vingt-cinq',
      front: { fr: 'Comment dis-tu 85 ?', es: '¿Cómo dices 85?' },
      back: 'eighty-five',
    },
    {
      id: 'demander-couleur',
      front: {
        fr: 'Comment demandes-tu la couleur du cartable ?',
        es: '¿Cómo preguntas el color de la mochila?',
      },
      back: 'What colour is the schoolbag?',
    },
    {
      id: 'demander-combien',
      front: {
        fr: 'Comment demandes-tu combien il y a de livres ?',
        es: '¿Cómo preguntas cuántos libros hay?',
      },
      back: 'How many books?',
    },
    {
      id: 'stylos-bleus',
      front: {
        fr: 'Comment dis-tu « deux stylos bleus » ?',
        es: '¿Cómo dices « dos bolígrafos azules »?',
      },
      back: {
        fr: 'two blue pens : la couleur avant le nom, sans -s',
        es: 'two blue pens: el color antes del sustantivo, sin -s',
      },
    },
  ],
}
