import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_GRANDS_NOMBRES: Lesson = {
  slug: 'grands-nombres',
  title: {
    fr: 'Les grands nombres : lire, écrire, comparer jusqu’aux millions',
    es: 'Los números grandes: leer, escribir y comparar hasta los millones',
  },
  summary: {
    fr: 'Un nombre à neuf chiffres se lit par tranches de trois. Tu vas le lire, l’écrire, le décomposer et le comparer à d’autres.',
    es: 'Un número de nueve cifras se lee por grupos de tres. Vas a leerlo, escribirlo, descomponerlo y compararlo con otros.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais lire et écrire, en chiffres et en lettres, un nombre entier jusqu’à 999 999 999.',
      es: 'Sé leer y escribir, con cifras y con letras, un número entero hasta 999 999 999.',
    },
    {
      fr: 'Je sais décomposer un grand nombre et dire ce que vaut chacun de ses chiffres.',
      es: 'Sé descomponer un número grande y decir cuánto vale cada una de sus cifras.',
    },
    {
      fr: 'Je sais distinguer le chiffre des milliers et le nombre de milliers.',
      es: 'Sé distinguir la cifra de los millares y el número de millares.',
    },
    {
      fr: 'Je sais comparer, ranger et encadrer de grands nombres.',
      es: 'Sé comparar, ordenar y situar entre otros dos un número grande.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'classes',
      title: {
        fr: 'Trois chiffres par classe',
        es: 'Tres cifras por clase',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sous une vidéo, le compteur affiche 3507200 vues. Écrit d’un seul bloc, ce nombre est difficile à lire. On le découpe en tranches de trois chiffres en partant de la droite : **3 507 200**.\n\nChaque tranche est une **classe**. De droite à gauche : la classe des unités, la classe des mille, la classe des millions. Avec ces trois classes, on écrit tous les nombres entiers jusqu’à 999 999 999.',
            es: 'Debajo de un video, el contador muestra 3507200 vistas. Escrito de un solo bloque, ese número cuesta leerlo. Se corta en grupos de tres cifras empezando por la derecha: **3 507 200**.\n\nCada grupo es una *classe* (**clase**). De derecha a izquierda: la clase de las unidades, la clase de los miles y la clase de los millones. Con esas tres clases se escriben todos los números enteros hasta 999 999 999.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois nombres rangés par classes',
            es: 'Tres números ordenados por clases',
          },
          headers: [
            { fr: 'Nombre', es: 'Número' },
            { fr: 'Classe des millions', es: 'Clase de los millones' },
            { fr: 'Classe des mille', es: 'Clase de los miles' },
            { fr: 'Classe des unités', es: 'Clase de las unidades' },
          ],
          rows: [
            ['3 507 200', '3', '507', '200'],
            ['48 060 015', '48', '060', '015'],
            ['900 000 000', '900', '000', '000'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Trois rangs dans chaque classe',
            es: 'Tres posiciones en cada clase',
          },
          body: {
            fr: 'Dans chaque classe, on retrouve les mêmes trois **rangs** : centaines, dizaines, unités. Dans 48 060 015, la classe des millions contient 4 dizaines de millions et 8 unités de millions.\n\nSeule la classe la plus à gauche peut avoir moins de trois chiffres. Les autres en ont toujours trois, même s’il faut écrire des zéros : 060, 015.',
            es: 'En cada clase están los mismos tres *rangs* (**posiciones**): centenas, decenas, unidades. En 48 060 015, la clase de los millones contiene 4 decenas de millón y 8 unidades de millón.\n\nSolo la clase de más a la izquierda puede tener menos de tres cifras. Las demás siempre tienen tres, aunque haya que escribir ceros: 060, 015.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Change un chiffre et lis le nombre',
            es: 'Cambia una cifra y lee el número',
          },
          lab: { id: 'place-value', start: 3507200 },
          caption: {
            fr: 'Change les chiffres colonne par colonne, puis lis le nombre à voix haute, une classe après l’autre.',
            es: 'Cambia las cifras columna por columna y luego lee el número en voz alta, una clase tras otra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-classe-des-mille',
            kind: 'choice',
            prompt: {
              fr: 'Dans 25 408 600, quel nombre lit-on dans la classe des mille ?',
              es: 'En 25 408 600, ¿qué número se lee en la clase de los miles?',
            },
            options: [
              { id: 'a', text: '25' },
              { id: 'b', text: '408' },
              { id: 'c', text: '600' },
              { id: 'd', text: '5 408' },
            ],
            answer: 'b',
            hint: {
              fr: 'Les classes se comptent depuis la droite : unités, mille, millions.',
              es: 'Las clases se cuentan desde la derecha: unidades, miles, millones.',
            },
            explanation: {
              fr: 'En partant de la droite : 600 est la classe des unités, 408 la classe des mille, 25 la classe des millions.',
              es: 'Empezando por la derecha: 600 es la clase de las unidades, 408 la clase de los miles y 25 la clase de los millones.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-ecrire',
      title: {
        fr: 'Lire et écrire un grand nombre',
        es: 'Leer y escribir un número grande',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour lire 25 408 600, lis chaque classe comme un petit nombre, puis dis le nom de la classe : vingt-cinq **millions** quatre cent huit **mille** six cents. Le nom de la classe des unités ne se dit pas.\n\nPour écrire un nombre dicté, fais le chemin inverse : les mots « millions » et « mille » te disent où finit chaque classe.',
            es: 'Para leer 25 408 600, lee cada clase como un número pequeño y luego di el nombre de la clase. En francés: « vingt-cinq **millions** quatre cent huit **mille** six cents » (veinticinco millones cuatrocientos ocho mil seiscientos). El nombre de la clase de las unidades no se dice.\n\nPara escribir un número dictado, haz el camino inverso: las palabras « millions » y « mille » te dicen dónde termina cada clase.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Écrire en chiffres « sept millions quarante mille douze »',
            es: 'Escribir con cifras « sept millions quarante mille douze »',
          },
          steps: [
            {
              text: {
                fr: 'Repère les mots « millions » et « mille ». Ils coupent le nombre en trois morceaux : sept, quarante, douze.',
                es: 'Busca las palabras « millions » y « mille ». Cortan el número en tres trozos: « sept » (7), « quarante » (40) y « douze » (12).',
              },
            },
            {
              text: {
                fr: 'Classe des millions : 7. Classe des mille : 40. Classe des unités : 12.',
                es: 'Clase de los millones: 7. Clase de los miles: 40. Clase de las unidades: 12.',
              },
            },
            {
              text: {
                fr: 'La classe des mille et la classe des unités ont toujours trois chiffres. On complète avec des zéros : **040** et **012**.',
                es: 'La clase de los miles y la clase de las unidades siempre tienen tres cifras. Se completan con ceros: **040** y **012**.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'millions', es: 'millones' },
                  { fr: 'mille', es: 'miles' },
                  { fr: 'unités', es: 'unidades' },
                ],
                rows: [['7', '040', '012']],
              },
            },
            {
              text: {
                fr: 'Le nombre s’écrit **7 040 012**.',
                es: 'El número se escribe **7 040 012**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Les zéros oubliés', es: 'Los ceros olvidados' },
          body: {
            fr: 'Sans les zéros, sept millions quarante mille douze deviendrait 74 012 : soixante-quatorze mille douze, environ cent fois plus petit. Chaque zéro garde la place d’un rang vide.',
            es: 'Sin los ceros, « sept millions quarante mille douze » se convertiría en 74 012: setenta y cuatro mil doce, unas cien veces más pequeño. Cada cero guarda el lugar de una posición vacía.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'En lettres', es: 'Con letras' },
          body: {
            fr: '**Mille** ne prend jamais de s : trois mille. **Million** est un nom, il prend un s au pluriel : trois millions.\n\nL’orthographe recommandée depuis 1990 relie par des traits d’union les mots d’un nombre : quatre-cent-huit-mille. Million reste à part, car c’est un nom : vingt-cinq millions quatre-cent-huit-mille. L’écriture traditionnelle ne met de traits d’union qu’entre les dizaines et les unités : quatre cent huit mille. Les deux sont correctes. Ici, les nombres sont écrits de la seconde façon.',
            es: 'En francés, *mille* nunca lleva s: « trois mille ». *Million* es un sustantivo y lleva s en plural: « trois millions ».\n\nLa ortografía recomendada desde 1990 une con guiones las palabras de un número: « quatre-cent-huit-mille ». *Million* queda aparte, porque es un sustantivo: « vingt-cinq millions quatre-cent-huit-mille ». La escritura tradicional solo pone guiones entre las decenas y las unidades: « quatre cent huit mille ». Las dos son correctas. Aquí los números están escritos de la segunda manera.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ecrire-en-chiffres',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Écris en chiffres : douze millions trois cent mille cinquante.',
              es: 'Escribe con cifras: « douze millions trois cent mille cinquante ».',
            },
            answers: ['12300050'],
            hint: {
              fr: 'Les mots « millions » et « mille » séparent les classes. Chaque classe a trois chiffres, sauf la première.',
              es: 'Las palabras « millions » y « mille » separan las clases. Cada clase tiene tres cifras, menos la primera.',
            },
            explanation: {
              fr: 'Classe des millions : 12. Classe des mille : 300. Classe des unités : 50, qu’on écrit 050. Le nombre est 12 300 050.',
              es: 'Clase de los millones: 12. Clase de los miles: 300. Clase de las unidades: 50, que se escribe 050. El número es 12 300 050.',
            },
          },
        },
      ],
    },
    {
      id: 'decomposer',
      title: { fr: 'Décomposer un nombre', es: 'Descomponer un número' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans 3 507 200, le chiffre 5 est au rang des centaines de mille : il vaut 500 000. **Décomposer** un nombre, c’est écrire ce que vaut chacun de ses chiffres.\n\n3 507 200 = 3 000 000 + 500 000 + 7 000 + 200\n\nOn peut aussi montrer les rangs avec des multiplications : (3 × 1 000 000) + (5 × 100 000) + (7 × 1 000) + (2 × 100).',
            es: 'En 3 507 200, la cifra 5 está en la posición de las centenas de mil: vale 500 000. *Décomposer* (**descomponer**) un número es escribir cuánto vale cada una de sus cifras.\n\n3 507 200 = 3 000 000 + 500 000 + 7 000 + 200\n\nTambién se pueden mostrar las posiciones con multiplicaciones: (3 × 1 000 000) + (5 × 100 000) + (7 × 1 000) + (2 × 100).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que vaut chaque chiffre de 3 507 200',
            es: 'Cuánto vale cada cifra de 3 507 200',
          },
          headers: [
            { fr: 'Chiffre', es: 'Cifra' },
            { fr: 'Rang', es: 'Posición' },
            { fr: 'Valeur', es: 'Valor' },
          ],
          rows: [
            [
              '3',
              { fr: 'unités de millions', es: 'unidades de millón' },
              '3 000 000',
            ],
            [
              '5',
              { fr: 'centaines de mille', es: 'centenas de mil' },
              '500 000',
            ],
            ['0', { fr: 'dizaines de mille', es: 'decenas de mil' }, '0'],
            ['7', { fr: 'unités de mille', es: 'unidades de mil' }, '7 000'],
            ['2', { fr: 'centaines', es: 'centenas' }, '200'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Dix fois plus à chaque rang',
            es: 'Diez veces más en cada posición',
          },
          body: {
            fr: 'Chaque rang vaut dix fois le rang placé à sa droite. 10 centaines de mille font 1 million. 1 000 milliers font aussi 1 million.',
            es: 'Cada posición vale diez veces la posición que está a su derecha. 10 centenas de mil forman 1 millón. 1 000 millares también forman 1 millón.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-recomposer',
            kind: 'input',
            mode: 'number',
            prompt: '(6 × 1 000 000) + (4 × 10 000) + (9 × 100) = ?',
            answers: ['6040900'],
            hint: {
              fr: 'Écris les classes l’une après l’autre et mets un zéro dans chaque rang vide.',
              es: 'Escribe las clases una tras otra y pon un cero en cada posición vacía.',
            },
            explanation: {
              fr: '6 000 000 + 40 000 + 900 = 6 040 900. Les rangs sans chiffre reçoivent un zéro.',
              es: '6 000 000 + 40 000 + 900 = 6 040 900. Las posiciones sin cifra reciben un cero.',
            },
          },
        },
      ],
    },
    {
      id: 'chiffre-ou-nombre',
      title: {
        fr: 'Chiffre des milliers ou nombre de milliers ?',
        es: '¿Cifra de los millares o número de millares?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une usine range 46 800 crayons par boîtes de 1 000. Elle remplit 46 boîtes et il reste 800 crayons. Dans 46 800, il y a donc 46 milliers : c’est le **nombre de milliers**.\n\nLe **chiffre des milliers** est seulement le chiffre écrit au rang des milliers : 6. Les 4 dizaines de mille sont pourtant faites de milliers, elles aussi : 40 milliers.',
            es: 'Una fábrica guarda 46 800 lápices en cajas de 1 000. Llena 46 cajas y sobran 800 lápices. En 46 800 hay entonces 46 millares: es el *nombre de milliers* (**número de millares**).\n\nEl *chiffre des milliers* (**cifra de los millares**) es solo la cifra escrita en la posición de los millares: 6. Pero las 4 decenas de mil también están hechas de millares: 40 millares.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trouver le nombre de milliers dans 2 746 800',
            es: 'Encontrar el número de millares en 2 746 800',
          },
          steps: [
            {
              text: {
                fr: 'Le chiffre des milliers est le chiffre écrit au rang des unités de mille : **6**.',
                es: 'La cifra de los millares es la cifra escrita en la posición de las unidades de mil: **6**.',
              },
            },
            {
              text: {
                fr: 'Pour le nombre de milliers, on cherche combien de paquets de 1 000 contient le nombre entier. On cache les trois chiffres de droite : 2 746 | 800.',
                es: 'Para el número de millares, se busca cuántos paquetes de 1 000 contiene el número entero. Se tapan las tres cifras de la derecha: 2 746 | 800.',
              },
            },
            {
              text: {
                fr: 'Il y a **2 746 milliers**, et il reste 800 unités : 2 746 800 = (2 746 × 1 000) + 800.',
                es: 'Hay **2 746 millares** y sobran 800 unidades: 2 746 800 = (2 746 × 1 000) + 800.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le chiffre et le nombre, rang par rang, dans 2 746 800',
            es: 'La cifra y el número, posición por posición, en 2 746 800',
          },
          headers: [
            { fr: 'Rang', es: 'Posición' },
            { fr: 'Chiffre des…', es: 'Cifra de…' },
            { fr: 'Nombre de…', es: 'Número de…' },
          ],
          rows: [
            [{ fr: 'centaines', es: 'centenas' }, '8', '27 468'],
            [{ fr: 'milliers', es: 'millares' }, '6', '2 746'],
            [{ fr: 'dizaines de mille', es: 'decenas de mil' }, '4', '274'],
            [{ fr: 'millions', es: 'millones' }, '2', '2'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Un chiffre, un nombre', es: 'Una cifra, un número' },
          body: {
            fr: 'Le chiffre des milliers est toujours un seul chiffre. Le nombre de milliers compte aussi les milliers cachés dans les rangs plus à gauche : il a souvent plusieurs chiffres. Les deux sont égaux seulement au rang le plus à gauche.',
            es: 'La cifra de los millares es siempre una sola cifra. El número de millares cuenta también los millares escondidos en las posiciones de más a la izquierda: muchas veces tiene varias cifras. Los dos son iguales solo en la posición de más a la izquierda.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-nombre-de-milliers',
            kind: 'choice',
            prompt: {
              fr: 'Dans 5 382 000, quel est le nombre de milliers ?',
              es: 'En 5 382 000, ¿cuál es el número de millares?',
            },
            options: [
              { id: 'a', text: '2' },
              { id: 'b', text: '382' },
              { id: 'c', text: '5 382' },
              { id: 'd', text: '53 820' },
            ],
            answer: 'c',
            hint: {
              fr: 'Combien de paquets de 1 000 peut-on faire avec tout le nombre ?',
              es: '¿Cuántos paquetes de 1 000 se pueden formar con todo el número?',
            },
            explanation: {
              fr: '5 382 000 = 5 382 × 1 000 : il y a 5 382 milliers. Le 2 est seulement le chiffre des milliers.',
              es: '5 382 000 = 5 382 × 1 000: hay 5 382 millares. El 2 es solo la cifra de los millares.',
            },
          },
        },
      ],
    },
    {
      id: 'comparer',
      title: {
        fr: 'Comparer, ranger, encadrer',
        es: 'Comparar, ordenar, situar entre dos números',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deux vidéos ont 987 654 vues et 1 002 300 vues. Compte d’abord les chiffres : 987 654 en a six, 1 002 300 en a sept. Le nombre qui a le plus de chiffres est le plus grand : 1 002 300 > 987 654.\n\nQuand les deux nombres ont autant de chiffres, compare-les chiffre par chiffre en partant de la gauche. Le premier chiffre différent décide.',
            es: 'Dos videos tienen 987 654 vistas y 1 002 300 vistas. Cuenta primero las cifras: 987 654 tiene seis y 1 002 300 tiene siete. El número que tiene más cifras es el mayor: 1 002 300 > 987 654.\n\nCuando los dos números tienen la misma cantidad de cifras, compáralos cifra por cifra empezando por la izquierda. La primera cifra diferente decide.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Comparer 4 518 200 et 4 581 020',
            es: 'Comparar 4 518 200 y 4 581 020',
          },
          steps: [
            {
              text: {
                fr: 'Les deux nombres ont sept chiffres. Il faut regarder les chiffres un par un.',
                es: 'Los dos números tienen siete cifras. Hay que mirar las cifras una por una.',
              },
            },
            {
              text: {
                fr: 'En partant de la gauche : 4 et 4, puis 5 et 5. Ce sont les mêmes.',
                es: 'Empezando por la izquierda: 4 y 4, luego 5 y 5. Son las mismas.',
              },
            },
            {
              text: {
                fr: 'Troisième chiffre : 1 dans le premier nombre, 8 dans le second. 1 < 8.',
                es: 'Tercera cifra: 1 en el primer número, 8 en el segundo. 1 < 8.',
              },
            },
            {
              text: {
                fr: 'Donc **4 518 200 < 4 581 020**. Les chiffres placés plus à droite ne changent rien.',
                es: 'Entonces **4 518 200 < 4 581 020**. Las cifras que están más a la derecha no cambian nada.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le premier chiffre ne suffit pas',
            es: 'La primera cifra no basta',
          },
          body: {
            fr: 'Un nombre qui commence par 9 peut être plus petit qu’un nombre qui commence par 1 : 987 654 < 1 002 300. Compte les chiffres avant de regarder le premier.',
            es: 'Un número que empieza por 9 puede ser menor que un número que empieza por 1: 987 654 < 1 002 300. Cuenta las cifras antes de mirar la primera.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: '**Encadrer** un nombre, c’est l’écrire entre un nombre plus petit et un nombre plus grand. Au million près : 2 000 000 < 2 746 800 < 3 000 000. À la centaine de mille près : 2 700 000 < 2 746 800 < 2 800 000.',
            es: '*Encadrer* un número es escribirlo entre un número menor y uno mayor: en español, **situarlo entre dos números**. Con millones enteros: 2 000 000 < 2 746 800 < 3 000 000. Con centenas de mil: 2 700 000 < 2 746 800 < 2 800 000.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '2 746 800 entre deux centaines de mille',
            es: '2 746 800 entre dos centenas de mil',
          },
          visual: {
            kind: 'number-line',
            min: 2000000,
            max: 3000000,
            step: 100000,
            labelEvery: 5,
            marks: [{ value: 2746800, label: '2 746 800' }],
          },
          caption: {
            fr: 'Chaque graduation vaut 100 000. Le nombre est entre 2 700 000 et 2 800 000, un peu plus près de 2 700 000.',
            es: 'Cada marca vale 100 000. El número está entre 2 700 000 y 2 800 000, un poco más cerca de 2 700 000.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place des millions sur la droite',
            es: 'Sitúa millones en la recta',
          },
          lab: {
            id: 'number-line',
            min: 0,
            max: 10000000,
            step: 500000,
            labelEvery: 10,
            targets: [5000000, 1500000, 7500000, 9500000, 3000000],
          },
          caption: {
            fr: 'Chaque graduation vaut 500 000. Compte les graduations avant de placer le nombre.',
            es: 'Cada marca vale 500 000. Cuenta las marcas antes de situar el número.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-signes',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le bon signe.',
              es: 'Elige el signo correcto.',
            },
            text: '998 700 {1} 1 000 020     6 305 900 {2} 6 350 900     40 000 000 {3} 39 999 999',
            gaps: [
              { id: '1', options: ['<', '=', '>'], answer: 0 },
              { id: '2', options: ['<', '=', '>'], answer: 0 },
              { id: '3', options: ['<', '=', '>'], answer: 2 },
            ],
            hint: {
              fr: 'Compte les chiffres. S’il y en a autant, cherche le premier chiffre différent.',
              es: 'Cuenta las cifras. Si hay la misma cantidad, busca la primera cifra diferente.',
            },
            explanation: {
              fr: '998 700 a six chiffres et 1 000 020 en a sept. Dans 6 305 900 et 6 350 900, le troisième chiffre décide : 0 < 5. Enfin 40 000 000 commence par 4 et 39 999 999 par 3.',
              es: '998 700 tiene seis cifras y 1 000 020 tiene siete. En 6 305 900 y 6 350 900 decide la tercera cifra: 0 < 5. Por último, 40 000 000 empieza por 4 y 39 999 999 por 3.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un grand nombre se lit **classe par classe**, de gauche à droite : millions, mille, unités. Chaque classe a trois chiffres.',
      es: 'Un número grande se lee **clase por clase**, de izquierda a derecha: millones, miles, unidades. Cada clase tiene tres cifras.',
    },
    {
      fr: '**Décomposer**, c’est écrire ce que vaut chaque chiffre : 3 507 200 = 3 000 000 + 500 000 + 7 000 + 200.',
      es: '**Descomponer** es escribir cuánto vale cada cifra: 3 507 200 = 3 000 000 + 500 000 + 7 000 + 200.',
    },
    {
      fr: 'Dans 2 746 800, le **chiffre des milliers** est 6 et le **nombre de milliers** est 2 746.',
      es: 'En 2 746 800, la **cifra de los millares** es 6 y el **número de millares** es 2 746.',
    },
    {
      fr: 'Pour comparer, on compte d’abord les chiffres. S’il y en a autant, le premier chiffre différent à partir de la gauche décide.',
      es: 'Para comparar, primero se cuentan las cifras. Si hay la misma cantidad, decide la primera cifra diferente empezando por la izquierda.',
    },
  ],
  terms: [
    {
      term: { fr: 'classe', es: 'classe (clase)' },
      definition: {
        fr: 'Un groupe de trois rangs : la classe des unités, des mille ou des millions.',
        es: 'Un grupo de tres posiciones: la clase de las unidades, de los miles o de los millones.',
      },
    },
    {
      term: { fr: 'rang', es: 'rang (posición)' },
      definition: {
        fr: 'La place d’un chiffre dans le nombre : unités, dizaines, centaines…',
        es: 'El lugar de una cifra en el número: unidades, decenas, centenas…',
      },
    },
    {
      term: { fr: 'chiffre', es: 'chiffre (cifra)' },
      definition: {
        fr: 'Un des dix signes, de 0 à 9, qui servent à écrire les nombres.',
        es: 'Uno de los diez signos, del 0 al 9, que sirven para escribir los números.',
      },
    },
    {
      term: { fr: 'million', es: 'million (millón)' },
      definition: {
        fr: 'Mille milliers : 1 000 000.',
        es: 'Mil millares: 1 000 000.',
      },
    },
    {
      term: { fr: 'décomposer', es: 'décomposer (descomponer)' },
      definition: {
        fr: 'Écrire un nombre comme la somme de ce que valent ses chiffres.',
        es: 'Escribir un número como la suma de lo que valen sus cifras.',
      },
    },
    {
      term: {
        fr: 'encadrer',
        es: 'encadrer (situar entre dos números)',
      },
      definition: {
        fr: 'Écrire un nombre entre un nombre plus petit et un nombre plus grand.',
        es: 'Escribir un número entre un número menor y uno mayor.',
      },
    },
  ],
  practice: [
    {
      id: 'lire-quatre-millions',
      kind: 'choice',
      prompt: {
        fr: 'Comment lit-on 4 020 500 ?',
        es: '¿Cómo se lee en francés 4 020 500?',
      },
      options: [
        { id: 'a', text: 'quatre millions deux cent mille cinq cents' },
        { id: 'b', text: 'quatre millions vingt mille cinq cents' },
        { id: 'c', text: 'quatre cent deux mille cinq cents' },
        { id: 'd', text: 'quatre millions vingt mille cinquante' },
      ],
      answer: 'b',
      hint: {
        fr: 'Lis une classe à la fois : 4, puis 020, puis 500.',
        es: 'Lee una clase a la vez: 4, luego 020, luego 500.',
      },
      explanation: {
        fr: 'Classe des millions : 4. Classe des mille : 020, donc vingt mille. Classe des unités : 500, donc cinq cents.',
        es: 'Clase de los millones: 4. Clase de los miles: 020, es decir, « vingt mille » (veinte mil). Clase de las unidades: 500, « cinq cents » (quinientos).',
      },
    },
    {
      id: 'ecrire-trois-millions',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Écris en chiffres : trois millions deux cent mille.',
        es: 'Escribe con cifras: « trois millions deux cent mille ».',
      },
      answers: ['3200000'],
      hint: {
        fr: 'Combien de chiffres faut-il dans la classe des mille ? Et dans la classe des unités ?',
        es: '¿Cuántas cifras hacen falta en la clase de los miles? ¿Y en la clase de las unidades?',
      },
      explanation: {
        fr: 'Classe des millions : 3. Classe des mille : 200. La classe des unités est vide, on écrit 000. Le nombre est 3 200 000.',
        es: 'Clase de los millones: 3. Clase de los miles: 200. La clase de las unidades está vacía y se escribe 000. El número es 3 200 000.',
      },
    },
    {
      id: 'relier-lettres',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque nombre à son écriture en lettres.',
        es: 'Une cada número con su escritura con letras en francés.',
      },
      pairs: [
        { id: 'a', left: '50 300', right: 'cinquante mille trois cents' },
        { id: 'b', left: '503 000', right: 'cinq cent trois mille' },
        { id: 'c', left: '5 030 000', right: 'cinq millions trente mille' },
        { id: 'd', left: '5 000 300', right: 'cinq millions trois cents' },
      ],
      hint: {
        fr: 'Compte les chiffres de chaque nombre, puis cherche où tombent les mots « millions » et « mille ».',
        es: 'Cuenta las cifras de cada número y luego busca dónde caen las palabras « millions » y « mille ».',
      },
      explanation: {
        fr: 'Les chiffres 5 et 3 changent de valeur selon leur rang. Dans 503 000, tout est dans la classe des mille. Dans 5 000 300, la classe des mille est vide : on ne dit pas « mille ».',
        es: 'Las cifras 5 y 3 cambian de valor según su posición. En 503 000, todo está en la clase de los miles. En 5 000 300, la clase de los miles está vacía: no se dice « mille ».',
      },
    },
    {
      id: 'completer-decomposition',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la décomposition.',
        es: 'Completa la descomposición.',
      },
      text: '8 406 030 = (8 × {1}) + (4 × {2}) + (6 × 1 000) + (3 × {3})',
      gaps: [
        {
          id: '1',
          options: ['100 000', '1 000 000', '10 000 000'],
          answer: 1,
        },
        { id: '2', options: ['10 000', '100 000', '1 000 000'], answer: 1 },
        { id: '3', options: ['10', '100', '1 000'], answer: 0 },
      ],
      hint: {
        fr: 'Cherche le rang de chaque chiffre : le 8, puis le 4, puis le 3.',
        es: 'Busca la posición de cada cifra: el 8, luego el 4, luego el 3.',
      },
      explanation: {
        fr: 'Le 8 est au rang des millions, le 4 au rang des centaines de mille, le 3 au rang des dizaines : 8 000 000 + 400 000 + 6 000 + 30.',
        es: 'El 8 está en la posición de los millones, el 4 en la de las centenas de mil y el 3 en la de las decenas: 8 000 000 + 400 000 + 6 000 + 30.',
      },
    },
    {
      id: 'valeur-du-trois',
      kind: 'choice',
      prompt: {
        fr: 'Dans 73 250 000, que vaut le chiffre 3 ?',
        es: 'En 73 250 000, ¿cuánto vale la cifra 3?',
      },
      options: [
        { id: 'a', text: '300 000' },
        { id: 'b', text: '3 000 000' },
        { id: 'c', text: '30 000 000' },
        { id: 'd', text: '3' },
      ],
      answer: 'b',
      hint: {
        fr: 'Dans quelle classe est le 3 ? À quel rang de cette classe ?',
        es: '¿En qué clase está el 3? ¿En qué posición de esa clase?',
      },
      explanation: {
        fr: 'Le 3 est au rang des unités de millions : il vaut 3 000 000. Le 7, à sa gauche, vaut 70 000 000.',
        es: 'El 3 está en la posición de las unidades de millón: vale 3 000 000. El 7, a su izquierda, vale 70 000 000.',
      },
    },
    {
      id: 'nombre-de-milliers',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quel est le nombre de milliers dans 928 400 ?',
        es: '¿Cuál es el número de millares en 928 400?',
      },
      answers: ['928'],
      hint: {
        fr: 'Combien de paquets de 1 000 peut-on faire ? Cache les trois chiffres de droite.',
        es: '¿Cuántos paquetes de 1 000 se pueden formar? Tapa las tres cifras de la derecha.',
      },
      explanation: {
        fr: '928 400 = (928 × 1 000) + 400. Il y a 928 milliers. Le chiffre des milliers, lui, est 8.',
        es: '928 400 = (928 × 1 000) + 400. Hay 928 millares. La cifra de los millares es 8.',
      },
    },
    {
      id: 'centaines-de-mille',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans 6 045 000, le nombre de centaines de mille est 60.',
        es: 'En 6 045 000, el número de centenas de mil es 60.',
      },
      answer: true,
      hint: {
        fr: 'Combien de centaines de mille y a-t-il dans 1 million ?',
        es: '¿Cuántas centenas de mil hay en 1 millón?',
      },
      explanation: {
        fr: 'Vrai. 1 million contient 10 centaines de mille, donc 6 millions en contiennent 60. Les 45 000 qui restent ne font pas une centaine de mille de plus. Le chiffre des centaines de mille est 0.',
        es: 'Verdadero. 1 millón contiene 10 centenas de mil, así que 6 millones contienen 60. Los 45 000 que sobran no forman otra centena de mil. La cifra de las centenas de mil es 0.',
      },
    },
    {
      id: 'ranger-croissant',
      kind: 'order',
      prompt: {
        fr: 'Range ces nombres du plus petit au plus grand.',
        es: 'Ordena estos números del menor al mayor.',
      },
      items: [
        { id: 'a', text: '989 900' },
        { id: 'b', text: '1 009 000' },
        { id: 'c', text: '1 090 000' },
        { id: 'd', text: '1 900 000' },
      ],
      hint: {
        fr: 'Compte d’abord les chiffres de chaque nombre.',
        es: 'Cuenta primero las cifras de cada número.',
      },
      explanation: {
        fr: '989 900 n’a que six chiffres : c’est le plus petit. Les trois autres commencent par 1. On compare le chiffre suivant, puis celui d’après : 1 009 000 < 1 090 000 < 1 900 000.',
        es: '989 900 solo tiene seis cifras: es el menor. Los otros tres empiezan por 1. Se compara la cifra siguiente y luego la que sigue: 1 009 000 < 1 090 000 < 1 900 000.',
      },
    },
    {
      id: 'encadrer-millions',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque nombre dans le bon encadrement.',
        es: 'Coloca cada número entre los dos números correctos.',
      },
      categories: [
        {
          id: 'deux-trois',
          label: {
            fr: 'Entre 2 000 000 et 3 000 000',
            es: 'Entre 2 000 000 y 3 000 000',
          },
        },
        {
          id: 'trois-quatre',
          label: {
            fr: 'Entre 3 000 000 et 4 000 000',
            es: 'Entre 3 000 000 y 4 000 000',
          },
        },
        {
          id: 'vingt-trente',
          label: {
            fr: 'Entre 20 000 000 et 30 000 000',
            es: 'Entre 20 000 000 y 30 000 000',
          },
        },
      ],
      items: [
        { id: 'n1', text: '2 870 000', category: 'deux-trois' },
        { id: 'n2', text: '3 100 000', category: 'trois-quatre' },
        { id: 'n3', text: '23 000 000', category: 'vingt-trente' },
        { id: 'n4', text: '2 099 999', category: 'deux-trois' },
        { id: 'n5', text: '3 999 000', category: 'trois-quatre' },
        { id: 'n6', text: '29 500 000', category: 'vingt-trente' },
      ],
      hint: {
        fr: 'Regarde la classe des millions de chaque nombre.',
        es: 'Mira la clase de los millones de cada número.',
      },
      explanation: {
        fr: 'La classe des millions suffit : 2 pour les nombres entre 2 et 3 millions, 3 pour ceux entre 3 et 4 millions. 23 000 000 et 29 500 000 ont huit chiffres : ils sont entre 20 et 30 millions.',
        es: 'Basta con la clase de los millones: 2 para los números entre 2 y 3 millones, 3 para los que están entre 3 y 4 millones. 23 000 000 y 29 500 000 tienen ocho cifras: están entre 20 y 30 millones.',
      },
    },
    {
      id: 'probleme-villes',
      kind: 'choice',
      prompt: {
        fr: 'Trois villes comptent 1 204 000, 987 000 et 1 190 500 habitants. Combien d’habitants compte la plus peuplée ?',
        es: 'Tres ciudades tienen 1 204 000, 987 000 y 1 190 500 habitantes. ¿Cuántos habitantes tiene la más poblada?',
      },
      options: [
        { id: 'a', text: '987 000' },
        { id: 'b', text: '1 190 500' },
        { id: 'c', text: '1 204 000' },
      ],
      answer: 'c',
      hint: {
        fr: 'Écarte d’abord le nombre qui a le moins de chiffres.',
        es: 'Descarta primero el número que tiene menos cifras.',
      },
      explanation: {
        fr: '987 000 n’a que six chiffres. Entre 1 204 000 et 1 190 500, le deuxième chiffre décide : 2 > 1. La ville la plus peuplée compte 1 204 000 habitants.',
        es: '987 000 solo tiene seis cifras. Entre 1 204 000 y 1 190 500 decide la segunda cifra: 2 > 1. La ciudad más poblada tiene 1 204 000 habitantes.',
      },
    },
    {
      id: 'probleme-boites',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une usine fabrique 3 250 000 vis et les range par boîtes de 1 000. Combien de boîtes pleines remplit-elle ?',
        es: 'Una fábrica produce 3 250 000 tornillos y los guarda en cajas de 1 000. ¿Cuántas cajas llenas completa?',
      },
      answers: ['3250'],
      suffix: { fr: 'boîtes', es: 'cajas' },
      hint: {
        fr: 'Une boîte contient un millier de vis. Cherche le nombre de milliers.',
        es: 'Una caja contiene un millar de tornillos. Busca el número de millares.',
      },
      explanation: {
        fr: '3 250 000 = 3 250 × 1 000. L’usine remplit 3 250 boîtes, et il ne reste aucune vis.',
        es: '3 250 000 = 3 250 × 1 000. La fábrica llena 3 250 cajas y no sobra ningún tornillo.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-lire',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre s’écrit « neuf millions six mille quarante » ?',
        es: '¿Qué número se escribe en francés « neuf millions six mille quarante »?',
      },
      options: [
        { id: 'a', text: '9 600 040' },
        { id: 'b', text: '9 006 040' },
        { id: 'c', text: '9 060 040' },
        { id: 'd', text: '96 040' },
      ],
      answer: 'b',
      explanation: {
        fr: 'Classe des millions : 9. Classe des mille : 6, écrit 006. Classe des unités : 40, écrit 040. Le nombre est 9 006 040.',
        es: 'Clase de los millones: 9. Clase de los miles: 6, escrito 006. Clase de las unidades: 40, escrito 040. El número es 9 006 040.',
      },
    },
    {
      id: 'quiz-ecrire',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Écris en chiffres : quarante millions cinq cent mille.',
        es: 'Escribe con cifras: « quarante millions cinq cent mille ».',
      },
      answers: ['40500000'],
      explanation: {
        fr: 'Classe des millions : 40. Classe des mille : 500. La classe des unités est vide : 000. Le nombre est 40 500 000.',
        es: 'Clase de los millones: 40. Clase de los miles: 500. La clase de las unidades está vacía: 000. El número es 40 500 000.',
      },
    },
    {
      id: 'quiz-rang',
      kind: 'choice',
      prompt: {
        fr: 'Dans 61 905 300, quel est le chiffre des dizaines de mille ?',
        es: 'En 61 905 300, ¿cuál es la cifra de las decenas de mil?',
      },
      options: [
        { id: 'a', text: '9' },
        { id: 'b', text: '0' },
        { id: 'c', text: '5' },
        { id: 'd', text: '1' },
      ],
      answer: 'b',
      explanation: {
        fr: 'La classe des mille s’écrit 905 : 9 centaines de mille, 0 dizaine de mille, 5 unités de mille. Le chiffre des dizaines de mille est 0.',
        es: 'La clase de los miles se escribe 905: 9 centenas de mil, 0 decenas de mil, 5 unidades de mil. La cifra de las decenas de mil es 0.',
      },
    },
    {
      id: 'quiz-recomposer',
      kind: 'input',
      mode: 'number',
      prompt: '(2 × 10 000 000) + (7 × 100 000) + (5 × 1 000) + (4 × 10) = ?',
      answers: ['20705040'],
      explanation: {
        fr: '20 000 000 + 700 000 + 5 000 + 40 = 20 705 040. Les rangs vides reçoivent un zéro.',
        es: '20 000 000 + 700 000 + 5 000 + 40 = 20 705 040. Las posiciones vacías reciben un cero.',
      },
    },
    {
      id: 'quiz-nombre-de',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le nombre de dizaines de mille dans 4 370 000 ?',
        es: '¿Cuál es el número de decenas de mil en 4 370 000?',
      },
      options: [
        { id: 'a', text: '7' },
        { id: 'b', text: '37' },
        { id: 'c', text: '437' },
        { id: 'd', text: '4 370' },
      ],
      answer: 'c',
      explanation: {
        fr: '4 370 000 = 437 × 10 000 : il y a 437 dizaines de mille. Le 7 est seulement le chiffre des dizaines de mille, et 4 370 est le nombre de milliers.',
        es: '4 370 000 = 437 × 10 000: hay 437 decenas de mil. El 7 es solo la cifra de las decenas de mil, y 4 370 es el número de millares.',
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
        { id: 'a', text: '20 100 000' },
        { id: 'b', text: '9 999 999' },
        { id: 'c', text: '9 909 999' },
        { id: 'd', text: '990 999' },
      ],
      explanation: {
        fr: '20 100 000 a huit chiffres : c’est le plus grand. 990 999 n’en a que six : c’est le plus petit. Entre 9 999 999 et 9 909 999, le troisième chiffre décide : 9 > 0.',
        es: '20 100 000 tiene ocho cifras: es el mayor. 990 999 solo tiene seis: es el menor. Entre 9 999 999 y 9 909 999 decide la tercera cifra: 9 > 0.',
      },
    },
    {
      id: 'quiz-encadrer',
      kind: 'cloze',
      prompt: {
        fr: 'Encadre 7 482 000 entre deux millions entiers qui se suivent.',
        es: 'Sitúa 7 482 000 entre dos millones enteros seguidos.',
      },
      text: '{1} < 7 482 000 < {2}',
      gaps: [
        {
          id: '1',
          options: ['6 000 000', '7 000 000', '7 400 000'],
          answer: 1,
        },
        {
          id: '2',
          options: ['7 500 000', '8 000 000', '10 000 000'],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Le nombre a 7 millions et un peu plus. Les deux millions entiers qui l’entourent sont 7 000 000 et 8 000 000.',
        es: 'El número tiene 7 millones y un poco más. Los dos millones enteros que lo rodean son 7 000 000 y 8 000 000.',
      },
    },
    {
      id: 'quiz-milliers-million',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans 3 000 000, il y a 3 000 milliers.',
        es: 'En 3 000 000 hay 3 000 millares.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. 1 million contient 1 000 milliers, donc 3 millions en contiennent 3 000.',
        es: 'Verdadero. 1 millón contiene 1 000 millares, así que 3 millones contienen 3 000.',
      },
    },
  ],
  flashcards: [
    {
      id: 'trois-classes',
      front: {
        fr: 'Quelles sont les trois classes d’un nombre à neuf chiffres ?',
        es: '¿Cuáles son las tres clases de un número de nueve cifras?',
      },
      back: {
        fr: 'Les millions, les mille, les unités.',
        es: 'Los millones, los miles y las unidades.',
      },
    },
    {
      id: 'milliers-dans-million',
      front: {
        fr: 'Combien de milliers y a-t-il dans un million ?',
        es: '¿Cuántos millares hay en un millón?',
      },
      back: '1 000',
    },
    {
      id: 'chiffre-et-nombre',
      front: {
        fr: 'Dans 2 746 800, quel est le chiffre des milliers ? Et le nombre de milliers ?',
        es: 'En 2 746 800, ¿cuál es la cifra de los millares? ¿Y el número de millares?',
      },
      back: {
        fr: 'Le chiffre : 6. Le nombre : 2 746.',
        es: 'La cifra: 6. El número: 2 746.',
      },
    },
    {
      id: 'comparer',
      front: {
        fr: 'Comment compare-t-on deux grands nombres ?',
        es: '¿Cómo se comparan dos números grandes?',
      },
      back: {
        fr: 'On compte les chiffres. S’il y en a autant, le premier chiffre différent à partir de la gauche décide.',
        es: 'Se cuentan las cifras. Si hay la misma cantidad, decide la primera cifra diferente empezando por la izquierda.',
      },
    },
    {
      id: 'deux-millions-cinquante-mille',
      front: {
        fr: 'Écris en chiffres : deux millions cinquante mille.',
        es: 'Escribe con cifras: « deux millions cinquante mille ».',
      },
      back: '2 050 000',
    },
    {
      id: 'encadrer',
      front: {
        fr: 'Que veut dire encadrer un nombre ?',
        es: '¿Qué quiere decir « encadrer » un número?',
      },
      back: {
        fr: 'L’écrire entre un nombre plus petit et un nombre plus grand.',
        es: 'Escribirlo entre un número menor y uno mayor.',
      },
    },
    {
      id: 'mille-million',
      front: {
        fr: '« Mille » et « million » prennent-ils un s au pluriel ?',
        es: 'En francés, ¿« mille » y « million » llevan s en plural?',
      },
      back: {
        fr: 'Mille : jamais. Million : oui, trois millions.',
        es: '« mille »: nunca. « million »: sí, « trois millions ».',
      },
    },
  ],
}
