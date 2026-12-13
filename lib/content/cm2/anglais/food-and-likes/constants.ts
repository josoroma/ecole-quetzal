import type { Lesson } from '@/lib/content/schema'

export const CM2_ANGLAIS_FOOD_AND_LIKES: Lesson = {
  slug: 'food-and-likes',
  title: {
    fr: 'Dire ce que tu aimes manger et commander poliment',
    es: 'Decir lo que te gusta comer y pedir con cortesía',
  },
  summary: {
    fr: 'Tu vas nommer des aliments et des boissons, dire ce que tu aimes ou non, poser la question à quelqu’un et commander au café ou au marché.',
    es: 'Vas a nombrar alimentos y bebidas, decir lo que te gusta o no, preguntárselo a alguien y pedir en un café o en el mercado.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais nommer des aliments et des boissons de tous les jours.',
      es: 'Sé nombrar alimentos y bebidas de todos los días.',
    },
    {
      fr: 'Je sais dire ce que j’aime et ce que je n’aime pas avec « I love », « I like » et « I don’t like ».',
      es: 'Sé decir lo que me gusta y lo que no me gusta con « I love », « I like » y « I don’t like ».',
    },
    {
      fr: 'Je sais demander « Do you like…? » et répondre « Yes, I do » ou « No, I don’t ».',
      es: 'Sé preguntar « Do you like…? » y responder « Yes, I do » o « No, I don’t ».',
    },
    {
      fr: 'Je sais demander poliment avec « Can I have…, please? » et remercier.',
      es: 'Sé pedir con cortesía con « Can I have…, please? » y dar las gracias.',
    },
    {
      fr: 'Je sais lire une courte scène au marché et écrire trois phrases sur mes goûts.',
      es: 'Sé leer una escena corta en el mercado y escribir tres frases sobre mis gustos.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'aliments',
      title: {
        fr: 'Nommer les aliments et les boissons',
        es: 'Nombrar los alimentos y las bebidas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Samedi, Lucía accompagne son grand-père au marché. Elle voit des fruits, du pain, du fromage, du poisson. Pour en parler en anglais, il lui faut d’abord les noms.\n\nCertains mots ressemblent au français, comme **orange** ou **banana**. Ils ne se prononcent pourtant pas pareil : écoute avant de répéter.',
            es: 'El sábado, Lucía acompaña a su abuelo al mercado. Ve frutas, pan, queso, pescado. Para hablar de eso en inglés, primero necesita los nombres.\n\nAlgunas palabras se parecen al español, como **banana** o **fruit** (fruta). Sin embargo, no se pronuncian igual: escucha antes de repetir.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Au marché et au café',
            es: 'En el mercado y en el café',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'an apple',
                translation: { fr: 'une pomme', es: 'una manzana' },
                picture: '🍎',
              },
              {
                word: 'a banana',
                translation: { fr: 'une banane', es: 'un banano' },
                picture: '🍌',
              },
              {
                word: 'an orange',
                translation: { fr: 'une orange', es: 'una naranja' },
                picture: '🍊',
              },
              {
                word: 'bread',
                translation: { fr: 'du pain', es: 'pan' },
                picture: '🍞',
              },
              {
                word: 'cheese',
                translation: { fr: 'du fromage', es: 'queso' },
                picture: '🧀',
              },
              {
                word: 'an egg',
                translation: { fr: 'un œuf', es: 'un huevo' },
                picture: '🥚',
              },
              {
                word: 'rice',
                translation: { fr: 'du riz', es: 'arroz' },
                picture: '🍚',
              },
              {
                word: 'chicken',
                translation: { fr: 'du poulet', es: 'pollo' },
                picture: '🍗',
              },
              {
                word: 'fish',
                translation: { fr: 'du poisson', es: 'pescado' },
                picture: '🐟',
              },
              {
                word: 'chips',
                translation: { fr: 'des frites', es: 'papas fritas' },
                picture: '🍟',
              },
              {
                word: 'biscuits',
                translation: { fr: 'des biscuits', es: 'galletas' },
                picture: '🍪',
              },
              {
                word: 'a cake',
                translation: { fr: 'un gâteau', es: 'un pastel' },
                picture: '🎂',
              },
              {
                word: 'ice cream',
                translation: { fr: 'de la glace', es: 'helado' },
                picture: '🍨',
              },
              {
                word: 'water',
                translation: { fr: 'de l’eau', es: 'agua' },
                picture: '💧',
              },
              {
                word: 'milk',
                translation: { fr: 'du lait', es: 'leche' },
                picture: '🥛',
              },
              {
                word: 'orange juice',
                translation: { fr: 'du jus d’orange', es: 'jugo de naranja' },
                picture: '🧃',
              },
            ],
          },
          caption: {
            fr: 'Touche chaque carte, écoute le mot et répète-le à voix haute. Passe ensuite à « Écouter » : tu entends le mot et tu touches son image.',
            es: 'Toca cada tarjeta, escucha la palabra y repítela en voz alta. Después pasa a « Escuchar »: oyes la palabra y tocas su imagen.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Un mot anglais, un mot américain',
            es: 'Una palabra británica, una estadounidense',
          },
          body: {
            fr: 'En Grande-Bretagne, les frites se disent **chips** et les biscuits **biscuits**. Aux États-Unis, on dit **French fries** (ou **fries**) et **cookies**.\n\nAux États-Unis, « chips » désigne les chips en sachet. En Grande-Bretagne, ces chips en sachet s’appellent **crisps**.',
            es: 'En Gran Bretaña, las papas fritas en bastones se dicen **chips** y las galletas **biscuits**. En Estados Unidos se dice **French fries** (o **fries**) y **cookies**.\n\nEn Estados Unidos, « chips » son las papas de bolsa. En Gran Bretaña, esas papas de bolsa se llaman **crisps**.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-chips',
            kind: 'choice',
            prompt: {
              fr: 'Dans un café de Londres, tu demandes des « chips ». Qu’est-ce qu’on t’apporte ?',
              es: 'En un café de Londres pides « chips ». ¿Qué te traen?',
            },
            options: [
              {
                id: 'frites',
                text: { fr: 'Des frites', es: 'Papas fritas en bastones' },
              },
              {
                id: 'sachet',
                text: { fr: 'Des chips en sachet', es: 'Papas de bolsa' },
              },
              {
                id: 'biscuits',
                text: { fr: 'Des biscuits', es: 'Galletas' },
              },
            ],
            answer: 'frites',
            hint: {
              fr: 'Relis l’encadré : à Londres, on parle l’anglais de Grande-Bretagne.',
              es: 'Vuelve a leer el recuadro: en Londres se habla el inglés de Gran Bretaña.',
            },
            explanation: {
              fr: 'En Grande-Bretagne, « chips » veut dire des frites. Les chips en sachet y sont des « crisps ».',
              es: 'En Gran Bretaña, « chips » son papas fritas en bastones. Las papas de bolsa allí son « crisps ».',
            },
          },
        },
      ],
    },
    {
      id: 'i-like',
      title: {
        fr: 'Dire ce que tu aimes et ce que tu n’aimes pas',
        es: 'Decir lo que te gusta y lo que no te gusta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, Lucía goûte un morceau de fromage. Elle sourit : « I like cheese. » Son grand-père fait la grimace devant le poisson : « I don’t like fish. »\n\n**I like** veut dire « j’aime ». **I don’t like** veut dire « je n’aime pas ». Pour dire que tu adores quelque chose, tu dis **I love** : « I love ice cream. »',
            es: 'En el mercado, Lucía prueba un pedazo de queso. Sonríe: « I like cheese. » Su abuelo hace una mueca delante del pescado: « I don’t like fish. »\n\n**I like** quiere decir « me gusta ». **I don’t like** quiere decir « no me gusta ». Para decir que algo te encanta, dices **I love**: « I love ice cream. »',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois façons de donner ton avis sur un aliment.',
            es: 'Tres maneras de dar tu opinión sobre un alimento.',
          },
          headers: [
            { fr: 'En anglais', es: 'En inglés' },
            { fr: 'En français', es: 'En español' },
          ],
          rows: [
            [
              'I love ice cream.',
              { fr: 'J’adore la glace.', es: 'Me encanta el helado.' },
            ],
            [
              'I like bananas.',
              { fr: 'J’aime les bananes.', es: 'Me gustan los bananos.' },
            ],
            [
              "I don't like fish.",
              {
                fr: 'Je n’aime pas le poisson.',
                es: 'No me gusta el pescado.',
              },
            ],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'La phrase commence par la personne',
            es: 'La frase empieza por la persona',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'I', tag: 'sujet' },
              { text: "don't like", tag: 'verbe' },
              { text: 'fish.' },
            ],
          },
          caption: {
            fr: 'D’abord la personne qui donne son avis, puis le verbe, puis l’aliment.',
            es: 'Primero la persona que da su opinión, luego el verbo y luego el alimento.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pas de « the » devant tes goûts',
            es: 'La persona va primero',
          },
          body: {
            fr: 'En français, tu dis « J’aime **les** pommes ». En anglais, quand tu parles des pommes en général, il n’y a pas de « the » : « I like apples », et non « I like the apples ».\n\n« Je n’aime pas » se dit **I don’t like**. On ne dit ni « I not like » ni « I like not ».',
            es: 'En español, lo que gusta es el sujeto: « me gust**an** las manzanas ». En inglés, el sujeto es la persona: « **I** like apples ». No se dice « Me like apples » ni « Like apples »: el « I » nunca se quita.\n\nTampoco hay « the » cuando hablas de las manzanas en general: « I like apples », no « I like the apples ».',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Avec ou sans -s ?', es: '¿Con -s o sin -s?' },
          body: {
            fr: 'Pour un aliment que tu peux compter (une pomme, deux pommes), mets le nom au pluriel : « I like apples », « I don’t like eggs ».\n\nPour un aliment que tu ne comptes pas, comme le lait, le riz ou le fromage, pas de -s : « I like milk », « I love rice ».',
            es: 'Con un alimento que puedes contar (una manzana, dos manzanas), pon el nombre en plural: « I like apples », « I don’t like eggs ».\n\nCon un alimento que no se cuenta, como la leche, el arroz o el queso, no hay -s: « I like milk », « I love rice ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lucia',
            kind: 'cloze',
            prompt: {
              fr: 'Lucía adore la glace, elle aime les bananes et elle n’aime pas le poisson. Complète ce qu’elle dit.',
              es: 'A Lucía le encanta el helado, le gustan los bananos y no le gusta el pescado. Completa lo que dice.',
            },
            text: 'I {1} ice cream. I {2} bananas. I {3} fish.',
            gaps: [
              { id: '1', options: ['love', 'like', "don't like"], answer: 0 },
              { id: '2', options: ['like', 'likes', 'like the'], answer: 0 },
              {
                id: '3',
                options: ["don't like", 'not like', 'like not'],
                answer: 0,
              },
            ],
            hint: {
              fr: 'Reprends le tableau : adorer, aimer, ne pas aimer.',
              es: 'Vuelve a la tabla: encantar, gustar, no gustar.',
            },
            explanation: {
              fr: '« I love ice cream. I like bananas. I don’t like fish. » Avec « I », « like » ne prend pas de -s, et la négation se fait avec « don’t ».',
              es: '« I love ice cream. I like bananas. I don’t like fish. » Con « I », « like » no lleva -s, y la negación se hace con « don’t ».',
            },
          },
        },
      ],
    },
    {
      id: 'do-you-like',
      title: {
        fr: 'Demander à quelqu’un ce qu’il aime',
        es: 'Preguntarle a alguien qué le gusta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour savoir si ton ami aime le riz, tu demandes : **Do you like rice?** Le petit mot **do** ouvre la question. Il ne se traduit pas.\n\nLa réponse courte reprend ce petit mot : **Yes, I do.** ou **No, I don’t.**',
            es: 'Para saber si a tu amigo le gusta el arroz, preguntas: **Do you like rice?** La palabra corta **do** abre la pregunta. No se traduce.\n\nLa respuesta corta repite esa palabra: **Yes, I do.** o **No, I don’t.**',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Construire la question et la réponse',
            es: 'Construir la pregunta y la respuesta',
          },
          steps: [
            {
              text: {
                fr: 'Tu pars de la phrase « You like rice. » (Tu aimes le riz.)',
                es: 'Partes de la frase « You like rice. » (Te gusta el arroz.)',
              },
            },
            {
              text: {
                fr: 'Tu places **Do** devant : « Do you like rice? » Ta voix monte à la fin.',
                es: 'Pones **Do** delante: « Do you like rice? » Tu voz sube al final.',
              },
            },
            {
              text: {
                fr: 'Ton ami aime le riz : « Yes, I do. » Il ne l’aime pas : « No, I don’t. »',
                es: 'Si a tu amigo le gusta el arroz: « Yes, I do. » Si no le gusta: « No, I don’t. »',
              },
            },
            {
              text: {
                fr: 'Il peut ajouter une phrase entière : « Yes, I do. I love rice. »',
                es: 'Puede añadir una frase entera: « Yes, I do. I love rice. »',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Yes, I like » ne suffit pas',
            es: '« Yes, I like » no basta',
          },
          body: {
            fr: 'En français, tu réponds « Oui, j’aime bien ». En anglais, « Yes, I like. » reste incomplet : après « like », il faut toujours quelque chose.\n\nDis **Yes, I do.** ou une phrase entière : « Yes, I like it. »',
            es: 'En español respondes « Sí, me gusta ». En inglés, « Yes, I like. » queda incompleto: después de « like » siempre tiene que ir algo.\n\nDi **Yes, I do.** o una frase entera: « Yes, I like it. »',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'À toi : un sondage à la maison',
            es: 'Tu turno: una encuesta en casa',
          },
          body: {
            fr: 'Choisis trois aliments. Pose la question à trois personnes de ta maison, en anglais : « Do you like fish? » Si elles ne parlent pas anglais, apprends-leur d’abord à répondre « Yes, I do » ou « No, I don’t ».\n\nNote leurs réponses dans un tableau. Raconte ensuite les résultats à voix haute. Quand tu parles d’une autre personne (he, she, ta sœur), « like » prend un -s : **likes**. « My sister likes rice. »',
            es: 'Elige tres alimentos. Hazles la pregunta en inglés a tres personas de tu casa: « Do you like fish? » Si no hablan inglés, enséñales primero a responder « Yes, I do » o « No, I don’t ».\n\nAnota sus respuestas en una tabla. Después cuenta los resultados en voz alta. Cuando hablas de otra persona (he, she, tu hermana), « like » lleva -s: **likes**. « My sister likes rice. »',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reponse-courte',
            kind: 'choice',
            prompt: {
              fr: 'Ton amie te demande : « Do you like eggs? » Tu n’aimes pas les œufs. Que réponds-tu ?',
              es: 'Tu amiga te pregunta: « Do you like eggs? » No te gustan los huevos. ¿Qué respondes?',
            },
            options: [
              { id: 'dont', text: "No, I don't." },
              { id: 'not', text: 'No, I not.' },
              { id: 'like', text: 'No, I like.' },
              { id: 'do', text: 'Yes, I do.' },
            ],
            answer: 'dont',
            hint: {
              fr: 'La question commence par « Do » : la réponse courte reprend ce mot.',
              es: 'La pregunta empieza con « Do »: la respuesta corta repite esa palabra.',
            },
            explanation: {
              fr: 'À « Do you like…? », on répond avec « do » : « No, I don’t. » « Yes, I do » voudrait dire que tu aimes les œufs.',
              es: 'A « Do you like…? » se responde con « do »: « No, I don’t. » « Yes, I do » querría decir que te gustan los huevos.',
            },
          },
        },
      ],
    },
    {
      id: 'au-cafe',
      title: {
        fr: 'Commander poliment au café',
        es: 'Pedir con cortesía en el café',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au café, tu demandes ce que tu veux avec **Can I have…, please?** « Can I have an orange juice, please? » veut dire « Est-ce que je peux avoir un jus d’orange, s’il vous plaît ? »\n\nQuand on te tend ce que tu as demandé, on te dit souvent **Here you are** (« Voilà »). Tu réponds **Thank you**.',
            es: 'En el café pides lo que quieres con **Can I have…, please?** « Can I have an orange juice, please? » quiere decir « ¿Me da un jugo de naranja, por favor? ».\n\nCuando te entregan lo que pediste, a menudo te dicen **Here you are** (« Aquí tiene »). Respondes **Thank you**.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'a ou an ?', es: '¿a o an?' },
          body: {
            fr: 'Devant un mot qui commence par un son de voyelle, « a » devient **an** : an apple, an orange, an egg, an ice cream.\n\nDevant les autres mots, tu gardes **a** : a banana, a sandwich, a cup of tea.',
            es: 'Delante de una palabra que empieza con sonido de vocal, « a » se convierte en **an**: an apple, an orange, an egg, an ice cream.\n\nDelante de las demás palabras se queda **a**: a banana, a sandwich, a cup of tea.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Kofi et sa mère au café',
            es: 'Kofi y su mamá en el café',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Waiter',
                text: 'Hello! What would you like?',
                translation: {
                  fr: 'Bonjour ! Qu’est-ce que vous désirez ?',
                  es: '¡Hola! ¿Qué desean?',
                },
              },
              {
                speaker: 'Kofi',
                text: 'Can I have an orange juice, please?',
                translation: {
                  fr: 'Est-ce que je peux avoir un jus d’orange, s’il vous plaît ?',
                  es: '¿Me da un jugo de naranja, por favor?',
                },
              },
              {
                speaker: 'Waiter',
                text: 'Of course. Anything else?',
                translation: {
                  fr: 'Bien sûr. Autre chose ?',
                  es: 'Claro. ¿Algo más?',
                },
              },
              {
                speaker: 'Kofi',
                text: 'Yes. Can I have a cheese sandwich, please?',
                translation: {
                  fr: 'Oui. Est-ce que je peux avoir un sandwich au fromage, s’il vous plaît ?',
                  es: 'Sí. ¿Me da un sándwich de queso, por favor?',
                },
              },
              {
                speaker: 'Waiter',
                text: 'Sorry, no cheese today. Do you like egg sandwiches?',
                translation: {
                  fr: 'Désolé, pas de fromage aujourd’hui. Tu aimes les sandwichs à l’œuf ?',
                  es: 'Lo siento, hoy no hay queso. ¿Te gustan los sándwiches de huevo?',
                },
              },
              {
                speaker: 'Kofi',
                text: 'Yes, I do. An egg sandwich, please.',
                translation: {
                  fr: 'Oui. Un sandwich à l’œuf, s’il vous plaît.',
                  es: 'Sí. Un sándwich de huevo, por favor.',
                },
              },
              {
                speaker: 'Mum',
                text: 'And can I have a cup of tea with milk, please?',
                translation: {
                  fr: 'Et est-ce que je peux avoir une tasse de thé au lait, s’il vous plaît ?',
                  es: '¿Y me da una taza de té con leche, por favor?',
                },
              },
              {
                speaker: 'Waiter',
                text: "Here you are. That's six pounds, please.",
                translation: {
                  fr: 'Voilà. Ça fait six livres, s’il vous plaît.',
                  es: 'Aquí tienen. Son seis libras, por favor.',
                },
              },
              {
                speaker: 'Mum',
                text: 'Here you are.',
                translation: { fr: 'Voilà.', es: 'Aquí tiene.' },
              },
              {
                speaker: 'Waiter',
                text: 'Thank you. Enjoy your meal!',
                translation: {
                  fr: 'Merci. Bon appétit !',
                  es: 'Gracias. ¡Buen provecho!',
                },
              },
              {
                speaker: 'Kofi',
                text: 'Thank you. Goodbye!',
                translation: {
                  fr: 'Merci. Au revoir !',
                  es: 'Gracias. ¡Adiós!',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute la scène deux fois. Joue-la ensuite avec un adulte : tu es Kofi et l’adulte est le serveur. Puis échangez les rôles.',
            es: 'Escucha la escena dos veces. Después actúala con un adulto: tú eres Kofi y el adulto es el mesero. Luego intercambien los papeles.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Deux sons à soigner',
            es: 'Dos sonidos que cuidar',
          },
          body: {
            fr: 'Dans **have**, le h s’entend : c’est un petit souffle, comme quand tu embues une vitre. Ne dis pas « Can I ’ave ».\n\nDans **thank you**, le bout de ta langue touche tes dents du haut et tu souffles. Ne dis pas « sank you ».',
            es: 'En **thank you**, la punta de la lengua se asoma entre los dientes y soplas. No digas « tank you ».\n\nEn **have**, la h es un soplo suave, como cuando empañas un vidrio. Es más suave que la « j » de « jugo ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-commande',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Remets les mots dans l’ordre pour demander poliment un verre de lait.',
              es: 'Ordena las palabras para pedir con cortesía un vaso de leche.',
            },
            items: [
              { id: 'can', text: 'Can' },
              { id: 'i', text: 'I' },
              { id: 'have', text: 'have' },
              { id: 'a', text: 'a' },
              { id: 'glass', text: 'glass' },
              { id: 'of', text: 'of' },
              { id: 'milk', text: 'milk,' },
              { id: 'please', text: 'please?' },
            ],
            hint: {
              fr: 'La demande commence par « Can I have » et finit par le mot poli.',
              es: 'El pedido empieza con « Can I have » y termina con la palabra amable.',
            },
            explanation: {
              fr: '« Can I have a glass of milk, please? » Le mot « please » vient à la fin.',
              es: '« Can I have a glass of milk, please? » La palabra « please » va al final.',
            },
          },
        },
      ],
    },
    {
      id: 'au-marche',
      title: {
        fr: 'Lire une scène au marché, puis écrire tes goûts',
        es: 'Leer una escena en el mercado y escribir tus gustos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Lucía et son grand-père font les courses. Écoute le texte une première fois sans le lire. Écoute-le ensuite en suivant les mots, puis relis-le seul, à voix haute.',
            es: 'Lucía y su abuelo hacen las compras. Escucha el texto una primera vez sin leerlo. Después escúchalo siguiendo las palabras y luego reléelo solo, en voz alta.',
          },
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'At the market',
          paragraphs: [
            "It's Saturday morning. Lucía and her grandad go to the market.",
            'There are red apples, yellow bananas and big oranges. Lucía loves bananas. Grandad likes oranges.',
            'Grandad says: "Can I have six oranges, please?" The man says: "Here you are. That\'s two pounds."',
            'Lucía sees the fish. "I don\'t like fish," she says. "Do you like cheese?" asks Grandad. "Yes, I do!"',
            'Then they go to a café. Lucía has an orange juice and Grandad has a cup of tea with milk.',
          ],
          glossary: [
            {
              word: 'grandad',
              meaning: { fr: 'papi, grand-père', es: 'abuelito, abuelo' },
            },
            {
              word: 'the market',
              meaning: { fr: 'le marché', es: 'el mercado' },
            },
            { word: 'there are', meaning: { fr: 'il y a', es: 'hay' } },
            { word: 'says', meaning: { fr: 'dit', es: 'dice' } },
            { word: 'asks', meaning: { fr: 'demande', es: 'pregunta' } },
            {
              word: "That's two pounds.",
              meaning: { fr: 'Ça fait deux livres.', es: 'Son dos libras.' },
            },
            { word: 'then', meaning: { fr: 'ensuite', es: 'después' } },
            {
              word: 'a cup of tea',
              meaning: { fr: 'une tasse de thé', es: 'una taza de té' },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lecture',
            kind: 'multi',
            prompt: {
              fr: 'Qu’est-ce qui est vrai dans le texte ?',
              es: '¿Qué es verdad en el texto?',
            },
            options: [
              {
                id: 'bananes',
                text: {
                  fr: 'Lucía adore les bananes.',
                  es: 'A Lucía le encantan los bananos.',
                },
              },
              {
                id: 'six-oranges',
                text: {
                  fr: 'Le grand-père achète six oranges.',
                  es: 'El abuelo compra seis naranjas.',
                },
              },
              {
                id: 'poisson',
                text: {
                  fr: 'Lucía aime le poisson.',
                  es: 'A Lucía le gusta el pescado.',
                },
              },
              {
                id: 'six-livres',
                text: {
                  fr: 'Les oranges coûtent six livres.',
                  es: 'Las naranjas cuestan seis libras.',
                },
              },
              {
                id: 'the-au-lait',
                text: {
                  fr: 'Le grand-père boit un thé au lait.',
                  es: 'El abuelo toma un té con leche.',
                },
              },
            ],
            answers: ['bananes', 'six-oranges', 'the-au-lait'],
            hint: {
              fr: 'Pour chaque phrase, retrouve la ligne du texte qui en parle.',
              es: 'Para cada frase, busca la línea del texto que habla de eso.',
            },
            explanation: {
              fr: '« Lucía loves bananas », « six oranges » et « a cup of tea with milk » sont dans le texte. Lucía dit « I don’t like fish », et les oranges coûtent « two pounds » : deux livres.',
              es: '« Lucía loves bananas », « six oranges » y « a cup of tea with milk » están en el texto. Lucía dice « I don’t like fish », y las naranjas cuestan « two pounds »: dos libras.',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Le thé au lait et le fish and chips',
            es: 'El té con leche y el fish and chips',
          },
          body: {
            fr: 'En Grande-Bretagne, beaucoup de gens boivent leur thé avec un peu de lait. On paie en livres sterling : le signe est **£**, et une livre se partage en 100 pence.\n\nUn plat très connu est le **fish and chips** : du poisson frit dans une pâte, servi avec des frites. On l’achète souvent à emporter.',
            es: 'En Gran Bretaña, mucha gente toma el té con un poco de leche. Se paga en libras esterlinas: el signo es **£**, y una libra se divide en 100 peniques (pence).\n\nUn plato muy conocido es el **fish and chips**: pescado frito rebozado, servido con papas fritas. A menudo se compra para llevar.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'À toi : écris tes goûts',
            es: 'Tu turno: escribe tus gustos',
          },
          body: {
            fr: 'Dans ton cahier, écris trois phrases : une avec **I love**, une avec **I like**, une avec **I don’t like**. Par exemple : « I love rice. I like apples. I don’t like milk. »\n\nLis-les à un adulte. Demande-lui ensuite, en anglais, s’il aime les mêmes aliments : « Do you like rice? »',
            es: 'En tu cuaderno, escribe tres frases: una con **I love**, una con **I like** y una con **I don’t like**. Por ejemplo: « I love rice. I like apples. I don’t like milk. »\n\nLéeselas a un adulto. Después pregúntale en inglés si le gustan los mismos alimentos: « Do you like rice? »',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: '**I love** (j’adore), **I like** (j’aime), **I don’t like** (je n’aime pas). La phrase commence toujours par la personne : « I like rice ».',
      es: '**I love** (me encanta), **I like** (me gusta), **I don’t like** (no me gusta). La frase siempre empieza por la persona: « I like rice ».',
    },
    {
      fr: 'Pour parler d’un aliment en général, pas de « the » : « I like apples ».',
      es: 'Para hablar de un alimento en general, no se usa « the »: « I like apples ».',
    },
    {
      fr: '**Do you like…?** pose la question. On répond **Yes, I do** ou **No, I don’t**.',
      es: '**Do you like…?** hace la pregunta. Se responde **Yes, I do** o **No, I don’t**.',
    },
    {
      fr: '**Can I have…, please?** sert à demander poliment. On te tend la chose avec **Here you are** et tu dis **Thank you**.',
      es: '**Can I have…, please?** sirve para pedir con cortesía. Te entregan la cosa con **Here you are** y dices **Thank you**.',
    },
    {
      fr: '**an** devant un son de voyelle (an apple, an egg), **a** devant les autres (a banana).',
      es: '**an** delante de un sonido de vocal (an apple, an egg), **a** delante de los demás (a banana).',
    },
  ],
  terms: [
    {
      term: 'I like / I don’t like',
      definition: {
        fr: 'J’aime / je n’aime pas. La personne vient en premier.',
        es: 'Me gusta / no me gusta. La persona va primero.',
      },
    },
    {
      term: 'Do you like…?',
      definition: {
        fr: 'Est-ce que tu aimes… ? Le mot « do » ouvre la question.',
        es: '¿Te gusta…? La palabra « do » abre la pregunta.',
      },
    },
    {
      term: 'Can I have…, please?',
      definition: {
        fr: 'La façon polie de demander quelque chose au café ou au marché.',
        es: 'La manera amable de pedir algo en el café o en el mercado.',
      },
    },
    {
      term: 'Here you are',
      definition: {
        fr: 'Ce qu’on dit en tendant quelque chose : « Voilà ».',
        es: 'Lo que se dice al entregar algo: « Aquí tiene ».',
      },
    },
    {
      term: 'chips / crisps',
      definition: {
        fr: 'En Grande-Bretagne, les frites et les chips en sachet. Aux États-Unis : fries et chips.',
        es: 'En Gran Bretaña, las papas fritas en bastones y las papas de bolsa. En Estados Unidos: fries y chips.',
      },
    },
    {
      term: 'pound (£)',
      definition: {
        fr: 'La livre, la monnaie du Royaume-Uni. Une livre vaut 100 pence.',
        es: 'La libra, la moneda del Reino Unido. Una libra vale 100 peniques.',
      },
    },
  ],
  practice: [
    {
      id: 'nommer-aliments',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot anglais à son sens.',
        es: 'Une cada palabra en inglés con su significado.',
      },
      pairs: [
        { id: 'bread', left: 'bread', right: { fr: 'du pain', es: 'pan' } },
        {
          id: 'cheese',
          left: 'cheese',
          right: { fr: 'du fromage', es: 'queso' },
        },
        { id: 'milk', left: 'milk', right: { fr: 'du lait', es: 'leche' } },
        { id: 'egg', left: 'an egg', right: { fr: 'un œuf', es: 'un huevo' } },
        {
          id: 'fish',
          left: 'fish',
          right: { fr: 'du poisson', es: 'pescado' },
        },
        {
          id: 'chicken',
          left: 'chicken',
          right: { fr: 'du poulet', es: 'pollo' },
        },
      ],
      hint: {
        fr: 'Commence par les mots dont tu es sûr. Les derniers se placent ensuite.',
        es: 'Empieza por las palabras de las que estás seguro. Las últimas se colocan después.',
      },
      explanation: {
        fr: 'bread = pain, cheese = fromage, milk = lait, egg = œuf, fish = poisson, chicken = poulet.',
        es: 'bread = pan, cheese = queso, milk = leche, egg = huevo, fish = pescado, chicken = pollo.',
      },
    },
    {
      id: 'manger-boire',
      kind: 'classify',
      prompt: {
        fr: 'Est-ce qu’on le mange ou est-ce qu’on le boit ?',
        es: '¿Se come o se bebe?',
      },
      categories: [
        { id: 'manger', label: { fr: 'On le mange', es: 'Se come' } },
        { id: 'boire', label: { fr: 'On le boit', es: 'Se bebe' } },
      ],
      items: [
        { id: 'rice', text: 'rice', category: 'manger' },
        { id: 'water', text: 'water', category: 'boire' },
        { id: 'biscuits', text: 'biscuits', category: 'manger' },
        { id: 'tea', text: 'tea', category: 'boire' },
        { id: 'chicken', text: 'chicken', category: 'manger' },
        { id: 'orange-juice', text: 'orange juice', category: 'boire' },
        { id: 'bread', text: 'bread', category: 'manger' },
        { id: 'milk', text: 'milk', category: 'boire' },
      ],
      hint: {
        fr: 'Dis chaque mot à voix haute et pense à la carte qui allait avec.',
        es: 'Di cada palabra en voz alta y piensa en la tarjeta que le correspondía.',
      },
      explanation: {
        fr: 'On mange rice (riz), biscuits, chicken (poulet) et bread (pain). On boit water (eau), tea (thé), orange juice (jus d’orange) et milk (lait).',
        es: 'Se comen rice (arroz), biscuits (galletas), chicken (pollo) y bread (pan). Se beben water (agua), tea (té), orange juice (jugo de naranja) y milk (leche).',
      },
    },
    {
      id: 'grimace',
      kind: 'choice',
      prompt: {
        fr: 'Ton ami fait la grimace devant son assiette de poisson. Que dit-il ?',
        es: 'Tu amigo hace una mueca delante de su plato de pescado. ¿Qué dice?',
      },
      visual: { kind: 'picture', glyph: '🐟' },
      options: [
        { id: 'dont', text: "I don't like fish." },
        { id: 'like', text: 'I like fish.' },
        { id: 'not', text: 'I not like fish.' },
        { id: 'like-not', text: 'I like not fish.' },
      ],
      answer: 'dont',
      hint: {
        fr: 'Il n’aime pas. Quel petit mot se place avant « like » ?',
        es: 'No le gusta. ¿Qué palabra corta va antes de « like »?',
      },
      explanation: {
        fr: '« Je n’aime pas » se dit « I don’t like ». « Don’t » se place avant le verbe.',
        es: '« No me gusta » se dice « I don’t like ». « Don’t » va antes del verbo.',
      },
    },
    {
      id: 'sans-the',
      kind: 'truefalse',
      prompt: {
        fr: '« I like the bananas » est la bonne façon de dire que tu aimes les bananes en général.',
        es: '« I like the bananas » es la manera correcta de decir que te gustan los bananos en general.',
      },
      answer: false,
      hint: {
        fr: 'Relis l’encadré qui parle de « the », dans la section sur « I like ».',
        es: 'Vuelve a leer el recuadro que habla de « the », en la sección de « I like ».',
      },
      explanation: {
        fr: 'Faux. Pour parler des bananes en général, pas de « the » : « I like bananas ».',
        es: 'Falso. Para hablar de los bananos en general, no se usa « the »: « I like bananas ».',
      },
    },
    {
      id: 'pluriel-oeufs',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le mot qui manque pour dire que tu aimes les œufs : « I like ___. »',
        es: 'Escribe la palabra que falta para decir que te gustan los huevos: « I like ___. »',
      },
      answers: ['eggs'],
      hint: {
        fr: 'Les œufs se comptent : un œuf, deux œufs. Le nom se met donc au pluriel.',
        es: 'Los huevos se cuentan: un huevo, dos huevos. Entonces el nombre va en plural.',
      },
      explanation: {
        fr: '« I like eggs. » Un œuf se compte, donc le nom prend un -s, et il n’y a pas de « the ».',
        es: '« I like eggs. » Un huevo se cuenta, así que el nombre lleva -s, y no hay « the ».',
      },
    },
    {
      id: 'reponses-courtes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète ces petits dialogues.',
        es: 'Completa estos diálogos cortos.',
      },
      text: 'Do you like rice? Yes, I {1}. Do you like milk? No, I {2}. {3} you like cake? Yes, I do.',
      gaps: [
        { id: '1', options: ['do', 'like', 'am'], answer: 0 },
        { id: '2', options: ["don't", 'not', "doesn't"], answer: 0 },
        { id: '3', options: ['Do', 'Are', 'Like'], answer: 0 },
      ],
      hint: {
        fr: 'La question et la réponse courte utilisent le même petit mot.',
        es: 'La pregunta y la respuesta corta usan la misma palabra corta.',
      },
      explanation: {
        fr: '« Yes, I do », « No, I don’t ». La question commence par « Do » : « Do you like cake? »',
        es: '« Yes, I do », « No, I don’t ». La pregunta empieza con « Do »: « Do you like cake? »',
      },
    },
    {
      id: 'ordre-question',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander à ton ami s’il aime la glace.',
        es: 'Ordena las palabras para preguntarle a tu amigo si le gusta el helado.',
      },
      items: [
        { id: 'do', text: 'Do' },
        { id: 'you', text: 'you' },
        { id: 'like', text: 'like' },
        { id: 'ice-cream', text: 'ice cream?' },
      ],
      hint: {
        fr: 'Le mot qui ouvre la question vient avant la personne.',
        es: 'La palabra que abre la pregunta va antes de la persona.',
      },
      explanation: {
        fr: '« Do you like ice cream? » D’abord « Do », puis « you », puis le verbe et l’aliment.',
        es: '« Do you like ice cream? » Primero « Do », luego « you » y luego el verbo y el alimento.',
      },
    },
    {
      id: 'a-ou-an',
      kind: 'classify',
      prompt: {
        fr: 'Dit-on « a » ou « an » devant ces mots ?',
        es: '¿Se dice « a » o « an » delante de estas palabras?',
      },
      categories: [
        { id: 'a', label: 'a' },
        { id: 'an', label: 'an' },
      ],
      items: [
        { id: 'apple', text: 'apple', category: 'an' },
        { id: 'banana', text: 'banana', category: 'a' },
        { id: 'egg', text: 'egg', category: 'an' },
        { id: 'sandwich', text: 'sandwich', category: 'a' },
        { id: 'orange', text: 'orange', category: 'an' },
        { id: 'cup', text: 'cup of tea', category: 'a' },
        { id: 'ice-cream', text: 'ice cream', category: 'an' },
        { id: 'glass', text: 'glass of milk', category: 'a' },
      ],
      hint: {
        fr: 'Dis chaque mot à voix haute : commence-t-il par un son de voyelle ?',
        es: 'Di cada palabra en voz alta: ¿empieza con sonido de vocal?',
      },
      explanation: {
        fr: 'Apple, egg, orange et ice cream commencent par un son de voyelle : « an ». Les autres prennent « a ».',
        es: 'Apple, egg, orange e ice cream empiezan con sonido de vocal: « an ». Las demás llevan « a ».',
      },
    },
    {
      id: 'demander-eau',
      kind: 'choice',
      prompt: {
        fr: 'Au café, tu as soif. Quelle phrase demande poliment un verre d’eau ?',
        es: 'En el café tienes sed. ¿Qué frase pide con cortesía un vaso de agua?',
      },
      options: [
        { id: 'can', text: 'Can I have a glass of water, please?' },
        { id: 'want', text: 'I want water.' },
        { id: 'give', text: 'Give me water.' },
        { id: 'have-i', text: 'Have I a glass of water, please?' },
      ],
      answer: 'can',
      hint: {
        fr: 'Cherche la phrase qui commence comme la demande de Kofi et qui finit par le mot poli.',
        es: 'Busca la frase que empieza como el pedido de Kofi y termina con la palabra amable.',
      },
      explanation: {
        fr: '« Can I have…, please? » est la demande polie. « I want » et « Give me » paraissent secs au café.',
        es: '« Can I have…, please? » es el pedido amable. « I want » y « Give me » suenan bruscos en un café.',
      },
    },
    {
      id: 'anglais-americain',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot de Grande-Bretagne au mot qu’on emploie aux États-Unis.',
        es: 'Une cada palabra de Gran Bretaña con la palabra que se usa en Estados Unidos.',
      },
      pairs: [
        { id: 'frites', left: 'chips', right: 'French fries' },
        { id: 'biscuits', left: 'biscuits', right: 'cookies' },
        { id: 'sachet', left: 'crisps', right: 'chips' },
      ],
      hint: {
        fr: 'Pense à ce que chaque mot désigne : des frites, des biscuits, des chips en sachet.',
        es: 'Piensa en lo que nombra cada palabra: papas fritas en bastones, galletas, papas de bolsa.',
      },
      explanation: {
        fr: 'Les frites : chips en Grande-Bretagne, French fries aux États-Unis. Les biscuits : biscuits, puis cookies. Les chips en sachet : crisps, puis chips.',
        es: 'Las papas fritas en bastones: chips en Gran Bretaña, French fries en Estados Unidos. Las galletas: biscuits y cookies. Las papas de bolsa: crisps y chips.',
      },
    },
    {
      id: 'probleme-addition',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Au café, un jus d’orange coûte 2 livres et un sandwich à l’œuf coûte 3 livres. Kofi dit : « Can I have an orange juice and an egg sandwich, please? » Combien paie-t-il ?',
        es: 'En el café, un jugo de naranja cuesta 2 libras y un sándwich de huevo cuesta 3 libras. Kofi dice: « Can I have an orange juice and an egg sandwich, please? » ¿Cuánto paga?',
      },
      answers: ['5'],
      suffix: { fr: 'livres', es: 'libras' },
      hint: {
        fr: 'Cherche les deux choses que Kofi demande, puis le prix de chacune.',
        es: 'Busca las dos cosas que pide Kofi y luego el precio de cada una.',
      },
      explanation: {
        fr: 'Kofi demande un jus d’orange (2 livres) et un sandwich à l’œuf (3 livres) : 2 + 3 = 5 livres.',
        es: 'Kofi pide un jugo de naranja (2 libras) y un sándwich de huevo (3 libras): 2 + 3 = 5 libras.',
      },
    },
    {
      id: 'probleme-sondage',
      kind: 'choice',
      prompt: {
        fr: 'Dans ton sondage, Lin répond « Yes, I do » à « Do you like rice? ». Comment racontes-tu sa réponse en anglais ?',
        es: 'En tu encuesta, Lin responde « Yes, I do » a « Do you like rice? ». ¿Cómo cuentas su respuesta en inglés?',
      },
      options: [
        { id: 'likes', text: 'Lin likes rice.' },
        { id: 'like', text: 'Lin like rice.' },
        { id: 'the', text: 'Lin likes the rice.' },
        { id: 'do', text: 'Lin do rice.' },
      ],
      answer: 'likes',
      hint: {
        fr: 'Lin, c’est « he » ou « she ». Que prend le verbe avec « he » et « she » ?',
        es: 'Lin es « he » o « she ». ¿Qué lleva el verbo con « he » y « she »?',
      },
      explanation: {
        fr: 'Lin aime le riz. Avec « he » ou « she », le verbe prend un -s, et il n’y a pas de « the » : « Lin likes rice ».',
        es: 'A Lin le gusta el arroz. Con « he » o « she », el verbo lleva -s, y no hay « the »: « Lin likes rice ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-fruits',
      kind: 'multi',
      prompt: {
        fr: 'Quels mots désignent des fruits ?',
        es: '¿Qué palabras nombran frutas?',
      },
      options: [
        { id: 'apple', text: 'apple' },
        { id: 'banana', text: 'banana' },
        { id: 'orange', text: 'orange' },
        { id: 'egg', text: 'egg' },
        { id: 'cheese', text: 'cheese' },
      ],
      answers: ['apple', 'banana', 'orange'],
      explanation: {
        fr: 'Apple (pomme), banana (banane) et orange sont des fruits. Egg est un œuf et cheese du fromage.',
        es: 'Apple (manzana), banana (banano) y orange (naranja) son frutas. Egg es un huevo y cheese es queso.',
      },
    },
    {
      id: 'quiz-en-general',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase dit que tu aimes les pommes en général ?',
        es: '¿Qué frase dice que te gustan las manzanas en general?',
      },
      options: [
        { id: 'juste', text: 'I like apples.' },
        { id: 'the', text: 'I like the apples.' },
        { id: 'apple', text: 'I like apple.' },
        { id: 'me', text: 'Me like apples.' },
      ],
      answer: 'juste',
      explanation: {
        fr: '« I like apples » : la personne d’abord, pas de « the », et le pluriel car les pommes se comptent.',
        es: '« I like apples »: primero la persona, sin « the », y en plural porque las manzanas se cuentan.',
      },
    },
    {
      id: 'quiz-traduire',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris en anglais : « Je n’aime pas le fromage. »',
        es: 'Escribe en inglés: « No me gusta el queso. »',
      },
      answers: [
        "I don't like cheese",
        "I don't like cheese.",
        'I don’t like cheese',
        'I don’t like cheese.',
        'I do not like cheese',
        'I do not like cheese.',
      ],
      explanation: {
        fr: '« I don’t like cheese. » Le fromage ne se compte pas, donc pas de -s, et pas de « the ».',
        es: '« I don’t like cheese. » El queso no se cuenta, así que no lleva -s, y no hay « the ».',
      },
    },
    {
      id: 'quiz-question',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour demander à quelqu’un s’il aime les bananes.',
        es: 'Ordena las palabras para preguntarle a alguien si le gustan los bananos.',
      },
      items: [
        { id: 'do', text: 'Do' },
        { id: 'you', text: 'you' },
        { id: 'like', text: 'like' },
        { id: 'bananas', text: 'bananas?' },
      ],
      explanation: {
        fr: '« Do you like bananas? » Le mot « Do » ouvre la question.',
        es: '« Do you like bananas? » La palabra « Do » abre la pregunta.',
      },
    },
    {
      id: 'quiz-reponse',
      kind: 'choice',
      prompt: {
        fr: 'On te demande : « Do you like tea? » Tu aimes le thé. Que réponds-tu ?',
        es: 'Te preguntan: « Do you like tea? » Te gusta el té. ¿Qué respondes?',
      },
      options: [
        { id: 'do', text: 'Yes, I do.' },
        { id: 'like', text: 'Yes, I like.' },
        { id: 'am', text: 'Yes, I am.' },
        { id: 'does', text: 'Yes, I does.' },
      ],
      answer: 'do',
      explanation: {
        fr: 'La réponse courte reprend « do » : « Yes, I do. » « Yes, I like » est incomplet.',
        es: 'La respuesta corta repite « do »: « Yes, I do. » « Yes, I like » queda incompleto.',
      },
    },
    {
      id: 'quiz-commander',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la scène au café.',
        es: 'Completa la escena en el café.',
      },
      text: '{1} I have an apple, {2}? Here you {3}. Thank you.',
      gaps: [
        { id: '1', options: ['Can', 'Do', 'Am'], answer: 0 },
        { id: '2', options: ['please', 'thank you', 'sorry'], answer: 0 },
        { id: '3', options: ['are', 'is', 'have'], answer: 0 },
      ],
      explanation: {
        fr: '« Can I have an apple, please? » « Here you are. » « Thank you. »',
        es: '« Can I have an apple, please? » « Here you are. » « Thank you. »',
      },
    },
    {
      id: 'quiz-an',
      kind: 'truefalse',
      prompt: {
        fr: '« Can I have a orange juice, please? » est correct.',
        es: '« Can I have a orange juice, please? » es correcto.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. « Orange » commence par un son de voyelle : on dit « an orange juice ».',
        es: 'Falso. « Orange » empieza con sonido de vocal: se dice « an orange juice ».',
      },
    },
    {
      id: 'quiz-lecture',
      kind: 'choice',
      prompt: {
        fr: 'Dans le texte « At the market », combien le grand-père paie-t-il ses oranges ?',
        es: 'En el texto « At the market », ¿cuánto paga el abuelo por sus naranjas?',
      },
      options: [
        { id: 'deux', text: { fr: 'Deux livres', es: 'Dos libras' } },
        { id: 'six', text: { fr: 'Six livres', es: 'Seis libras' } },
        { id: 'douze', text: { fr: 'Douze livres', es: 'Doce libras' } },
      ],
      answer: 'deux',
      explanation: {
        fr: 'Le marchand dit « That’s two pounds » : deux livres pour les six oranges ensemble. Le six, c’est le nombre d’oranges.',
        es: 'El vendedor dice « That’s two pounds »: dos libras por las seis naranjas juntas. El seis es el número de naranjas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'j-aime',
      front: {
        fr: 'Comment dis-tu « J’aime le riz » ?',
        es: '¿Cómo dices « Me gusta el arroz »?',
      },
      back: 'I like rice.',
    },
    {
      id: 'je-n-aime-pas',
      front: {
        fr: 'Comment dis-tu « Je n’aime pas le poisson » ?',
        es: '¿Cómo dices « No me gusta el pescado »?',
      },
      back: "I don't like fish.",
    },
    {
      id: 'demander-gout',
      front: {
        fr: 'Comment demandes-tu à quelqu’un s’il aime la glace ?',
        es: '¿Cómo le preguntas a alguien si le gusta el helado?',
      },
      back: 'Do you like ice cream?',
    },
    {
      id: 'reponses',
      front: {
        fr: 'Quelles sont les deux réponses courtes à « Do you like…? » ?',
        es: '¿Cuáles son las dos respuestas cortas a « Do you like…? »?',
      },
      back: "Yes, I do. / No, I don't.",
    },
    {
      id: 'commander',
      front: {
        fr: 'Comment demandes-tu poliment un jus d’orange ?',
        es: '¿Cómo pides con cortesía un jugo de naranja?',
      },
      back: 'Can I have an orange juice, please?',
    },
    {
      id: 'here-you-are',
      front: {
        fr: 'Que veut dire « Here you are » ?',
        es: '¿Qué quiere decir « Here you are »?',
      },
      back: {
        fr: 'Voilà : on le dit en tendant quelque chose.',
        es: 'Aquí tiene: se dice al entregar algo.',
      },
    },
    {
      id: 'chips',
      front: {
        fr: 'Que sont des « chips » en Grande-Bretagne ?',
        es: '¿Qué son « chips » en Gran Bretaña?',
      },
      back: {
        fr: 'Des frites. Les chips en sachet sont des « crisps ».',
        es: 'Papas fritas en bastones. Las papas de bolsa son « crisps ».',
      },
    },
  ],
}
