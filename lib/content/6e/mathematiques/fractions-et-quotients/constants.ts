import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_FRACTIONS_ET_QUOTIENTS: Lesson = {
  slug: 'fractions-et-quotients',
  title: {
    fr: 'La fraction comme quotient : diviser, placer, calculer',
    es: 'La fracción como cociente: dividir, situar, calcular',
  },
  summary: {
    fr: 'En CM2, 3/4 voulait dire « 3 parts sur 4 ». En 6e, 3/4 est aussi le résultat de 3 ÷ 4. Tu vas diviser, placer, simplifier et calculer avec des fractions.',
    es: 'En CM2, 3/4 quería decir «3 partes de 4». En 6e, 3/4 es también el resultado de 3 ÷ 4. Vas a dividir, situar, simplificar y calcular con fracciones.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais écrire le quotient de deux entiers comme une fraction et dire s’il est entier, décimal ou non décimal.',
      es: 'Sé escribir el cociente de dos enteros como una fracción y decir si es entero, decimal exacto o no.',
    },
    {
      fr: 'Je sais placer une fraction sur une demi-droite graduée et l’encadrer par deux entiers.',
      es: 'Sé situar una fracción en una recta numérica y encontrar los dos enteros que la rodean.',
    },
    {
      fr: 'Je sais simplifier une fraction et comparer deux fractions.',
      es: 'Sé simplificar una fracción y comparar dos fracciones.',
    },
    {
      fr: 'Je sais calculer une fraction d’une quantité.',
      es: 'Sé calcular una fracción de una cantidad.',
    },
    {
      fr: 'Je sais additionner et soustraire deux fractions quand un dénominateur est un multiple de l’autre.',
      es: 'Sé sumar y restar dos fracciones cuando un denominador es múltiplo del otro.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'quotient',
      title: {
        fr: 'Partager 3 tortillas entre 4 amis',
        es: 'Repartir 3 tortillas entre 4 amigos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Quatre amis se partagent 3 tortillas de maïs et ne veulent rien laisser. Ils coupent chaque tortilla en 4 parts égales, et chacun prend un quart de chaque tortilla. Chacun reçoit 3 quarts : **3/4** d'une tortilla.\n\nIls viennent de faire une division : 3 tortillas partagées en 4, c'est **3 ÷ 4**. La fraction 3/4 est le résultat exact de cette division. On l'appelle le **quotient** de 3 par 4.",
            es: 'Cuatro amigos se reparten 3 tortillas de maíz y no quieren que sobre nada. Cortan cada tortilla en 4 partes iguales, y cada uno toma un cuarto de cada tortilla. Cada uno recibe 3 cuartos: **3/4** de tortilla.\n\nAcaban de hacer una división: 3 tortillas repartidas entre 4 es **3 ÷ 4**. La fracción 3/4 es el resultado exacto de esa división. Se llama el *quotient* (**cociente**) de 3 entre 4.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Trois tortillas coupées en quarts',
            es: 'Tres tortillas cortadas en cuartos',
          },
          visual: { kind: 'fraction', numerator: 12, denominator: 4 },
          caption: {
            fr: 'Il y a 12 quarts à partager entre 4 amis : 3 quarts pour chacun.',
            es: 'Hay 12 cuartos para repartir entre 4 amigos: 3 cuartos para cada uno.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Ce qui change en 6e', es: 'Lo que cambia en 6e' },
          body: {
            fr: "En CM2, tu lisais 3/4 comme « 3 parts quand l'unité est coupée en 4 ». Ce sens reste vrai. En 6e, tu en ajoutes un autre : 3/4 est le nombre qui, multiplié par 4, donne 3.\n\nDonc **3/4 = 3 ÷ 4** et **4 × 3/4 = 3**.",
            es: 'En CM2 leías 3/4 como «3 partes cuando la unidad está cortada en 4». Ese sentido sigue siendo cierto. En 6e le agregas otro: 3/4 es el número que, multiplicado por 4, da 3.\n\nEntonces **3/4 = 3 ÷ 4** y **4 × 3/4 = 3**.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Pose la division 3 ÷ 4', es: 'Haz la división 3 ÷ 4' },
          lab: { id: 'division', dividend: 3, divisor: 4, decimals: 2 },
          caption: {
            fr: 'La division s’arrête au deuxième chiffre après la virgule : 3 ÷ 4 = 0,75. La fraction 3/4 et le nombre 0,75 sont le même nombre.',
            es: 'La división termina en la segunda cifra después de la coma: 3 ÷ 4 = 0,75. La fracción 3/4 y el número 0,75 son el mismo número.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-partage',
            kind: 'choice',
            prompt: {
              fr: 'Cinq enfants se partagent équitablement 2 litres de jus d’orange. Quelle quantité reçoit chacun ?',
              es: 'Cinco niños se reparten por igual 2 litros de jugo de naranja. ¿Qué cantidad recibe cada uno?',
            },
            options: [
              {
                id: 'a',
                text: { fr: '2/5 de litre', es: '2/5 de litro' },
              },
              { id: 'b', text: { fr: '5/2 litres', es: '5/2 litros' } },
              {
                id: 'c',
                text: { fr: '1/5 de litre', es: '1/5 de litro' },
              },
              { id: 'd', text: { fr: '3 litres', es: '3 litros' } },
            ],
            answer: 'a',
            hint: {
              fr: 'Quel nombre partage-t-on ? En combien de parts ?',
              es: '¿Qué número se reparte? ¿En cuántas partes?',
            },
            explanation: {
              fr: 'On partage 2 litres en 5 : 2 ÷ 5 = 2/5 de litre, soit 0,4 L. Le nombre partagé est le numérateur, le nombre de parts est le dénominateur.',
              es: 'Se reparten 2 litros entre 5: 2 ÷ 5 = 2/5 de litro, es decir, 0,4 L. El número repartido es el numerador y el número de partes es el denominador.',
            },
          },
        },
      ],
    },
    {
      id: 'trois-sortes-de-quotients',
      title: {
        fr: 'Un quotient entier, décimal ou sans fin',
        es: 'Un cociente entero, decimal o sin fin',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pose la division du numérateur par le dénominateur. Selon la fraction, tu rencontres trois sortes de quotients.',
            es: 'Divide el numerador entre el denominador. Según la fracción, encuentras tres clases de cocientes.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Le quotient est un entier** : 12/4 = 12 ÷ 4 = 3.',
              es: '**El cociente es un entero**: 12/4 = 12 ÷ 4 = 3.',
            },
            {
              fr: '**Le quotient est un nombre décimal** : la division s’arrête après la virgule. 7/4 = 7 ÷ 4 = 1,75.',
              es: '**El cociente es un decimal exacto** (en francés, *nombre décimal*): la división termina después de la coma. 7/4 = 7 ÷ 4 = 1,75.',
            },
            {
              fr: '**Le quotient n’est pas un nombre décimal** : la division ne s’arrête jamais. 2/3 = 2 ÷ 3 = 0,666… Aucune écriture à virgule ne donne exactement 2/3. La fraction, elle, est exacte.',
              es: '**El cociente no es un decimal exacto**: la división no termina nunca. 2/3 = 2 ÷ 3 = 0,666… Ninguna escritura con coma da exactamente 2/3. La fracción sí es exacta.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Une division qui ne finit pas : 2 ÷ 3',
            es: 'Una división que no termina: 2 ÷ 3',
          },
          lab: { id: 'division', dividend: 2, divisor: 3, decimals: 3 },
          caption: {
            fr: 'Le reste vaut toujours 2, alors le chiffre 6 revient sans fin. Le nombre 0,666 est proche de 2/3, sans lui être égal.',
            es: 'El residuo siempre vale 2, así que la cifra 6 vuelve sin fin. El número 0,666 está cerca de 2/3, sin ser igual.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six égalités à savoir par cœur',
            es: 'Seis igualdades para saber de memoria',
          },
          headers: [
            { fr: 'Fraction', es: 'Fracción' },
            { fr: 'Division', es: 'División' },
            { fr: 'Écriture décimale', es: 'Escritura decimal' },
          ],
          rows: [
            ['1/2', '1 ÷ 2', '0,5'],
            ['1/4', '1 ÷ 4', '0,25'],
            ['3/4', '3 ÷ 4', '0,75'],
            ['3/2', '3 ÷ 2', '1,5'],
            ['5/2', '5 ÷ 2', '2,5'],
            ['1/10', '1 ÷ 10', '0,1'],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-non-decimal',
            kind: 'choice',
            prompt: {
              fr: 'Lequel de ces quotients n’est pas un nombre décimal ?',
              es: '¿Cuál de estos cocientes no es un decimal exacto?',
            },
            options: [
              { id: 'a', text: '1/3' },
              { id: 'b', text: '5/4' },
              { id: 'c', text: '9/3' },
              { id: 'd', text: '7/10' },
            ],
            answer: 'a',
            hint: {
              fr: 'Pose chaque division : laquelle ne finit pas ?',
              es: 'Haz cada división: ¿cuál no termina?',
            },
            explanation: {
              fr: '1 ÷ 3 = 0,333… : la division ne s’arrête jamais. Les autres tombent juste : 5/4 = 1,25 ; 9/3 = 3 ; 7/10 = 0,7.',
              es: '1 ÷ 3 = 0,333…: la división no termina nunca. Las otras sí terminan: 5/4 = 1,25; 9/3 = 3; 7/10 = 0,7.',
            },
          },
        },
      ],
    },
    {
      id: 'droite-graduee',
      title: {
        fr: 'Placer une fraction sur la demi-droite graduée',
        es: 'Situar una fracción en la recta numérica',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une fraction est un nombre : elle a sa place sur la **demi-droite graduée**, comme 2 ou 3,5. Pour placer 7/4, tu as deux chemins. Tu peux couper chaque unité en 4 et compter 7 quarts à partir de 0. Tu peux aussi calculer 7 ÷ 4 = 1,75 et chercher 1,75.\n\nLes deux chemins mènent au même point. Comme 7 = 4 + 3, on a 7/4 = 1 + 3/4. La fraction 7/4 est **encadrée** par les entiers 1 et 2 : 1 < 7/4 < 2.',
            es: 'Una fracción es un número: tiene su lugar en la recta numérica (*demi-droite graduée*), igual que 2 o 3,5. Para situar 7/4 tienes dos caminos. Puedes cortar cada unidad en 4 y contar 7 cuartos desde 0. También puedes calcular 7 ÷ 4 = 1,75 y buscar 1,75.\n\nLos dos caminos llevan al mismo punto. Como 7 = 4 + 3, se tiene 7/4 = 1 + 3/4. La fracción 7/4 queda **entre los enteros** 1 y 2: 1 < 7/4 < 2. En francés se dice *encadrer* la fracción.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Des quarts sur la demi-droite',
            es: 'Cuartos en la recta numérica',
          },
          visual: {
            kind: 'number-line',
            min: 0,
            max: 3,
            step: 0.25,
            labelEvery: 4,
            marks: [
              { value: 0.75, label: '3/4' },
              { value: 1.75, label: '7/4' },
              { value: 2.5, label: '10/4' },
            ],
          },
          caption: {
            fr: 'Chaque unité est coupée en 4. On lit 3/4 = 0,75 ; 7/4 = 1,75 ; 10/4 = 2,5.',
            es: 'Cada unidad está cortada en 4. Se lee 3/4 = 0,75; 7/4 = 1,75; 10/4 = 2,5.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place des quotients sur la droite',
            es: 'Sitúa cocientes en la recta',
          },
          lab: {
            id: 'number-line',
            min: 0,
            max: 3,
            step: 0.25,
            labelEvery: 4,
            targets: [0.75, 1.5, 2.25, 1.25, 2.75],
          },
          caption: {
            fr: 'Chaque graduation vaut un quart. Avant de placer un nombre, dis-le en quarts : 1,5, c’est 6 quarts.',
            es: 'Cada marca vale un cuarto. Antes de situar un número, dilo en cuartos: 1,5 son 6 cuartos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-encadrer',
            kind: 'cloze',
            prompt: {
              fr: 'Encadre 17/5 par deux entiers qui se suivent.',
              es: 'Sitúa 17/5 entre dos enteros seguidos.',
            },
            text: '{1} < 17/5 < {2}',
            gaps: [
              { id: '1', options: ['2', '3', '5'], answer: 1 },
              { id: '2', options: ['3', '4', '6'], answer: 1 },
            ],
            hint: {
              fr: 'Combien de cinquièmes faut-il pour faire 3 ? Et pour faire 4 ?',
              es: '¿Cuántos quintos hacen falta para formar 3? ¿Y para formar 4?',
            },
            explanation: {
              fr: '15/5 = 3 et 20/5 = 4. Comme 17 est entre 15 et 20, 17/5 est entre 3 et 4. La division le confirme : 17 ÷ 5 = 3,4.',
              es: '15/5 = 3 y 20/5 = 4. Como 17 está entre 15 y 20, 17/5 está entre 3 y 4. La división lo confirma: 17 ÷ 5 = 3,4.',
            },
          },
        },
      ],
    },
    {
      id: 'simplifier-et-comparer',
      title: {
        fr: 'Simplifier une fraction, puis comparer',
        es: 'Simplificar una fracción y luego comparar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "En CM2, tu fabriquais une fraction égale en multipliant le numérateur et le dénominateur par le même nombre. Le chemin marche aussi dans l'autre sens, en divisant.\n\nDans un sac de 12 billes, 8 sont rouges : 8/12 du sac. Les nombres 8 et 12 sont tous les deux dans la table de 4. Divise-les par 4 : 8/12 = 2/3. Tu as **simplifié** la fraction. C'est le même nombre, écrit avec des nombres plus petits.",
            es: 'En CM2 fabricabas una fracción igual multiplicando el numerador y el denominador por el mismo número. El camino también funciona al revés, dividiendo.\n\nEn una bolsa de 12 canicas, 8 son rojas: 8/12 de la bolsa. Los números 8 y 12 están los dos en la tabla del 4. Divídelos entre 4: 8/12 = 2/3. Acabas de **simplificar** la fracción (*simplifier*). Es el mismo número, escrito con números más pequeños.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Simplifier 18/24', es: 'Simplificar 18/24' },
          steps: [
            {
              text: {
                fr: '18 et 24 sont pairs : divise les deux par 2. 18/24 = 9/12.',
                es: '18 y 24 son pares: divide los dos entre 2. 18/24 = 9/12.',
              },
              visual: {
                kind: 'fraction',
                numerator: 9,
                denominator: 12,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: '9 et 12 sont dans la table de 3 : divise les deux par 3. 9/12 = 3/4.',
                es: '9 y 12 están en la tabla del 3: divide los dos entre 3. 9/12 = 3/4.',
              },
              visual: {
                kind: 'fraction',
                numerator: 3,
                denominator: 4,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: '3 et 4 n’ont plus de diviseur commun, à part 1. La fraction est simplifiée : **18/24 = 3/4**.',
                es: '3 y 4 ya no tienen ningún divisor común, aparte de 1. La fracción está simplificada: **18/24 = 3/4**.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Deux écritures, une seule longueur',
            es: 'Dos escrituras, una sola longitud',
          },
          lab: { id: 'fraction-bars', mode: 'equivalentes' },
          caption: {
            fr: 'Le nombre de parts change, la longueur coloriée reste la même.',
            es: 'El número de partes cambia y la longitud coloreada sigue igual.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Comparer deux fractions',
            es: 'Comparar dos fracciones',
          },
          body: {
            fr: 'Écris les deux fractions avec le même dénominateur, puis compare les numérateurs. Pour 3/4 et 5/8 : 3/4 = 6/8 et 6/8 > 5/8, donc 3/4 > 5/8.\n\nTu peux aussi comparer les quotients : 3 ÷ 4 = 0,75 et 5 ÷ 8 = 0,625.',
            es: 'Escribe las dos fracciones con el mismo denominador y luego compara los numeradores. Para 3/4 y 5/8: 3/4 = 6/8 y 6/8 > 5/8, así que 3/4 > 5/8.\n\nTambién puedes comparar los cocientes: 3 ÷ 4 = 0,75 y 5 ÷ 8 = 0,625.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Compare deux fractions', es: 'Compara dos fracciones' },
          lab: { id: 'fraction-bars', mode: 'comparer' },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'Divise toujours le numérateur **et** le dénominateur par le même nombre. Si tu ne divises que l’un des deux, le nombre change : 8/12 n’est égal ni à 2/12 ni à 8/3.',
            es: 'Divide siempre el numerador **y** el denominador entre el mismo número. Si divides solo uno de los dos, el número cambia: 8/12 no es igual ni a 2/12 ni a 8/3.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-simplifier',
            kind: 'choice',
            prompt: {
              fr: 'Quelle fraction est égale à 15/20 ?',
              es: '¿Qué fracción es igual a 15/20?',
            },
            options: [
              { id: 'a', text: '3/4' },
              { id: 'b', text: '10/15' },
              { id: 'c', text: '3/5' },
              { id: 'd', text: '5/4' },
            ],
            answer: 'a',
            hint: {
              fr: 'Dans quelle table trouves-tu à la fois 15 et 20 ?',
              es: '¿En qué tabla encuentras a la vez 15 y 20?',
            },
            explanation: {
              fr: '15 et 20 sont dans la table de 5 : 15 ÷ 5 = 3 et 20 ÷ 5 = 4. Donc 15/20 = 3/4. Enlever 5 en haut et en bas donne 10/15, qui n’est pas égale à 15/20.',
              es: '15 y 20 están en la tabla del 5: 15 ÷ 5 = 3 y 20 ÷ 5 = 4. Entonces 15/20 = 3/4. Restar 5 arriba y abajo da 10/15, que no es igual a 15/20.',
            },
          },
        },
      ],
    },
    {
      id: 'fraction-d-une-quantite',
      title: {
        fr: 'Prendre une fraction d’une quantité',
        es: 'Tomar una fracción de una cantidad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Le trajet en bus jusqu'à la ville fait 60 km. Aïcha a déjà parcouru les 2/3 du trajet. Prendre les 2/3 de 60, c'est couper 60 en 3 parts égales, puis prendre 2 de ces parts. Tu calcules 60 ÷ 3 = 20, puis 2 × 20 = 40. Elle a parcouru 40 km.\n\nOn écrit **2/3 × 60 = 40**. Tu peux aussi multiplier d'abord et diviser ensuite : 2 × 60 = 120, puis 120 ÷ 3 = 40.",
            es: 'El viaje en bus hasta la ciudad es de 60 km. Aïcha ya recorrió los 2/3 del viaje. Tomar los 2/3 de 60 es cortar 60 en 3 partes iguales y luego tomar 2 de esas partes. Calculas 60 ÷ 3 = 20, luego 2 × 20 = 40. Recorrió 40 km.\n\nSe escribe **2/3 × 60 = 40**. También puedes multiplicar primero y dividir después: 2 × 60 = 120, luego 120 ÷ 3 = 40.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Calculer les 3/5 de 35 €',
            es: 'Calcular los 3/5 de 35 €',
          },
          steps: [
            {
              text: {
                fr: 'Partage 35 € en 5 parts égales : 35 ÷ 5 = 7 €. C’est un cinquième de 35 €.',
                es: 'Reparte 35 € en 5 partes iguales: 35 ÷ 5 = 7 €. Es un quinto de 35 €.',
              },
              visual: {
                kind: 'fraction',
                numerator: 1,
                denominator: 5,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: 'Prends 3 de ces parts : 3 × 7 = 21 €.',
                es: 'Toma 3 de esas partes: 3 × 7 = 21 €.',
              },
              visual: {
                kind: 'fraction',
                numerator: 3,
                denominator: 5,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: 'Les 3/5 de 35 €, c’est **21 €**. On écrit 3/5 × 35 = 21.',
                es: 'Los 3/5 de 35 € son **21 €**. Se escribe 3/5 × 35 = 21.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Diviser et multiplier, dans l’ordre qui t’arrange',
            es: 'Dividir y multiplicar, en el orden que te convenga',
          },
          body: {
            fr: 'Prendre une fraction d’un nombre, c’est multiplier ce nombre par la fraction. Tu divises par le dénominateur et tu multiplies par le numérateur.\n\nPour les 3/4 de 10 : 10 ÷ 4 = 2,5, puis 3 × 2,5 = 7,5. Ou bien 3 × 10 = 30, puis 30 ÷ 4 = 7,5.',
            es: 'Tomar una fracción de un número es multiplicar ese número por la fracción. Divides entre el denominador y multiplicas por el numerador.\n\nPara los 3/4 de 10: 10 ÷ 4 = 2,5, luego 3 × 2,5 = 7,5. O bien 3 × 10 = 30, luego 30 ÷ 4 = 7,5.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Des fractions, de tête',
            es: 'Fracciones, de cabeza',
          },
          lab: { id: 'mental-math', skill: 'fractions' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fraction-de',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Calcule les 3/4 de 28.',
              es: 'Calcula los 3/4 de 28.',
            },
            answers: ['21'],
            hint: {
              fr: 'Cherche d’abord le quart de 28.',
              es: 'Busca primero la cuarta parte de 28.',
            },
            explanation: {
              fr: 'Le quart de 28 est 28 ÷ 4 = 7. Trois quarts font 3 × 7 = 21.',
              es: 'La cuarta parte de 28 es 28 ÷ 4 = 7. Tres cuartos son 3 × 7 = 21.',
            },
          },
        },
      ],
    },
    {
      id: 'additionner-soustraire',
      title: {
        fr: 'Additionner et soustraire avec deux dénominateurs',
        es: 'Sumar y restar con dos denominadores',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Avec le même dénominateur, tu additionnes les numérateurs : 2/5 + 1/5 = 3/5. Quand les dénominateurs sont différents, les parts n'ont pas la même taille. Tu ne peux pas les compter ensemble.\n\nInés boit 1/2 litre d'eau le matin et 1/4 de litre à midi. Un demi-litre, c'est deux quarts de litre : 1/2 = 2/4. Elle a donc bu 2/4 + 1/4 = **3/4** de litre. Comme 4 est un multiple de 2, une seule fraction a changé d'écriture.",
            es: 'Con el mismo denominador, sumas los numeradores: 2/5 + 1/5 = 3/5. Cuando los denominadores son diferentes, las partes no tienen el mismo tamaño. No puedes contarlas juntas.\n\nInés toma 1/2 litro de agua en la mañana y 1/4 de litro al mediodía. Medio litro son dos cuartos de litro: 1/2 = 2/4. Entonces tomó 2/4 + 1/4 = **3/4** de litro. Como 4 es múltiplo de 2, solo una fracción cambió de escritura.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 5/6 − 1/3', es: 'Calcular 5/6 − 1/3' },
          steps: [
            {
              text: {
                fr: '6 est un multiple de 3. Écris 1/3 en sixièmes : 1/3 = 2/6.',
                es: '6 es múltiplo de 3. Escribe 1/3 en sextos: 1/3 = 2/6.',
              },
            },
            {
              text: {
                fr: 'Les deux fractions comptent maintenant des sixièmes : 5/6 − 2/6 = 3/6.',
                es: 'Ahora las dos fracciones cuentan sextos: 5/6 − 2/6 = 3/6.',
              },
              visual: {
                kind: 'fraction',
                numerator: 3,
                denominator: 6,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: 'Simplifie le résultat : 3/6 = **1/2**.',
                es: 'Simplifica el resultado: 3/6 = **1/2**.',
              },
              visual: {
                kind: 'fraction',
                numerator: 1,
                denominator: 2,
                shape: 'barre',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Montre la somme', es: 'Muestra la suma' },
          lab: { id: 'fraction-bars', mode: 'additionner' },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'On n’additionne jamais les dénominateurs',
            es: 'Los denominadores nunca se suman',
          },
          body: {
            fr: '1/2 + 1/4 ne fait pas 2/6. Regarde les quotients : 2/6 = 0,333…, c’est moins que 1/2 tout seul. Une somme ne peut pas être plus petite que l’un de ses termes.',
            es: '1/2 + 1/4 no da 2/6. Mira los cocientes: 2/6 = 0,333…, que es menos que 1/2 solo. Una suma no puede ser menor que uno de sus sumandos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-somme',
            kind: 'choice',
            prompt: '3/4 + 1/8 = ?',
            options: [
              { id: 'a', text: '7/8' },
              { id: 'b', text: '4/12' },
              { id: 'c', text: '4/8' },
              { id: 'd', text: '3/32' },
            ],
            answer: 'a',
            hint: {
              fr: 'Écris 3/4 en huitièmes.',
              es: 'Escribe 3/4 en octavos.',
            },
            explanation: {
              fr: '3/4 = 6/8. Puis 6/8 + 1/8 = 7/8. Le dénominateur 8 ne change pas.',
              es: '3/4 = 6/8. Luego 6/8 + 1/8 = 7/8. El denominador 8 no cambia.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une fraction est le **quotient** de son numérateur par son dénominateur : 3/4 = 3 ÷ 4 = 0,75, et 4 × 3/4 = 3.',
      es: 'Una fracción es el **cociente** de su numerador entre su denominador: 3/4 = 3 ÷ 4 = 0,75, y 4 × 3/4 = 3.',
    },
    {
      fr: 'Un quotient peut être entier (12/4 = 3), décimal (7/4 = 1,75) ou non décimal (2/3 = 0,666…).',
      es: 'Un cociente puede ser entero (12/4 = 3), decimal exacto (7/4 = 1,75) o no serlo (2/3 = 0,666…).',
    },
    {
      fr: 'Diviser le numérateur et le dénominateur par le même nombre **simplifie** la fraction sans changer sa valeur : 18/24 = 3/4.',
      es: 'Dividir el numerador y el denominador entre el mismo número **simplifica** la fracción sin cambiar su valor: 18/24 = 3/4.',
    },
    {
      fr: 'Prendre une fraction d’une quantité, c’est **multiplier** : les 2/3 de 60, c’est 60 ÷ 3 = 20, puis 2 × 20 = 40.',
      es: 'Tomar una fracción de una cantidad es **multiplicar**: los 2/3 de 60 son 60 ÷ 3 = 20, luego 2 × 20 = 40.',
    },
    {
      fr: 'Pour additionner ou soustraire, il faut le **même dénominateur** : 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
      es: 'Para sumar o restar hace falta el **mismo denominador**: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
    },
  ],
  terms: [
    {
      term: { fr: 'quotient', es: 'quotient (cociente)' },
      definition: {
        fr: 'Le résultat d’une division. 3/4 est le quotient de 3 par 4.',
        es: 'El resultado de una división. 3/4 es el cociente de 3 entre 4.',
      },
    },
    {
      term: { fr: 'nombre décimal', es: 'nombre décimal (decimal exacto)' },
      definition: {
        fr: 'Un nombre qui s’écrit avec une virgule et un nombre fini de chiffres après, comme 0,75. Un entier est aussi un nombre décimal.',
        es: 'Un número que se escribe con coma y una cantidad finita de cifras después, como 0,75. Un entero también lo es.',
      },
    },
    {
      term: { fr: 'simplifier', es: 'simplifier (simplificar)' },
      definition: {
        fr: 'Diviser le numérateur et le dénominateur par un même nombre pour écrire la fraction avec des nombres plus petits.',
        es: 'Dividir el numerador y el denominador entre un mismo número para escribir la fracción con números más pequeños.',
      },
    },
    {
      term: {
        fr: 'encadrer',
        es: 'encadrer (situar entre dos números)',
      },
      definition: {
        fr: 'Trouver un nombre plus petit et un nombre plus grand : 1 < 7/4 < 2.',
        es: 'Encontrar un número menor y un número mayor: 1 < 7/4 < 2.',
      },
    },
    {
      term: {
        fr: 'demi-droite graduée',
        es: 'demi-droite graduée (recta numérica)',
      },
      definition: {
        fr: 'Une ligne qui part de 0, avec des graduations régulières. Chaque nombre y a sa place.',
        es: 'Una línea que sale de 0, con marcas regulares. Cada número tiene allí su lugar.',
      },
    },
    {
      term: { fr: 'multiple', es: 'multiple (múltiplo)' },
      definition: {
        fr: 'Un nombre qui est dans la table d’un autre : 6 est un multiple de 3, car 6 = 2 × 3.',
        es: 'Un número que está en la tabla de otro: 6 es múltiplo de 3, porque 6 = 2 × 3.',
      },
    },
  ],
  practice: [
    {
      id: 'division-fraction',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque division à la fraction qui donne son quotient.',
        es: 'Une cada división con la fracción que da su cociente.',
      },
      pairs: [
        { id: 'p1', left: '5 ÷ 8', right: '5/8' },
        { id: 'p2', left: '8 ÷ 5', right: '8/5' },
        { id: 'p3', left: '5 ÷ 2', right: '5/2' },
        { id: 'p4', left: '2 ÷ 5', right: '2/5' },
      ],
      hint: {
        fr: 'Le nombre que l’on partage devient le numérateur.',
        es: 'El número que se reparte pasa a ser el numerador.',
      },
      explanation: {
        fr: 'Le nombre divisé va en haut, le diviseur va en bas : 5 ÷ 8 = 5/8 et 8 ÷ 5 = 8/5. Changer l’ordre change le nombre.',
        es: 'El número dividido va arriba y el divisor va abajo: 5 ÷ 8 = 5/8 y 8 ÷ 5 = 8/5. Cambiar el orden cambia el número.',
      },
    },
    {
      id: 'sortes-de-quotients',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque fraction selon son quotient.',
        es: 'Coloca cada fracción según su cociente.',
      },
      categories: [
        { id: 'entier', label: { fr: 'Entier', es: 'Entero' } },
        {
          id: 'decimal',
          label: {
            fr: 'Décimal, pas entier',
            es: 'Decimal exacto, no entero',
          },
        },
        {
          id: 'non-decimal',
          label: { fr: 'Pas décimal', es: 'No es decimal exacto' },
        },
      ],
      items: [
        { id: 'f1', text: '20/5', category: 'entier' },
        { id: 'f2', text: '3/2', category: 'decimal' },
        { id: 'f3', text: '1/3', category: 'non-decimal' },
        { id: 'f4', text: '18/6', category: 'entier' },
        { id: 'f5', text: '7/10', category: 'decimal' },
        { id: 'f6', text: '5/3', category: 'non-decimal' },
      ],
      hint: {
        fr: 'Pose la division. Tombe-t-elle juste ? Avant ou après la virgule ?',
        es: 'Haz la división. ¿Termina? ¿Antes o después de la coma?',
      },
      explanation: {
        fr: '20/5 = 4 et 18/6 = 3 sont des entiers. 3/2 = 1,5 et 7/10 = 0,7 sont décimaux. 1/3 = 0,333… et 5/3 = 1,666… ne s’arrêtent jamais.',
        es: '20/5 = 4 y 18/6 = 3 son enteros. 3/2 = 1,5 y 7/10 = 0,7 son decimales exactos. 1/3 = 0,333… y 5/3 = 1,666… no terminan nunca.',
      },
    },
    {
      id: 'fois-denominateur',
      kind: 'choice',
      prompt: {
        fr: '7 × ? = 3. Quel nombre faut-il écrire à la place du point d’interrogation ?',
        es: '7 × ? = 3. ¿Qué número hay que escribir en lugar del signo de interrogación?',
      },
      options: [
        { id: 'a', text: '3/7' },
        { id: 'b', text: '7/3' },
        { id: 'c', text: '4' },
        { id: 'd', text: '21' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le nombre cherché est le résultat d’une division. Laquelle ?',
        es: 'El número buscado es el resultado de una división. ¿Cuál?',
      },
      explanation: {
        fr: 'Le nombre qui, multiplié par 7, donne 3 est le quotient de 3 par 7 : 3/7. On vérifie : 7 × 3/7 = 3.',
        es: 'El número que, multiplicado por 7, da 3 es el cociente de 3 entre 7: 3/7. Se comprueba: 7 × 3/7 = 3.',
      },
    },
    {
      id: 'encadrer-entiers',
      kind: 'cloze',
      prompt: {
        fr: 'Encadre la fraction par deux entiers qui se suivent.',
        es: 'Sitúa la fracción entre dos enteros seguidos.',
      },
      text: '{1} < 23/6 < {2}',
      gaps: [
        { id: '1', options: ['2', '3', '4'], answer: 1 },
        { id: '2', options: ['4', '5', '6'], answer: 0 },
      ],
      hint: {
        fr: 'Cherche les deux multiples de 6 qui entourent 23.',
        es: 'Busca los dos múltiplos de 6 que rodean a 23.',
      },
      explanation: {
        fr: '18/6 = 3 et 24/6 = 4. Comme 23 est entre 18 et 24, 23/6 est entre 3 et 4 : 23/6 = 3 + 5/6.',
        es: '18/6 = 3 y 24/6 = 4. Como 23 está entre 18 y 24, 23/6 está entre 3 y 4: 23/6 = 3 + 5/6.',
      },
    },
    {
      id: 'lire-droite',
      kind: 'choice',
      prompt: {
        fr: 'Quelle fraction la flèche montre-t-elle ?',
        es: '¿Qué fracción señala la flecha?',
      },
      visual: {
        kind: 'number-line',
        min: 0,
        max: 3,
        step: 0.2,
        labelEvery: 5,
        marks: [{ value: 2.4 }],
      },
      options: [
        { id: 'a', text: '12/5' },
        { id: 'b', text: '2/5' },
        { id: 'c', text: '12/10' },
        { id: 'd', text: '5/12' },
      ],
      answer: 'a',
      hint: {
        fr: 'En combien de parts chaque unité est-elle coupée ? Compte les graduations depuis 0.',
        es: '¿En cuántas partes está cortada cada unidad? Cuenta las marcas desde 0.',
      },
      explanation: {
        fr: 'Chaque unité est coupée en 5 : une graduation vaut 1/5. La flèche est sur la 12e graduation après 0 : 12/5, soit 2 + 2/5.',
        es: 'Cada unidad está cortada en 5: una marca vale 1/5. La flecha está en la 12.ª marca después de 0: 12/5, es decir, 2 + 2/5.',
      },
    },
    {
      id: 'simplifier-en',
      kind: 'multi',
      prompt: {
        fr: 'Quelles fractions peut-on simplifier en 3/5 ?',
        es: '¿Qué fracciones se pueden simplificar en 3/5?',
      },
      options: [
        { id: 'a', text: '6/10' },
        { id: 'b', text: '9/15' },
        { id: 'c', text: '13/15' },
        { id: 'd', text: '12/20' },
        { id: 'e', text: '8/10' },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Divise le numérateur et le dénominateur par un même nombre et regarde si tu obtiens 3 et 5.',
        es: 'Divide el numerador y el denominador entre un mismo número y mira si obtienes 3 y 5.',
      },
      explanation: {
        fr: '6/10, 9/15 et 12/20 donnent 3/5 quand on divise en haut et en bas par 2, par 3 et par 4. Dans 13/15 on a ajouté 10 aux deux nombres, et 8/10 = 4/5.',
        es: '6/10, 9/15 y 12/20 dan 3/5 cuando se divide arriba y abajo entre 2, entre 3 y entre 4. En 13/15 se sumó 10 a los dos números, y 8/10 = 4/5.',
      },
    },
    {
      id: 'simplifier-au-maximum',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Simplifie 12/16 le plus possible. Écris ta réponse avec une barre oblique, comme 1/2.',
        es: 'Simplifica 12/16 lo más posible. Escribe tu respuesta con una barra, como 1/2.',
      },
      answers: ['3/4', '3 / 4', '3 /4', '3/ 4'],
      hint: {
        fr: 'Cherche le plus grand nombre qui divise à la fois 12 et 16.',
        es: 'Busca el mayor número que divide a la vez a 12 y a 16.',
      },
      explanation: {
        fr: '12 et 16 sont dans la table de 4 : 12 ÷ 4 = 3 et 16 ÷ 4 = 4. Donc 12/16 = 3/4. La fraction 6/8 est égale aussi, mais elle se simplifie encore.',
        es: '12 y 16 están en la tabla del 4: 12 ÷ 4 = 3 y 16 ÷ 4 = 4. Entonces 12/16 = 3/4. La fracción 6/8 también es igual, pero todavía se puede simplificar.',
      },
    },
    {
      id: 'ranger-fractions',
      kind: 'order',
      prompt: {
        fr: 'Range ces fractions de la plus petite à la plus grande.',
        es: 'Ordena estas fracciones de la menor a la mayor.',
      },
      items: [
        { id: 'a', text: '1/4' },
        { id: 'b', text: '3/8' },
        { id: 'c', text: '1/2' },
        { id: 'd', text: '5/8' },
        { id: 'e', text: '3/4' },
      ],
      hint: {
        fr: 'Écris toutes les fractions en huitièmes.',
        es: 'Escribe todas las fracciones en octavos.',
      },
      explanation: {
        fr: 'En huitièmes : 1/4 = 2/8, 1/2 = 4/8 et 3/4 = 6/8. L’ordre est donc 2/8 < 3/8 < 4/8 < 5/8 < 6/8.',
        es: 'En octavos: 1/4 = 2/8, 1/2 = 4/8 y 3/4 = 6/8. El orden es entonces 2/8 < 3/8 < 4/8 < 5/8 < 6/8.',
      },
    },
    {
      id: 'fraction-de-45',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule les 2/5 de 45.',
        es: 'Calcula los 2/5 de 45.',
      },
      answers: ['18'],
      hint: {
        fr: 'Commence par un cinquième de 45.',
        es: 'Empieza por un quinto de 45.',
      },
      explanation: {
        fr: 'Un cinquième de 45 est 45 ÷ 5 = 9. Deux cinquièmes font 2 × 9 = 18.',
        es: 'Un quinto de 45 es 45 ÷ 5 = 9. Dos quintos son 2 × 9 = 18.',
      },
    },
    {
      id: 'somme-sixiemes',
      kind: 'choice',
      prompt: '2/3 + 1/6 = ?',
      options: [
        { id: 'a', text: '5/6' },
        { id: 'b', text: '3/9' },
        { id: 'c', text: '3/6' },
        { id: 'd', text: '2/18' },
      ],
      answer: 'a',
      hint: {
        fr: '6 est un multiple de 3 : écris 2/3 en sixièmes.',
        es: '6 es múltiplo de 3: escribe 2/3 en sextos.',
      },
      explanation: {
        fr: '2/3 = 4/6. Puis 4/6 + 1/6 = 5/6. Additionner les numérateurs et les dénominateurs donnerait 3/9, qui est plus petit que 2/3.',
        es: '2/3 = 4/6. Luego 4/6 + 1/6 = 5/6. Sumar los numeradores y los denominadores daría 3/9, que es menor que 2/3.',
      },
    },
    {
      id: 'probleme-ruban',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Sofía coupe un ruban de 3 m en 4 morceaux de même longueur. Quelle est la longueur d’un morceau ? Donne l’écriture décimale.',
        es: 'Sofía corta una cinta de 3 m en 4 pedazos de la misma longitud. ¿Cuánto mide un pedazo? Da la escritura decimal.',
      },
      answers: ['0,75'],
      suffix: 'm',
      hint: {
        fr: 'Quelle division faut-il poser ? Le plus petit nombre peut être celui qu’on partage.',
        es: '¿Qué división hay que hacer? El número más pequeño puede ser el que se reparte.',
      },
      explanation: {
        fr: '3 ÷ 4 = 0,75. Chaque morceau mesure 0,75 m, c’est-à-dire 3/4 de mètre, ou 75 cm.',
        es: '3 ÷ 4 = 0,75. Cada pedazo mide 0,75 m, es decir, 3/4 de metro, o 75 cm.',
      },
    },
    {
      id: 'probleme-potager',
      kind: 'choice',
      prompt: {
        fr: 'Dans un potager de 240 m², les 3/8 sont plantés de maïs et 1/4 de haricots. Quelle aire reste-t-il pour les autres légumes ?',
        es: 'En una huerta de 240 m², los 3/8 están sembrados de maíz y 1/4 de frijoles. ¿Qué área queda para las otras verduras?',
      },
      options: [
        { id: 'a', text: '90 m²' },
        { id: 'b', text: '150 m²' },
        { id: 'c', text: '60 m²' },
        { id: 'd', text: '30 m²' },
      ],
      answer: 'a',
      hint: {
        fr: 'Additionne d’abord les deux fractions plantées. Le potager entier, c’est 8/8.',
        es: 'Suma primero las dos fracciones sembradas. La huerta entera son 8/8.',
      },
      explanation: {
        fr: '3/8 + 1/4 = 3/8 + 2/8 = 5/8 du potager sont plantés. Il reste 3/8. Un huitième de 240 m² fait 30 m², donc 3/8 font 90 m².',
        es: '3/8 + 1/4 = 3/8 + 2/8 = 5/8 de la huerta están sembrados. Quedan 3/8. Un octavo de 240 m² son 30 m², así que 3/8 son 90 m².',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-partage',
      kind: 'choice',
      prompt: {
        fr: 'On verse 5 litres de lait dans 8 pichets identiques, tous remplis de la même façon. Quelle quantité contient chaque pichet ?',
        es: 'Se echan 5 litros de leche en 8 jarras idénticas, todas llenas de la misma manera. ¿Qué cantidad contiene cada jarra?',
      },
      options: [
        { id: 'a', text: { fr: '5/8 de litre', es: '5/8 de litro' } },
        { id: 'b', text: { fr: '8/5 de litre', es: '8/5 de litro' } },
        { id: 'c', text: { fr: '3 litres', es: '3 litros' } },
        { id: 'd', text: { fr: '1/8 de litre', es: '1/8 de litro' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'On partage 5 litres en 8 : 5 ÷ 8 = 5/8 de litre. C’est moins d’un litre, ce qui est normal avec 5 litres pour 8 pichets.',
        es: 'Se reparten 5 litros entre 8: 5 ÷ 8 = 5/8 de litro. Es menos de un litro, lo cual es normal con 5 litros para 8 jarras.',
      },
    },
    {
      id: 'quiz-ecriture-decimale',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Écris 7/5 sous forme décimale.',
        es: 'Escribe 7/5 en forma decimal.',
      },
      answers: ['1,4'],
      explanation: {
        fr: '7/5 = 7 ÷ 5 = 1,4. On peut aussi voir 7/5 = 1 + 2/5 et 2/5 = 0,4.',
        es: '7/5 = 7 ÷ 5 = 1,4. También se puede ver 7/5 = 1 + 2/5 y 2/5 = 0,4.',
      },
    },
    {
      id: 'quiz-non-decimal',
      kind: 'truefalse',
      prompt: {
        fr: 'Le quotient 5/3 est un nombre décimal.',
        es: 'El cociente 5/3 es un decimal exacto.',
      },
      answer: false,
      explanation: {
        fr: 'Faux : 5 ÷ 3 = 1,666… La division ne s’arrête jamais, donc 5/3 n’est pas un nombre décimal. La fraction est sa seule écriture exacte.',
        es: 'Falso: 5 ÷ 3 = 1,666… La división no termina nunca, así que 5/3 no es un decimal exacto. La fracción es su única escritura exacta.',
      },
    },
    {
      id: 'quiz-droite',
      kind: 'choice',
      prompt: {
        fr: 'Quelle fraction la flèche montre-t-elle ?',
        es: '¿Qué fracción señala la flecha?',
      },
      visual: {
        kind: 'number-line',
        min: 0,
        max: 3,
        step: 0.25,
        labelEvery: 4,
        marks: [{ value: 2.25 }],
      },
      options: [
        { id: 'a', text: '9/4' },
        { id: 'b', text: '5/4' },
        { id: 'c', text: '9/8' },
        { id: 'd', text: '4/9' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Chaque unité est coupée en 4. La flèche est sur la 9e graduation après 0 : 9/4, soit 2 + 1/4 ou 2,25.',
        es: 'Cada unidad está cortada en 4. La flecha está en la 9.ª marca después de 0: 9/4, es decir, 2 + 1/4 o 2,25.',
      },
    },
    {
      id: 'quiz-simplifier',
      kind: 'choice',
      prompt: {
        fr: 'Simplifie 20/30 le plus possible.',
        es: 'Simplifica 20/30 lo más posible.',
      },
      options: [
        { id: 'a', text: '2/3' },
        { id: 'b', text: '10/15' },
        { id: 'c', text: '4/6' },
        { id: 'd', text: '10/20' },
      ],
      answer: 'a',
      explanation: {
        fr: '20 et 30 sont dans la table de 10 : 20/30 = 2/3. Les fractions 10/15 et 4/6 sont égales à 20/30, mais se simplifient encore. 10/20 vaut 1/2.',
        es: '20 y 30 están en la tabla del 10: 20/30 = 2/3. Las fracciones 10/15 y 4/6 son iguales a 20/30, pero todavía se pueden simplificar. 10/20 vale 1/2.',
      },
    },
    {
      id: 'quiz-comparer',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon signe.',
        es: 'Elige el signo correcto.',
      },
      text: '2/3 {1} 5/9     3/4 {2} 7/8     6/10 {3} 3/5',
      gaps: [
        { id: '1', options: ['<', '=', '>'], answer: 2 },
        { id: '2', options: ['<', '=', '>'], answer: 0 },
        { id: '3', options: ['<', '=', '>'], answer: 1 },
      ],
      explanation: {
        fr: '2/3 = 6/9, et 6/9 > 5/9. 3/4 = 6/8, et 6/8 < 7/8. Enfin 6/10 se simplifie par 2 : 6/10 = 3/5.',
        es: '2/3 = 6/9, y 6/9 > 5/9. 3/4 = 6/8, y 6/8 < 7/8. Por último, 6/10 se simplifica entre 2: 6/10 = 3/5.',
      },
    },
    {
      id: 'quiz-sac-de-riz',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un sac de riz pèse 12 kg. Quelle est la masse des 3/4 du sac ?',
        es: 'Un saco de arroz pesa 12 kg. ¿Cuál es la masa de los 3/4 del saco?',
      },
      answers: ['9'],
      suffix: 'kg',
      explanation: {
        fr: 'Le quart de 12 kg est 12 ÷ 4 = 3 kg. Trois quarts font 3 × 3 = 9 kg.',
        es: 'La cuarta parte de 12 kg es 12 ÷ 4 = 3 kg. Tres cuartos son 3 × 3 = 9 kg.',
      },
    },
    {
      id: 'quiz-somme',
      kind: 'choice',
      prompt: '1/2 + 3/10 = ?',
      options: [
        { id: 'a', text: '4/5' },
        { id: 'b', text: '4/12' },
        { id: 'c', text: '4/10' },
        { id: 'd', text: '3/20' },
      ],
      answer: 'a',
      explanation: {
        fr: '1/2 = 5/10. Puis 5/10 + 3/10 = 8/10, qui se simplifie en 4/5.',
        es: '1/2 = 5/10. Luego 5/10 + 3/10 = 8/10, que se simplifica en 4/5.',
      },
    },
  ],
  flashcards: [
    {
      id: 'sens-quotient',
      front: {
        fr: 'Que veut dire 3/4 quand on parle de division ?',
        es: '¿Qué quiere decir 3/4 cuando se habla de división?',
      },
      back: {
        fr: '3/4 est le quotient de 3 par 4 : 3 ÷ 4 = 0,75.',
        es: '3/4 es el cociente de 3 entre 4: 3 ÷ 4 = 0,75.',
      },
    },
    {
      id: 'quarts-decimaux',
      front: {
        fr: 'Écris 1/4, 1/2 et 3/4 avec une virgule.',
        es: 'Escribe 1/4, 1/2 y 3/4 con coma.',
      },
      back: '0,25 ; 0,5 ; 0,75',
    },
    {
      id: 'fois-denominateur',
      front: '5 × 3/5 = ?',
      back: {
        fr: '3. Multiplier un quotient par son dénominateur redonne le numérateur.',
        es: '3. Multiplicar un cociente por su denominador devuelve el numerador.',
      },
    },
    {
      id: 'quotient-sans-fin',
      front: {
        fr: 'Donne une fraction dont le quotient n’est pas un nombre décimal.',
        es: 'Da una fracción cuyo cociente no sea un decimal exacto.',
      },
      back: {
        fr: '1/3 ou 2/3 : la division ne s’arrête jamais (0,333… ; 0,666…).',
        es: '1/3 o 2/3: la división no termina nunca (0,333…; 0,666…).',
      },
    },
    {
      id: 'simplifier',
      front: {
        fr: 'Comment simplifie-t-on une fraction ?',
        es: '¿Cómo se simplifica una fracción?',
      },
      back: {
        fr: 'On divise le numérateur et le dénominateur par un même nombre : 8/12 = 2/3.',
        es: 'Se dividen el numerador y el denominador entre un mismo número: 8/12 = 2/3.',
      },
    },
    {
      id: 'fraction-de-quantite',
      front: {
        fr: 'Comment calcules-tu les 2/3 de 60 ?',
        es: '¿Cómo calculas los 2/3 de 60?',
      },
      back: {
        fr: '60 ÷ 3 = 20, puis 2 × 20 = 40.',
        es: '60 ÷ 3 = 20, luego 2 × 20 = 40.',
      },
    },
    {
      id: 'somme-demi-quart',
      front: '1/2 + 1/4 = ?',
      back: {
        fr: '3/4, car 1/2 = 2/4.',
        es: '3/4, porque 1/2 = 2/4.',
      },
    },
  ],
}
