import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_OPERATIONS_SUR_LES_DECIMAUX: Lesson = {
  slug: 'operations-sur-les-decimaux',
  title: {
    fr: 'Multiplier et diviser des nombres décimaux',
    es: 'Multiplicar y dividir números decimales',
  },
  summary: {
    fr: 'En CM2, tu multipliais un décimal par un entier. En 6e, tu multiplies deux décimaux, tu contrôles ton résultat avec un ordre de grandeur et tu divises par un nombre à deux chiffres.',
    es: 'En CM2 multiplicabas un decimal por un entero. En 6e multiplicas dos decimales, controlas tu resultado con una estimación y divides entre un número de dos cifras.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais multiplier un nombre par 0,1 ; 0,01 ; 0,001 et faire le lien avec la division par 10, 100, 1 000.',
      es: 'Sé multiplicar un número por 0,1; 0,01; 0,001 y relacionarlo con la división entre 10, 100, 1000.',
    },
    {
      fr: 'Je sais poser et calculer le produit de deux nombres décimaux.',
      es: 'Sé escribir en columnas y calcular el producto de dos números decimales.',
    },
    {
      fr: 'Je sais contrôler un résultat avec un ordre de grandeur.',
      es: 'Sé controlar un resultado con una estimación.',
    },
    {
      fr: 'Je sais diviser un nombre décimal par un entier à un chiffre.',
      es: 'Sé dividir un número decimal entre un entero de una cifra.',
    },
    {
      fr: 'Je sais poser la division euclidienne d’un entier par un nombre à deux chiffres.',
      es: 'Sé hacer la división con residuo de un entero entre un número de dos cifras.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'fois-un-dixieme',
      title: {
        fr: 'Multiplier par 0,1, c’est prendre un dixième',
        es: 'Multiplicar por 0,1 es tomar un décimo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Yao a une corde de 35 m. Il en coupe un dixième pour attacher sa pirogue. Un dixième de 35 m, c'est 35 ÷ 10 = 3,5 m.\n\nUn dixième s'écrit aussi 0,1. Prendre un dixième de 35, c'est calculer **35 × 0,1**. La division par 10, que tu connais depuis le CM2, s'écrit donc aussi comme une multiplication. Chaque chiffre glisse d'un rang vers la droite.",
            es: 'Yao tiene una cuerda de 35 m. Corta una décima parte para amarrar su piragua. Una décima parte de 35 m es 35 ÷ 10 = 3,5 m.\n\nUn décimo también se escribe 0,1. Tomar un décimo de 35 es calcular **35 × 0,1**. La división entre 10, que conoces desde CM2, se escribe entonces también como una multiplicación. Cada cifra se corre un lugar hacia la derecha.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Multiplier par 0,1 ; 0,01 ; 0,001',
            es: 'Multiplicar por 0,1; 0,01; 0,001',
          },
          headers: [
            { fr: 'Multiplier par', es: 'Multiplicar por' },
            { fr: 'C’est diviser par', es: 'Es dividir entre' },
            { fr: 'Avec 47,5', es: 'Con 47,5' },
          ],
          rows: [
            ['0,1', '10', '47,5 × 0,1 = 4,75'],
            ['0,01', '100', '47,5 × 0,01 = 0,475'],
            ['0,001', { fr: '1 000', es: '1000' }, '47,5 × 0,001 = 0,0475'],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le tableau de numération avec la virgule',
            es: 'La tabla de valor posicional con coma',
          },
          lab: { id: 'place-value', decimals: true, start: 47.5 },
          caption: {
            fr: 'Chaque colonne vaut dix fois moins que sa voisine de gauche. Diviser par 10 fait glisser chaque chiffre d’une colonne vers la droite.',
            es: 'Cada columna vale diez veces menos que su vecina de la izquierda. Dividir entre 10 corre cada cifra una columna hacia la derecha.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Multiplier ne rend pas toujours plus grand',
            es: 'Multiplicar no siempre agranda',
          },
          body: {
            fr: 'Avec les entiers, multiplier agrandit. Avec un facteur plus petit que 1, le produit est plus petit que le nombre de départ : 35 × 0,1 = 3,5. Multiplier par 0,1, c’est prendre une partie seulement.',
            es: 'Con los enteros, multiplicar agranda. Con un factor menor que 1, el producto es menor que el número inicial: 35 × 0,1 = 3,5. Multiplicar por 0,1 es tomar solo una parte.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-centieme',
            kind: 'choice',
            prompt: '6,2 × 0,01 = ?',
            options: [
              { id: 'a', text: '0,062' },
              { id: 'b', text: '0,62' },
              { id: 'c', text: '620' },
              { id: 'd', text: '0,0062' },
            ],
            answer: 'a',
            hint: {
              fr: 'Multiplier par 0,01, c’est diviser par quel nombre ?',
              es: '¿Multiplicar por 0,01 es dividir entre qué número?',
            },
            explanation: {
              fr: 'Multiplier par 0,01, c’est diviser par 100 : chaque chiffre glisse de deux rangs vers la droite. 6,2 ÷ 100 = 0,062.',
              es: 'Multiplicar por 0,01 es dividir entre 100: cada cifra se corre dos lugares hacia la derecha. 6,2 ÷ 100 = 0,062.',
            },
          },
        },
      ],
    },
    {
      id: 'produit-de-deux-decimaux',
      title: {
        fr: 'Multiplier deux nombres à virgule',
        es: 'Multiplicar dos números con coma',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, les mangues coûtent 2,40 € le kilogramme. Camila en prend 1,5 kg. Un kilogramme coûte 2,40 € et un demi-kilogramme coûte la moitié, 1,20 €. Elle paie 2,40 + 1,20 = 3,60 €.\n\nCamila vient de calculer **2,4 × 1,5**. En CM2, tu multipliais un décimal par un entier. En 6e, les deux facteurs peuvent avoir une virgule. Le sens reste le même : prendre 1,5 fois une quantité, c’est la prendre une fois et demie.',
            es: 'En el mercado, los mangos cuestan 2,40 € el kilogramo. Camila lleva 1,5 kg. Un kilogramo cuesta 2,40 € y medio kilogramo cuesta la mitad, 1,20 €. Paga 2,40 + 1,20 = 3,60 €.\n\nCamila acaba de calcular **2,4 × 1,5**. En CM2 multiplicabas un decimal por un entero. En 6e, los dos factores pueden llevar coma. El sentido sigue igual: tomar 1,5 veces una cantidad es tomarla una vez y media.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'D’où vient la place de la virgule',
            es: 'De dónde sale el lugar de la coma',
          },
          body: {
            fr: '2,4, c’est 24 dixièmes. 1,5, c’est 15 dixièmes. Tu calcules 24 × 15 = 360. Des dixièmes multipliés par des dixièmes donnent des centièmes : 360 centièmes, soit **3,60**.',
            es: '2,4 son 24 décimos. 1,5 son 15 décimos. Calculas 24 × 15 = 360. Décimos multiplicados por décimos dan centésimos: 360 centésimos, es decir, **3,60**.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Poser 3,25 × 1,4', es: 'Resolver 3,25 × 1,4' },
          steps: [
            {
              text: {
                fr: 'Laisse les virgules de côté et pose la multiplication des entiers : 325 × 14.',
                es: 'Deja las comas a un lado y escribe la multiplicación de los enteros: 325 × 14.',
              },
            },
            {
              text: {
                fr: '325 × 4 = 1 300 et 325 × 10 = 3 250. La somme fait 4 550.',
                es: '325 × 4 = 1300 y 325 × 10 = 3250. La suma da 4550.',
              },
            },
            {
              text: {
                fr: 'Compte les chiffres après la virgule dans les deux facteurs : 2 dans 3,25 et 1 dans 1,4. Cela fait 3 en tout.',
                es: 'Cuenta las cifras después de la coma en los dos factores: 2 en 3,25 y 1 en 1,4. Son 3 en total.',
              },
            },
            {
              text: {
                fr: 'Place la virgule pour avoir 3 chiffres après elle : 4,550. Donc 3,25 × 1,4 = **4,55**.',
                es: 'Coloca la coma para tener 3 cifras después de ella: 4,550. Entonces 3,25 × 1,4 = **4,55**.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Pose 2,4 × 1,5', es: 'Resuelve 2,4 × 1,5' },
          lab: {
            id: 'column-operation',
            operation: 'multiplication',
            a: 2.4,
            b: 1.5,
          },
          caption: {
            fr: 'Tu dois retrouver le prix payé par Camila : 3,60 €.',
            es: 'Debes volver a encontrar el precio que pagó Camila: 3,60 €.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Compte tous les chiffres, même le zéro',
            es: 'Cuenta todas las cifras, incluso el cero',
          },
          body: {
            fr: 'Dans 4,550, le zéro vient du produit 4 550. Compte-le pour placer la virgule. Ensuite seulement, tu peux l’effacer : 4,550 = 4,55.',
            es: 'En 4,550, el cero viene del producto 4550. Cuéntalo para colocar la coma. Solo después puedes borrarlo: 4,550 = 4,55.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-dixiemes',
            kind: 'choice',
            prompt: '0,3 × 0,2 = ?',
            options: [
              { id: 'a', text: '0,06' },
              { id: 'b', text: '0,6' },
              { id: 'c', text: '6' },
              { id: 'd', text: '0,5' },
            ],
            answer: 'a',
            hint: {
              fr: 'Combien de chiffres après la virgule y a-t-il dans les deux facteurs réunis ?',
              es: '¿Cuántas cifras después de la coma hay en los dos factores juntos?',
            },
            explanation: {
              fr: '3 × 2 = 6. Il y a un chiffre après la virgule dans chaque facteur, donc deux dans le produit : 0,06. Prendre 0,3 fois 0,2 donne moins que 0,2.',
              es: '3 × 2 = 6. Hay una cifra después de la coma en cada factor, así que dos en el producto: 0,06. Tomar 0,3 veces 0,2 da menos que 0,2.',
            },
          },
        },
      ],
    },
    {
      id: 'ordre-de-grandeur',
      title: {
        fr: 'Contrôler avec un ordre de grandeur',
        es: 'Controlar con una estimación',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avant de poser 4,8 × 2,1, remplace chaque facteur par un nombre proche avec lequel tu calcules de tête. 4,8 est proche de 5 et 2,1 est proche de 2. Le produit sera proche de 5 × 2 = 10. On écrit 4,8 × 2,1 ≈ 10 : c’est un **ordre de grandeur**.\n\nLe calcul posé donne 10,08. Avec 100,8 ou 1,008, l’ordre de grandeur t’aurait averti : la virgule était mal placée.',
            es: 'Antes de resolver 4,8 × 2,1, cambia cada factor por un número cercano con el que calculas de cabeza. 4,8 está cerca de 5 y 2,1 está cerca de 2. El producto estará cerca de 5 × 2 = 10. Se escribe 4,8 × 2,1 ≈ 10: es una **estimación** (en francés, *ordre de grandeur*).\n\nLa operación en columnas da 10,08. Con 100,8 o 1,008, la estimación te habría avisado: la coma estaba mal colocada.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois produits et leur ordre de grandeur',
            es: 'Tres productos y su estimación',
          },
          headers: [
            { fr: 'Calcul', es: 'Cálculo' },
            { fr: 'Ordre de grandeur', es: 'Estimación' },
            { fr: 'Résultat exact', es: 'Resultado exacto' },
          ],
          rows: [
            ['4,8 × 2,1', '5 × 2 = 10', '10,08'],
            ['19,6 × 0,5', '20 × 0,5 = 10', '9,8'],
            ['31,2 × 2,9', '30 × 3 = 90', '90,48'],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Avec un facteur plus petit que 1',
            es: 'Con un factor menor que 1',
          },
          body: {
            fr: '19,6 × 0,5, c’est la moitié de 19,6 : le produit est plus petit que 19,6. Si ton résultat dépasse le nombre de départ, cherche une erreur de virgule.',
            es: '19,6 × 0,5 es la mitad de 19,6: el producto es menor que 19,6. Si tu resultado pasa del número inicial, busca un error de coma.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Calcule de tête avec des décimaux',
            es: 'Calcula de cabeza con decimales',
          },
          lab: { id: 'mental-math', skill: 'decimaux' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre',
            kind: 'choice',
            prompt: {
              fr: 'Un seul de ces nombres est égal à 6,1 × 4,9. Lequel ? Réponds sans poser l’opération.',
              es: 'Solo uno de estos números es igual a 6,1 × 4,9. ¿Cuál? Responde sin hacer la operación en columnas.',
            },
            options: [
              { id: 'a', text: '29,89' },
              { id: 'b', text: '2,989' },
              { id: 'c', text: '298,9' },
              { id: 'd', text: '11' },
            ],
            answer: 'a',
            hint: {
              fr: 'Remplace 6,1 et 4,9 par les entiers les plus proches.',
              es: 'Cambia 6,1 y 4,9 por los enteros más cercanos.',
            },
            explanation: {
              fr: '6,1 × 4,9 est proche de 6 × 5 = 30. Seul 29,89 convient. Le nombre 11 est la somme 6,1 + 4,9, pas le produit.',
              es: '6,1 × 4,9 está cerca de 6 × 5 = 30. Solo 29,89 sirve. El número 11 es la suma 6,1 + 4,9, no el producto.',
            },
          },
        },
      ],
    },
    {
      id: 'diviser-un-decimal',
      title: {
        fr: 'Diviser un décimal par un entier à un chiffre',
        es: 'Dividir un decimal entre un entero de una cifra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quatre amis achètent ensemble un ballon à 17,40 €. Ils partagent le prix en parts égales : chacun paie 17,40 ÷ 4.\n\nTu as déjà posé ce genre de division en CM2. Tu divises comme avec des entiers, en commençant par la gauche. Au moment où tu abaisses le premier chiffre après la virgule, tu places la virgule dans le quotient.',
            es: 'Cuatro amigos compran juntos un balón de 17,40 €. Reparten el precio en partes iguales: cada uno paga 17,40 ÷ 4.\n\nYa hiciste este tipo de división en CM2. Divides como con los enteros, empezando por la izquierda. En el momento en que bajas la primera cifra después de la coma, pones la coma en el cociente.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Poser 17,4 ÷ 4', es: 'Resolver 17,4 ÷ 4' },
          steps: [
            {
              text: {
                fr: 'Dans 17, combien de fois 4 ? 4 fois, car 4 × 4 = 16. Il reste 1.',
                es: '¿Cuántas veces cabe 4 en 17? 4 veces, porque 4 × 4 = 16. Sobra 1.',
              },
            },
            {
              text: {
                fr: 'Tu abaisses le 4, chiffre des dixièmes : écris la virgule au quotient. Dans 14, combien de fois 4 ? 3 fois, car 3 × 4 = 12. Il reste 2.',
                es: 'Bajas el 4, cifra de los décimos: escribe la coma en el cociente. ¿Cuántas veces cabe 4 en 14? 3 veces, porque 3 × 4 = 12. Sobran 2.',
              },
            },
            {
              text: {
                fr: 'Il reste 2 dixièmes, c’est-à-dire 20 centièmes : abaisse un zéro. Dans 20, combien de fois 4 ? 5 fois, et il ne reste rien.',
                es: 'Sobran 2 décimos, es decir, 20 centésimos: baja un cero. ¿Cuántas veces cabe 4 en 20? 5 veces, y no sobra nada.',
              },
            },
            {
              text: {
                fr: '17,4 ÷ 4 = **4,35**. Chacun paie 4,35 €.',
                es: '17,4 ÷ 4 = **4,35**. Cada uno paga 4,35 €.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Pose 17,4 ÷ 4', es: 'Resuelve 17,4 ÷ 4' },
          lab: { id: 'division', dividend: 17.4, divisor: 4, decimals: 2 },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Deux contrôles pour un quotient',
            es: 'Dos controles para un cociente',
          },
          body: {
            fr: 'L’ordre de grandeur : 17,4 ÷ 4 est proche de 16 ÷ 4 = 4.\n\nLa preuve : le quotient multiplié par le diviseur redonne le dividende. Ici, 4,35 × 4 = 17,4.',
            es: 'La estimación: 17,4 ÷ 4 está cerca de 16 ÷ 4 = 4.\n\nLa prueba: el cociente multiplicado por el divisor devuelve el dividendo. Aquí, 4,35 × 4 = 17,4.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-division',
            kind: 'input',
            mode: 'number',
            prompt: '25,2 ÷ 6 = ?',
            answers: ['4,2'],
            hint: {
              fr: 'Dans 25, combien de fois 6 ? Place la virgule quand tu abaisses le 2 des dixièmes.',
              es: '¿Cuántas veces cabe 6 en 25? Pon la coma cuando bajes el 2 de los décimos.',
            },
            explanation: {
              fr: 'Dans 25, il y a 4 fois 6 et il reste 1. On abaisse le 2 : dans 12 dixièmes, il y a 2 fois 6. Le quotient est 4,2, et 4,2 × 6 = 25,2.',
              es: 'En 25 cabe 4 veces el 6 y sobra 1. Se baja el 2: en 12 décimos cabe 2 veces el 6. El cociente es 4,2, y 4,2 × 6 = 25,2.',
            },
          },
        },
      ],
    },
    {
      id: 'division-euclidienne',
      title: {
        fr: 'Diviser par un nombre à deux chiffres',
        es: 'Dividir entre un número de dos cifras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une bibliothèque range 487 livres dans des caisses de 23 livres. Combien de caisses pleines obtient-on, et combien de livres restent ?\n\nC’est une **division euclidienne** : le quotient est un entier et il y a un reste. En CM2, le diviseur n’avait qu’un chiffre. Avec un diviseur à deux chiffres, la méthode est la même, mais personne ne connaît la table de 23 par cœur. Écris d’abord ses premiers multiples : 23, 46, 69, 92, 115.',
            es: 'Una biblioteca guarda 487 libros en cajas de 23 libros. ¿Cuántas cajas llenas se obtienen y cuántos libros sobran?\n\nEs una *division euclidienne* (**división con residuo**): el cociente es un entero y hay un residuo. En CM2, el divisor tenía una sola cifra. Con un divisor de dos cifras, el método es el mismo, pero nadie se sabe la tabla del 23 de memoria. Escribe primero sus primeros múltiplos: 23, 46, 69, 92, 115.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Poser 487 ÷ 23', es: 'Resolver 487 ÷ 23' },
          steps: [
            {
              text: {
                fr: 'Dans 48 dizaines, combien de fois 23 ? 2 fois, car 2 × 23 = 46 et 3 × 23 = 69 dépasse 48. Il reste 2 dizaines.',
                es: '¿Cuántas veces cabe 23 en 48 decenas? 2 veces, porque 2 × 23 = 46 y 3 × 23 = 69 pasa de 48. Sobran 2 decenas.',
              },
            },
            {
              text: {
                fr: 'Abaisse le 7 : tu as 27 unités. Dans 27, combien de fois 23 ? 1 fois. Il reste 4.',
                es: 'Baja el 7: tienes 27 unidades. ¿Cuántas veces cabe 23 en 27? 1 vez. Sobran 4.',
              },
            },
            {
              text: {
                fr: 'Le quotient est 21 et le reste est 4. On écrit **487 = 23 × 21 + 4**.',
                es: 'El cociente es 21 y el residuo es 4. Se escribe **487 = 23 × 21 + 4**.',
              },
            },
            {
              text: {
                fr: 'La bibliothèque remplit 21 caisses et il reste 4 livres.',
                es: 'La biblioteca llena 21 cajas y sobran 4 libros.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Pose 487 ÷ 23', es: 'Resuelve 487 ÷ 23' },
          lab: { id: 'division', dividend: 487, divisor: 23, decimals: 0 },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un reste plus petit que le diviseur',
            es: 'Un residuo menor que el divisor',
          },
          body: {
            fr: 'Le reste est toujours plus petit que le diviseur. Si ton reste est égal ou supérieur au diviseur, le chiffre du quotient est trop petit : tu peux encore retirer le diviseur une fois.',
            es: 'El residuo siempre es menor que el divisor. Si tu residuo es igual o mayor que el divisor, la cifra del cociente es demasiado pequeña: todavía puedes quitar el divisor una vez.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-euclidienne',
            kind: 'cloze',
            prompt: {
              fr: 'Complète la division euclidienne de 350 par 12.',
              es: 'Completa la división con residuo de 350 entre 12.',
            },
            text: '350 = 12 × {1} + {2}',
            gaps: [
              { id: '1', options: ['28', '29', '30'], answer: 1 },
              { id: '2', options: ['2', '14', '10'], answer: 0 },
            ],
            hint: {
              fr: 'Le reste doit être plus petit que 12.',
              es: 'El residuo debe ser menor que 12.',
            },
            explanation: {
              fr: '12 × 29 = 348 et 350 − 348 = 2. Le reste 2 est plus petit que 12. Avec 28, le reste serait 14 : on pourrait encore retirer 12.',
              es: '12 × 29 = 348 y 350 − 348 = 2. El residuo 2 es menor que 12. Con 28, el residuo sería 14: todavía se podría quitar 12.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Multiplier par 0,1 ; 0,01 ; 0,001, c’est **diviser** par 10 ; 100 ; 1 000.',
      es: 'Multiplicar por 0,1; 0,01; 0,001 es **dividir** entre 10; 100; 1000.',
    },
    {
      fr: 'Pour multiplier deux décimaux, on multiplie sans les virgules, puis on place la virgule : le produit a **autant de chiffres après la virgule** que les deux facteurs réunis.',
      es: 'Para multiplicar dos decimales, se multiplica sin las comas y luego se coloca la coma: el producto tiene **tantas cifras después de la coma** como los dos factores juntos.',
    },
    {
      fr: 'Un **ordre de grandeur**, calculé de tête avec des nombres proches, repère une virgule mal placée.',
      es: 'Una **estimación**, calculada de cabeza con números cercanos, detecta una coma mal colocada.',
    },
    {
      fr: 'Dans une division décimale, on place la virgule au quotient quand on abaisse le chiffre des dixièmes.',
      es: 'En una división decimal, se pone la coma en el cociente cuando se baja la cifra de los décimos.',
    },
    {
      fr: 'Division euclidienne : **dividende = diviseur × quotient + reste**, avec un reste plus petit que le diviseur.',
      es: 'División con residuo: **dividendo = divisor × cociente + residuo**, con un residuo menor que el divisor.',
    },
  ],
  terms: [
    {
      term: { fr: 'facteur', es: 'facteur (factor)' },
      definition: {
        fr: 'Chacun des nombres que l’on multiplie. Dans 2,4 × 1,5, les facteurs sont 2,4 et 1,5.',
        es: 'Cada uno de los números que se multiplican. En 2,4 × 1,5, los factores son 2,4 y 1,5.',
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
      term: {
        fr: 'ordre de grandeur',
        es: 'ordre de grandeur (estimación)',
      },
      definition: {
        fr: 'Un résultat approché, calculé de tête avec des nombres proches et simples. On l’écrit avec le signe ≈.',
        es: 'Un resultado aproximado, calculado de cabeza con números cercanos y sencillos. Se escribe con el signo ≈.',
      },
    },
    {
      term: { fr: 'dividende', es: 'dividende (dividendo)' },
      definition: {
        fr: 'Le nombre que l’on divise. Dans 487 ÷ 23, c’est 487.',
        es: 'El número que se divide. En 487 ÷ 23, es 487.',
      },
    },
    {
      term: { fr: 'diviseur', es: 'diviseur (divisor)' },
      definition: {
        fr: 'Le nombre par lequel on divise. Dans 487 ÷ 23, c’est 23.',
        es: 'El número entre el cual se divide. En 487 ÷ 23, es 23.',
      },
    },
    {
      term: { fr: 'reste', es: 'reste (residuo)' },
      definition: {
        fr: 'Ce qui n’a pas pu être partagé dans une division euclidienne. Il est plus petit que le diviseur.',
        es: 'Lo que no se pudo repartir en una división con residuo. Es menor que el divisor.',
      },
    },
    {
      term: {
        fr: 'division euclidienne',
        es: 'division euclidienne (división con residuo)',
      },
      definition: {
        fr: 'Une division entre entiers qui donne un quotient entier et un reste.',
        es: 'Una división entre enteros que da un cociente entero y un residuo.',
      },
    },
  ],
  practice: [
    {
      id: 'dixieme-centieme-millieme',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque calcul à son résultat.',
        es: 'Une cada cálculo con su resultado.',
      },
      pairs: [
        { id: 'p1', left: '82 × 0,1', right: '8,2' },
        { id: 'p2', left: '82 × 0,01', right: '0,82' },
        { id: 'p3', left: '82 × 0,001', right: '0,082' },
        { id: 'p4', left: '82 × 10', right: '820' },
      ],
      hint: {
        fr: 'Compte de combien de rangs les chiffres glissent, et dans quel sens.',
        es: 'Cuenta cuántos lugares se corren las cifras y en qué sentido.',
      },
      explanation: {
        fr: 'Multiplier par 0,1 ; 0,01 ; 0,001 fait glisser les chiffres de 1, 2 ou 3 rangs vers la droite. Multiplier par 10 les fait glisser d’un rang vers la gauche.',
        es: 'Multiplicar por 0,1; 0,01; 0,001 corre las cifras 1, 2 o 3 lugares hacia la derecha. Multiplicar por 10 las corre un lugar hacia la izquierda.',
      },
    },
    {
      id: 'multiplier-ou-diviser',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les deux phrases.',
        es: 'Completa las dos frases.',
      },
      text: {
        fr: 'Multiplier par 0,01, c’est diviser par {1}. Diviser par 10, c’est multiplier par {2}.',
        es: 'Multiplicar por 0,01 es dividir entre {1}. Dividir entre 10 es multiplicar por {2}.',
      },
      gaps: [
        {
          id: '1',
          options: ['10', '100', { fr: '1 000', es: '1000' }],
          answer: 1,
        },
        { id: '2', options: ['0,1', '0,01', '10'], answer: 0 },
      ],
      hint: {
        fr: '0,01, c’est un centième. 0,1, c’est un dixième.',
        es: '0,01 es un centésimo. 0,1 es un décimo.',
      },
      explanation: {
        fr: 'Un centième d’un nombre, c’est ce nombre divisé par 100. Diviser par 10, c’est prendre un dixième : on multiplie par 0,1.',
        es: 'Un centésimo de un número es ese número dividido entre 100. Dividir entre 10 es tomar un décimo: se multiplica por 0,1.',
      },
    },
    {
      id: 'placer-la-virgule',
      kind: 'choice',
      prompt: {
        fr: 'On sait que 127 × 36 = 4 572. Combien vaut 1,27 × 3,6 ?',
        es: 'Se sabe que 127 × 36 = 4572. ¿Cuánto vale 1,27 × 3,6?',
      },
      options: [
        { id: 'a', text: '4,572' },
        { id: 'b', text: '45,72' },
        { id: 'c', text: '0,4572' },
        { id: 'd', text: '457,2' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compte les chiffres après la virgule dans 1,27 et dans 3,6.',
        es: 'Cuenta las cifras después de la coma en 1,27 y en 3,6.',
      },
      explanation: {
        fr: 'Il y a 2 chiffres après la virgule dans 1,27 et 1 dans 3,6 : 3 en tout. Le produit est 4,572. L’ordre de grandeur 1 × 4 = 4 le confirme.',
        es: 'Hay 2 cifras después de la coma en 1,27 y 1 en 3,6: 3 en total. El producto es 4,572. La estimación 1 × 4 = 4 lo confirma.',
      },
    },
    {
      id: 'ranger-produits',
      kind: 'order',
      prompt: {
        fr: 'Sans calculer, range ces produits du plus petit au plus grand.',
        es: 'Sin calcular, ordena estos productos del menor al mayor.',
      },
      items: [
        { id: 'a', text: '8 × 0,01' },
        { id: 'b', text: '8 × 0,1' },
        { id: 'c', text: '8 × 0,9' },
        { id: 'd', text: '8 × 1,5' },
        { id: 'e', text: '8 × 10' },
      ],
      hint: {
        fr: 'Le premier facteur est toujours 8. Compare les seconds facteurs.',
        es: 'El primer factor siempre es 8. Compara los segundos factores.',
      },
      explanation: {
        fr: 'Plus le second facteur est grand, plus le produit est grand : 0,08 < 0,8 < 7,2 < 12 < 80. Les trois premiers produits sont plus petits que 8.',
        es: 'Cuanto mayor es el segundo factor, mayor es el producto: 0,08 < 0,8 < 7,2 < 12 < 80. Los tres primeros productos son menores que 8.',
      },
    },
    {
      id: 'produit-pose',
      kind: 'input',
      mode: 'number',
      prompt: '6,4 × 2,5 = ?',
      answers: ['16'],
      hint: {
        fr: 'Pose 64 × 25, puis compte les chiffres après la virgule dans les deux facteurs.',
        es: 'Resuelve 64 × 25 y luego cuenta las cifras después de la coma en los dos factores.',
      },
      explanation: {
        fr: '64 × 25 = 1 600. Il faut deux chiffres après la virgule : 16,00, c’est-à-dire 16. Les deux zéros comptent pour placer la virgule.',
        es: '64 × 25 = 1600. Hacen falta dos cifras después de la coma: 16,00, es decir, 16. Los dos ceros cuentan para colocar la coma.',
      },
    },
    {
      id: 'plus-petit-ou-plus-grand',
      kind: 'classify',
      prompt: {
        fr: 'Sans calculer, dis si chaque produit est plus petit ou plus grand que 50.',
        es: 'Sin calcular, di si cada producto es menor o mayor que 50.',
      },
      categories: [
        { id: 'petit', label: { fr: 'Plus petit que 50', es: 'Menor que 50' } },
        { id: 'grand', label: { fr: 'Plus grand que 50', es: 'Mayor que 50' } },
      ],
      items: [
        { id: 'c1', text: '50 × 0,9', category: 'petit' },
        { id: 'c2', text: '50 × 1,2', category: 'grand' },
        { id: 'c3', text: '50 × 0,25', category: 'petit' },
        { id: 'c4', text: '50 × 3,1', category: 'grand' },
        { id: 'c5', text: '0,99 × 50', category: 'petit' },
        { id: 'c6', text: '50 × 1,01', category: 'grand' },
      ],
      hint: {
        fr: 'Compare l’autre facteur à 1.',
        es: 'Compara el otro factor con 1.',
      },
      explanation: {
        fr: 'Multiplier 50 par un nombre plus petit que 1 donne moins que 50. Multiplier 50 par un nombre plus grand que 1 donne plus que 50.',
        es: 'Multiplicar 50 por un número menor que 1 da menos que 50. Multiplicar 50 por un número mayor que 1 da más que 50.',
      },
    },
    {
      id: 'meilleur-ordre-de-grandeur',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le meilleur ordre de grandeur de 19,8 × 5,2 ?',
        es: '¿Cuál es la mejor estimación de 19,8 × 5,2?',
      },
      options: [
        { id: 'a', text: '100' },
        { id: 'b', text: '10' },
        { id: 'c', text: { fr: '1 000', es: '1000' } },
        { id: 'd', text: '25' },
      ],
      answer: 'a',
      hint: {
        fr: 'Remplace chaque facteur par un nombre proche et facile à multiplier.',
        es: 'Cambia cada factor por un número cercano y cómodo de multiplicar.',
      },
      explanation: {
        fr: '19,8 est proche de 20 et 5,2 est proche de 5 : 20 × 5 = 100. Le résultat exact est 102,96. Le nombre 25 vient de l’addition 20 + 5.',
        es: '19,8 está cerca de 20 y 5,2 está cerca de 5: 20 × 5 = 100. El resultado exacto es 102,96. El número 25 sale de la suma 20 + 5.',
      },
    },
    {
      id: 'virgule-mal-placee',
      kind: 'truefalse',
      prompt: '3,2 × 4,1 = 131,2',
      answer: false,
      hint: {
        fr: 'Cherche un ordre de grandeur avec les entiers les plus proches.',
        es: 'Busca una estimación con los enteros más cercanos.',
      },
      explanation: {
        fr: 'Faux. L’ordre de grandeur est 3 × 4 = 12, très loin de 131,2. Le bon résultat est 13,12 : il faut deux chiffres après la virgule.',
        es: 'Falso. La estimación es 3 × 4 = 12, muy lejos de 131,2. El resultado correcto es 13,12: hacen falta dos cifras después de la coma.',
      },
    },
    {
      id: 'division-decimale',
      kind: 'input',
      mode: 'number',
      prompt: '13,5 ÷ 5 = ?',
      answers: ['2,7'],
      hint: {
        fr: 'Dans 13, combien de fois 5 ? Pense à placer la virgule quand tu abaisses le 5 des dixièmes.',
        es: '¿Cuántas veces cabe 5 en 13? Acuérdate de poner la coma cuando bajes el 5 de los décimos.',
      },
      explanation: {
        fr: 'Dans 13, il y a 2 fois 5 et il reste 3. On abaisse le 5 : dans 35 dixièmes, il y a 7 fois 5. Le quotient est 2,7.',
        es: 'En 13 cabe 2 veces el 5 y sobran 3. Se baja el 5: en 35 décimos cabe 7 veces el 5. El cociente es 2,7.',
      },
    },
    {
      id: 'division-deux-chiffres',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la division euclidienne de 780 par 31.',
        es: 'Completa la división con residuo de 780 entre 31.',
      },
      text: '780 = 31 × {1} + {2}',
      gaps: [
        { id: '1', options: ['24', '25', '26'], answer: 1 },
        { id: '2', options: ['5', '36', '15'], answer: 0 },
      ],
      hint: {
        fr: 'Écris les multiples de 31 : 31, 62, 93… Le reste doit être plus petit que 31.',
        es: 'Escribe los múltiplos de 31: 31, 62, 93… El residuo debe ser menor que 31.',
      },
      explanation: {
        fr: '31 × 25 = 775 et 780 − 775 = 5. Le reste 5 est plus petit que 31. Avec 24, le reste serait 36, plus grand que le diviseur.',
        es: '31 × 25 = 775 y 780 − 775 = 5. El residuo 5 es menor que 31. Con 24, el residuo sería 36, mayor que el divisor.',
      },
    },
    {
      id: 'probleme-tissu',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Elena achète 2,5 m de tissu à 3,60 € le mètre. Combien paie-t-elle ?',
        es: 'Elena compra 2,5 m de tela a 3,60 € el metro. ¿Cuánto paga?',
      },
      answers: ['9', '9,00'],
      suffix: '€',
      hint: {
        fr: 'Le prix se calcule en multipliant le prix d’un mètre par la longueur. Fais d’abord un ordre de grandeur.',
        es: 'El precio se calcula multiplicando el precio de un metro por la longitud. Haz primero una estimación.',
      },
      explanation: {
        fr: '3,6 × 2,5 : on calcule 36 × 25 = 900, puis on place deux chiffres après la virgule, 9,00. Elena paie 9 €. L’ordre de grandeur 4 × 2,5 = 10 est proche.',
        es: '3,6 × 2,5: se calcula 36 × 25 = 900 y luego se colocan dos cifras después de la coma, 9,00. Elena paga 9 €. La estimación 4 × 2,5 = 10 está cerca.',
      },
    },
    {
      id: 'probleme-bus',
      kind: 'choice',
      prompt: {
        fr: 'Un collège emmène 310 élèves au musée. Chaque bus a 48 places. Combien de bus faut-il pour que tout le monde parte ?',
        es: 'Un colegio lleva 310 estudiantes al museo. Cada bus tiene 48 asientos. ¿Cuántos buses hacen falta para que todos puedan ir?',
      },
      options: [
        { id: 'a', text: '7' },
        { id: 'b', text: '6' },
        { id: 'c', text: '22' },
        { id: 'd', text: '8' },
      ],
      answer: 'a',
      hint: {
        fr: 'Pose la division euclidienne de 310 par 48, puis demande-toi ce que deviennent les élèves du reste.',
        es: 'Haz la división con residuo de 310 entre 48 y luego pregúntate qué pasa con los estudiantes del residuo.',
      },
      explanation: {
        fr: '310 = 48 × 6 + 22. Six bus pleins emmènent 288 élèves. Il en reste 22, qui ont besoin d’un septième bus.',
        es: '310 = 48 × 6 + 22. Seis buses llenos llevan 288 estudiantes. Quedan 22, que necesitan un séptimo bus.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-centieme',
      kind: 'choice',
      prompt: '45,6 × 0,01 = ?',
      options: [
        { id: 'a', text: '0,456' },
        { id: 'b', text: '4,56' },
        { id: 'c', text: { fr: '4 560', es: '4560' } },
        { id: 'd', text: '0,0456' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Multiplier par 0,01, c’est diviser par 100 : les chiffres glissent de deux rangs vers la droite. 45,6 ÷ 100 = 0,456.',
        es: 'Multiplicar por 0,01 es dividir entre 100: las cifras se corren dos lugares hacia la derecha. 45,6 ÷ 100 = 0,456.',
      },
    },
    {
      id: 'quiz-dixieme',
      kind: 'truefalse',
      prompt: {
        fr: 'Multiplier un nombre par 0,1 donne le même résultat que le diviser par 10.',
        es: 'Multiplicar un número por 0,1 da el mismo resultado que dividirlo entre 10.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : 0,1 est un dixième, et prendre un dixième d’un nombre, c’est le diviser par 10. Exemple : 35 × 0,1 = 3,5.',
        es: 'Verdadero: 0,1 es un décimo, y tomar un décimo de un número es dividirlo entre 10. Ejemplo: 35 × 0,1 = 3,5.',
      },
    },
    {
      id: 'quiz-virgule',
      kind: 'choice',
      prompt: {
        fr: 'On sait que 58 × 43 = 2 494. Combien vaut 5,8 × 0,43 ?',
        es: 'Se sabe que 58 × 43 = 2494. ¿Cuánto vale 5,8 × 0,43?',
      },
      options: [
        { id: 'a', text: '2,494' },
        { id: 'b', text: '24,94' },
        { id: 'c', text: '249,4' },
        { id: 'd', text: '0,2494' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Il y a 1 chiffre après la virgule dans 5,8 et 2 dans 0,43 : 3 en tout. Le produit est 2,494. L’ordre de grandeur 6 × 0,4 = 2,4 le confirme.',
        es: 'Hay 1 cifra después de la coma en 5,8 y 2 en 0,43: 3 en total. El producto es 2,494. La estimación 6 × 0,4 = 2,4 lo confirma.',
      },
    },
    {
      id: 'quiz-produit',
      kind: 'input',
      mode: 'number',
      prompt: '1,2 × 0,3 = ?',
      answers: ['0,36'],
      explanation: {
        fr: '12 × 3 = 36. Il y a un chiffre après la virgule dans chaque facteur, donc deux dans le produit : 0,36.',
        es: '12 × 3 = 36. Hay una cifra después de la coma en cada factor, así que dos en el producto: 0,36.',
      },
    },
    {
      id: 'quiz-ordre-de-grandeur',
      kind: 'choice',
      prompt: {
        fr: 'Un seul de ces nombres est égal à 7,9 × 3,1. Lequel ?',
        es: 'Solo uno de estos números es igual a 7,9 × 3,1. ¿Cuál?',
      },
      options: [
        { id: 'a', text: '24,49' },
        { id: 'b', text: '2,449' },
        { id: 'c', text: '244,9' },
        { id: 'd', text: '11' },
      ],
      answer: 'a',
      explanation: {
        fr: '7,9 × 3,1 est proche de 8 × 3 = 24. Seul 24,49 convient. Le nombre 11 est la somme des deux facteurs.',
        es: '7,9 × 3,1 está cerca de 8 × 3 = 24. Solo 24,49 sirve. El número 11 es la suma de los dos factores.',
      },
    },
    {
      id: 'quiz-division-decimale',
      kind: 'input',
      mode: 'number',
      prompt: '22,8 ÷ 6 = ?',
      answers: ['3,8'],
      explanation: {
        fr: 'Dans 22, il y a 3 fois 6 et il reste 4. On abaisse le 8 : dans 48 dixièmes, il y a 8 fois 6. Le quotient est 3,8.',
        es: 'En 22 cabe 3 veces el 6 y sobran 4. Se baja el 8: en 48 décimos cabe 8 veces el 6. El cociente es 3,8.',
      },
    },
    {
      id: 'quiz-euclidienne',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la division euclidienne de 500 par 21.',
        es: 'Completa la división con residuo de 500 entre 21.',
      },
      text: '500 = 21 × {1} + {2}',
      gaps: [
        { id: '1', options: ['22', '23', '24'], answer: 1 },
        { id: '2', options: ['17', '38', '7'], answer: 0 },
      ],
      explanation: {
        fr: '21 × 23 = 483 et 500 − 483 = 17. Le reste 17 est plus petit que 21. Avec 22, le reste serait 38, plus grand que le diviseur.',
        es: '21 × 23 = 483 y 500 − 483 = 17. El residuo 17 es menor que 21. Con 22, el residuo sería 38, mayor que el divisor.',
      },
    },
    {
      id: 'quiz-jardin',
      kind: 'choice',
      prompt: {
        fr: 'Un jardin rectangulaire mesure 12,5 m de long et 6,4 m de large. Quelle est son aire ?',
        es: 'Un jardín rectangular mide 12,5 m de largo y 6,4 m de ancho. ¿Cuál es su área?',
      },
      options: [
        { id: 'a', text: '80 m²' },
        { id: 'b', text: '8 m²' },
        { id: 'c', text: '800 m²' },
        { id: 'd', text: '37,8 m²' },
      ],
      answer: 'a',
      explanation: {
        fr: 'L’aire est 12,5 × 6,4. On calcule 125 × 64 = 8 000, puis on place deux chiffres après la virgule : 80,00 m². L’ordre de grandeur 12 × 6 = 72 est proche. 37,8 m est le périmètre.',
        es: 'El área es 12,5 × 6,4. Se calcula 125 × 64 = 8000 y luego se colocan dos cifras después de la coma: 80,00 m². La estimación 12 × 6 = 72 está cerca. 37,8 m es el perímetro.',
      },
    },
  ],
  flashcards: [
    {
      id: 'fois-un-dixieme',
      front: {
        fr: 'Multiplier par 0,1, c’est diviser par combien ?',
        es: '¿Multiplicar por 0,1 es dividir entre cuánto?',
      },
      back: {
        fr: 'Par 10. Exemple : 35 × 0,1 = 3,5.',
        es: 'Entre 10. Ejemplo: 35 × 0,1 = 3,5.',
      },
    },
    {
      id: 'virgule-du-produit',
      front: {
        fr: 'Comment places-tu la virgule dans le produit de deux décimaux ?',
        es: '¿Cómo colocas la coma en el producto de dos decimales?',
      },
      back: {
        fr: 'Je compte les chiffres après la virgule des deux facteurs : le produit en a autant.',
        es: 'Cuento las cifras después de la coma de los dos factores: el producto tiene la misma cantidad.',
      },
    },
    {
      id: 'trois-dixiemes-fois-deux-dixiemes',
      front: '0,3 × 0,2 = ?',
      back: {
        fr: '0,06 : 3 × 2 = 6, avec deux chiffres après la virgule.',
        es: '0,06: 3 × 2 = 6, con dos cifras después de la coma.',
      },
    },
    {
      id: 'role-ordre-de-grandeur',
      front: {
        fr: 'À quoi sert un ordre de grandeur ?',
        es: '¿Para qué sirve una estimación?',
      },
      back: {
        fr: 'À contrôler un résultat : 4,8 × 2,1 doit être proche de 5 × 2 = 10.',
        es: 'Para controlar un resultado: 4,8 × 2,1 debe estar cerca de 5 × 2 = 10.',
      },
    },
    {
      id: 'virgule-du-quotient',
      front: {
        fr: 'Dans une division décimale, quand places-tu la virgule au quotient ?',
        es: 'En una división decimal, ¿cuándo pones la coma en el cociente?',
      },
      back: {
        fr: 'Quand j’abaisse le chiffre des dixièmes du dividende.',
        es: 'Cuando bajo la cifra de los décimos del dividendo.',
      },
    },
    {
      id: 'egalite-euclidienne',
      front: {
        fr: 'Quelle égalité relie dividende, diviseur, quotient et reste ?',
        es: '¿Qué igualdad relaciona dividendo, divisor, cociente y residuo?',
      },
      back: {
        fr: 'dividende = diviseur × quotient + reste, avec un reste plus petit que le diviseur.',
        es: 'dividendo = divisor × cociente + residuo, con un residuo menor que el divisor.',
      },
    },
  ],
}
