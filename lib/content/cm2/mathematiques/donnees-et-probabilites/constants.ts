import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_DONNEES_ET_PROBABILITES: Lesson = {
  slug: 'donnees-et-probabilites',
  title: {
    fr: 'Ranger des données et dire ses chances',
    es: 'Ordenar datos y expresar probabilidades',
  },
  summary: {
    fr: 'Tu vas lire et construire des tableaux et des diagrammes en barres. Puis tu diras si un événement est certain, possible ou impossible, et tu compteras tes chances avec un dé.',
    es: 'Vas a leer y construir tablas y gráficos de barras. Luego dirás si un evento es seguro, posible o imposible, y contarás tus posibilidades con un dado.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais lire un tableau et un diagramme en barres pour répondre à une question.',
      es: 'Sé leer una tabla y un gráfico de barras para responder a una pregunta.',
    },
    {
      fr: 'Je sais ranger des données dans un tableau et construire un diagramme en barres.',
      es: 'Sé ordenar datos en una tabla y construir un gráfico de barras.',
    },
    {
      fr: 'Je sais dire si un événement est certain, possible ou impossible.',
      es: 'Sé decir si un evento es seguro, posible o imposible.',
    },
    {
      fr: 'Je sais dire et comparer des chances, comme « une chance sur six ».',
      es: 'Sé expresar y comparar probabilidades, como «una posibilidad entre seis».',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'lire-tableau',
      title: {
        fr: 'Trouver un nombre dans un tableau',
        es: 'Encontrar un número en una tabla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pendant trois jours, la classe de Noa a compté les fruits mangés à la récréation. Les résultats sont rangés dans un **tableau** : chaque ligne parle d’un fruit, chaque colonne d’un jour.\n\nPour lire un nombre, pars de la ligne du fruit et de la colonne du jour. Le nombre est dans la case où elles se croisent. La dernière colonne donne le total de chaque ligne.',
            es: 'Durante tres días, la clase de Noa contó las frutas que se comieron en el recreo. Los resultados están ordenados en una **tabla**: cada fila habla de una fruta y cada columna de un día.\n\nPara leer un número, parte de la fila de la fruta y de la columna del día. El número está en la casilla donde se cruzan. La última columna da el total de cada fila.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les fruits mangés à la récréation',
            es: 'Las frutas que se comieron en el recreo',
          },
          headers: [
            { fr: 'Fruit', es: 'Fruta' },
            { fr: 'Lundi', es: 'Lunes' },
            { fr: 'Mardi', es: 'Martes' },
            { fr: 'Jeudi', es: 'Jueves' },
            'Total',
          ],
          rows: [
            [{ fr: 'Bananes', es: 'Bananas' }, '6', '4', '5', '15'],
            [{ fr: 'Pommes', es: 'Manzanas' }, '3', '5', '2', '10'],
            [{ fr: 'Mangues', es: 'Mangos' }, '4', '6', '8', '18'],
            [{ fr: 'Oranges', es: 'Naranjas' }, '2', '1', '3', '6'],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tableau',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Combien de pommes ont été mangées le mardi ?',
              es: '¿Cuántas manzanas se comieron el martes?',
            },
            answers: ['5'],
            hint: {
              fr: 'Cherche la ligne des pommes, puis descends dans la colonne du mardi.',
              es: 'Busca la fila de las manzanas y luego la columna del martes.',
            },
            explanation: {
              fr: 'La ligne « Pommes » croise la colonne « Mardi » dans la case qui contient 5.',
              es: 'La fila «Manzanas» se cruza con la columna «Martes» en la casilla que tiene 5.',
            },
          },
        },
      ],
    },
    {
      id: 'construire-tableau',
      title: {
        fr: 'Ranger des réponses dans un tableau',
        es: 'Ordenar respuestas en una tabla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Lina a demandé à dix amis leur sport préféré. Elle a noté les réponses dans l’ordre : football, natation, football, basket, football, natation, danse, football, basket, natation.\n\nDans cette liste, on voit mal quel sport gagne. Lina compte donc chaque réponse et range les nombres dans un tableau.',
            es: 'Lina preguntó a diez amigos cuál es su deporte favorito. Anotó las respuestas en orden: fútbol, natación, fútbol, básquetbol, fútbol, natación, danza, fútbol, básquetbol, natación.\n\nEn esta lista cuesta ver qué deporte gana. Por eso Lina cuenta cada respuesta y ordena los números en una tabla.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compter les réponses de Lina',
            es: 'Contar las respuestas de Lina',
          },
          steps: [
            {
              text: {
                fr: 'Écris une seule fois chaque réponse différente : football, natation, basket, danse.',
                es: 'Escribe una sola vez cada respuesta distinta: fútbol, natación, básquetbol, danza.',
              },
            },
            {
              text: {
                fr: 'Lis la liste dans l’ordre. À chaque réponse, fais un trait à côté du bon sport et barre la réponse lue.',
                es: 'Lee la lista en orden. En cada respuesta, haz una rayita junto al deporte correcto y tacha la respuesta leída.',
              },
            },
            {
              text: {
                fr: 'Compte les traits et écris les nombres dans le tableau.',
                es: 'Cuenta las rayitas y escribe los números en la tabla.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'Sport', es: 'Deporte' },
                  { fr: 'Nombre d’amis', es: 'Número de amigos' },
                ],
                rows: [
                  [{ fr: 'Football', es: 'Fútbol' }, '4'],
                  [{ fr: 'Natation', es: 'Natación' }, '3'],
                  [{ fr: 'Basket', es: 'Básquetbol' }, '2'],
                  [{ fr: 'Danse', es: 'Danza' }, '1'],
                ],
              },
            },
            {
              text: {
                fr: 'Vérifie le total : 4 + 3 + 2 + 1 = 10. C’est bien le nombre d’amis interrogés.',
                es: 'Verifica el total: 4 + 3 + 2 + 1 = 10. Es justo el número de amigos a los que preguntó.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-compter',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Trois autres amis répondent : football, danse, football. Combien d’amis ont maintenant choisi le football ?',
              es: 'Otros tres amigos responden: fútbol, danza, fútbol. ¿Cuántos amigos eligieron ahora el fútbol?',
            },
            answers: ['6'],
            hint: {
              fr: 'Pars du nombre déjà écrit dans le tableau.',
              es: 'Parte del número que ya está en la tabla.',
            },
            explanation: {
              fr: 'Le tableau indiquait 4 pour le football. Deux nouvelles réponses disent football : 4 + 2 = 6.',
              es: 'La tabla indicaba 4 para el fútbol. Dos respuestas nuevas dicen fútbol: 4 + 2 = 6.',
            },
          },
        },
      ],
    },
    {
      id: 'diagramme',
      title: {
        fr: 'Lire et construire un diagramme en barres',
        es: 'Leer y construir un gráfico de barras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **diagramme en barres** montre les nombres d’un tableau par des barres. Plus le nombre est grand, plus la barre est haute. D’un coup d’œil, on voit quelle réponse gagne.\n\nAvant de lire une barre, regarde l’**axe gradué** sur le côté. Il dit combien vaut chaque trait.',
            es: 'Un **gráfico de barras** (*diagramme en barres*) muestra con barras los números de una tabla. Cuanto mayor es el número, más alta es la barra. De un vistazo se ve qué respuesta gana.\n\nAntes de leer una barra, mira el **eje graduado** del costado. Dice cuánto vale cada marca.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le sport préféré des amis de Lina',
            es: 'El deporte favorito de los amigos de Lina',
          },
          visual: {
            kind: 'bars',
            unit: { fr: 'amis', es: 'amigos' },
            data: [
              { label: { fr: 'Football', es: 'Fútbol' }, value: 4 },
              { label: { fr: 'Natation', es: 'Natación' }, value: 3 },
              { label: { fr: 'Basket', es: 'Básquetbol' }, value: 2 },
              { label: { fr: 'Danse', es: 'Danza' }, value: 1 },
            ],
          },
          caption: {
            fr: 'Les mêmes nombres que dans le tableau de Lina, dessinés en barres.',
            es: 'Los mismos números que en la tabla de Lina, dibujados con barras.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Lis l’axe avant les barres',
            es: 'Lee el eje antes que las barras',
          },
          body: {
            fr: 'Sur certains diagrammes, un trait vaut 2, 5 ou 10. Si l’axe va de 5 en 5, une barre qui monte au 3e trait vaut 15, et non 3.',
            es: 'En algunos gráficos, cada marca vale 2, 5 o 10. Si el eje va de 5 en 5, una barra que sube hasta la 3.ª marca vale 15, y no 3.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis le diagramme des animaux',
            es: 'Construye el gráfico de los animales',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'L’animal préféré des élèves',
              es: 'El animal favorito de los alumnos',
            },
            unit: { fr: 'élèves', es: 'alumnos' },
            data: [
              { label: { fr: 'Chien', es: 'Perro' }, value: 9 },
              { label: { fr: 'Chat', es: 'Gato' }, value: 7 },
              { label: { fr: 'Poisson', es: 'Pez' }, value: 4 },
              { label: { fr: 'Oiseau', es: 'Pájaro' }, value: 3 },
              { label: { fr: 'Lapin', es: 'Conejo' }, value: 2 },
            ],
          },
          caption: {
            fr: 'Une classe de 25 élèves a choisi son animal préféré.',
            es: 'Una clase de 25 alumnos eligió su animal favorito.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-diagramme',
            kind: 'choice',
            prompt: {
              fr: 'Combien de livres de plus ont été empruntés le mardi que le jeudi ?',
              es: '¿Cuántos libros más se prestaron el martes que el jueves?',
            },
            visual: {
              kind: 'bars',
              unit: { fr: 'livres', es: 'libros' },
              data: [
                { label: { fr: 'Lundi', es: 'Lunes' }, value: 12 },
                { label: { fr: 'Mardi', es: 'Martes' }, value: 18 },
                { label: { fr: 'Jeudi', es: 'Jueves' }, value: 9 },
                { label: { fr: 'Vendredi', es: 'Viernes' }, value: 15 },
              ],
            },
            options: [
              { id: 'a', text: '9' },
              { id: 'b', text: '18' },
              { id: 'c', text: '27' },
              { id: 'd', text: '3' },
            ],
            answer: 'a',
            hint: {
              fr: 'Lis la hauteur des deux barres, puis calcule l’écart.',
              es: 'Lee la altura de las dos barras y luego calcula la diferencia.',
            },
            explanation: {
              fr: 'Mardi : 18 livres. Jeudi : 9 livres. 18 − 9 = 9 livres de plus le mardi.',
              es: 'Martes: 18 libros. Jueves: 9 libros. 18 − 9 = 9 libros más el martes.',
            },
          },
        },
      ],
    },
    {
      id: 'certain-possible-impossible',
      title: {
        fr: 'Certain, possible ou impossible',
        es: 'Seguro, posible o imposible',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu lances un dé ordinaire. Ses six faces portent les nombres de 1 à 6. Avant le lancer, personne ne peut dire quel nombre sortira : c’est le **hasard**.\n\nUn **événement**, c’est ce qui peut se produire ou non. « Obtenir un nombre plus petit que 7 » se produit à chaque lancer : il est **certain**. « Obtenir 8 » ne se produit jamais : il est **impossible**. « Obtenir 5 » peut se produire ou non : il est **possible**.',
            es: 'Lanzas un dado común. Sus seis caras tienen los números del 1 al 6. Antes de lanzarlo, nadie puede decir qué número saldrá: es el **azar** (*hasard*).\n\nUn **evento** (*événement*) es algo que puede ocurrir o no. «Obtener un número menor que 7» ocurre en cada lanzamiento: es **seguro** (*certain*). «Obtener 8» no ocurre nunca: es **imposible**. «Obtener 5» puede ocurrir o no: es **posible**.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Un dé à six faces', es: 'Un dado de seis caras' },
          visual: {
            kind: 'picture',
            glyph: '🎲',
            label: { fr: 'Les faces de 1 à 6', es: 'Las caras del 1 al 6' },
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Possible ne veut pas dire « une chance sur deux »',
            es: 'Posible no quiere decir «mitad y mitad»',
          },
          body: {
            fr: 'Obtenir 6 est possible. Obtenir un nombre plus petit que 6 aussi. Mais le second arrive bien plus souvent, car 5 faces sur 6 conviennent. Un événement possible peut être rare ou fréquent.',
            es: 'Obtener 6 es posible. Obtener un número menor que 6 también. Pero lo segundo pasa mucho más a menudo, porque sirven 5 caras de 6. Un evento posible puede ser raro o frecuente.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-evenements',
            kind: 'classify',
            prompt: {
              fr: 'Range chaque événement dans la bonne boîte.',
              es: 'Coloca cada evento en la caja correcta.',
            },
            categories: [
              { id: 'certain', label: { fr: 'Certain', es: 'Seguro' } },
              { id: 'possible', label: { fr: 'Possible', es: 'Posible' } },
              {
                id: 'impossible',
                label: { fr: 'Impossible', es: 'Imposible' },
              },
            ],
            items: [
              {
                id: 'sept',
                text: {
                  fr: 'Obtenir 7 avec un dé',
                  es: 'Obtener 7 con un dado',
                },
                category: 'impossible',
              },
              {
                id: 'pair',
                text: {
                  fr: 'Obtenir un nombre pair avec un dé',
                  es: 'Obtener un número par con un dado',
                },
                category: 'possible',
              },
              {
                id: 'un-a-six',
                text: {
                  fr: 'Obtenir un nombre de 1 à 6 avec un dé',
                  es: 'Obtener un número del 1 al 6 con un dado',
                },
                category: 'certain',
              },
              {
                id: 'rouge',
                text: {
                  fr: 'Tirer un jeton rouge d’un sac de jetons tous bleus',
                  es: 'Sacar una ficha roja de una bolsa con fichas todas azules',
                },
                category: 'impossible',
              },
              {
                id: 'bleu',
                text: {
                  fr: 'Tirer un jeton bleu de ce même sac',
                  es: 'Sacar una ficha azul de esa misma bolsa',
                },
                category: 'certain',
              },
              {
                id: 'cinq',
                text: {
                  fr: 'Obtenir 5 avec un dé',
                  es: 'Obtener 5 con un dado',
                },
                category: 'possible',
              },
            ],
            hint: {
              fr: 'Pour chaque événement, demande-toi : arrive-t-il toujours, jamais, ou seulement parfois ?',
              es: 'Para cada evento, pregúntate: ¿ocurre siempre, nunca o solo a veces?',
            },
            explanation: {
              fr: 'Un dé n’a pas de 7, et un sac tout bleu n’a pas de rouge : impossible. Un nombre de 1 à 6, ou un jeton bleu dans le sac tout bleu : certain. Le reste peut arriver ou non : possible.',
              es: 'Un dado no tiene 7, y una bolsa toda azul no tiene rojas: imposible. Un número del 1 al 6, o una ficha azul en la bolsa toda azul: seguro. Lo demás puede ocurrir o no: posible.',
            },
          },
        },
      ],
    },
    {
      id: 'plus-ou-moins-probable',
      title: {
        fr: 'Comparer : plus ou moins probable',
        es: 'Comparar: más o menos probable',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Kenji met 7 jetons rouges et 2 jetons bleus dans un sac. Les jetons ont tous la même taille. Il en tire un sans regarder. Tirer un rouge et tirer un bleu sont possibles tous les deux.\n\nMais il y a plus de jetons rouges. Tirer un rouge est donc **plus probable** que tirer un bleu. Les jetons rouges sont les **cas favorables** à l’événement « tirer un rouge ».',
            es: 'Kenji pone 7 fichas rojas y 2 fichas azules en una bolsa. Todas las fichas tienen el mismo tamaño. Saca una sin mirar. Sacar una roja y sacar una azul son posibles las dos.\n\nPero hay más fichas rojas. Por eso sacar una roja es **más probable** que sacar una azul. Las fichas rojas son los **casos favorables** al evento «sacar una roja».',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le sac de Kenji : 7 jetons rouges sur 9',
            es: 'La bolsa de Kenji: 7 fichas rojas de 9',
          },
          visual: { kind: 'grid', rows: 3, cols: 3, filled: 7 },
          caption: {
            fr: 'Chaque case est un jeton. Les cases coloriées sont les jetons rouges.',
            es: 'Cada casilla es una ficha. Las casillas coloreadas son las fichas rojas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-probable',
            kind: 'choice',
            prompt: {
              fr: 'Un sac contient 3 jetons verts, 5 jetons jaunes et 1 jeton noir. Quelle couleur a le plus de chances de sortir ?',
              es: 'Una bolsa tiene 3 fichas verdes, 5 fichas amarillas y 1 ficha negra. ¿Qué color tiene más posibilidades de salir?',
            },
            options: [
              { id: 'vert', text: { fr: 'Le vert', es: 'El verde' } },
              { id: 'jaune', text: { fr: 'Le jaune', es: 'El amarillo' } },
              { id: 'noir', text: { fr: 'Le noir', es: 'El negro' } },
              {
                id: 'autant',
                text: {
                  fr: 'Les trois couleurs ont autant de chances.',
                  es: 'Los tres colores tienen las mismas posibilidades.',
                },
              },
            ],
            answer: 'jaune',
            hint: {
              fr: 'Compte les jetons de chaque couleur.',
              es: 'Cuenta las fichas de cada color.',
            },
            explanation: {
              fr: 'Il y a 5 jetons jaunes, plus que de verts (3) ou de noirs (1). Le jaune a le plus de cas favorables : c’est le plus probable.',
              es: 'Hay 5 fichas amarillas, más que verdes (3) o negras (1). El amarillo tiene más casos favorables: es el más probable.',
            },
          },
        },
      ],
    },
    {
      id: 'une-chance-sur-six',
      title: {
        fr: 'Dire ses chances : une chance sur six',
        es: 'Expresar la probabilidad: una posibilidad entre seis',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un dé est **équilibré** quand chaque face a autant de chances de sortir que les autres. Il a 6 faces et une seule porte le 4. On a donc **une chance sur six** d’obtenir 4.\n\nPour obtenir un nombre pair, trois faces conviennent : 2, 4 et 6. On a **trois chances sur six**.',
            es: 'Un dado está **equilibrado** cuando cada cara tiene la misma posibilidad de salir que las demás. Tiene 6 caras y solo una tiene el 4. Entonces hay **una posibilidad entre seis** (*une chance sur six*) de obtener 4.\n\nPara obtener un número par sirven tres caras: 2, 4 y 6. Hay **tres posibilidades entre seis**.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Tes chances avec un sac de jetons',
            es: 'Tus posibilidades con una bolsa de fichas',
          },
          steps: [
            {
              text: {
                fr: 'Le sac contient 3 jetons rouges et 7 jetons bleus : 10 jetons en tout.',
                es: 'La bolsa tiene 3 fichas rojas y 7 azules: 10 fichas en total.',
              },
              visual: { kind: 'grid', rows: 2, cols: 5, filled: 3 },
            },
            {
              text: {
                fr: 'Chaque jeton a autant de chances d’être tiré. Les cas favorables à « tirer un rouge » sont les 3 jetons rouges.',
                es: 'Cada ficha tiene la misma posibilidad de salir. Los casos favorables a «sacar una roja» son las 3 fichas rojas.',
              },
            },
            {
              text: {
                fr: 'On a donc **3 chances sur 10** de tirer un rouge, et 7 chances sur 10 de tirer un bleu.',
                es: 'Entonces hay **3 posibilidades entre 10** de sacar una roja, y 7 entre 10 de sacar una azul.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Compter ses chances', es: 'Contar las posibilidades' },
          body: {
            fr: 'Compte tous les cas possibles : les faces du dé, les jetons du sac. Compte ensuite les cas favorables. Avec 3 cas favorables sur 10 cas possibles, on dit « 3 chances sur 10 ».',
            es: 'Cuenta todos los casos posibles: las caras del dado, las fichas de la bolsa. Luego cuenta los casos favorables. Con 3 casos favorables de 10 casos posibles, se dice «3 posibilidades entre 10».',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Une pièce a deux côtés, pile et face : on a une chance sur deux d’obtenir pile. Avec deux pièces, un **tableau à double entrée** montre tous les résultats possibles.',
            es: 'Una moneda tiene dos lados, cara y sello: hay una posibilidad entre dos de obtener sello. Con dos monedas, una **tabla de doble entrada** muestra todos los resultados posibles.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux pièces : 4 résultats possibles. On a une chance sur quatre d’obtenir « pile, pile ».',
            es: 'Dos monedas: 4 resultados posibles. Hay una posibilidad entre cuatro de obtener «sello, sello».',
          },
          headers: [
            { fr: '1re pièce', es: '1.ª moneda' },
            { fr: '2e pièce : pile', es: '2.ª moneda: sello' },
            { fr: '2e pièce : face', es: '2.ª moneda: cara' },
          ],
          rows: [
            [
              { fr: 'pile', es: 'sello' },
              { fr: 'pile, pile', es: 'sello, sello' },
              { fr: 'pile, face', es: 'sello, cara' },
            ],
            [
              { fr: 'face', es: 'cara' },
              { fr: 'face, pile', es: 'cara, sello' },
              { fr: 'face, face', es: 'cara, cara' },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-de',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Avec un dé équilibré, combien de chances sur six as-tu d’obtenir un nombre plus grand que 4 ?',
              es: 'Con un dado equilibrado, ¿cuántas posibilidades entre seis tienes de obtener un número mayor que 4?',
            },
            answers: ['2'],
            hint: {
              fr: 'Écris les faces plus grandes que 4, puis compte-les.',
              es: 'Escribe las caras mayores que 4 y luego cuéntalas.',
            },
            explanation: {
              fr: 'Les faces plus grandes que 4 sont 5 et 6. Cela fait 2 cas favorables : 2 chances sur six.',
              es: 'Las caras mayores que 4 son 5 y 6. Son 2 casos favorables: 2 posibilidades entre seis.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Pour lire un **tableau**, croise une ligne et une colonne.',
      es: 'Para leer una **tabla**, cruza una fila y una columna.',
    },
    {
      fr: 'Dans un **diagramme en barres**, lis d’abord l’axe gradué : il dit combien vaut chaque trait.',
      es: 'En un **gráfico de barras**, lee primero el eje graduado: dice cuánto vale cada marca.',
    },
    {
      fr: 'Un événement est **certain** s’il arrive toujours, **impossible** s’il n’arrive jamais, **possible** s’il peut arriver ou non.',
      es: 'Un evento es **seguro** si ocurre siempre, **imposible** si no ocurre nunca y **posible** si puede ocurrir o no.',
    },
    {
      fr: 'Plus un événement a de cas favorables, plus il est **probable**.',
      es: 'Cuantos más casos favorables tiene un evento, más **probable** es.',
    },
    {
      fr: 'Avec un dé équilibré, chaque face a **une chance sur six** de sortir.',
      es: 'Con un dado equilibrado, cada cara tiene **una posibilidad entre seis** de salir.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'diagramme en barres',
        es: 'diagramme en barres (gráfico de barras)',
      },
      definition: {
        fr: 'Un dessin où chaque nombre est une barre. Plus le nombre est grand, plus la barre est haute.',
        es: 'Un dibujo en el que cada número es una barra. Cuanto mayor es el número, más alta es la barra.',
      },
    },
    {
      term: { fr: 'axe gradué', es: 'axe gradué (eje graduado)' },
      definition: {
        fr: 'La ligne avec des traits régulièrement espacés qui sert à lire la hauteur des barres.',
        es: 'La línea con marcas a distancias iguales que sirve para leer la altura de las barras.',
      },
    },
    {
      term: { fr: 'hasard', es: 'hasard (azar)' },
      definition: {
        fr: 'Ce qui fait qu’on ne peut pas savoir à l’avance le résultat d’un lancer ou d’un tirage.',
        es: 'Lo que hace que no se pueda saber de antemano el resultado de un lanzamiento o de un sorteo.',
      },
    },
    {
      term: { fr: 'événement', es: 'événement (evento)' },
      definition: {
        fr: 'Ce qui peut se produire ou non quand on lance un dé ou tire un jeton : « obtenir 5 ».',
        es: 'Lo que puede ocurrir o no al lanzar un dado o sacar una ficha: «obtener 5».',
      },
    },
    {
      term: { fr: 'certain', es: 'certain (seguro)' },
      definition: {
        fr: 'Se dit d’un événement qui se produit à tous les coups.',
        es: 'Se dice de un evento que ocurre siempre.',
      },
    },
    {
      term: { fr: 'impossible', es: 'impossible (imposible)' },
      definition: {
        fr: 'Se dit d’un événement qui ne se produit jamais.',
        es: 'Se dice de un evento que no ocurre nunca.',
      },
    },
    {
      term: { fr: 'cas favorables', es: 'cas favorables (casos favorables)' },
      definition: {
        fr: 'Les résultats qui font arriver l’événement : les faces 2, 4 et 6 pour « obtenir un nombre pair ».',
        es: 'Los resultados que hacen ocurrir el evento: las caras 2, 4 y 6 para «obtener un número par».',
      },
    },
    {
      term: { fr: 'équilibré', es: 'équilibré (equilibrado)' },
      definition: {
        fr: 'Se dit d’un dé ou d’une pièce dont chaque face a autant de chances de sortir.',
        es: 'Se dice de un dado o de una moneda cuyas caras tienen todas la misma posibilidad de salir.',
      },
    },
  ],
  practice: [
    {
      id: 'lire-case',
      kind: 'choice',
      prompt: {
        fr: 'Combien y a-t-il de filles dans le groupe B ?',
        es: '¿Cuántas niñas hay en el grupo B?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Groupe', es: 'Grupo' },
          { fr: 'Filles', es: 'Niñas' },
          { fr: 'Garçons', es: 'Niños' },
        ],
        rows: [
          [{ fr: 'Groupe A', es: 'Grupo A' }, '12', '14'],
          [{ fr: 'Groupe B', es: 'Grupo B' }, '15', '11'],
        ],
      },
      options: [
        { id: 'a', text: '15' },
        { id: 'b', text: '11' },
        { id: 'c', text: '12' },
        { id: 'd', text: '26' },
      ],
      answer: 'a',
      hint: {
        fr: 'Cherche la ligne du groupe B et la colonne des filles.',
        es: 'Busca la fila del grupo B y la columna de las niñas.',
      },
      explanation: {
        fr: 'La ligne « Groupe B » croise la colonne « Filles » dans la case 15. 11 est le nombre de garçons du groupe B.',
        es: 'La fila «Grupo B» se cruza con la columna «Niñas» en la casilla 15. 11 es el número de niños del grupo B.',
      },
    },
    {
      id: 'total-groupe',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien d’élèves y a-t-il en tout dans le groupe A ?',
        es: '¿Cuántos alumnos hay en total en el grupo A?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Groupe', es: 'Grupo' },
          { fr: 'Filles', es: 'Niñas' },
          { fr: 'Garçons', es: 'Niños' },
        ],
        rows: [
          [{ fr: 'Groupe A', es: 'Grupo A' }, '12', '14'],
          [{ fr: 'Groupe B', es: 'Grupo B' }, '15', '11'],
        ],
      },
      answers: ['26'],
      hint: {
        fr: 'Ajoute les filles et les garçons de la même ligne.',
        es: 'Suma las niñas y los niños de la misma fila.',
      },
      explanation: {
        fr: 'Le groupe A compte 12 filles et 14 garçons : 12 + 14 = 26 élèves.',
        es: 'El grupo A tiene 12 niñas y 14 niños: 12 + 14 = 26 alumnos.',
      },
    },
    {
      id: 'ecart-barres',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Voici les fruits vendus par un marchand en une matinée. Combien de mangues de plus que d’ananas a-t-il vendues ?',
        es: 'Estas son las frutas que vendió un vendedor en una mañana. ¿Cuántos mangos más que piñas vendió?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'fruits', es: 'frutas' },
        data: [
          { label: { fr: 'Mangues', es: 'Mangos' }, value: 40 },
          { label: { fr: 'Papayes', es: 'Papayas' }, value: 25 },
          { label: { fr: 'Ananas', es: 'Piñas' }, value: 15 },
          { label: { fr: 'Bananes', es: 'Bananas' }, value: 35 },
        ],
      },
      answers: ['25'],
      hint: {
        fr: 'Lis la hauteur des deux barres, puis fais une soustraction.',
        es: 'Lee la altura de las dos barras y luego haz una resta.',
      },
      explanation: {
        fr: 'Mangues : 40. Ananas : 15. 40 − 15 = 25 mangues de plus.',
        es: 'Mangos: 40. Piñas: 15. 40 − 15 = 25 mangos más.',
      },
    },
    {
      id: 'axe-gradue',
      kind: 'cloze',
      prompt: {
        fr: 'L’axe d’un diagramme va de 10 en 10. Complète.',
        es: 'El eje de un gráfico va de 10 en 10. Completa.',
      },
      text: {
        fr: 'Une barre qui s’arrête 4 traits au-dessus de 0 vaut {1}. Une barre qui s’arrête au milieu, entre 20 et 30, vaut {2}.',
        es: 'Una barra que llega 4 marcas por encima de 0 vale {1}. Una barra que llega a la mitad, entre 20 y 30, vale {2}.',
      },
      gaps: [
        { id: '1', options: ['4', '40', '14'], answer: 1 },
        { id: '2', options: ['25', '2,5', '30'], answer: 0 },
      ],
      hint: {
        fr: 'Chaque trait ajoute 10.',
        es: 'Cada marca suma 10.',
      },
      explanation: {
        fr: '4 traits de 10 font 40. Au milieu entre 20 et 30, on lit 25.',
        es: '4 marcas de 10 son 40. A la mitad entre 20 y 30 se lee 25.',
      },
    },
    {
      id: 'etapes-diagramme',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes pour construire un diagramme en barres.',
        es: 'Ordena los pasos para construir un gráfico de barras.',
      },
      layout: 'liste',
      items: [
        {
          id: 'compter',
          text: {
            fr: 'Compter les réponses et les ranger dans un tableau.',
            es: 'Contar las respuestas y ordenarlas en una tabla.',
          },
        },
        {
          id: 'axe',
          text: {
            fr: 'Tracer l’axe gradué et choisir combien vaut un trait.',
            es: 'Trazar el eje graduado y elegir cuánto vale cada marca.',
          },
        },
        {
          id: 'barres',
          text: {
            fr: 'Tracer une barre par réponse, à la bonne hauteur.',
            es: 'Trazar una barra por respuesta, a la altura correcta.',
          },
        },
        {
          id: 'verifier',
          text: {
            fr: 'Vérifier chaque barre avec le tableau.',
            es: 'Verificar cada barra con la tabla.',
          },
        },
      ],
      hint: {
        fr: 'On ne peut pas dessiner une barre avant de savoir combien elle vaut.',
        es: 'No se puede dibujar una barra antes de saber cuánto vale.',
      },
      explanation: {
        fr: 'On compte d’abord, puis on prépare l’axe, on trace les barres et on vérifie à la fin.',
        es: 'Primero se cuenta, luego se prepara el eje, se trazan las barras y al final se verifica.',
      },
    },
    {
      id: 'classer-evenements',
      kind: 'classify',
      prompt: {
        fr: 'Un sac contient 4 jetons verts et 2 jetons jaunes. Range chaque événement.',
        es: 'Una bolsa tiene 4 fichas verdes y 2 fichas amarillas. Clasifica cada evento.',
      },
      categories: [
        { id: 'certain', label: { fr: 'Certain', es: 'Seguro' } },
        { id: 'possible', label: { fr: 'Possible', es: 'Posible' } },
        { id: 'impossible', label: { fr: 'Impossible', es: 'Imposible' } },
      ],
      items: [
        {
          id: 'vert',
          text: { fr: 'Tirer un jeton vert', es: 'Sacar una ficha verde' },
          category: 'possible',
        },
        {
          id: 'rouge',
          text: { fr: 'Tirer un jeton rouge', es: 'Sacar una ficha roja' },
          category: 'impossible',
        },
        {
          id: 'vert-ou-jaune',
          text: {
            fr: 'Tirer un jeton vert ou jaune',
            es: 'Sacar una ficha verde o amarilla',
          },
          category: 'certain',
        },
        {
          id: 'jaune',
          text: { fr: 'Tirer un jeton jaune', es: 'Sacar una ficha amarilla' },
          category: 'possible',
        },
        {
          id: 'zero',
          text: { fr: 'Obtenir 0 avec un dé', es: 'Obtener 0 con un dado' },
          category: 'impossible',
        },
        {
          id: 'moins-de-dix',
          text: {
            fr: 'Obtenir un nombre plus petit que 10 avec un dé',
            es: 'Obtener un número menor que 10 con un dado',
          },
          category: 'certain',
        },
      ],
      hint: {
        fr: 'Pense à ce qu’il y a vraiment dans le sac et sur les faces du dé.',
        es: 'Piensa en lo que hay de verdad en la bolsa y en las caras del dado.',
      },
      explanation: {
        fr: 'Le sac n’a pas de rouge et le dé n’a pas de 0 : impossible. Tout jeton est vert ou jaune, et toute face est plus petite que 10 : certain. Vert seul ou jaune seul : possible.',
        es: 'La bolsa no tiene rojas y el dado no tiene 0: imposible. Toda ficha es verde o amarilla, y toda cara es menor que 10: seguro. Solo verde o solo amarilla: posible.',
      },
    },
    {
      id: 'plus-probable',
      kind: 'choice',
      prompt: {
        fr: 'Avec un dé équilibré, quel événement est le plus probable ?',
        es: 'Con un dado equilibrado, ¿qué evento es el más probable?',
      },
      options: [
        { id: 'a', text: { fr: 'Obtenir 6', es: 'Obtener 6' } },
        {
          id: 'b',
          text: { fr: 'Obtenir un nombre pair', es: 'Obtener un número par' },
        },
        {
          id: 'c',
          text: {
            fr: 'Obtenir un nombre plus grand que 2',
            es: 'Obtener un número mayor que 2',
          },
        },
        { id: 'd', text: { fr: 'Obtenir 1 ou 2', es: 'Obtener 1 o 2' } },
      ],
      answer: 'c',
      hint: {
        fr: 'Pour chaque événement, compte les faces qui conviennent.',
        es: 'Para cada evento, cuenta las caras que sirven.',
      },
      explanation: {
        fr: 'Obtenir 6 : 1 face. Un nombre pair : 3 faces. Plus grand que 2 : 3, 4, 5 et 6, soit 4 faces. 1 ou 2 : 2 faces. Le plus de cas favorables, c’est 4 sur 6.',
        es: 'Obtener 6: 1 cara. Un número par: 3 caras. Mayor que 2: 3, 4, 5 y 6, o sea 4 caras. 1 o 2: 2 caras. La mayor cantidad de casos favorables es 4 de 6.',
      },
    },
    {
      id: 'chances-sac',
      kind: 'cloze',
      prompt: {
        fr: 'Un sac contient 2 jetons rouges, 3 jetons verts et 5 jetons bleus. Complète.',
        es: 'Una bolsa tiene 2 fichas rojas, 3 fichas verdes y 5 fichas azules. Completa.',
      },
      text: {
        fr: 'On a {1} chances sur {2} de tirer un jeton vert.',
        es: 'Hay {1} posibilidades entre {2} de sacar una ficha verde.',
      },
      gaps: [
        { id: '1', options: ['2', '3', '5'], answer: 1 },
        { id: '2', options: ['7', '10', '3'], answer: 1 },
      ],
      hint: {
        fr: 'Compte les jetons verts, puis tous les jetons du sac.',
        es: 'Cuenta las fichas verdes y luego todas las fichas de la bolsa.',
      },
      explanation: {
        fr: 'Les 3 jetons verts sont les cas favorables. Il y a 2 + 3 + 5 = 10 jetons en tout : 3 chances sur 10. On compare les verts à tous les jetons, pas seulement aux autres.',
        es: 'Las 3 fichas verdes son los casos favorables. Hay 2 + 3 + 5 = 10 fichas en total: 3 posibilidades entre 10. Se comparan las verdes con todas las fichas, no solo con las demás.',
      },
    },
    {
      id: 'piece-sans-memoire',
      kind: 'truefalse',
      prompt: {
        fr: 'Sami a lancé une pièce 4 fois et a obtenu pile 4 fois. Au 5e lancer, face a plus de chances de sortir que pile.',
        es: 'Sami lanzó una moneda 4 veces y salió sello las 4 veces. En el 5.º lanzamiento, cara tiene más posibilidades de salir que sello.',
      },
      answer: false,
      hint: {
        fr: 'La pièce sait-elle ce qui est sorti avant ?',
        es: '¿La moneda sabe lo que salió antes?',
      },
      explanation: {
        fr: 'Faux. La pièce ne se souvient pas des lancers précédents. À chaque lancer, pile et face ont chacun une chance sur deux.',
        es: 'Falso. La moneda no recuerda los lanzamientos anteriores. En cada lanzamiento, cara y sello tienen cada uno una posibilidad entre dos.',
      },
    },
    {
      id: 'trois-sur-six',
      kind: 'multi',
      prompt: {
        fr: 'Avec un dé équilibré, quels événements ont trois chances sur six ?',
        es: 'Con un dado equilibrado, ¿qué eventos tienen tres posibilidades entre seis?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Obtenir un nombre pair', es: 'Obtener un número par' },
        },
        {
          id: 'b',
          text: {
            fr: 'Obtenir un nombre plus petit que 4',
            es: 'Obtener un número menor que 4',
          },
        },
        { id: 'c', text: { fr: 'Obtenir 3', es: 'Obtener 3' } },
        {
          id: 'd',
          text: {
            fr: 'Obtenir un nombre impair',
            es: 'Obtener un número impar',
          },
        },
        { id: 'e', text: { fr: 'Obtenir 5 ou 6', es: 'Obtener 5 o 6' } },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Il faut trois faces qui conviennent. Écris-les pour chaque événement.',
        es: 'Hacen falta tres caras que sirvan. Escríbelas para cada evento.',
      },
      explanation: {
        fr: 'Pair : 2, 4, 6. Plus petit que 4 : 1, 2, 3. Impair : 1, 3, 5. Chacun a 3 faces. « Obtenir 3 » n’a qu’une face, « 5 ou 6 » en a deux.',
        es: 'Par: 2, 4, 6. Menor que 4: 1, 2, 3. Impar: 1, 3, 5. Cada uno tiene 3 caras. «Obtener 3» tiene una sola cara y «5 o 6» tiene dos.',
      },
    },
    {
      id: 'probleme-pluie',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ana a noté les jours de pluie à son école pendant quatre mois. Combien de jours de pluie a-t-elle notés en tout ?',
        es: 'Ana anotó los días de lluvia en su escuela durante cuatro meses. ¿Cuántos días de lluvia anotó en total?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'jours', es: 'días' },
        data: [
          { label: { fr: 'Septembre', es: 'Septiembre' }, value: 12 },
          { label: { fr: 'Octobre', es: 'Octubre' }, value: 18 },
          { label: { fr: 'Novembre', es: 'Noviembre' }, value: 15 },
          { label: { fr: 'Décembre', es: 'Diciembre' }, value: 6 },
        ],
      },
      answers: ['51'],
      hint: {
        fr: 'Lis chaque barre, puis ajoute les quatre nombres.',
        es: 'Lee cada barra y luego suma los cuatro números.',
      },
      explanation: {
        fr: '12 + 18 + 15 + 6 = 51 jours de pluie.',
        es: '12 + 18 + 15 + 6 = 51 días de lluvia.',
      },
    },
    {
      id: 'probleme-fete',
      kind: 'choice',
      prompt: {
        fr: 'Pour la fête de l’école, Fatou met 20 billets bien mélangés dans une boîte. 5 billets sont gagnants. Tu tires un billet. Quelle phrase est juste ?',
        es: 'Para la fiesta de la escuela, Fatou pone 20 boletos bien mezclados en una caja. 5 boletos son ganadores. Sacas un boleto. ¿Qué frase es correcta?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'On a 5 chances sur 20 de gagner.',
            es: 'Hay 5 posibilidades entre 20 de ganar.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'On a 5 chances sur 15 de gagner.',
            es: 'Hay 5 posibilidades entre 15 de ganar.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'On a une chance sur deux : on gagne ou on perd.',
            es: 'Hay una posibilidad entre dos: se gana o se pierde.',
          },
        },
        {
          id: 'd',
          text: { fr: 'Gagner est impossible.', es: 'Ganar es imposible.' },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Compte les cas possibles, puis les cas favorables.',
        es: 'Cuenta los casos posibles y luego los casos favorables.',
      },
      explanation: {
        fr: 'Il y a 20 billets possibles et 5 sont favorables : 5 chances sur 20. Gagner ou perdre ne fait pas une chance sur deux : il y a 15 billets perdants pour 5 gagnants.',
        es: 'Hay 20 boletos posibles y 5 son favorables: 5 posibilidades entre 20. Ganar o perder no da una posibilidad entre dos: hay 15 boletos perdedores por 5 ganadores.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-tableau',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Chaque élève de la classe a voté une fois pour une sortie. Combien d’élèves ont voté ?',
        es: 'Cada alumno de la clase votó una vez por un paseo. ¿Cuántos alumnos votaron?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Sortie', es: 'Paseo' },
          { fr: 'Votes', es: 'Votos' },
        ],
        rows: [
          [{ fr: 'Musée', es: 'Museo' }, '7'],
          [{ fr: 'Zoo', es: 'Zoológico' }, '11'],
          [{ fr: 'Plage', es: 'Playa' }, '9'],
          [{ fr: 'Parc', es: 'Parque' }, '3'],
        ],
      },
      answers: ['30'],
      explanation: {
        fr: 'Chaque élève a voté une fois : on ajoute tous les votes. 7 + 11 + 9 + 3 = 30 élèves.',
        es: 'Cada alumno votó una vez: se suman todos los votos. 7 + 11 + 9 + 3 = 30 alumnos.',
      },
    },
    {
      id: 'quiz-diagramme',
      kind: 'choice',
      prompt: {
        fr: 'Voici les livres lus par quatre amis pendant l’année. Qui a lu deux fois plus de livres que Chen ?',
        es: 'Estos son los libros que leyeron cuatro amigos durante el año. ¿Quién leyó el doble de libros que Chen?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'livres', es: 'libros' },
        data: [
          { label: 'Inès', value: 8 },
          { label: 'Malik', value: 12 },
          { label: 'Chen', value: 6 },
          { label: 'Lucía', value: 10 },
        ],
      },
      options: [
        { id: 'ines', text: 'Inès' },
        { id: 'malik', text: 'Malik' },
        { id: 'lucia', text: 'Lucía' },
        { id: 'personne', text: { fr: 'Personne', es: 'Nadie' } },
      ],
      answer: 'malik',
      explanation: {
        fr: 'Chen a lu 6 livres. Deux fois plus, c’est 6 × 2 = 12 livres : c’est Malik.',
        es: 'Chen leyó 6 libros. El doble es 6 × 2 = 12 libros: es Malik.',
      },
    },
    {
      id: 'quiz-construire',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans une classe, 4 élèves ont un chat et 8 ont un chien. Sur le diagramme en barres, la barre « chien » doit être deux fois plus haute que la barre « chat ».',
        es: 'En una clase, 4 alumnos tienen gato y 8 tienen perro. En el gráfico de barras, la barra «perro» debe ser el doble de alta que la barra «gato».',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. 8 = 4 × 2. Les deux barres partent de 0 et suivent le même axe : la barre « chien » est deux fois plus haute.',
        es: 'Verdadero. 8 = 4 × 2. Las dos barras parten de 0 y siguen el mismo eje: la barra «perro» es el doble de alta.',
      },
    },
    {
      id: 'quiz-evenements',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque événement au bon mot.',
        es: 'Une cada evento con la palabra correcta.',
      },
      pairs: [
        {
          id: 'sept',
          left: { fr: 'Obtenir 7 avec un dé', es: 'Obtener 7 con un dado' },
          right: { fr: 'impossible', es: 'imposible' },
        },
        {
          id: 'piece',
          left: {
            fr: 'Obtenir pile ou face avec une pièce',
            es: 'Obtener cara o sello con una moneda',
          },
          right: { fr: 'certain', es: 'seguro' },
        },
        {
          id: 'deux',
          left: { fr: 'Obtenir 2 avec un dé', es: 'Obtener 2 con un dado' },
          right: { fr: 'possible', es: 'posible' },
        },
      ],
      explanation: {
        fr: 'Un dé n’a pas de face 7 : impossible. Une pièce tombe toujours sur pile ou sur face : certain. Le 2 peut sortir ou non : possible.',
        es: 'Un dado no tiene cara 7: imposible. Una moneda siempre cae en cara o en sello: seguro. El 2 puede salir o no: posible.',
      },
    },
    {
      id: 'quiz-comparer',
      kind: 'choice',
      prompt: {
        fr: 'Sac A : 3 jetons rouges et 1 bleu. Sac B : 3 jetons rouges et 3 bleus. Dans quel sac a-t-on le plus de chances de tirer un rouge ?',
        es: 'Bolsa A: 3 fichas rojas y 1 azul. Bolsa B: 3 fichas rojas y 3 azules. ¿En qué bolsa hay más posibilidades de sacar una roja?',
      },
      options: [
        { id: 'a', text: { fr: 'Le sac A', es: 'La bolsa A' } },
        { id: 'b', text: { fr: 'Le sac B', es: 'La bolsa B' } },
        {
          id: 'autant',
          text: {
            fr: 'Autant dans les deux sacs',
            es: 'Las mismas en las dos bolsas',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Les deux sacs ont 3 rouges, mais pas le même nombre de jetons. Sac A : 3 chances sur 4, presque tous les jetons sont rouges. Sac B : 3 chances sur 6, la moitié seulement.',
        es: 'Las dos bolsas tienen 3 rojas, pero no el mismo número de fichas. Bolsa A: 3 posibilidades entre 4, casi todas las fichas son rojas. Bolsa B: 3 posibilidades entre 6, solo la mitad.',
      },
    },
    {
      id: 'quiz-roue',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une roue a 8 cases de même taille : 3 sont jaunes et les autres sont bleues. On a combien de chances sur 8 de ne pas tomber sur le jaune ?',
        es: 'Una ruleta tiene 8 casillas del mismo tamaño: 3 son amarillas y las demás son azules. ¿Cuántas posibilidades entre 8 hay de no caer en el amarillo?',
      },
      answers: ['5'],
      explanation: {
        fr: 'Ne pas tomber sur le jaune, c’est tomber sur le bleu. Il y a 8 − 3 = 5 cases bleues : 5 chances sur 8.',
        es: 'No caer en el amarillo es caer en el azul. Hay 8 − 3 = 5 casillas azules: 5 posibilidades entre 8.',
      },
    },
    {
      id: 'quiz-de',
      kind: 'cloze',
      prompt: {
        fr: 'On lance un dé équilibré. Complète.',
        es: 'Se lanza un dado equilibrado. Completa.',
      },
      text: {
        fr: 'Obtenir 6 : {1} sur six. Obtenir un nombre plus petit que 3 : {2} sur six.',
        es: 'Obtener 6: {1} entre seis. Obtener un número menor que 3: {2} entre seis.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'une chance', es: 'una posibilidad' },
            { fr: 'six chances', es: 'seis posibilidades' },
            { fr: 'zéro chance', es: 'cero posibilidades' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'trois chances', es: 'tres posibilidades' },
            { fr: 'deux chances', es: 'dos posibilidades' },
            { fr: 'une chance', es: 'una posibilidad' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Une seule face porte le 6 : une chance sur six. Les nombres plus petits que 3 sont 1 et 2 : deux chances sur six.',
        es: 'Una sola cara tiene el 6: una posibilidad entre seis. Los números menores que 3 son 1 y 2: dos posibilidades entre seis.',
      },
    },
  ],
  flashcards: [
    {
      id: 'lire-case',
      front: {
        fr: 'Comment lit-on un nombre dans un tableau ?',
        es: '¿Cómo se lee un número en una tabla?',
      },
      back: {
        fr: 'On croise une ligne et une colonne.',
        es: 'Se cruzan una fila y una columna.',
      },
    },
    {
      id: 'axe',
      front: {
        fr: 'Que regarder en premier sur un diagramme en barres ?',
        es: '¿Qué hay que mirar primero en un gráfico de barras?',
      },
      back: {
        fr: 'L’axe gradué : combien vaut chaque trait.',
        es: 'El eje graduado: cuánto vale cada marca.',
      },
    },
    {
      id: 'certain',
      front: {
        fr: 'Qu’est-ce qu’un événement certain ?',
        es: '¿Qué es un evento seguro?',
      },
      back: {
        fr: 'Un événement qui se produit à tous les coups.',
        es: 'Un evento que ocurre siempre.',
      },
    },
    {
      id: 'impossible',
      front: {
        fr: 'Donne un événement impossible avec un dé.',
        es: 'Da un evento imposible con un dado.',
      },
      back: {
        fr: 'Obtenir 7, ou obtenir 0.',
        es: 'Obtener 7, u obtener 0.',
      },
    },
    {
      id: 'chance-de',
      front: {
        fr: 'Quelles sont tes chances d’obtenir 4 avec un dé ?',
        es: '¿Qué posibilidades tienes de obtener 4 con un dado?',
      },
      back: {
        fr: 'Une chance sur six.',
        es: 'Una posibilidad entre seis.',
      },
    },
    {
      id: 'piece',
      front: {
        fr: 'Quelles sont tes chances d’obtenir pile avec une pièce ?',
        es: '¿Qué posibilidades tienes de obtener sello con una moneda?',
      },
      back: {
        fr: 'Une chance sur deux.',
        es: 'Una posibilidad entre dos.',
      },
    },
  ],
}
