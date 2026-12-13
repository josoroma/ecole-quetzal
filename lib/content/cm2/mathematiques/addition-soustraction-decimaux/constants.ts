import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_ADDITION_SOUSTRACTION_DECIMAUX: Lesson = {
  slug: 'addition-soustraction-decimaux',
  title: {
    fr: 'Additionner et soustraire des nombres décimaux',
    es: 'Sumar y restar números decimales',
  },
  summary: {
    fr: 'Tu vas poser des additions et des soustractions de nombres décimaux : aligner les virgules, écrire les zéros qui manquent et gérer les retenues. Une estimation te dira si ton résultat est plausible.',
    es: 'Vas a sumar y restar números decimales en columnas: alinear las comas, escribir los ceros que faltan y manejar lo que se lleva. Una estimación te dirá si tu resultado es razonable.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais poser une addition de nombres décimaux en alignant les virgules.',
      es: 'Sé sumar números decimales en columnas alineando las comas.',
    },
    {
      fr: 'Je sais poser une soustraction de nombres décimaux, même quand il manque des chiffres après la virgule.',
      es: 'Sé restar números decimales en columnas, incluso cuando faltan cifras después de la coma.',
    },
    {
      fr: 'Je sais estimer un résultat avant de calculer, pour repérer une erreur.',
      es: 'Sé estimar un resultado antes de calcular, para descubrir un error.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'aligner',
      title: { fr: 'Aligner les virgules', es: 'Alinear las comas' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, Awa achète des mangues pour 12,75 € et des bananes pour 3,8 €. Pour savoir combien elle paie, elle pose l’addition 12,75 + 3,8.\n\nDans une opération posée, chaque chiffre se place sous le chiffre du **même rang** : les unités sous les unités, les dixièmes sous les dixièmes. Pour y arriver, on aligne les **virgules** l’une sous l’autre.',
            es: 'En el mercado, Awa compra mangos por 12,75 € y bananas por 3,8 €. Para saber cuánto paga, escribe la suma 12,75 + 3,8 en columnas.\n\nEn una operación en columnas, cada cifra se coloca debajo de la cifra de la **misma posición** (*rang*): las unidades debajo de las unidades, los décimos debajo de los décimos. Para lograrlo, se alinean las *virgules* (**comas**) una debajo de la otra.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Chaque chiffre dans sa colonne',
            es: 'Cada cifra en su columna',
          },
          visual: {
            kind: 'table',
            headers: [
              ' ',
              { fr: 'dizaines', es: 'decenas' },
              { fr: 'unités', es: 'unidades' },
              { fr: 'dixièmes', es: 'décimos' },
              { fr: 'centièmes', es: 'centésimos' },
            ],
            rows: [
              [' ', '1', '2,', '7', '5'],
              ['+', ' ', '3,', '8', ' '],
            ],
          },
          caption: {
            fr: 'La virgule est écrite juste après le chiffre des unités. Le 8 de 3,8 est sous le 7 : ce sont des dixièmes.',
            es: 'La coma está escrita justo después de la cifra de las unidades. El 8 de 3,8 queda debajo del 7: son décimos.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'Avec les nombres entiers, tu alignes les chiffres à droite. Avec les décimaux, cela ne marche plus : le 8 de 3,8 se retrouverait sous le 5 de 12,75, des dixièmes sous des centièmes. Repère toujours la virgule en premier.',
            es: 'Con los números enteros, alineas las cifras a la derecha. Con los decimales ya no funciona: el 8 de 3,8 quedaría debajo del 5 de 12,75, décimos debajo de centésimos. Busca siempre la coma primero.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-aligner',
            kind: 'choice',
            prompt: {
              fr: 'Tu poses 4,6 + 12,35. Quel chiffre de 12,35 se place sous le 6 de 4,6 ?',
              es: 'Escribes 4,6 + 12,35 en columnas. ¿Qué cifra de 12,35 se coloca debajo del 6 de 4,6?',
            },
            options: [
              { id: 'deux', text: '2' },
              { id: 'trois', text: '3' },
              { id: 'cinq', text: '5' },
            ],
            answer: 'trois',
            hint: {
              fr: 'Le 6 de 4,6 est le chiffre des dixièmes.',
              es: 'El 6 de 4,6 es la cifra de los décimos.',
            },
            explanation: {
              fr: 'Le 6 compte des dixièmes. Dans 12,35, le chiffre des dixièmes est le 3 : il se place sous le 6.',
              es: 'El 6 cuenta décimos. En 12,35, la cifra de los décimos es el 3: se coloca debajo del 6.',
            },
          },
        },
      ],
    },
    {
      id: 'zeros',
      title: {
        fr: 'Écrire les zéros qui manquent',
        es: 'Escribir los ceros que faltan',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '12,75 a deux chiffres après la virgule, 3,8 n’en a qu’un. Sous le 5 de 12,75, il y a une case vide. Tu peux y écrire un zéro : 3,8 devient 3,80.\n\nLe nombre n’a pas changé. 8 dixièmes, c’est la même quantité que 80 centièmes, comme 8 pièces de 10 centimes valent 80 centimes.',
            es: '12,75 tiene dos cifras después de la coma y 3,8 solo tiene una. Debajo del 5 de 12,75 hay una casilla vacía. Puedes escribir allí un cero: 3,8 se convierte en 3,80.\n\nEl número no cambió. 8 décimos es la misma cantidad que 80 centésimos, igual que 8 monedas de 10 céntimos valen 80 céntimos.',
          },
        },
        {
          kind: 'visual',
          title: '0,8 = 0,80',
          visual: { kind: 'grid', rows: 10, cols: 10, filled: 80 },
          caption: {
            fr: 'Le grand carré est l’unité. 8 rangées coloriées sur 10, ce sont 8 dixièmes. 80 petits carrés sur 100, ce sont 80 centièmes.',
            es: 'El cuadrado grande es la unidad. 8 filas coloreadas de 10 son 8 décimos. 80 cuadritos de 100 son 80 centésimos.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Et un nombre entier ?', es: '¿Y un número entero?' },
          body: {
            fr: 'Un nombre entier a lui aussi une virgule, cachée après le chiffre des unités : 7 = 7,0 = 7,00. Pour calculer 7 − 2,45, tu écris 7,00 − 2,45.',
            es: 'Un número entero también tiene una coma, escondida después de la cifra de las unidades: 7 = 7,0 = 7,00. Para calcular 7 − 2,45, escribes 7,00 − 2,45.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Pas n’importe quel zéro', es: 'No cualquier cero' },
          body: {
            fr: 'Le zéro s’écrit **à la fin** de la partie décimale. 3,8 = 3,80, mais 3,08 est un autre nombre : 8 centièmes au lieu de 8 dixièmes.',
            es: 'El cero se escribe **al final** de la parte decimal. 3,8 = 3,80, pero 3,08 es otro número: 8 centésimos en lugar de 8 décimos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-zeros',
            kind: 'choice',
            prompt: {
              fr: 'Quel nombre est égal à 7,5 ?',
              es: '¿Qué número es igual a 7,5?',
            },
            options: [
              { id: 'a', text: '7,05' },
              { id: 'b', text: '7,50' },
              { id: 'c', text: '75' },
              { id: 'd', text: '0,75' },
            ],
            answer: 'b',
            hint: {
              fr: 'Regarde ce que compte le 5 dans chaque nombre : des dixièmes ou des centièmes ?',
              es: 'Fíjate en lo que cuenta el 5 en cada número: ¿décimos o centésimos?',
            },
            explanation: {
              fr: '7,5 = 7,50 : 5 dixièmes font 50 centièmes. Dans 7,05, le 5 compte des centièmes.',
              es: '7,5 = 7,50: 5 décimos son 50 centésimos. En 7,05, el 5 cuenta centésimos.',
            },
          },
        },
      ],
    },
    {
      id: 'additionner',
      title: {
        fr: 'Additionner colonne par colonne',
        es: 'Sumar columna por columna',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu commences par la colonne de droite et tu avances vers la gauche, comme avec les nombres entiers. Quand le total d’une colonne atteint 10 ou plus, tu écris son chiffre des unités et tu reportes 1 dans la colonne de gauche : c’est la **retenue**.\n\nLa raison est la même partout dans le nombre : 10 centièmes font 1 dixième, 10 dixièmes font 1 unité.',
            es: 'Empiezas por la columna de la derecha y avanzas hacia la izquierda, como con los números enteros. Cuando el total de una columna llega a 10 o más, escribes su cifra de las unidades y llevas 1 a la columna de la izquierda: es la *retenue* (**llevada**).\n\nLa razón es la misma en todo el número: 10 centésimos forman 1 décimo, 10 décimos forman 1 unidad.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 12,75 + 3,8', es: 'Calcular 12,75 + 3,8' },
          steps: [
            {
              text: {
                fr: 'Écris 3,8 sous 12,75, virgules alignées. Complète avec un zéro : 3,80.',
                es: 'Escribe 3,8 debajo de 12,75, con las comas alineadas. Completa con un cero: 3,80.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                  { fr: 'dixièmes', es: 'décimos' },
                  { fr: 'centièmes', es: 'centésimos' },
                ],
                rows: [
                  [' ', '1', '2,', '7', '5'],
                  ['+', ' ', '3,', '8', '0'],
                ],
              },
            },
            {
              text: {
                fr: 'Centièmes : 5 + 0 = 5. Tu écris 5.',
                es: 'Centésimos: 5 + 0 = 5. Escribes 5.',
              },
            },
            {
              text: {
                fr: 'Dixièmes : 7 + 8 = 15. 15 dixièmes font 1 unité et 5 dixièmes. Tu écris 5 et tu retiens 1 dans la colonne des unités.',
                es: 'Décimos: 7 + 8 = 15. 15 décimos son 1 unidad y 5 décimos. Escribes 5 y llevas 1 a la columna de las unidades.',
              },
            },
            {
              text: {
                fr: 'Unités : 2 + 3 + 1 de retenue = 6. Dizaines : 1. Tu places la virgule sous les autres : **16,55**.',
                es: 'Unidades: 2 + 3 + 1 que llevabas = 6. Decenas: 1. Colocas la coma debajo de las otras: **16,55**.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                  { fr: 'dixièmes', es: 'décimos' },
                  { fr: 'centièmes', es: 'centésimos' },
                ],
                rows: [
                  [' ', '1', '2,', '7', '5'],
                  ['+', ' ', '3,', '8', '0'],
                  ['=', '1', '6,', '5', '5'],
                ],
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Pose une addition',
            es: 'Resuelve una suma en columnas',
          },
          lab: {
            id: 'column-operation',
            operation: 'addition',
            a: 24.75,
            b: 7.5,
          },
          caption: {
            fr: 'Regarde où se place la virgule de 7,5, puis calcule en partant de la droite.',
            es: 'Fíjate dónde queda la coma de 7,5 y luego calcula empezando por la derecha.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-addition',
            kind: 'input',
            mode: 'number',
            prompt: { fr: 'Calcule 6,45 + 2,7.', es: 'Calcula 6,45 + 2,7.' },
            answers: ['9,15'],
            hint: {
              fr: 'Écris 2,7 avec deux chiffres après la virgule avant de calculer.',
              es: 'Escribe 2,7 con dos cifras después de la coma antes de calcular.',
            },
            explanation: {
              fr: '6,45 + 2,70. Centièmes : 5. Dixièmes : 4 + 7 = 11, tu écris 1 et tu retiens 1. Unités : 6 + 2 + 1 = 9. Résultat : 9,15.',
              es: '6,45 + 2,70. Centésimos: 5. Décimos: 4 + 7 = 11, escribes 1 y llevas 1. Unidades: 6 + 2 + 1 = 9. Resultado: 9,15.',
            },
          },
        },
      ],
    },
    {
      id: 'soustraire',
      title: {
        fr: 'Soustraire quand il manque des chiffres',
        es: 'Restar cuando faltan cifras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Mateo a une corde de 15,2 m. Il en coupe 6,75 m pour attacher sa barque. Il lui reste 15,2 − 6,75.\n\nLe nombre du haut a un seul chiffre après la virgule. Si tu n’écris pas le zéro, tu ne sais pas de quoi retirer les 5 centièmes. Tu écris donc 15,20 − 6,75.',
            es: 'Mateo tiene una cuerda de 15,2 m. Corta 6,75 m para amarrar su bote. Le quedan 15,2 − 6,75.\n\nEl número de arriba tiene una sola cifra después de la coma. Si no escribes el cero, no sabes de dónde quitar los 5 centésimos. Por eso escribes 15,20 − 6,75.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 15,2 − 6,75', es: 'Calcular 15,2 − 6,75' },
          steps: [
            {
              text: {
                fr: 'Pose 15,20 − 6,75, virgules alignées.',
                es: 'Escribe 15,20 − 6,75 con las comas alineadas.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                  { fr: 'dixièmes', es: 'décimos' },
                  { fr: 'centièmes', es: 'centésimos' },
                ],
                rows: [
                  [' ', '1', '5,', '2', '0'],
                  ['−', ' ', '6,', '7', '5'],
                ],
              },
            },
            {
              text: {
                fr: 'Centièmes : 0 − 5, ce n’est pas possible. Tu échanges 1 dixième contre 10 centièmes : 10 − 5 = 5. Il reste 1 dixième en haut.',
                es: 'Centésimos: 0 − 5 no se puede. Cambias 1 décimo por 10 centésimos: 10 − 5 = 5. Arriba queda 1 décimo.',
              },
            },
            {
              text: {
                fr: 'Dixièmes : 1 − 7, ce n’est pas possible. Tu échanges 1 unité contre 10 dixièmes : 11 − 7 = 4. Il reste 4 unités en haut.',
                es: 'Décimos: 1 − 7 no se puede. Cambias 1 unidad por 10 décimos: 11 − 7 = 4. Arriba quedan 4 unidades.',
              },
            },
            {
              text: {
                fr: 'Unités : 4 − 6, ce n’est pas possible. Tu échanges la dizaine contre 10 unités : 14 − 6 = 8.',
                es: 'Unidades: 4 − 6 no se puede. Cambias la decena por 10 unidades: 14 − 6 = 8.',
              },
            },
            {
              text: {
                fr: 'Il reste **8,45 m** de corde. Vérifie avec une addition : 8,45 + 6,75 = 15,20.',
                es: 'Quedan **8,45 m** de cuerda. Comprueba con una suma: 8,45 + 6,75 = 15,20.',
              },
              visual: {
                kind: 'table',
                headers: [
                  ' ',
                  { fr: 'dizaines', es: 'decenas' },
                  { fr: 'unités', es: 'unidades' },
                  { fr: 'dixièmes', es: 'décimos' },
                  { fr: 'centièmes', es: 'centésimos' },
                ],
                rows: [
                  [' ', '1', '5,', '2', '0'],
                  ['−', ' ', '6,', '7', '5'],
                  ['=', ' ', '8,', '4', '5'],
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Une autre façon de faire',
            es: 'Otra manera de hacerlo',
          },
          body: {
            fr: 'Tu as peut-être appris à gérer les retenues autrement, en ajoutant 10 en haut et 1 en bas. Garde la méthode que tu connais : les deux donnent le même résultat.',
            es: 'Tal vez aprendiste a manejar las llevadas de otra manera, sumando 10 arriba y 1 abajo. Conserva el método que conoces: los dos dan el mismo resultado.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'Sans le zéro, tu risques de recopier le 5 de 6,75 tout en bas, comme s’il n’y avait rien à calculer. Or 0 − 5 demande un échange. Écris toujours 15,20 avant de commencer.',
            es: 'Sin el cero, corres el riesgo de copiar abajo el 5 de 6,75, como si no hubiera nada que calcular. Pero 0 − 5 pide un cambio. Escribe siempre 15,20 antes de empezar.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Pose une soustraction',
            es: 'Resuelve una resta en columnas',
          },
          lab: {
            id: 'column-operation',
            operation: 'soustraction',
            a: 20.5,
            b: 8.25,
          },
          caption: {
            fr: 'Écris d’abord le zéro qui manque à 20,5.',
            es: 'Escribe primero el cero que le falta a 20,5.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-soustraction',
            kind: 'choice',
            prompt: {
              fr: 'Avant de calculer 9,3 − 4,58, comment écris-tu l’opération ?',
              es: 'Antes de calcular 9,3 − 4,58, ¿cómo escribes la operación?',
            },
            options: [
              { id: 'a', text: '9,03 − 4,58' },
              { id: 'b', text: '9,30 − 4,58' },
              { id: 'c', text: '93 − 458' },
            ],
            answer: 'b',
            hint: {
              fr: 'Les deux nombres doivent avoir autant de chiffres après la virgule, sans changer de valeur.',
              es: 'Los dos números deben tener la misma cantidad de cifras después de la coma, sin cambiar de valor.',
            },
            explanation: {
              fr: 'Un zéro à la fin de 9,3 donne 9,30 : le nombre ne change pas, et chaque chiffre de 4,58 a un chiffre au-dessus de lui. 9,03 est un autre nombre.',
              es: 'Un cero al final de 9,3 da 9,30: el número no cambia y cada cifra de 4,58 tiene una cifra encima. 9,03 es otro número.',
            },
          },
        },
      ],
    },
    {
      id: 'estimer',
      title: {
        fr: 'Estimer avant de calculer',
        es: 'Estimar antes de calcular',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avant de poser 12,75 + 3,8, Awa arrondit chaque nombre à l’unité la plus proche : 12,75 est proche de 13 et 3,8 est proche de 4. Elle calcule de tête 13 + 4 = 17.\n\nCe résultat approché est un **ordre de grandeur**. On écrit 12,75 + 3,8 ≈ 17. Le signe ≈ se lit « est à peu près égal à ». Le résultat exact, 16,55, est proche de 17 : il est plausible.',
            es: 'Antes de escribir 12,75 + 3,8 en columnas, Awa redondea cada número a la unidad más cercana: 12,75 está cerca de 13 y 3,8 está cerca de 4. Calcula mentalmente 13 + 4 = 17.\n\nEse resultado aproximado es un *ordre de grandeur* (**orden de magnitud**). Se escribe 12,75 + 3,8 ≈ 17. El signo ≈ se lee «es aproximadamente igual a». El resultado exacto, 16,55, está cerca de 17: es razonable.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Arrondir 12,75 à l’unité',
            es: 'Redondear 12,75 a la unidad',
          },
          visual: {
            kind: 'number-line',
            min: 12,
            max: 13,
            step: 0.25,
            labelEvery: 4,
            marks: [{ value: 12.75, label: '12,75' }],
          },
          caption: {
            fr: '12,75 est plus près de 13 que de 12 : on l’arrondit à 13.',
            es: '12,75 está más cerca de 13 que de 12: se redondea a 13.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Une erreur repérée', es: 'Un error descubierto' },
          body: {
            fr: 'Si Awa aligne les chiffres à droite, elle trouve 13,13. Son estimation disait 17 : l’écart est trop grand, elle recommence.',
            es: 'Si Awa alinea las cifras a la derecha, obtiene 13,13. Su estimación decía 17: la diferencia es demasiado grande, así que vuelve a empezar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-estimer',
            kind: 'choice',
            prompt: {
              fr: 'Sans poser l’opération, trouve le résultat de 48,7 − 19,25.',
              es: 'Sin escribir la operación, encuentra el resultado de 48,7 − 19,25.',
            },
            options: [
              { id: 'a', text: '2,945' },
              { id: 'b', text: '67,95' },
              { id: 'c', text: '29,45' },
              { id: 'd', text: '294,5' },
            ],
            answer: 'c',
            hint: {
              fr: 'Arrondis chaque nombre à l’unité et calcule de tête.',
              es: 'Redondea cada número a la unidad y calcula mentalmente.',
            },
            explanation: {
              fr: '48,7 − 19,25 ≈ 49 − 19 = 30. Seul 29,45 est proche de 30. 67,95 est le résultat d’une addition.',
              es: '48,7 − 19,25 ≈ 49 − 19 = 30. Solo 29,45 está cerca de 30. 67,95 es el resultado de una suma.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Pour poser l’opération, on **aligne les virgules** : chaque chiffre se place sous le chiffre du même rang.',
      es: 'Para escribir la operación, **se alinean las comas**: cada cifra se coloca debajo de la cifra de la misma posición.',
    },
    {
      fr: 'On peut écrire des zéros à la fin de la partie décimale sans changer le nombre : 3,8 = 3,80.',
      es: 'Se pueden escribir ceros al final de la parte decimal sin cambiar el número: 3,8 = 3,80.',
    },
    {
      fr: 'On calcule de droite à gauche. 10 centièmes font 1 dixième et 10 dixièmes font 1 unité : c’est ce qui explique les **retenues**.',
      es: 'Se calcula de derecha a izquierda. 10 centésimos forman 1 décimo y 10 décimos forman 1 unidad: eso explica las **llevadas**.',
    },
    {
      fr: 'Un **ordre de grandeur** calculé de tête permet de repérer un résultat impossible.',
      es: 'Un **orden de magnitud** calculado mentalmente permite descubrir un resultado imposible.',
    },
  ],
  terms: [
    {
      term: { fr: 'virgule', es: 'virgule (coma)' },
      definition: {
        fr: 'Le signe qui sépare la partie entière de la partie décimale.',
        es: 'El signo que separa la parte entera de la parte decimal.',
      },
    },
    {
      term: { fr: 'rang', es: 'rang (posición)' },
      definition: {
        fr: 'La place d’un chiffre dans le nombre : dizaines, unités, dixièmes, centièmes.',
        es: 'El lugar de una cifra en el número: decenas, unidades, décimos, centésimos.',
      },
    },
    {
      term: { fr: 'retenue', es: 'retenue (llevada)' },
      definition: {
        fr: 'Le 1 que l’on reporte dans la colonne de gauche quand une colonne donne 10 ou plus.',
        es: 'El 1 que se lleva a la columna de la izquierda cuando una columna da 10 o más.',
      },
    },
    {
      term: { fr: 'arrondir', es: 'arrondir (redondear)' },
      definition: {
        fr: 'Remplacer un nombre par un nombre proche avec lequel on calcule plus vite.',
        es: 'Reemplazar un número por otro cercano con el que se calcula más rápido.',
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
      id: 'aligner-chiffres',
      kind: 'choice',
      prompt: {
        fr: 'Tu poses 23,4 + 5,62. Sous quel chiffre de 23,4 écris-tu le 5 de 5,62 ?',
        es: 'Escribes 23,4 + 5,62 en columnas. ¿Debajo de qué cifra de 23,4 escribes el 5 de 5,62?',
      },
      options: [
        { id: 'a', text: { fr: 'sous le 2', es: 'debajo del 2' } },
        { id: 'b', text: { fr: 'sous le 3', es: 'debajo del 3' } },
        { id: 'c', text: { fr: 'sous le 4', es: 'debajo del 4' } },
      ],
      answer: 'b',
      hint: {
        fr: 'Que compte le 5 dans 5,62 ? Cherche le chiffre du même rang dans 23,4.',
        es: '¿Qué cuenta el 5 en 5,62? Busca la cifra de la misma posición en 23,4.',
      },
      explanation: {
        fr: 'Le 5 de 5,62 compte des unités. Dans 23,4, le chiffre des unités est le 3. Les deux virgules sont alors alignées.',
        es: 'El 5 de 5,62 cuenta unidades. En 23,4, la cifra de las unidades es el 3. Así las dos comas quedan alineadas.',
      },
    },
    {
      id: 'zeros-fin',
      kind: 'multi',
      prompt: {
        fr: 'Quelles écritures désignent le même nombre que 4,5 ?',
        es: '¿Qué escrituras representan el mismo número que 4,5?',
      },
      options: [
        { id: 'a', text: '4,50' },
        { id: 'b', text: '4,05' },
        { id: 'c', text: '4,500' },
        { id: 'd', text: '45' },
        { id: 'e', text: '0,45' },
      ],
      answers: ['a', 'c'],
      hint: {
        fr: 'Un zéro ne change rien seulement s’il est écrit à la fin de la partie décimale.',
        es: 'Un cero no cambia nada solo si está escrito al final de la parte decimal.',
      },
      explanation: {
        fr: '4,50 et 4,500 ont 4 unités et 5 dixièmes, comme 4,5. Dans 4,05, le 5 compte des centièmes. 45 et 0,45 n’ont pas 4 unités.',
        es: '4,50 y 4,500 tienen 4 unidades y 5 décimos, como 4,5. En 4,05, el 5 cuenta centésimos. 45 y 0,45 no tienen 4 unidades.',
      },
    },
    {
      id: 'rangs',
      kind: 'match',
      prompt: {
        fr: 'Dans 27,38, relie chaque chiffre à son rang.',
        es: 'En 27,38, une cada cifra con su posición.',
      },
      pairs: [
        { id: 'diz', left: '2', right: { fr: 'dizaines', es: 'decenas' } },
        { id: 'uni', left: '7', right: { fr: 'unités', es: 'unidades' } },
        { id: 'dix', left: '3', right: { fr: 'dixièmes', es: 'décimos' } },
        {
          id: 'cen',
          left: '8',
          right: { fr: 'centièmes', es: 'centésimos' },
        },
      ],
      hint: {
        fr: 'Repère la virgule : le chiffre juste avant elle compte les unités.',
        es: 'Busca la coma: la cifra que está justo antes cuenta las unidades.',
      },
      explanation: {
        fr: 'Avant la virgule : 2 dizaines et 7 unités. Après la virgule : 3 dixièmes, puis 8 centièmes.',
        es: 'Antes de la coma: 2 decenas y 7 unidades. Después de la coma: 3 décimos y luego 8 centésimos.',
      },
    },
    {
      id: 'etapes',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes d’une addition posée, de la première à la dernière.',
        es: 'Ordena los pasos de una suma en columnas, del primero al último.',
      },
      items: [
        {
          id: 'estimer',
          text: {
            fr: 'Estimer le résultat de tête.',
            es: 'Estimar el resultado mentalmente.',
          },
        },
        {
          id: 'poser',
          text: {
            fr: 'Poser l’opération : virgules alignées, zéros écrits.',
            es: 'Escribir la operación: comas alineadas, ceros escritos.',
          },
        },
        {
          id: 'calculer',
          text: {
            fr: 'Calculer colonne par colonne, en partant de la droite.',
            es: 'Calcular columna por columna, empezando por la derecha.',
          },
        },
        {
          id: 'comparer',
          text: {
            fr: 'Comparer le résultat à l’estimation.',
            es: 'Comparar el resultado con la estimación.',
          },
        },
      ],
      hint: {
        fr: 'L’estimation sert deux fois : au début pour prévoir, à la fin pour vérifier.',
        es: 'La estimación sirve dos veces: al principio para prever y al final para comprobar.',
      },
      explanation: {
        fr: 'On prévoit d’abord, on pose, on calcule de droite à gauche, puis on vérifie que le résultat est proche de l’estimation.',
        es: 'Primero se prevé, luego se escribe la operación, se calcula de derecha a izquierda y se comprueba que el resultado esté cerca de la estimación.',
      },
    },
    {
      id: 'addition-sans-retenue',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 3,4 + 2,5.', es: 'Calcula 3,4 + 2,5.' },
      answers: ['5,9'],
      hint: {
        fr: 'Additionne les dixièmes entre eux, puis les unités entre elles.',
        es: 'Suma los décimos entre sí y luego las unidades entre sí.',
      },
      explanation: {
        fr: 'Dixièmes : 4 + 5 = 9. Unités : 3 + 2 = 5. Résultat : 5,9.',
        es: 'Décimos: 4 + 5 = 9. Unidades: 3 + 2 = 5. Resultado: 5,9.',
      },
    },
    {
      id: 'addition-retenue',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 7,85 + 4,6.', es: 'Calcula 7,85 + 4,6.' },
      answers: ['12,45'],
      hint: {
        fr: 'Écris 4,60. Les dixièmes vont dépasser 10 : pense à la retenue.',
        es: 'Escribe 4,60. Los décimos van a pasar de 10: acuérdate de la llevada.',
      },
      explanation: {
        fr: '7,85 + 4,60. Centièmes : 5. Dixièmes : 8 + 6 = 14, tu écris 4 et tu retiens 1. Unités : 7 + 4 + 1 = 12. Résultat : 12,45.',
        es: '7,85 + 4,60. Centésimos: 5. Décimos: 8 + 6 = 14, escribes 4 y llevas 1. Unidades: 7 + 4 + 1 = 12. Resultado: 12,45.',
      },
    },
    {
      id: 'soustraction-zero',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 8,2 − 3,47.', es: 'Calcula 8,2 − 3,47.' },
      answers: ['4,73'],
      hint: {
        fr: 'Écris 8,20 avant de commencer, puis vérifie avec une addition.',
        es: 'Escribe 8,20 antes de empezar y luego comprueba con una suma.',
      },
      explanation: {
        fr: '8,20 − 3,47. Centièmes : 10 − 7 = 3. Dixièmes : il en reste 1, donc 11 − 4 = 7. Unités : il en reste 7, donc 7 − 3 = 4. Résultat : 4,73.',
        es: '8,20 − 3,47. Centésimos: 10 − 7 = 3. Décimos: queda 1, entonces 11 − 4 = 7. Unidades: quedan 7, entonces 7 − 3 = 4. Resultado: 4,73.',
      },
    },
    {
      id: 'entier-moins-decimal',
      kind: 'choice',
      prompt: { fr: 'Calcule 12 − 4,35.', es: 'Calcula 12 − 4,35.' },
      options: [
        { id: 'a', text: '8,35' },
        { id: 'b', text: '8,65' },
        { id: 'c', text: '7,65' },
        { id: 'd', text: '7,35' },
      ],
      answer: 'c',
      hint: {
        fr: 'Écris 12 avec une virgule et deux zéros.',
        es: 'Escribe 12 con una coma y dos ceros.',
      },
      explanation: {
        fr: '12,00 − 4,35 = 7,65. Vérifie : 7,65 + 4,35 = 12. Avec 8,35, on a seulement calculé 12 − 4 et recopié les chiffres après la virgule.',
        es: '12,00 − 4,35 = 7,65. Comprueba: 7,65 + 4,35 = 12. Con 8,35, solo se calculó 12 − 4 y se copiaron las cifras después de la coma.',
      },
    },
    {
      id: 'estimation',
      kind: 'cloze',
      prompt: {
        fr: 'Complète l’estimation en arrondissant chaque nombre à l’unité.',
        es: 'Completa la estimación redondeando cada número a la unidad.',
      },
      text: '37,8 + 12,15 ≈ {1} + {2} = {3}',
      gaps: [
        { id: '1', options: ['37', '38', '40'], answer: 1 },
        { id: '2', options: ['12', '13', '15'], answer: 0 },
        { id: '3', options: ['49', '51', '50'], answer: 2 },
      ],
      hint: {
        fr: '37,8 est-il plus près de 37 ou de 38 ?',
        es: '¿37,8 está más cerca de 37 o de 38?',
      },
      explanation: {
        fr: '37,8 est plus près de 38 et 12,15 est plus près de 12. 38 + 12 = 50. Le résultat exact est 49,95.',
        es: '37,8 está más cerca de 38 y 12,15 está más cerca de 12. 38 + 12 = 50. El resultado exacto es 49,95.',
      },
    },
    {
      id: 'erreur-classique',
      kind: 'truefalse',
      prompt: '6,7 + 2,45 = 8,52',
      answer: false,
      hint: {
        fr: 'Estime : 7 + 2. Puis écris 6,70 et calcule.',
        es: 'Estima: 7 + 2. Luego escribe 6,70 y calcula.',
      },
      explanation: {
        fr: 'Faux. 6,70 + 2,45 = 9,15. Pour trouver 8,52, on a additionné 7 et 45 comme des entiers, alors que le 7 compte des dixièmes.',
        es: 'Falso. 6,70 + 2,45 = 9,15. Para obtener 8,52 se sumaron 7 y 45 como enteros, aunque el 7 cuenta décimos.',
      },
    },
    {
      id: 'probleme-course',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ibrahim court 2,75 km le matin et 3,5 km l’après-midi. Quelle distance a-t-il parcourue dans la journée ?',
        es: 'Ibrahim corre 2,75 km por la mañana y 3,5 km por la tarde. ¿Qué distancia corrió en el día?',
      },
      answers: ['6,25'],
      suffix: 'km',
      hint: {
        fr: 'Les deux distances s’ajoutent. Écris 3,50.',
        es: 'Las dos distancias se suman. Escribe 3,50.',
      },
      explanation: {
        fr: '2,75 + 3,50 = 6,25. Ibrahim a couru 6,25 km. Estimation : 3 + 4 = 7, c’est cohérent.',
        es: '2,75 + 3,50 = 6,25. Ibrahim corrió 6,25 km. Estimación: 3 + 4 = 7, es coherente.',
      },
    },
    {
      id: 'probleme-monnaie',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Sofia achète un cahier à 3,65 € et un stylo à 1,80 €. Elle paie avec un billet de 10 €. Combien lui rend-on ?',
        es: 'Sofia compra un cuaderno de 3,65 € y un bolígrafo de 1,80 €. Paga con un billete de 10 €. ¿Cuánto le devuelven?',
      },
      answers: ['4,55'],
      suffix: '€',
      hint: {
        fr: 'Deux calculs : d’abord ce qu’elle dépense, puis ce qui reste sur 10 €.',
        es: 'Dos cálculos: primero lo que gasta y luego lo que queda de 10 €.',
      },
      explanation: {
        fr: 'Elle dépense 3,65 + 1,80 = 5,45 €. On lui rend 10,00 − 5,45 = 4,55 €.',
        es: 'Gasta 3,65 + 1,80 = 5,45 €. Le devuelven 10,00 − 5,45 = 4,55 €.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-aligner',
      kind: 'choice',
      prompt: {
        fr: 'Tu poses 7,25 + 13,6. Quel chiffre de 13,6 se place sous le 2 de 7,25 ?',
        es: 'Escribes 7,25 + 13,6 en columnas. ¿Qué cifra de 13,6 se coloca debajo del 2 de 7,25?',
      },
      options: [
        { id: 'a', text: '1' },
        { id: 'b', text: '3' },
        { id: 'c', text: '6' },
      ],
      answer: 'c',
      explanation: {
        fr: 'Le 2 de 7,25 compte des dixièmes. Dans 13,6, le chiffre des dixièmes est le 6.',
        es: 'El 2 de 7,25 cuenta décimos. En 13,6, la cifra de los décimos es el 6.',
      },
    },
    {
      id: 'quiz-zeros',
      kind: 'truefalse',
      prompt: {
        fr: '2,6 et 2,06 sont deux écritures du même nombre.',
        es: '2,6 y 2,06 son dos escrituras del mismo número.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Dans 2,6, le 6 compte des dixièmes. Dans 2,06, il compte des centièmes. 2,6 est égal à 2,60.',
        es: 'Falso. En 2,6, el 6 cuenta décimos. En 2,06, cuenta centésimos. 2,6 es igual a 2,60.',
      },
    },
    {
      id: 'quiz-retenue',
      kind: 'cloze',
      prompt: {
        fr: 'Complète pour expliquer la retenue.',
        es: 'Completa para explicar la llevada.',
      },
      text: {
        fr: '7 dixièmes + 8 dixièmes = {1} dixièmes = {2} unité et {3} dixièmes',
        es: '7 décimos + 8 décimos = {1} décimos = {2} unidad y {3} décimos',
      },
      gaps: [
        { id: '1', options: ['1,5', '15', '78'], answer: 1 },
        { id: '2', options: ['1', '5', '15'], answer: 0 },
        { id: '3', options: ['1', '15', '5'], answer: 2 },
      ],
      explanation: {
        fr: '7 + 8 = 15 dixièmes. 10 dixièmes font 1 unité : il reste 5 dixièmes. On écrit 5 et on retient 1 unité.',
        es: '7 + 8 = 15 décimos. 10 décimos forman 1 unidad: quedan 5 décimos. Se escribe 5 y se lleva 1 unidad.',
      },
    },
    {
      id: 'quiz-addition',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 15,48 + 6,7.', es: 'Calcula 15,48 + 6,7.' },
      answers: ['22,18'],
      explanation: {
        fr: '15,48 + 6,70. Centièmes : 8. Dixièmes : 4 + 7 = 11, on retient 1. Unités : 5 + 6 + 1 = 12, on retient 1. Dizaines : 1 + 1 = 2. Résultat : 22,18.',
        es: '15,48 + 6,70. Centésimos: 8. Décimos: 4 + 7 = 11, se lleva 1. Unidades: 5 + 6 + 1 = 12, se lleva 1. Decenas: 1 + 1 = 2. Resultado: 22,18.',
      },
    },
    {
      id: 'quiz-soustraction',
      kind: 'input',
      mode: 'number',
      prompt: { fr: 'Calcule 20,5 − 7,82.', es: 'Calcula 20,5 − 7,82.' },
      answers: ['12,68'],
      explanation: {
        fr: 'On écrit 20,50 − 7,82 = 12,68. Vérification : 12,68 + 7,82 = 20,50.',
        es: 'Se escribe 20,50 − 7,82 = 12,68. Comprobación: 12,68 + 7,82 = 20,50.',
      },
    },
    {
      id: 'quiz-entier',
      kind: 'choice',
      prompt: { fr: 'Calcule 9 − 2,45.', es: 'Calcula 9 − 2,45.' },
      options: [
        { id: 'a', text: '7,45' },
        { id: 'b', text: '7,55' },
        { id: 'c', text: '6,45' },
        { id: 'd', text: '6,55' },
      ],
      answer: 'd',
      explanation: {
        fr: '9,00 − 2,45 = 6,55. Vérification : 6,55 + 2,45 = 9.',
        es: '9,00 − 2,45 = 6,55. Comprobación: 6,55 + 2,45 = 9.',
      },
    },
    {
      id: 'quiz-estimation',
      kind: 'choice',
      prompt: {
        fr: 'Une seule de ces réponses peut être le résultat de 29,7 + 41,25. Laquelle ?',
        es: 'Solo una de estas respuestas puede ser el resultado de 29,7 + 41,25. ¿Cuál?',
      },
      options: [
        { id: 'a', text: '7,095' },
        { id: 'b', text: '44,22' },
        { id: 'c', text: '70,95' },
        { id: 'd', text: '709,5' },
      ],
      answer: 'c',
      explanation: {
        fr: '29,7 + 41,25 ≈ 30 + 41 = 71. Seul 70,95 est proche de 71.',
        es: '29,7 + 41,25 ≈ 30 + 41 = 71. Solo 70,95 está cerca de 71.',
      },
    },
    {
      id: 'quiz-probleme',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une planche mesure 2,4 m. Yuki en coupe un morceau de 0,85 m. Quelle longueur de planche reste-t-il ?',
        es: 'Una tabla mide 2,4 m. Yuki corta un pedazo de 0,85 m. ¿Qué longitud de tabla queda?',
      },
      answers: ['1,55'],
      suffix: 'm',
      explanation: {
        fr: '2,40 − 0,85 = 1,55. Il reste 1,55 m de planche.',
        es: '2,40 − 0,85 = 1,55. Quedan 1,55 m de tabla.',
      },
    },
  ],
  flashcards: [
    {
      id: 'aligner',
      front: {
        fr: 'Que faut-il aligner pour poser une addition de nombres décimaux ?',
        es: '¿Qué hay que alinear para sumar números decimales en columnas?',
      },
      back: {
        fr: 'Les virgules. Chaque chiffre est alors sous le chiffre du même rang.',
        es: 'Las comas. Así cada cifra queda debajo de la cifra de la misma posición.',
      },
    },
    {
      id: 'zero-fin',
      front: {
        fr: '3,8 et 3,80 : est-ce le même nombre ?',
        es: '3,8 y 3,80: ¿son el mismo número?',
      },
      back: {
        fr: 'Oui. 8 dixièmes font 80 centièmes.',
        es: 'Sí. 8 décimos son 80 centésimos.',
      },
    },
    {
      id: 'virgule-entier',
      front: {
        fr: 'Où est la virgule dans le nombre entier 12 ?',
        es: '¿Dónde está la coma en el número entero 12?',
      },
      back: {
        fr: 'Après le chiffre des unités : 12 = 12,0.',
        es: 'Después de la cifra de las unidades: 12 = 12,0.',
      },
    },
    {
      id: 'dix-dixiemes',
      front: {
        fr: 'Combien de dixièmes faut-il pour faire 1 unité ?',
        es: '¿Cuántos décimos hacen falta para formar 1 unidad?',
      },
      back: { fr: '10 dixièmes.', es: '10 décimos.' },
    },
    {
      id: 'signe-environ',
      front: {
        fr: 'Que veut dire le signe ≈ ?',
        es: '¿Qué significa el signo ≈?',
      },
      back: {
        fr: '« Est à peu près égal à ».',
        es: '«Es aproximadamente igual a».',
      },
    },
    {
      id: 'estimation',
      front: {
        fr: 'Donne un ordre de grandeur de 19,8 + 5,1.',
        es: 'Da un orden de magnitud de 19,8 + 5,1.',
      },
      back: '20 + 5 = 25',
    },
    {
      id: 'calcul-rapide',
      front: '4,5 + 2,5 = ?',
      back: '7',
    },
  ],
}
