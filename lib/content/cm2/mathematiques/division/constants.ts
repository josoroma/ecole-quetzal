import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_DIVISION: Lesson = {
  slug: 'division',
  title: {
    fr: 'Diviser : quotient, reste et quotient décimal',
    es: 'Dividir: cociente, residuo y cociente decimal',
  },
  summary: {
    fr: 'Tu vas partager des quantités en parts égales, trouver le quotient et le reste, puis continuer la division après la virgule. Tu choisiras aussi la bonne réponse selon la question posée.',
    es: 'Vas a repartir cantidades en partes iguales, encontrar el cociente y el residuo, y luego continuar la división después de la coma. También elegirás la respuesta adecuada según la pregunta.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais écrire une division euclidienne sous la forme dividende = diviseur × quotient + reste, avec un reste plus petit que le diviseur.',
      es: 'Sé escribir una división con residuo en la forma dividendo = divisor × cociente + residuo, con un residuo menor que el divisor.',
    },
    {
      fr: 'Je sais poser une division par un nombre à un chiffre.',
      es: 'Sé hacer por escrito una división entre un número de una cifra.',
    },
    {
      fr: 'Je sais continuer une division après la virgule et diviser un nombre décimal par un entier à un chiffre.',
      es: 'Sé continuar una división después de la coma y dividir un número decimal entre un entero de una cifra.',
    },
    {
      fr: 'Je sais choisir, dans un problème, entre le quotient, le reste et le quotient décimal.',
      es: 'Sé elegir, en un problema, entre el cociente, el residuo y el cociente decimal.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'partager',
      title: {
        fr: 'Partager en parts égales : quotient et reste',
        es: 'Repartir en partes iguales: cociente y residuo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu ranges 47 œufs dans des boîtes de 6. Tu remplis 7 boîtes, car 6 × 7 = 42. Il reste 5 œufs, pas assez pour une huitième boîte.\n\nTu viens de faire une **division euclidienne** : 47 divisé par 6. On l’écrit 47 ÷ 6, et parfois 47 : 6.',
            es: 'Guardas 47 huevos en cajas de 6. Llenas 7 cajas, porque 6 × 7 = 42. Sobran 5 huevos, que no alcanzan para una octava caja.\n\nAcabas de hacer una *division euclidienne* (**división con residuo**): 47 dividido entre 6. Se escribe 47 ÷ 6, y a veces 47 : 6.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '47 œufs par rangées de 6',
            es: '47 huevos en filas de 6',
          },
          visual: { kind: 'grid', rows: 8, cols: 6, filled: 47 },
          caption: {
            fr: '7 rangées complètes de 6, et 5 œufs dans la dernière rangée.',
            es: '7 filas completas de 6 y 5 huevos en la última fila.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Les quatre mots', es: 'Las cuatro palabras' },
          body: {
            fr: '47 est le **dividende** : ce que l’on partage. 6 est le **diviseur** : la taille d’une part. 7 est le **quotient** : le nombre de parts entières. 5 est le **reste**.\n\nUne égalité résume tout : **47 = 6 × 7 + 5**.',
            es: '47 es el *dividende* (**dividendo**): lo que se reparte. 6 es el *diviseur* (**divisor**): el tamaño de una parte. 7 es el *quotient* (**cociente**): el número de partes enteras. 5 es el *reste* (**residuo**).\n\nUna igualdad lo resume todo: **47 = 6 × 7 + 5**.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le reste est plus petit que le diviseur',
            es: 'El residuo es menor que el divisor',
          },
          body: {
            fr: 'S’il restait 6 œufs ou plus, tu pourrais remplir encore une boîte. Dans une division par 6, le reste vaut donc 0, 1, 2, 3, 4 ou 5.',
            es: 'Si sobraran 6 huevos o más, podrías llenar otra caja. En una división entre 6, el residuo vale entonces 0, 1, 2, 3, 4 o 5.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Partage 47 par 6', es: 'Divide 47 entre 6' },
          lab: { id: 'division', dividend: 47, divisor: 6 },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reste',
            kind: 'choice',
            prompt: {
              fr: 'Samir écrit 38 = 5 × 6 + 8. Est-ce la division euclidienne de 38 par 5 ?',
              es: 'Samir escribe 38 = 5 × 6 + 8. ¿Es la división con residuo de 38 entre 5?',
            },
            options: [
              {
                id: 'oui',
                text: {
                  fr: 'Oui : l’égalité est vraie.',
                  es: 'Sí: la igualdad es verdadera.',
                },
              },
              {
                id: 'reste',
                text: {
                  fr: 'Non : le reste 8 n’est pas plus petit que 5.',
                  es: 'No: el residuo 8 no es menor que 5.',
                },
              },
              {
                id: 'fausse',
                text: {
                  fr: 'Non : l’égalité est fausse.',
                  es: 'No: la igualdad es falsa.',
                },
              },
            ],
            answer: 'reste',
            hint: {
              fr: 'Vérifie le calcul, puis compare le reste et le diviseur.',
              es: 'Comprueba el cálculo y luego compara el residuo con el divisor.',
            },
            explanation: {
              fr: 'L’égalité est vraie, mais avec 8 de reste on peut encore faire une part de 5. La division euclidienne s’écrit 38 = 5 × 7 + 3.',
              es: 'La igualdad es verdadera, pero con 8 de residuo todavía se puede formar una parte de 5. La división con residuo se escribe 38 = 5 × 7 + 3.',
            },
          },
        },
      ],
    },
    {
      id: 'poser',
      title: { fr: 'Poser une division', es: 'Hacer una división por escrito' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une école reçoit 857 cahiers pour 4 classes. Chaque classe doit en avoir autant. Le nombre est trop grand pour chercher de tête : tu poses la division.\n\nTu partages d’abord les centaines, puis les dizaines, puis les unités. À chaque rang, ce qui reste est échangé contre des unités du rang suivant.',
            es: 'Una escuela recibe 857 cuadernos para 4 clases. Cada clase debe tener la misma cantidad. El número es demasiado grande para buscar mentalmente: haces la división por escrito.\n\nRepartes primero las centenas, luego las decenas y luego las unidades. En cada posición, lo que sobra se cambia por unidades de la posición siguiente.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 857 ÷ 4', es: 'Calcular 857 ÷ 4' },
          steps: [
            {
              text: {
                fr: 'Centaines : dans 8, combien de fois 4 ? 2 fois, car 4 × 2 = 8. Tu écris 2 au quotient. Reste : 0.',
                es: 'Centenas: ¿cuántas veces cabe 4 en 8? 2 veces, porque 4 × 2 = 8. Escribes 2 en el cociente. Residuo: 0.',
              },
            },
            {
              text: {
                fr: 'Tu abaisses le 5 : 5 dizaines. Dans 5, combien de fois 4 ? 1 fois. Tu écris 1. Reste : 5 − 4 = 1 dizaine.',
                es: 'Bajas el 5: 5 decenas. ¿Cuántas veces cabe 4 en 5? 1 vez. Escribes 1. Residuo: 5 − 4 = 1 decena.',
              },
            },
            {
              text: {
                fr: 'Tu abaisses le 7 : 1 dizaine et 7 unités font 17 unités. Dans 17, combien de fois 4 ? 4 fois, car 4 × 4 = 16. Reste : 1.',
                es: 'Bajas el 7: 1 decena y 7 unidades son 17 unidades. ¿Cuántas veces cabe 4 en 17? 4 veces, porque 4 × 4 = 16. Residuo: 1.',
              },
            },
            {
              text: {
                fr: 'Quotient **214**, reste **1**. Chaque classe reçoit 214 cahiers et il en reste 1.',
                es: 'Cociente **214**, residuo **1**. Cada clase recibe 214 cuadernos y sobra 1.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'centaines', es: 'centenas' },
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                ],
                rows: [
                  [{ fr: 'On partage', es: 'Se reparte' }, '8', '5', '17'],
                  [{ fr: 'Quotient', es: 'Cociente' }, '2', '1', '4'],
                  [{ fr: 'Reste', es: 'Residuo' }, '0', '1', '1'],
                ],
              },
            },
            {
              text: {
                fr: 'Vérifie avec l’égalité : 4 × 214 + 1 = 856 + 1 = 857.',
                es: 'Comprueba con la igualdad: 4 × 214 + 1 = 856 + 1 = 857.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Un zéro au quotient', es: 'Un cero en el cociente' },
          body: {
            fr: 'Dans 624 ÷ 6, après les centaines tu abaisses le 2. Dans 2, il y a 0 fois 6 : tu écris **0** au quotient, puis tu abaisses le 4. Le quotient est 104. Sans ce zéro, tu trouverais 14.',
            es: 'En 624 ÷ 6, después de las centenas bajas el 2. En 2, el 6 cabe 0 veces: escribes **0** en el cociente y luego bajas el 4. El cociente es 104. Sin ese cero, obtendrías 14.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Pose 395 ÷ 6', es: 'Resuelve 395 ÷ 6' },
          lab: { id: 'division', dividend: 395, divisor: 6 },
          caption: {
            fr: 'Avec 3 centaines, on ne peut pas faire 6 parts : commence avec 39 dizaines.',
            es: 'Con 3 centenas no se pueden hacer 6 partes: empieza con 39 decenas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-zero-quotient',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le quotient de 832 ÷ 8 ?',
              es: '¿Cuál es el cociente de 832 ÷ 8?',
            },
            options: [
              { id: 'a', text: '14' },
              { id: 'b', text: '104' },
              { id: 'c', text: '140' },
              { id: 'd', text: '1 004' },
            ],
            answer: 'b',
            hint: {
              fr: 'Après les centaines, tu abaisses le 3. Combien de fois 8 dans 3 ?',
              es: 'Después de las centenas, bajas el 3. ¿Cuántas veces cabe 8 en 3?',
            },
            explanation: {
              fr: '8 centaines ÷ 8 = 1 centaine. Dans 3 dizaines, il y a 0 fois 8 : on écrit 0. Puis 32 ÷ 8 = 4. Le quotient est 104.',
              es: '8 centenas ÷ 8 = 1 centena. En 3 decenas, el 8 cabe 0 veces: se escribe 0. Luego 32 ÷ 8 = 4. El cociente es 104.',
            },
          },
        },
      ],
    },
    {
      id: 'quotient-decimal',
      title: {
        fr: 'Continuer après la virgule',
        es: 'Seguir después de la coma',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quatre amis ont gagné 23 € en vendant des jus de fruits. Ils partagent : 23 = 4 × 5 + 3. Chacun reçoit 5 € et il reste 3 €.\n\nCes 3 € peuvent encore se partager, car un euro se change en pièces plus petites. En continuant la division après la virgule, on obtient un **quotient décimal**.',
            es: 'Cuatro amigos ganaron 23 € vendiendo jugos de fruta. Reparten: 23 = 4 × 5 + 3. Cada uno recibe 5 € y sobran 3 €.\n\nEsos 3 € todavía se pueden repartir, porque un euro se cambia por monedas más pequeñas. Si se continúa la división después de la coma, se obtiene un *quotient décimal* (**cociente decimal**).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Calculer 23 ÷ 4 jusqu’au bout',
            es: 'Calcular 23 ÷ 4 hasta el final',
          },
          steps: [
            {
              text: {
                fr: 'Unités : dans 23, il y a 5 fois 4. Reste : 3 unités.',
                es: 'Unidades: en 23, el 4 cabe 5 veces. Residuo: 3 unidades.',
              },
            },
            {
              text: {
                fr: 'Tu écris une virgule au quotient. Tu changes les 3 unités en 30 dixièmes : pour cela, tu écris un zéro à droite du reste.',
                es: 'Escribes una coma en el cociente. Cambias las 3 unidades por 30 décimos: para eso, escribes un cero a la derecha del residuo.',
              },
            },
            {
              text: {
                fr: 'Dixièmes : dans 30, il y a 7 fois 4, car 4 × 7 = 28. Tu écris 7 après la virgule. Reste : 2 dixièmes.',
                es: 'Décimos: en 30, el 4 cabe 7 veces, porque 4 × 7 = 28. Escribes 7 después de la coma. Residuo: 2 décimos.',
              },
            },
            {
              text: {
                fr: 'Tu changes les 2 dixièmes en 20 centièmes. Dans 20, il y a 5 fois 4. Reste : 0.',
                es: 'Cambias los 2 décimos por 20 centésimos. En 20, el 4 cabe 5 veces. Residuo: 0.',
              },
            },
            {
              text: {
                fr: '23 ÷ 4 = **5,75**. Chacun reçoit 5,75 €. Vérifie : 5,75 × 4 = 23.',
                es: '23 ÷ 4 = **5,75**. Cada uno recibe 5,75 €. Comprueba: 5,75 × 4 = 23.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'unités', es: 'unidades' },
                  { fr: 'dixièmes', es: 'décimos' },
                  { fr: 'centièmes', es: 'centésimos' },
                ],
                rows: [
                  [{ fr: 'On partage', es: 'Se reparte' }, '23', '30', '20'],
                  [{ fr: 'Quotient', es: 'Cociente' }, '5,', '7', '5'],
                  [{ fr: 'Reste', es: 'Residuo' }, '3', '2', '0'],
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Une division qui ne s’arrête pas',
            es: 'Una división que no termina',
          },
          body: {
            fr: 'Pour 10 ÷ 3, le reste vaut toujours 1 : tu trouves 3,333… sans jamais finir. Tu t’arrêtes alors aux centièmes et tu écris 10 ÷ 3 ≈ 3,33.',
            es: 'En 10 ÷ 3, el residuo siempre vale 1: obtienes 3,333… sin terminar nunca. Entonces te detienes en los centésimos y escribes 10 ÷ 3 ≈ 3,33.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Continue 27 ÷ 4 après la virgule',
            es: 'Continúa 27 ÷ 4 después de la coma',
          },
          lab: { id: 'division', dividend: 27, divisor: 4, decimals: 2 },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-quotient-decimal',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le quotient décimal de 9 ÷ 2 ?',
              es: '¿Cuál es el cociente decimal de 9 ÷ 2?',
            },
            options: [
              { id: 'a', text: '4' },
              { id: 'b', text: '4,1' },
              { id: 'c', text: '4,5' },
              { id: 'd', text: '5' },
            ],
            answer: 'c',
            hint: {
              fr: 'Il reste 1 unité : change-la en 10 dixièmes.',
              es: 'Sobra 1 unidad: cámbiala por 10 décimos.',
            },
            explanation: {
              fr: '9 = 2 × 4 + 1. L’unité qui reste fait 10 dixièmes, et 10 ÷ 2 = 5 : le quotient est 4,5. « 4 reste 1 » ne s’écrit pas 4,1.',
              es: '9 = 2 × 4 + 1. La unidad que sobra son 10 décimos, y 10 ÷ 2 = 5: el cociente es 4,5. «4 y sobra 1» no se escribe 4,1.',
            },
          },
        },
      ],
    },
    {
      id: 'diviser-un-decimal',
      title: {
        fr: 'Diviser un nombre décimal',
        es: 'Dividir un número decimal',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Hana coupe une corde de 17,4 m en 3 morceaux de même longueur. Elle calcule 17,4 ÷ 3.\n\nLa division se pose comme avant. Tu partages d’abord la partie entière. Au moment où tu abaisses le chiffre des dixièmes, tu écris la virgule au quotient.',
            es: 'Hana corta una cuerda de 17,4 m en 3 pedazos de la misma longitud. Calcula 17,4 ÷ 3.\n\nLa división se hace como antes. Repartes primero la parte entera. En el momento en que bajas la cifra de los décimos, escribes la coma en el cociente.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 17,4 ÷ 3', es: 'Calcular 17,4 ÷ 3' },
          steps: [
            {
              text: {
                fr: 'Partie entière : dans 17, il y a 5 fois 3, car 3 × 5 = 15. Reste : 2 unités.',
                es: 'Parte entera: en 17, el 3 cabe 5 veces, porque 3 × 5 = 15. Residuo: 2 unidades.',
              },
            },
            {
              text: {
                fr: 'Tu arrives à la virgule du dividende : tu écris une virgule au quotient.',
                es: 'Llegas a la coma del dividendo: escribes una coma en el cociente.',
              },
            },
            {
              text: {
                fr: 'Tu abaisses le 4 : 2 unités et 4 dixièmes font 24 dixièmes. Dans 24, il y a 8 fois 3. Reste : 0.',
                es: 'Bajas el 4: 2 unidades y 4 décimos son 24 décimos. En 24, el 3 cabe 8 veces. Residuo: 0.',
              },
            },
            {
              text: {
                fr: '17,4 ÷ 3 = **5,8**. Chaque morceau mesure 5,8 m. Vérifie : 5,8 × 3 = 17,4.',
                es: '17,4 ÷ 3 = **5,8**. Cada pedazo mide 5,8 m. Comprueba: 5,8 × 3 = 17,4.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'unités', es: 'unidades' },
                  { fr: 'dixièmes', es: 'décimos' },
                ],
                rows: [
                  [{ fr: 'On partage', es: 'Se reparte' }, '17', '24'],
                  [{ fr: 'Quotient', es: 'Cociente' }, '5,', '8'],
                  [{ fr: 'Reste', es: 'Residuo' }, '2', '0'],
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Quand la partie entière est trop petite',
            es: 'Cuando la parte entera es demasiado pequeña',
          },
          body: {
            fr: 'Dans 2,7 ÷ 9, il y a 0 fois 9 dans 2. Tu écris 0 au quotient, puis la virgule, et tu continues avec 27 dixièmes : 2,7 ÷ 9 = 0,3.',
            es: 'En 2,7 ÷ 9, el 9 cabe 0 veces en 2. Escribes 0 en el cociente, luego la coma, y continúas con 27 décimos: 2,7 ÷ 9 = 0,3.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Divise 9,75 par 3', es: 'Divide 9,75 entre 3' },
          lab: { id: 'division', dividend: 9.75, divisor: 3, decimals: 2 },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-diviser-decimal',
            kind: 'input',
            mode: 'number',
            prompt: { fr: 'Calcule 8,4 ÷ 4.', es: 'Calcula 8,4 ÷ 4.' },
            answers: ['2,1'],
            hint: {
              fr: 'Partage les 8 unités, écris la virgule, puis partage les 4 dixièmes.',
              es: 'Reparte las 8 unidades, escribe la coma y luego reparte los 4 décimos.',
            },
            explanation: {
              fr: '8 unités ÷ 4 = 2 unités. 4 dixièmes ÷ 4 = 1 dixième. Le quotient est 2,1.',
              es: '8 unidades ÷ 4 = 2 unidades. 4 décimos ÷ 4 = 1 décimo. El cociente es 2,1.',
            },
          },
        },
      ],
    },
    {
      id: 'choisir',
      title: {
        fr: 'Quotient, reste ou quotient décimal ?',
        es: '¿Cociente, residuo o cociente decimal?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La même division peut répondre à des questions différentes. Tout dépend de ce que l’on partage. Une somme de 26 € se partage jusqu’aux centimes. Un élève ne se coupe pas en deux.\n\nAvant de répondre, relis la question et demande-toi ce qu’elle cherche : des parts entières, ce qui reste, ou une part exacte.',
            es: 'La misma división puede responder a preguntas diferentes. Todo depende de lo que se reparte. Una suma de 26 € se reparte hasta los céntimos. Un alumno no se corta en dos.\n\nAntes de responder, vuelve a leer la pregunta y piensa qué busca: partes enteras, lo que sobra o una parte exacta.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois questions, une seule division : 26 ÷ 4',
            es: 'Tres preguntas, una sola división: 26 ÷ 4',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Ce que l’on cherche', es: 'Lo que se busca' },
            { fr: 'Réponse', es: 'Respuesta' },
          ],
          rows: [
            [
              {
                fr: 'On range 26 œufs par boîtes de 4. Combien de boîtes pleines ?',
                es: 'Se guardan 26 huevos en cajas de 4. ¿Cuántas cajas llenas?',
              },
              { fr: 'le quotient', es: 'el cociente' },
              { fr: '6 boîtes', es: '6 cajas' },
            ],
            [
              {
                fr: '26 élèves montent dans des barques de 4 places. Combien de barques ?',
                es: '26 alumnos suben a botes de 4 puestos. ¿Cuántos botes?',
              },
              {
                fr: 'le quotient, plus une barque pour le reste',
                es: 'el cociente, más un bote para el residuo',
              },
              { fr: '7 barques', es: '7 botes' },
            ],
            [
              {
                fr: '4 amis se partagent 26 €. Combien pour chacun ?',
                es: '4 amigos se reparten 26 €. ¿Cuánto para cada uno?',
              },
              { fr: 'le quotient décimal', es: 'el cociente decimal' },
              '6,50 €',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Deux questions à te poser',
            es: 'Dos preguntas que hacerte',
          },
          body: {
            fr: 'Ce que je partage peut-il se couper en morceaux plus petits ? Si oui, je peux chercher un quotient décimal.\n\nLe reste a-t-il besoin d’une place lui aussi ? Si oui, j’ajoute 1 au quotient.',
            es: '¿Lo que reparto se puede cortar en pedazos más pequeños? Si es así, puedo buscar un cociente decimal.\n\n¿El residuo también necesita un lugar? Si es así, sumo 1 al cociente.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-minibus',
            kind: 'choice',
            prompt: {
              fr: '45 enfants partent en minibus de 8 places. Combien de minibus faut-il ?',
              es: '45 niños viajan en microbuses de 8 puestos. ¿Cuántos microbuses se necesitan?',
            },
            options: [
              { id: 'a', text: '5' },
              { id: 'b', text: '5,625' },
              { id: 'c', text: '6' },
            ],
            answer: 'c',
            hint: {
              fr: 'Une fois les minibus complets partis, reste-t-il des enfants ?',
              es: 'Cuando salen los microbuses completos, ¿quedan niños?',
            },
            explanation: {
              fr: '45 = 8 × 5 + 5. Cinq minibus sont pleins et 5 enfants attendent encore : il faut un sixième minibus.',
              es: '45 = 8 × 5 + 5. Cinco microbuses van llenos y 5 niños siguen esperando: se necesita un sexto microbús.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Diviser 47 par 6, c’est chercher combien de fois 6 est contenu dans 47 : **47 = 6 × 7 + 5**. Le quotient est 7, le reste est 5.',
      es: 'Dividir 47 entre 6 es buscar cuántas veces cabe 6 en 47: **47 = 6 × 7 + 5**. El cociente es 7 y el residuo es 5.',
    },
    {
      fr: 'Le reste est toujours **plus petit que le diviseur**.',
      es: 'El residuo siempre es **menor que el divisor**.',
    },
    {
      fr: 'Pour un quotient décimal, on écrit une virgule au quotient et on change le reste en dixièmes, puis en centièmes : 23 ÷ 4 = 5,75.',
      es: 'Para un cociente decimal, se escribe una coma en el cociente y se cambia el residuo por décimos y luego por centésimos: 23 ÷ 4 = 5,75.',
    },
    {
      fr: 'On vérifie une division en calculant diviseur × quotient + reste : on doit retrouver le dividende.',
      es: 'Una división se comprueba calculando divisor × cociente + residuo: se debe obtener el dividendo.',
    },
    {
      fr: 'Dans un problème, la question décide : quotient, reste, quotient plus un, ou quotient décimal.',
      es: 'En un problema, la pregunta decide: cociente, residuo, cociente más uno o cociente decimal.',
    },
  ],
  terms: [
    {
      term: { fr: 'dividende', es: 'dividende (dividendo)' },
      definition: {
        fr: 'Le nombre que l’on partage.',
        es: 'El número que se reparte.',
      },
    },
    {
      term: { fr: 'diviseur', es: 'diviseur (divisor)' },
      definition: {
        fr: 'Le nombre par lequel on divise : la taille d’une part, ou le nombre de parts.',
        es: 'El número entre el que se divide: el tamaño de una parte o el número de partes.',
      },
    },
    {
      term: { fr: 'quotient', es: 'quotient (cociente)' },
      definition: {
        fr: 'Le résultat de la division : combien de fois le diviseur est contenu dans le dividende.',
        es: 'El resultado de la división: cuántas veces cabe el divisor en el dividendo.',
      },
    },
    {
      term: { fr: 'reste', es: 'reste (residuo)' },
      definition: {
        fr: 'Ce qui n’a pas pu être partagé. Il est plus petit que le diviseur.',
        es: 'Lo que no se pudo repartir. Es menor que el divisor.',
      },
    },
    {
      term: {
        fr: 'division euclidienne',
        es: 'division euclidienne (división con residuo)',
      },
      definition: {
        fr: 'La division qui donne un quotient entier et un reste.',
        es: 'La división que da un cociente entero y un residuo.',
      },
    },
    {
      term: {
        fr: 'quotient décimal',
        es: 'quotient décimal (cociente decimal)',
      },
      definition: {
        fr: 'Le quotient obtenu quand on continue la division après la virgule.',
        es: 'El cociente que se obtiene cuando se continúa la división después de la coma.',
      },
    },
  ],
  practice: [
    {
      id: 'noms',
      kind: 'match',
      prompt: {
        fr: 'On divise 59 par 8 : 59 = 8 × 7 + 3. Relie chaque nombre à son nom.',
        es: 'Se divide 59 entre 8: 59 = 8 × 7 + 3. Une cada número con su nombre.',
      },
      pairs: [
        {
          id: 'dividende',
          left: '59',
          right: { fr: 'dividende', es: 'dividende (dividendo)' },
        },
        {
          id: 'diviseur',
          left: '8',
          right: { fr: 'diviseur', es: 'diviseur (divisor)' },
        },
        {
          id: 'quotient',
          left: '7',
          right: { fr: 'quotient', es: 'quotient (cociente)' },
        },
        {
          id: 'reste',
          left: '3',
          right: { fr: 'reste', es: 'reste (residuo)' },
        },
      ],
      hint: {
        fr: 'Le dividende est le nombre que l’on partage. Le reste est ce qui est ajouté à la fin.',
        es: 'El dividendo es el número que se reparte. El residuo es lo que se suma al final.',
      },
      explanation: {
        fr: 'On partage 59 en parts de 8 : il y a 7 parts entières et il reste 3.',
        es: 'Se reparte 59 en partes de 8: hay 7 partes enteras y sobran 3.',
      },
    },
    {
      id: 'restes-possibles',
      kind: 'multi',
      prompt: {
        fr: 'On divise un nombre entier par 5. Quels restes sont possibles ?',
        es: 'Se divide un número entero entre 5. ¿Qué residuos son posibles?',
      },
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '3' },
        { id: 'c', text: '4' },
        { id: 'd', text: '5' },
        { id: 'e', text: '7' },
      ],
      answers: ['a', 'b', 'c'],
      hint: {
        fr: 'Compare chaque reste proposé au diviseur.',
        es: 'Compara cada residuo propuesto con el divisor.',
      },
      explanation: {
        fr: 'Le reste est plus petit que 5 : il vaut 0, 1, 2, 3 ou 4. Avec 5 ou 7 de reste, on peut encore faire une part de 5.',
        es: 'El residuo es menor que 5: vale 0, 1, 2, 3 o 4. Con 5 o 7 de residuo, todavía se puede formar una parte de 5.',
      },
    },
    {
      id: 'egalite',
      kind: 'cloze',
      prompt: {
        fr: 'Complète l’égalité de la division euclidienne de 58 par 7.',
        es: 'Completa la igualdad de la división con residuo de 58 entre 7.',
      },
      text: '58 = 7 × {1} + {2}',
      gaps: [
        { id: '1', options: ['7', '8', '9'], answer: 1 },
        { id: '2', options: ['9', '2', '1'], answer: 1 },
      ],
      hint: {
        fr: 'Cherche le plus grand multiple de 7 qui ne dépasse pas 58.',
        es: 'Busca el mayor múltiplo de 7 que no pase de 58.',
      },
      explanation: {
        fr: '7 × 8 = 56 et 58 − 56 = 2. L’égalité 58 = 7 × 7 + 9 est vraie, mais un reste de 9 est trop grand pour un diviseur de 7.',
        es: '7 × 8 = 56 y 58 − 56 = 2. La igualdad 58 = 7 × 7 + 9 es verdadera, pero un residuo de 9 es demasiado grande para un divisor de 7.',
      },
    },
    {
      id: 'reste-de-75',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quel est le reste de la division euclidienne de 75 par 8 ?',
        es: '¿Cuál es el residuo de la división de 75 entre 8?',
      },
      answers: ['3'],
      hint: {
        fr: 'Récite la table de 8 jusqu’au résultat juste avant 75.',
        es: 'Repasa la tabla del 8 hasta el resultado que está justo antes de 75.',
      },
      explanation: {
        fr: '8 × 9 = 72 et 75 − 72 = 3. Donc 75 = 8 × 9 + 3 : le reste est 3.',
        es: '8 × 9 = 72 y 75 − 72 = 3. Entonces 75 = 8 × 9 + 3: el residuo es 3.',
      },
    },
    {
      id: 'etapes',
      kind: 'order',
      prompt: {
        fr: 'Dans une division posée, on répète quatre gestes à chaque rang. Range-les.',
        es: 'En una división por escrito, se repiten cuatro pasos en cada posición. Ordénalos.',
      },
      items: [
        {
          id: 'chercher',
          text: {
            fr: 'Chercher combien de fois le diviseur est contenu dans le nombre.',
            es: 'Buscar cuántas veces cabe el divisor en el número.',
          },
        },
        {
          id: 'multiplier',
          text: {
            fr: 'Multiplier le diviseur par ce chiffre.',
            es: 'Multiplicar el divisor por esa cifra.',
          },
        },
        {
          id: 'soustraire',
          text: {
            fr: 'Soustraire pour trouver le reste.',
            es: 'Restar para encontrar el residuo.',
          },
        },
        {
          id: 'abaisser',
          text: {
            fr: 'Abaisser le chiffre suivant.',
            es: 'Bajar la cifra siguiente.',
          },
        },
      ],
      hint: {
        fr: 'Pense à 17 ÷ 4 : 4 fois, 4 × 4 = 16, 17 − 16 = 1, puis le chiffre suivant.',
        es: 'Piensa en 17 ÷ 4: 4 veces, 4 × 4 = 16, 17 − 16 = 1, y luego la cifra siguiente.',
      },
      explanation: {
        fr: 'On cherche le chiffre du quotient, on multiplie, on soustrait pour avoir le reste, puis on abaisse le chiffre suivant et on recommence.',
        es: 'Se busca la cifra del cociente, se multiplica, se resta para obtener el residuo, luego se baja la cifra siguiente y se vuelve a empezar.',
      },
    },
    {
      id: 'egalite-745',
      kind: 'choice',
      prompt: {
        fr: 'Pose la division de 745 par 6. Quelle égalité obtiens-tu ?',
        es: 'Haz por escrito la división de 745 entre 6. ¿Qué igualdad obtienes?',
      },
      options: [
        { id: 'a', text: '745 = 6 × 123 + 7' },
        { id: 'b', text: '745 = 6 × 124 + 1' },
        { id: 'c', text: '745 = 6 × 114 + 1' },
        { id: 'd', text: '745 = 6 × 125 − 5' },
      ],
      answer: 'b',
      hint: {
        fr: 'Partage 7 centaines, puis 14 dizaines, puis 25 unités. Le reste doit être plus petit que 6.',
        es: 'Reparte 7 centenas, luego 14 decenas y luego 25 unidades. El residuo debe ser menor que 6.',
      },
      explanation: {
        fr: '7 ÷ 6 = 1, reste 1. 14 ÷ 6 = 2, reste 2. 25 ÷ 6 = 4, reste 1. Donc 745 = 6 × 124 + 1.',
        es: '7 ÷ 6 = 1, residuo 1. 14 ÷ 6 = 2, residuo 2. 25 ÷ 6 = 4, residuo 1. Entonces 745 = 6 × 124 + 1.',
      },
    },
    {
      id: 'quinze-par-quatre',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule 15 ÷ 4 en continuant après la virgule.',
        es: 'Calcula 15 ÷ 4 continuando después de la coma.',
      },
      answers: ['3,75'],
      hint: {
        fr: 'Après 4 × 3 = 12, il reste 3 unités : change-les en 30 dixièmes.',
        es: 'Después de 4 × 3 = 12, sobran 3 unidades: cámbialas por 30 décimos.',
      },
      explanation: {
        fr: '15 = 4 × 3 + 3. Puis 30 dixièmes ÷ 4 = 7, reste 2. Puis 20 centièmes ÷ 4 = 5. Le quotient est 3,75.',
        es: '15 = 4 × 3 + 3. Luego 30 décimos ÷ 4 = 7, residuo 2. Luego 20 centésimos ÷ 4 = 5. El cociente es 3,75.',
      },
    },
    {
      id: 'reste-pas-decimale',
      kind: 'truefalse',
      prompt: {
        fr: '13 = 4 × 3 + 1, donc le quotient décimal de 13 ÷ 4 est 3,1.',
        es: '13 = 4 × 3 + 1, entonces el cociente decimal de 13 ÷ 4 es 3,1.',
      },
      answer: false,
      hint: {
        fr: 'Le reste 1 est une unité à partager en 4, pas un dixième.',
        es: 'El residuo 1 es una unidad que se reparte entre 4, no un décimo.',
      },
      explanation: {
        fr: 'Faux. L’unité qui reste fait 10 dixièmes : 10 ÷ 4 = 2, reste 2, puis 20 centièmes ÷ 4 = 5. Le quotient décimal est 3,25.',
        es: 'Falso. La unidad que sobra son 10 décimos: 10 ÷ 4 = 2, residuo 2, y luego 20 centésimos ÷ 4 = 5. El cociente decimal es 3,25.',
      },
    },
    {
      id: 'decimal-par-trois',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 12,6 ÷ 3.', es: 'Calcula 12,6 ÷ 3.' },
      answers: ['4,2'],
      hint: {
        fr: 'Partage 12 unités, écris la virgule au quotient, puis partage 6 dixièmes.',
        es: 'Reparte 12 unidades, escribe la coma en el cociente y luego reparte 6 décimos.',
      },
      explanation: {
        fr: '12 ÷ 3 = 4 unités. 6 dixièmes ÷ 3 = 2 dixièmes. Le quotient est 4,2. Vérification : 4,2 × 3 = 12,6.',
        es: '12 ÷ 3 = 4 unidades. 6 décimos ÷ 3 = 2 décimos. El cociente es 4,2. Comprobación: 4,2 × 3 = 12,6.',
      },
    },
    {
      id: 'que-repondre',
      kind: 'classify',
      prompt: {
        fr: 'On calcule chaque fois 30 ÷ 4. Quelle partie du résultat répond à la question ?',
        es: 'Cada vez se calcula 30 ÷ 4. ¿Qué parte del resultado responde a la pregunta?',
      },
      categories: [
        {
          id: 'quotient',
          label: { fr: 'Le quotient : 7', es: 'El cociente: 7' },
        },
        { id: 'reste', label: { fr: 'Le reste : 2', es: 'El residuo: 2' } },
        {
          id: 'decimal',
          label: {
            fr: 'Le quotient décimal : 7,5',
            es: 'El cociente decimal: 7,5',
          },
        },
      ],
      items: [
        {
          id: 'boites',
          text: {
            fr: '30 œufs par boîtes de 4 : combien de boîtes pleines ?',
            es: '30 huevos en cajas de 4: ¿cuántas cajas llenas?',
          },
          category: 'quotient',
        },
        {
          id: 'oeufs',
          text: {
            fr: '30 œufs par boîtes de 4 : combien d’œufs ne sont pas rangés ?',
            es: '30 huevos en cajas de 4: ¿cuántos huevos quedan sin guardar?',
          },
          category: 'reste',
        },
        {
          id: 'euros',
          text: {
            fr: '4 amis se partagent 30 € : combien d’euros pour chacun ?',
            es: '4 amigos se reparten 30 €: ¿cuántos euros para cada uno?',
          },
          category: 'decimal',
        },
        {
          id: 'ruban',
          text: {
            fr: 'Un ruban de 30 m coupé en 4 morceaux égaux : quelle longueur en mètres ?',
            es: 'Una cinta de 30 m cortada en 4 pedazos iguales: ¿qué longitud en metros?',
          },
          category: 'decimal',
        },
        {
          id: 'cartes',
          text: {
            fr: '30 cartes distribuées à 4 joueurs, autant à chacun : combien de cartes par joueur ?',
            es: '30 cartas repartidas entre 4 jugadores, las mismas a cada uno: ¿cuántas cartas por jugador?',
          },
          category: 'quotient',
        },
        {
          id: 'talon',
          text: {
            fr: '30 cartes distribuées à 4 joueurs : combien de cartes restent sur la table ?',
            es: '30 cartas repartidas entre 4 jugadores: ¿cuántas cartas quedan en la mesa?',
          },
          category: 'reste',
        },
      ],
      hint: {
        fr: 'Demande-toi si ce que l’on partage peut se couper, et si la question parle de ce qui reste.',
        es: 'Piensa si lo que se reparte se puede cortar y si la pregunta habla de lo que sobra.',
      },
      explanation: {
        fr: '30 = 4 × 7 + 2. Les œufs et les cartes ne se coupent pas : on donne le quotient ou le reste. Les euros et les mètres se partagent jusqu’au bout : 7,5.',
        es: '30 = 4 × 7 + 2. Los huevos y las cartas no se cortan: se da el cociente o el residuo. Los euros y los metros se reparten hasta el final: 7,5.',
      },
    },
    {
      id: 'probleme-barque',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '52 personnes doivent traverser une rivière. La barque transporte 6 passagers à la fois. Combien de traversées faut-il au minimum ?',
        es: '52 personas deben cruzar un río. El bote lleva 6 pasajeros a la vez. ¿Cuántos viajes se necesitan como mínimo?',
      },
      answers: ['9'],
      hint: {
        fr: 'Calcule 52 ÷ 6, puis pense aux personnes qui restent sur la rive.',
        es: 'Calcula 52 ÷ 6 y luego piensa en las personas que quedan en la orilla.',
      },
      explanation: {
        fr: '52 = 6 × 8 + 4. Huit traversées emmènent 48 personnes. Les 4 dernières ont besoin d’une neuvième traversée.',
        es: '52 = 6 × 8 + 4. Ocho viajes llevan a 48 personas. Las 4 últimas necesitan un noveno viaje.',
      },
    },
    {
      id: 'probleme-cahiers',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Amara paie 13,50 € pour 5 cahiers identiques. Combien coûte un cahier ?',
        es: 'Amara paga 13,50 € por 5 cuadernos idénticos. ¿Cuánto cuesta un cuaderno?',
      },
      answers: ['2,7'],
      suffix: '€',
      hint: {
        fr: 'Le prix se partage en 5 parts égales. Un prix peut avoir des centimes.',
        es: 'El precio se reparte en 5 partes iguales. Un precio puede tener céntimos.',
      },
      explanation: {
        fr: '13,5 ÷ 5 : 13 ÷ 5 = 2, reste 3. Puis 35 dixièmes ÷ 5 = 7. Un cahier coûte 2,70 €. Vérification : 2,70 × 5 = 13,50.',
        es: '13,5 ÷ 5: 13 ÷ 5 = 2, residuo 3. Luego 35 décimos ÷ 5 = 7. Un cuaderno cuesta 2,70 €. Comprobación: 2,70 × 5 = 13,50.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-egalite',
      kind: 'choice',
      prompt: {
        fr: 'Quelle égalité est celle de la division euclidienne de 67 par 9 ?',
        es: '¿Qué igualdad es la de la división con residuo de 67 entre 9?',
      },
      options: [
        { id: 'a', text: '67 = 9 × 6 + 13' },
        { id: 'b', text: '67 = 9 × 7 + 3' },
        { id: 'c', text: '67 = 9 × 7 + 4' },
        { id: 'd', text: '67 = 9 × 8 − 5' },
      ],
      answer: 'c',
      explanation: {
        fr: '9 × 7 = 63 et 67 − 63 = 4. Le reste 4 est plus petit que 9. Avec un reste de 13, on pourrait encore faire une part de 9.',
        es: '9 × 7 = 63 y 67 − 63 = 4. El residuo 4 es menor que 9. Con un residuo de 13, todavía se podría formar una parte de 9.',
      },
    },
    {
      id: 'quiz-reste',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans une division euclidienne par 6, le reste peut être égal à 6.',
        es: 'En una división con residuo entre 6, el residuo puede ser igual a 6.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Avec 6 de reste, on fait une part de plus. Le reste est toujours plus petit que le diviseur : ici, 5 au maximum.',
        es: 'Falso. Con 6 de residuo, se forma una parte más. El residuo siempre es menor que el divisor: aquí, 5 como máximo.',
      },
    },
    {
      id: 'quiz-zero',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quel est le quotient de la division de 936 par 9 ?',
        es: '¿Cuál es el cociente de la división de 936 entre 9?',
      },
      answers: ['104'],
      explanation: {
        fr: '9 centaines ÷ 9 = 1. Dans 3 dizaines, il y a 0 fois 9 : on écrit 0. Puis 36 ÷ 9 = 4. Le quotient est 104.',
        es: '9 centenas ÷ 9 = 1. En 3 decenas, el 9 cabe 0 veces: se escribe 0. Luego 36 ÷ 9 = 4. El cociente es 104.',
      },
    },
    {
      id: 'quiz-cinq-cents',
      kind: 'cloze',
      prompt: {
        fr: 'Complète l’égalité de la division euclidienne de 500 par 7.',
        es: 'Completa la igualdad de la división con residuo de 500 entre 7.',
      },
      text: '500 = 7 × {1} + {2}',
      gaps: [
        { id: '1', options: ['70', '71', '72'], answer: 1 },
        { id: '2', options: ['3', '10', '4'], answer: 0 },
      ],
      explanation: {
        fr: '50 dizaines ÷ 7 = 7, reste 1. Puis 10 unités ÷ 7 = 1, reste 3. Donc 500 = 7 × 71 + 3.',
        es: '50 decenas ÷ 7 = 7, residuo 1. Luego 10 unidades ÷ 7 = 1, residuo 3. Entonces 500 = 7 × 71 + 3.',
      },
    },
    {
      id: 'quiz-decimal',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule 21 ÷ 4 en continuant après la virgule.',
        es: 'Calcula 21 ÷ 4 continuando después de la coma.',
      },
      answers: ['5,25'],
      explanation: {
        fr: '21 = 4 × 5 + 1. Puis 10 dixièmes ÷ 4 = 2, reste 2. Puis 20 centièmes ÷ 4 = 5. Le quotient est 5,25.',
        es: '21 = 4 × 5 + 1. Luego 10 décimos ÷ 4 = 2, residuo 2. Luego 20 centésimos ÷ 4 = 5. El cociente es 5,25.',
      },
    },
    {
      id: 'quiz-diviser-decimal',
      kind: 'choice',
      prompt: '18,6 ÷ 6 = ?',
      options: [
        { id: 'a', text: '31' },
        { id: 'b', text: '3,6' },
        { id: 'c', text: '0,31' },
        { id: 'd', text: '3,1' },
      ],
      answer: 'd',
      explanation: {
        fr: '18 unités ÷ 6 = 3 unités. 6 dixièmes ÷ 6 = 1 dixième. Le quotient est 3,1.',
        es: '18 unidades ÷ 6 = 3 unidades. 6 décimos ÷ 6 = 1 décimo. El cociente es 3,1.',
      },
    },
    {
      id: 'quiz-rangees',
      kind: 'choice',
      prompt: {
        fr: 'Un jardinier plante 50 arbres par rangées de 8. Combien de rangées complètes obtient-il ?',
        es: 'Un jardinero planta 50 árboles en filas de 8. ¿Cuántas filas completas obtiene?',
      },
      options: [
        { id: 'a', text: '2' },
        { id: 'b', text: '6' },
        { id: 'c', text: '6,25' },
        { id: 'd', text: '7' },
      ],
      answer: 'b',
      explanation: {
        fr: '50 = 8 × 6 + 2. Il y a 6 rangées complètes, et 2 arbres commencent une rangée qui n’est pas complète.',
        es: '50 = 8 × 6 + 2. Hay 6 filas completas, y 2 árboles empiezan una fila que no está completa.',
      },
    },
    {
      id: 'quiz-partage',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Trois frères se partagent 25,50 € en parts égales. Combien reçoit chacun ?',
        es: 'Tres hermanos se reparten 25,50 € en partes iguales. ¿Cuánto recibe cada uno?',
      },
      answers: ['8,5'],
      suffix: '€',
      explanation: {
        fr: '25 ÷ 3 = 8, reste 1. Puis 15 dixièmes ÷ 3 = 5. Chacun reçoit 8,50 €.',
        es: '25 ÷ 3 = 8, residuo 1. Luego 15 décimos ÷ 3 = 5. Cada uno recibe 8,50 €.',
      },
    },
  ],
  flashcards: [
    {
      id: 'egalite',
      front: { fr: 'Complète : dividende = …', es: 'Completa: dividendo = …' },
      back: {
        fr: 'diviseur × quotient + reste',
        es: 'divisor × cociente + residuo',
      },
    },
    {
      id: 'reste',
      front: {
        fr: 'Que sait-on toujours du reste d’une division ?',
        es: '¿Qué se sabe siempre del residuo de una división?',
      },
      back: {
        fr: 'Il est plus petit que le diviseur.',
        es: 'Es menor que el divisor.',
      },
    },
    {
      id: 'quarante-sept',
      front: {
        fr: 'Quotient et reste de 47 ÷ 6 ?',
        es: '¿Cociente y residuo de 47 ÷ 6?',
      },
      back: {
        fr: 'Quotient 7, reste 5 : 47 = 6 × 7 + 5.',
        es: 'Cociente 7, residuo 5: 47 = 6 × 7 + 5.',
      },
    },
    {
      id: 'apres-la-virgule',
      front: {
        fr: 'Comment continue-t-on une division après les unités ?',
        es: '¿Cómo se continúa una división después de las unidades?',
      },
      back: {
        fr: 'On écrit une virgule au quotient et on change le reste en dixièmes.',
        es: 'Se escribe una coma en el cociente y se cambia el residuo por décimos.',
      },
    },
    {
      id: 'vingt-trois',
      front: {
        fr: 'Quotient décimal de 23 ÷ 4 ?',
        es: '¿Cociente decimal de 23 ÷ 4?',
      },
      back: '5,75',
    },
    {
      id: 'barques',
      front: {
        fr: '26 élèves, des barques de 4 places : combien de barques ?',
        es: '26 alumnos y botes de 4 puestos: ¿cuántos botes?',
      },
      back: {
        fr: '7 : six barques pleines et une pour les 2 élèves qui restent.',
        es: '7: seis botes llenos y uno para los 2 alumnos que sobran.',
      },
    },
    {
      id: 'verifier',
      front: {
        fr: 'Comment vérifier une division ?',
        es: '¿Cómo se comprueba una división?',
      },
      back: {
        fr: 'On calcule diviseur × quotient + reste : on doit retrouver le dividende.',
        es: 'Se calcula divisor × cociente + residuo: se debe obtener el dividendo.',
      },
    },
  ],
}
