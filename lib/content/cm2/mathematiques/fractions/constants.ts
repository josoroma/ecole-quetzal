import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_FRACTIONS: Lesson = {
  slug: 'fractions',
  title: {
    fr: 'Les fractions : partager, comparer, placer',
    es: 'Las fracciones: repartir, comparar, situar',
  },
  summary: {
    fr: 'Une fraction est un nombre. Tu vas la lire, la dessiner, la comparer à 1 et la placer sur une droite graduée.',
    es: 'Una fracción es un número. Vas a leerla, dibujarla, compararla con 1 y situarla en una recta numérica.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais dire ce que comptent le numérateur et le dénominateur.',
      es: 'Sé decir qué cuentan el numerador y el denominador.',
    },
    {
      fr: 'Je sais écrire une fraction plus grande que 1 comme un entier plus une fraction.',
      es: 'Sé escribir una fracción mayor que 1 como un entero más una fracción.',
    },
    {
      fr: 'Je sais comparer deux fractions et reconnaître deux fractions égales.',
      es: 'Sé comparar dos fracciones y reconocer dos fracciones iguales.',
    },
    {
      fr: 'Je sais additionner deux fractions qui ont le même dénominateur.',
      es: 'Sé sumar dos fracciones que tienen el mismo denominador.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'partager',
      title: {
        fr: 'Couper en parts égales',
        es: 'Cortar en partes iguales',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu partages une tablette de chocolat avec trois amis. Pour que ce soit juste, vous la coupez en **4 parts égales**. Chacun reçoit une part sur les quatre : un quart de la tablette. On écrit **1/4**.\n\nSi tu gardes trois parts pour toi, tu as trois quarts de la tablette : **3/4**.',
            es: 'Repartes una tableta de chocolate con tres amigos. Para que sea justo, la cortan en **4 partes iguales**. Cada uno recibe una parte de las cuatro: un cuarto de la tableta. Se escribe **1/4**.\n\nSi te quedas con tres partes, tienes tres cuartos de la tableta: **3/4**.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Trois quarts : 3 parts sur 4',
            es: 'Tres cuartos: 3 partes de 4',
          },
          visual: {
            kind: 'fraction',
            numerator: 3,
            denominator: 4,
            shape: 'barre',
          },
          caption: {
            fr: 'La barre entière est l’unité. Elle est coupée en 4 parts égales, 3 sont coloriées.',
            es: 'La barra entera es la unidad. Está cortada en 4 partes iguales y 3 están coloreadas.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Les deux nombres', es: 'Los dos números' },
          body: {
            fr: "Le nombre du bas est le **dénominateur** : il dit en combien de parts égales on coupe l'unité.\n\nLe nombre du haut est le **numérateur** : il dit combien de parts on prend.",
            es: 'El número de abajo es el *dénominateur* (**denominador**): dice en cuántas partes iguales se corta la unidad.\n\nEl número de arriba es el *numérateur* (**numerador**): dice cuántas partes se toman.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis des fractions',
            es: 'Construye fracciones',
          },
          lab: { id: 'fraction-bars', mode: 'construire' },
          caption: {
            fr: 'Choisis d’abord le nombre de parts, puis touche les parts à colorier.',
            es: 'Elige primero el número de partes y luego toca las partes que quieres colorear.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-denominateur',
            kind: 'choice',
            prompt: {
              fr: 'Dans la fraction 5/8, que dit le 8 ?',
              es: 'En la fracción 5/8, ¿qué dice el 8?',
            },
            options: [
              {
                id: 'parts',
                text: {
                  fr: 'L’unité est coupée en 8 parts égales.',
                  es: 'La unidad está cortada en 8 partes iguales.',
                },
              },
              {
                id: 'prises',
                text: { fr: 'On prend 8 parts.', es: 'Se toman 8 partes.' },
              },
              {
                id: 'reste',
                text: { fr: 'Il reste 8 parts.', es: 'Quedan 8 partes.' },
              },
            ],
            answer: 'parts',
            hint: {
              fr: 'Le nombre du bas, c’est le dénominateur.',
              es: 'El número de abajo es el denominador.',
            },
            explanation: {
              fr: 'Le 8 est le dénominateur : il donne le nombre de parts égales dans une unité. Le 5 dit combien on en prend.',
              es: 'El 8 es el denominador: da el número de partes iguales en una unidad. El 5 dice cuántas se toman.',
            },
          },
        },
      ],
    },
    {
      id: 'plus-grand-que-un',
      title: {
        fr: 'Des fractions plus grandes que 1',
        es: 'Fracciones mayores que 1',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Rien n'oblige à s'arrêter à une unité. Avec deux tablettes coupées en quarts, tu peux prendre 7 parts : **7/4**. Tu as alors plus d'une tablette entière.\n\nPour savoir si une fraction dépasse 1, compare ses deux nombres. Si le numérateur est plus grand que le dénominateur, la fraction est plus grande que 1.",
            es: 'Nada obliga a detenerse en una unidad. Con dos tabletas cortadas en cuartos puedes tomar 7 partes: **7/4**. Tienes entonces más de una tableta entera.\n\nPara saber si una fracción pasa de 1, compara sus dos números. Si el numerador es mayor que el denominador, la fracción es mayor que 1.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Écrire 7/4 avec un entier',
            es: 'Escribir 7/4 con un entero',
          },
          steps: [
            {
              text: {
                fr: 'Il faut **4 quarts** pour faire une unité : 4/4 = 1.',
                es: 'Hacen falta **4 cuartos** para formar una unidad: 4/4 = 1.',
              },
              visual: { kind: 'fraction', numerator: 4, denominator: 4 },
            },
            {
              text: {
                fr: 'Dans 7 quarts, il y a 4 quarts, et il en reste 3 : 7 = 4 + 3.',
                es: 'En 7 cuartos hay 4 cuartos y sobran 3: 7 = 4 + 3.',
              },
            },
            {
              text: {
                fr: 'Donc **7/4 = 1 + 3/4**. La fraction est entre 1 et 2.',
                es: 'Entonces **7/4 = 1 + 3/4**. La fracción está entre 1 y 2.',
              },
              visual: { kind: 'fraction', numerator: 7, denominator: 4 },
            },
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Sur la droite graduée',
            es: 'En la recta numérica',
          },
          visual: {
            kind: 'number-line',
            min: 0,
            max: 2,
            step: 0.25,
            labelEvery: 4,
            marks: [
              { value: 0.75, label: '3/4' },
              { value: 1.75, label: '7/4' },
            ],
          },
          caption: {
            fr: 'Chaque unité est coupée en 4. On compte les quarts à partir de 0 : 7/4 arrive après 1.',
            es: 'Cada unidad está cortada en 4. Se cuentan los cuartos desde 0: 7/4 llega después de 1.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-entier',
            kind: 'cloze',
            prompt: {
              fr: 'Complète l’égalité.',
              es: 'Completa la igualdad.',
            },
            text: '9/5 = {1} + {2}',
            gaps: [
              { id: '1', options: ['1', '2', '4'], answer: 0 },
              { id: '2', options: ['1/5', '4/5', '5/4'], answer: 1 },
            ],
            hint: {
              fr: 'Combien de cinquièmes faut-il pour faire 1 ?',
              es: '¿Cuántos quintos hacen falta para formar 1?',
            },
            explanation: {
              fr: '5 cinquièmes font 1. Dans 9 cinquièmes, il en reste 4 : 9/5 = 1 + 4/5.',
              es: '5 quintos forman 1. En 9 quintos sobran 4: 9/5 = 1 + 4/5.',
            },
          },
        },
      ],
    },
    {
      id: 'comparer',
      title: { fr: 'Comparer deux fractions', es: 'Comparar dos fracciones' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Comparer deux fractions, c’est dire laquelle représente la plus grande quantité. Trois cas reviennent souvent.',
            es: 'Comparar dos fracciones es decir cuál representa la mayor cantidad. Hay tres casos que aparecen a menudo.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Même dénominateur** : les parts ont la même taille, on compare les numérateurs. 2/5 < 4/5.',
              es: '**Mismo denominador**: las partes tienen el mismo tamaño, se comparan los numeradores. 2/5 < 4/5.',
            },
            {
              fr: '**Même numérateur** : on prend autant de parts, mais elles n’ont pas la même taille. Les tiers sont plus grands que les quarts, donc 2/3 > 2/4.',
              es: '**Mismo numerador**: se toma la misma cantidad de partes, pero no tienen el mismo tamaño. Los tercios son más grandes que los cuartos, así que 2/3 > 2/4.',
            },
            {
              fr: '**Par rapport à 1** : 5/4 dépasse 1 et 9/10 ne l’atteint pas, donc 5/4 > 9/10.',
              es: '**Con respecto a 1**: 5/4 pasa de 1 y 9/10 no llega, así que 5/4 > 9/10.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'Un dénominateur plus grand ne donne pas une fraction plus grande. Plus on coupe l’unité en parts nombreuses, plus chaque part est petite : 1/8 est plus petit que 1/3.',
            es: 'Un denominador más grande no da una fracción más grande. Cuantas más partes se cortan en la unidad, más pequeña es cada una: 1/8 es menor que 1/3.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Laquelle est la plus grande ?', es: '¿Cuál es mayor?' },
          lab: { id: 'fraction-bars', mode: 'comparer' },
        },
      ],
    },
    {
      id: 'egales',
      title: { fr: 'Des fractions égales', es: 'Fracciones iguales' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Coupe une pizza en 2 et manges-en une part : tu as mangé 1/2. Coupe la même pizza en 4 et manges-en deux parts : tu as mangé 2/4. C'est exactement la même quantité de pizza.\n\nOn dit que 1/2 et 2/4 sont des **fractions égales**. Ce sont deux écritures du même nombre.",
            es: 'Corta una pizza en 2 y cómete una parte: comiste 1/2. Corta la misma pizza en 4 y cómete dos partes: comiste 2/4. Es exactamente la misma cantidad de pizza.\n\nSe dice que 1/2 y 2/4 son **fracciones iguales** (*fractions égales*). Son dos escrituras del mismo número.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'La règle', es: 'La regla' },
          body: {
            fr: 'On obtient une fraction égale en multipliant le numérateur **et** le dénominateur par le même nombre. 2/3 = 4/6 = 8/12.',
            es: 'Se obtiene una fracción igual multiplicando el numerador **y** el denominador por el mismo número. 2/3 = 4/6 = 8/12.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Recoupe les parts',
            es: 'Vuelve a cortar las partes',
          },
          lab: { id: 'fraction-bars', mode: 'equivalentes' },
          caption: {
            fr: 'Déplace le curseur : chaque part est recoupée, la longueur coloriée ne change pas.',
            es: 'Mueve el control: cada parte se vuelve a cortar y la longitud coloreada no cambia.',
          },
        },
      ],
    },
    {
      id: 'additionner',
      title: {
        fr: 'Additionner des fractions de même dénominateur',
        es: 'Sumar fracciones con el mismo denominador',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deux cinquièmes plus un cinquième, cela fait trois cinquièmes, comme deux pommes plus une pomme font trois pommes. Quand les parts ont la même taille, on additionne les numérateurs et on **garde le dénominateur**.',
            es: 'Dos quintos más un quinto son tres quintos, igual que dos manzanas más una manzana son tres manzanas. Cuando las partes tienen el mismo tamaño, se suman los numeradores y **se conserva el denominador**.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Calculer 3/5 + 4/5', es: 'Calcular 3/5 + 4/5' },
          steps: [
            {
              text: {
                fr: 'Les deux fractions comptent des cinquièmes : les parts ont la même taille.',
                es: 'Las dos fracciones cuentan quintos: las partes tienen el mismo tamaño.',
              },
            },
            {
              text: {
                fr: 'On additionne les numérateurs : 3 + 4 = 7. On garde le dénominateur : **7/5**.',
                es: 'Se suman los numeradores: 3 + 4 = 7. Se conserva el denominador: **7/5**.',
              },
            },
            {
              text: {
                fr: '7/5 dépasse 1. On peut l’écrire **1 + 2/5**.',
                es: '7/5 pasa de 1. Se puede escribir **1 + 2/5**.',
              },
              visual: {
                kind: 'fraction',
                numerator: 7,
                denominator: 5,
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
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le **dénominateur** dit en combien de parts égales on coupe l’unité ; le **numérateur** dit combien de parts on prend.',
      es: 'El **denominador** dice en cuántas partes iguales se corta la unidad; el **numerador** dice cuántas partes se toman.',
    },
    {
      fr: 'Si le numérateur est plus grand que le dénominateur, la fraction est **plus grande que 1** : 7/4 = 1 + 3/4.',
      es: 'Si el numerador es mayor que el denominador, la fracción es **mayor que 1**: 7/4 = 1 + 3/4.',
    },
    {
      fr: 'Multiplier le numérateur et le dénominateur par le même nombre donne une **fraction égale** : 1/2 = 2/4.',
      es: 'Multiplicar el numerador y el denominador por el mismo número da una **fracción igual**: 1/2 = 2/4.',
    },
    {
      fr: 'Avec le même dénominateur, on **additionne les numérateurs** et on garde le dénominateur.',
      es: 'Con el mismo denominador, **se suman los numeradores** y se conserva el denominador.',
    },
  ],
  terms: [
    {
      term: { fr: 'numérateur', es: 'numérateur (numerador)' },
      definition: {
        fr: 'Le nombre du haut : combien de parts on prend.',
        es: 'El número de arriba: cuántas partes se toman.',
      },
    },
    {
      term: { fr: 'dénominateur', es: 'dénominateur (denominador)' },
      definition: {
        fr: 'Le nombre du bas : en combien de parts égales l’unité est coupée.',
        es: 'El número de abajo: en cuántas partes iguales está cortada la unidad.',
      },
    },
    {
      term: { fr: 'unité', es: 'unité (unidad)' },
      definition: {
        fr: 'Ce qui vaut 1 : la tablette entière, la barre entière.',
        es: 'Lo que vale 1: la tableta entera, la barra entera.',
      },
    },
    {
      term: {
        fr: 'fractions égales',
        es: 'fractions égales (fracciones iguales)',
      },
      definition: {
        fr: 'Deux écritures différentes du même nombre, comme 1/2 et 2/4.',
        es: 'Dos escrituras diferentes del mismo número, como 1/2 y 2/4.',
      },
    },
  ],
  practice: [
    {
      id: 'lire-dessin',
      kind: 'choice',
      prompt: {
        fr: 'Quelle fraction du disque est coloriée ?',
        es: '¿Qué fracción del disco está coloreada?',
      },
      visual: { kind: 'fraction', numerator: 5, denominator: 6 },
      options: [
        { id: 'a', text: '5/6' },
        { id: 'b', text: '6/5' },
        { id: 'c', text: '1/6' },
        { id: 'd', text: '5/11' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compte toutes les parts, puis les parts coloriées.',
        es: 'Cuenta todas las partes y luego las partes coloreadas.',
      },
      explanation: {
        fr: 'Le disque est coupé en 6 parts égales et 5 sont coloriées : 5/6.',
        es: 'El disco está cortado en 6 partes iguales y 5 están coloreadas: 5/6.',
      },
    },
    {
      id: 'vocabulaire',
      kind: 'match',
      prompt: {
        fr: 'Dans la fraction 3/10, relie chaque mot à ce qu’il désigne.',
        es: 'En la fracción 3/10, une cada palabra con lo que designa.',
      },
      pairs: [
        {
          id: 'num',
          left: { fr: 'numérateur', es: 'numérateur (numerador)' },
          right: '3',
        },
        {
          id: 'den',
          left: { fr: 'dénominateur', es: 'dénominateur (denominador)' },
          right: '10',
        },
        {
          id: 'lecture',
          left: { fr: 'on lit', es: 'se lee' },
          right: { fr: 'trois dixièmes', es: 'tres décimos' },
        },
      ],
      hint: {
        fr: 'Relis l’encadré « Les deux nombres » : lequel est en haut, lequel est en bas ?',
        es: 'Vuelve a leer el recuadro «Los dos números»: ¿cuál está arriba y cuál está abajo?',
      },
      explanation: {
        fr: 'Le 3 est en haut : c’est le numérateur. Le 10 est en bas : c’est le dénominateur. On lit « trois dixièmes ».',
        es: 'El 3 está arriba: es el numerador. El 10 está abajo: es el denominador. En francés se lee « trois dixièmes ».',
      },
    },
    {
      id: 'classer-un',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque fraction dans la bonne boîte.',
        es: 'Coloca cada fracción en la caja correcta.',
      },
      categories: [
        { id: 'moins', label: { fr: 'Plus petite que 1', es: 'Menor que 1' } },
        { id: 'egal', label: { fr: 'Égale à 1', es: 'Igual a 1' } },
        { id: 'plus', label: { fr: 'Plus grande que 1', es: 'Mayor que 1' } },
      ],
      items: [
        { id: 'f1', text: '3/4', category: 'moins' },
        { id: 'f2', text: '9/8', category: 'plus' },
        { id: 'f3', text: '6/6', category: 'egal' },
        { id: 'f4', text: '7/10', category: 'moins' },
        { id: 'f5', text: '5/2', category: 'plus' },
        { id: 'f6', text: '12/12', category: 'egal' },
      ],
      hint: {
        fr: 'Compare le numérateur et le dénominateur de chaque fraction.',
        es: 'Compara el numerador y el denominador de cada fracción.',
      },
      explanation: {
        fr: 'Numérateur plus petit que le dénominateur : moins que 1. Les deux égaux : exactement 1. Numérateur plus grand : plus que 1.',
        es: 'Numerador menor que el denominador: menos que 1. Los dos iguales: exactamente 1. Numerador mayor: más que 1.',
      },
    },
    {
      id: 'entier-fraction',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '11/4 = 2 + ?/4. Quel est le numérateur qui manque ?',
        es: '11/4 = 2 + ?/4. ¿Qué numerador falta?',
      },
      answers: ['3'],
      hint: {
        fr: 'Deux unités, cela fait combien de quarts ?',
        es: 'Dos unidades, ¿cuántos cuartos son?',
      },
      explanation: {
        fr: '2 unités font 8 quarts. 11 − 8 = 3, donc 11/4 = 2 + 3/4.',
        es: '2 unidades son 8 cuartos. 11 − 8 = 3, así que 11/4 = 2 + 3/4.',
      },
    },
    {
      id: 'meme-denominateur',
      kind: 'order',
      prompt: {
        fr: 'Range ces fractions de la plus petite à la plus grande.',
        es: 'Ordena estas fracciones de la menor a la mayor.',
      },
      items: [
        { id: 'a', text: '2/9' },
        { id: 'b', text: '5/9' },
        { id: 'c', text: '7/9' },
        { id: 'd', text: '11/9' },
      ],
      hint: {
        fr: 'Elles ont toutes le même dénominateur : regarde les numérateurs.',
        es: 'Todas tienen el mismo denominador: mira los numeradores.',
      },
      explanation: {
        fr: 'Ce sont toutes des neuvièmes. Plus on en prend, plus la fraction est grande : 2/9 < 5/9 < 7/9 < 11/9.',
        es: 'Todas son novenos. Cuantos más se toman, mayor es la fracción: 2/9 < 5/9 < 7/9 < 11/9.',
      },
    },
    {
      id: 'meme-numerateur',
      kind: 'choice',
      prompt: {
        fr: 'Quelle est la plus grande : 3/5 ou 3/8 ?',
        es: '¿Cuál es mayor: 3/5 o 3/8?',
      },
      options: [
        { id: 'a', text: '3/5' },
        { id: 'b', text: '3/8' },
        { id: 'c', text: { fr: 'Elles sont égales.', es: 'Son iguales.' } },
      ],
      answer: 'a',
      hint: {
        fr: 'On prend 3 parts dans les deux cas. Quelles parts sont les plus grandes ?',
        es: 'Se toman 3 partes en los dos casos. ¿Qué partes son más grandes?',
      },
      explanation: {
        fr: 'Les cinquièmes sont plus grands que les huitièmes. Trois grandes parts font plus que trois petites : 3/5 > 3/8.',
        es: 'Los quintos son más grandes que los octavos. Tres partes grandes son más que tres pequeñas: 3/5 > 3/8.',
      },
    },
    {
      id: 'egale-a',
      kind: 'multi',
      prompt: {
        fr: 'Quelles fractions sont égales à 1/2 ?',
        es: '¿Qué fracciones son iguales a 1/2?',
      },
      options: [
        { id: 'a', text: '2/4' },
        { id: 'b', text: '3/5' },
        { id: 'c', text: '5/10' },
        { id: 'd', text: '4/6' },
        { id: 'e', text: '6/12' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Dans une fraction égale à 1/2, le dénominateur est le double du numérateur.',
        es: 'En una fracción igual a 1/2, el denominador es el doble del numerador.',
      },
      explanation: {
        fr: '2/4, 5/10 et 6/12 valent la moitié de l’unité : le numérateur est la moitié du dénominateur.',
        es: '2/4, 5/10 y 6/12 valen la mitad de la unidad: el numerador es la mitad del denominador.',
      },
    },
    {
      id: 'completer-egalite',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '2/3 = ?/12. Quel numérateur faut-il écrire ?',
        es: '2/3 = ?/12. ¿Qué numerador hay que escribir?',
      },
      answers: ['8'],
      hint: {
        fr: 'Par combien a-t-on multiplié 3 pour obtenir 12 ?',
        es: '¿Por cuánto se multiplicó 3 para obtener 12?',
      },
      explanation: {
        fr: '3 × 4 = 12. On multiplie aussi le numérateur par 4 : 2 × 4 = 8. Donc 2/3 = 8/12.',
        es: '3 × 4 = 12. También se multiplica el numerador por 4: 2 × 4 = 8. Entonces 2/3 = 8/12.',
      },
    },
    {
      id: 'somme-simple',
      kind: 'choice',
      prompt: '2/7 + 3/7 = ?',
      options: [
        { id: 'a', text: '5/7' },
        { id: 'b', text: '5/14' },
        { id: 'c', text: '6/7' },
        { id: 'd', text: '1' },
      ],
      answer: 'a',
      hint: {
        fr: 'Les parts ont la même taille : ce sont des septièmes.',
        es: 'Las partes tienen el mismo tamaño: son séptimos.',
      },
      explanation: {
        fr: 'On additionne les numérateurs, 2 + 3 = 5, et on garde le dénominateur : 5/7. Le dénominateur ne s’additionne pas.',
        es: 'Se suman los numeradores, 2 + 3 = 5, y se conserva el denominador: 5/7. El denominador no se suma.',
      },
    },
    {
      id: 'probleme-gateau',
      kind: 'choice',
      prompt: {
        fr: 'Lina mange 3/8 d’un gâteau et son frère en mange 2/8. Quelle fraction du gâteau reste-t-il ?',
        es: 'Lina come 3/8 de un pastel y su hermano come 2/8. ¿Qué fracción del pastel queda?',
      },
      options: [
        { id: 'a', text: '3/8' },
        { id: 'b', text: '5/8' },
        { id: 'c', text: '1/8' },
        { id: 'd', text: '5/16' },
      ],
      answer: 'a',
      hint: {
        fr: 'Calcule d’abord ce qui a été mangé. Le gâteau entier, c’est 8/8.',
        es: 'Calcula primero lo que se comieron. El pastel entero son 8/8.',
      },
      explanation: {
        fr: 'Ils ont mangé 3/8 + 2/8 = 5/8. Le gâteau entier vaut 8/8, il reste donc 8/8 − 5/8 = 3/8.',
        es: 'Se comieron 3/8 + 2/8 = 5/8. El pastel entero vale 8/8, así que quedan 8/8 − 5/8 = 3/8.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-lecture',
      kind: 'choice',
      prompt: {
        fr: 'Comment lit-on la fraction 7/4 ?',
        es: '¿Cómo se lee en francés la fracción 7/4?',
      },
      options: [
        { id: 'a', text: 'sept quarts' },
        { id: 'b', text: 'quatre septièmes' },
        { id: 'c', text: 'sept quatre' },
        { id: 'd', text: 'sept demis' },
      ],
      answer: 'a',
      explanation: {
        fr: 'On lit d’abord le numérateur, puis le nom des parts : sept quarts.',
        es: 'Se lee primero el numerador y luego el nombre de las partes: « sept quarts » (siete cuartos).',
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
        max: 2,
        step: 0.2,
        labelEvery: 5,
        marks: [{ value: 1.4 }],
      },
      options: [
        { id: 'a', text: '7/5' },
        { id: 'b', text: '4/5' },
        { id: 'c', text: '7/10' },
        { id: 'd', text: '5/7' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Chaque unité est coupée en 5. La flèche est sur la 7e graduation après 0 : 7/5, soit 1 + 2/5.',
        es: 'Cada unidad está cortada en 5. La flecha está en la 7.ª marca después de 0: 7/5, es decir, 1 + 2/5.',
      },
    },
    {
      id: 'quiz-entier',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '13/5 = ? + 3/5. Quel est le nombre entier ?',
        es: '13/5 = ? + 3/5. ¿Cuál es el número entero?',
      },
      answers: ['2'],
      explanation: {
        fr: '10 cinquièmes font 2 unités, et il reste 3 cinquièmes : 13/5 = 2 + 3/5.',
        es: '10 quintos son 2 unidades y sobran 3 quintos: 13/5 = 2 + 3/5.',
      },
    },
    {
      id: 'quiz-comparer',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon signe.',
        es: 'Elige el signo correcto.',
      },
      text: '4/9 {1} 7/9     5/6 {2} 5/8     6/5 {3} 9/10',
      gaps: [
        { id: '1', options: ['<', '=', '>'], answer: 0 },
        { id: '2', options: ['<', '=', '>'], answer: 2 },
        { id: '3', options: ['<', '=', '>'], answer: 2 },
      ],
      explanation: {
        fr: 'Même dénominateur : 4 < 7. Même numérateur : les sixièmes sont plus grands que les huitièmes. Enfin 6/5 dépasse 1 et 9/10 non.',
        es: 'Mismo denominador: 4 < 7. Mismo numerador: los sextos son más grandes que los octavos. Por último, 6/5 pasa de 1 y 9/10 no.',
      },
    },
    {
      id: 'quiz-egales',
      kind: 'truefalse',
      prompt: {
        fr: '3/4 et 9/12 sont deux fractions égales.',
        es: '3/4 y 9/12 son dos fracciones iguales.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : 3 × 3 = 9 et 4 × 3 = 12. Le numérateur et le dénominateur ont été multipliés par le même nombre.',
        es: 'Verdadero: 3 × 3 = 9 y 4 × 3 = 12. El numerador y el denominador se multiplicaron por el mismo número.',
      },
    },
    {
      id: 'quiz-somme',
      kind: 'choice',
      prompt: '5/6 + 4/6 = ?',
      options: [
        { id: 'a', text: '9/6' },
        { id: 'b', text: '9/12' },
        { id: 'c', text: '20/6' },
        { id: 'd', text: '1/6' },
      ],
      answer: 'a',
      explanation: {
        fr: '5 + 4 = 9 et on garde les sixièmes : 9/6, c’est-à-dire 1 + 3/6.',
        es: '5 + 4 = 9 y se conservan los sextos: 9/6, es decir, 1 + 3/6.',
      },
    },
  ],
  flashcards: [
    {
      id: 'role-denominateur',
      front: {
        fr: 'Que dit le dénominateur d’une fraction ?',
        es: '¿Qué dice el denominador de una fracción?',
      },
      back: {
        fr: 'En combien de parts égales l’unité est coupée.',
        es: 'En cuántas partes iguales está cortada la unidad.',
      },
    },
    {
      id: 'role-numerateur',
      front: {
        fr: 'Que dit le numérateur d’une fraction ?',
        es: '¿Qué dice el numerador de una fracción?',
      },
      back: {
        fr: 'Combien de parts on prend.',
        es: 'Cuántas partes se toman.',
      },
    },
    {
      id: 'plus-grand-que-un',
      front: {
        fr: 'Comment reconnaître une fraction plus grande que 1 ?',
        es: '¿Cómo se reconoce una fracción mayor que 1?',
      },
      back: {
        fr: 'Son numérateur est plus grand que son dénominateur.',
        es: 'Su numerador es mayor que su denominador.',
      },
    },
    {
      id: 'fraction-egale',
      front: {
        fr: 'Comment fabriquer une fraction égale à 2/3 ?',
        es: '¿Cómo se fabrica una fracción igual a 2/3?',
      },
      back: {
        fr: 'On multiplie le numérateur et le dénominateur par le même nombre : 4/6, 6/9, 8/12.',
        es: 'Se multiplican el numerador y el denominador por el mismo número: 4/6, 6/9, 8/12.',
      },
    },
    {
      id: 'addition',
      front: '3/8 + 2/8 = ?',
      back: {
        fr: '5/8. On additionne les numérateurs et on garde le dénominateur.',
        es: '5/8. Se suman los numeradores y se conserva el denominador.',
      },
    },
    {
      id: 'sept-quarts',
      front: {
        fr: 'Écris 7/4 avec un entier et une fraction.',
        es: 'Escribe 7/4 con un entero y una fracción.',
      },
      back: '1 + 3/4',
    },
  ],
}
