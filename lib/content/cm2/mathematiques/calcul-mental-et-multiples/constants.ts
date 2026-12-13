import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_CALCUL_MENTAL_ET_MULTIPLES: Lesson = {
  slug: 'calcul-mental-et-multiples',
  title: {
    fr: 'Calculer de tête et trouver les multiples',
    es: 'Calcular mentalmente y encontrar los múltiplos',
  },
  summary: {
    fr: 'Tu vas apprendre des façons de calculer sans poser l’opération, puis reconnaître les multiples et les diviseurs d’un nombre.',
    es: 'Vas a aprender maneras de calcular sin hacer la operación por escrito y luego a reconocer los múltiplos y los divisores de un número.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais trouver un complément à 100 ou à 1 000, un double et une moitié.',
      es: 'Sé encontrar un complemento a 100 o a 1 000, un doble y una mitad.',
    },
    {
      fr: 'Je sais multiplier un nombre décimal par 10, 100 ou 1 000 et le diviser par 10 ou 100.',
      es: 'Sé multiplicar un número decimal por 10, 100 o 1 000 y dividirlo por 10 o 100.',
    },
    {
      fr: 'Je sais couper un produit en morceaux pour le calculer et estimer un ordre de grandeur.',
      es: 'Sé descomponer un producto para calcularlo y estimar un resultado aproximado.',
    },
    {
      fr: 'Je sais dire si un nombre est un multiple ou un diviseur d’un autre.',
      es: 'Sé decir si un número es múltiplo o divisor de otro.',
    },
    {
      fr: 'Je sais reconnaître un nombre divisible par 2, par 5 ou par 10.',
      es: 'Sé reconocer un número divisible por 2, por 5 o por 10.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'completer',
      title: {
        fr: 'Compléter jusqu’à 100 ou 1 000',
        es: 'Completar hasta 100 o 1 000',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, un citron coûte 37 centimes. Tu paies avec une pièce de 1 €, c’est-à-dire 100 centimes. La marchande ne pose pas de soustraction. Elle avance par bonds : de 37 à 40, il y a 3 ; de 40 à 100, il y a 60. Elle te rend 3 + 60 = **63 centimes**.\n\nLe nombre qui manque pour arriver à 100 s’appelle le **complément** à 100. Ici, 37 + 63 = 100.',
            es: 'En el mercado, un limón cuesta 37 céntimos. Pagas con una moneda de 1 €, es decir, 100 céntimos. La vendedora no hace una resta por escrito. Avanza por saltos: de 37 a 40 hay 3; de 40 a 100 hay 60. Te devuelve 3 + 60 = **63 céntimos**.\n\nEl número que falta para llegar a 100 se llama *complément* (**complemento**) a 100. Aquí, 37 + 63 = 100.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Deux bonds : + 3, puis + 60',
            es: 'Dos saltos: + 3 y luego + 60',
          },
          visual: {
            kind: 'number-line',
            min: 30,
            max: 100,
            step: 5,
            labelEvery: 2,
            marks: [{ value: 37, label: '37' }, { value: 40 }, { value: 100 }],
          },
          caption: {
            fr: 'Le premier bond va jusqu’à la dizaine suivante. Le second va jusqu’à 100.',
            es: 'El primer salto llega hasta la decena siguiente. El segundo llega hasta 100.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compléter 460 jusqu’à 1 000',
            es: 'Completar 460 hasta 1 000',
          },
          steps: [
            {
              text: {
                fr: 'Premier bond jusqu’à la centaine suivante : 460 + 40 = 500.',
                es: 'Primer salto hasta la centena siguiente: 460 + 40 = 500.',
              },
            },
            {
              text: {
                fr: 'Deuxième bond jusqu’à 1 000 : 500 + 500 = 1 000.',
                es: 'Segundo salto hasta 1 000: 500 + 500 = 1 000.',
              },
            },
            {
              text: {
                fr: 'On ajoute les deux bonds : 40 + 500 = **540**. Donc 460 + 540 = 1 000.',
                es: 'Se suman los dos saltos: 40 + 500 = **540**. Entonces 460 + 540 = 1 000.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Vérifie en ajoutant', es: 'Comprueba sumando' },
          body: {
            fr: 'Une erreur fréquente : compléter chaque chiffre à 10. Pour 37, cela donne 73, et 37 + 73 = 110. Ajoute toujours les deux nombres pour vérifier que tu tombes sur 100.',
            es: 'Un error frecuente: completar cada cifra hasta 10. Para 37 da 73, y 37 + 73 = 110. Suma siempre los dos números para comprobar que llegas a 100.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Entraîne-toi aux compléments',
            es: 'Practica los complementos',
          },
          lab: { id: 'mental-math', skill: 'complements' },
          caption: {
            fr: 'Avance par bonds dans ta tête : d’abord jusqu’à la dizaine, puis jusqu’au bout.',
            es: 'Avanza por saltos en tu cabeza: primero hasta la decena y luego hasta el final.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-complement',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Quel nombre manque ? 58 + ? = 100',
              es: '¿Qué número falta? 58 + ? = 100',
            },
            answers: ['42'],
            hint: {
              fr: 'Va d’abord de 58 à 60.',
              es: 'Ve primero de 58 a 60.',
            },
            explanation: {
              fr: '58 + 2 = 60, puis 60 + 40 = 100. Il manque 2 + 40 = 42.',
              es: '58 + 2 = 60 y luego 60 + 40 = 100. Faltan 2 + 40 = 42.',
            },
          },
        },
      ],
    },
    {
      id: 'doubles-moities',
      title: {
        fr: 'Doubler et prendre la moitié',
        es: 'Duplicar y sacar la mitad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Doubler, c’est multiplier par 2. Prendre la **moitié**, c’est partager en 2 parts égales. Pour un grand nombre ou un décimal, coupe-le en morceaux que tu connais.\n\nLe double de 36 : le double de 30, 60, plus le double de 6, 12. Cela fait **72**.\n\nLa moitié de 15 : la moitié de 14, 7, plus la moitié de 1, 0,5. Cela fait **7,5**.',
            es: 'Duplicar es multiplicar por 2. Sacar la **mitad** es repartir en 2 partes iguales. Si el número es grande o decimal, córtalo en trozos que conoces.\n\nEl doble de 36: el doble de 30, 60, más el doble de 6, 12. Da **72**.\n\nLa mitad de 15: la mitad de 14, 7, más la mitad de 1, 0,5. Da **7,5**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le double et la moitié de quelques nombres',
            es: 'El doble y la mitad de algunos números',
          },
          headers: [
            { fr: 'Nombre', es: 'Número' },
            { fr: 'Double', es: 'Doble' },
            { fr: 'Moitié', es: 'Mitad' },
          ],
          rows: [
            ['36', '72', '18'],
            ['15', '30', '7,5'],
            ['9', '18', '4,5'],
            ['4,6', '9,2', '2,3'],
            ['250', '500', '125'],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Deux raccourcis', es: 'Dos atajos' },
          body: {
            fr: 'Pour **diviser par 4**, prends la moitié de la moitié : 84 → 42 → 21.\n\nPour **multiplier par 5**, multiplie par 10, puis prends la moitié : 4,6 × 5 → 46 → 23.',
            es: 'Para **dividir por 4**, saca la mitad de la mitad: 84 → 42 → 21.\n\nPara **multiplicar por 5**, multiplica por 10 y luego saca la mitad: 4,6 × 5 → 46 → 23.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Doubles et moitiés en série',
            es: 'Dobles y mitades en serie',
          },
          lab: { id: 'mental-math', skill: 'doubles-moities' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-moitie',
            kind: 'choice',
            prompt: {
              fr: 'Quelle est la moitié de 17 ?',
              es: '¿Cuál es la mitad de 17?',
            },
            options: [
              { id: 'a', text: '8,5' },
              { id: 'b', text: '8' },
              { id: 'c', text: '9' },
              { id: 'd', text: '34' },
            ],
            answer: 'a',
            hint: {
              fr: 'Coupe 17 en 16 et 1.',
              es: 'Corta 17 en 16 y 1.',
            },
            explanation: {
              fr: 'La moitié de 16 est 8, la moitié de 1 est 0,5. Donc la moitié de 17 est 8,5. 34 est le double.',
              es: 'La mitad de 16 es 8 y la mitad de 1 es 0,5. Entonces la mitad de 17 es 8,5. 34 es el doble.',
            },
          },
        },
      ],
    },
    {
      id: 'fois-dix',
      title: {
        fr: 'Multiplier et diviser par 10, 100, 1 000',
        es: 'Multiplicar y dividir por 10, 100, 1 000',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans 3,7, le 3 compte des unités et le 7 compte des dixièmes. Multiplie par 10 : chaque unité devient une dizaine, chaque dixième devient une unité. Le résultat est **37**.\n\nQuand on multiplie par 10, chaque chiffre avance d’un rang vers la gauche. Il avance de deux rangs pour 100 et de trois rangs pour 1 000. Diviser par 10 ou par 100 le fait reculer vers la droite.',
            es: 'En 3,7, el 3 cuenta unidades y el 7 cuenta décimos. Multiplica por 10: cada unidad se vuelve una decena y cada décimo se vuelve una unidad. El resultado es **37**.\n\nAl multiplicar por 10, cada cifra avanza un lugar hacia la izquierda. Avanza dos lugares por 100 y tres lugares por 1 000. Dividir por 10 o por 100 la hace retroceder hacia la derecha.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les chiffres changent de rang, la virgule reste à sa place',
            es: 'Las cifras cambian de lugar, la coma se queda donde está',
          },
          headers: [
            { fr: 'Calcul', es: 'Cálculo' },
            { fr: 'Résultat', es: 'Resultado' },
            { fr: 'Les chiffres', es: 'Las cifras' },
          ],
          rows: [
            [
              '3,7 × 10',
              '37',
              {
                fr: 'un rang vers la gauche',
                es: 'un lugar a la izquierda',
              },
            ],
            [
              '3,7 × 100',
              '370',
              {
                fr: 'deux rangs vers la gauche',
                es: 'dos lugares a la izquierda',
              },
            ],
            [
              '3,7 × 1 000',
              '3 700',
              {
                fr: 'trois rangs vers la gauche',
                es: 'tres lugares a la izquierda',
              },
            ],
            [
              '45 ÷ 10',
              '4,5',
              {
                fr: 'un rang vers la droite',
                es: 'un lugar a la derecha',
              },
            ],
            [
              '45 ÷ 100',
              '0,45',
              {
                fr: 'deux rangs vers la droite',
                es: 'dos lugares a la derecha',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ajouter un zéro ne marche pas toujours',
            es: 'Agregar un cero no siempre funciona',
          },
          body: {
            fr: 'Avec un nombre entier, 45 × 10 = 450 : on dirait qu’on ajoute un zéro. Avec un décimal, cela ne marche plus : 3,7 et 3,70 sont le même nombre. Pense aux rangs, pas aux zéros.',
            es: 'Con un número entero, 45 × 10 = 450: parece que se agrega un cero. Con un decimal ya no funciona: 3,7 y 3,70 son el mismo número. Piensa en los lugares de las cifras, no en los ceros.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Fais avancer et reculer les chiffres',
            es: 'Haz avanzar y retroceder las cifras',
          },
          lab: { id: 'mental-math', skill: 'fois-10-100-1000' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fois-cent',
            kind: 'input',
            mode: 'number',
            prompt: '0,25 × 100 = ?',
            answers: ['25'],
            hint: {
              fr: 'Chaque chiffre avance de deux rangs vers la gauche.',
              es: 'Cada cifra avanza dos lugares hacia la izquierda.',
            },
            explanation: {
              fr: '0,25, c’est 25 centièmes. Multiplié par 100, chaque centième devient une unité : 0,25 × 100 = 25.',
              es: '0,25 son 25 centésimos. Al multiplicar por 100, cada centésimo se vuelve una unidad: 0,25 × 100 = 25.',
            },
          },
        },
      ],
    },
    {
      id: 'decomposer-estimer',
      title: {
        fr: 'Couper un produit et estimer',
        es: 'Descomponer un producto y estimar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour calculer 12 × 42 de tête, coupe 12 en 10 et 2. Tu fais deux petits produits, puis tu les ajoutes : 10 × 42 = 420 et 2 × 42 = 84. Donc **12 × 42 = 504**.',
            es: 'Para calcular 12 × 42 mentalmente, corta 12 en 10 y 2. Haces dos productos pequeños y luego los sumas: 10 × 42 = 420 y 2 × 42 = 84. Entonces **12 × 42 = 504**.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '7 × 14, coupé en deux morceaux',
            es: '7 × 14, cortado en dos partes',
          },
          visual: { kind: 'rectangle', width: 14, height: 7, grid: true },
          caption: {
            fr: 'Le rectangle a 7 rangées de 14 carreaux. Coupe-le après la 10e colonne : 7 × 10 = 70 et 7 × 4 = 28. En tout, 70 + 28 = 98 carreaux.',
            es: 'El rectángulo tiene 7 filas de 14 cuadritos. Córtalo después de la décima columna: 7 × 10 = 70 y 7 × 4 = 28. En total, 70 + 28 = 98 cuadritos.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trois autres façons de couper',
            es: 'Otras tres maneras de descomponer',
          },
          steps: [
            {
              text: {
                fr: '25 × 16 : 16 = 4 × 4 et 25 × 4 = 100. Donc 25 × 16 = 100 × 4 = **400**.',
                es: '25 × 16: 16 = 4 × 4 y 25 × 4 = 100. Entonces 25 × 16 = 100 × 4 = **400**.',
              },
            },
            {
              text: {
                fr: '900 × 700 : 9 × 7 = 63, puis on multiplie par 100 et encore par 100. Donc 900 × 700 = **630 000**.',
                es: '900 × 700: 9 × 7 = 63 y luego se multiplica por 100 y otra vez por 100. Entonces 900 × 700 = **630 000**.',
              },
            },
            {
              text: {
                fr: '19 × 6 : 19 = 20 − 1. On calcule 20 × 6 = 120, puis on enlève 6. Donc 19 × 6 = **114**.',
                es: '19 × 6: 19 = 20 − 1. Se calcula 20 × 6 = 120 y luego se quita 6. Entonces 19 × 6 = **114**.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un **ordre de grandeur** est un résultat approché, calculé avec des nombres ronds. On écrit le signe ≈, qui se lit « environ égal à ».\n\n398 × 21 ≈ 400 × 20 = 8 000. Si ton calcul posé donne 836, tu sais tout de suite qu’il y a une erreur.',
            es: 'Un *ordre de grandeur* (**resultado aproximado**) se calcula con números redondos. Se escribe el signo ≈, que se lee «aproximadamente igual a».\n\n398 × 21 ≈ 400 × 20 = 8 000. Si tu cálculo por escrito da 836, sabes enseguida que hay un error.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Coupe un rectangle en morceaux',
            es: 'Corta un rectángulo en partes',
          },
          lab: { id: 'area-grid', mode: 'rectangle' },
          caption: {
            fr: 'Construis un rectangle, puis compte ses carreaux en le coupant en deux morceaux plus simples.',
            es: 'Construye un rectángulo y luego cuenta sus cuadritos cortándolo en dos partes más sencillas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-grandeur',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le meilleur ordre de grandeur de 52 × 39 ?',
              es: '¿Cuál es el mejor resultado aproximado de 52 × 39?',
            },
            options: [
              { id: 'a', text: '2 000' },
              { id: 'b', text: '200' },
              { id: 'c', text: '20 000' },
              { id: 'd', text: '91' },
            ],
            answer: 'a',
            hint: {
              fr: 'Arrondis chaque nombre à la dizaine la plus proche.',
              es: 'Redondea cada número a la decena más cercana.',
            },
            explanation: {
              fr: '52 ≈ 50 et 39 ≈ 40. 50 × 40 = 2 000. Le calcul exact donne 2 028. 91 est la somme, pas le produit.',
              es: '52 ≈ 50 y 39 ≈ 40. 50 × 40 = 2 000. El cálculo exacto da 2 028. 91 es la suma, no el producto.',
            },
          },
        },
      ],
    },
    {
      id: 'multiples-diviseurs',
      title: {
        fr: 'Reconnaître un multiple et un diviseur',
        es: 'Reconocer un múltiplo y un divisor',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Imani range 24 bouteilles dans des caisses de 6. Elle remplit exactement 4 caisses, sans bouteille de reste : 24 = 6 × 4.\n\nOn dit que 24 est un **multiple** de 6 : il est dans la table de 6. On dit aussi que 6 est un **diviseur** de 24 : 24 se partage en paquets de 6 sans reste.',
            es: 'Imani guarda 24 botellas en cajas de 6. Llena exactamente 4 cajas y no sobra ninguna botella: 24 = 6 × 4.\n\nSe dice que 24 es un *multiple* (**múltiplo**) de 6: está en la tabla del 6. También se dice que 6 es un *diviseur* (**divisor**) de 24: 24 se reparte en grupos de 6 sin que sobre nada.',
          },
        },
        {
          kind: 'visual',
          title: { fr: '24 = 4 × 6', es: '24 = 4 × 6' },
          visual: { kind: 'grid', rows: 4, cols: 6, filled: 24 },
          caption: {
            fr: '4 rangées de 6 carreaux. 24 est un multiple de 4 et de 6 ; 4 et 6 sont des diviseurs de 24.',
            es: '4 filas de 6 cuadritos. 24 es múltiplo de 4 y de 6; 4 y 6 son divisores de 24.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Chaque rectangle de 24 carreaux donne deux diviseurs de 24',
            es: 'Cada rectángulo de 24 cuadritos da dos divisores de 24',
          },
          headers: [
            { fr: 'Rangées', es: 'Filas' },
            { fr: 'Carreaux par rangée', es: 'Cuadritos por fila' },
            { fr: 'Produit', es: 'Producto' },
          ],
          rows: [
            ['1', '24', '1 × 24'],
            ['2', '12', '2 × 12'],
            ['3', '8', '3 × 8'],
            ['4', '6', '4 × 6'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les diviseurs de 24 sont donc 1, 2, 3, 4, 6, 8, 12 et 24. La liste s’arrête à 24. Les multiples de 24 continuent sans fin : 24, 48, 72…\n\nLes multiples de 4 sont 4, 8, 12, 16, 20, 24… Ceux de 6 sont 6, 12, 18, 24… 12 et 24 sont dans les deux listes : ce sont des **multiples communs** de 4 et de 6.',
            es: 'Entonces, los divisores de 24 son 1, 2, 3, 4, 6, 8, 12 y 24. La lista termina en 24. Los múltiplos de 24 siguen sin fin: 24, 48, 72…\n\nLos múltiplos de 4 son 4, 8, 12, 16, 20, 24… Los de 6 son 6, 12, 18, 24… 12 y 24 están en las dos listas: son **múltiplos comunes** de 4 y de 6.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Ne pas les confondre', es: 'No confundirlos' },
          body: {
            fr: 'Dans 24 = 6 × 4, le multiple est 24, le plus grand. Les diviseurs sont 6 et 4, les plus petits. « 6 est un multiple de 24 » est faux.',
            es: 'En 24 = 6 × 4, el múltiplo es 24, el mayor. Los divisores son 6 y 4, los menores. «6 es múltiplo de 24» es falso.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les tables, dans les deux sens',
            es: 'Las tablas, en los dos sentidos',
          },
          lab: { id: 'mental-math', skill: 'tables' },
          caption: {
            fr: 'Connaître ses tables, c’est connaître les multiples de 2 à 12. Entraîne-toi aussi aux divisions : 42 ÷ 7.',
            es: 'Saber las tablas es saber los múltiplos de 2 a 12. Practica también las divisiones: 42 ÷ 7.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-diviseur',
            kind: 'truefalse',
            prompt: {
              fr: '8 est un diviseur de 30.',
              es: '8 es divisor de 30.',
            },
            answer: false,
            hint: {
              fr: '30 est-il dans la table de 8 ?',
              es: '¿Está 30 en la tabla del 8?',
            },
            explanation: {
              fr: 'Faux : 8 × 3 = 24 et 8 × 4 = 32. 30 n’est pas dans la table de 8, il reste 6 quand on fait des paquets de 8.',
              es: 'Falso: 8 × 3 = 24 y 8 × 4 = 32. 30 no está en la tabla del 8; sobran 6 cuando se hacen grupos de 8.',
            },
          },
        },
      ],
    },
    {
      id: 'divisibilite',
      title: {
        fr: 'Reconnaître un nombre divisible par 2, 5 ou 10',
        es: 'Reconocer un número divisible por 2, 5 o 10',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un nombre est **divisible** par 5 quand on peut le partager en paquets de 5 sans reste. Pour 2, 5 et 10, inutile de poser la division : regarde le **chiffre des unités**.',
            es: 'Un número es **divisible** por 5 cuando se puede repartir en grupos de 5 sin que sobre nada. Para 2, 5 y 10 no hace falta hacer la división: mira la **cifra de las unidades**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le dernier chiffre suffit',
            es: 'Basta con la última cifra',
          },
          headers: [
            { fr: 'Divisible par', es: 'Divisible por' },
            {
              fr: 'Le chiffre des unités est',
              es: 'La cifra de las unidades es',
            },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              '2',
              { fr: '0, 2, 4, 6 ou 8', es: '0, 2, 4, 6 u 8' },
              '58, 130, 3 004',
            ],
            ['5', { fr: '0 ou 5', es: '0 o 5' }, '35, 120, 1 005'],
            ['10', '0', '70, 400, 2 310'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un nombre divisible par 2 est un **nombre pair**. Les autres sont impairs : 7, 23, 1 001.\n\nUn nombre divisible par 10 est divisible à la fois par 2 et par 5, car 10 = 2 × 5.',
            es: 'Un número divisible por 2 es un **número par**. Los demás son impares: 7, 23, 1 001.\n\nUn número divisible por 10 es divisible a la vez por 2 y por 5, porque 10 = 2 × 5.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Seul le dernier chiffre compte',
            es: 'Solo cuenta la última cifra',
          },
          body: {
            fr: '52 commence par 5, mais il n’est pas divisible par 5 : il finit par 2. 205 finit par 5 : il est divisible par 5.',
            es: '52 empieza por 5, pero no es divisible por 5: termina en 2. 205 termina en 5: es divisible por 5.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pairs',
            kind: 'multi',
            prompt: {
              fr: 'Quels nombres sont divisibles par 2 ?',
              es: '¿Qué números son divisibles por 2?',
            },
            options: [
              { id: 'a', text: '46' },
              { id: 'b', text: '73' },
              { id: 'c', text: '500' },
              { id: 'd', text: '218' },
              { id: 'e', text: '1 001' },
            ],
            answers: ['a', 'c', 'd'],
            hint: {
              fr: 'Regarde seulement le chiffre des unités.',
              es: 'Mira solo la cifra de las unidades.',
            },
            explanation: {
              fr: '46, 500 et 218 finissent par 6, 0 et 8 : ils sont pairs. 73 et 1 001 finissent par 3 et 1 : ils sont impairs.',
              es: '46, 500 y 218 terminan en 6, 0 y 8: son pares. 73 y 1 001 terminan en 3 y 1: son impares.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Pour un **complément**, j’avance par bonds : de 37 à 40, puis de 40 à 100. Il manque 3 + 60 = 63.',
      es: 'Para un **complemento**, avanzo por saltos: de 37 a 40 y luego de 40 a 100. Faltan 3 + 60 = 63.',
    },
    {
      fr: 'Multiplier par 10, 100 ou 1 000 fait avancer chaque chiffre de 1, 2 ou 3 rangs vers la gauche. Diviser le fait reculer vers la droite.',
      es: 'Multiplicar por 10, 100 o 1 000 hace avanzar cada cifra 1, 2 o 3 lugares hacia la izquierda. Dividir la hace retroceder hacia la derecha.',
    },
    {
      fr: 'Je coupe un produit en morceaux : 12 × 42 = 10 × 42 + 2 × 42. Un **ordre de grandeur** me sert à vérifier.',
      es: 'Descompongo un producto: 12 × 42 = 10 × 42 + 2 × 42. Un **resultado aproximado** me sirve para comprobar.',
    },
    {
      fr: '42 = 6 × 7 : 42 est un **multiple** de 6 et de 7, et 6 et 7 sont des **diviseurs** de 42.',
      es: '42 = 6 × 7: 42 es **múltiplo** de 6 y de 7, y 6 y 7 son **divisores** de 42.',
    },
    {
      fr: 'Divisible par 2 : il finit par 0, 2, 4, 6 ou 8. Par 5 : il finit par 0 ou 5. Par 10 : il finit par 0.',
      es: 'Divisible por 2: termina en 0, 2, 4, 6 u 8. Por 5: termina en 0 o 5. Por 10: termina en 0.',
    },
  ],
  terms: [
    {
      term: { fr: 'complément', es: 'complément (complemento)' },
      definition: {
        fr: 'Ce qui manque à un nombre pour arriver à un autre. Le complément de 37 à 100 est 63.',
        es: 'Lo que le falta a un número para llegar a otro. El complemento de 37 a 100 es 63.',
      },
    },
    {
      term: { fr: 'moitié', es: 'moitié (mitad)' },
      definition: {
        fr: 'Une des 2 parts égales d’un nombre. La moitié de 15 est 7,5.',
        es: 'Una de las 2 partes iguales de un número. La mitad de 15 es 7,5.',
      },
    },
    {
      term: {
        fr: 'ordre de grandeur',
        es: 'ordre de grandeur (resultado aproximado)',
      },
      definition: {
        fr: 'Un résultat approché, calculé avec des nombres ronds pour vérifier un calcul.',
        es: 'Un resultado cercano, calculado con números redondos para comprobar una cuenta.',
      },
    },
    {
      term: { fr: 'multiple', es: 'multiple (múltiplo)' },
      definition: {
        fr: '24 est un multiple de 6, car 24 = 6 × 4 : il est dans la table de 6.',
        es: '24 es múltiplo de 6 porque 24 = 6 × 4: está en la tabla del 6.',
      },
    },
    {
      term: { fr: 'diviseur', es: 'diviseur (divisor)' },
      definition: {
        fr: '6 est un diviseur de 24, car 24 se partage en paquets de 6 sans reste.',
        es: '6 es divisor de 24 porque 24 se reparte en grupos de 6 sin que sobre nada.',
      },
    },
    {
      term: { fr: 'divisible', es: 'divisible (divisible)' },
      definition: {
        fr: 'Un nombre est divisible par 5 quand sa division par 5 tombe juste, sans reste.',
        es: 'Un número es divisible por 5 cuando su división por 5 es exacta, sin residuo.',
      },
    },
    {
      term: { fr: 'nombre pair', es: 'nombre pair (número par)' },
      definition: {
        fr: 'Un nombre divisible par 2. Il finit par 0, 2, 4, 6 ou 8.',
        es: 'Un número divisible por 2. Termina en 0, 2, 4, 6 u 8.',
      },
    },
  ],
  practice: [
    {
      id: 'complement-cent',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quel nombre manque ? 64 + ? = 100',
        es: '¿Qué número falta? 64 + ? = 100',
      },
      answers: ['36'],
      hint: {
        fr: 'Va d’abord jusqu’à 70, puis jusqu’à 100.',
        es: 'Ve primero hasta 70 y luego hasta 100.',
      },
      explanation: {
        fr: '64 + 6 = 70, puis 70 + 30 = 100. Il manque 6 + 30 = 36.',
        es: '64 + 6 = 70 y luego 70 + 30 = 100. Faltan 6 + 30 = 36.',
      },
    },
    {
      id: 'complement-mille',
      kind: 'choice',
      prompt: '350 + ? = 1 000',
      options: [
        { id: 'a', text: '650' },
        { id: 'b', text: '750' },
        { id: 'c', text: '550' },
        { id: 'd', text: '1 350' },
      ],
      answer: 'a',
      hint: {
        fr: 'Va d’abord jusqu’à la centaine suivante, 400.',
        es: 'Ve primero hasta la centena siguiente, 400.',
      },
      explanation: {
        fr: '350 + 50 = 400, puis 400 + 600 = 1 000. Il manque 50 + 600 = 650. Avec 750, on dépasse : 50 + 50 fait déjà une centaine, et 350 + 750 = 1 100.',
        es: '350 + 50 = 400 y luego 400 + 600 = 1 000. Faltan 50 + 600 = 650. Con 750 se pasa: 50 + 50 ya forman una centena, y 350 + 750 = 1 100.',
      },
    },
    {
      id: 'match-doubles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque calcul à son résultat.',
        es: 'Une cada cálculo con su resultado.',
      },
      pairs: [
        {
          id: 'double-3-5',
          left: { fr: 'Le double de 3,5', es: 'El doble de 3,5' },
          right: '7',
        },
        {
          id: 'moitie-15',
          left: { fr: 'La moitié de 15', es: 'La mitad de 15' },
          right: '7,5',
        },
        {
          id: 'moitie-4-8',
          left: { fr: 'La moitié de 4,8', es: 'La mitad de 4,8' },
          right: '2,4',
        },
        {
          id: 'double-2-45',
          left: { fr: 'Le double de 2,45', es: 'El doble de 2,45' },
          right: '4,9',
        },
      ],
      hint: {
        fr: 'Traite la partie entière et la partie décimale l’une après l’autre.',
        es: 'Trabaja la parte entera y la parte decimal una después de la otra.',
      },
      explanation: {
        fr: '3,5 + 3,5 = 7. La moitié de 15 est 7,5. La moitié de 4,8 est 2,4. 2,45 + 2,45 = 4,9.',
        es: '3,5 + 3,5 = 7. La mitad de 15 es 7,5. La mitad de 4,8 es 2,4. 2,45 + 2,45 = 4,9.',
      },
    },
    {
      id: 'fois-dix-cloze',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le bon résultat.',
        es: 'Elige el resultado correcto.',
      },
      text: '3,7 × 100 = {1}     52 ÷ 10 = {2}     0,6 × 1 000 = {3}',
      gaps: [
        { id: '1', options: ['3,700', '37', '370'], answer: 2 },
        { id: '2', options: ['5,2', '0,52', '520'], answer: 0 },
        { id: '3', options: ['60', '600', '6 000'], answer: 1 },
      ],
      hint: {
        fr: '× 100 : deux rangs vers la gauche. ÷ 10 : un rang vers la droite.',
        es: '× 100: dos lugares a la izquierda. ÷ 10: un lugar a la derecha.',
      },
      explanation: {
        fr: '3,7 × 100 = 370. 52 ÷ 10 = 5,2. 0,6 × 1 000 = 600. Écrire 3,700 ne change pas le nombre : c’est toujours 3,7.',
        es: '3,7 × 100 = 370. 52 ÷ 10 = 5,2. 0,6 × 1 000 = 600. Escribir 3,700 no cambia el número: sigue siendo 3,7.',
      },
    },
    {
      id: 'virgule-piege',
      kind: 'truefalse',
      prompt: '4,5 × 10 = 4,50',
      answer: false,
      hint: {
        fr: '4,50 et 4,5, est-ce le même nombre ?',
        es: '4,50 y 4,5, ¿son el mismo número?',
      },
      explanation: {
        fr: 'Faux. 4,50 et 4,5 sont le même nombre. Multiplier par 10 fait avancer chaque chiffre d’un rang : 4,5 × 10 = 45.',
        es: 'Falso. 4,50 y 4,5 son el mismo número. Multiplicar por 10 hace avanzar cada cifra un lugar: 4,5 × 10 = 45.',
      },
    },
    {
      id: 'decomposer-produit',
      kind: 'choice',
      prompt: {
        fr: 'Quel calcul donne le même résultat que 13 × 8 ?',
        es: '¿Qué cálculo da el mismo resultado que 13 × 8?',
      },
      options: [
        { id: 'a', text: '10 × 8 + 3 × 8' },
        { id: 'b', text: '10 × 8 + 3' },
        { id: 'c', text: '13 × 10 − 2' },
        { id: 'd', text: '10 + 3 × 8' },
      ],
      answer: 'a',
      hint: {
        fr: '13 = 10 + 3. Chaque morceau doit être multiplié par 8.',
        es: '13 = 10 + 3. Cada parte se tiene que multiplicar por 8.',
      },
      explanation: {
        fr: 'On multiplie les deux morceaux par 8 : 80 + 24 = 104. Dans les autres calculs, un morceau n’a pas été multiplié.',
        es: 'Se multiplican las dos partes por 8: 80 + 24 = 104. En los otros cálculos, una de las partes no se multiplicó.',
      },
    },
    {
      id: 'ordre-grandeur',
      kind: 'choice',
      prompt: {
        fr: '49 × 31 est environ égal à…',
        es: '49 × 31 es aproximadamente igual a…',
      },
      options: [
        { id: 'a', text: '1 500' },
        { id: 'b', text: '150' },
        { id: 'c', text: '15 000' },
        { id: 'd', text: '80' },
      ],
      answer: 'a',
      hint: {
        fr: 'Remplace 49 et 31 par les dizaines les plus proches.',
        es: 'Reemplaza 49 y 31 por las decenas más cercanas.',
      },
      explanation: {
        fr: '49 ≈ 50 et 31 ≈ 30. 50 × 30 = 1 500. Le calcul exact donne 1 519, tout près.',
        es: '49 ≈ 50 y 31 ≈ 30. 50 × 30 = 1 500. El cálculo exacto da 1 519, muy cerca.',
      },
    },
    {
      id: 'multiples-de-6',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque nombre dans la bonne boîte.',
        es: 'Coloca cada número en la caja correcta.',
      },
      categories: [
        { id: 'oui', label: { fr: 'Multiple de 6', es: 'Múltiplo de 6' } },
        {
          id: 'non',
          label: { fr: 'Pas multiple de 6', es: 'No es múltiplo de 6' },
        },
      ],
      items: [
        { id: 'n18', text: '18', category: 'oui' },
        { id: 'n26', text: '26', category: 'non' },
        { id: 'n36', text: '36', category: 'oui' },
        { id: 'n45', text: '45', category: 'non' },
        { id: 'n54', text: '54', category: 'oui' },
        { id: 'n46', text: '46', category: 'non' },
      ],
      hint: {
        fr: 'Récite la table de 6 jusqu’à 6 × 10.',
        es: 'Repasa la tabla del 6 hasta 6 × 10.',
      },
      explanation: {
        fr: '18 = 6 × 3, 36 = 6 × 6 et 54 = 6 × 9. 26 et 46 finissent par 6, mais ils ne sont pas dans la table de 6. 45 non plus.',
        es: '18 = 6 × 3, 36 = 6 × 6 y 54 = 6 × 9. 26 y 46 terminan en 6, pero no están en la tabla del 6. 45 tampoco.',
      },
    },
    {
      id: 'diviseurs-de-24',
      kind: 'multi',
      prompt: {
        fr: 'Quels nombres sont des diviseurs de 24 ?',
        es: '¿Qué números son divisores de 24?',
      },
      options: [
        { id: 'a', text: '3' },
        { id: 'b', text: '5' },
        { id: 'c', text: '6' },
        { id: 'd', text: '8' },
        { id: 'e', text: '16' },
        { id: 'f', text: '48' },
      ],
      answers: ['a', 'c', 'd'],
      hint: {
        fr: 'Un diviseur de 24 permet de faire des paquets sans reste.',
        es: 'Un divisor de 24 permite hacer grupos sin que sobre nada.',
      },
      explanation: {
        fr: '24 = 3 × 8 = 4 × 6, donc 3, 6 et 8 sont des diviseurs. 24 ÷ 5 et 24 ÷ 16 laissent un reste. 48 est un multiple de 24, pas un diviseur.',
        es: '24 = 3 × 8 = 4 × 6, así que 3, 6 y 8 son divisores. 24 ÷ 5 y 24 ÷ 16 dejan residuo. 48 es múltiplo de 24, no divisor.',
      },
    },
    {
      id: 'criteres',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque nombre dans la bonne boîte.',
        es: 'Coloca cada número en la caja correcta.',
      },
      categories: [
        {
          id: 'dix',
          label: { fr: 'Divisible par 10', es: 'Divisible por 10' },
        },
        {
          id: 'cinq',
          label: {
            fr: 'Divisible par 5, pas par 10',
            es: 'Divisible por 5, no por 10',
          },
        },
        {
          id: 'deux',
          label: {
            fr: 'Divisible par 2, pas par 10',
            es: 'Divisible por 2, no por 10',
          },
        },
        {
          id: 'aucun',
          label: { fr: 'Ni par 2 ni par 5', es: 'Ni por 2 ni por 5' },
        },
      ],
      items: [
        { id: 'n70', text: '70', category: 'dix' },
        { id: 'n340', text: '340', category: 'dix' },
        { id: 'n85', text: '85', category: 'cinq' },
        { id: 'n125', text: '125', category: 'cinq' },
        { id: 'n64', text: '64', category: 'deux' },
        { id: 'n98', text: '98', category: 'deux' },
        { id: 'n51', text: '51', category: 'aucun' },
        { id: 'n93', text: '93', category: 'aucun' },
      ],
      hint: {
        fr: 'Regarde le chiffre des unités de chaque nombre.',
        es: 'Mira la cifra de las unidades de cada número.',
      },
      explanation: {
        fr: '70 et 340 finissent par 0. 85 et 125 finissent par 5. 64 et 98 finissent par un chiffre pair autre que 0. 51 et 93 finissent par 1 et 3.',
        es: '70 y 340 terminan en 0. 85 y 125 terminan en 5. 64 y 98 terminan en una cifra par distinta de 0. 51 y 93 terminan en 1 y 3.',
      },
    },
    {
      id: 'cahiers',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un cahier coûte 3,60 €. Combien coûtent 5 cahiers ? Calcule de tête.',
        es: 'Un cuaderno cuesta 3,60 €. ¿Cuánto cuestan 5 cuadernos? Calcula mentalmente.',
      },
      answers: ['18'],
      suffix: '€',
      hint: {
        fr: 'Multiplier par 5, c’est multiplier par 10 puis prendre la moitié.',
        es: 'Multiplicar por 5 es multiplicar por 10 y luego sacar la mitad.',
      },
      explanation: {
        fr: '3,60 × 10 = 36, et la moitié de 36 est 18. Les 5 cahiers coûtent 18 €.',
        es: '3,60 × 10 = 36, y la mitad de 36 es 18. Los 5 cuadernos cuestan 18 €.',
      },
    },
    {
      id: 'biscuits-jus',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Les biscuits sont vendus par paquets de 4, les jus par packs de 6. Sofia veut exactement autant de biscuits que de jus. Combien de biscuits achète-t-elle, au minimum ?',
        es: 'Las galletas se venden en paquetes de 4 y los jugos en paquetes de 6. Sofía quiere exactamente tantas galletas como jugos. ¿Cuántas galletas compra, como mínimo?',
      },
      answers: ['12'],
      hint: {
        fr: 'Cherche le premier nombre qui est à la fois dans la table de 4 et dans la table de 6.',
        es: 'Busca el primer número que está a la vez en la tabla del 4 y en la del 6.',
      },
      explanation: {
        fr: 'Multiples de 4 : 4, 8, 12… Multiples de 6 : 6, 12… Le premier multiple commun est 12 : 3 paquets de biscuits et 2 packs de jus.',
        es: 'Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12… El primer múltiplo común es 12: 3 paquetes de galletas y 2 paquetes de jugos.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-complement',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quel nombre manque ? 275 + ? = 1 000',
        es: '¿Qué número falta? 275 + ? = 1 000',
      },
      answers: ['725'],
      explanation: {
        fr: '275 + 25 = 300, puis 300 + 700 = 1 000. Il manque 25 + 700 = 725.',
        es: '275 + 25 = 300 y luego 300 + 700 = 1 000. Faltan 25 + 700 = 725.',
      },
    },
    {
      id: 'quiz-double',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le double de 2,8 ?',
        es: '¿Cuál es el doble de 2,8?',
      },
      options: [
        { id: 'a', text: '5,6' },
        { id: 'b', text: '4,16' },
        { id: 'c', text: '1,4' },
        { id: 'd', text: '56' },
      ],
      answer: 'a',
      explanation: {
        fr: '2,8 + 2,8 = 5,6. Doubler 2 et 8 séparément donne 4,16 : c’est faux, car 16 dixièmes font 1,6.',
        es: '2,8 + 2,8 = 5,6. Duplicar 2 y 8 por separado da 4,16: es incorrecto, porque 16 décimos son 1,6.',
      },
    },
    {
      id: 'quiz-diviser-cent',
      kind: 'choice',
      prompt: '84 ÷ 100 = ?',
      options: [
        { id: 'a', text: '0,84' },
        { id: 'b', text: '8,4' },
        { id: 'c', text: '8 400' },
        { id: 'd', text: '0,084' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Diviser par 100 fait reculer chaque chiffre de deux rangs vers la droite : le 8 devient 8 dixièmes et le 4 devient 4 centièmes. 84 ÷ 100 = 0,84.',
        es: 'Dividir por 100 hace retroceder cada cifra dos lugares hacia la derecha: el 8 pasa a 8 décimos y el 4 a 4 centésimos. 84 ÷ 100 = 0,84.',
      },
    },
    {
      id: 'quiz-produit',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule de tête : 25 × 12 = ?',
        es: 'Calcula mentalmente: 25 × 12 = ?',
      },
      answers: ['300'],
      explanation: {
        fr: '12 = 4 × 3 et 25 × 4 = 100. Donc 25 × 12 = 100 × 3 = 300.',
        es: '12 = 4 × 3 y 25 × 4 = 100. Entonces 25 × 12 = 100 × 3 = 300.',
      },
    },
    {
      id: 'quiz-estimation',
      kind: 'choice',
      prompt: {
        fr: 'Léa a calculé 302 × 19 = 57 380. Sans refaire le calcul, que peux-tu dire ?',
        es: 'Lea calculó 302 × 19 = 57 380. Sin repetir el cálculo, ¿qué puedes decir?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le résultat est environ dix fois trop grand : on attend à peu près 6 000.',
            es: 'El resultado es unas diez veces demasiado grande: se espera más o menos 6 000.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Le résultat est plausible.',
            es: 'El resultado es razonable.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le résultat est trop petit.',
            es: 'El resultado es demasiado pequeño.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: '302 ≈ 300 et 19 ≈ 20. 300 × 20 = 6 000. Le bon résultat est 5 738 : Léa a écrit un chiffre de trop.',
        es: '302 ≈ 300 y 19 ≈ 20. 300 × 20 = 6 000. El resultado correcto es 5 738: Lea escribió una cifra de más.',
      },
    },
    {
      id: 'quiz-multiple',
      kind: 'truefalse',
      prompt: {
        fr: '63 est un multiple de 7.',
        es: '63 es múltiplo de 7.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : 63 = 7 × 9. 63 est dans la table de 7.',
        es: 'Verdadero: 63 = 7 × 9. 63 está en la tabla del 7.',
      },
    },
    {
      id: 'quiz-diviseur-commun',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre est un diviseur à la fois de 12 et de 18 ?',
        es: '¿Qué número es divisor a la vez de 12 y de 18?',
      },
      options: [
        { id: 'a', text: '6' },
        { id: 'b', text: '4' },
        { id: 'c', text: '9' },
        { id: 'd', text: '36' },
      ],
      answer: 'a',
      explanation: {
        fr: '12 = 6 × 2 et 18 = 6 × 3. 4 divise 12 mais pas 18, 9 divise 18 mais pas 12. 36 est un multiple commun, pas un diviseur.',
        es: '12 = 6 × 2 y 18 = 6 × 3. 4 divide a 12 pero no a 18; 9 divide a 18 pero no a 12. 36 es un múltiplo común, no un divisor.',
      },
    },
    {
      id: 'quiz-divisible-5',
      kind: 'multi',
      prompt: {
        fr: 'Quels nombres sont divisibles par 5 ?',
        es: '¿Qué números son divisibles por 5?',
      },
      options: [
        { id: 'a', text: '255' },
        { id: 'b', text: '530' },
        { id: 'c', text: '552' },
        { id: 'd', text: '1 005' },
        { id: 'e', text: '5 001' },
      ],
      answers: ['a', 'b', 'd'],
      explanation: {
        fr: '255, 530 et 1 005 finissent par 5 ou 0. 552 et 5 001 commencent par 5, mais ils finissent par 2 et 1 : ils ne sont pas divisibles par 5.',
        es: '255, 530 y 1 005 terminan en 5 o 0. 552 y 5 001 empiezan por 5, pero terminan en 2 y 1: no son divisibles por 5.',
      },
    },
  ],
  flashcards: [
    {
      id: 'complement-mille',
      front: '450 + ? = 1 000',
      back: '550',
    },
    {
      id: 'moitie-impair',
      front: {
        fr: 'Quelle est la moitié de 9 ?',
        es: '¿Cuál es la mitad de 9?',
      },
      back: '4,5',
    },
    {
      id: 'fois-cinq',
      front: {
        fr: 'Comment multiplier de tête par 5 ?',
        es: '¿Cómo se multiplica mentalmente por 5?',
      },
      back: {
        fr: 'Multiplier par 10, puis prendre la moitié : 14 × 5 → 140 → 70.',
        es: 'Se multiplica por 10 y luego se saca la mitad: 14 × 5 → 140 → 70.',
      },
    },
    {
      id: 'fois-cent',
      front: {
        fr: 'Que fait chaque chiffre quand on multiplie par 100 ?',
        es: '¿Qué hace cada cifra al multiplicar por 100?',
      },
      back: {
        fr: 'Il avance de deux rangs vers la gauche : 2,35 × 100 = 235.',
        es: 'Avanza dos lugares hacia la izquierda: 2,35 × 100 = 235.',
      },
    },
    {
      id: 'multiple-diviseur',
      front: {
        fr: '35 = 5 × 7. Que peut-on dire ?',
        es: '35 = 5 × 7. ¿Qué se puede decir?',
      },
      back: {
        fr: '35 est un multiple de 5 et de 7. 5 et 7 sont des diviseurs de 35.',
        es: '35 es múltiplo de 5 y de 7. 5 y 7 son divisores de 35.',
      },
    },
    {
      id: 'critere-2',
      front: {
        fr: 'Comment savoir si un nombre est divisible par 2 ?',
        es: '¿Cómo se sabe si un número es divisible por 2?',
      },
      back: {
        fr: 'Son chiffre des unités est 0, 2, 4, 6 ou 8.',
        es: 'Su cifra de las unidades es 0, 2, 4, 6 u 8.',
      },
    },
    {
      id: 'critere-5-10',
      front: {
        fr: 'Quand un nombre est-il divisible par 5 ? par 10 ?',
        es: '¿Cuándo es un número divisible por 5? ¿Y por 10?',
      },
      back: {
        fr: 'Par 5 : il finit par 0 ou 5. Par 10 : il finit par 0.',
        es: 'Por 5: termina en 0 o 5. Por 10: termina en 0.',
      },
    },
  ],
}
