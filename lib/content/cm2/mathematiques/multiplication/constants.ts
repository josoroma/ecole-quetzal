import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_MULTIPLICATION: Lesson = {
  slug: 'multiplication',
  title: {
    fr: 'Poser une multiplication et placer la virgule',
    es: 'Multiplicar en columnas y colocar la coma',
  },
  summary: {
    fr: 'Tu vas multiplier par 10, 100 et 1 000 de tête, poser la multiplication de deux nombres entiers, puis multiplier un nombre décimal par un entier.',
    es: 'Vas a multiplicar mentalmente por 10, 100 y 1 000, multiplicar dos números enteros en columnas y luego multiplicar un número decimal por un entero.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais multiplier un nombre entier ou décimal par 10, 100 ou 1 000.',
      es: 'Sé multiplicar un número entero o decimal por 10, 100 o 1 000.',
    },
    {
      fr: 'Je sais poser la multiplication d’un nombre entier par un nombre à deux ou trois chiffres.',
      es: 'Sé multiplicar en columnas un número entero por un número de dos o tres cifras.',
    },
    {
      fr: 'Je sais multiplier un nombre décimal par un nombre entier et placer la virgule du produit.',
      es: 'Sé multiplicar un número decimal por un número entero y colocar la coma del producto.',
    },
    {
      fr: 'Je sais vérifier un produit avec un ordre de grandeur.',
      es: 'Sé comprobar un producto con un orden de magnitud.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'fois-dix',
      title: {
        fr: 'Multiplier par 10, 100 ou 1 000',
        es: 'Multiplicar por 10, 100 o 1 000',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un cahier coûte 2,35 €. L’école en commande 10 : elle paie 10 fois 2,35 €.\n\nQuand tu multiplies un nombre par 10, chaque chiffre vaut 10 fois plus : il glisse d’un rang vers la gauche. Les 2 unités deviennent 2 dizaines, les 3 dixièmes deviennent 3 unités, les 5 centièmes deviennent 5 dixièmes. Donc 2,35 × 10 = 23,5.',
            es: 'Un cuaderno cuesta 2,35 €. La escuela pide 10: paga 10 veces 2,35 €.\n\nCuando multiplicas un número por 10, cada cifra vale 10 veces más: se desliza una posición hacia la izquierda. Las 2 unidades se convierten en 2 decenas, los 3 décimos en 3 unidades y los 5 centésimos en 5 décimos. Entonces 2,35 × 10 = 23,5.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les chiffres glissent vers la gauche',
            es: 'Las cifras se deslizan hacia la izquierda',
          },
          visual: {
            kind: 'table',
            headers: [
              ' ',
              { fr: 'centaines', es: 'centenas' },
              { fr: 'dizaines', es: 'decenas' },
              { fr: 'unités', es: 'unidades' },
              { fr: 'dixièmes', es: 'décimos' },
              { fr: 'centièmes', es: 'centésimos' },
            ],
            rows: [
              ['2,35', ' ', ' ', '2,', '3', '5'],
              ['× 10', ' ', '2', '3,', '5', ' '],
              ['× 100', '2', '3', '5', ' ', ' '],
            ],
          },
          caption: {
            fr: 'Multiplier par 10 : un rang vers la gauche. Par 100 : deux rangs. Par 1 000 : trois rangs.',
            es: 'Multiplicar por 10: una posición hacia la izquierda. Por 100: dos posiciones. Por 1 000: tres posiciones.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'En regardant la virgule', es: 'Mirando la coma' },
          body: {
            fr: 'Tu peux aussi suivre la virgule : elle se déplace de 1, 2 ou 3 rangs vers la droite. Quand il n’y a plus de chiffre, tu écris un zéro : 4,2 × 100 = 420.',
            es: 'También puedes seguir la coma: se mueve 1, 2 o 3 posiciones hacia la derecha. Cuando ya no hay cifra, escribes un cero: 4,2 × 100 = 420.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: '« Ajouter un zéro » ne marche qu’avec les nombres entiers : 23 × 10 = 230. Avec un nombre décimal, cela ne change rien : 2,350 est le même nombre que 2,35.',
            es: '«Agregar un cero» solo funciona con los números enteros: 23 × 10 = 230. Con un número decimal no cambia nada: 2,350 es el mismo número que 2,35.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Entraîne-toi de tête', es: 'Practica mentalmente' },
          lab: { id: 'mental-math', skill: 'fois-10-100-1000' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fois-cent',
            kind: 'choice',
            prompt: '3,7 × 100 = ?',
            options: [
              { id: 'a', text: '3,700' },
              { id: 'b', text: '37' },
              { id: 'c', text: '370' },
              { id: 'd', text: '3 700' },
            ],
            answer: 'c',
            hint: {
              fr: 'Chaque chiffre glisse de deux rangs vers la gauche.',
              es: 'Cada cifra se desliza dos posiciones hacia la izquierda.',
            },
            explanation: {
              fr: 'Les 3 unités deviennent 3 centaines et les 7 dixièmes deviennent 7 dizaines. Il n’y a pas d’unité, on écrit un zéro : 370.',
              es: 'Las 3 unidades se convierten en 3 centenas y los 7 décimos en 7 decenas. No hay unidades, se escribe un cero: 370.',
            },
          },
        },
      ],
    },
    {
      id: 'deux-chiffres',
      title: {
        fr: 'Multiplier par un nombre à deux chiffres',
        es: 'Multiplicar por un número de dos cifras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une salle de spectacle a 23 rangées de 47 sièges. Pour compter les sièges, tu calcules 47 × 23.\n\n23, c’est 20 + 3. Tu comptes d’abord 3 rangées, puis 20 rangées, et tu additionnes. Dans la multiplication posée, chaque chiffre de 23 donne une ligne de calcul.',
            es: 'Un teatro tiene 23 filas de 47 asientos. Para contar los asientos, calculas 47 × 23.\n\n23 es 20 + 3. Cuentas primero 3 filas, luego 20 filas, y sumas. En la multiplicación en columnas, cada cifra de 23 da una línea de cálculo.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 47 × 23', es: 'Calcular 47 × 23' },
          steps: [
            {
              text: {
                fr: 'Écris 47, puis 23 en dessous, unités sous unités.',
                es: 'Escribe 47 y debajo 23, unidades debajo de unidades.',
              },
            },
            {
              text: {
                fr: 'Première ligne, 47 × 3. 3 × 7 = 21 : tu écris 1 et tu retiens 2. 3 × 4 = 12, plus 2 de retenue : 14. La ligne vaut **141**.',
                es: 'Primera línea, 47 × 3. 3 × 7 = 21: escribes 1 y llevas 2. 3 × 4 = 12, más 2 que llevabas: 14. La línea vale **141**.',
              },
            },
            {
              text: {
                fr: 'Deuxième ligne, 47 × 20. Tu écris d’abord un zéro sous les unités, puis tu calcules 47 × 2 = 94. La ligne vaut **940**.',
                es: 'Segunda línea, 47 × 20. Escribes primero un cero debajo de las unidades y luego calculas 47 × 2 = 94. La línea vale **940**.',
              },
            },
            {
              text: {
                fr: 'Tu additionnes les deux lignes : 141 + 940 = **1 081**. La salle a 1 081 sièges.',
                es: 'Sumas las dos líneas: 141 + 940 = **1 081**. El teatro tiene 1 081 asientos.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'milliers', es: 'unidades de mil' },
                  { fr: 'centaines', es: 'centenas' },
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                ],
                rows: [
                  [' ', ' ', ' ', '4', '7'],
                  ['×', ' ', ' ', '2', '3'],
                  ['47 × 3', ' ', '1', '4', '1'],
                  ['47 × 20', ' ', '9', '4', '0'],
                  [{ fr: 'somme', es: 'suma' }, '1', '0', '8', '1'],
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'Le 2 de 23 vaut 2 dizaines. La deuxième ligne calcule donc 47 × 20. Si tu oublies le zéro, tu calcules 47 × 2 et tu trouves 141 + 94 = 235 : beaucoup trop peu pour 23 rangées.',
            es: 'El 2 de 23 vale 2 decenas. La segunda línea calcula entonces 47 × 20. Si olvidas el cero, calculas 47 × 2 y obtienes 141 + 94 = 235: muy poco para 23 filas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Pose une multiplication',
            es: 'Resuelve una multiplicación en columnas',
          },
          lab: {
            id: 'column-operation',
            operation: 'multiplication',
            a: 36,
            b: 24,
          },
          caption: {
            fr: 'Une ligne pour le 4, une ligne pour le 2, puis la somme.',
            es: 'Una línea para el 4, una línea para el 2 y luego la suma.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-deuxieme-ligne',
            kind: 'choice',
            prompt: {
              fr: 'Dans la multiplication posée 58 × 34, que calcule la deuxième ligne ?',
              es: 'En la multiplicación en columnas 58 × 34, ¿qué calcula la segunda línea?',
            },
            options: [
              { id: 'a', text: '58 × 3' },
              { id: 'b', text: '58 × 30' },
              { id: 'c', text: '58 × 4' },
              { id: 'd', text: '50 × 34' },
            ],
            answer: 'b',
            hint: {
              fr: 'Que vaut le 3 dans 34 ?',
              es: '¿Cuánto vale el 3 en 34?',
            },
            explanation: {
              fr: 'Le 3 de 34 vaut 3 dizaines. La deuxième ligne calcule 58 × 30 : elle commence par un zéro.',
              es: 'El 3 de 34 vale 3 decenas. La segunda línea calcula 58 × 30: empieza con un cero.',
            },
          },
        },
      ],
    },
    {
      id: 'trois-chiffres',
      title: {
        fr: 'Multiplier par un nombre à trois chiffres',
        es: 'Multiplicar por un número de tres cifras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avec un nombre à trois chiffres, la méthode ne change pas : il y a une ligne de plus. Pour 312 × 124, tu calcules 312 × 4, puis 312 × 20, puis 312 × 100.\n\nLa ligne des dizaines commence par un zéro. La ligne des centaines commence par deux zéros, car multiplier par 100 fait glisser les chiffres de deux rangs.',
            es: 'Con un número de tres cifras, el método no cambia: hay una línea más. Para 312 × 124, calculas 312 × 4, luego 312 × 20 y luego 312 × 100.\n\nLa línea de las decenas empieza con un cero. La línea de las centenas empieza con dos ceros, porque multiplicar por 100 desliza las cifras dos posiciones.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les trois lignes de 312 × 124',
            es: 'Las tres líneas de 312 × 124',
          },
          visual: {
            kind: 'table',
            headers: [
              ' ',
              { fr: 'dizaines de mille', es: 'decenas de mil' },
              { fr: 'milliers', es: 'unidades de mil' },
              { fr: 'centaines', es: 'centenas' },
              { fr: 'dizaines', es: 'decenas' },
              { fr: 'unités', es: 'unidades' },
            ],
            rows: [
              ['312 × 4', ' ', '1', '2', '4', '8'],
              ['312 × 20', ' ', '6', '2', '4', '0'],
              ['312 × 100', '3', '1', '2', '0', '0'],
              [{ fr: 'somme', es: 'suma' }, '3', '8', '6', '8', '8'],
            ],
          },
          caption: '1 248 + 6 240 + 31 200 = 38 688',
        },
        {
          kind: 'lab',
          title: { fr: 'À toi : trois lignes', es: 'Tu turno: tres líneas' },
          lab: {
            id: 'column-operation',
            operation: 'multiplication',
            a: 213,
            b: 132,
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-zeros-centaines',
            kind: 'choice',
            prompt: {
              fr: 'Dans la multiplication posée 425 × 316, par combien de zéros commence la ligne du 3 ?',
              es: 'En la multiplicación en columnas 425 × 316, ¿con cuántos ceros empieza la línea del 3?',
            },
            options: [
              { id: 'aucun', text: { fr: 'aucun', es: 'ninguno' } },
              { id: 'un', text: { fr: 'un', es: 'uno' } },
              { id: 'deux', text: { fr: 'deux', es: 'dos' } },
              { id: 'trois', text: { fr: 'trois', es: 'tres' } },
            ],
            answer: 'deux',
            hint: {
              fr: 'Que vaut le 3 dans 316 ?',
              es: '¿Cuánto vale el 3 en 316?',
            },
            explanation: {
              fr: 'Le 3 vaut 3 centaines : la ligne calcule 425 × 300. Elle commence par deux zéros.',
              es: 'El 3 vale 3 centenas: la línea calcula 425 × 300. Empieza con dos ceros.',
            },
          },
        },
      ],
    },
    {
      id: 'decimal-par-entier',
      title: {
        fr: 'Multiplier un nombre décimal par un entier',
        es: 'Multiplicar un número decimal por un entero',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Thabo achète 12 mètres de ruban à 3,45 € le mètre. Il paie 3,45 × 12.\n\n3,45 €, c’est 345 centimes. Tu peux donc calculer en centimes, sans virgule : 345 × 12 = 4 140 centimes. Puis tu reviens aux euros : 4 140 centimes font 41,40 €.',
            es: 'Thabo compra 12 metros de cinta a 3,45 € el metro. Paga 3,45 × 12.\n\n3,45 € son 345 céntimos. Entonces puedes calcular en céntimos, sin coma: 345 × 12 = 4 140 céntimos. Luego vuelves a los euros: 4 140 céntimos son 41,40 €.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 3,45 × 12', es: 'Calcular 3,45 × 12' },
          steps: [
            {
              text: {
                fr: 'Encadre le résultat : 3 × 12 = 36 et 4 × 12 = 48. Le produit sera entre 36 et 48.',
                es: 'Acota el resultado: 3 × 12 = 36 y 4 × 12 = 48. El producto estará entre 36 y 48.',
              },
            },
            {
              text: {
                fr: 'Calcule sans la virgule : 345 × 12. Première ligne : 345 × 2 = 690. Deuxième ligne : 345 × 10 = 3 450. Somme : 4 140.',
                es: 'Calcula sin la coma: 345 × 12. Primera línea: 345 × 2 = 690. Segunda línea: 345 × 10 = 3 450. Suma: 4 140.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'milliers', es: 'unidades de mil' },
                  { fr: 'centaines', es: 'centenas' },
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                ],
                rows: [
                  ['345 × 2', ' ', '6', '9', '0'],
                  ['345 × 10', '3', '4', '5', '0'],
                  [{ fr: 'somme', es: 'suma' }, '4', '1', '4', '0'],
                ],
              },
            },
            {
              text: {
                fr: '3,45 a deux chiffres après la virgule : ce sont des centièmes. Le produit compte aussi des centièmes. Tu places la virgule pour avoir deux chiffres après elle : **41,40**.',
                es: '3,45 tiene dos cifras después de la coma: son centésimos. El producto también cuenta centésimos. Colocas la coma para tener dos cifras después de ella: **41,40**.',
              },
            },
            {
              text: {
                fr: '41,40 est bien entre 36 et 48. Thabo paie 41,40 €.',
                es: '41,40 está entre 36 y 48. Thabo paga 41,40 €.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'La règle', es: 'La regla' },
          body: {
            fr: 'Le produit a autant de chiffres après la virgule que le nombre décimal. Compte-les en partant de la droite.',
            es: 'El producto tiene tantas cifras después de la coma como el número decimal. Cuéntalas empezando por la derecha.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place la virgule du produit',
            es: 'Coloca la coma del producto',
          },
          lab: {
            id: 'column-operation',
            operation: 'multiplication',
            a: 2.25,
            b: 14,
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Et deux nombres décimaux ?',
            es: '¿Y dos números decimales?',
          },
          body: {
            fr: 'Multiplier deux nombres décimaux, comme 2,5 × 1,2, est au programme de la sixième.',
            es: 'Multiplicar dos números decimales, como 2,5 × 1,2, se aprende en la *sixième* (primer año de colegio).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-virgule',
            kind: 'choice',
            prompt: {
              fr: 'On sait que 126 × 7 = 882. Combien vaut 1,26 × 7 ?',
              es: 'Se sabe que 126 × 7 = 882. ¿Cuánto vale 1,26 × 7?',
            },
            options: [
              { id: 'a', text: '88,2' },
              { id: 'b', text: '8,82' },
              { id: 'c', text: '882' },
              { id: 'd', text: '0,882' },
            ],
            answer: 'b',
            hint: {
              fr: 'Combien de chiffres 1,26 a-t-il après la virgule ?',
              es: '¿Cuántas cifras tiene 1,26 después de la coma?',
            },
            explanation: {
              fr: '1,26 a deux chiffres après la virgule, le produit aussi : 8,82. C’est cohérent : 1,26 est proche de 1, et 1 × 7 = 7.',
              es: '1,26 tiene dos cifras después de la coma y el producto también: 8,82. Es coherente: 1,26 está cerca de 1, y 1 × 7 = 7.',
            },
          },
        },
      ],
    },
    {
      id: 'ordre-de-grandeur',
      title: {
        fr: 'Vérifier avec un ordre de grandeur',
        es: 'Comprobar con un orden de magnitud',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une retenue mal comptée ou un zéro oublié change beaucoup le résultat. Pour repérer l’erreur, arrondis chaque nombre et calcule de tête.\n\n47 × 23 est proche de 50 × 20. Pour 50 × 20, tu calcules 5 × 2 = 10, puis tu écris les deux zéros : 1 000. Le résultat exact, 1 081, est proche de 1 000.',
            es: 'Una llevada mal contada o un cero olvidado cambia mucho el resultado. Para descubrir el error, redondea cada número y calcula mentalmente.\n\n47 × 23 está cerca de 50 × 20. Para 50 × 20, calculas 5 × 2 = 10 y luego escribes los dos ceros: 1 000. El resultado exacto, 1 081, está cerca de 1 000.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois produits et leur ordre de grandeur',
            es: 'Tres productos y su orden de magnitud',
          },
          headers: [
            { fr: 'Calcul', es: 'Cálculo' },
            { fr: 'Ordre de grandeur', es: 'Orden de magnitud' },
            { fr: 'Résultat exact', es: 'Resultado exacto' },
          ],
          rows: [
            ['47 × 23', '50 × 20 = 1 000', '1 081'],
            ['312 × 124', '300 × 100 = 30 000', '38 688'],
            ['3,45 × 12', '3 × 12 = 36', '41,4'],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-de-grandeur',
            kind: 'choice',
            prompt: {
              fr: 'Sans poser l’opération, trouve le résultat de 68 × 32.',
              es: 'Sin escribir la operación, encuentra el resultado de 68 × 32.',
            },
            options: [
              { id: 'a', text: '340' },
              { id: 'b', text: '2 176' },
              { id: 'c', text: '21 760' },
              { id: 'd', text: '217,6' },
            ],
            answer: 'b',
            hint: {
              fr: 'Arrondis les deux nombres à la dizaine et calcule de tête.',
              es: 'Redondea los dos números a la decena y calcula mentalmente.',
            },
            explanation: {
              fr: '68 × 32 ≈ 70 × 30 = 2 100. Seul 2 176 est proche de 2 100. On trouve 340 quand on oublie le zéro de la deuxième ligne.',
              es: '68 × 32 ≈ 70 × 30 = 2 100. Solo 2 176 está cerca de 2 100. Se obtiene 340 cuando se olvida el cero de la segunda línea.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Multiplier par 10, 100 ou 1 000 fait glisser chaque chiffre de 1, 2 ou 3 rangs vers la gauche : 2,35 × 10 = 23,5.',
      es: 'Multiplicar por 10, 100 o 1 000 desliza cada cifra 1, 2 o 3 posiciones hacia la izquierda: 2,35 × 10 = 23,5.',
    },
    {
      fr: 'Dans une multiplication posée, chaque chiffre du second nombre donne une ligne. La ligne des dizaines commence par **un zéro**, celle des centaines par deux.',
      es: 'En una multiplicación en columnas, cada cifra del segundo número da una línea. La línea de las decenas empieza con **un cero** y la de las centenas con dos.',
    },
    {
      fr: 'Pour multiplier un décimal par un entier, on calcule sans la virgule, puis on la replace : le produit a **autant de chiffres après la virgule** que le nombre décimal.',
      es: 'Para multiplicar un decimal por un entero, se calcula sin la coma y luego se vuelve a colocar: el producto tiene **tantas cifras después de la coma** como el número decimal.',
    },
    {
      fr: 'Un ordre de grandeur, comme 50 × 20 pour 47 × 23, permet de repérer un zéro oublié ou une virgule mal placée.',
      es: 'Un orden de magnitud, como 50 × 20 para 47 × 23, permite descubrir un cero olvidado o una coma mal colocada.',
    },
  ],
  terms: [
    {
      term: { fr: 'facteur', es: 'facteur (factor)' },
      definition: {
        fr: 'Chacun des nombres que l’on multiplie. Dans 47 × 23, les facteurs sont 47 et 23.',
        es: 'Cada uno de los números que se multiplican. En 47 × 23, los factores son 47 y 23.',
      },
    },
    {
      term: { fr: 'produit', es: 'produit (producto)' },
      definition: {
        fr: 'Le résultat d’une multiplication.',
        es: 'El resultado de una multiplicación.',
      },
    },
    {
      term: { fr: 'rang', es: 'rang (posición)' },
      definition: {
        fr: 'La place d’un chiffre dans le nombre : centaines, dizaines, unités, dixièmes.',
        es: 'El lugar de una cifra en el número: centenas, decenas, unidades, décimos.',
      },
    },
    {
      term: {
        fr: 'ordre de grandeur',
        es: 'ordre de grandeur (orden de magnitud)',
      },
      definition: {
        fr: 'Un résultat approché, calculé de tête avec des nombres arrondis.',
        es: 'Un resultado aproximado, calculado mentalmente con números redondeados.',
      },
    },
  ],
  practice: [
    {
      id: 'fois-dix-relier',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque calcul à son résultat.',
        es: 'Une cada cálculo con su resultado.',
      },
      pairs: [
        { id: 'a', left: '4,7 × 10', right: '47' },
        { id: 'b', left: '4,7 × 100', right: '470' },
        { id: 'c', left: '0,47 × 10', right: '4,7' },
        { id: 'd', left: '4,7 × 1 000', right: '4 700' },
      ],
      hint: {
        fr: 'Compte de combien de rangs chaque chiffre glisse vers la gauche.',
        es: 'Cuenta cuántas posiciones se desliza cada cifra hacia la izquierda.',
      },
      explanation: {
        fr: 'Un rang pour × 10, deux rangs pour × 100, trois rangs pour × 1 000. Les rangs vides se remplissent avec des zéros.',
        es: 'Una posición para × 10, dos para × 100, tres para × 1 000. Las posiciones vacías se llenan con ceros.',
      },
    },
    {
      id: 'fois-cent',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 0,85 × 100.', es: 'Calcula 0,85 × 100.' },
      answers: ['85'],
      hint: {
        fr: 'Les 8 dixièmes glissent de deux rangs vers la gauche. Que deviennent-ils ?',
        es: 'Los 8 décimos se deslizan dos posiciones hacia la izquierda. ¿En qué se convierten?',
      },
      explanation: {
        fr: 'Les 8 dixièmes deviennent 8 dizaines et les 5 centièmes deviennent 5 unités : 85.',
        es: 'Los 8 décimos se convierten en 8 decenas y los 5 centésimos en 5 unidades: 85.',
      },
    },
    {
      id: 'facteur-manquant',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le nombre qui manque dans chaque égalité.',
        es: 'Elige el número que falta en cada igualdad.',
      },
      text: '3,2 × {1} = 320     0,75 × {2} = 7,5     {3} × 1 000 = 1 400',
      gaps: [
        { id: '1', options: ['10', '100', '1 000'], answer: 1 },
        { id: '2', options: ['10', '100', '1 000'], answer: 0 },
        { id: '3', options: ['0,14', '1,4', '14'], answer: 1 },
      ],
      hint: {
        fr: 'Compare la place d’un même chiffre avant et après la multiplication.',
        es: 'Compara el lugar de una misma cifra antes y después de la multiplicación.',
      },
      explanation: {
        fr: 'De 3,2 à 320, le 3 passe des unités aux centaines : × 100. De 0,75 à 7,5, un seul rang : × 10. Enfin 1,4 × 1 000 = 1 400.',
        es: 'De 3,2 a 320, el 3 pasa de las unidades a las centenas: × 100. De 0,75 a 7,5, una sola posición: × 10. Por último, 1,4 × 1 000 = 1 400.',
      },
    },
    {
      id: 'fois-quarante',
      kind: 'truefalse',
      prompt: {
        fr: 'Pour calculer 52 × 40, on peut calculer 52 × 4, puis multiplier le résultat par 10.',
        es: 'Para calcular 52 × 40, se puede calcular 52 × 4 y luego multiplicar el resultado por 10.',
      },
      answer: true,
      hint: {
        fr: '40, c’est 4 dizaines : 4 × 10.',
        es: '40 son 4 decenas: 4 × 10.',
      },
      explanation: {
        fr: 'Vrai. 40 = 4 × 10, donc 52 × 40 = 52 × 4 × 10 = 208 × 10 = 2 080. C’est pour cela que la ligne des dizaines commence par un zéro.',
        es: 'Verdadero. 40 = 4 × 10, entonces 52 × 40 = 52 × 4 × 10 = 208 × 10 = 2 080. Por eso la línea de las decenas empieza con un cero.',
      },
    },
    {
      id: 'etapes',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes du calcul posé de 26 × 34.',
        es: 'Ordena los pasos del cálculo en columnas de 26 × 34.',
      },
      items: [
        {
          id: 'unites',
          text: {
            fr: 'Calculer 26 × 4 sur la première ligne.',
            es: 'Calcular 26 × 4 en la primera línea.',
          },
        },
        {
          id: 'zero',
          text: {
            fr: 'Écrire un zéro sous les unités sur la deuxième ligne.',
            es: 'Escribir un cero debajo de las unidades en la segunda línea.',
          },
        },
        {
          id: 'dizaines',
          text: {
            fr: 'Calculer 26 × 3 à la suite de ce zéro.',
            es: 'Calcular 26 × 3 a continuación de ese cero.',
          },
        },
        {
          id: 'somme',
          text: {
            fr: 'Additionner les deux lignes.',
            es: 'Sumar las dos líneas.',
          },
        },
      ],
      hint: {
        fr: 'On commence par le chiffre des unités de 34.',
        es: 'Se empieza por la cifra de las unidades de 34.',
      },
      explanation: {
        fr: '26 × 4 = 104, puis 26 × 30 = 780 grâce au zéro, et enfin 104 + 780 = 884.',
        es: '26 × 4 = 104, luego 26 × 30 = 780 gracias al cero y, por último, 104 + 780 = 884.',
      },
    },
    {
      id: 'deux-chiffres',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pose et calcule 53 × 27.',
        es: 'Calcula 53 × 27 en columnas.',
      },
      answers: ['1431'],
      hint: {
        fr: 'Deux lignes : 53 × 7, puis 53 × 20. Un ordre de grandeur : 50 × 30.',
        es: 'Dos líneas: 53 × 7 y luego 53 × 20. Un orden de magnitud: 50 × 30.',
      },
      explanation: {
        fr: '53 × 7 = 371 et 53 × 20 = 1 060. Somme : 371 + 1 060 = 1 431.',
        es: '53 × 7 = 371 y 53 × 20 = 1 060. Suma: 371 + 1 060 = 1 431.',
      },
    },
    {
      id: 'trois-chiffres',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pose et calcule 214 × 123.',
        es: 'Calcula 214 × 123 en columnas.',
      },
      answers: ['26322'],
      hint: {
        fr: 'Trois lignes : 214 × 3, 214 × 20 et 214 × 100.',
        es: 'Tres líneas: 214 × 3, 214 × 20 y 214 × 100.',
      },
      explanation: {
        fr: '214 × 3 = 642, 214 × 20 = 4 280 et 214 × 100 = 21 400. Somme : 26 322.',
        es: '214 × 3 = 642, 214 × 20 = 4 280 y 214 × 100 = 21 400. Suma: 26 322.',
      },
    },
    {
      id: 'virgule-produit',
      kind: 'choice',
      prompt: {
        fr: 'On sait que 248 × 6 = 1 488. Combien vaut 2,48 × 6 ?',
        es: 'Se sabe que 248 × 6 = 1 488. ¿Cuánto vale 2,48 × 6?',
      },
      options: [
        { id: 'a', text: '148,8' },
        { id: 'b', text: '1,488' },
        { id: 'c', text: '14,88' },
        { id: 'd', text: '1 488' },
      ],
      answer: 'c',
      hint: {
        fr: 'Compte les chiffres après la virgule dans 2,48. Encadre aussi : 2 × 6 et 3 × 6.',
        es: 'Cuenta las cifras después de la coma en 2,48. Acota también: 2 × 6 y 3 × 6.',
      },
      explanation: {
        fr: '2,48 a deux chiffres après la virgule, le produit aussi : 14,88. Il est bien entre 12 et 18.',
        es: '2,48 tiene dos cifras después de la coma y el producto también: 14,88. Está entre 12 y 18.',
      },
    },
    {
      id: 'decimal-entier',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 4,6 × 15.', es: 'Calcula 4,6 × 15.' },
      answers: ['69'],
      hint: {
        fr: 'Calcule 46 × 15, puis replace la virgule : un chiffre après elle.',
        es: 'Calcula 46 × 15 y luego vuelve a colocar la coma: una cifra después de ella.',
      },
      explanation: {
        fr: '46 × 15 = 690. Avec un chiffre après la virgule : 69,0, c’est-à-dire 69.',
        es: '46 × 15 = 690. Con una cifra después de la coma: 69,0, es decir, 69.',
      },
    },
    {
      id: 'plus-que-mille',
      kind: 'multi',
      prompt: {
        fr: 'Sans poser les opérations, trouve les produits plus grands que 1 000.',
        es: 'Sin escribir las operaciones, encuentra los productos mayores que 1 000.',
      },
      options: [
        { id: 'a', text: '52 × 31' },
        { id: 'b', text: '19 × 38' },
        { id: 'c', text: '205 × 6' },
        { id: 'd', text: '9,8 × 100' },
        { id: 'e', text: '1,25 × 1 000' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Arrondis : 50 × 30, 20 × 40, 200 × 6. Pour les deux derniers, fais glisser les chiffres.',
        es: 'Redondea: 50 × 30, 20 × 40, 200 × 6. Para los dos últimos, desliza las cifras.',
      },
      explanation: {
        fr: '52 × 31 ≈ 1 500 et 205 × 6 = 1 230. 1,25 × 1 000 = 1 250. En revanche 19 × 38 ≈ 800 et 9,8 × 100 = 980.',
        es: '52 × 31 ≈ 1 500 y 205 × 6 = 1 230. 1,25 × 1 000 = 1 250. En cambio, 19 × 38 ≈ 800 y 9,8 × 100 = 980.',
      },
    },
    {
      id: 'probleme-stade',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une tribune de stade a 48 rangées de 65 places. Combien de places a-t-elle ?',
        es: 'Una tribuna de estadio tiene 48 filas de 65 asientos. ¿Cuántos asientos tiene?',
      },
      answers: ['3120'],
      suffix: { fr: 'places', es: 'asientos' },
      hint: {
        fr: 'Il y a 48 fois 65 places. Estime d’abord avec 50 × 60.',
        es: 'Hay 48 veces 65 asientos. Estima primero con 50 × 60.',
      },
      explanation: {
        fr: '65 × 8 = 520 et 65 × 40 = 2 600. Somme : 3 120 places, proche de 50 × 60 = 3 000.',
        es: '65 × 8 = 520 y 65 × 40 = 2 600. Suma: 3 120 asientos, cerca de 50 × 60 = 3 000.',
      },
    },
    {
      id: 'probleme-cahiers',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Nour achète 8 cahiers à 2,35 € l’un. Combien paie-t-elle ?',
        es: 'Nour compra 8 cuadernos a 2,35 € cada uno. ¿Cuánto paga?',
      },
      answers: ['18,8'],
      suffix: '€',
      hint: {
        fr: 'Calcule 235 × 8 en centimes, puis reviens aux euros.',
        es: 'Calcula 235 × 8 en céntimos y luego vuelve a los euros.',
      },
      explanation: {
        fr: '235 × 8 = 1 880 centimes, soit 18,80 €. C’est entre 2 × 8 = 16 et 3 × 8 = 24.',
        es: '235 × 8 = 1 880 céntimos, es decir, 18,80 €. Está entre 2 × 8 = 16 y 3 × 8 = 24.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-fois-cent',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 3,08 × 100.', es: 'Calcula 3,08 × 100.' },
      answers: ['308'],
      explanation: {
        fr: 'Chaque chiffre glisse de deux rangs vers la gauche : 3 centaines, 0 dizaine, 8 unités. Le résultat est 308.',
        es: 'Cada cifra se desliza dos posiciones hacia la izquierda: 3 centenas, 0 decenas, 8 unidades. El resultado es 308.',
      },
    },
    {
      id: 'quiz-deuxieme-ligne',
      kind: 'choice',
      prompt: {
        fr: 'Dans la multiplication posée 73 × 45, que calcule la deuxième ligne ?',
        es: 'En la multiplicación en columnas 73 × 45, ¿qué calcula la segunda línea?',
      },
      options: [
        { id: 'a', text: '73 × 4' },
        { id: 'b', text: '73 × 5' },
        { id: 'c', text: '70 × 45' },
        { id: 'd', text: '73 × 40' },
      ],
      answer: 'd',
      explanation: {
        fr: 'Le 4 de 45 vaut 4 dizaines. La deuxième ligne calcule 73 × 40 et commence par un zéro.',
        es: 'El 4 de 45 vale 4 decenas. La segunda línea calcula 73 × 40 y empieza con un cero.',
      },
    },
    {
      id: 'quiz-deux-chiffres',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 64 × 38.', es: 'Calcula 64 × 38.' },
      answers: ['2432'],
      explanation: {
        fr: '64 × 8 = 512 et 64 × 30 = 1 920. Somme : 2 432.',
        es: '64 × 8 = 512 y 64 × 30 = 1 920. Suma: 2 432.',
      },
    },
    {
      id: 'quiz-trois-chiffres',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le résultat de 121 × 113 ?',
        es: '¿Cuál es el resultado de 121 × 113?',
      },
      options: [
        { id: 'a', text: '605' },
        { id: 'b', text: '1 573' },
        { id: 'c', text: '13 673' },
        { id: 'd', text: '136 730' },
      ],
      answer: 'c',
      explanation: {
        fr: '121 × 3 = 363, 121 × 10 = 1 210 et 121 × 100 = 12 100. Somme : 13 673. Un ordre de grandeur : 120 × 100 = 12 000.',
        es: '121 × 3 = 363, 121 × 10 = 1 210 y 121 × 100 = 12 100. Suma: 13 673. Un orden de magnitud: 120 × 100 = 12 000.',
      },
    },
    {
      id: 'quiz-virgule',
      kind: 'truefalse',
      prompt: {
        fr: 'On sait que 57 × 9 = 513. Donc 5,7 × 9 = 5,13.',
        es: 'Se sabe que 57 × 9 = 513. Entonces 5,7 × 9 = 5,13.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. 5,7 a un seul chiffre après la virgule, le produit aussi : 51,3. D’ailleurs 5 × 9 = 45, donc le résultat dépasse 45.',
        es: 'Falso. 5,7 tiene una sola cifra después de la coma y el producto también: 51,3. Además, 5 × 9 = 45, así que el resultado pasa de 45.',
      },
    },
    {
      id: 'quiz-decimal',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 3,15 × 24.', es: 'Calcula 3,15 × 24.' },
      answers: ['75,6'],
      explanation: {
        fr: '315 × 24 = 7 560. Avec deux chiffres après la virgule : 75,60, c’est-à-dire 75,6.',
        es: '315 × 24 = 7 560. Con dos cifras después de la coma: 75,60, es decir, 75,6.',
      },
    },
    {
      id: 'quiz-ordre-de-grandeur',
      kind: 'choice',
      prompt: {
        fr: 'Quel calcul donne un ordre de grandeur de 49 × 62 ?',
        es: '¿Qué cálculo da un orden de magnitud de 49 × 62?',
      },
      options: [
        { id: 'a', text: '50 × 60 = 3 000' },
        { id: 'b', text: '50 × 60 = 300' },
        { id: 'c', text: '40 × 60 = 2 400' },
        { id: 'd', text: '5 × 6 = 30' },
      ],
      answer: 'a',
      explanation: {
        fr: '49 est proche de 50 et 62 est proche de 60. 5 × 6 = 30, puis deux zéros : 3 000. Le résultat exact est 3 038.',
        es: '49 está cerca de 50 y 62 está cerca de 60. 5 × 6 = 30 y luego dos ceros: 3 000. El resultado exacto es 3 038.',
      },
    },
    {
      id: 'quiz-probleme',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pendant 14 jours, Kenji parcourt 12,5 km à vélo chaque jour. Quelle distance a-t-il parcourue en tout ?',
        es: 'Durante 14 días, Kenji recorre 12,5 km en bicicleta cada día. ¿Qué distancia recorrió en total?',
      },
      answers: ['175'],
      suffix: 'km',
      explanation: {
        fr: '125 × 14 = 1 750. Avec un chiffre après la virgule : 175,0. Kenji a parcouru 175 km.',
        es: '125 × 14 = 1 750. Con una cifra después de la coma: 175,0. Kenji recorrió 175 km.',
      },
    },
  ],
  flashcards: [
    {
      id: 'fois-dix',
      front: '4,25 × 10 = ?',
      back: {
        fr: '42,5. Chaque chiffre glisse d’un rang vers la gauche.',
        es: '42,5. Cada cifra se desliza una posición hacia la izquierda.',
      },
    },
    {
      id: 'fois-cent',
      front: '0,3 × 100 = ?',
      back: '30',
    },
    {
      id: 'zero-deuxieme-ligne',
      front: {
        fr: 'Dans 47 × 23 posée, pourquoi la deuxième ligne commence-t-elle par un zéro ?',
        es: 'En 47 × 23 en columnas, ¿por qué la segunda línea empieza con un cero?',
      },
      back: {
        fr: 'Parce que le 2 vaut 2 dizaines : la ligne calcule 47 × 20.',
        es: 'Porque el 2 vale 2 decenas: la línea calcula 47 × 20.',
      },
    },
    {
      id: 'virgule-produit',
      front: {
        fr: 'Comment place-t-on la virgule dans le produit de 3,45 × 12 ?',
        es: '¿Cómo se coloca la coma en el producto de 3,45 × 12?',
      },
      back: {
        fr: 'On calcule 345 × 12 = 4 140, puis on garde deux chiffres après la virgule : 41,40.',
        es: 'Se calcula 345 × 12 = 4 140 y luego se dejan dos cifras después de la coma: 41,40.',
      },
    },
    {
      id: 'produit',
      front: {
        fr: 'Comment s’appelle le résultat d’une multiplication ?',
        es: '¿Cómo se llama el resultado de una multiplicación?',
      },
      back: { fr: 'Le produit.', es: 'El producto.' },
    },
    {
      id: 'ordre-de-grandeur',
      front: {
        fr: 'Donne un ordre de grandeur de 49 × 21.',
        es: 'Da un orden de magnitud de 49 × 21.',
      },
      back: '50 × 20 = 1 000',
    },
  ],
}
