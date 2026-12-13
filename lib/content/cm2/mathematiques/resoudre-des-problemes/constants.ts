import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_RESOUDRE_DES_PROBLEMES: Lesson = {
  slug: 'resoudre-des-problemes',
  title: {
    fr: 'Résoudre un problème en plusieurs étapes',
    es: 'Resolver un problema de varios pasos',
  },
  summary: {
    fr: 'Tu vas lire un énoncé, le dessiner avec des barres, choisir les opérations, vérifier ton résultat et écrire une phrase réponse.',
    es: 'Vas a leer un enunciado, dibujarlo con barras, elegir las operaciones, comprobar tu resultado y escribir una frase de respuesta.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais repérer la question et les données utiles d’un énoncé.',
      es: 'Sé encontrar la pregunta y los datos útiles de un enunciado.',
    },
    {
      fr: 'Je sais représenter un problème par un schéma en barres, avec « de plus », « fois plus » ou une fraction.',
      es: 'Sé representar un problema con un modelo de barras, con «más que», «veces más» o una fracción.',
    },
    {
      fr: 'Je sais choisir les opérations et les enchaîner dans le bon ordre.',
      es: 'Sé elegir las operaciones y encadenarlas en el orden correcto.',
    },
    {
      fr: 'Je sais vérifier un résultat avec un ordre de grandeur et écrire une phrase réponse.',
      es: 'Sé comprobar un resultado con una estimación y escribir una frase de respuesta.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'comprendre',
      title: {
        fr: 'Comprendre ce que l’on cherche',
        es: 'Entender qué se busca',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un problème raconte une petite histoire avec des nombres, puis pose une question. Le texte du problème s’appelle l’**énoncé**. Lis-le deux fois : une fois pour l’histoire, une fois pour les nombres.',
            es: 'Un problema cuenta una pequeña historia con números y luego hace una pregunta. El texto del problema se llama *énoncé* (**enunciado**). Léelo dos veces: una vez para la historia y otra para los números.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Le problème de Kofi', es: 'El problema de Kofi' },
          body: {
            fr: 'Kofi arrive au marché à 7 h. Il achète 3 kg de mangues à 2,50 € le kilo et un ananas à 1,80 €. Il paie avec un billet de 10 €.\n\n**Combien d’argent la marchande lui rend-elle ?**',
            es: 'Kofi llega al mercado a las 7. Compra 3 kg de mangos a 2,50 € el kilo y una piña a 1,80 €. Paga con un billete de 10 €.\n\n**¿Cuánto dinero le devuelve la vendedora?**',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trier les données de l’énoncé',
            es: 'Clasificar los datos del enunciado',
          },
          headers: [
            { fr: 'Donnée', es: 'Dato' },
            { fr: 'Sert à répondre ?', es: '¿Sirve para responder?' },
          ],
          rows: [
            [
              { fr: 'Kofi arrive à 7 h.', es: 'Kofi llega a las 7.' },
              {
                fr: 'Non : l’heure ne change pas les prix.',
                es: 'No: la hora no cambia los precios.',
              },
            ],
            [
              {
                fr: '3 kg de mangues à 2,50 € le kilo',
                es: '3 kg de mangos a 2,50 € el kilo',
              },
              {
                fr: 'Oui : le prix des mangues.',
                es: 'Sí: el precio de los mangos.',
              },
            ],
            [
              { fr: 'un ananas à 1,80 €', es: 'una piña a 1,80 €' },
              {
                fr: 'Oui : il s’ajoute aux mangues.',
                es: 'Sí: se suma a los mangos.',
              },
            ],
            [
              { fr: 'un billet de 10 €', es: 'un billete de 10 €' },
              {
                fr: 'Oui : c’est ce que Kofi donne.',
                es: 'Sí: es lo que Kofi entrega.',
              },
            ],
          ],
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: '**Comprendre** : je lis l’énoncé et je repère la question.',
              es: '**Entender**: leo el enunciado y encuentro la pregunta.',
            },
            {
              fr: '**Représenter** : je dessine un schéma.',
              es: '**Representar**: dibujo un modelo.',
            },
            {
              fr: '**Calculer** : je choisis les opérations et je les fais dans le bon ordre.',
              es: '**Calcular**: elijo las operaciones y las hago en el orden correcto.',
            },
            {
              fr: '**Répondre** : je vérifie le résultat, puis j’écris une phrase réponse.',
              es: '**Responder**: compruebo el resultado y luego escribo una frase de respuesta.',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-question',
            kind: 'choice',
            prompt: {
              fr: 'Que cherche-t-on dans le problème de Kofi ?',
              es: '¿Qué se busca en el problema de Kofi?',
            },
            options: [
              {
                id: 'rendu',
                text: {
                  fr: 'L’argent que la marchande rend à Kofi',
                  es: 'El dinero que la vendedora le devuelve a Kofi',
                },
              },
              {
                id: 'mangues',
                text: {
                  fr: 'Le prix des mangues',
                  es: 'El precio de los mangos',
                },
              },
              {
                id: 'total',
                text: {
                  fr: 'Le prix de toutes les courses',
                  es: 'El precio de todas las compras',
                },
              },
              {
                id: 'heure',
                text: {
                  fr: 'L’heure où Kofi arrive',
                  es: 'La hora a la que llega Kofi',
                },
              },
            ],
            answer: 'rendu',
            hint: {
              fr: 'Relis la phrase qui finit par un point d’interrogation.',
              es: 'Vuelve a leer la oración que termina con un signo de interrogación.',
            },
            explanation: {
              fr: 'La question demande ce que la marchande rend. Le prix des mangues et le prix total sont des étapes pour y arriver.',
              es: 'La pregunta pide lo que devuelve la vendedora. El precio de los mangos y el precio total son pasos para llegar ahí.',
            },
          },
        },
      ],
    },
    {
      id: 'representer',
      title: {
        fr: 'Dessiner un schéma en barres',
        es: 'Dibujar un modelo de barras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une longueur peut montrer un nombre : une longue barre pour un grand nombre, une courte pour un petit. Ce dessin s’appelle un **schéma en barres**. Un point d’interrogation marque ce que l’on cherche.\n\nLe schéma montre tout de suite qui a le plus. Il aide à choisir l’opération.',
            es: 'Una longitud puede mostrar un número: una barra larga para un número grande y una corta para uno pequeño. Este dibujo se llama *schéma en barres* (**modelo de barras**). Un signo de interrogación marca lo que se busca.\n\nEl modelo muestra enseguida quién tiene más. Ayuda a elegir la operación.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Ana et Leo comptent leurs billes',
            es: 'Ana y Leo cuentan sus canicas',
          },
          steps: [
            {
              text: {
                fr: '« Ana a 48 billes. Leo a 15 billes de plus qu’Ana. Combien de billes ont-ils en tout ? »',
                es: '«Ana tiene 48 canicas. Leo tiene 15 canicas más que Ana. ¿Cuántas canicas tienen entre los dos?»',
              },
            },
            {
              text: {
                fr: 'Je dessine la barre d’Ana : 48. Leo en a plus, donc sa barre est plus longue : la même longueur, plus un morceau de 15.',
                es: 'Dibujo la barra de Ana: 48. Leo tiene más, así que su barra es más larga: la misma longitud, más un trozo de 15.',
              },
              visual: {
                kind: 'bars',
                unit: { fr: 'billes', es: 'canicas' },
                data: [
                  { label: 'Ana', value: 48 },
                  { label: 'Leo', value: 63 },
                ],
              },
            },
            {
              text: {
                fr: 'Leo a 48 + 15 = **63** billes.',
                es: 'Leo tiene 48 + 15 = **63** canicas.',
              },
            },
            {
              text: {
                fr: 'En tout : 48 + 63 = **111**. Ana et Leo ont 111 billes.',
                es: 'En total: 48 + 63 = **111**. Ana y Leo tienen 111 canicas.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« De plus » ne veut pas toujours dire +',
            es: '«Más que» no siempre significa +',
          },
          body: {
            fr: '« Ana a 48 billes. C’est 15 de plus que Leo. » Ici, c’est Ana qui a le plus. La barre de Leo est la plus courte : 48 − 15 = 33 billes.\n\nDessine d’abord qui a le plus. Le schéma te dit s’il faut ajouter ou enlever.',
            es: '«Ana tiene 48 canicas. Son 15 más que las de Leo.» Aquí es Ana quien tiene más. La barra de Leo es la más corta: 48 − 15 = 33 canicas.\n\nDibuja primero quién tiene más. El modelo te dice si hay que sumar o restar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-de-plus',
            kind: 'choice',
            prompt: {
              fr: 'Bao a 72 billes. C’est 18 de plus que Sami. Combien Sami a-t-il de billes ?',
              es: 'Bao tiene 72 canicas. Son 18 más que las de Sami. ¿Cuántas canicas tiene Sami?',
            },
            options: [
              { id: 'a', text: '54' },
              { id: 'b', text: '90' },
              { id: 'c', text: '64' },
              { id: 'd', text: '4' },
            ],
            answer: 'a',
            hint: {
              fr: 'Qui a le plus de billes ? Sa barre est la plus longue.',
              es: '¿Quién tiene más canicas? Su barra es la más larga.',
            },
            explanation: {
              fr: 'Bao a 18 billes de plus que Sami : c’est Bao qui a le plus. Sami en a 72 − 18 = 54. 90 vient d’une addition, alors que la barre de Sami est la plus courte.',
              es: 'Bao tiene 18 canicas más que Sami: es Bao quien tiene más. Sami tiene 72 − 18 = 54. 90 sale de una suma, pero la barra de Sami es la más corta.',
            },
          },
        },
      ],
    },
    {
      id: 'fois-plus',
      title: {
        fr: 'Comparer avec « fois plus » et « fois moins »',
        es: 'Comparar con «veces más» y «veces menos»',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un ballon coûte 35 €. Un vélo coûte **4 fois plus** cher. Sur le schéma, la barre du vélo est faite de 4 barres de ballon mises bout à bout. Le vélo coûte 35 × 4 = **140 €**.',
            es: 'Un balón cuesta 35 €. Una bicicleta cuesta **4 veces más**. En el modelo, la barra de la bicicleta está hecha de 4 barras de balón, una tras otra. La bicicleta cuesta 35 × 4 = **140 €**.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Le ballon et le vélo', es: 'El balón y la bicicleta' },
          visual: {
            kind: 'bars',
            unit: '€',
            data: [
              { label: { fr: 'Ballon', es: 'Balón' }, value: 35 },
              { label: { fr: 'Vélo', es: 'Bicicleta' }, value: 140 },
            ],
          },
          caption: {
            fr: 'La barre du vélo est 4 fois plus longue que celle du ballon : 35 × 4 = 140.',
            es: 'La barra de la bicicleta es 4 veces más larga que la del balón: 35 × 4 = 140.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans l’autre sens, le ballon coûte **4 fois moins** cher que le vélo. On partage la barre du vélo en 4 parts égales : 140 ÷ 4 = 35 €.',
            es: 'En sentido contrario, el balón cuesta **4 veces menos** que la bicicleta, es decir, la cuarta parte. Se reparte la barra de la bicicleta en 4 partes iguales: 140 ÷ 4 = 35 €.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois phrases, trois calculs',
            es: 'Tres frases, tres cálculos',
          },
          headers: [
            { fr: 'Dans l’énoncé', es: 'En el enunciado' },
            { fr: 'Sur le schéma', es: 'En el modelo' },
            { fr: 'Le calcul', es: 'El cálculo' },
          ],
          rows: [
            [
              { fr: '35 €, et 4 fois plus', es: '35 €, y 4 veces más' },
              {
                fr: '4 barres de 35 bout à bout',
                es: '4 barras de 35, una tras otra',
              },
              '35 × 4 = 140',
            ],
            [
              { fr: '140 €, et 4 fois moins', es: '140 €, y 4 veces menos' },
              {
                fr: '140 coupé en 4 parts égales',
                es: '140 cortado en 4 partes iguales',
              },
              '140 ÷ 4 = 35',
            ],
            [
              { fr: '35 €, et 4 € de plus', es: '35 €, y 4 € más' },
              {
                fr: 'la barre de 35 et un petit morceau de 4',
                es: 'la barra de 35 y un trozo pequeño de 4',
              },
              '35 + 4 = 39',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« 4 fois plus » et « 4 de plus »',
            es: '«4 veces más» y «4 más»',
          },
          body: {
            fr: 'Ces deux phrases ne disent pas la même chose. « 4 fois plus » se calcule avec ×. « 4 de plus » ajoute seulement 4.',
            es: 'Estas dos frases no dicen lo mismo. «4 veces más» se calcula con ×. «4 más» solo agrega 4.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les tables, pour multiplier et partager',
            es: 'Las tablas, para multiplicar y repartir',
          },
          lab: { id: 'mental-math', skill: 'tables' },
          caption: {
            fr: 'Les problèmes « fois plus » et « fois moins » demandent les tables dans les deux sens : 6 × 7 et 42 ÷ 7.',
            es: 'Los problemas de «veces más» y «veces menos» piden las tablas en los dos sentidos: 6 × 7 y 42 ÷ 7.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fois-moins',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Un livre coûte 12,60 €. Un carnet coûte 3 fois moins cher. Combien coûte le carnet ?',
              es: 'Un libro cuesta 12,60 €. Una libreta cuesta 3 veces menos. ¿Cuánto cuesta la libreta?',
            },
            answers: ['4,2', '4,20'],
            suffix: '€',
            hint: {
              fr: '« 3 fois moins » : partage la barre du livre en 3 parts égales.',
              es: '«3 veces menos»: reparte la barra del libro en 3 partes iguales.',
            },
            explanation: {
              fr: '12,60 ÷ 3 = 4,20. Le carnet coûte 4,20 €.',
              es: '12,60 ÷ 3 = 4,20. La libreta cuesta 4,20 €.',
            },
          },
        },
      ],
    },
    {
      id: 'plusieurs-etapes',
      title: {
        fr: 'Enchaîner plusieurs étapes',
        es: 'Encadenar varios pasos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le problème de Kofi ne se résout pas en une seule opération. Avant la grande question, il y a de petites questions cachées. Chaque **étape** répond à l’une d’elles.',
            es: 'El problema de Kofi no se resuelve con una sola operación. Antes de la gran pregunta hay pequeñas preguntas escondidas. Cada **paso** responde a una de ellas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Résoudre le problème de Kofi',
            es: 'Resolver el problema de Kofi',
          },
          steps: [
            {
              text: {
                fr: 'Combien coûtent les mangues ? 3 kg à 2,50 € : 3 × 2,50 = **7,50 €**.',
                es: '¿Cuánto cuestan los mangos? 3 kg a 2,50 €: 3 × 2,50 = **7,50 €**.',
              },
            },
            {
              text: {
                fr: 'Combien coûtent toutes les courses ? 7,50 + 1,80 = **9,30 €**.',
                es: '¿Cuánto cuestan todas las compras? 7,50 + 1,80 = **9,30 €**.',
              },
            },
            {
              text: {
                fr: 'Combien la marchande rend-elle ? Kofi donne 10 €, et 10 − 9,30 = **0,70 €**.',
                es: '¿Cuánto devuelve la vendedora? Kofi entrega 10 €, y 10 − 9,30 = **0,70 €**.',
              },
              visual: {
                kind: 'bars',
                unit: '€',
                data: [
                  { label: { fr: 'Billet', es: 'Billete' }, value: 10 },
                  { label: { fr: 'Courses', es: 'Compras' }, value: 9.3 },
                ],
              },
            },
            {
              text: {
                fr: 'La marchande rend **0,70 €** à Kofi, c’est-à-dire 70 centimes.',
                es: 'La vendedora le devuelve **0,70 €** a Kofi, es decir, 70 céntimos.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Écris la petite question',
            es: 'Escribe la pregunta pequeña',
          },
          body: {
            fr: 'Avant chaque calcul, écris la petite question à laquelle il répond. Tu sais ainsi ce que veut dire chaque nombre trouvé.',
            es: 'Antes de cada cálculo, escribe la pregunta pequeña a la que responde. Así sabes qué significa cada número que encuentras.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Ajouter et enlever des décimaux',
            es: 'Sumar y restar decimales',
          },
          lab: { id: 'mental-math', skill: 'decimaux' },
          caption: {
            fr: 'Les étapes d’un problème demandent souvent d’ajouter ou d’enlever des décimaux. Pense en dixièmes.',
            es: 'Los pasos de un problema piden a menudo sumar o restar decimales. Piensa en décimos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-calculs',
            kind: 'order',
            prompt: {
              fr: 'Amina achète 4 cahiers à 1,25 € et un stylo à 2 €. Elle paie avec 10 €. Range les calculs dans l’ordre.',
              es: 'Amina compra 4 cuadernos a 1,25 € y un bolígrafo a 2 €. Paga con 10 €. Ordena los cálculos.',
            },
            items: [
              { id: 'a', text: '4 × 1,25 = 5' },
              { id: 'b', text: '5 + 2 = 7' },
              { id: 'c', text: '10 − 7 = 3' },
            ],
            hint: {
              fr: 'Cherche d’abord le prix des cahiers.',
              es: 'Busca primero el precio de los cuadernos.',
            },
            explanation: {
              fr: 'Les cahiers coûtent 4 × 1,25 = 5 €. Avec le stylo, 5 + 2 = 7 €. On rend à Amina 10 − 7 = 3 €.',
              es: 'Los cuadernos cuestan 4 × 1,25 = 5 €. Con el bolígrafo, 5 + 2 = 7 €. A Amina le devuelven 10 − 7 = 3 €.',
            },
          },
        },
      ],
    },
    {
      id: 'avec-une-fraction',
      title: {
        fr: 'Résoudre un problème avec une fraction',
        es: 'Resolver un problema con una fracción',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans une classe de 28 élèves, les 3/4 viennent à l’école à pied. Les autres prennent le bus. Combien d’élèves prennent le bus ?\n\nIci, la barre entière représente toute la classe. Le dénominateur dit en combien de parts égales la couper.',
            es: 'En una clase de 28 alumnos, los 3/4 llegan a la escuela a pie. Los demás toman el bus. ¿Cuántos alumnos toman el bus?\n\nAquí, la barra entera representa a toda la clase. El denominador dice en cuántas partes iguales cortarla.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les 28 élèves, en 4 parts égales',
            es: 'Los 28 alumnos, en 4 partes iguales',
          },
          visual: {
            kind: 'fraction',
            numerator: 3,
            denominator: 4,
            shape: 'barre',
          },
          caption: {
            fr: 'La barre entière vaut 28 élèves. Chaque part vaut 28 ÷ 4 = 7 élèves. Les 3 parts coloriées sont les élèves qui viennent à pied.',
            es: 'La barra entera vale 28 alumnos. Cada parte vale 28 ÷ 4 = 7 alumnos. Las 3 partes coloreadas son los alumnos que llegan a pie.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trouver les élèves qui prennent le bus',
            es: 'Encontrar los alumnos que toman el bus',
          },
          steps: [
            {
              text: {
                fr: 'Une part : 28 ÷ 4 = **7** élèves.',
                es: 'Una parte: 28 ÷ 4 = **7** alumnos.',
              },
            },
            {
              text: {
                fr: 'À pied : 3 parts, donc 3 × 7 = **21** élèves.',
                es: 'A pie: 3 partes, entonces 3 × 7 = **21** alumnos.',
              },
            },
            {
              text: {
                fr: 'En bus : 28 − 21 = **7** élèves. La barre le montre aussi : il reste 1 part sur 4.',
                es: 'En bus: 28 − 21 = **7** alumnos. La barra también lo muestra: queda 1 parte de 4.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis la barre de la classe',
            es: 'Construye la barra de la clase',
          },
          lab: { id: 'fraction-bars', mode: 'construire' },
          caption: {
            fr: 'Construis 3/4, puis regarde la part qui n’est pas coloriée : c’est la fraction des élèves qui prennent le bus.',
            es: 'Construye 3/4 y luego mira la parte que no está coloreada: es la fracción de alumnos que toman el bus.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ruban',
            kind: 'choice',
            prompt: {
              fr: 'Mia a un ruban de 60 cm. Elle en coupe les 2/5. Quelle longueur coupe-t-elle ?',
              es: 'Mía tiene una cinta de 60 cm. Corta los 2/5. ¿Qué longitud corta?',
            },
            options: [
              { id: 'a', text: '24 cm' },
              { id: 'b', text: '12 cm' },
              { id: 'c', text: '36 cm' },
              { id: 'd', text: '30 cm' },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche d’abord la longueur d’un cinquième.',
              es: 'Busca primero la longitud de un quinto.',
            },
            explanation: {
              fr: 'Un cinquième : 60 ÷ 5 = 12 cm. Deux cinquièmes : 2 × 12 = 24 cm. 12 cm n’est qu’une part, et 36 cm est ce qui reste.',
              es: 'Un quinto: 60 ÷ 5 = 12 cm. Dos quintos: 2 × 12 = 24 cm. 12 cm es solo una parte, y 36 cm es lo que queda.',
            },
          },
        },
      ],
    },
    {
      id: 'verifier-repondre',
      title: {
        fr: 'Vérifier et écrire la réponse',
        es: 'Comprobar y escribir la respuesta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un calcul peut contenir une erreur, même quand la méthode est bonne. Deux contrôles rapides la repèrent souvent.\n\nD’abord, un **ordre de grandeur** : arrondis les nombres et refais le calcul de tête. Ton résultat doit en être proche.\n\nEnsuite, le bon sens : un enfant de 10 ans ne mesure pas 14 m, et le quart d’une longueur est plus court que la longueur entière.',
            es: 'Un cálculo puede tener un error, aunque el método sea bueno. Dos controles rápidos lo detectan a menudo.\n\nPrimero, una *estimación* (*ordre de grandeur*): redondea los números y rehace el cálculo mentalmente. Tu resultado debe estar cerca.\n\nDespués, el sentido común: un niño de 10 años no mide 14 m, y la cuarta parte de una longitud es más corta que la longitud entera.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ces résultats sont-ils plausibles ?',
            es: '¿Son razonables estos resultados?',
          },
          headers: [
            { fr: 'Problème', es: 'Problema' },
            { fr: 'Résultat trouvé', es: 'Resultado encontrado' },
            { fr: 'Vérification', es: 'Comprobación' },
          ],
          rows: [
            [
              {
                fr: 'Le prix de 6 pizzas à 8,90 €',
                es: 'El precio de 6 pizzas a 8,90 €',
              },
              '534 €',
              {
                fr: 'Non : 6 × 9 = 54. La virgule est oubliée, le bon résultat est 53,40 €.',
                es: 'No: 6 × 9 = 54. Se olvidó la coma; el resultado correcto es 53,40 €.',
              },
            ],
            [
              {
                fr: 'Le quart d’une course de 100 m',
                es: 'La cuarta parte de una carrera de 100 m',
              },
              '400 m',
              {
                fr: 'Non : le quart est plus court que le tout. 100 ÷ 4 = 25 m.',
                es: 'No: la cuarta parte es más corta que el todo. 100 ÷ 4 = 25 m.',
              },
            ],
            [
              {
                fr: 'Les 3/4 d’une classe de 28 élèves',
                es: 'Los 3/4 de una clase de 28 alumnos',
              },
              { fr: '21 élèves', es: '21 alumnos' },
              {
                fr: 'Oui : c’est moins que 28 et plus que la moitié, 14.',
                es: 'Sí: es menos que 28 y más que la mitad, 14.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'La phrase réponse', es: 'La frase de respuesta' },
          body: {
            fr: 'Elle reprend les mots de la question, avec le nombre trouvé et son unité.\n\nQuestion : « Combien la marchande rend-elle ? »\n\nRéponse : « La marchande rend 0,70 € à Kofi. »',
            es: 'Retoma las palabras de la pregunta, con el número encontrado y su unidad.\n\nPregunta: «¿Cuánto devuelve la vendedora?»\n\nRespuesta: «La vendedora le devuelve 0,70 € a Kofi.»',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-phrase',
            kind: 'choice',
            prompt: {
              fr: 'Question : « Combien d’élèves prennent le bus ? » Quelle phrase réponse convient ?',
              es: 'Pregunta: «¿Cuántos alumnos toman el bus?» ¿Qué frase de respuesta sirve?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: '7 élèves prennent le bus.',
                  es: '7 alumnos toman el bus.',
                },
              },
              { id: 'b', text: '7' },
              { id: 'c', text: '28 − 21 = 7' },
              {
                id: 'd',
                text: {
                  fr: '7 élèves viennent à pied.',
                  es: '7 alumnos llegan a pie.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Une phrase réponse reprend les mots de la question.',
              es: 'Una frase de respuesta retoma las palabras de la pregunta.',
            },
            explanation: {
              fr: 'La phrase reprend la question (« prennent le bus ») et donne le nombre avec son unité (élèves). « 7 » seul ou un calcul ne disent pas de quoi on parle.',
              es: 'La frase retoma la pregunta («toman el bus») y da el número con su unidad (alumnos). «7» solo o un cálculo no dicen de qué se habla.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Avant de calculer, je repère la question et je trie les **données** utiles.',
      es: 'Antes de calcular, encuentro la pregunta y separo los **datos** útiles.',
    },
    {
      fr: 'Un **schéma en barres** montre qui a le plus et ce que l’on cherche. Il me dit s’il faut ajouter ou enlever.',
      es: 'Un **modelo de barras** muestra quién tiene más y qué se busca. Me dice si hay que sumar o restar.',
    },
    {
      fr: '« 3 fois plus » se calcule avec ×, « 3 fois moins » avec ÷. « 3 de plus » ajoute seulement 3.',
      es: '«3 veces más» se calcula con ×, «3 veces menos» con ÷. «3 más» solo agrega 3.',
    },
    {
      fr: 'Dans un problème à étapes, chaque calcul répond à une petite question.',
      es: 'En un problema de varios pasos, cada cálculo responde a una pregunta pequeña.',
    },
    {
      fr: 'Je vérifie avec un **ordre de grandeur**, puis j’écris une phrase réponse avec l’unité.',
      es: 'Compruebo con una **estimación** y luego escribo una frase de respuesta con la unidad.',
    },
  ],
  terms: [
    {
      term: { fr: 'énoncé', es: 'énoncé (enunciado)' },
      definition: {
        fr: 'Le texte d’un problème : une histoire, des nombres et une question.',
        es: 'El texto de un problema: una historia, números y una pregunta.',
      },
    },
    {
      term: { fr: 'donnée', es: 'donnée (dato)' },
      definition: {
        fr: 'Une information de l’énoncé : un nombre, un prix, une durée.',
        es: 'Una información del enunciado: un número, un precio, una duración.',
      },
    },
    {
      term: {
        fr: 'schéma en barres',
        es: 'schéma en barres (modelo de barras)',
      },
      definition: {
        fr: 'Un dessin où chaque quantité est une barre. Plus le nombre est grand, plus la barre est longue.',
        es: 'Un dibujo donde cada cantidad es una barra. Cuanto mayor es el número, más larga es la barra.',
      },
    },
    {
      term: { fr: 'étape', es: 'étape (paso)' },
      definition: {
        fr: 'Un calcul qui répond à une petite question, avant la question finale.',
        es: 'Un cálculo que responde a una pregunta pequeña, antes de la pregunta final.',
      },
    },
    {
      term: { fr: 'ordre de grandeur', es: 'ordre de grandeur (estimación)' },
      definition: {
        fr: 'Un résultat approché, calculé avec des nombres ronds, qui sert à vérifier.',
        es: 'Un resultado aproximado, calculado con números redondos, que sirve para comprobar.',
      },
    },
    {
      term: {
        fr: 'phrase réponse',
        es: 'phrase réponse (frase de respuesta)',
      },
      definition: {
        fr: 'La phrase qui répond à la question, avec le nombre et son unité.',
        es: 'La frase que responde a la pregunta, con el número y su unidad.',
      },
    },
  ],
  practice: [
    {
      id: 'donnees-inutiles',
      kind: 'multi',
      prompt: {
        fr: '« Un bus part à 8 h avec 42 passagers. Au premier arrêt, 13 personnes descendent et 7 montent. Le chauffeur s’appelle Omar. Combien de passagers y a-t-il après l’arrêt ? » Quelles informations ne servent pas ?',
        es: '«Un bus sale a las 8 con 42 pasajeros. En la primera parada bajan 13 personas y suben 7. El chofer se llama Omar. ¿Cuántos pasajeros hay después de la parada?» ¿Qué datos no sirven?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Le bus part à 8 h.', es: 'El bus sale a las 8.' },
        },
        { id: 'b', text: { fr: '42 passagers', es: '42 pasajeros' } },
        {
          id: 'c',
          text: { fr: '13 personnes descendent', es: 'Bajan 13 personas' },
        },
        {
          id: 'd',
          text: { fr: '7 personnes montent', es: 'Suben 7 personas' },
        },
        {
          id: 'e',
          text: {
            fr: 'Le chauffeur s’appelle Omar.',
            es: 'El chofer se llama Omar.',
          },
        },
      ],
      answers: ['a', 'e'],
      hint: {
        fr: 'Pour chaque information, demande-toi si elle change le nombre de passagers.',
        es: 'Para cada dato, pregúntate si cambia el número de pasajeros.',
      },
      explanation: {
        fr: 'L’heure et le nom du chauffeur ne changent pas le nombre de passagers. Le calcul est 42 − 13 + 7 = 36 passagers.',
        es: 'La hora y el nombre del chofer no cambian el número de pasajeros. El cálculo es 42 − 13 + 7 = 36 pasajeros.',
      },
    },
    {
      id: 'ordre-methode',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes de résolution dans l’ordre.',
        es: 'Ordena los pasos para resolver un problema.',
      },
      items: [
        {
          id: 'a',
          text: {
            fr: 'Je lis l’énoncé et je repère la question.',
            es: 'Leo el enunciado y encuentro la pregunta.',
          },
        },
        {
          id: 'b',
          text: { fr: 'Je dessine un schéma.', es: 'Dibujo un modelo.' },
        },
        {
          id: 'c',
          text: {
            fr: 'Je choisis les opérations et je calcule.',
            es: 'Elijo las operaciones y calculo.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Je vérifie avec un ordre de grandeur.',
            es: 'Compruebo con una estimación.',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'J’écris une phrase réponse.',
            es: 'Escribo una frase de respuesta.',
          },
        },
      ],
      hint: {
        fr: 'On ne peut pas calculer avant de savoir ce que l’on cherche.',
        es: 'No se puede calcular antes de saber qué se busca.',
      },
      explanation: {
        fr: 'Comprendre, représenter, calculer, vérifier, puis répondre. La phrase réponse vient en dernier, quand le résultat est vérifié.',
        es: 'Entender, representar, calcular, comprobar y luego responder. La frase de respuesta va al final, cuando el resultado está comprobado.',
      },
    },
    {
      id: 'phrase-calcul',
      kind: 'match',
      prompt: {
        fr: 'Nora a 24 €. Relie chaque phrase au calcul qui donne l’argent de Tom.',
        es: 'Nora tiene 24 €. Une cada frase con el cálculo que da el dinero de Tom.',
      },
      pairs: [
        {
          id: 'fois-plus',
          left: {
            fr: 'Tom a 3 fois plus que Nora.',
            es: 'Tom tiene 3 veces más que Nora.',
          },
          right: '24 × 3',
        },
        {
          id: 'fois-moins',
          left: {
            fr: 'Tom a 3 fois moins que Nora.',
            es: 'Tom tiene 3 veces menos que Nora.',
          },
          right: '24 ÷ 3',
        },
        {
          id: 'de-plus',
          left: {
            fr: 'Tom a 3 € de plus que Nora.',
            es: 'Tom tiene 3 € más que Nora.',
          },
          right: '24 + 3',
        },
        {
          id: 'de-moins',
          left: {
            fr: 'Tom a 3 € de moins que Nora.',
            es: 'Tom tiene 3 € menos que Nora.',
          },
          right: '24 − 3',
        },
      ],
      hint: {
        fr: 'Le mot « fois » annonce une multiplication ou une division.',
        es: 'La palabra «veces» anuncia una multiplicación o una división.',
      },
      explanation: {
        fr: '3 fois plus : 24 × 3 = 72 €. 3 fois moins : 24 ÷ 3 = 8 €. 3 € de plus : 27 €. 3 € de moins : 21 €.',
        es: '3 veces más: 24 × 3 = 72 €. 3 veces menos: 24 ÷ 3 = 8 €. 3 € más: 27 €. 3 € menos: 21 €.',
      },
    },
    {
      id: 'de-plus-piege',
      kind: 'truefalse',
      prompt: {
        fr: '« Inès a 34 ans. Elle a 26 ans de plus que son fils. » Pour trouver l’âge du fils, on calcule 34 + 26.',
        es: '«Inés tiene 34 años. Tiene 26 años más que su hijo.» Para encontrar la edad del hijo, se calcula 34 + 26.',
      },
      answer: false,
      hint: {
        fr: 'Dessine deux barres : qui a la plus longue ?',
        es: 'Dibuja dos barras: ¿quién tiene la más larga?',
      },
      explanation: {
        fr: 'Faux. Inès est la plus âgée : sa barre est la plus longue. Le fils a 34 − 26 = 8 ans.',
        es: 'Falso. Inés es la mayor: su barra es la más larga. El hijo tiene 34 − 26 = 8 años.',
      },
    },
    {
      id: 'lire-schema',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase correspond à ce schéma ?',
        es: '¿Qué frase corresponde a este modelo?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'cartes', es: 'cartas' },
        data: [
          { label: 'Mona', value: 15 },
          { label: 'Raúl', value: 45 },
        ],
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Raúl a 3 fois plus de cartes que Mona.',
            es: 'Raúl tiene 3 veces más cartas que Mona.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Raúl a 3 cartes de plus que Mona.',
            es: 'Raúl tiene 3 cartas más que Mona.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Mona a 3 fois plus de cartes que Raúl.',
            es: 'Mona tiene 3 veces más cartas que Raúl.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Mona et Raúl ont autant de cartes.',
            es: 'Mona y Raúl tienen la misma cantidad de cartas.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Combien de fois la barre de Mona tient-elle dans celle de Raúl ?',
        es: '¿Cuántas veces cabe la barra de Mona en la de Raúl?',
      },
      explanation: {
        fr: '45 = 15 × 3 : la barre de Raúl est 3 fois plus longue. Raúl a 3 fois plus de cartes que Mona. Il en a 30 de plus, pas 3 de plus.',
        es: '45 = 15 × 3: la barra de Raúl es 3 veces más larga. Raúl tiene 3 veces más cartas que Mona. Tiene 30 más, no 3 más.',
      },
    },
    {
      id: 'sac-de-riz',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un sac de riz de 18 kg pèse 3 fois plus qu’un sac de farine. Combien pèse le sac de farine ?',
        es: 'Un saco de arroz de 18 kg pesa 3 veces más que un saco de harina. ¿Cuánto pesa el saco de harina?',
      },
      answers: ['6'],
      suffix: 'kg',
      hint: {
        fr: 'Qui est le plus lourd ? Partage sa barre en 3 parts égales.',
        es: '¿Cuál es el más pesado? Reparte su barra en 3 partes iguales.',
      },
      explanation: {
        fr: 'Le sac de riz est le plus lourd. Sa barre est faite de 3 barres de farine : 18 ÷ 3 = 6 kg. Ici, « fois plus » demande une division.',
        es: 'El saco de arroz es el más pesado. Su barra está hecha de 3 barras de harina: 18 ÷ 3 = 6 kg. Aquí, «veces más» pide una división.',
      },
    },
    {
      id: 'etapes-cinema',
      kind: 'cloze',
      prompt: {
        fr: 'Malik achète 3 places de cinéma à 7,50 € et un pop-corn à 4,20 €. Il paie avec 30 €. Complète les étapes.',
        es: 'Malik compra 3 entradas de cine a 7,50 € y unas palomitas a 4,20 €. Paga con 30 €. Completa los pasos.',
      },
      text: {
        fr: 'Places : 3 × 7,50 = {1} €. Total : {2} €. Monnaie rendue : {3} €.',
        es: 'Entradas: 3 × 7,50 = {1} €. Total: {2} €. Vuelto: {3} €.',
      },
      gaps: [
        { id: '1', options: ['21,50', '22,50', '10,50'], answer: 1 },
        { id: '2', options: ['26,70', '18,30'], answer: 0 },
        { id: '3', options: ['4,30', '56,70', '3,30'], answer: 2 },
      ],
      hint: {
        fr: 'Calcule d’abord le prix des places, puis ajoute le pop-corn.',
        es: 'Calcula primero el precio de las entradas y luego suma las palomitas.',
      },
      explanation: {
        fr: '3 × 7,50 = 22,50 €. 22,50 + 4,20 = 26,70 €. 30 − 26,70 = 3,30 €. On rend 3,30 € à Malik.',
        es: '3 × 7,50 = 22,50 €. 22,50 + 4,20 = 26,70 €. 30 − 26,70 = 3,30 €. A Malik le devuelven 3,30 €.',
      },
    },
    {
      id: 'mangues-vertes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une caisse contient 40 mangues. Les 3/8 sont encore vertes. Combien de mangues sont vertes ?',
        es: 'Una caja contiene 40 mangos. Los 3/8 todavía están verdes. ¿Cuántos mangos están verdes?',
      },
      answers: ['15'],
      hint: {
        fr: 'Cherche d’abord combien vaut un huitième.',
        es: 'Busca primero cuánto vale un octavo.',
      },
      explanation: {
        fr: 'Un huitième : 40 ÷ 8 = 5 mangues. Trois huitièmes : 3 × 5 = 15 mangues vertes.',
        es: 'Un octavo: 40 ÷ 8 = 5 mangos. Tres octavos: 3 × 5 = 15 mangos verdes.',
      },
    },
    {
      id: 'plausible',
      kind: 'classify',
      prompt: {
        fr: 'Ces résultats sont-ils plausibles ?',
        es: '¿Son razonables estos resultados?',
      },
      categories: [
        { id: 'oui', label: { fr: 'Plausible', es: 'Razonable' } },
        { id: 'non', label: { fr: 'Pas plausible', es: 'No razonable' } },
      ],
      items: [
        {
          id: 'chat-4',
          text: {
            fr: 'La masse d’un chat : 4 kg',
            es: 'La masa de un gato: 4 kg',
          },
          category: 'oui',
        },
        {
          id: 'chat-400',
          text: {
            fr: 'La masse d’un chat : 400 kg',
            es: 'La masa de un gato: 400 kg',
          },
          category: 'non',
        },
        {
          id: 'porte',
          text: {
            fr: 'La hauteur d’une porte : 2 m',
            es: 'La altura de una puerta: 2 m',
          },
          category: 'oui',
        },
        {
          id: 'eau',
          text: {
            fr: 'Le prix d’une bouteille d’eau : 85 €',
            es: 'El precio de una botella de agua: 85 €',
          },
          category: 'non',
        },
        {
          id: 'enfant',
          text: {
            fr: 'La taille d’un enfant de 10 ans : 1,40 m',
            es: 'La estatura de un niño de 10 años: 1,40 m',
          },
          category: 'oui',
        },
        {
          id: 'fourmi',
          text: {
            fr: 'La longueur d’une fourmi : 3 m',
            es: 'La longitud de una hormiga: 3 m',
          },
          category: 'non',
        },
      ],
      hint: {
        fr: 'Compare avec des objets et des animaux que tu connais.',
        es: 'Compara con objetos y animales que conoces.',
      },
      explanation: {
        fr: 'Un chat pèse quelques kilos, une porte mesure environ 2 m, un enfant de 10 ans environ 1,40 m. Un chat de 400 kg, de l’eau à 85 € et une fourmi de 3 m ne sont pas plausibles.',
        es: 'Un gato pesa unos pocos kilos, una puerta mide unos 2 m y un niño de 10 años, unos 1,40 m. Un gato de 400 kg, agua a 85 € y una hormiga de 3 m no son razonables.',
      },
    },
    {
      id: 'places-concert',
      kind: 'choice',
      prompt: {
        fr: 'Pedro calcule le prix de 9 places de concert à 19,80 €. Quel résultat est plausible ?',
        es: 'Pedro calcula el precio de 9 entradas de concierto a 19,80 €. ¿Qué resultado es razonable?',
      },
      options: [
        { id: 'a', text: '178,20 €' },
        { id: 'b', text: '1 782 €' },
        { id: 'c', text: '17,82 €' },
        { id: 'd', text: '28,80 €' },
      ],
      answer: 'a',
      hint: {
        fr: 'Arrondis 19,80 € à 20 €.',
        es: 'Redondea 19,80 € a 20 €.',
      },
      explanation: {
        fr: '9 × 20 = 180 : le prix est proche de 180 €. Le calcul exact donne 9 × 19,80 = 178,20 €. 28,80 € vient d’une addition, 9 + 19,80.',
        es: '9 × 20 = 180: el precio está cerca de 180 €. El cálculo exacto da 9 × 19,80 = 178,20 €. 28,80 € sale de una suma, 9 + 19,80.',
      },
    },
    {
      id: 'cahiers-ecole',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une école commande 6 cartons de 24 cahiers. Elle donne un cahier à chaque élève de ses 5 classes de 27 élèves. Combien de cahiers reste-t-il ?',
        es: 'Una escuela pide 6 cajas de 24 cuadernos. Da un cuaderno a cada alumno de sus 5 clases de 27 alumnos. ¿Cuántos cuadernos quedan?',
      },
      answers: ['9'],
      hint: {
        fr: 'Deux petites questions d’abord : combien de cahiers en tout ? Combien d’élèves en tout ?',
        es: 'Primero dos preguntas pequeñas: ¿cuántos cuadernos hay en total? ¿Cuántos alumnos hay en total?',
      },
      explanation: {
        fr: 'Cahiers : 6 × 24 = 144. Élèves : 5 × 27 = 135. Il reste 144 − 135 = 9 cahiers.',
        es: 'Cuadernos: 6 × 24 = 144. Alumnos: 5 × 27 = 135. Quedan 144 − 135 = 9 cuadernos.',
      },
    },
    {
      id: 'confiture-miel',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un pot de confiture coûte 2,40 €. Un pot de miel coûte 3 fois plus cher. Fatou achète un pot de chaque. Combien paie-t-elle ?',
        es: 'Un frasco de mermelada cuesta 2,40 €. Un frasco de miel cuesta 3 veces más. Fatou compra un frasco de cada uno. ¿Cuánto paga?',
      },
      answers: ['9,6', '9,60'],
      suffix: '€',
      hint: {
        fr: 'Cherche d’abord le prix du miel.',
        es: 'Busca primero el precio de la miel.',
      },
      explanation: {
        fr: 'Le miel coûte 2,40 × 3 = 7,20 €. Fatou paie 7,20 + 2,40 = 9,60 €.',
        es: 'La miel cuesta 2,40 × 3 = 7,20 €. Fatou paga 7,20 + 2,40 = 9,60 €.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-donnee',
      kind: 'choice',
      prompt: {
        fr: '« Rosa fait 3 tours d’un stade de 400 m. Elle porte un maillot rouge. Quelle distance parcourt-elle ? » Quelle information ne sert pas ?',
        es: '«Rosa da 3 vueltas a un estadio de 400 m. Lleva una camiseta roja. ¿Qué distancia recorre?» ¿Qué dato no sirve?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Le maillot rouge', es: 'La camiseta roja' },
        },
        { id: 'b', text: { fr: 'Les 3 tours', es: 'Las 3 vueltas' } },
        { id: 'c', text: { fr: 'Les 400 m', es: 'Los 400 m' } },
        {
          id: 'd',
          text: {
            fr: 'Toutes les informations servent.',
            es: 'Todos los datos sirven.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'La couleur du maillot ne change pas la distance. Rosa parcourt 3 × 400 = 1 200 m.',
        es: 'El color de la camiseta no cambia la distancia. Rosa recorre 3 × 400 = 1 200 m.',
      },
    },
    {
      id: 'quiz-fois-plus',
      kind: 'choice',
      prompt: {
        fr: 'Kenji a 56 cartes. C’est 4 fois plus que Lina. Combien Lina a-t-elle de cartes ?',
        es: 'Kenji tiene 56 cartas. Son 4 veces más que las de Lina. ¿Cuántas cartas tiene Lina?',
      },
      options: [
        { id: 'a', text: '14' },
        { id: 'b', text: '224' },
        { id: 'c', text: '52' },
        { id: 'd', text: '60' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Kenji a le plus : sa barre est faite de 4 barres de Lina. Lina a 56 ÷ 4 = 14 cartes.',
        es: 'Kenji tiene más: su barra está hecha de 4 barras de Lina. Lina tiene 56 ÷ 4 = 14 cartas.',
      },
    },
    {
      id: 'quiz-de-moins',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un manguier mesure 7,5 m. Un citronnier mesure 2,8 m de moins. Combien mesure le citronnier ?',
        es: 'Un árbol de mango mide 7,5 m. Un limonero mide 2,8 m menos. ¿Cuánto mide el limonero?',
      },
      answers: ['4,7', '4,70'],
      suffix: 'm',
      explanation: {
        fr: 'Le citronnier est le plus petit : 7,5 − 2,8 = 4,7. Il mesure 4,7 m.',
        es: 'El limonero es el más bajo: 7,5 − 2,8 = 4,7. Mide 4,7 m.',
      },
    },
    {
      id: 'quiz-etapes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Diego achète 2 kg de tomates à 3,20 € le kilo et un melon à 2,50 €. Il paie avec 20 €. Combien lui rend-on ?',
        es: 'Diego compra 2 kg de tomates a 3,20 € el kilo y un melón a 2,50 €. Paga con 20 €. ¿Cuánto le devuelven?',
      },
      answers: ['11,1', '11,10'],
      suffix: '€',
      explanation: {
        fr: 'Tomates : 2 × 3,20 = 6,40 €. Total : 6,40 + 2,50 = 8,90 €. Monnaie : 20 − 8,90 = 11,10 €.',
        es: 'Tomates: 2 × 3,20 = 6,40 €. Total: 6,40 + 2,50 = 8,90 €. Vuelto: 20 − 8,90 = 11,10 €.',
      },
    },
    {
      id: 'quiz-fraction',
      kind: 'choice',
      prompt: {
        fr: 'Lou a 36 €. Elle dépense le tiers pour un livre. Combien lui reste-t-il ?',
        es: 'Lou tiene 36 €. Gasta la tercera parte en un libro. ¿Cuánto le queda?',
      },
      options: [
        { id: 'a', text: '24 €' },
        { id: 'b', text: '12 €' },
        { id: 'c', text: '33 €' },
        { id: 'd', text: '108 €' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le tiers de 36 € : 36 ÷ 3 = 12 €. Il reste 36 − 12 = 24 €, soit les 2/3. 12 € est ce qu’elle dépense.',
        es: 'La tercera parte de 36 €: 36 ÷ 3 = 12 €. Quedan 36 − 12 = 24 €, es decir, los 2/3. 12 € es lo que gasta.',
      },
    },
    {
      id: 'quiz-verifier',
      kind: 'choice',
      prompt: {
        fr: 'Sara trouve que 4 sacs de 2,25 kg pèsent 90 kg en tout. Que penses-tu de son résultat ?',
        es: 'Sara encuentra que 4 sacos de 2,25 kg pesan 90 kg en total. ¿Qué piensas de su resultado?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Il est beaucoup trop grand : 4 × 2 = 8, on attend environ 9 kg.',
            es: 'Es demasiado grande: 4 × 2 = 8, se espera unos 9 kg.',
          },
        },
        {
          id: 'b',
          text: { fr: 'Il est juste.', es: 'Es correcto.' },
        },
        {
          id: 'c',
          text: { fr: 'Il est trop petit.', es: 'Es demasiado pequeño.' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: '4 × 2,25 = 9 kg. Sara a sans doute oublié la virgule.',
        es: '4 × 2,25 = 9 kg. Seguramente Sara olvidó la coma.',
      },
    },
    {
      id: 'quiz-phrase',
      kind: 'choice',
      prompt: {
        fr: 'Question : « Combien de jours dure le voyage ? » Quelle phrase réponse convient ?',
        es: 'Pregunta: «¿Cuántos días dura el viaje?» ¿Qué frase de respuesta sirve?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le voyage dure 12 jours.',
            es: 'El viaje dura 12 días.',
          },
        },
        { id: 'b', text: '12' },
        {
          id: 'c',
          text: {
            fr: 'Le voyage dure 12 kilomètres.',
            es: 'El viaje dura 12 kilómetros.',
          },
        },
        { id: 'd', text: '3 × 4 = 12' },
      ],
      answer: 'a',
      explanation: {
        fr: 'La phrase reprend la question et donne le nombre avec la bonne unité : des jours, pas des kilomètres.',
        es: 'La frase retoma la pregunta y da el número con la unidad correcta: días, no kilómetros.',
      },
    },
    {
      id: 'quiz-parentheses',
      kind: 'truefalse',
      prompt: {
        fr: 'Pour trouver le prix de 5 livres à 6 € et de 2 cahiers à 3 €, on peut calculer (5 × 6) + (2 × 3). Le résultat est 36 €.',
        es: 'Para encontrar el precio de 5 libros a 6 € y 2 cuadernos a 3 €, se puede calcular (5 × 6) + (2 × 3). El resultado es 36 €.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : 5 × 6 = 30 et 2 × 3 = 6, puis 30 + 6 = 36 €. Les parenthèses montrent les deux étapes.',
        es: 'Verdadero: 5 × 6 = 30 y 2 × 3 = 6, y luego 30 + 6 = 36 €. Los paréntesis muestran los dos pasos.',
      },
    },
  ],
  flashcards: [
    {
      id: 'quatre-etapes',
      front: {
        fr: 'Quelles sont les quatre étapes pour résoudre un problème ?',
        es: '¿Cuáles son los cuatro pasos para resolver un problema?',
      },
      back: {
        fr: 'Comprendre, représenter, calculer, répondre.',
        es: 'Entender, representar, calcular, responder.',
      },
    },
    {
      id: 'fois-plus',
      front: {
        fr: '« 5 fois plus que 8 » : quel calcul ?',
        es: '«5 veces más que 8»: ¿qué cálculo?',
      },
      back: '8 × 5 = 40',
    },
    {
      id: 'fois-moins',
      front: {
        fr: '« 5 fois moins que 40 » : quel calcul ?',
        es: '«5 veces menos que 40»: ¿qué cálculo?',
      },
      back: '40 ÷ 5 = 8',
    },
    {
      id: 'de-plus',
      front: {
        fr: 'Ana a 20 billes, c’est 6 de plus que Leo. Combien Leo en a-t-il ?',
        es: 'Ana tiene 20 canicas, son 6 más que las de Leo. ¿Cuántas tiene Leo?',
      },
      back: {
        fr: '14. Ana a le plus, donc Leo en a 20 − 6.',
        es: '14. Ana tiene más, así que Leo tiene 20 − 6.',
      },
    },
    {
      id: 'fraction-reste',
      front: {
        fr: 'Les 3/4 d’une classe viennent à pied, les autres en bus. Quelle fraction vient en bus ?',
        es: 'Los 3/4 de una clase llegan a pie y los demás en bus. ¿Qué fracción llega en bus?',
      },
      back: {
        fr: '1/4 : la part qui reste.',
        es: '1/4: la parte que queda.',
      },
    },
    {
      id: 'verifier',
      front: {
        fr: 'Comment vérifier un résultat sans refaire tout le calcul ?',
        es: '¿Cómo se comprueba un resultado sin repetir todo el cálculo?',
      },
      back: {
        fr: 'Avec un ordre de grandeur : j’arrondis les nombres et je compare.',
        es: 'Con una estimación: redondeo los números y comparo.',
      },
    },
    {
      id: 'phrase-reponse',
      front: {
        fr: 'Que contient une phrase réponse ?',
        es: '¿Qué contiene una frase de respuesta?',
      },
      back: {
        fr: 'Les mots de la question, le nombre trouvé et son unité.',
        es: 'Las palabras de la pregunta, el número encontrado y su unidad.',
      },
    },
  ],
}
