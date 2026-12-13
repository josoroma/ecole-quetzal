import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_FRACTION_D_UNE_QUANTITE: Lesson = {
  slug: 'fraction-d-une-quantite',
  title: {
    fr: 'Prendre une fraction d’une quantité',
    es: 'Tomar una fracción de una cantidad',
  },
  summary: {
    fr: 'Un quart de 60 billes, trois cinquièmes de 20 km : tu vas calculer une fraction d’une quantité, puis écrire un demi, un quart et trois quarts avec une virgule.',
    es: 'Un cuarto de 60 canicas, tres quintos de 20 km: vas a calcular una fracción de una cantidad y luego escribir un medio, un cuarto y tres cuartos con coma.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais calculer une fraction d’une quantité quand le numérateur est 1 : un quart de 60.',
      es: 'Sé calcular una fracción de una cantidad cuando el numerador es 1: un cuarto de 60.',
    },
    {
      fr: 'Je sais calculer une fraction d’une quantité quand le numérateur est plus grand que 1 : trois cinquièmes de 20.',
      es: 'Sé calcular una fracción de una cantidad cuando el numerador es mayor que 1: tres quintos de 20.',
    },
    {
      fr: 'Je sais calculer des dixièmes ou des centièmes d’une quantité.',
      es: 'Sé calcular décimos o centésimos de una cantidad.',
    },
    {
      fr: 'Je sais par cœur que 1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75 et 1/10 = 0,1.',
      es: 'Sé de memoria que 1/2 = 0,5; 1/4 = 0,25; 3/4 = 0,75 y 1/10 = 0,1.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'une-part',
      title: {
        fr: 'Un quart de 60 : partager en parts égales',
        es: 'Un cuarto de 60: repartir en partes iguales',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Kofi a 60 billes. Il en donne un quart à sa sœur. Prendre **un quart de 60**, c’est partager les 60 billes en 4 parts égales et garder une part : 60 ÷ 4 = 15. Sa sœur reçoit 15 billes.\n\nIci, l’unité est le sac entier de 60 billes. Le dénominateur dit toujours en combien de parts égales on partage.',
            es: 'Kofi tiene 60 canicas. Le da un cuarto a su hermana. Tomar **un cuarto de 60** es repartir las 60 canicas en 4 partes iguales y quedarse con una parte: 60 ÷ 4 = 15. Su hermana recibe 15 canicas.\n\nAquí la unidad es la bolsa entera de 60 canicas. El denominador siempre dice en cuántas partes iguales se reparte.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un quart de 60 billes',
            es: 'Un cuarto de 60 canicas',
          },
          visual: {
            kind: 'fraction',
            numerator: 1,
            denominator: 4,
            shape: 'barre',
          },
          caption: {
            fr: 'La barre entière vaut 60 billes. Elle est coupée en 4 parts égales : chaque part vaut 15 billes.',
            es: 'La barra entera vale 60 canicas. Está cortada en 4 partes iguales: cada parte vale 15 canicas.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Une part : une division',
            es: 'Una parte: una división',
          },
          body: {
            fr: 'Pour prendre 1/3, 1/5 ou 1/10 d’une quantité, divise-la par le dénominateur. Un cinquième de 35 : 35 ÷ 5 = 7.',
            es: 'Para tomar 1/3, 1/5 o 1/10 de una cantidad, divídela entre el denominador. Un quinto de 35: 35 ÷ 5 = 7.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Des fractions de 60', es: 'Fracciones de 60' },
          headers: [
            { fr: 'On dit', es: 'Se dice' },
            { fr: 'Fraction', es: 'Fracción' },
            { fr: 'Calcul', es: 'Cálculo' },
            { fr: 'Résultat', es: 'Resultado' },
          ],
          rows: [
            [
              { fr: 'la moitié de 60', es: 'la mitad de 60' },
              '1/2',
              '60 ÷ 2',
              '30',
            ],
            [
              { fr: 'le tiers de 60', es: 'la tercera parte de 60' },
              '1/3',
              '60 ÷ 3',
              '20',
            ],
            [
              { fr: 'le quart de 60', es: 'la cuarta parte de 60' },
              '1/4',
              '60 ÷ 4',
              '15',
            ],
            [
              { fr: 'le dixième de 60', es: 'la décima parte de 60' },
              '1/10',
              '60 ÷ 10',
              '6',
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tiers',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Calcule un tiers de 27.',
              es: 'Calcula un tercio de 27.',
            },
            answers: ['9'],
            hint: {
              fr: 'Partage 27 en 3 parts égales.',
              es: 'Reparte 27 en 3 partes iguales.',
            },
            explanation: {
              fr: '27 ÷ 3 = 9. Un tiers de 27, c’est 9.',
              es: '27 ÷ 3 = 9. Un tercio de 27 es 9.',
            },
          },
        },
      ],
    },
    {
      id: 'plusieurs-parts',
      title: {
        fr: 'Trois cinquièmes de 20 : partager, puis multiplier',
        es: 'Tres quintos de 20: repartir y luego multiplicar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un sentier fait 20 km. À midi, Awa en a parcouru les trois cinquièmes. Combien de kilomètres a-t-elle marché ? Le numérateur n’est plus 1 : il faut trouver une part, puis en prendre trois.',
            es: 'Un sendero mide 20 km. Al mediodía, Awa ha recorrido tres quintos. ¿Cuántos kilómetros ha caminado? El numerador ya no es 1: hay que encontrar una parte y luego tomar tres.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Calculer 3/5 de 20 km',
            es: 'Calcular 3/5 de 20 km',
          },
          steps: [
            {
              text: {
                fr: 'On partage 20 km en 5 parts égales : 20 ÷ 5 = 4. Un cinquième du sentier, c’est 4 km.',
                es: 'Se reparten 20 km en 5 partes iguales: 20 ÷ 5 = 4. Un quinto del sendero son 4 km.',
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
                fr: 'On prend 3 de ces parts : 3 × 4 = 12.',
                es: 'Se toman 3 de esas partes: 3 × 4 = 12.',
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
                fr: '**3/5 de 20 km = 12 km.** Il reste à Awa les deux autres cinquièmes : 2 × 4 = 8 km.',
                es: '**3/5 de 20 km = 12 km.** A Awa le quedan los otros dos quintos: 2 × 4 = 8 km.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Deux gestes', es: 'Dos pasos' },
          body: {
            fr: 'Divise par le dénominateur pour trouver une part. Multiplie par le numérateur pour prendre le bon nombre de parts.\n\n3/4 de 100 m : 100 ÷ 4 = 25, puis 3 × 25 = 75 m.',
            es: 'Divide entre el denominador para encontrar una parte. Multiplica por el numerador para tomar el número correcto de partes.\n\n3/4 de 100 m: 100 ÷ 4 = 25, luego 3 × 25 = 75 m.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'S’arrêter trop tôt',
            es: 'Detenerse demasiado pronto',
          },
          body: {
            fr: 'Après la division, le calcul n’est pas fini. 20 ÷ 5 = 4 km donne un seul cinquième du sentier. Pour trois cinquièmes, il reste à multiplier par 3.',
            es: 'Después de la división, el cálculo no ha terminado. 20 ÷ 5 = 4 km da un solo quinto del sendero. Para tres quintos, falta multiplicar por 3.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Dans l’autre ordre', es: 'En el otro orden' },
          body: {
            fr: '3/5 de 20 s’écrit aussi 3/5 × 20. Tu peux multiplier d’abord et diviser ensuite : 3 × 20 = 60, puis 60 ÷ 5 = 12. Le résultat est le même.',
            es: '3/5 de 20 también se escribe 3/5 × 20. Puedes multiplicar primero y dividir después: 3 × 20 = 60, luego 60 ÷ 5 = 12. El resultado es el mismo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Colorie la fraction, puis calcule',
            es: 'Colorea la fracción y luego calcula',
          },
          lab: { id: 'fraction-bars', mode: 'construire' },
          caption: {
            fr: 'Quand tu as colorié une fraction, imagine que la barre entière vaut 60. Avec des demis, des tiers, des quarts ou des cinquièmes, combien vaut une part ? Et les parts coloriées ?',
            es: 'Cuando hayas coloreado una fracción, imagina que la barra entera vale 60. Con medios, tercios, cuartos o quintos, ¿cuánto vale una parte? ¿Y las partes coloreadas?',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-deux-tiers',
            kind: 'choice',
            prompt: {
              fr: 'Combien font 2/3 de 12 ?',
              es: '¿Cuánto es 2/3 de 12?',
            },
            options: [
              { id: 'a', text: '4' },
              { id: 'b', text: '6' },
              { id: 'c', text: '8' },
              { id: 'd', text: '18' },
            ],
            answer: 'c',
            hint: {
              fr: 'Trouve d’abord un tiers de 12.',
              es: 'Encuentra primero un tercio de 12.',
            },
            explanation: {
              fr: '12 ÷ 3 = 4 : un tiers vaut 4. Deux tiers : 2 × 4 = 8.',
              es: '12 ÷ 3 = 4: un tercio vale 4. Dos tercios: 2 × 4 = 8.',
            },
          },
        },
      ],
    },
    {
      id: 'fractions-decimales',
      title: {
        fr: 'Des dixièmes et des centièmes d’une quantité',
        es: 'Décimos y centésimos de una cantidad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une recette demande 3/10 d’un paquet de 500 g de farine. Un dixième du paquet : 500 ÷ 10 = 50 g. Trois dixièmes : 3 × 50 = 150 g.\n\nLes fractions de dénominateur 10, 100 ou 1 000 sont les **fractions décimales**. Avec elles, la division se fait de tête : 500 ÷ 10 = 50, 500 ÷ 100 = 5.',
            es: 'Una receta pide 3/10 de un paquete de 500 g de harina. Un décimo del paquete: 500 ÷ 10 = 50 g. Tres décimos: 3 × 50 = 150 g.\n\nLas fracciones con denominador 10, 100 o 1 000 son las *fractions décimales* (**fracciones decimales**). Con ellas, la división se hace mentalmente: 500 ÷ 10 = 50, 500 ÷ 100 = 5.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Deux écritures du même nombre',
            es: 'Dos escrituras del mismo número',
          },
          body: {
            fr: 'Une fraction décimale et un nombre à virgule sont deux écritures du même nombre : 3/10 = 0,3 ; 25/100 = 0,25 ; 7/100 = 0,07.',
            es: 'Una fracción decimal y un número con coma son dos escrituras del mismo número: 3/10 = 0,3; 25/100 = 0,25; 7/100 = 0,07.',
          },
        },
        {
          kind: 'visual',
          title: { fr: '25/100 = 0,25', es: '25/100 = 0,25' },
          visual: { kind: 'grid', rows: 10, cols: 10, filled: 25 },
          caption: {
            fr: 'Le grand carré est l’unité. 25 cases sur 100 sont coloriées : 25 centièmes. C’est aussi un quart du carré, parce que 4 × 25 = 100.',
            es: 'El cuadrado grande es la unidad. 25 casillas de 100 están coloreadas: 25 centésimos. También es un cuarto del cuadrado, porque 4 × 25 = 100.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Colorie une fraction décimale',
            es: 'Colorea una fracción decimal',
          },
          lab: { id: 'decimal-grid', mode: 'decimal' },
          caption: {
            fr: 'Le carré entier vaut 1. Avec 50 cases coloriées, tu vois la moitié du carré. Avec 25 cases, un quart.',
            es: 'El cuadrado entero vale 1. Con 50 casillas coloreadas ves la mitad del cuadrado. Con 25 casillas, un cuarto.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sept-dixiemes',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Calcule 7/10 de 80.',
              es: 'Calcula 7/10 de 80.',
            },
            answers: ['56'],
            hint: {
              fr: 'Trouve d’abord un dixième de 80.',
              es: 'Encuentra primero un décimo de 80.',
            },
            explanation: {
              fr: '80 ÷ 10 = 8 : un dixième vaut 8. Sept dixièmes : 7 × 8 = 56.',
              es: '80 ÷ 10 = 8: un décimo vale 8. Siete décimos: 7 × 8 = 56.',
            },
          },
        },
      ],
    },
    {
      id: 'egalites-a-connaitre',
      title: {
        fr: 'Écrire un demi, un quart et trois quarts avec une virgule',
        es: 'Escribir un medio, un cuarto y tres cuartos con coma',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Coupe une unité en deux : chaque moitié contient 5 dixièmes, parce que 1/2 = 5/10. Donc **1/2 = 0,5**.\n\nPour un quart, les dixièmes ne tombent pas juste : on passe aux centièmes. 4 × 25 = 100, donc 1/4 = 25/100 = **0,25**. Trois quarts, c’est trois fois plus : 3/4 = 75/100 = **0,75**.',
            es: 'Corta una unidad en dos: cada mitad contiene 5 décimos, porque 1/2 = 5/10. Entonces **1/2 = 0,5**.\n\nPara un cuarto, los décimos no dan justo: se pasa a los centésimos. 4 × 25 = 100, así que 1/4 = 25/100 = **0,25**. Tres cuartos son tres veces más: 3/4 = 75/100 = **0,75**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six égalités à connaître par cœur',
            es: 'Seis igualdades para saber de memoria',
          },
          headers: [
            { fr: 'Fraction', es: 'Fracción' },
            { fr: 'Fraction décimale', es: 'Fracción decimal' },
            { fr: 'Écriture à virgule', es: 'Escritura con coma' },
          ],
          rows: [
            ['1/2', '5/10', '0,5'],
            ['1/4', '25/100', '0,25'],
            ['3/4', '75/100', '0,75'],
            ['1/10', '1/10', '0,1'],
            ['3/2', '15/10', '1,5'],
            ['5/2', '25/10', '2,5'],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les quarts entre 0 et 1',
            es: 'Los cuartos entre 0 y 1',
          },
          visual: {
            kind: 'number-line',
            min: 0,
            max: 1,
            step: 0.25,
            labelEvery: 4,
            marks: [
              { value: 0.25, label: '0,25' },
              { value: 0.5, label: '0,5' },
              { value: 0.75, label: '0,75' },
            ],
          },
          caption: {
            fr: 'Les graduations coupent l’unité en quatre : 1/4, puis 2/4 = 1/2, puis 3/4.',
            es: 'Las marcas cortan la unidad en cuatro: 1/4, luego 2/4 = 1/2, luego 3/4.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Avec une règle', es: 'Con una regla' },
          body: {
            fr: 'Un quart de mètre, c’est 25 cm : 0,25 m. Un demi-mètre, c’est 50 cm : 0,5 m. Trois quarts de mètre, c’est 75 cm : 0,75 m.',
            es: 'Un cuarto de metro son 25 cm: 0,25 m. Medio metro son 50 cm: 0,5 m. Tres cuartos de metro son 75 cm: 0,75 m.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Calcule des fractions de tête',
            es: 'Calcula fracciones mentalmente',
          },
          lab: { id: 'mental-math', skill: 'fractions' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-egalites',
            kind: 'match',
            prompt: {
              fr: 'Relie chaque fraction à son écriture à virgule.',
              es: 'Une cada fracción con su escritura con coma.',
            },
            pairs: [
              { id: 'demi', left: '1/2', right: '0,5' },
              { id: 'quart', left: '1/4', right: '0,25' },
              { id: 'trois-quarts', left: '3/4', right: '0,75' },
              { id: 'dixieme', left: '1/10', right: '0,1' },
            ],
            hint: {
              fr: 'Pense aux centimètres dans un mètre : un quart de mètre, un demi-mètre.',
              es: 'Piensa en los centímetros de un metro: un cuarto de metro, medio metro.',
            },
            explanation: {
              fr: '1/2 = 5/10 = 0,5. 1/4 = 25/100 = 0,25. 3/4 = 75/100 = 0,75. 1/10 = 0,1.',
              es: '1/2 = 5/10 = 0,5. 1/4 = 25/100 = 0,25. 3/4 = 75/100 = 0,75. 1/10 = 0,1.',
            },
          },
        },
      ],
    },
    {
      id: 'ce-qui-reste',
      title: {
        fr: 'Calculer ce qui reste',
        es: 'Calcular lo que queda',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une bibliothèque de quartier compte 120 livres. Les 2/3 sont des romans. Combien de livres ne sont pas des romans ? La question porte sur l’autre partie : celle que la fraction ne prend pas.',
            es: 'Una biblioteca de barrio tiene 120 libros. Los 2/3 son novelas. ¿Cuántos libros no son novelas? La pregunta es sobre la otra parte: la que la fracción no toma.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Les livres qui ne sont pas des romans',
            es: 'Los libros que no son novelas',
          },
          steps: [
            {
              text: {
                fr: 'Un tiers des livres : 120 ÷ 3 = 40.',
                es: 'Un tercio de los libros: 120 ÷ 3 = 40.',
              },
            },
            {
              text: {
                fr: 'Deux tiers : 2 × 40 = 80. Il y a 80 romans.',
                es: 'Dos tercios: 2 × 40 = 80. Hay 80 novelas.',
              },
              visual: {
                kind: 'fraction',
                numerator: 2,
                denominator: 3,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: 'Le reste : 120 − 80 = **40 livres**.',
                es: 'El resto: 120 − 80 = **40 libros**.',
              },
            },
            {
              text: {
                fr: 'Autre chemin : si 2/3 des livres sont des romans, il reste 1/3 des livres. Un tiers de 120, c’est 40. On retrouve le même nombre.',
                es: 'Otro camino: si 2/3 de los libros son novelas, queda 1/3 de los libros. Un tercio de 120 es 40. Se obtiene el mismo número.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reste-trajet',
            kind: 'choice',
            prompt: {
              fr: 'Un trajet fait 45 km. Mateo en a parcouru les 4/5. Combien de kilomètres lui reste-t-il ?',
              es: 'Un trayecto mide 45 km. Mateo ha recorrido los 4/5. ¿Cuántos kilómetros le quedan?',
            },
            options: [
              { id: 'a', text: '36 km' },
              { id: 'b', text: '9 km' },
              { id: 'c', text: '41 km' },
            ],
            answer: 'b',
            hint: {
              fr: 'Calcule ce qu’il a parcouru, ou cherche quelle fraction du trajet il reste.',
              es: 'Calcula lo que ha recorrido, o busca qué fracción del trayecto queda.',
            },
            explanation: {
              fr: '45 ÷ 5 = 9 : un cinquième vaut 9 km. Mateo a fait 4 × 9 = 36 km. Il lui reste 45 − 36 = 9 km, le dernier cinquième.',
              es: '45 ÷ 5 = 9: un quinto vale 9 km. Mateo ha hecho 4 × 9 = 36 km. Le quedan 45 − 36 = 9 km, el último quinto.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Prendre 1/4 d’une quantité, c’est la **diviser par 4** : 1/4 de 60 = 15.',
      es: 'Tomar 1/4 de una cantidad es **dividirla entre 4**: 1/4 de 60 = 15.',
    },
    {
      fr: 'Pour 3/5 d’une quantité, on **divise par 5**, puis on **multiplie par 3** : 3/5 de 20 = 12.',
      es: 'Para 3/5 de una cantidad, se **divide entre 5** y luego se **multiplica por 3**: 3/5 de 20 = 12.',
    },
    {
      fr: 'Une fraction décimale s’écrit avec une virgule : 3/10 = 0,3 ; 25/100 = 0,25.',
      es: 'Una fracción decimal se escribe con una coma: 3/10 = 0,3; 25/100 = 0,25.',
    },
    {
      fr: 'À savoir par cœur : 1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75 ; 1/10 = 0,1.',
      es: 'Para saber de memoria: 1/2 = 0,5; 1/4 = 0,25; 3/4 = 0,75; 1/10 = 0,1.',
    },
  ],
  terms: [
    {
      term: { fr: 'quantité', es: 'quantité (cantidad)' },
      definition: {
        fr: 'Ce qu’on peut compter ou mesurer : 60 billes, 20 km, 500 g.',
        es: 'Lo que se puede contar o medir: 60 canicas, 20 km, 500 g.',
      },
    },
    {
      term: {
        fr: 'fraction d’une quantité',
        es: 'fraction d’une quantité (fracción de una cantidad)',
      },
      definition: {
        fr: 'Une partie de cette quantité : on la partage en parts égales et on prend quelques parts.',
        es: 'Una parte de esa cantidad: se reparte en partes iguales y se toman algunas partes.',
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
      term: { fr: 'moitié', es: 'moitié (mitad)' },
      definition: {
        fr: 'Une des deux parts égales : 1/2 de la quantité.',
        es: 'Una de las dos partes iguales: 1/2 de la cantidad.',
      },
    },
    {
      term: { fr: 'tiers', es: 'tiers (tercio)' },
      definition: {
        fr: 'Une des trois parts égales : 1/3 de la quantité.',
        es: 'Una de las tres partes iguales: 1/3 de la cantidad.',
      },
    },
    {
      term: { fr: 'quart', es: 'quart (cuarto)' },
      definition: {
        fr: 'Une des quatre parts égales : 1/4 de la quantité.',
        es: 'Una de las cuatro partes iguales: 1/4 de la cantidad.',
      },
    },
  ],
  practice: [
    {
      id: 'lire-barre',
      kind: 'choice',
      prompt: {
        fr: 'La barre entière vaut 24. Combien vaut la part coloriée ?',
        es: 'La barra entera vale 24. ¿Cuánto vale la parte coloreada?',
      },
      visual: {
        kind: 'fraction',
        numerator: 1,
        denominator: 3,
        shape: 'barre',
      },
      options: [
        { id: 'a', text: '3' },
        { id: 'b', text: '8' },
        { id: 'c', text: '21' },
        { id: 'd', text: '72' },
      ],
      answer: 'b',
      hint: {
        fr: 'En combien de parts égales la barre est-elle coupée ?',
        es: '¿En cuántas partes iguales está cortada la barra?',
      },
      explanation: {
        fr: 'La part coloriée est un tiers de la barre : 24 ÷ 3 = 8.',
        es: 'La parte coloreada es un tercio de la barra: 24 ÷ 3 = 8.',
      },
    },
    {
      id: 'un-cinquieme',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule un cinquième de 45.',
        es: 'Calcula un quinto de 45.',
      },
      answers: ['9'],
      hint: {
        fr: 'Partage 45 en 5 parts égales.',
        es: 'Reparte 45 en 5 partes iguales.',
      },
      explanation: {
        fr: '45 ÷ 5 = 9. Un cinquième de 45, c’est 9.',
        es: '45 ÷ 5 = 9. Un quinto de 45 es 9.',
      },
    },
    {
      id: 'relier-parts-de-30',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque calcul à son résultat.',
        es: 'Une cada cálculo con su resultado.',
      },
      pairs: [
        { id: 'a', left: '1/2 de 30', right: '15' },
        { id: 'b', left: '1/3 de 30', right: '10' },
        { id: 'c', left: '1/5 de 30', right: '6' },
        { id: 'd', left: '1/10 de 30', right: '3' },
      ],
      hint: {
        fr: 'Divise 30 par le dénominateur.',
        es: 'Divide 30 entre el denominador.',
      },
      explanation: {
        fr: '30 ÷ 2 = 15, 30 ÷ 3 = 10, 30 ÷ 5 = 6 et 30 ÷ 10 = 3. Plus le dénominateur est grand, plus la part est petite.',
        es: '30 ÷ 2 = 15, 30 ÷ 3 = 10, 30 ÷ 5 = 6 y 30 ÷ 10 = 3. Cuanto mayor es el denominador, más pequeña es la parte.',
      },
    },
    {
      id: 'completer-trois-quarts',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le calcul de 3/4 de 36.',
        es: 'Completa el cálculo de 3/4 de 36.',
      },
      text: {
        fr: '36 ÷ {1} = 9, puis 9 × {2} = {3}',
        es: '36 ÷ {1} = 9, luego 9 × {2} = {3}',
      },
      gaps: [
        { id: '1', options: ['3', '4', '36'], answer: 1 },
        { id: '2', options: ['3', '4', '9'], answer: 0 },
        { id: '3', options: ['12', '27', '36'], answer: 1 },
      ],
      hint: {
        fr: 'Le dénominateur sert à diviser, le numérateur à multiplier.',
        es: 'El denominador sirve para dividir y el numerador para multiplicar.',
      },
      explanation: {
        fr: 'On divise par le dénominateur : 36 ÷ 4 = 9. On multiplie par le numérateur : 9 × 3 = 27.',
        es: 'Se divide entre el denominador: 36 ÷ 4 = 9. Se multiplica por el numerador: 9 × 3 = 27.',
      },
    },
    {
      id: 'deux-cinquiemes',
      kind: 'choice',
      prompt: {
        fr: 'Combien font 2/5 de 40 ?',
        es: '¿Cuánto es 2/5 de 40?',
      },
      options: [
        { id: 'a', text: '8' },
        { id: 'b', text: '16' },
        { id: 'c', text: '20' },
        { id: 'd', text: '100' },
      ],
      answer: 'b',
      hint: {
        fr: 'Trouve d’abord un cinquième de 40.',
        es: 'Encuentra primero un quinto de 40.',
      },
      explanation: {
        fr: '40 ÷ 5 = 8 : un cinquième vaut 8. Deux cinquièmes : 2 × 8 = 16.',
        es: '40 ÷ 5 = 8: un quinto vale 8. Dos quintos: 2 × 8 = 16.',
      },
    },
    {
      id: 'ordre-des-gestes',
      kind: 'truefalse',
      prompt: {
        fr: 'Pour calculer 3/8 de 40, on divise 40 par 3, puis on multiplie par 8.',
        es: 'Para calcular 3/8 de 40, se divide 40 entre 3 y luego se multiplica por 8.',
      },
      answer: false,
      hint: {
        fr: 'Quel nombre dit en combien de parts on partage ?',
        es: '¿Qué número dice en cuántas partes se reparte?',
      },
      explanation: {
        fr: 'Faux. On partage en 8 parts : 40 ÷ 8 = 5. Puis on prend 3 parts : 3 × 5 = 15.',
        es: 'Falso. Se reparte en 8 partes: 40 ÷ 8 = 5. Luego se toman 3 partes: 3 × 5 = 15.',
      },
    },
    {
      id: 'trois-dixiemes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule 3/10 de 200.',
        es: 'Calcula 3/10 de 200.',
      },
      answers: ['60'],
      hint: {
        fr: 'Un dixième de 200, c’est 200 ÷ 10.',
        es: 'Un décimo de 200 es 200 ÷ 10.',
      },
      explanation: {
        fr: '200 ÷ 10 = 20, puis 3 × 20 = 60.',
        es: '200 ÷ 10 = 20, luego 3 × 20 = 60.',
      },
    },
    {
      id: 'classer-ecritures',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque fraction avec le nombre à virgule qui lui est égal.',
        es: 'Coloca cada fracción con el número con coma que es igual a ella.',
      },
      categories: [
        { id: 'demi', label: '0,5' },
        { id: 'quart', label: '0,25' },
        { id: 'trois-quarts', label: '0,75' },
      ],
      items: [
        { id: 'e1', text: '1/2', category: 'demi' },
        { id: 'e2', text: '25/100', category: 'quart' },
        { id: 'e3', text: '3/4', category: 'trois-quarts' },
        { id: 'e4', text: '5/10', category: 'demi' },
        { id: 'e5', text: '1/4', category: 'quart' },
        { id: 'e6', text: '75/100', category: 'trois-quarts' },
        { id: 'e7', text: '50/100', category: 'demi' },
      ],
      hint: {
        fr: 'Écris d’abord chaque fraction en centièmes.',
        es: 'Escribe primero cada fracción en centésimos.',
      },
      explanation: {
        fr: '1/2 = 5/10 = 50/100 = 0,5. 1/4 = 25/100 = 0,25. 3/4 = 75/100 = 0,75.',
        es: '1/2 = 5/10 = 50/100 = 0,5. 1/4 = 25/100 = 0,25. 3/4 = 75/100 = 0,75.',
      },
    },
    {
      id: 'ranger-melange',
      kind: 'order',
      prompt: {
        fr: 'Range ces nombres du plus petit au plus grand.',
        es: 'Ordena estos números del menor al mayor.',
      },
      items: [
        { id: 'a', text: '1/10' },
        { id: 'b', text: '1/4' },
        { id: 'c', text: '0,5' },
        { id: 'd', text: '3/4' },
      ],
      hint: {
        fr: 'Écris les fractions avec une virgule.',
        es: 'Escribe las fracciones con coma.',
      },
      explanation: {
        fr: '1/10 = 0,1 ; 1/4 = 0,25 ; 3/4 = 0,75. Dans l’ordre : 0,1 < 0,25 < 0,5 < 0,75.',
        es: '1/10 = 0,1; 1/4 = 0,25; 3/4 = 0,75. En orden: 0,1 < 0,25 < 0,5 < 0,75.',
      },
    },
    {
      id: 'calculs-qui-donnent-12',
      kind: 'multi',
      prompt: {
        fr: 'Quels calculs donnent 12 ?',
        es: '¿Qué cálculos dan 12?',
      },
      options: [
        { id: 'a', text: '1/4 de 48' },
        { id: 'b', text: '3/4 de 16' },
        { id: 'c', text: '2/3 de 24' },
        { id: 'd', text: '3/5 de 20' },
        { id: 'e', text: '1/2 de 26' },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Calcule chaque résultat : diviser, puis multiplier.',
        es: 'Calcula cada resultado: dividir y luego multiplicar.',
      },
      explanation: {
        fr: '48 ÷ 4 = 12. 16 ÷ 4 = 4 et 3 × 4 = 12. 20 ÷ 5 = 4 et 3 × 4 = 12. En revanche, 2/3 de 24 font 16 et 1/2 de 26 fait 13.',
        es: '48 ÷ 4 = 12. 16 ÷ 4 = 4 y 3 × 4 = 12. 20 ÷ 5 = 4 y 3 × 4 = 12. En cambio, 2/3 de 24 es 16 y 1/2 de 26 es 13.',
      },
    },
    {
      id: 'probleme-collier',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un collier a 28 perles. Les 3/4 des perles sont bleues. Combien de perles bleues y a-t-il ?',
        es: 'Un collar tiene 28 cuentas. Los 3/4 de las cuentas son azules. ¿Cuántas cuentas azules hay?',
      },
      answers: ['21'],
      suffix: { fr: 'perles', es: 'cuentas' },
      hint: {
        fr: 'Trouve d’abord un quart des perles.',
        es: 'Encuentra primero un cuarto de las cuentas.',
      },
      explanation: {
        fr: '28 ÷ 4 = 7 : un quart vaut 7 perles. Trois quarts : 3 × 7 = 21 perles bleues.',
        es: '28 ÷ 4 = 7: un cuarto vale 7 cuentas. Tres cuartos: 3 × 7 = 21 cuentas azules.',
      },
    },
    {
      id: 'probleme-autocollants',
      kind: 'choice',
      prompt: {
        fr: 'Valentina a 60 autocollants. Elle en donne 1/4 à son frère et 1/3 à une amie. Combien lui en reste-t-il ?',
        es: 'Valentina tiene 60 calcomanías. Le da 1/4 a su hermano y 1/3 a una amiga. ¿Cuántas le quedan?',
      },
      options: [
        { id: 'a', text: '35' },
        { id: 'b', text: '45' },
        { id: 'c', text: '25' },
        { id: 'd', text: '40' },
      ],
      answer: 'c',
      hint: {
        fr: 'Calcule chaque don, puis ce qu’elle a donné en tout.',
        es: 'Calcula cada regalo y luego lo que dio en total.',
      },
      explanation: {
        fr: 'Un quart de 60 : 15. Un tiers de 60 : 20. Elle a donné 15 + 20 = 35 autocollants. Il lui en reste 60 − 35 = 25.',
        es: 'Un cuarto de 60: 15. Un tercio de 60: 20. Dio 15 + 20 = 35 calcomanías. Le quedan 60 − 35 = 25.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-un-quart',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule un quart de 80.',
        es: 'Calcula un cuarto de 80.',
      },
      answers: ['20'],
      explanation: {
        fr: 'On partage 80 en 4 parts égales : 80 ÷ 4 = 20.',
        es: 'Se reparte 80 en 4 partes iguales: 80 ÷ 4 = 20.',
      },
    },
    {
      id: 'quiz-trois-cinquiemes',
      kind: 'choice',
      prompt: {
        fr: 'Combien font 3/5 de 35 ?',
        es: '¿Cuánto es 3/5 de 35?',
      },
      options: [
        { id: 'a', text: '7' },
        { id: 'b', text: '14' },
        { id: 'c', text: '21' },
        { id: 'd', text: '105' },
      ],
      answer: 'c',
      explanation: {
        fr: '35 ÷ 5 = 7 : un cinquième vaut 7. Trois cinquièmes : 3 × 7 = 21.',
        es: '35 ÷ 5 = 7: un quinto vale 7. Tres quintos: 3 × 7 = 21.',
      },
    },
    {
      id: 'quiz-trois-quarts-de-cent',
      kind: 'truefalse',
      prompt: {
        fr: '3/4 de 100 m, c’est 75 m.',
        es: '3/4 de 100 m son 75 m.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. 100 ÷ 4 = 25, puis 3 × 25 = 75.',
        es: 'Verdadero. 100 ÷ 4 = 25, luego 3 × 25 = 75.',
      },
    },
    {
      id: 'quiz-centiemes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule 9/100 de 500.',
        es: 'Calcula 9/100 de 500.',
      },
      answers: ['45'],
      explanation: {
        fr: '500 ÷ 100 = 5 : un centième vaut 5. Neuf centièmes : 9 × 5 = 45.',
        es: '500 ÷ 100 = 5: un centésimo vale 5. Nueve centésimos: 9 × 5 = 45.',
      },
    },
    {
      id: 'quiz-egalites',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le nombre à virgule égal à chaque fraction.',
        es: 'Elige el número con coma igual a cada fracción.',
      },
      text: '1/2 = {1}     1/4 = {2}     3/4 = {3}     1/10 = {4}',
      gaps: [
        { id: '1', options: ['0,2', '0,5', '1,2'], answer: 1 },
        { id: '2', options: ['0,25', '0,4', '1,4'], answer: 0 },
        { id: '3', options: ['3,4', '0,34', '0,75'], answer: 2 },
        { id: '4', options: ['0,1', '0,01', '1,10'], answer: 0 },
      ],
      explanation: {
        fr: '1/2 = 5/10 = 0,5. 1/4 = 25/100 = 0,25. 3/4 = 75/100 = 0,75. 1/10 = 0,1. La virgule ne remplace pas la barre de fraction : 1/2 ne s’écrit pas 1,2.',
        es: '1/2 = 5/10 = 0,5. 1/4 = 25/100 = 0,25. 3/4 = 75/100 = 0,75. 1/10 = 0,1. La coma no reemplaza la barra de fracción: 1/2 no se escribe 1,2.',
      },
    },
    {
      id: 'quiz-trois-demis',
      kind: 'choice',
      prompt: {
        fr: 'Quel nombre à virgule est égal à 3/2 ?',
        es: '¿Qué número con coma es igual a 3/2?',
      },
      options: [
        { id: 'a', text: '0,32' },
        { id: 'b', text: '1,5' },
        { id: 'c', text: '2,3' },
        { id: 'd', text: '3,2' },
      ],
      answer: 'b',
      explanation: {
        fr: '3/2, c’est trois demis : 1 + 1/2. Comme 1/2 = 0,5, on obtient 1,5.',
        es: '3/2 son tres medios: 1 + 1/2. Como 1/2 = 0,5, se obtiene 1,5.',
      },
    },
    {
      id: 'quiz-film',
      kind: 'choice',
      prompt: {
        fr: 'Un film dure 90 minutes. Diego en a vu les 2/3. Combien de minutes lui reste-t-il à voir ?',
        es: 'Una película dura 90 minutos. Diego ha visto los 2/3. ¿Cuántos minutos le quedan por ver?',
      },
      options: [
        { id: 'a', text: '60 min' },
        { id: 'b', text: '45 min' },
        { id: 'c', text: '30 min' },
        { id: 'd', text: '88 min' },
      ],
      answer: 'c',
      explanation: {
        fr: '90 ÷ 3 = 30 : un tiers du film dure 30 minutes. Diego a vu 2 × 30 = 60 minutes. Il lui reste 90 − 60 = 30 minutes.',
        es: '90 ÷ 3 = 30: un tercio de la película dura 30 minutos. Diego ha visto 2 × 30 = 60 minutos. Le quedan 90 − 60 = 30 minutos.',
      },
    },
  ],
  flashcards: [
    {
      id: 'quart-de-60',
      front: {
        fr: 'Comment calcule-t-on 1/4 de 60 ?',
        es: '¿Cómo se calcula 1/4 de 60?',
      },
      back: {
        fr: 'On divise 60 par 4 : 15.',
        es: 'Se divide 60 entre 4: 15.',
      },
    },
    {
      id: 'trois-cinquiemes-de-20',
      front: {
        fr: 'Comment calcule-t-on 3/5 de 20 ?',
        es: '¿Cómo se calcula 3/5 de 20?',
      },
      back: {
        fr: '20 ÷ 5 = 4, puis 3 × 4 = 12.',
        es: '20 ÷ 5 = 4, luego 3 × 4 = 12.',
      },
    },
    {
      id: 'un-demi',
      front: {
        fr: 'Écris 1/2 avec une virgule.',
        es: 'Escribe 1/2 con coma.',
      },
      back: '0,5',
    },
    {
      id: 'un-quart',
      front: {
        fr: 'Écris 1/4 avec une virgule.',
        es: 'Escribe 1/4 con coma.',
      },
      back: '0,25',
    },
    {
      id: 'trois-quarts',
      front: {
        fr: 'Écris 3/4 avec une virgule.',
        es: 'Escribe 3/4 con coma.',
      },
      back: '0,75',
    },
    {
      id: 'un-dixieme',
      front: {
        fr: 'Écris 1/10 avec une virgule.',
        es: 'Escribe 1/10 con coma.',
      },
      back: '0,1',
    },
    {
      id: 'fraction-decimale',
      front: {
        fr: 'Qu’est-ce qu’une fraction décimale ?',
        es: '¿Qué es una fracción decimal?',
      },
      back: {
        fr: 'Une fraction dont le dénominateur est 10, 100 ou 1 000.',
        es: 'Una fracción cuyo denominador es 10, 100 o 1 000.',
      },
    },
  ],
}
