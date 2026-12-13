import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_NOMBRES_DECIMAUX: Lesson = {
  slug: 'nombres-decimaux',
  title: {
    fr: 'Les nombres décimaux : écrire, placer, comparer',
    es: 'Los números decimales: escribir, situar, comparar',
  },
  summary: {
    fr: 'Entre deux nombres entiers, il y a d’autres nombres. Tu vas les écrire avec une virgule, les placer sur une droite graduée et les comparer rang par rang.',
    es: 'Entre dos números enteros hay otros números. Vas a escribirlos con una coma, situarlos en una recta numérica y compararlos posición por posición.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais passer d’une fraction décimale à une écriture à virgule, et l’inverse.',
      es: 'Sé pasar de una fracción decimal a una escritura con coma, y al revés.',
    },
    {
      fr: 'Je sais dire la partie entière d’un nombre décimal et ce que vaut chaque chiffre.',
      es: 'Sé decir la parte entera de un número decimal y cuánto vale cada cifra.',
    },
    {
      fr: 'Je sais placer un nombre décimal sur une droite graduée.',
      es: 'Sé situar un número decimal en una recta numérica.',
    },
    {
      fr: 'Je sais comparer et ranger des nombres décimaux.',
      es: 'Sé comparar y ordenar números decimales.',
    },
    {
      fr: 'Je sais intercaler un nombre décimal entre deux autres.',
      es: 'Sé intercalar un número decimal entre otros dos.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'dixiemes-centiemes-milliemes',
      title: {
        fr: 'Couper l’unité en 10, en 100, en 1 000',
        es: 'Cortar la unidad en 10, en 100, en 1 000',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Linh mesure une pousse de haricot : elle dépasse 3 cm sans atteindre 4 cm. Les nombres entiers ne suffisent plus. Sur sa règle, chaque centimètre est coupé en 10 parts égales : des **dixièmes**. La pousse mesure 3 cm et 7 dixièmes.\n\nUn dixième, c’est 1/10 de l’unité. Si on coupe chaque dixième en 10, on obtient des **centièmes** : il en faut 100 pour faire une unité. En coupant encore chaque centième en 10, on obtient des **millièmes** : il en faut 1 000.',
            es: 'Linh mide un brote de frijol: pasa de 3 cm sin llegar a 4 cm. Los números enteros ya no alcanzan. En su regla, cada centímetro está cortado en 10 partes iguales: son *dixièmes* (**décimas**). El brote mide 3 cm y 7 décimas.\n\nUna décima es 1/10 de la unidad. Si se corta cada décima en 10, se obtienen *centièmes* (**centésimas**): hacen falta 100 para formar una unidad. Si se corta otra vez cada centésima en 10, se obtienen *millièmes* (**milésimas**): hacen falta 1 000.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '37 centièmes du carré',
            es: '37 centésimas del cuadrado',
          },
          visual: { kind: 'grid', rows: 10, cols: 10, filled: 37 },
          caption: {
            fr: 'Le grand carré est l’unité. Une case vaut 1 centième. Une ligne de 10 cases vaut 1 dixième : ici, 3 lignes entières et 7 cases.',
            es: 'El cuadrado grande es la unidad. Una casilla vale 1 centésima. Una fila de 10 casillas vale 1 décima: aquí hay 3 filas enteras y 7 casillas.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Dix fois plus petit à chaque fois',
            es: 'Diez veces más pequeño cada vez',
          },
          body: {
            fr: '1 unité = 10 dixièmes = 100 centièmes = 1 000 millièmes.\n\n1 dixième = 10 centièmes. 1 centième = 10 millièmes.',
            es: '1 unidad = 10 décimas = 100 centésimas = 1 000 milésimas.\n\n1 décima = 10 centésimas. 1 centésima = 10 milésimas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Colorie des dixièmes et des centièmes',
            es: 'Colorea décimas y centésimas',
          },
          lab: { id: 'decimal-grid', mode: 'decimal' },
          caption: {
            fr: 'Le carré entier vaut 1. Regarde comment l’écriture à virgule change quand tu colories une case de plus.',
            es: 'El cuadrado entero vale 1. Mira cómo cambia la escritura con coma cuando coloreas una casilla más.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-centiemes-dans-dixiemes',
            kind: 'choice',
            prompt: {
              fr: 'Combien de centièmes faut-il pour faire 3 dixièmes ?',
              es: '¿Cuántas centésimas hacen falta para formar 3 décimas?',
            },
            options: [
              { id: 'a', text: '3' },
              { id: 'b', text: '13' },
              { id: 'c', text: '30' },
              { id: 'd', text: '300' },
            ],
            answer: 'c',
            hint: {
              fr: 'Sur le carré, un dixième est une ligne de 10 cases.',
              es: 'En el cuadrado, una décima es una fila de 10 casillas.',
            },
            explanation: {
              fr: '1 dixième = 10 centièmes, donc 3 dixièmes = 30 centièmes.',
              es: '1 décima = 10 centésimas, así que 3 décimas = 30 centésimas.',
            },
          },
        },
      ],
    },
    {
      id: 'ecriture-a-virgule',
      title: {
        fr: 'De la fraction décimale à la virgule',
        es: 'De la fracción decimal a la coma',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **fraction décimale** a pour dénominateur 10, 100 ou 1 000. La pousse de Linh mesure 37 dixièmes de centimètre : 37/10. Dans 37 dixièmes, il y a 30 dixièmes, soit 3 unités, et encore 7 dixièmes : 37/10 = 3 + 7/10.\n\nOn l’écrit plus vite avec une virgule : **3,7**. À gauche de la virgule, la **partie entière** : 3. À droite, la **partie décimale** : 7 dixièmes. Un nombre qui peut s’écrire ainsi est un **nombre décimal**.',
            es: 'Una *fraction décimale* (**fracción decimal**) tiene como denominador 10, 100 o 1 000. El brote de Linh mide 37 décimas de centímetro: 37/10. En 37 décimas hay 30 décimas, es decir, 3 unidades, y 7 décimas más: 37/10 = 3 + 7/10.\n\nSe escribe más rápido con una coma: **3,7**. A la izquierda de la coma está la *partie entière* (**parte entera**): 3. A la derecha, la *partie décimale* (**parte decimal**): 7 décimas. Un número que se puede escribir así es un *nombre décimal* (**número decimal**).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Chaque chiffre a son rang',
            es: 'Cada cifra tiene su posición',
          },
          headers: [
            { fr: 'Nombre', es: 'Número' },
            { fr: 'dizaines', es: 'decenas' },
            { fr: 'unités', es: 'unidades' },
            { fr: 'dixièmes', es: 'décimas' },
            { fr: 'centièmes', es: 'centésimas' },
            { fr: 'millièmes', es: 'milésimas' },
          ],
          rows: [
            ['3,7', ' ', '3', '7', '0', '0'],
            ['12,05', '1', '2', '0', '5', '0'],
            ['0,248', ' ', '0', '2', '4', '8'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Des zéros qui ne changent rien',
            es: 'Ceros que no cambian nada',
          },
          body: {
            fr: 'Un rang vide se lit comme un zéro : 3,7 = 3,70 = 3,700. Les zéros écrits à droite de la partie décimale ne changent pas le nombre.',
            es: 'Una posición vacía se lee como un cero: 3,7 = 3,70 = 3,700. Los ceros escritos a la derecha de la parte decimal no cambian el número.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Écrire 1 205/100 avec une virgule',
            es: 'Escribir 1 205/100 con una coma',
          },
          steps: [
            {
              text: {
                fr: 'Le dénominateur est 100 : on compte des centièmes. Il faut 100 centièmes pour faire 1 unité.',
                es: 'El denominador es 100: se cuentan centésimas. Hacen falta 100 centésimas para formar 1 unidad.',
              },
            },
            {
              text: {
                fr: 'Dans 1 205 centièmes, il y a 1 200 centièmes, soit 12 unités, et il reste 5 centièmes : 1 205/100 = 12 + 5/100.',
                es: 'En 1 205 centésimas hay 1 200 centésimas, es decir, 12 unidades, y sobran 5 centésimas: 1 205/100 = 12 + 5/100.',
              },
            },
            {
              text: {
                fr: '5 centièmes, c’est 0 dixième et 5 centièmes. On écrit **12,05** : le zéro garde la place des dixièmes.',
                es: '5 centésimas son 0 décimas y 5 centésimas. Se escribe **12,05**: el cero guarda el lugar de las décimas.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le zéro qui garde la place',
            es: 'El cero que guarda el lugar',
          },
          body: {
            fr: '5 centièmes s’écrit 0,05, avec un zéro au rang des dixièmes. Sans ce zéro, on lit 0,5, c’est-à-dire 5 dixièmes : dix fois plus.',
            es: '5 centésimas se escribe 0,05, con un cero en la posición de las décimas. Sin ese cero se lee 0,5, es decir, 5 décimas: diez veces más.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Un chiffre dans chaque colonne',
            es: 'Una cifra en cada columna',
          },
          lab: { id: 'place-value', decimals: true, start: 12.05 },
          caption: {
            fr: 'Change les dixièmes, les centièmes ou les millièmes et regarde l’écriture à virgule suivre.',
            es: 'Cambia las décimas, las centésimas o las milésimas y mira cómo cambia la escritura con coma.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fraction-vers-virgule',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis l’écriture à virgule.',
              es: 'Elige la escritura con coma.',
            },
            text: '407/100 = {1}     63/1000 = {2}',
            gaps: [
              { id: '1', options: ['4,07', '40,7', '4,7'], answer: 0 },
              { id: '2', options: ['0,63', '0,063', '6,3'], answer: 1 },
            ],
            hint: {
              fr: 'Combien de centièmes font une unité ? Combien de millièmes ?',
              es: '¿Cuántas centésimas forman una unidad? ¿Cuántas milésimas?',
            },
            explanation: {
              fr: '407 centièmes font 4 unités et 7 centièmes : 4,07. 63 millièmes font 0 dixième, 6 centièmes et 3 millièmes : 0,063.',
              es: '407 centésimas son 4 unidades y 7 centésimas: 4,07. 63 milésimas son 0 décimas, 6 centésimas y 3 milésimas: 0,063.',
            },
          },
        },
      ],
    },
    {
      id: 'droite-graduee',
      title: {
        fr: 'Placer un nombre décimal sur une droite graduée',
        es: 'Situar un número decimal en una recta numérica',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur une droite graduée, entre 3 et 4, dix petits intervalles coupent l’unité : chaque graduation avance de 1 dixième. Le nombre 3,7 est sur la septième graduation après 3.\n\nPour placer 3,72, il faut regarder de plus près. Entre 3,7 et 3,8, on coupe encore en dix : chaque pas vaut alors 1 centième, et 3,72 est sur la deuxième graduation après 3,7.',
            es: 'En una recta numérica, entre 3 y 4, diez intervalos pequeños cortan la unidad: cada marca avanza 1 décima. El número 3,7 está en la séptima marca después de 3.\n\nPara situar 3,72 hay que mirar más de cerca. Entre 3,7 y 3,8 se corta otra vez en diez: cada paso vale entonces 1 centésima, y 3,72 está en la segunda marca después de 3,7.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Entre 3 et 4 : des dixièmes',
            es: 'Entre 3 y 4: décimas',
          },
          visual: {
            kind: 'number-line',
            min: 3,
            max: 4,
            step: 0.1,
            labelEvery: 10,
            marks: [{ value: 3.7, label: '3,7' }],
          },
          caption: {
            fr: 'Dix intervalles entre 3 et 4 : un pas vaut 0,1.',
            es: 'Diez intervalos entre 3 y 4: un paso vale 0,1.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Entre 3,7 et 3,8 : des centièmes',
            es: 'Entre 3,7 y 3,8: centésimas',
          },
          visual: {
            kind: 'number-line',
            min: 3.7,
            max: 3.8,
            step: 0.01,
            labelEvery: 10,
            marks: [{ value: 3.72, label: '3,72' }],
          },
          caption: {
            fr: 'Dix intervalles entre 3,7 et 3,8 : un pas vaut 0,01.',
            es: 'Diez intervalos entre 3,7 y 3,8: un paso vale 0,01.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Avant de placer', es: 'Antes de situar' },
          body: {
            fr: 'Repère deux nombres écrits sur la droite et compte les intervalles entre eux. Tu sais alors ce que vaut un pas : 1 dixième, 1 centième ou 1 millième.',
            es: 'Busca dos números escritos en la recta y cuenta los intervalos que hay entre ellos. Así sabes cuánto vale un paso: 1 décima, 1 centésima o 1 milésima.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Place des dixièmes', es: 'Sitúa décimas' },
          lab: {
            id: 'number-line',
            min: 0,
            max: 2,
            step: 0.1,
            labelEvery: 10,
            targets: [0.5, 1.3, 0.9, 1.8],
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Place des centièmes', es: 'Sitúa centésimas' },
          lab: {
            id: 'number-line',
            min: 3,
            max: 3.2,
            step: 0.01,
            labelEvery: 10,
            targets: [3.05, 3.12, 3.09, 3.17],
          },
          caption: {
            fr: 'Ici, un pas vaut 1 centième. Les nombres écrits sont 3 ; 3,1 et 3,2.',
            es: 'Aquí un paso vale 1 centésima. Los números escritos son 3; 3,1 y 3,2.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lire-droite',
            kind: 'choice',
            prompt: {
              fr: 'Quel nombre la flèche montre-t-elle ?',
              es: '¿Qué número señala la flecha?',
            },
            visual: {
              kind: 'number-line',
              min: 5,
              max: 6,
              step: 0.1,
              labelEvery: 10,
              marks: [{ value: 5.4, label: '?' }],
            },
            options: [
              { id: 'a', text: '4,5' },
              { id: 'b', text: '5,04' },
              { id: 'c', text: '5,4' },
              { id: 'd', text: '54' },
            ],
            answer: 'c',
            hint: {
              fr: 'Compte les graduations à partir de 5. Que vaut un pas ?',
              es: 'Cuenta las marcas a partir de 5. ¿Cuánto vale un paso?',
            },
            explanation: {
              fr: 'Dix intervalles entre 5 et 6 : un pas vaut 1 dixième. La flèche est sur la quatrième graduation après 5 : 5,4.',
              es: 'Diez intervalos entre 5 y 6: un paso vale 1 décima. La flecha está en la cuarta marca después de 5: 5,4.',
            },
          },
        },
      ],
    },
    {
      id: 'comparer',
      title: {
        fr: 'Comparer deux nombres décimaux',
        es: 'Comparar dos números decimales',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au saut en longueur, Yanis saute 3,9 m et Sofía 3,12 m. Qui a sauté le plus loin ? On compare d’abord les parties entières : 3 et 3, c’est pareil. On passe aux dixièmes : 9 pour Yanis, 1 pour Sofía. 9 > 1, donc **3,9 > 3,12**. Yanis a sauté le plus loin.',
            es: 'En salto de longitud, Yanis salta 3,9 m y Sofía 3,12 m. ¿Quién saltó más lejos? Primero se comparan las partes enteras: 3 y 3, son iguales. Se pasa a las décimas: 9 para Yanis, 1 para Sofía. 9 > 1, así que **3,9 > 3,12**. Yanis saltó más lejos.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège de 3,12 et 3,9',
            es: 'La trampa de 3,12 y 3,9',
          },
          body: {
            fr: '12 est plus grand que 9, et pourtant 3,12 est plus petit que 3,9. Après la virgule, on compare rang par rang, en commençant par les dixièmes.\n\nPour t’aider, écris autant de chiffres après la virgule dans les deux nombres : 3,12 et 3,90. 90 centièmes, c’est plus que 12 centièmes.',
            es: '12 es mayor que 9 y, sin embargo, 3,12 es menor que 3,9. Después de la coma se compara posición por posición, empezando por las décimas.\n\nPara ayudarte, escribe la misma cantidad de cifras después de la coma en los dos números: 3,12 y 3,90. 90 centésimas son más que 12 centésimas.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '3,12 et 3,9 sur la droite',
            es: '3,12 y 3,9 en la recta',
          },
          visual: {
            kind: 'number-line',
            min: 3,
            max: 4,
            step: 0.1,
            labelEvery: 10,
            marks: [
              { value: 3.12, label: '3,12' },
              { value: 3.9, label: '3,9' },
            ],
          },
          caption: {
            fr: '3,12 est juste après 3,1. 3,9 est presque à 4.',
            es: '3,12 está justo después de 3,1. 3,9 está casi en 4.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Comparer 7,35 et 7,305',
            es: 'Comparar 7,35 y 7,305',
          },
          steps: [
            {
              text: {
                fr: 'Parties entières : 7 et 7. Égalité.',
                es: 'Partes enteras: 7 y 7. Iguales.',
              },
            },
            {
              text: {
                fr: 'Dixièmes : 3 et 3. Encore égalité.',
                es: 'Décimas: 3 y 3. Otra vez iguales.',
              },
            },
            {
              text: {
                fr: 'Centièmes : 5 dans 7,35 et 0 dans 7,305. 5 > 0.',
                es: 'Centésimas: 5 en 7,35 y 0 en 7,305. 5 > 0.',
              },
            },
            {
              text: {
                fr: 'Donc **7,35 > 7,305**. Pour vérifier, écris trois chiffres après la virgule : 7,350 et 7,305. 350 millièmes, c’est plus que 305 millièmes.',
                es: 'Entonces **7,35 > 7,305**. Para comprobarlo, escribe tres cifras después de la coma: 7,350 y 7,305. 350 milésimas son más que 305 milésimas.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-signes-decimaux',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le bon signe.',
              es: 'Elige el signo correcto.',
            },
            text: '4,5 {1} 4,15     0,8 {2} 0,80     6,07 {3} 6,7',
            gaps: [
              { id: '1', options: ['<', '=', '>'], answer: 2 },
              { id: '2', options: ['<', '=', '>'], answer: 1 },
              { id: '3', options: ['<', '=', '>'], answer: 0 },
            ],
            hint: {
              fr: 'Écris les deux nombres avec autant de chiffres après la virgule.',
              es: 'Escribe los dos números con la misma cantidad de cifras después de la coma.',
            },
            explanation: {
              fr: '4,50 > 4,15 : 5 dixièmes contre 1 dixième. 0,8 = 0,80 : le zéro de droite ne change rien. 6,07 < 6,70 : 0 dixième contre 7 dixièmes.',
              es: '4,50 > 4,15: 5 décimas contra 1 décima. 0,8 = 0,80: el cero de la derecha no cambia nada. 6,07 < 6,70: 0 décimas contra 7 décimas.',
            },
          },
        },
      ],
    },
    {
      id: 'ranger-intercaler',
      title: {
        fr: 'Ranger, encadrer, intercaler',
        es: 'Ordenar, situar entre dos números, intercalar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour **ranger** plusieurs nombres décimaux, écris-les avec le même nombre de chiffres après la virgule, puis compare. 5,2 ; 5,08 et 5,19 deviennent 5,20 ; 5,08 et 5,19. Du plus petit au plus grand : 5,08 < 5,19 < 5,2.\n\nPour **encadrer** 5,19 à l’unité, on cherche les deux entiers qui l’entourent : 5 < 5,19 < 6. Au dixième : 5,1 < 5,19 < 5,2.',
            es: 'Para **ordenar** varios números decimales, escríbelos con la misma cantidad de cifras después de la coma y luego compara. 5,2; 5,08 y 5,19 se convierten en 5,20; 5,08 y 5,19. Del menor al mayor: 5,08 < 5,19 < 5,2.\n\nPara *encadrer* 5,19 (**situarlo entre dos números**) con unidades, se buscan los dos enteros que lo rodean: 5 < 5,19 < 6. Con décimas: 5,1 < 5,19 < 5,2.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Entre 2,3 et 2,4, on dirait qu’il n’y a rien. Écris-les avec des centièmes : 2,30 et 2,40. Entre les deux, il y a 2,31, 2,35, 2,39 et d’autres encore.\n\n**Intercaler** un nombre, c’est en trouver un qui se place entre deux autres. Entre deux nombres décimaux, c’est toujours possible : on écrit un chiffre de plus après la virgule.',
            es: 'Entre 2,3 y 2,4 parece que no hay nada. Escríbelos con centésimas: 2,30 y 2,40. Entre los dos están 2,31, 2,35, 2,39 y otros más.\n\n*Intercaler* (**intercalar**) un número es encontrar uno que se coloque entre otros dos. Entre dos números decimales siempre se puede: se escribe una cifra más después de la coma.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '2,35 entre 2,3 et 2,4',
            es: '2,35 entre 2,3 y 2,4',
          },
          visual: {
            kind: 'number-line',
            min: 2.3,
            max: 2.4,
            step: 0.01,
            labelEvery: 10,
            marks: [{ value: 2.35, label: '2,35' }],
          },
          caption: {
            fr: 'Entre 2,3 et 2,4, neuf graduations marquent les centièmes, de 2,31 à 2,39.',
            es: 'Entre 2,3 y 2,4, nueve marcas señalan las centésimas, de 2,31 a 2,39.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pas de nombre « suivant »',
            es: 'No hay número « siguiente »',
          },
          body: {
            fr: 'Chez les entiers, 6 vient juste après 5. Chez les décimaux, aucun nombre ne vient juste après un autre : après 2,3, il y a 2,31, mais aussi 2,305 ou 2,301, encore plus près.',
            es: 'En los enteros, 6 viene justo después de 5. En los decimales, ningún número viene justo después de otro: después de 2,3 está 2,31, pero también 2,305 o 2,301, todavía más cerca.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-intercaler',
            kind: 'choice',
            prompt: {
              fr: 'Quel nombre est entre 6,4 et 6,5 ?',
              es: '¿Qué número está entre 6,4 y 6,5?',
            },
            options: [
              { id: 'a', text: '6,05' },
              { id: 'b', text: '6,45' },
              { id: 'c', text: '6,54' },
              { id: 'd', text: '6,6' },
            ],
            answer: 'b',
            hint: {
              fr: 'Écris 6,40 et 6,50, puis cherche un nombre entre les deux.',
              es: 'Escribe 6,40 y 6,50 y luego busca un número entre los dos.',
            },
            explanation: {
              fr: '6,40 < 6,45 < 6,50. Les autres nombres sont en dehors : 6,05 est avant 6,4 ; 6,54 et 6,6 sont après 6,5.',
              es: '6,40 < 6,45 < 6,50. Los otros números quedan fuera: 6,05 está antes de 6,4; 6,54 y 6,6 están después de 6,5.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: '1 unité = 10 **dixièmes** = 100 **centièmes** = 1 000 **millièmes**.',
      es: '1 unidad = 10 **décimas** = 100 **centésimas** = 1 000 **milésimas**.',
    },
    {
      fr: 'La virgule sépare la **partie entière** et la **partie décimale** : 37/10 = 3 + 7/10 = 3,7.',
      es: 'La coma separa la **parte entera** y la **parte decimal**: 37/10 = 3 + 7/10 = 3,7.',
    },
    {
      fr: 'Un zéro garde la place d’un rang vide : 5 centièmes s’écrit 0,05.',
      es: 'Un cero guarda el lugar de una posición vacía: 5 centésimas se escribe 0,05.',
    },
    {
      fr: 'Pour comparer, on regarde la partie entière, puis les dixièmes, puis les centièmes, puis les millièmes : **3,9 > 3,12**.',
      es: 'Para comparar se mira la parte entera, luego las décimas, luego las centésimas y luego las milésimas: **3,9 > 3,12**.',
    },
    {
      fr: 'Entre deux nombres décimaux, on peut toujours en intercaler un autre.',
      es: 'Entre dos números decimales siempre se puede intercalar otro.',
    },
  ],
  terms: [
    {
      term: { fr: 'nombre décimal', es: 'nombre décimal (número decimal)' },
      definition: {
        fr: 'Un nombre qui peut s’écrire comme une fraction décimale. On l’écrit souvent avec une virgule : 3,7.',
        es: 'Un número que se puede escribir como una fracción decimal. Muchas veces se escribe con una coma: 3,7.',
      },
    },
    {
      term: {
        fr: 'fraction décimale',
        es: 'fraction décimale (fracción decimal)',
      },
      definition: {
        fr: 'Une fraction dont le dénominateur est 10, 100 ou 1 000.',
        es: 'Una fracción cuyo denominador es 10, 100 o 1 000.',
      },
    },
    {
      term: { fr: 'partie entière', es: 'partie entière (parte entera)' },
      definition: {
        fr: 'Ce qui est écrit à gauche de la virgule : le nombre d’unités entières.',
        es: 'Lo que está escrito a la izquierda de la coma: el número de unidades enteras.',
      },
    },
    {
      term: { fr: 'partie décimale', es: 'partie décimale (parte decimal)' },
      definition: {
        fr: 'Ce qui est écrit à droite de la virgule : les dixièmes, les centièmes, les millièmes.',
        es: 'Lo que está escrito a la derecha de la coma: las décimas, las centésimas, las milésimas.',
      },
    },
    {
      term: { fr: 'dixième', es: 'dixième (décima)' },
      definition: {
        fr: 'Une des 10 parts égales de l’unité : 1/10 = 0,1.',
        es: 'Una de las 10 partes iguales de la unidad: 1/10 = 0,1.',
      },
    },
    {
      term: { fr: 'centième', es: 'centième (centésima)' },
      definition: {
        fr: 'Une des 100 parts égales de l’unité : 1/100 = 0,01.',
        es: 'Una de las 100 partes iguales de la unidad: 1/100 = 0,01.',
      },
    },
    {
      term: { fr: 'millième', es: 'millième (milésima)' },
      definition: {
        fr: 'Une des 1 000 parts égales de l’unité : 1/1000 = 0,001.',
        es: 'Una de las 1 000 partes iguales de la unidad: 1/1000 = 0,001.',
      },
    },
    {
      term: { fr: 'intercaler', es: 'intercaler (intercalar)' },
      definition: {
        fr: 'Trouver un nombre qui se place entre deux autres.',
        es: 'Encontrar un número que se coloque entre otros dos.',
      },
    },
  ],
  practice: [
    {
      id: 'lire-grille',
      kind: 'choice',
      prompt: {
        fr: 'Le grand carré est l’unité. Quel nombre décimal est colorié ?',
        es: 'El cuadrado grande es la unidad. ¿Qué número decimal está coloreado?',
      },
      visual: { kind: 'grid', rows: 10, cols: 10, filled: 45 },
      options: [
        { id: 'a', text: '4,5' },
        { id: 'b', text: '0,45' },
        { id: 'c', text: '0,045' },
        { id: 'd', text: '45' },
      ],
      answer: 'b',
      hint: {
        fr: 'Une case vaut 1 centième. Combien de cases sont coloriées ?',
        es: 'Una casilla vale 1 centésima. ¿Cuántas casillas están coloreadas?',
      },
      explanation: {
        fr: '45 cases sur 100 sont coloriées : 45 centièmes, soit 4 dixièmes et 5 centièmes. On écrit 0,45.',
        es: '45 casillas de 100 están coloreadas: 45 centésimas, es decir, 4 décimas y 5 centésimas. Se escribe 0,45.',
      },
    },
    {
      id: 'relier-fractions',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque fraction décimale à son écriture à virgule.',
        es: 'Une cada fracción decimal con su escritura con coma.',
      },
      pairs: [
        { id: 'a', left: '7/10', right: '0,7' },
        { id: 'b', left: '7/100', right: '0,07' },
        { id: 'c', left: '7/1000', right: '0,007' },
        { id: 'd', left: '70/10', right: '7' },
      ],
      hint: {
        fr: 'Le dénominateur dit le rang du dernier chiffre : dixièmes, centièmes ou millièmes.',
        es: 'El denominador dice la posición de la última cifra: décimas, centésimas o milésimas.',
      },
      explanation: {
        fr: '7 dixièmes : 0,7. 7 centièmes : 0,07. 7 millièmes : 0,007. 70 dixièmes font 7 unités.',
        es: '7 décimas: 0,7. 7 centésimas: 0,07. 7 milésimas: 0,007. 70 décimas forman 7 unidades.',
      },
    },
    {
      id: 'somme-vers-virgule',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Écris 2 + 4/10 + 6/100 avec une virgule.',
        es: 'Escribe 2 + 4/10 + 6/100 con una coma.',
      },
      answers: ['2,46'],
      hint: {
        fr: 'Un chiffre par rang : unités, dixièmes, centièmes.',
        es: 'Una cifra por posición: unidades, décimas, centésimas.',
      },
      explanation: {
        fr: '2 unités, 4 dixièmes et 6 centièmes : 2,46.',
        es: '2 unidades, 4 décimas y 6 centésimas: 2,46.',
      },
    },
    {
      id: 'rangs-de-18-305',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les phrases.',
        es: 'Completa las frases.',
      },
      text: {
        fr: 'Dans 18,305, la partie entière est {1}. Le chiffre des dixièmes est {2}. Le chiffre des millièmes est {3}.',
        es: 'En 18,305, la parte entera es {1}. La cifra de las décimas es {2}. La cifra de las milésimas es {3}.',
      },
      gaps: [
        { id: '1', options: ['1', '18', '305'], answer: 1 },
        { id: '2', options: ['0', '3', '8'], answer: 1 },
        { id: '3', options: ['3', '0', '5'], answer: 2 },
      ],
      hint: {
        fr: 'Après la virgule, les rangs se suivent : dixièmes, centièmes, millièmes.',
        es: 'Después de la coma, las posiciones se siguen: décimas, centésimas, milésimas.',
      },
      explanation: {
        fr: 'À gauche de la virgule : 18. À droite : 3 dixièmes, 0 centième, 5 millièmes.',
        es: 'A la izquierda de la coma: 18. A la derecha: 3 décimas, 0 centésimas, 5 milésimas.',
      },
    },
    {
      id: 'zero-a-droite',
      kind: 'truefalse',
      prompt: {
        fr: '0,50 et 0,5 sont le même nombre.',
        es: '0,50 y 0,5 son el mismo número.',
      },
      answer: true,
      hint: {
        fr: 'Combien de centièmes y a-t-il dans 5 dixièmes ?',
        es: '¿Cuántas centésimas hay en 5 décimas?',
      },
      explanation: {
        fr: 'Vrai. 5 dixièmes font 50 centièmes. Un zéro écrit à droite de la partie décimale ne change pas le nombre.',
        es: 'Verdadero. 5 décimas son 50 centésimas. Un cero escrito a la derecha de la parte decimal no cambia el número.',
      },
    },
    {
      id: 'lire-droite-centiemes',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre la flèche montre-t-elle ?',
        es: '¿Qué número señala la flecha?',
      },
      visual: {
        kind: 'number-line',
        min: 1.2,
        max: 1.3,
        step: 0.01,
        labelEvery: 10,
        marks: [{ value: 1.27, label: '?' }],
      },
      options: [
        { id: 'a', text: '1,7' },
        { id: 'b', text: '1,27' },
        { id: 'c', text: '1,207' },
        { id: 'd', text: '1,37' },
      ],
      answer: 'b',
      hint: {
        fr: 'Dix intervalles entre 1,2 et 1,3 : que vaut un pas ?',
        es: 'Diez intervalos entre 1,2 y 1,3: ¿cuánto vale un paso?',
      },
      explanation: {
        fr: 'Un pas vaut 1 centième. La flèche est sur la septième graduation après 1,20 : 1,27.',
        es: 'Un paso vale 1 centésima. La flecha está en la séptima marca después de 1,20: 1,27.',
      },
    },
    {
      id: 'comparer-5-8',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le plus grand : 5,8 ou 5,14 ?',
        es: '¿Cuál es mayor: 5,8 o 5,14?',
      },
      options: [
        { id: 'a', text: '5,8' },
        { id: 'b', text: '5,14' },
        { id: 'c', text: { fr: 'Ils sont égaux.', es: 'Son iguales.' } },
      ],
      answer: 'a',
      hint: {
        fr: 'Compare les dixièmes avant de regarder la suite.',
        es: 'Compara las décimas antes de mirar lo que sigue.',
      },
      explanation: {
        fr: 'Les parties entières sont égales. Aux dixièmes : 8 > 1. Donc 5,8 > 5,14, même si 14 est plus grand que 8.',
        es: 'Las partes enteras son iguales. En las décimas: 8 > 1. Entonces 5,8 > 5,14, aunque 14 sea mayor que 8.',
      },
    },
    {
      id: 'ranger-decimaux',
      kind: 'order',
      prompt: {
        fr: 'Range ces nombres du plus petit au plus grand.',
        es: 'Ordena estos números del menor al mayor.',
      },
      items: [
        { id: 'a', text: '2,05' },
        { id: 'b', text: '2,4' },
        { id: 'c', text: '2,45' },
        { id: 'd', text: '2,5' },
      ],
      hint: {
        fr: 'Écris tous les nombres avec deux chiffres après la virgule.',
        es: 'Escribe todos los números con dos cifras después de la coma.',
      },
      explanation: {
        fr: 'Avec deux chiffres après la virgule : 2,05 ; 2,40 ; 2,45 ; 2,50. On compare 5, 40, 45 et 50 centièmes.',
        es: 'Con dos cifras después de la coma: 2,05; 2,40; 2,45; 2,50. Se comparan 5, 40, 45 y 50 centésimas.',
      },
    },
    {
      id: 'classer-autour',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque nombre dans la bonne boîte.',
        es: 'Coloca cada número en la caja correcta.',
      },
      categories: [
        {
          id: 'moins',
          label: { fr: 'Plus petit que 1,5', es: 'Menor que 1,5' },
        },
        {
          id: 'plus',
          label: { fr: 'Plus grand que 1,5', es: 'Mayor que 1,5' },
        },
      ],
      items: [
        { id: 'd1', text: '1,45', category: 'moins' },
        { id: 'd2', text: '1,6', category: 'plus' },
        { id: 'd3', text: '1,05', category: 'moins' },
        { id: 'd4', text: '1,51', category: 'plus' },
        { id: 'd5', text: '1,499', category: 'moins' },
        { id: 'd6', text: '1,9', category: 'plus' },
      ],
      hint: {
        fr: 'Écris 1,5 avec autant de chiffres après la virgule que le nombre à ranger.',
        es: 'Escribe 1,5 con tantas cifras después de la coma como el número que vas a colocar.',
      },
      explanation: {
        fr: '1,5 = 1,50 = 1,500. Les nombres 1,45 ; 1,05 et 1,499 sont en dessous. Les nombres 1,51 ; 1,6 et 1,9 sont au-dessus.',
        es: '1,5 = 1,50 = 1,500. Los números 1,45; 1,05 y 1,499 están por debajo. Los números 1,51; 1,6 y 1,9 están por encima.',
      },
    },
    {
      id: 'entre-deux-decimaux',
      kind: 'multi',
      prompt: {
        fr: 'Quels nombres sont entre 3,2 et 3,3 ?',
        es: '¿Qué números están entre 3,2 y 3,3?',
      },
      options: [
        { id: 'a', text: '3,25' },
        { id: 'b', text: '3,02' },
        { id: 'c', text: '3,21' },
        { id: 'd', text: '3,31' },
        { id: 'e', text: '3,299' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Écris 3,200 et 3,300, puis compare chaque nombre aux deux.',
        es: 'Escribe 3,200 y 3,300 y luego compara cada número con los dos.',
      },
      explanation: {
        fr: '3,200 < 3,210 < 3,250 < 3,299 < 3,300. Le nombre 3,02 est avant 3,2 et 3,31 est après 3,3.',
        es: '3,200 < 3,210 < 3,250 < 3,299 < 3,300. El número 3,02 está antes de 3,2 y 3,31 está después de 3,3.',
      },
    },
    {
      id: 'probleme-course',
      kind: 'choice',
      prompt: {
        fr: 'Trois enfants courent 60 m. Kofi met 9,8 s, Diego 9,75 s et Mei 9,08 s. Qui gagne la course ?',
        es: 'Tres niños corren 60 m. Kofi tarda 9,8 s, Diego 9,75 s y Mei 9,08 s. ¿Quién gana la carrera?',
      },
      options: [
        { id: 'a', text: 'Kofi' },
        { id: 'b', text: 'Diego' },
        { id: 'c', text: 'Mei' },
      ],
      answer: 'c',
      hint: {
        fr: 'Le gagnant est celui qui met le moins de temps.',
        es: 'Gana quien tarda menos tiempo.',
      },
      explanation: {
        fr: 'Le temps le plus court gagne. Les parties entières sont égales ; aux dixièmes, 0 < 7 < 8. Donc 9,08 < 9,75 < 9,8 : Mei gagne.',
        es: 'Gana el tiempo más corto. Las partes enteras son iguales; en las décimas, 0 < 7 < 8. Entonces 9,08 < 9,75 < 9,8: gana Mei.',
      },
    },
    {
      id: 'probleme-saut',
      kind: 'choice',
      prompt: {
        fr: 'Aïcha a sauté 3,4 m. Samir a sauté plus loin qu’Aïcha, mais moins de 3,5 m. Quelle longueur est possible pour Samir ?',
        es: 'Aïcha saltó 3,4 m. Samir saltó más lejos que Aïcha, pero menos de 3,5 m. ¿Qué longitud es posible para Samir?',
      },
      options: [
        { id: 'a', text: '3,04 m' },
        { id: 'b', text: '3,45 m' },
        { id: 'c', text: '3,54 m' },
        { id: 'd', text: '3,6 m' },
      ],
      answer: 'b',
      hint: {
        fr: 'Cherche un nombre entre 3,40 et 3,50.',
        es: 'Busca un número entre 3,40 y 3,50.',
      },
      explanation: {
        fr: '3,40 < 3,45 < 3,50. Les autres longueurs sont plus petites que 3,4 ou plus grandes que 3,5.',
        es: '3,40 < 3,45 < 3,50. Las otras longitudes son menores que 3,4 o mayores que 3,5.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-neuf-centiemes',
      kind: 'choice',
      prompt: {
        fr: 'Quelle écriture à virgule correspond à 9/100 ?',
        es: '¿Qué escritura con coma corresponde a 9/100?',
      },
      options: [
        { id: 'a', text: '0,9' },
        { id: 'b', text: '0,09' },
        { id: 'c', text: '9,00' },
        { id: 'd', text: '0,009' },
      ],
      answer: 'b',
      explanation: {
        fr: '9 centièmes : 0 unité, 0 dixième, 9 centièmes. On écrit 0,09.',
        es: '9 centésimas: 0 unidades, 0 décimas, 9 centésimas. Se escribe 0,09.',
      },
    },
    {
      id: 'quiz-milliemes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Écris 3 052/1000 avec une virgule.',
        es: 'Escribe 3 052/1000 con una coma.',
      },
      answers: ['3,052'],
      explanation: {
        fr: '3 000 millièmes font 3 unités. Il reste 52 millièmes : 0 dixième, 5 centièmes, 2 millièmes. On écrit 3,052.',
        es: '3 000 milésimas son 3 unidades. Sobran 52 milésimas: 0 décimas, 5 centésimas, 2 milésimas. Se escribe 3,052.',
      },
    },
    {
      id: 'quiz-chiffre-des-centiemes',
      kind: 'choice',
      prompt: {
        fr: 'Dans 46,718, quel est le chiffre des centièmes ?',
        es: 'En 46,718, ¿cuál es la cifra de las centésimas?',
      },
      options: [
        { id: 'a', text: '6' },
        { id: 'b', text: '7' },
        { id: 'c', text: '1' },
        { id: 'd', text: '8' },
      ],
      answer: 'c',
      explanation: {
        fr: 'Après la virgule : 7 dixièmes, 1 centième, 8 millièmes. Le chiffre des centièmes est 1.',
        es: 'Después de la coma: 7 décimas, 1 centésima, 8 milésimas. La cifra de las centésimas es 1.',
      },
    },
    {
      id: 'quiz-droite',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre la flèche montre-t-elle ?',
        es: '¿Qué número señala la flecha?',
      },
      visual: {
        kind: 'number-line',
        min: 0.5,
        max: 0.6,
        step: 0.01,
        labelEvery: 10,
        marks: [{ value: 0.54, label: '?' }],
      },
      options: [
        { id: 'a', text: '0,504' },
        { id: 'b', text: '0,54' },
        { id: 'c', text: '0,64' },
        { id: 'd', text: '5,4' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Dix intervalles entre 0,5 et 0,6 : un pas vaut 1 centième. La flèche est sur la quatrième graduation après 0,50 : 0,54.',
        es: 'Diez intervalos entre 0,5 y 0,6: un paso vale 1 centésima. La flecha está en la cuarta marca después de 0,50: 0,54.',
      },
    },
    {
      id: 'quiz-signes',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon signe.',
        es: 'Elige el signo correcto.',
      },
      text: '2,7 {1} 2,65     9,04 {2} 9,4     1,300 {3} 1,3',
      gaps: [
        { id: '1', options: ['<', '=', '>'], answer: 2 },
        { id: '2', options: ['<', '=', '>'], answer: 0 },
        { id: '3', options: ['<', '=', '>'], answer: 1 },
      ],
      explanation: {
        fr: '2,70 > 2,65 : 7 dixièmes contre 6. 9,04 < 9,40 : 0 dixième contre 4. 1,300 = 1,3 : les zéros de droite ne changent rien.',
        es: '2,70 > 2,65: 7 décimas contra 6. 9,04 < 9,40: 0 décimas contra 4. 1,300 = 1,3: los ceros de la derecha no cambian nada.',
      },
    },
    {
      id: 'quiz-ranger',
      kind: 'order',
      prompt: {
        fr: 'Range ces nombres du plus grand au plus petit.',
        es: 'Ordena estos números del mayor al menor.',
      },
      items: [
        { id: 'a', text: '4,1' },
        { id: 'b', text: '4,09' },
        { id: 'c', text: '4,009' },
        { id: 'd', text: '3,99' },
      ],
      explanation: {
        fr: '3,99 a la plus petite partie entière. Pour les trois autres, on écrit 4,100 ; 4,090 ; 4,009 : 100 millièmes, puis 90, puis 9.',
        es: '3,99 tiene la parte entera más pequeña. Para los otros tres se escribe 4,100; 4,090; 4,009: 100 milésimas, luego 90, luego 9.',
      },
    },
    {
      id: 'quiz-intercaler',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre peut-on intercaler entre 8,1 et 8,2 ?',
        es: '¿Qué número se puede intercalar entre 8,1 y 8,2?',
      },
      options: [
        { id: 'a', text: '8,01' },
        { id: 'b', text: '8,21' },
        { id: 'c', text: '8,3' },
        { id: 'd', text: '8,15' },
      ],
      answer: 'd',
      explanation: {
        fr: '8,10 < 8,15 < 8,20. Le nombre 8,01 est avant 8,1 ; 8,21 et 8,3 sont après 8,2.',
        es: '8,10 < 8,15 < 8,20. El número 8,01 está antes de 8,1; 8,21 y 8,3 están después de 8,2.',
      },
    },
    {
      id: 'quiz-piege',
      kind: 'truefalse',
      prompt: {
        fr: '7,10 est plus grand que 7,9 parce que 10 est plus grand que 9.',
        es: '7,10 es mayor que 7,9 porque 10 es mayor que 9.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. 7,10 = 7,1 : 1 dixième contre 9 dixièmes. Le plus grand est 7,9.',
        es: 'Falso. 7,10 = 7,1: 1 décima contra 9 décimas. El mayor es 7,9.',
      },
    },
  ],
  flashcards: [
    {
      id: 'dix-cent-mille',
      front: {
        fr: 'Combien de dixièmes dans une unité ? De centièmes ? De millièmes ?',
        es: '¿Cuántas décimas hay en una unidad? ¿Y centésimas? ¿Y milésimas?',
      },
      back: '10, 100, 1 000',
    },
    {
      id: 'sept-centiemes',
      front: {
        fr: 'Écris 7/100 avec une virgule.',
        es: 'Escribe 7/100 con una coma.',
      },
      back: '0,07',
    },
    {
      id: 'role-virgule',
      front: {
        fr: 'Que sépare la virgule ?',
        es: '¿Qué separa la coma?',
      },
      back: {
        fr: 'La partie entière, à gauche, et la partie décimale, à droite.',
        es: 'La parte entera, a la izquierda, y la parte decimal, a la derecha.',
      },
    },
    {
      id: 'piege-3-12',
      front: {
        fr: 'Quel est le plus grand : 3,12 ou 3,9 ?',
        es: '¿Cuál es mayor: 3,12 o 3,9?',
      },
      back: {
        fr: '3,9. 9 dixièmes, c’est plus que 1 dixième.',
        es: '3,9. 9 décimas son más que 1 décima.',
      },
    },
    {
      id: 'methode-comparer',
      front: {
        fr: 'Comment compare-t-on deux nombres décimaux ?',
        es: '¿Cómo se comparan dos números decimales?',
      },
      back: {
        fr: 'La partie entière d’abord, puis les dixièmes, les centièmes, les millièmes, jusqu’à trouver une différence.',
        es: 'Primero la parte entera, luego las décimas, las centésimas y las milésimas, hasta encontrar una diferencia.',
      },
    },
    {
      id: 'entre-2-3-et-2-4',
      front: {
        fr: 'Donne un nombre entre 2,3 et 2,4.',
        es: 'Di un número entre 2,3 y 2,4.',
      },
      back: {
        fr: '2,35 par exemple. On écrit 2,30 et 2,40 pour le voir.',
        es: '2,35, por ejemplo. Se escribe 2,30 y 2,40 para verlo.',
      },
    },
    {
      id: 'zero-de-droite',
      front: {
        fr: '0,5 et 0,50 : est-ce le même nombre ?',
        es: '0,5 y 0,50: ¿son el mismo número?',
      },
      back: {
        fr: 'Oui. 5 dixièmes = 50 centièmes.',
        es: 'Sí. 5 décimas = 50 centésimas.',
      },
    },
  ],
}
