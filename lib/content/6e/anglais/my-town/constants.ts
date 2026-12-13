import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_ANGLAIS_MY_TOWN: Lesson = {
  slug: 'my-town',
  title: {
    fr: 'My town : se repérer en ville et indiquer le chemin',
    es: 'My town: ubicarte en la ciudad y explicar el camino',
  },
  summary: {
    fr: "Tu vas nommer les lieux d'une ville, dire ce qu'il y a et où ça se trouve, puis demander et indiquer un chemin sur un plan. Tu finiras par décrire l'endroit où tu vis.",
    es: 'Vas a nombrar los lugares de una ciudad, decir qué hay y dónde está, y después pedir y explicar un camino en un plano. Al final vas a describir el lugar donde vives.',
  },
  minutes: 55,
  objectives: [
    {
      fr: "Je sais nommer une quinzaine de lieux d'une ville en anglais.",
      es: 'Sé nombrar unos quince lugares de una ciudad en inglés.',
    },
    {
      fr: "Je sais dire ce qu'il y a dans un lieu avec there is et there are, à la forme affirmative, négative et interrogative.",
      es: 'Sé decir qué hay en un lugar con there is y there are, en forma afirmativa, negativa e interrogativa.',
    },
    {
      fr: 'Je sais situer un lieu avec next to, between, opposite, in front of et behind.',
      es: 'Sé ubicar un lugar con next to, between, opposite, in front of y behind.',
    },
    {
      fr: 'Je sais demander mon chemin poliment et indiquer un chemin sur un plan.',
      es: 'Sé preguntar el camino con cortesía y explicar un camino en un plano.',
    },
    {
      fr: "Je sais décrire en quelques phrases l'endroit où je vis : une ville, un village ou la campagne.",
      es: 'Sé describir en unas frases el lugar donde vivo: una ciudad, un pueblo o el campo.',
    },
  ],
  programme: ['anglais-college-2025'],
  sections: [
    {
      id: 'places',
      title: {
        fr: 'Nommer les lieux de la ville',
        es: 'Nombrar los lugares de la ciudad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Lucía vit au Mexique. Elle passe une semaine chez son ami Ravi, dans une petite ville d'Angleterre. Elle arrive en train un samedi matin. Ravi lui montre le plan de la ville : la gare, le parc, la bibliothèque, la piscine.\n\nChaque lieu a son nom en anglais. Plusieurs ressemblent au français : *museum*, *hospital*, *bank*, *supermarket*. D'autres ne ressemblent à aucun mot connu : *library*, *bakery*, *swimming pool*. Ceux-là, tu les apprends avec leur image.",
            es: 'Lucía vive en México. Pasa una semana en casa de su amigo Ravi, en una ciudad pequeña de Inglaterra. Llega en tren un sábado por la mañana. Ravi le enseña el plano de la ciudad: la estación, el parque, la biblioteca, la piscina.\n\nCada lugar tiene su nombre en inglés. Varios se parecen al español: *museum*, *hospital*, *bank*, *supermarket*. Otros no se parecen a ninguna palabra conocida: *library*, *bakery*, *swimming pool*. Esos los aprendes con su imagen.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les lieux de la ville',
            es: 'Los lugares de la ciudad',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'school',
                translation: { fr: "l'école", es: 'la escuela' },
                picture: '🏫',
              },
              {
                word: 'park',
                translation: { fr: 'le parc', es: 'el parque' },
                picture: '🌳',
              },
              {
                word: 'library',
                translation: { fr: 'la bibliothèque', es: 'la biblioteca' },
                picture: '📚',
              },
              {
                word: 'bookshop',
                translation: {
                  fr: 'la librairie (bookstore aux États-Unis)',
                  es: 'la librería (bookstore en Estados Unidos)',
                },
                picture: '📖',
              },
              {
                word: 'bank',
                translation: { fr: 'la banque', es: 'el banco' },
                picture: '🏦',
              },
              {
                word: 'post office',
                translation: { fr: 'la poste', es: 'la oficina de correos' },
                picture: '🏤',
              },
              {
                word: 'supermarket',
                translation: { fr: 'le supermarché', es: 'el supermercado' },
                picture: '🛒',
              },
              {
                word: 'bakery',
                translation: { fr: 'la boulangerie', es: 'la panadería' },
                picture: '🥖',
              },
              {
                word: 'café',
                translation: { fr: 'le café', es: 'la cafetería' },
                picture: '☕',
              },
              {
                word: 'cinema',
                translation: {
                  fr: 'le cinéma (movie theater aux États-Unis)',
                  es: 'el cine (movie theater en Estados Unidos)',
                },
                picture: '🎬',
              },
              {
                word: 'museum',
                translation: { fr: 'le musée', es: 'el museo' },
                picture: '🏛️',
              },
              {
                word: 'hospital',
                translation: { fr: "l'hôpital", es: 'el hospital' },
                picture: '🏥',
              },
              {
                word: 'station',
                translation: { fr: 'la gare', es: 'la estación de tren' },
                picture: '🚉',
              },
              {
                word: 'bus stop',
                translation: {
                  fr: "l'arrêt de bus",
                  es: 'la parada de autobús',
                },
                picture: '🚏',
              },
              {
                word: 'swimming pool',
                translation: { fr: 'la piscine', es: 'la piscina' },
                picture: '🏊',
              },
              {
                word: 'church',
                translation: { fr: "l'église", es: 'la iglesia' },
                picture: '⛪',
              },
            ],
          },
          caption: {
            fr: 'Dis chaque mot à voix haute avant de regarder sa traduction.',
            es: 'Di cada palabra en voz alta antes de mirar su traducción.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Où mettre la force de la voix',
            es: 'Dónde poner la fuerza de la voz',
          },
          body: {
            fr: 'Dans un mot anglais de plusieurs syllabes, une syllabe se dit plus fort que les autres. Le français, lui, appuie un peu sur la dernière. Écoute et répète : **SU**-per-mar-ket, **HOS**-pi-tal, **CI**-ne-ma, mu-**SE**-um.',
            es: 'En una palabra inglesa de varias sílabas, una sílaba se dice más fuerte que las otras, como en español. Pero no siempre es la misma sílaba que en español. Escucha y repite: **SU**-per-mar-ket, **HOS**-pi-tal, **CI**-ne-ma, mu-**SE**-um.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: "library n'est pas une librairie",
            es: 'library no es una librería',
          },
          body: {
            fr: "*Library* ressemble à « librairie », mais c'est un faux ami. Une **library** est une bibliothèque, où l'on emprunte des livres. Le magasin où l'on achète des livres s'appelle *a bookshop*.\n\nAutre faux ami : *a place* veut dire « un endroit ». La place du village se dit *a square*.",
            es: '*Library* se parece a «librería», pero es un falso amigo. Una **library** es una biblioteca, donde se piden libros prestados. La tienda donde se compran libros se llama *a bookshop*.\n\nOtro detalle: la plaza de un pueblo se dice *a square*.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'En anglais américain',
            es: 'En inglés estadounidense',
          },
          body: {
            fr: "Aux États-Unis, le cinéma se dit *movie theater* et le centre-ville *downtown*. Le parking se dit *parking lot* ; en Grande-Bretagne, c'est *a car park*. Le mot *parking* tout seul ne nomme jamais l'endroit : *a parking* est une erreur.",
            es: 'En Estados Unidos, el cine se dice *movie theater* y el centro de la ciudad *downtown*. El estacionamiento se dice *parking lot*; en Gran Bretaña es *a car park*. La palabra *parking* sola nunca nombra el lugar: *a parking* es un error.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-library',
            kind: 'choice',
            prompt: {
              fr: 'Où vas-tu pour emprunter un livre ?',
              es: '¿A dónde vas para pedir prestado un libro?',
            },
            options: [
              { id: 'a', text: 'to the library' },
              { id: 'b', text: 'to the bookshop' },
              { id: 'c', text: 'to the post office' },
              { id: 'd', text: 'to the bank' },
            ],
            answer: 'a',
            hint: {
              fr: 'Emprunter, c’est repartir avec un livre sans le payer.',
              es: 'Pedir prestado es llevarte un libro sin pagarlo.',
            },
            explanation: {
              fr: 'On emprunte un livre à la bibliothèque : « the library ». Au « bookshop », la librairie, on achète des livres.',
              es: 'Los libros se piden prestados en la biblioteca: «the library». En la «bookshop», la librería, se compran.',
            },
          },
        },
      ],
    },
    {
      id: 'there-is',
      title: {
        fr: "Dire ce qu'il y a avec there is et there are",
        es: 'Decir qué hay con there is y there are',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "En sortant de la gare, Ravi décrit sa ville : *There's a big park. There are lots of shops. There isn't a beach.*\n\n**There is** annonce une seule chose ; à l'oral, on dit souvent *there's*. **There are** annonce plusieurs choses. Les deux se traduisent par « il y a ».",
            es: "Al salir de la estación, Ravi describe su ciudad: *There's a big park. There are lots of shops. There isn't a beach.*\n\n**There is** anuncia una sola cosa; al hablar se dice a menudo *there's*. **There are** anuncia varias cosas. Las dos se traducen por «hay».",
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Une seule chose', es: 'Una sola cosa' },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'There' },
              { text: 'is', tag: 'verbe' },
              { text: 'a big park', tag: 'gn' },
              { text: 'in my town.', tag: 'cc-lieu' },
            ],
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Plusieurs choses', es: 'Varias cosas' },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'There' },
              { text: 'are', tag: 'verbe' },
              { text: 'lots of shops', tag: 'gn' },
              { text: 'in my town.', tag: 'cc-lieu' },
            ],
          },
          caption: {
            fr: "Le verbe s'accorde avec ce qui vient après : is pour une chose, are pour plusieurs.",
            es: 'El verbo concuerda con lo que viene después: is para una cosa, are para varias.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'There is et there are à toutes les formes',
            es: 'There is y there are en todas sus formas',
          },
          headers: [
            { fr: 'Forme', es: 'Forma' },
            { fr: 'Une chose', es: 'Una cosa' },
            { fr: 'Plusieurs choses', es: 'Varias cosas' },
          ],
          rows: [
            [
              { fr: 'affirmation', es: 'afirmación' },
              "There's a park.",
              'There are two cafés.',
            ],
            [
              { fr: 'négation', es: 'negación' },
              "There isn't a cinema.",
              "There aren't any shops.",
            ],
            [
              { fr: 'question', es: 'pregunta' },
              'Is there a bank?',
              'Are there any shops?',
            ],
            [
              { fr: 'réponse courte', es: 'respuesta corta' },
              "Yes, there is. / No, there isn't.",
              "Yes, there are. / No, there aren't.",
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Dans la question, *is* ou *are* passe devant *there* : *Is there a bank?* Au pluriel, la négation et la question prennent souvent **any** : *There aren't any shops. Are there any shops?*",
            es: "En la pregunta, *is* o *are* va delante de *there*: *Is there a bank?* En plural, la negación y la pregunta suelen llevar **any**: *There aren't any shops. Are there any shops?*",
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Il y a » ne change jamais, there is si',
            es: '«Hay» no cambia nunca, there is sí',
          },
          body: {
            fr: "En français, « il y a » reste le même : il y a un parc, il y a deux parcs. En anglais, il faut choisir : *There's a park*, mais *There are two parks*. La phrase *There is two parks* est fausse.\n\nPour le temps passé, « il y a deux jours », l'anglais emploie un autre mot : *two days ago*.",
            es: 'En español, «hay» no cambia: hay un parque, hay dos parques. En inglés hay que elegir: *There’s a park*, pero *There are two parks*. La frase *There is two parks* es incorrecta.\n\nTampoco se puede quitar *there*. «Hay un parque» no es *Is a park*: la frase completa es *There’s a park*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-there',
            kind: 'cloze',
            prompt: {
              fr: 'Complète la description de Ravi.',
              es: 'Completa la descripción de Ravi.',
            },
            text: '{1} a museum in my town. {2} lots of shops, but {3} a beach.',
            gaps: [
              { id: '1', options: ["There's", 'There are'], answer: 0 },
              { id: '2', options: ['There is', 'There are'], answer: 1 },
              { id: '3', options: ["there isn't", "there aren't"], answer: 0 },
            ],
            hint: {
              fr: 'Regarde ce qui suit : une seule chose ou plusieurs ?',
              es: 'Mira lo que sigue: ¿una sola cosa o varias?',
            },
            explanation: {
              fr: "« a museum » et « a beach » : une seule chose, donc there's et there isn't. « lots of shops » : plusieurs choses, donc there are.",
              es: "«a museum» y «a beach»: una sola cosa, así que there's y there isn't. «lots of shops»: varias cosas, así que there are.",
            },
          },
        },
      ],
    },
    {
      id: 'prepositions',
      title: {
        fr: 'Situer un lieu sur le plan',
        es: 'Ubicar un lugar en el plano',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Ravi montre à Lucía le plan de Station Road, la rue principale. Elle part de la gare et remonte la rue. Sur le plan, la colonne de gauche montre ce qu'elle a à sa gauche, la colonne de droite ce qu'elle a à sa droite.\n\nPour dire où se trouve un lieu, on emploie une **préposition de lieu** : un petit mot comme *next to* (à côté de) ou *opposite* (en face de), placé devant un autre lieu.",
            es: 'Ravi le enseña a Lucía el plano de Station Road, la calle principal. Ella sale de la estación y sube por la calle. En el plano, la columna de la izquierda muestra lo que tiene a su izquierda, y la de la derecha lo que tiene a su derecha.\n\nPara decir dónde está un lugar se usa una **preposición de lugar**: una palabrita como *next to* (al lado de) u *opposite* (enfrente de), delante de otro lugar.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le plan de Station Road',
            es: 'El plano de Station Road',
          },
          visual: {
            kind: 'table',
            headers: [
              { fr: 'à ta gauche', es: 'a tu izquierda' },
              'Station Road',
              { fr: 'à ta droite', es: 'a tu derecha' },
            ],
            rows: [
              ['school', '↑', 'park'],
              [
                '← Mill Lane (museum)',
                'crossroads',
                'Mill Lane (swimming pool) →',
              ],
              ['library', '↑', 'cinema'],
              ['café', '↑', 'bank'],
              ['bakery', '↑', 'post office'],
              ['station', 'you are here', 'supermarket'],
            ],
          },
          caption: {
            fr: 'Lucía part de la gare, en bas du plan, et marche vers le haut. Mill Lane coupe Station Road au carrefour.',
            es: 'Lucía sale de la estación, abajo en el plano, y camina hacia arriba. Mill Lane cruza Station Road en el cruce.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les prépositions de lieu',
            es: 'Las preposiciones de lugar',
          },
          headers: [
            'English',
            { fr: 'En français', es: 'En español' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              'next to',
              { fr: 'à côté de', es: 'al lado de' },
              'The café is next to the bakery.',
            ],
            [
              'between',
              { fr: 'entre', es: 'entre' },
              'The bank is between the post office and the cinema.',
            ],
            [
              'opposite',
              { fr: 'en face de', es: 'enfrente de' },
              'The library is opposite the cinema.',
            ],
            [
              'on the corner of',
              { fr: 'au coin de', es: 'en la esquina de' },
              'The cinema is on the corner of Station Road and Mill Lane.',
            ],
            [
              'in front of',
              { fr: 'devant', es: 'delante de' },
              "There's a bus stop in front of the school.",
            ],
            [
              'behind',
              { fr: 'derrière', es: 'detrás de' },
              "There's a river behind the park.",
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« En face de » ne se dit pas in front of',
            es: '«Enfrente de» no se dice in front of',
          },
          body: {
            fr: "« En face de » se dit **opposite** : de l'autre côté de la rue, face à face. *The school is opposite the park.* « Devant » se dit **in front of** : du même côté, juste devant. *There's a bus stop in front of the school.*\n\nAvant de choisir, demande-toi s'il faut traverser la rue.",
            es: '«Enfrente de» se dice **opposite**: al otro lado de la calle, cara a cara. *The school is opposite the park.* «Delante de» se dice **in front of**: del mismo lado, justo delante. *There’s a bus stop in front of the school.*\n\nEl español usa «en» para casi todo: en la esquina, en el parque, en la mesa. El inglés elige: *on the corner*, *in the park*, *on the table*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-between',
            kind: 'choice',
            prompt: {
              fr: 'Regarde le plan. Complète : « The post office is … the bank and the supermarket. »',
              es: 'Mira el plano. Completa: «The post office is … the bank and the supermarket.»',
            },
            visual: {
              kind: 'table',
              headers: [
                { fr: 'à ta gauche', es: 'a tu izquierda' },
                'Station Road',
                { fr: 'à ta droite', es: 'a tu derecha' },
              ],
              rows: [
                ['school', '↑', 'park'],
                [
                  '← Mill Lane (museum)',
                  'crossroads',
                  'Mill Lane (swimming pool) →',
                ],
                ['library', '↑', 'cinema'],
                ['café', '↑', 'bank'],
                ['bakery', '↑', 'post office'],
                ['station', 'you are here', 'supermarket'],
              ],
            },
            options: [
              { id: 'a', text: 'between' },
              { id: 'b', text: 'opposite' },
              { id: 'c', text: 'in front of' },
              { id: 'd', text: 'behind' },
            ],
            answer: 'a',
            hint: {
              fr: 'Trouve la poste sur le plan, puis regarde ce qu’il y a juste au-dessus et juste au-dessous.',
              es: 'Busca la oficina de correos en el plano y mira qué hay justo arriba y justo abajo.',
            },
            explanation: {
              fr: 'La poste a la banque d’un côté et le supermarché de l’autre : elle est « between », entre les deux. « Opposite » voudrait dire de l’autre côté de la rue.',
              es: 'La oficina de correos tiene el banco de un lado y el supermercado del otro: está «between», entre los dos. «Opposite» querría decir al otro lado de la calle.',
            },
          },
        },
      ],
    },
    {
      id: 'directions',
      title: {
        fr: 'Demander et indiquer le chemin',
        es: 'Preguntar y explicar el camino',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Le dimanche, Ravi joue au foot. Lucía se promène seule. Pour demander son chemin, elle commence par **Excuse me** pour attirer l'attention, puis pose sa question : *Where's the museum, please?* ou *How do I get to the museum?*\n\nPour indiquer le chemin, on emploie l'**impératif** : le verbe seul, sans sujet. *Go straight on. Turn left. Take the first street on the right. Cross the road.*",
            es: "El domingo, Ravi juega al fútbol. Lucía pasea sola. Para preguntar el camino, empieza con **Excuse me** para llamar la atención y después hace su pregunta: *Where's the museum, please?* o *How do I get to the museum?*\n\nPara explicar el camino se usa el **imperativo**: el verbo solo, sin sujeto. *Go straight on. Turn left. Take the first street on the right. Cross the road.*",
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les phrases du chemin',
            es: 'Las frases del camino',
          },
          headers: ['English', { fr: 'En français', es: 'En español' }],
          rows: [
            ['Go straight on.', { fr: 'Va tout droit.', es: 'Sigue derecho.' }],
            [
              'Turn left.',
              { fr: 'Tourne à gauche.', es: 'Dobla a la izquierda.' },
            ],
            [
              'Turn right.',
              { fr: 'Tourne à droite.', es: 'Dobla a la derecha.' },
            ],
            [
              'Take the first street on the left.',
              {
                fr: 'Prends la première rue à gauche.',
                es: 'Toma la primera calle a la izquierda.',
              },
            ],
            [
              'Go past the bank.',
              {
                fr: 'Passe devant la banque.',
                es: 'Pasa por delante del banco.',
              },
            ],
            [
              'Cross the road.',
              { fr: 'Traverse la rue.', es: 'Cruza la calle.' },
            ],
            [
              "It's on your right.",
              { fr: "C'est sur ta droite.", es: 'Está a tu derecha.' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: "Suis le chemin jusqu'au parc",
            es: 'Sigue el camino hasta el parque',
          },
          steps: [
            {
              text: {
                fr: 'Départ : Lucía est devant la gare, en bas du plan. Elle demande : *Excuse me, how do I get to the park?*',
                es: 'Salida: Lucía está frente a la estación, abajo en el plano. Pregunta: *Excuse me, how do I get to the park?*',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'à ta gauche', es: 'a tu izquierda' },
                  'Station Road',
                  { fr: 'à ta droite', es: 'a tu derecha' },
                ],
                rows: [
                  ['school', '↑', 'park'],
                  [
                    '← Mill Lane (museum)',
                    'crossroads',
                    'Mill Lane (swimming pool) →',
                  ],
                  ['library', '↑', 'cinema'],
                  ['café', '↑', 'bank'],
                  ['bakery', '↑', 'post office'],
                  ['station', 'you are here', 'supermarket'],
                ],
              },
            },
            {
              text: {
                fr: 'Réponse : **Go straight on.** Lucía remonte Station Road. Elle passe la boulangerie, puis arrive à la hauteur du café, à sa gauche. La banque est à sa droite.',
                es: 'Respuesta: **Go straight on.** Lucía sube por Station Road. Pasa la panadería y llega a la altura del café, a su izquierda. El banco está a su derecha.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'à ta gauche', es: 'a tu izquierda' },
                  'Station Road',
                  { fr: 'à ta droite', es: 'a tu derecha' },
                ],
                rows: [
                  ['school', '↑', 'park'],
                  [
                    '← Mill Lane (museum)',
                    'crossroads',
                    'Mill Lane (swimming pool) →',
                  ],
                  ['library', '↑', 'cinema'],
                  ['café', 'you are here', 'bank'],
                  ['bakery', '↑', 'post office'],
                  ['station', '↑', 'supermarket'],
                ],
              },
            },
            {
              text: {
                fr: '**Cross Mill Lane.** Au carrefour, Lucía ne tourne pas. Elle traverse Mill Lane et continue tout droit.',
                es: '**Cross Mill Lane.** En el cruce, Lucía no dobla. Cruza Mill Lane y sigue derecho.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'à ta gauche', es: 'a tu izquierda' },
                  'Station Road',
                  { fr: 'à ta droite', es: 'a tu derecha' },
                ],
                rows: [
                  ['school', '↑', 'park'],
                  [
                    '← Mill Lane (museum)',
                    'you are here',
                    'Mill Lane (swimming pool) →',
                  ],
                  ['library', '↑', 'cinema'],
                  ['café', '↑', 'bank'],
                  ['bakery', '↑', 'post office'],
                  ['station', '↑', 'supermarket'],
                ],
              },
            },
            {
              text: {
                fr: "**The park is on your right, opposite the school.** Lucía est arrivée : le parc est à sa droite, l'école à sa gauche.",
                es: '**The park is on your right, opposite the school.** Lucía llegó: el parque está a su derecha y la escuela a su izquierda.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'à ta gauche', es: 'a tu izquierda' },
                  'Station Road',
                  { fr: 'à ta droite', es: 'a tu derecha' },
                ],
                rows: [
                  ['school', 'you are here', 'park'],
                  [
                    '← Mill Lane (museum)',
                    'crossroads',
                    'Mill Lane (swimming pool) →',
                  ],
                  ['library', '↑', 'cinema'],
                  ['café', '↑', 'bank'],
                  ['bakery', '↑', 'post office'],
                  ['station', '↑', 'supermarket'],
                ],
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Lucía cherche le musée', es: 'Lucía busca el museo' },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Lucía',
                text: 'Excuse me. Is there a museum near here?',
                translation: {
                  fr: "Excusez-moi. Est-ce qu'il y a un musée près d'ici ?",
                  es: 'Disculpe. ¿Hay un museo cerca de aquí?',
                },
              },
              {
                speaker: 'Woman',
                text: "Yes, there is. It's in Mill Lane.",
                translation: {
                  fr: 'Oui. Il est dans Mill Lane.',
                  es: 'Sí, hay uno. Está en Mill Lane.',
                },
              },
              {
                speaker: 'Lucía',
                text: 'How do I get to Mill Lane, please?',
                translation: {
                  fr: "Comment est-ce que je vais à Mill Lane, s'il vous plaît ?",
                  es: '¿Cómo llego a Mill Lane, por favor?',
                },
              },
              {
                speaker: 'Woman',
                text: 'Go straight on. Go past the café and the library. Then take the first street on the left.',
                translation: {
                  fr: 'Va tout droit. Passe devant le café et la bibliothèque. Ensuite, prends la première rue à gauche.',
                  es: 'Sigue derecho. Pasa por delante del café y de la biblioteca. Después toma la primera calle a la izquierda.',
                },
              },
              {
                speaker: 'Lucía',
                text: 'The first street on the left. Is it far?',
                translation: {
                  fr: "La première rue à gauche. C'est loin ?",
                  es: 'La primera calle a la izquierda. ¿Está lejos?',
                },
              },
              {
                speaker: 'Woman',
                text: "No, it isn't. It's about five minutes on foot.",
                translation: {
                  fr: "Non. C'est à environ cinq minutes à pied.",
                  es: 'No. Está a unos cinco minutos a pie.',
                },
              },
              {
                speaker: 'Woman',
                text: "The museum is a big white building. You can't miss it.",
                translation: {
                  fr: 'Le musée est un grand bâtiment blanc. Tu le verras tout de suite.',
                  es: 'El museo es un edificio grande y blanco. Lo vas a ver enseguida.',
                },
              },
              {
                speaker: 'Lucía',
                text: 'Thank you very much.',
                translation: { fr: 'Merci beaucoup.', es: 'Muchas gracias.' },
              },
              {
                speaker: 'Woman',
                text: "You're welcome.",
                translation: { fr: 'De rien.', es: 'De nada.' },
              },
            ],
          },
          caption: {
            fr: 'Écoute chaque réplique et répète-la. Suis ensuite le chemin avec ton doigt sur le plan. Rejoue la scène avec un adulte : tu poses les questions, il lit les réponses.',
            es: 'Escucha cada réplica y repítela. Después sigue el camino con el dedo en el plano. Representa la escena con un adulto: tú haces las preguntas y él lee las respuestas.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Excuse me ou Sorry ?', es: '¿Excuse me o Sorry?' },
          body: {
            fr: "Pour aborder quelqu'un, dis *Excuse me*. Si tu bouscules quelqu'un, dis *Sorry*. Le français dit « pardon » dans les deux cas.\n\nTermine ta question par *please* et remercie avec *Thank you*. On te répondra souvent *You're welcome*.",
            es: "Para dirigirte a alguien, di *Excuse me*. Si chocas con alguien, di *Sorry*. En español, «disculpe» o «perdón» sirven para los dos casos.\n\nTermina tu pregunta con *please* y da las gracias con *Thank you*. A menudo te responderán *You're welcome*.",
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: "Regarder à droite d'abord",
            es: 'Mirar primero a la derecha',
          },
          body: {
            fr: "En Grande-Bretagne, les voitures roulent **à gauche**. Avant de traverser, on regarde donc d'abord à droite. À Londres, beaucoup de passages piétons portent l'inscription *LOOK RIGHT* (ou *LOOK LEFT*) peinte sur le sol. Elle rappelle de quel côté arrivent les voitures, surtout aux visiteurs habitués à l'autre sens.\n\nLa rue commerçante d'une ville britannique s'appelle souvent *the high street*. On y trouve la poste, la banque, les cafés et les magasins.",
            es: 'En Gran Bretaña, los carros circulan **por la izquierda**. Antes de cruzar, entonces, se mira primero a la derecha. En Londres, muchos pasos peatonales tienen escrito *LOOK RIGHT* (o *LOOK LEFT*) en el suelo. Recuerda de qué lado vienen los carros, sobre todo a los visitantes acostumbrados al otro sentido.\n\nLa calle comercial de una ciudad británica suele llamarse *the high street*. Allí están el correo, el banco, las cafeterías y las tiendas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-first-left',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: "Remets les mots dans l'ordre pour indiquer le chemin.",
              es: 'Ordena las palabras para explicar el camino.',
            },
            items: [
              { id: 'a', text: 'Go' },
              { id: 'b', text: 'straight on' },
              { id: 'c', text: 'and take' },
              { id: 'd', text: 'the first street' },
              { id: 'e', text: 'on the left.' },
            ],
            hint: {
              fr: 'Une indication commence par un verbe, sans sujet. Le rang de la rue vient avant le côté.',
              es: 'Una indicación empieza por un verbo, sin sujeto. El número de la calle va antes del lado.',
            },
            explanation: {
              fr: '« Go straight on and take the first street on the left. » Le verbe ouvre la phrase, sans sujet : c’est l’impératif.',
              es: '«Go straight on and take the first street on the left.» El verbo abre la frase, sin sujeto: es el imperativo.',
            },
          },
        },
      ],
    },
    {
      id: 'where-i-live',
      title: {
        fr: "Décrire l'endroit où tu vis",
        es: 'Describir el lugar donde vives',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Trois élèves de onze ans décrivent l'endroit où ils vivent : Ravi en Angleterre, Ana au Costa Rica et Moussa au Sénégal. Lis leurs textes une première fois sans t'arrêter aux mots inconnus. Relis-les ensuite avec le lexique.",
            es: 'Tres alumnos de once años describen el lugar donde viven: Ravi en Inglaterra, Ana en Costa Rica y Moussa en Senegal. Lee sus textos una primera vez sin detenerte en las palabras desconocidas. Después vuelve a leerlos con el glosario.',
          },
        },
        {
          kind: 'reading',
          language: 'en',
          title: 'Where we live',
          paragraphs: [
            "Hi, I'm Ravi. I live in a small town in England. There's a station, a library and a museum. There are lots of shops in the town centre. There isn't a beach, but there's a big swimming pool. I live in a flat next to the park.",
            "Hello, my name's Ana. I live in a village in the mountains of Costa Rica. In the middle of the village, there's a church, a school and a football pitch. There isn't a supermarket, but there are two small shops. There are coffee farms behind my house.",
            "Hi, I'm Moussa. I live in the countryside in Senegal, on a farm near a river. There aren't any shops near my house. There are mango trees, goats and chickens. My school is in the next village. I go there by bike.",
          ],
          glossary: [
            {
              word: 'small town',
              meaning: { fr: 'petite ville', es: 'ciudad pequeña' },
            },
            {
              word: 'flat',
              meaning: {
                fr: 'appartement (apartment aux États-Unis)',
                es: 'apartamento (apartment en Estados Unidos)',
              },
            },
            { word: 'village', meaning: { fr: 'village', es: 'pueblo' } },
            {
              word: 'football pitch',
              meaning: {
                fr: 'terrain de foot (soccer field aux États-Unis)',
                es: 'cancha de fútbol (soccer field en Estados Unidos)',
              },
            },
            {
              word: 'coffee farms',
              meaning: { fr: 'plantations de café', es: 'cafetales' },
            },
            { word: 'countryside', meaning: { fr: 'campagne', es: 'campo' } },
            { word: 'farm', meaning: { fr: 'ferme', es: 'finca, granja' } },
            {
              word: 'mango trees',
              meaning: { fr: 'manguiers', es: 'árboles de mango' },
            },
            { word: 'goats', meaning: { fr: 'chèvres', es: 'cabras' } },
            { word: 'by bike', meaning: { fr: 'à vélo', es: 'en bicicleta' } },
          ],
        },
        {
          kind: 'table',
          caption: { fr: 'Dire où tu vis', es: 'Decir dónde vives' },
          headers: ['I live…', { fr: 'Je vis…', es: 'Vivo…' }],
          rows: [
            [
              'in a city',
              { fr: 'dans une grande ville', es: 'en una ciudad grande' },
            ],
            ['in a town', { fr: 'dans une ville', es: 'en una ciudad' }],
            ['in a village', { fr: 'dans un village', es: 'en un pueblo' }],
            ['in the countryside', { fr: 'à la campagne', es: 'en el campo' }],
            ['on a farm', { fr: 'dans une ferme', es: 'en una finca' }],
            [
              'by the sea',
              { fr: 'au bord de la mer', es: 'a la orilla del mar' },
            ],
            [
              'in the mountains',
              { fr: 'à la montagne', es: 'en las montañas' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: "La campagne n'est pas a campaign",
            es: 'Vivir en el campo no es in the field',
          },
          body: {
            fr: "*A campaign* est une campagne électorale ou publicitaire. La campagne, avec ses champs et ses fermes, se dit **the countryside** : *I live in the countryside.*\n\nPour une ferme, l'anglais dit **on** : *I live on a farm.*",
            es: '*A field* es un campo concreto: un terreno de cultivo o una cancha. Vivir en el campo, lejos de la ciudad, se dice **in the countryside**: *I live in the countryside.*\n\nPara una finca, el inglés usa **on**: *I live on a farm.*',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ana',
            kind: 'truefalse',
            prompt: {
              fr: "D'après son texte, Ana vit dans une grande ville.",
              es: 'Según su texto, Ana vive en una ciudad grande.',
            },
            answer: false,
            hint: {
              fr: "Relis la deuxième phrase du texte d'Ana.",
              es: 'Vuelve a leer la segunda frase del texto de Ana.',
            },
            explanation: {
              fr: 'Faux. Ana écrit « I live in a village in the mountains » : elle vit dans un village, à la montagne.',
              es: 'Falso. Ana escribe «I live in a village in the mountains»: vive en un pueblo, en las montañas.',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'À toi de parler', es: 'Te toca hablar' },
          body: {
            fr: "Décris l'endroit où tu vis à un adulte de ta famille, en cinq phrases, sans lire : où tu vis, deux choses qu'il y a, une chose qu'il n'y a pas, et où est ta maison.\n\n*I live in… There's… There are… There isn't… My house is next to…*\n\nExplique-lui ensuite en anglais le chemin de chez toi à un lieu proche, avec ton doigt sur un plan ou une carte.",
            es: "Describe el lugar donde vives a un adulto de tu familia, en cinco frases, sin leer: dónde vives, dos cosas que hay, una cosa que no hay y dónde está tu casa.\n\n*I live in… There's… There are… There isn't… My house is next to…*\n\nDespués explícale en inglés el camino de tu casa a un lugar cercano, con el dedo sobre un plano o un mapa.",
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: "À toi d'écrire", es: 'Te toca escribir' },
          body: {
            fr: 'Écris ton propre texte dans ton cahier, comme Ravi, Ana et Moussa : *Where I live*. En six phrases, emploie *there is*, *there are*, une négation et au moins deux prépositions de lieu. Termine par une question pour l’un des trois.',
            es: 'Escribe tu propio texto en tu cuaderno, como Ravi, Ana y Moussa: *Where I live*. En seis frases, usa *there is*, *there are*, una negación y al menos dos preposiciones de lugar. Termina con una pregunta para uno de los tres.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "**There's** annonce une seule chose, **there are** plusieurs : *There's a park. There are two cafés.* Négation : *there isn't*, *there aren't*. Question : *Is there…? Are there any…?*",
      es: "**There's** anuncia una sola cosa, **there are** varias: *There's a park. There are two cafés.* Negación: *there isn't*, *there aren't*. Pregunta: *Is there…? Are there any…?*",
    },
    {
      fr: 'Pour situer un lieu : *next to* (à côté de), *between* (entre), *opposite* (en face de), *in front of* (devant), *behind* (derrière), *on the corner of* (au coin de).',
      es: 'Para ubicar un lugar: *next to* (al lado de), *between* (entre), *opposite* (enfrente de), *in front of* (delante de), *behind* (detrás de), *on the corner of* (en la esquina de).',
    },
    {
      fr: "Pour demander ton chemin : *Excuse me, where's the museum, please?* ou *How do I get to the museum?*",
      es: "Para preguntar el camino: *Excuse me, where's the museum, please?* o *How do I get to the museum?*",
    },
    {
      fr: "Pour indiquer le chemin, le verbe se met seul, sans sujet : *Go straight on. Turn left. Take the first street on the right. It's on your left.*",
      es: "Para explicar el camino, el verbo va solo, sin sujeto: *Go straight on. Turn left. Take the first street on the right. It's on your left.*",
    },
    {
      fr: 'On vit *in a town*, *in a village*, *in the countryside*, mais *on a farm*.',
      es: 'Se vive *in a town*, *in a village*, *in the countryside*, pero *on a farm*.',
    },
  ],
  terms: [
    {
      term: 'high street',
      definition: {
        fr: "La rue commerçante d'une ville britannique, avec ses magasins, sa poste et sa banque.",
        es: 'La calle comercial de una ciudad británica, con sus tiendas, su correo y su banco.',
      },
    },
    {
      term: 'crossroads',
      definition: {
        fr: "Un carrefour : l'endroit où deux rues se croisent.",
        es: 'Un cruce: el lugar donde dos calles se cruzan.',
      },
    },
    {
      term: 'opposite',
      definition: {
        fr: "En face de, de l'autre côté de la rue : The school is opposite the park.",
        es: 'Enfrente de, al otro lado de la calle: The school is opposite the park.',
      },
    },
    {
      term: 'next to',
      definition: {
        fr: 'À côté de, du même côté de la rue : The café is next to the bakery.',
        es: 'Al lado de, del mismo lado de la calle: The café is next to the bakery.',
      },
    },
    {
      term: 'countryside',
      definition: {
        fr: 'La campagne : les champs et les fermes, loin des villes.',
        es: 'El campo: los cultivos y las fincas, lejos de las ciudades.',
      },
    },
    {
      term: { fr: 'impératif', es: 'imperativo' },
      definition: {
        fr: 'La forme du verbe qui donne un ordre ou une indication, sans sujet : Turn left.',
        es: 'La forma del verbo que da una orden o una indicación, sin sujeto: Turn left.',
      },
    },
  ],
  practice: [
    {
      id: 'match-places',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque lieu à sa traduction.',
        es: 'Une cada lugar con su traducción.',
      },
      pairs: [
        {
          id: 'library',
          left: 'library',
          right: { fr: 'la bibliothèque', es: 'la biblioteca' },
        },
        {
          id: 'bookshop',
          left: 'bookshop',
          right: { fr: 'la librairie', es: 'la librería' },
        },
        {
          id: 'bakery',
          left: 'bakery',
          right: { fr: 'la boulangerie', es: 'la panadería' },
        },
        {
          id: 'post-office',
          left: 'post office',
          right: { fr: 'la poste', es: 'la oficina de correos' },
        },
        {
          id: 'swimming-pool',
          left: 'swimming pool',
          right: { fr: 'la piscine', es: 'la piscina' },
        },
        {
          id: 'station',
          left: 'station',
          right: { fr: 'la gare', es: 'la estación de tren' },
        },
      ],
      hint: {
        fr: 'Commence par les mots que tu reconnais, puis procède par élimination.',
        es: 'Empieza por las palabras que reconoces y luego descarta.',
      },
      explanation: {
        fr: '« Library » est la bibliothèque ; la librairie se dit « bookshop ». « Bakery » vient de « bake », faire cuire au four.',
        es: '«Library» es la biblioteca; la librería se dice «bookshop». «Bakery» viene de «bake», hornear.',
      },
    },
    {
      id: 'choice-bakery',
      kind: 'choice',
      prompt: {
        fr: 'Tu veux acheter du pain. Où vas-tu ?',
        es: 'Quieres comprar pan. ¿A dónde vas?',
      },
      options: [
        { id: 'a', text: 'to the bakery' },
        { id: 'b', text: 'to the bank' },
        { id: 'c', text: 'to the library' },
        { id: 'd', text: 'to the post office' },
      ],
      answer: 'a',
      hint: {
        fr: 'Cherche le mot qui contient un verbe de cuisine.',
        es: 'Busca la palabra que contiene un verbo de cocina.',
      },
      explanation: {
        fr: 'On achète du pain à la boulangerie : « the bakery », de « bake », faire cuire au four. « Bank » se ressemble un peu, mais c’est la banque.',
        es: 'El pan se compra en la panadería: «the bakery», de «bake», hornear. «Bank» se parece un poco, pero es el banco.',
      },
    },
    {
      id: 'classify-there',
      kind: 'classify',
      prompt: {
        fr: "Range chaque groupe de mots : faut-il there's ou there are ?",
        es: "Clasifica cada grupo de palabras: ¿hace falta there's o there are?",
      },
      categories: [
        { id: 'is', label: "There's…" },
        { id: 'are', label: 'There are…' },
      ],
      items: [
        { id: 'i1', text: 'a big park', category: 'is' },
        { id: 'i2', text: 'two cafés', category: 'are' },
        { id: 'i3', text: 'an old church', category: 'is' },
        { id: 'i4', text: 'lots of shops', category: 'are' },
        { id: 'i5', text: 'a swimming pool', category: 'is' },
        { id: 'i6', text: 'three bus stops', category: 'are' },
        { id: 'i7', text: 'a museum', category: 'is' },
        { id: 'i8', text: 'some trees', category: 'are' },
      ],
      hint: {
        fr: 'Une seule chose ou plusieurs ? Regarde le premier mot : a, an, un nombre…',
        es: '¿Una sola cosa o varias? Mira la primera palabra: a, an, un número…',
      },
      explanation: {
        fr: "Après « a » ou « an », une seule chose : there's. Après un nombre, « lots of » ou « some », plusieurs choses : there are.",
        es: "Después de «a» o «an», una sola cosa: there's. Después de un número, «lots of» o «some», varias cosas: there are.",
      },
    },
    {
      id: 'cloze-there-village',
      kind: 'cloze',
      prompt: {
        fr: "Complète la description du village d'Ana.",
        es: 'Completa la descripción del pueblo de Ana.',
      },
      text: 'In my village, {1} a church. {2} two small shops, but {3} a supermarket. {4} a bus stop? Yes, there is.',
      gaps: [
        { id: '1', options: ["there's", 'there are'], answer: 0 },
        { id: '2', options: ['There is', 'There are'], answer: 1 },
        { id: '3', options: ["there isn't", "there aren't"], answer: 0 },
        { id: '4', options: ['Is there', 'Are there', 'There is'], answer: 0 },
      ],
      hint: {
        fr: 'Pour chaque trou : une chose ou plusieurs ? Pour la question, quel mot passe en premier ?',
        es: 'En cada hueco: ¿una cosa o varias? En la pregunta, ¿qué palabra va primero?',
      },
      explanation: {
        fr: "« a church » et « a supermarket » : une chose, donc there's et there isn't. « two small shops » : there are. Dans la question, is passe devant there : « Is there a bus stop? »",
        es: "«a church» y «a supermarket»: una cosa, así que there's y there isn't. «two small shops»: there are. En la pregunta, is va delante de there: «Is there a bus stop?»",
      },
    },
    {
      id: 'tf-cafe-bank',
      kind: 'truefalse',
      prompt: {
        fr: 'Regarde le plan. Cette phrase est-elle vraie ? « The café is opposite the bank. »',
        es: 'Mira el plano. ¿Esta frase es verdadera? «The café is opposite the bank.»',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      answer: true,
      hint: {
        fr: 'Opposite : de chaque côté de la rue, face à face.',
        es: 'Opposite: a cada lado de la calle, cara a cara.',
      },
      explanation: {
        fr: 'Vrai. Le café est à gauche de Station Road et la banque à droite, à la même hauteur : ils sont face à face.',
        es: 'Verdadero. El café está a la izquierda de Station Road y el banco a la derecha, a la misma altura: están cara a cara.',
      },
    },
    {
      id: 'choice-opposite-library',
      kind: 'choice',
      prompt: {
        fr: 'Regarde le plan. Complète : « The library is … the cinema. »',
        es: 'Mira el plano. Completa: «The library is … the cinema.»',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      options: [
        { id: 'a', text: 'opposite' },
        { id: 'b', text: 'in front of' },
        { id: 'c', text: 'next to' },
        { id: 'd', text: 'behind' },
      ],
      answer: 'a',
      hint: {
        fr: 'La bibliothèque et le cinéma sont-ils du même côté de la rue ?',
        es: '¿La biblioteca y el cine están del mismo lado de la calle?',
      },
      explanation: {
        fr: 'La bibliothèque est à gauche, le cinéma à droite, face à face : « opposite ». « In front of » voudrait dire devant, du même côté.',
        es: 'La biblioteca está a la izquierda y el cine a la derecha, cara a cara: «opposite». «In front of» querría decir delante, del mismo lado.',
      },
    },
    {
      id: 'input-next-to',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Regarde le plan et complète avec un seul mot : « The bakery is next … the café. »',
        es: 'Mira el plano y completa con una sola palabra: «The bakery is next … the café.»',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      answers: ['to'],
      hint: {
        fr: '« À côté de » s’écrit en deux mots en anglais.',
        es: '«Al lado de» se escribe con dos palabras en inglés.',
      },
      explanation: {
        fr: '« The bakery is next to the café. » Next ne va jamais seul : on dit « next to ».',
        es: '«The bakery is next to the café.» Next nunca va solo: se dice «next to».',
      },
    },
    {
      id: 'order-get-to',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour demander ton chemin.",
        es: 'Ordena las palabras para preguntar el camino.',
      },
      items: [
        { id: 'a', text: 'Excuse me,' },
        { id: 'b', text: 'how' },
        { id: 'c', text: 'do I' },
        { id: 'd', text: 'get to' },
        { id: 'e', text: 'the museum?' },
      ],
      hint: {
        fr: 'Excuse me ouvre la phrase. Ensuite, la question commence par un mot interrogatif.',
        es: 'Excuse me abre la frase. Después, la pregunta empieza con una palabra interrogativa.',
      },
      explanation: {
        fr: '« Excuse me, how do I get to the museum? » Le mot interrogatif how, puis do, puis le sujet I et le verbe.',
        es: '«Excuse me, how do I get to the museum?» La palabra interrogativa how, luego do, luego el sujeto I y el verbo.',
      },
    },
    {
      id: 'multi-where-live',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases sont correctes ?',
        es: '¿Qué frases son correctas?',
      },
      options: [
        { id: 'a', text: 'I live in a village.' },
        { id: 'b', text: 'I live on a farm.' },
        { id: 'c', text: 'I live in the campaign.' },
        { id: 'd', text: 'I live in the countryside.' },
        { id: 'e', text: 'I live at a small town.' },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Pense au faux ami de « campagne », et à la préposition qui va avec farm.',
        es: 'Piensa en cómo se dice «el campo» y en la preposición que va con farm.',
      },
      explanation: {
        fr: 'On dit « in a village », « in the countryside » et « on a farm ». « A campaign » est une campagne électorale, et on vit « in a town », pas « at a town ».',
        es: 'Se dice «in a village», «in the countryside» y «on a farm». «A campaign» es una campaña electoral, y se vive «in a town», no «at a town».',
      },
    },
    {
      id: 'choice-route-pool',
      kind: 'choice',
      prompt: {
        fr: 'Lucía est à la gare. Elle suit ces indications : « Go straight on. Take the first street on the right. » Où va-t-elle ?',
        es: 'Lucía está en la estación. Sigue estas indicaciones: «Go straight on. Take the first street on the right.» ¿A dónde va?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      options: [
        { id: 'a', text: 'the swimming pool' },
        { id: 'b', text: 'the museum' },
        { id: 'c', text: 'the cinema' },
        { id: 'd', text: 'the park' },
      ],
      answer: 'a',
      hint: {
        fr: "Suis le chemin avec ton doigt sur le plan, en partant d'en bas.",
        es: 'Sigue el camino con el dedo en el plano, empezando desde abajo.',
      },
      explanation: {
        fr: 'Lucía remonte Station Road jusqu’au carrefour, puis tourne à droite dans Mill Lane : c’est la piscine. Le musée est aussi dans Mill Lane, mais à gauche.',
        es: 'Lucía sube por Station Road hasta el cruce y dobla a la derecha en Mill Lane: es la piscina. El museo también está en Mill Lane, pero a la izquierda.',
      },
    },
    {
      id: 'input-park-right',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Ravi est à la gare et veut aller au parc. Complète la dernière indication avec un seul mot : « Go straight on. Cross Mill Lane. The park is on your … »',
        es: 'Ravi está en la estación y quiere ir al parque. Completa la última indicación con una sola palabra: «Go straight on. Cross Mill Lane. The park is on your …»',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      answers: ['right', 'right.'],
      hint: {
        fr: 'En remontant la rue, de quel côté se trouve le parc ?',
        es: 'Subiendo por la calle, ¿de qué lado está el parque?',
      },
      explanation: {
        fr: 'En remontant Station Road, le parc est dans la colonne de droite : « The park is on your right », en face de l’école.',
        es: 'Subiendo por Station Road, el parque está en la columna de la derecha: «The park is on your right», enfrente de la escuela.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-cinema',
      kind: 'choice',
      prompt: {
        fr: 'Où vas-tu pour regarder un film ?',
        es: '¿A dónde vas para ver una película?',
      },
      options: [
        { id: 'a', text: 'to the cinema' },
        { id: 'b', text: 'to the museum' },
        { id: 'c', text: 'to the library' },
        { id: 'd', text: 'to the swimming pool' },
      ],
      answer: 'a',
      explanation: {
        fr: 'On regarde un film au cinéma : « the cinema » en Grande-Bretagne, « the movie theater » aux États-Unis.',
        es: 'Las películas se ven en el cine: «the cinema» en Gran Bretaña, «the movie theater» en Estados Unidos.',
      },
    },
    {
      id: 'quiz-library',
      kind: 'truefalse',
      prompt: {
        fr: '« library » veut dire « librairie ».',
        es: '«library» significa «librería».',
      },
      answer: false,
      explanation: {
        fr: 'Faux. « Library » est un faux ami : c’est la bibliothèque. La librairie se dit « bookshop ».',
        es: 'Falso. «Library» es un falso amigo: es la biblioteca. La librería se dice «bookshop».',
      },
    },
    {
      id: 'quiz-there',
      kind: 'cloze',
      prompt: { fr: 'Complète.', es: 'Completa.' },
      text: '{1} a hospital in my town, and {2} three parks.',
      gaps: [
        { id: '1', options: ["There's", 'There are'], answer: 0 },
        { id: '2', options: ['there is', 'there are'], answer: 1 },
      ],
      explanation: {
        fr: "« a hospital » : une seule chose, there's. « three parks » : plusieurs, there are.",
        es: "«a hospital»: una sola cosa, there's. «three parks»: varias, there are.",
      },
    },
    {
      id: 'quiz-short-answer',
      kind: 'choice',
      prompt: {
        fr: "Il n'y a pas de cinéma dans ton village. Réponds à la question « Is there a cinema in your village? »",
        es: 'En tu pueblo no hay cine. Responde a la pregunta «Is there a cinema in your village?»',
      },
      options: [
        { id: 'a', text: "No, there isn't." },
        { id: 'b', text: "No, it isn't." },
        { id: 'c', text: "No, there aren't." },
        { id: 'd', text: "No, I don't." },
      ],
      answer: 'a',
      explanation: {
        fr: "La réponse courte reprend there et is : « No, there isn't. » Il s'agit d'un seul cinéma, donc isn't et pas aren't.",
        es: "La respuesta corta repite there e is: «No, there isn't.» Se trata de un solo cine, así que isn't y no aren't.",
      },
    },
    {
      id: 'quiz-opposite',
      kind: 'choice',
      prompt: {
        fr: 'Regarde le plan. Quelle phrase est vraie ?',
        es: 'Mira el plano. ¿Qué frase es verdadera?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      options: [
        { id: 'a', text: 'The school is opposite the park.' },
        { id: 'b', text: 'The school is next to the park.' },
        { id: 'c', text: 'The school is in front of the park.' },
        { id: 'd', text: 'The school is between the park and the library.' },
      ],
      answer: 'a',
      explanation: {
        fr: "L'école et le parc sont de chaque côté de la rue, face à face : « opposite ». « In front of » voudrait dire devant, du même côté de la rue.",
        es: 'La escuela y el parque están a cada lado de la calle, cara a cara: «opposite». «In front of» querría decir delante, del mismo lado de la calle.',
      },
    },
    {
      id: 'quiz-ask-way',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour demander poliment où est la gare.",
        es: 'Ordena las palabras para preguntar con cortesía dónde está la estación.',
      },
      items: [
        { id: 'a', text: 'Excuse me,' },
        { id: 'b', text: "where's" },
        { id: 'c', text: 'the station,' },
        { id: 'd', text: 'please?' },
      ],
      explanation: {
        fr: "« Excuse me, where's the station, please? » Excuse me pour aborder la personne, la question, puis please.",
        es: "«Excuse me, where's the station, please?» Excuse me para dirigirse a la persona, la pregunta y después please.",
      },
    },
    {
      id: 'quiz-route-museum',
      kind: 'choice',
      prompt: {
        fr: 'Tu es à la gare. « Go straight on. Take the first street on the left. » Quel lieu trouves-tu dans cette rue ?',
        es: 'Estás en la estación. «Go straight on. Take the first street on the left.» ¿Qué lugar encuentras en esa calle?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'à ta gauche', es: 'a tu izquierda' },
          'Station Road',
          { fr: 'à ta droite', es: 'a tu derecha' },
        ],
        rows: [
          ['school', '↑', 'park'],
          ['← Mill Lane (museum)', 'crossroads', 'Mill Lane (swimming pool) →'],
          ['library', '↑', 'cinema'],
          ['café', '↑', 'bank'],
          ['bakery', '↑', 'post office'],
          ['station', 'you are here', 'supermarket'],
        ],
      },
      options: [
        { id: 'a', text: 'the museum' },
        { id: 'b', text: 'the swimming pool' },
        { id: 'c', text: 'the library' },
        { id: 'd', text: 'the school' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Tu remontes Station Road jusqu’au carrefour et tu tournes à gauche dans Mill Lane : le musée y est. La piscine est de l’autre côté, à droite.',
        es: 'Subes por Station Road hasta el cruce y doblas a la izquierda en Mill Lane: ahí está el museo. La piscina está del otro lado, a la derecha.',
      },
    },
    {
      id: 'quiz-farm',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase de Moussa.',
        es: 'Completa la frase de Moussa.',
      },
      text: 'I live {1} a farm {2} the countryside.',
      gaps: [
        { id: '1', options: ['on', 'in', 'at'], answer: 0 },
        { id: '2', options: ['on', 'in', 'at'], answer: 1 },
      ],
      explanation: {
        fr: 'On dit « on a farm » et « in the countryside » : « I live on a farm in the countryside. »',
        es: 'Se dice «on a farm» e «in the countryside»: «I live on a farm in the countryside.»',
      },
    },
  ],
  flashcards: [
    {
      id: 'there-is-are',
      front: {
        fr: 'Traduis : il y a un parc, il y a deux cafés.',
        es: 'Traduce: hay un parque, hay dos cafeterías.',
      },
      back: "There's a park. There are two cafés.",
    },
    {
      id: 'opposite',
      front: {
        fr: 'Comment dit-on « en face de » ?',
        es: '¿Cómo se dice «enfrente de»?',
      },
      back: 'opposite',
    },
    {
      id: 'in-front-of',
      front: {
        fr: 'Comment dit-on « devant » ?',
        es: '¿Cómo se dice «delante de»?',
      },
      back: 'in front of',
    },
    {
      id: 'library',
      front: {
        fr: 'Que veut dire library ? Et bookshop ?',
        es: '¿Qué significa library? ¿Y bookshop?',
      },
      back: {
        fr: 'library : la bibliothèque. bookshop : la librairie.',
        es: 'library: la biblioteca. bookshop: la librería.',
      },
    },
    {
      id: 'straight-on',
      front: {
        fr: 'Comment dit-on « va tout droit » ?',
        es: '¿Cómo se dice «sigue derecho»?',
      },
      back: 'Go straight on.',
    },
    {
      id: 'first-left',
      front: {
        fr: 'Comment dit-on « prends la première rue à gauche » ?',
        es: '¿Cómo se dice «toma la primera calle a la izquierda»?',
      },
      back: 'Take the first street on the left.',
    },
    {
      id: 'ask-way',
      front: {
        fr: 'Demande poliment où est la gare.',
        es: 'Pregunta con cortesía dónde está la estación.',
      },
      back: "Excuse me, where's the station, please?",
    },
    {
      id: 'countryside',
      front: {
        fr: 'Comment dit-on « je vis à la campagne » ?',
        es: '¿Cómo se dice «vivo en el campo»?',
      },
      back: 'I live in the countryside.',
    },
  ],
}
