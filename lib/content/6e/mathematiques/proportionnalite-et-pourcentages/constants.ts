import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_PROPORTIONNALITE_ET_POURCENTAGES: Lesson = {
  slug: 'proportionnalite-et-pourcentages',
  title: {
    fr: 'Reconnaître la proportionnalité et calculer un pourcentage',
    es: 'Reconocer la proporcionalidad y calcular un porcentaje',
  },
  summary: {
    fr: 'En CM2, tu résolvais des problèmes de proportionnalité en multipliant ou en additionnant. En 6e, tu ranges les nombres dans un tableau, tu passes par l’unité et tu rencontres les pourcentages, les échelles et la vitesse.',
    es: 'En CM2 resolvías problemas de proporcionalidad multiplicando o sumando. En 6e ordenas los números en una tabla, pasas por la unidad y conoces los porcentajes, las escalas y la velocidad.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais reconnaître si deux grandeurs sont proportionnelles.',
      es: 'Sé reconocer si dos magnitudes son proporcionales.',
    },
    {
      fr: 'Je sais compléter un tableau de proportionnalité en multipliant, en additionnant ou en passant par l’unité.',
      es: 'Sé completar una tabla de proporcionalidad multiplicando, sumando o pasando por la unidad.',
    },
    {
      fr: 'Je sais dire ce que veut dire un pourcentage et l’appliquer à une quantité.',
      es: 'Sé decir qué significa un porcentaje y aplicarlo a una cantidad.',
    },
    {
      fr: 'Je sais utiliser l’échelle d’un plan pour trouver une distance réelle.',
      es: 'Sé usar la escala de un plano para encontrar una distancia real.',
    },
    {
      fr: 'Je sais calculer une distance ou une durée quand la vitesse est constante.',
      es: 'Sé calcular una distancia o una duración cuando la velocidad es constante.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'reconnaitre',
      title: {
        fr: 'Deux grandeurs qui avancent ensemble',
        es: 'Dos magnitudes que avanzan juntas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché de Cartago, 1 kg de tomates coûte 2 pièces. Pour 2 kg, tu paies 4 pièces ; pour 5 kg, 10 pièces. Le prix se calcule toujours de la même façon : la masse multipliée par 2.\n\nOn dit que le prix est **proportionnel** à la masse. Deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.',
            es: 'En el mercado de Cartago, 1 kg de tomates cuesta 2 monedas. Por 2 kg pagas 4 monedas; por 5 kg, 10 monedas. El precio se calcula siempre igual: la masa multiplicada por 2.\n\nSe dice que el precio es **proporcional** a la masa (*proportionnel*). Dos magnitudes son proporcionales cuando se pasa de una a otra multiplicando siempre por el mismo número.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le prix des tomates : on multiplie toujours par 2',
            es: 'El precio de los tomates: siempre se multiplica por 2',
          },
          headers: [{ fr: 'Masse (kg)', es: 'Masa (kg)' }, '1', '2', '5', '10'],
          rows: [
            [
              { fr: 'Prix (pièces)', es: 'Precio (monedas)' },
              '2',
              '4',
              '10',
              '20',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Augmenter ensemble ne suffit pas',
            es: 'Aumentar juntas no basta',
          },
          body: {
            fr: 'À 6 ans, Noé mesurait 1,15 m. À 12 ans, il ne mesure pas 2,30 m. Sa taille augmente avec son âge, mais on ne passe pas de l’âge à la taille en multipliant toujours par le même nombre.\n\nUn taxi demande 2 pièces au départ, puis 1 pièce par kilomètre. Pour 1 km, tu paies 3 pièces ; pour 2 km, 4 pièces et non 6. Le prix n’est pas proportionnel à la distance.',
            es: 'A los 6 años, Noé medía 1,15 m. A los 12 años no mide 2,30 m. Su estatura aumenta con la edad, pero no se pasa de la edad a la estatura multiplicando siempre por el mismo número.\n\nUn taxi cobra 2 monedas al salir y luego 1 moneda por kilómetro. Por 1 km pagas 3 monedas; por 2 km, 4 monedas y no 6. El precio no es proporcional a la distancia.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Change la quantité, regarde le prix',
            es: 'Cambia la cantidad y mira el precio',
          },
          lab: { id: 'proportion', scenario: 'prix' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reconnaitre',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces situations est une situation de proportionnalité ?',
              es: '¿Cuál de estas situaciones es una situación de proporcionalidad?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Des cahiers tous vendus 3 pièces : le nombre de cahiers et le prix payé.',
                  es: 'Cuadernos vendidos todos a 3 monedas: el número de cuadernos y el precio pagado.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'L’âge d’un enfant et sa pointure.',
                  es: 'La edad de un niño y su talla de zapatos.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Un forfait à 10 pièces par mois : le nombre de messages envoyés et le prix payé.',
                  es: 'Un plan de 10 monedas al mes: el número de mensajes enviados y el precio pagado.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche la situation où l’on multiplie toujours par le même nombre.',
              es: 'Busca la situación en la que siempre se multiplica por el mismo número.',
            },
            explanation: {
              fr: 'Le prix des cahiers est le nombre de cahiers multiplié par 3, quel que soit ce nombre. La pointure ne se calcule pas à partir de l’âge, et le forfait coûte 10 pièces pour 5 messages comme pour 500.',
              es: 'El precio de los cuadernos es el número de cuadernos multiplicado por 3, sea cual sea ese número. La talla de zapatos no se calcula a partir de la edad, y el plan cuesta 10 monedas tanto por 5 mensajes como por 500.',
            },
          },
        },
      ],
    },
    {
      id: 'tableau',
      title: {
        fr: 'Trois chemins dans un tableau de proportionnalité',
        es: 'Tres caminos en una tabla de proporcionalidad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour 4 personnes, une recette de crêpes demande 200 g de farine. Combien en faut-il pour 12, pour 6 ou pour 5 personnes ? Range ce que tu sais dans un **tableau de proportionnalité**, puis choisis ton chemin. Tu as déjà utilisé les deux premiers en CM2.',
            es: 'Para 4 personas, una receta de crepas pide 200 g de harina. ¿Cuánta hace falta para 12, para 6 o para 5 personas? Ordena lo que sabes en una **tabla de proporcionalidad** (*tableau de proportionnalité*) y luego elige tu camino. Ya usaste los dos primeros en CM2.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Multiplier** : 12 personnes, c’est 3 fois 4 personnes. Il faut 3 fois plus de farine : 3 × 200 = 600 g.',
              es: '**Multiplicar**: 12 personas son 3 veces 4 personas. Hace falta 3 veces más harina: 3 × 200 = 600 g.',
            },
            {
              fr: '**Additionner** : 6 personnes, c’est 4 + 2. Pour 2 personnes, il faut la moitié de 200 g, soit 100 g. Pour 6 : 200 + 100 = 300 g.',
              es: '**Sumar**: 6 personas son 4 + 2. Para 2 personas hace falta la mitad de 200 g, es decir, 100 g. Para 6: 200 + 100 = 300 g.',
            },
            {
              fr: '**Passer par l’unité** : pour 1 personne, 200 ÷ 4 = 50 g. Pour 5 personnes : 5 × 50 = 250 g.',
              es: '**Pasar por la unidad**: para 1 persona, 200 ÷ 4 = 50 g. Para 5 personas: 5 × 50 = 250 g.',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'La farine pour les crêpes',
            es: 'La harina para las crepas',
          },
          headers: [
            { fr: 'Personnes', es: 'Personas' },
            '1',
            '4',
            '5',
            '6',
            '12',
          ],
          rows: [
            [
              { fr: 'Farine (g)', es: 'Harina (g)' },
              '50',
              '200',
              '250',
              '300',
              '600',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le coefficient de proportionnalité',
            es: 'El coeficiente de proporcionalidad',
          },
          body: {
            fr: 'Dans ce tableau, on passe de la première ligne à la deuxième en multipliant par 50 : 4 × 50 = 200, 12 × 50 = 600. Ce nombre, toujours le même, est le **coefficient de proportionnalité**. Ici, c’est la masse de farine pour une personne.',
            es: 'En esta tabla se pasa de la primera fila a la segunda multiplicando por 50: 4 × 50 = 200, 12 × 50 = 600. Ese número, siempre el mismo, es el *coefficient de proportionnalité* (**coeficiente de proporcionalidad**). Aquí es la masa de harina para una persona.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Adapte la recette',
            es: 'Adapta la receta',
          },
          lab: { id: 'proportion', scenario: 'recette' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cahiers',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: '8 cahiers identiques coûtent 12 €. Combien coûtent 20 cahiers ?',
              es: '8 cuadernos idénticos cuestan 12 €. ¿Cuánto cuestan 20 cuadernos?',
            },
            answers: ['30'],
            suffix: '€',
            hint: {
              fr: 'Cherche le prix de 4 cahiers, ou le prix d’un seul.',
              es: 'Busca el precio de 4 cuadernos, o el precio de uno solo.',
            },
            explanation: {
              fr: '4 cahiers coûtent la moitié de 12 €, soit 6 €. 20 cahiers, c’est 8 + 8 + 4 : 12 + 12 + 6 = 30 €. Par l’unité : un cahier coûte 1,50 € et 20 × 1,50 = 30 €.',
              es: '4 cuadernos cuestan la mitad de 12 €, es decir, 6 €. 20 cuadernos son 8 + 8 + 4: 12 + 12 + 6 = 30 €. Por la unidad: un cuaderno cuesta 1,50 € y 20 × 1,50 = 30 €.',
            },
          },
        },
      ],
    },
    {
      id: 'sens-du-pourcentage',
      title: {
        fr: 'Pour cent veut dire « pour 100 »',
        es: 'Por ciento quiere decir «por cada 100»',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur l’étiquette d’une boisson, tu lis « 25 % de jus de fruits ». **Pour cent** veut dire « pour 100 » : dans 100 mL de boisson, il y a 25 mL de jus. Un **pourcentage** est une fraction dont le dénominateur est 100 : 25 % = 25/100 = 0,25.\n\nCette proportion vaut pour toute la bouteille. Dans 200 mL de boisson, il y a 50 mL de jus ; dans 1 L, il y en a 250 mL.',
            es: 'En la etiqueta de una bebida lees «25 % de jugo de frutas». **Por ciento** quiere decir «por cada 100»: en 100 mL de bebida hay 25 mL de jugo. Un **porcentaje** (*pourcentage*) es una fracción cuyo denominador es 100: 25 % = 25/100 = 0,25.\n\nEsa proporción vale para toda la botella. En 200 mL de bebida hay 50 mL de jugo; en 1 L hay 250 mL.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '25 % : 25 cases sur 100',
            es: '25 %: 25 casillas de 100',
          },
          visual: { kind: 'grid', rows: 10, cols: 10, filled: 25 },
          caption: {
            fr: 'Le grand carré est le tout, 100 %. Les 25 cases coloriées en font le quart.',
            es: 'El cuadrado grande es el todo, 100 %. Las 25 casillas coloreadas son la cuarta parte.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Cinq pourcentages à reconnaître tout de suite',
            es: 'Cinco porcentajes para reconocer enseguida',
          },
          headers: [
            { fr: 'Pourcentage', es: 'Porcentaje' },
            { fr: 'Fraction', es: 'Fracción' },
            { fr: 'Nombre décimal', es: 'Número decimal' },
            { fr: 'En mots', es: 'En palabras' },
          ],
          rows: [
            [
              '10 %',
              '1/10',
              '0,1',
              { fr: 'le dixième', es: 'la décima parte' },
            ],
            ['25 %', '1/4', '0,25', { fr: 'le quart', es: 'la cuarta parte' }],
            ['50 %', '1/2', '0,5', { fr: 'la moitié', es: 'la mitad' }],
            [
              '75 %',
              '3/4',
              '0,75',
              { fr: 'les trois quarts', es: 'las tres cuartas partes' },
            ],
            ['100 %', '1', '1', { fr: 'le tout', es: 'el todo' }],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Colorie un pourcentage',
            es: 'Colorea un porcentaje',
          },
          lab: { id: 'decimal-grid', mode: 'pourcentage' },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Dire une proportion en pourcentage',
            es: 'Decir una proporción en porcentaje',
          },
          body: {
            fr: 'Dans une classe de 25 élèves, 10 viennent à vélo. 10 sur 25, c’est autant que 40 sur 100 : on multiplie les deux nombres par 4. Donc **40 %** des élèves viennent à vélo.',
            es: 'En una clase de 25 estudiantes, 10 llegan en bicicleta. 10 de 25 es lo mismo que 40 de 100: se multiplican los dos números por 4. Entonces el **40 %** de los estudiantes llega en bicicleta.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-proportion',
            kind: 'choice',
            prompt: {
              fr: 'Dans un sachet de 50 bonbons, 20 sont à la fraise. Quel pourcentage des bonbons est à la fraise ?',
              es: 'En una bolsa de 50 dulces, 20 son de fresa. ¿Qué porcentaje de los dulces es de fresa?',
            },
            options: [
              { id: 'a', text: '40 %' },
              { id: 'b', text: '20 %' },
              { id: 'c', text: '30 %' },
              { id: 'd', text: '70 %' },
            ],
            answer: 'a',
            hint: {
              fr: 'Combien y en aurait-il sur 100 bonbons ?',
              es: '¿Cuántos habría en 100 dulces?',
            },
            explanation: {
              fr: '20 sur 50, c’est autant que 40 sur 100 : on double les deux nombres. Donc 40 %. Le nombre 20 est un nombre de bonbons, pas un pourcentage.',
              es: '20 de 50 es lo mismo que 40 de 100: se duplican los dos números. Entonces 40 %. El número 20 es una cantidad de dulces, no un porcentaje.',
            },
          },
        },
      ],
    },
    {
      id: 'appliquer-un-pourcentage',
      title: {
        fr: 'Prendre un pourcentage d’une quantité',
        es: 'Tomar un porcentaje de una cantidad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La bibliothèque de l’école possède 300 livres, et 20 % sont des bandes dessinées. Prendre 20 % de 300, c’est prendre 20 livres dans chaque centaine. Il y a 3 centaines : 3 × 20 = 60 bandes dessinées.\n\nAvec une fraction : 20 % de 300 = 20/100 × 300 = **60**. Tu retrouves la fraction d’une quantité.',
            es: 'La biblioteca de la escuela tiene 300 libros, y el 20 % son historietas. Tomar el 20 % de 300 es tomar 20 libros de cada centena. Hay 3 centenas: 3 × 20 = 60 historietas.\n\nCon una fracción: 20 % de 300 = 20/100 × 300 = **60**. Vuelves a encontrar la fracción de una cantidad.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Des raccourcis de tête', es: 'Atajos de cabeza' },
          body: {
            fr: 'Pour 50 %, divise par 2. Pour 25 %, divise par 4. Pour 10 %, divise par 10.\n\nPour 20 %, prends 10 % et double. Pour 5 %, prends 10 % et coupe en deux. Pour 75 %, ajoute la moitié et le quart.',
            es: 'Para el 50 %, divide entre 2. Para el 25 %, divide entre 4. Para el 10 %, divide entre 10.\n\nPara el 20 %, toma el 10 % y duplícalo. Para el 5 %, toma el 10 % y pártelo en dos. Para el 75 %, suma la mitad y la cuarta parte.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une réduction de 25 % sur un sac à 40 €',
            es: 'Un descuento del 25 % en un bolso de 40 €',
          },
          steps: [
            {
              text: {
                fr: '25 %, c’est le quart. Le quart de 40 € : 40 ÷ 4 = 10 €. C’est le montant de la réduction.',
                es: 'El 25 % es la cuarta parte. La cuarta parte de 40 €: 40 ÷ 4 = 10 €. Es el monto del descuento.',
              },
              visual: { kind: 'grid', rows: 10, cols: 10, filled: 25 },
            },
            {
              text: {
                fr: 'La réduction s’enlève du prix : 40 − 10 = **30 €**.',
                es: 'El descuento se quita del precio: 40 − 10 = **30 €**.',
              },
            },
            {
              text: {
                fr: 'Contrôle : il reste 75 % du prix, et les trois quarts de 40 € font bien 30 €.',
                es: 'Control: queda el 75 % del precio, y las tres cuartas partes de 40 € son 30 €.',
              },
              visual: { kind: 'grid', rows: 10, cols: 10, filled: 75 },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Applique un pourcentage',
            es: 'Aplica un porcentaje',
          },
          lab: { id: 'proportion', scenario: 'pourcentage' },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le pourcentage et le résultat sont deux nombres différents',
            es: 'El porcentaje y el resultado son dos números distintos',
          },
          body: {
            fr: '« 25 % de réduction » ne veut pas dire « 25 € de moins ». Le pourcentage dit quelle part prendre. Le résultat dépend de la quantité de départ : 25 % de 40 €, c’est 10 € ; 25 % de 200 €, c’est 50 €.',
            es: '«25 % de descuento» no quiere decir «25 € menos». El porcentaje dice qué parte tomar. El resultado depende de la cantidad inicial: el 25 % de 40 € son 10 €; el 25 % de 200 € son 50 €.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-dix-pour-cent',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Calcule 10 % de 250 g.',
              es: 'Calcula el 10 % de 250 g.',
            },
            answers: ['25'],
            suffix: 'g',
            hint: {
              fr: '10 %, c’est un dixième.',
              es: 'El 10 % es un décimo.',
            },
            explanation: {
              fr: '10 % de 250 g, c’est 250 ÷ 10 = 25 g.',
              es: 'El 10 % de 250 g es 250 ÷ 10 = 25 g.',
            },
          },
        },
      ],
    },
    {
      id: 'echelle',
      title: {
        fr: 'Lire l’échelle d’un plan',
        es: 'Leer la escala de un plano',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur le plan de son quartier, Valentina lit : « 1 cm représente 100 m ». C’est l’**échelle** du plan. Les distances du plan sont proportionnelles aux distances réelles. Ainsi, 2 cm sur le plan représentent 200 m, et 5 cm représentent 500 m.',
            es: 'En el plano de su barrio, Valentina lee: «1 cm representa 100 m». Es la **escala** del plano (*échelle*). Las distancias del plano son proporcionales a las distancias reales. Así, 2 cm en el plano representan 200 m, y 5 cm representan 500 m.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Du plan à la réalité : on multiplie par 100',
            es: 'Del plano a la realidad: se multiplica por 100',
          },
          headers: [
            { fr: 'Sur le plan (cm)', es: 'En el plano (cm)' },
            '1',
            '2',
            '5',
            '0,5',
          ],
          rows: [
            [
              { fr: 'En réalité (m)', es: 'En la realidad (m)' },
              '100',
              '200',
              '500',
              '50',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'L’échelle écrite 1/10 000',
            es: 'La escala escrita 1/10 000',
          },
          body: {
            fr: '100 m, c’est 10 000 cm. L’échelle « 1 cm pour 100 m » s’écrit aussi 1/10 000 : les distances réelles sont 10 000 fois plus grandes que celles du plan. Avec cette écriture, les deux distances sont dans la même unité.',
            es: '100 m son 10 000 cm. La escala «1 cm por 100 m» también se escribe 1/10 000: las distancias reales son 10 000 veces más grandes que las del plano. Con esta escritura, las dos distancias están en la misma unidad.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Mesure sur le plan, trouve la distance réelle',
            es: 'Mide en el plano y encuentra la distancia real',
          },
          lab: { id: 'proportion', scenario: 'echelle' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-carte',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Sur une carte, 1 cm représente 5 km. Deux villes sont séparées de 7 cm sur la carte. Quelle distance les sépare en réalité ?',
              es: 'En un mapa, 1 cm representa 5 km. Dos ciudades están separadas por 7 cm en el mapa. ¿Qué distancia las separa en la realidad?',
            },
            answers: ['35'],
            suffix: 'km',
            hint: {
              fr: 'Chaque centimètre de la carte vaut 5 km.',
              es: 'Cada centímetro del mapa vale 5 km.',
            },
            explanation: {
              fr: '7 cm sur la carte représentent 7 × 5 = 35 km.',
              es: '7 cm en el mapa representan 7 × 5 = 35 km.',
            },
          },
        },
      ],
    },
    {
      id: 'vitesse-constante',
      title: {
        fr: 'Rouler à vitesse constante',
        es: 'Avanzar a velocidad constante',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un bus roule sur une longue route droite, toujours à la même allure : il parcourt 60 km chaque heure. Il roule à la **vitesse constante** de 60 km/h, qu’on lit « 60 kilomètres par heure ».\n\nEn 2 heures, il parcourt 120 km. En une demi-heure, il parcourt 30 km. La distance parcourue est proportionnelle à la durée du trajet.',
            es: 'Un bus avanza por una larga carretera recta, siempre al mismo ritmo: recorre 60 km cada hora. Va a la **velocidad constante** (*vitesse constante*) de 60 km/h, que se lee «60 kilómetros por hora».\n\nEn 2 horas recorre 120 km. En media hora recorre 30 km. La distancia recorrida es proporcional a la duración del viaje.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un bus à 60 km/h',
            es: 'Un bus a 60 km/h',
          },
          headers: [
            { fr: 'Durée (h)', es: 'Duración (h)' },
            '0,5',
            '1',
            '2',
            '3',
          ],
          rows: [
            [
              { fr: 'Distance (km)', es: 'Distancia (km)' },
              '30',
              '60',
              '120',
              '180',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Seulement si la vitesse ne change pas',
            es: 'Solo si la velocidad no cambia',
          },
          body: {
            fr: 'Un vrai bus ralentit, s’arrête et repart : sa vitesse change. Le tableau de proportionnalité sert quand l’énoncé dit que la vitesse reste la même pendant tout le trajet.\n\nPense aussi aux unités : avec des km/h, la durée se compte en heures. 30 minutes, c’est 0,5 h.\n\nEn 6e, l’énoncé te donne la vitesse. Calculer une vitesse à partir d’une distance et d’une durée viendra au cycle 4.',
            es: 'Un bus de verdad frena, se detiene y vuelve a arrancar: su velocidad cambia. La tabla de proporcionalidad sirve cuando el enunciado dice que la velocidad sigue igual durante todo el viaje.\n\nPiensa también en las unidades: con km/h, la duración se cuenta en horas. 30 minutos son 0,5 h.\n\nEn 6e, el enunciado te da la velocidad. Calcular una velocidad a partir de una distancia y una duración llegará en el *cycle 4* (de 5e a 3e).',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Distance et durée à vitesse constante',
            es: 'Distancia y duración a velocidad constante',
          },
          lab: { id: 'proportion', scenario: 'vitesse' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cycliste',
            kind: 'choice',
            prompt: {
              fr: 'Une cycliste roule à 15 km/h, à vitesse constante. Quelle distance parcourt-elle en 20 minutes ?',
              es: 'Una ciclista va a 15 km/h, a velocidad constante. ¿Qué distancia recorre en 20 minutos?',
            },
            options: [
              { id: 'a', text: '5 km' },
              { id: 'b', text: '300 km' },
              { id: 'c', text: '7,5 km' },
              { id: 'd', text: '3 km' },
            ],
            answer: 'a',
            hint: {
              fr: '20 minutes, quelle fraction d’une heure est-ce ?',
              es: '20 minutos, ¿qué fracción de una hora son?',
            },
            explanation: {
              fr: 'En 60 minutes, elle parcourt 15 km. 20 minutes, c’est le tiers de 60 minutes : 15 ÷ 3 = 5 km. Calculer 15 × 20 mélange les heures et les minutes.',
              es: 'En 60 minutos recorre 15 km. 20 minutos son la tercera parte de 60 minutos: 15 ÷ 3 = 5 km. Calcular 15 × 20 mezcla las horas y los minutos.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Deux grandeurs sont **proportionnelles** quand on passe de l’une à l’autre en multipliant toujours par le même nombre : le coefficient de proportionnalité.',
      es: 'Dos magnitudes son **proporcionales** cuando se pasa de una a otra multiplicando siempre por el mismo número: el coeficiente de proporcionalidad.',
    },
    {
      fr: 'Dans un tableau de proportionnalité, on peut **multiplier** une colonne, **additionner** deux colonnes ou **passer par l’unité**.',
      es: 'En una tabla de proporcionalidad se puede **multiplicar** una columna, **sumar** dos columnas o **pasar por la unidad**.',
    },
    {
      fr: 'Un **pourcentage** est une fraction sur 100 : 25 % = 25/100 = 0,25, c’est-à-dire le quart.',
      es: 'Un **porcentaje** es una fracción sobre 100: 25 % = 25/100 = 0,25, es decir, la cuarta parte.',
    },
    {
      fr: 'Prendre 20 % de 300, c’est calculer 20/100 × 300 = 60. Pour 10 %, on divise par 10 ; pour 50 %, par 2 ; pour 25 %, par 4.',
      es: 'Tomar el 20 % de 300 es calcular 20/100 × 300 = 60. Para el 10 % se divide entre 10; para el 50 %, entre 2; para el 25 %, entre 4.',
    },
    {
      fr: 'L’**échelle** d’un plan et la **vitesse constante** sont deux situations de proportionnalité.',
      es: 'La **escala** de un plano y la **velocidad constante** son dos situaciones de proporcionalidad.',
    },
  ],
  terms: [
    {
      term: { fr: 'proportionnel', es: 'proportionnel (proporcional)' },
      definition: {
        fr: 'Qui s’obtient en multipliant toujours par le même nombre. Le prix est proportionnel à la masse quand chaque kilogramme coûte pareil.',
        es: 'Que se obtiene multiplicando siempre por el mismo número. El precio es proporcional a la masa cuando cada kilogramo cuesta lo mismo.',
      },
    },
    {
      term: {
        fr: 'tableau de proportionnalité',
        es: 'tableau de proportionnalité (tabla de proporcionalidad)',
      },
      definition: {
        fr: 'Un tableau à deux lignes où l’on passe d’une ligne à l’autre en multipliant par le même nombre.',
        es: 'Una tabla de dos filas en la que se pasa de una fila a la otra multiplicando por el mismo número.',
      },
    },
    {
      term: {
        fr: 'coefficient de proportionnalité',
        es: 'coefficient de proportionnalité (coeficiente de proporcionalidad)',
      },
      definition: {
        fr: 'Le nombre par lequel on multiplie une grandeur pour obtenir l’autre.',
        es: 'El número por el que se multiplica una magnitud para obtener la otra.',
      },
    },
    {
      term: {
        fr: 'passage par l’unité',
        es: 'passage par l’unité (paso por la unidad)',
      },
      definition: {
        fr: 'Chercher d’abord la valeur pour 1 (un objet, un kilogramme, une heure), puis multiplier.',
        es: 'Buscar primero el valor para 1 (un objeto, un kilogramo, una hora) y luego multiplicar.',
      },
    },
    {
      term: { fr: 'pourcentage', es: 'pourcentage (porcentaje)' },
      definition: {
        fr: 'Une proportion écrite sur 100. 30 % veut dire 30 pour 100.',
        es: 'Una proporción escrita sobre 100. 30 % quiere decir 30 por cada 100.',
      },
    },
    {
      term: { fr: 'échelle', es: 'échelle (escala)' },
      definition: {
        fr: 'Ce qui dit comment passer d’une distance sur un plan à la distance réelle.',
        es: 'Lo que dice cómo pasar de una distancia en un plano a la distancia real.',
      },
    },
    {
      term: {
        fr: 'vitesse constante',
        es: 'vitesse constante (velocidad constante)',
      },
      definition: {
        fr: 'Une vitesse qui ne change pas : on parcourt la même distance pendant chaque heure.',
        es: 'Una velocidad que no cambia: se recorre la misma distancia en cada hora.',
      },
    },
  ],
  practice: [
    {
      id: 'reconnaitre-situations',
      kind: 'classify',
      prompt: {
        fr: 'Les deux grandeurs sont-elles proportionnelles ?',
        es: '¿Las dos magnitudes son proporcionales?',
      },
      categories: [
        { id: 'oui', label: { fr: 'Proportionnelles', es: 'Proporcionales' } },
        {
          id: 'non',
          label: { fr: 'Pas proportionnelles', es: 'No proporcionales' },
        },
      ],
      items: [
        {
          id: 's1',
          text: {
            fr: 'Le nombre de litres d’essence et le prix payé',
            es: 'El número de litros de gasolina y el precio pagado',
          },
          category: 'oui',
        },
        {
          id: 's2',
          text: {
            fr: 'L’âge d’une personne et sa taille',
            es: 'La edad de una persona y su estatura',
          },
          category: 'non',
        },
        {
          id: 's3',
          text: {
            fr: 'Le côté d’un carré et son périmètre',
            es: 'El lado de un cuadrado y su perímetro',
          },
          category: 'oui',
        },
        {
          id: 's4',
          text: {
            fr: 'Le côté d’un carré et son aire',
            es: 'El lado de un cuadrado y su área',
          },
          category: 'non',
        },
        {
          id: 's5',
          text: {
            fr: 'La durée d’un trajet à vitesse constante et la distance parcourue',
            es: 'La duración de un viaje a velocidad constante y la distancia recorrida',
          },
          category: 'oui',
        },
        {
          id: 's6',
          text: {
            fr: 'Une entrée à 5 pièces plus 2 pièces par manège : le nombre de manèges et le prix',
            es: 'Una entrada de 5 monedas más 2 monedas por juego: el número de juegos y el precio',
          },
          category: 'non',
        },
      ],
      hint: {
        fr: 'Essaie avec deux valeurs. Si la première double, la seconde double-t-elle aussi ?',
        es: 'Prueba con dos valores. Si la primera se duplica, ¿la segunda también?',
      },
      explanation: {
        fr: 'Le prix de l’essence, le périmètre du carré (4 fois le côté) et la distance à vitesse constante s’obtiennent en multipliant par un même nombre. Un carré de côté 2 a une aire de 4, un carré de côté 4 a une aire de 16 : l’aire ne double pas. Avec une entrée fixe, 1 manège coûte 7 pièces et 2 manèges 9 pièces.',
        es: 'El precio de la gasolina, el perímetro del cuadrado (4 veces el lado) y la distancia a velocidad constante se obtienen multiplicando por un mismo número. Un cuadrado de lado 2 tiene un área de 4, y uno de lado 4 tiene un área de 16: el área no se duplica. Con una entrada fija, 1 juego cuesta 7 monedas y 2 juegos 9 monedas.',
      },
    },
    {
      id: 'tableau-ou-pas',
      kind: 'truefalse',
      prompt: {
        fr: 'Ce tableau est un tableau de proportionnalité.',
        es: 'Esta tabla es una tabla de proporcionalidad.',
      },
      visual: {
        kind: 'table',
        headers: [{ fr: 'Paquets', es: 'Paquetes' }, '2', '4', '6'],
        rows: [[{ fr: 'Prix (€)', es: 'Precio (€)' }, '5', '10', '16']],
      },
      answer: false,
      hint: {
        fr: 'Cherche le prix d’un paquet dans chaque colonne.',
        es: 'Busca el precio de un paquete en cada columna.',
      },
      explanation: {
        fr: 'Faux. Dans les deux premières colonnes, un paquet coûte 2,50 €. Dans la troisième, 6 paquets devraient coûter 6 × 2,50 = 15 €, pas 16 €.',
        es: 'Falso. En las dos primeras columnas, un paquete cuesta 2,50 €. En la tercera, 6 paquetes deberían costar 6 × 2,50 = 15 €, no 16 €.',
      },
    },
    {
      id: 'retour-unite',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '5 kg d’oranges coûtent 8 €. Combien coûtent 7 kg ?',
        es: '5 kg de naranjas cuestan 8 €. ¿Cuánto cuestan 7 kg?',
      },
      answers: ['11,20', '11,2'],
      suffix: '€',
      hint: {
        fr: 'Cherche d’abord le prix d’un kilogramme.',
        es: 'Busca primero el precio de un kilogramo.',
      },
      explanation: {
        fr: 'Un kilogramme coûte 8 ÷ 5 = 1,60 €. Pour 7 kg : 7 × 1,60 = 11,20 €.',
        es: 'Un kilogramo cuesta 8 ÷ 5 = 1,60 €. Por 7 kg: 7 × 1,60 = 11,20 €.',
      },
    },
    {
      id: 'completer-tableau',
      kind: 'cloze',
      prompt: {
        fr: 'L’aire peinte est proportionnelle à la quantité de peinture. Complète.',
        es: 'El área pintada es proporcional a la cantidad de pintura. Completa.',
      },
      text: {
        fr: 'Avec 2 L de peinture, on couvre 14 m². Avec 6 L : {1} m². Avec 1 L : {2} m². Avec 7 L : {3} m².',
        es: 'Con 2 L de pintura se cubren 14 m². Con 6 L: {1} m². Con 1 L: {2} m². Con 7 L: {3} m².',
      },
      gaps: [
        { id: '1', options: ['18', '42', '84'], answer: 1 },
        { id: '2', options: ['7', '12', '28'], answer: 0 },
        { id: '3', options: ['49', '56', '19'], answer: 0 },
      ],
      hint: {
        fr: '6 L, c’est 3 fois 2 L. 7 L, c’est 6 L plus 1 L.',
        es: '6 L son 3 veces 2 L. 7 L son 6 L más 1 L.',
      },
      explanation: {
        fr: '6 L, c’est 3 fois 2 L : 3 × 14 = 42 m². 1 L, c’est la moitié de 2 L : 7 m². 7 L, c’est 6 L + 1 L : 42 + 7 = 49 m². Ajouter 4 à 14 parce qu’on ajoute 4 L ne marche pas.',
        es: '6 L son 3 veces 2 L: 3 × 14 = 42 m². 1 L es la mitad de 2 L: 7 m². 7 L son 6 L + 1 L: 42 + 7 = 49 m². Sumar 4 a 14 porque se agregan 4 L no funciona.',
      },
    },
    {
      id: 'trouver-le-coefficient',
      kind: 'choice',
      prompt: {
        fr: 'Par quel nombre multiplie-t-on la première ligne pour obtenir la deuxième ?',
        es: '¿Por qué número se multiplica la primera fila para obtener la segunda?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Tours de pédalier', es: 'Vueltas de pedal' },
          '2',
          '5',
          '10',
        ],
        rows: [[{ fr: 'Distance (m)', es: 'Distancia (m)' }, '12', '30', '60']],
      },
      options: [
        { id: 'a', text: '6' },
        { id: 'b', text: '10' },
        { id: 'c', text: '2,5' },
        { id: 'd', text: '12' },
      ],
      answer: 'a',
      hint: {
        fr: 'Regarde une colonne : par combien faut-il multiplier 2 pour obtenir 12 ? Vérifie avec les autres colonnes.',
        es: 'Mira una columna: ¿por cuánto hay que multiplicar 2 para obtener 12? Comprueba con las otras columnas.',
      },
      explanation: {
        fr: '2 × 6 = 12, 5 × 6 = 30 et 10 × 6 = 60. Le coefficient de proportionnalité est 6 : le vélo avance de 6 m à chaque tour de pédalier.',
        es: '2 × 6 = 12, 5 × 6 = 30 y 10 × 6 = 60. El coeficiente de proporcionalidad es 6: la bicicleta avanza 6 m con cada vuelta de pedal.',
      },
    },
    {
      id: 'pourcentage-fraction',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque pourcentage à la part qu’il désigne.',
        es: 'Une cada porcentaje con la parte que designa.',
      },
      pairs: [
        {
          id: 'p1',
          left: '50 %',
          right: { fr: 'la moitié', es: 'la mitad' },
        },
        {
          id: 'p2',
          left: '25 %',
          right: { fr: 'le quart', es: 'la cuarta parte' },
        },
        {
          id: 'p3',
          left: '10 %',
          right: { fr: 'le dixième', es: 'la décima parte' },
        },
        {
          id: 'p4',
          left: '75 %',
          right: { fr: 'les trois quarts', es: 'las tres cuartas partes' },
        },
        {
          id: 'p5',
          left: '100 %',
          right: { fr: 'le tout', es: 'el todo' },
        },
      ],
      hint: {
        fr: 'Écris chaque pourcentage comme une fraction sur 100, puis simplifie.',
        es: 'Escribe cada porcentaje como una fracción sobre 100 y luego simplifica.',
      },
      explanation: {
        fr: '50/100 = 1/2, 25/100 = 1/4, 10/100 = 1/10, 75/100 = 3/4 et 100/100 = 1.',
        es: '50/100 = 1/2, 25/100 = 1/4, 10/100 = 1/10, 75/100 = 3/4 y 100/100 = 1.',
      },
    },
    {
      id: 'pourcentage-grille',
      kind: 'choice',
      prompt: {
        fr: 'Quel pourcentage du grand carré est colorié ?',
        es: '¿Qué porcentaje del cuadrado grande está coloreado?',
      },
      visual: { kind: 'grid', rows: 10, cols: 10, filled: 35 },
      options: [
        { id: 'a', text: '35 %' },
        { id: 'b', text: '65 %' },
        { id: 'c', text: '3,5 %' },
        { id: 'd', text: '0,35 %' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le grand carré compte 100 cases. Compte les cases coloriées.',
        es: 'El cuadrado grande tiene 100 casillas. Cuenta las casillas coloreadas.',
      },
      explanation: {
        fr: '35 cases sur 100 sont coloriées : 35 %. Les 65 % sont la partie blanche. En écriture décimale, 35 % = 0,35.',
        es: '35 casillas de 100 están coloreadas: 35 %. El 65 % es la parte blanca. En escritura decimal, 35 % = 0,35.',
      },
    },
    {
      id: 'quart-de-80',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule 25 % de 80.',
        es: 'Calcula el 25 % de 80.',
      },
      answers: ['20'],
      hint: {
        fr: '25 %, c’est quelle fraction ?',
        es: 'El 25 %, ¿qué fracción es?',
      },
      explanation: {
        fr: '25 %, c’est le quart : 80 ÷ 4 = 20.',
        es: 'El 25 % es la cuarta parte: 80 ÷ 4 = 20.',
      },
    },
    {
      id: 'ranger-pourcentages',
      kind: 'order',
      prompt: {
        fr: 'Calcule chaque quantité de tête, puis range-les de la plus petite à la plus grande.',
        es: 'Calcula cada cantidad de cabeza y luego ordénalas de la menor a la mayor.',
      },
      items: [
        { id: 'a', text: '10 % de 90' },
        { id: 'b', text: '25 % de 60' },
        { id: 'c', text: '50 % de 40' },
        { id: 'd', text: '75 % de 40' },
      ],
      hint: {
        fr: 'Divise par 10, par 4 ou par 2 selon le pourcentage.',
        es: 'Divide entre 10, entre 4 o entre 2 según el porcentaje.',
      },
      explanation: {
        fr: '10 % de 90 = 9. 25 % de 60 = 15. 50 % de 40 = 20. 75 % de 40 = 30. L’ordre est 9 < 15 < 20 < 30.',
        es: '10 % de 90 = 9. 25 % de 60 = 15. 50 % de 40 = 20. 75 % de 40 = 30. El orden es 9 < 15 < 20 < 30.',
      },
    },
    {
      id: 'echelle-plan',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Sur le plan d’une école, 1 cm représente 4 m. La cour mesure 6,5 cm de long sur le plan. Quelle est sa longueur réelle ?',
        es: 'En el plano de una escuela, 1 cm representa 4 m. El patio mide 6,5 cm de largo en el plano. ¿Cuál es su longitud real?',
      },
      answers: ['26'],
      suffix: 'm',
      hint: {
        fr: 'Chaque centimètre du plan vaut 4 m.',
        es: 'Cada centímetro del plano vale 4 m.',
      },
      explanation: {
        fr: '6,5 × 4 = 26. La cour mesure 26 m de long.',
        es: '6,5 × 4 = 26. El patio mide 26 m de largo.',
      },
    },
    {
      id: 'probleme-train',
      kind: 'choice',
      prompt: {
        fr: 'Un train roule à la vitesse constante de 120 km/h. Combien de temps met-il pour parcourir 300 km ?',
        es: 'Un tren va a la velocidad constante de 120 km/h. ¿Cuánto tarda en recorrer 300 km?',
      },
      options: [
        { id: 'a', text: '2 h 30 min' },
        { id: 'b', text: '2 h 50 min' },
        { id: 'c', text: '2 h 05 min' },
        { id: 'd', text: '3 h' },
      ],
      answer: 'a',
      hint: {
        fr: 'Quelle distance parcourt-il en 2 h ? Que reste-t-il à parcourir ?',
        es: '¿Qué distancia recorre en 2 h? ¿Cuánto le falta por recorrer?',
      },
      explanation: {
        fr: 'En 2 h, le train parcourt 240 km. Il reste 60 km, la moitié de 120 km : une demi-heure. Il met 2 h 30 min. Le nombre 2,5 h ne se lit pas « 2 h 50 min ».',
        es: 'En 2 h, el tren recorre 240 km. Faltan 60 km, la mitad de 120 km: media hora. Tarda 2 h 30 min. El número 2,5 h no se lee «2 h 50 min».',
      },
    },
    {
      id: 'probleme-velo',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un vélo coûte 180 €. Pendant une semaine, le magasin baisse son prix de 10 %. Quel est le nouveau prix ?',
        es: 'Una bicicleta cuesta 180 €. Durante una semana, la tienda baja su precio un 10 %. ¿Cuál es el nuevo precio?',
      },
      answers: ['162'],
      suffix: '€',
      hint: {
        fr: 'Calcule d’abord le montant de la baisse, puis enlève-le du prix.',
        es: 'Calcula primero el monto de la rebaja y luego quítalo del precio.',
      },
      explanation: {
        fr: '10 % de 180 €, c’est 180 ÷ 10 = 18 €. Le nouveau prix est 180 − 18 = 162 €.',
        es: 'El 10 % de 180 € es 180 ÷ 10 = 18 €. El nuevo precio es 180 − 18 = 162 €.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-reconnaitre',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle situation les deux grandeurs ne sont-elles pas proportionnelles ?',
        es: '¿En qué situación las dos magnitudes no son proporcionales?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le poids d’un chat et son âge',
            es: 'El peso de un gato y su edad',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Le nombre de pains, tous au même prix, et le prix payé',
            es: 'El número de panes, todos al mismo precio, y el precio pagado',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'La durée d’un trajet à vitesse constante et la distance parcourue',
            es: 'La duración de un viaje a velocidad constante y la distancia recorrida',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Le nombre de vélos et le nombre de roues',
            es: 'El número de bicicletas y el número de ruedas',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Un chat de 2 ans ne pèse pas le double d’un chat de 1 an. Dans les trois autres situations, on multiplie toujours par le même nombre : le prix d’un pain, la vitesse, 2 roues par vélo.',
        es: 'Un gato de 2 años no pesa el doble que un gato de 1 año. En las otras tres situaciones se multiplica siempre por el mismo número: el precio de un pan, la velocidad, 2 ruedas por bicicleta.',
      },
    },
    {
      id: 'quiz-cahiers',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '4 cahiers identiques coûtent 6 €. Combien coûtent 10 cahiers ?',
        es: '4 cuadernos idénticos cuestan 6 €. ¿Cuánto cuestan 10 cuadernos?',
      },
      answers: ['15'],
      suffix: '€',
      explanation: {
        fr: 'Un cahier coûte 6 ÷ 4 = 1,50 €. Dix cahiers coûtent 10 × 1,50 = 15 €.',
        es: 'Un cuaderno cuesta 6 ÷ 4 = 1,50 €. Diez cuadernos cuestan 10 × 1,50 = 15 €.',
      },
    },
    {
      id: 'quiz-recette',
      kind: 'cloze',
      prompt: {
        fr: 'La masse de sucre est proportionnelle au nombre d’œufs. Complète.',
        es: 'La masa de azúcar es proporcional al número de huevos. Completa.',
      },
      text: {
        fr: 'Pour 3 œufs, il faut 150 g de sucre. Pour 9 œufs : {1} g. Pour 1 œuf : {2} g. Pour 4 œufs : {3} g.',
        es: 'Para 3 huevos hacen falta 150 g de azúcar. Para 9 huevos: {1} g. Para 1 huevo: {2} g. Para 4 huevos: {3} g.',
      },
      gaps: [
        { id: '1', options: ['156', '450', '300'], answer: 1 },
        { id: '2', options: ['50', '147', '75'], answer: 0 },
        { id: '3', options: ['200', '151', '600'], answer: 0 },
      ],
      explanation: {
        fr: '9 œufs, c’est 3 fois 3 œufs : 3 × 150 = 450 g. Pour 1 œuf : 150 ÷ 3 = 50 g. Pour 4 œufs : 150 + 50 = 200 g.',
        es: '9 huevos son 3 veces 3 huevos: 3 × 150 = 450 g. Para 1 huevo: 150 ÷ 3 = 50 g. Para 4 huevos: 150 + 50 = 200 g.',
      },
    },
    {
      id: 'quiz-coefficient',
      kind: 'choice',
      prompt: {
        fr: 'Dans un tableau de proportionnalité, 5 cahiers correspondent à 20 pièces. Par quel nombre multiplie-t-on le nombre de cahiers pour obtenir le prix ?',
        es: 'En una tabla de proporcionalidad, a 5 cuadernos les corresponden 20 monedas. ¿Por qué número se multiplica el número de cuadernos para obtener el precio?',
      },
      options: [
        { id: 'a', text: '4' },
        { id: 'b', text: '15' },
        { id: 'c', text: '100' },
        { id: 'd', text: '25' },
      ],
      answer: 'a',
      explanation: {
        fr: '5 × 4 = 20. Le coefficient de proportionnalité est 4 : c’est le prix d’un cahier. Le nombre 15 est la différence 20 − 5, qui ne sert pas ici.',
        es: '5 × 4 = 20. El coeficiente de proporcionalidad es 4: es el precio de un cuaderno. El número 15 es la diferencia 20 − 5, que aquí no sirve.',
      },
    },
    {
      id: 'quiz-sens',
      kind: 'choice',
      prompt: {
        fr: 'Que veut dire « 30 % des élèves mangent à la cantine » ?',
        es: '¿Qué quiere decir «el 30 % de los estudiantes come en el comedor»?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Sur 100 élèves, 30 mangent à la cantine.',
            es: 'De cada 100 estudiantes, 30 comen en el comedor.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Il y a 30 élèves à la cantine.',
            es: 'Hay 30 estudiantes en el comedor.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Un élève sur 30 mange à la cantine.',
            es: 'Uno de cada 30 estudiantes come en el comedor.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: '30 % veut dire 30 pour 100. Le nombre réel d’élèves dépend de la taille de l’école : 60 dans une école de 200 élèves, 150 dans une école de 500.',
        es: '30 % quiere decir 30 por cada 100. El número real de estudiantes depende del tamaño de la escuela: 60 en una escuela de 200 estudiantes, 150 en una de 500.',
      },
    },
    {
      id: 'quiz-trois-quarts',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule 75 % de 60.',
        es: 'Calcula el 75 % de 60.',
      },
      answers: ['45'],
      explanation: {
        fr: '75 %, c’est les trois quarts. Le quart de 60 est 15, et 3 × 15 = 45. On peut aussi ajouter la moitié et le quart : 30 + 15.',
        es: 'El 75 % son las tres cuartas partes. La cuarta parte de 60 es 15, y 3 × 15 = 45. También se puede sumar la mitad y la cuarta parte: 30 + 15.',
      },
    },
    {
      id: 'quiz-carte',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Sur une carte, 1 cm représente 20 km. Quelle distance réelle représentent 3,5 cm ?',
        es: 'En un mapa, 1 cm representa 20 km. ¿Qué distancia real representan 3,5 cm?',
      },
      answers: ['70'],
      suffix: 'km',
      explanation: {
        fr: '3,5 × 20 = 70. Les 3,5 cm de la carte représentent 70 km.',
        es: '3,5 × 20 = 70. Los 3,5 cm del mapa representan 70 km.',
      },
    },
    {
      id: 'quiz-voiture',
      kind: 'choice',
      prompt: {
        fr: 'Une voiture roule à 80 km/h, à vitesse constante. Quelle distance parcourt-elle en 1 h 30 min ?',
        es: 'Un carro va a 80 km/h, a velocidad constante. ¿Qué distancia recorre en 1 h 30 min?',
      },
      options: [
        { id: 'a', text: '120 km' },
        { id: 'b', text: '104 km' },
        { id: 'c', text: '110 km' },
        { id: 'd', text: '160 km' },
      ],
      answer: 'a',
      explanation: {
        fr: 'En 1 h, elle parcourt 80 km. En 30 min, la moitié : 40 km. En tout, 80 + 40 = 120 km. Le calcul 80 × 1,30 est faux, car 1 h 30 min vaut 1,5 h.',
        es: 'En 1 h recorre 80 km. En 30 min, la mitad: 40 km. En total, 80 + 40 = 120 km. El cálculo 80 × 1,30 es incorrecto, porque 1 h 30 min vale 1,5 h.',
      },
    },
  ],
  flashcards: [
    {
      id: 'definition-proportionnel',
      front: {
        fr: 'Quand dit-on que deux grandeurs sont proportionnelles ?',
        es: '¿Cuándo se dice que dos magnitudes son proporcionales?',
      },
      back: {
        fr: 'Quand on passe de l’une à l’autre en multipliant toujours par le même nombre.',
        es: 'Cuando se pasa de una a otra multiplicando siempre por el mismo número.',
      },
    },
    {
      id: 'coefficient',
      front: {
        fr: 'Qu’est-ce que le coefficient de proportionnalité ?',
        es: '¿Qué es el coeficiente de proporcionalidad?',
      },
      back: {
        fr: 'Le nombre par lequel on multiplie une grandeur pour obtenir l’autre.',
        es: 'El número por el que se multiplica una magnitud para obtener la otra.',
      },
    },
    {
      id: 'sens-pourcentage',
      front: {
        fr: 'Que veut dire 25 % ?',
        es: '¿Qué quiere decir 25 %?',
      },
      back: {
        fr: '25 pour 100 : 25/100, soit le quart.',
        es: '25 por cada 100: 25/100, es decir, la cuarta parte.',
      },
    },
    {
      id: 'dix-pour-cent',
      front: {
        fr: 'Comment calcules-tu 10 % d’un nombre ?',
        es: '¿Cómo calculas el 10 % de un número?',
      },
      back: {
        fr: 'Je le divise par 10. 10 % de 250, c’est 25.',
        es: 'Lo divido entre 10. El 10 % de 250 es 25.',
      },
    },
    {
      id: 'vingt-pour-cent',
      front: '20 % de 300 = ?',
      back: {
        fr: '60 : 10 % font 30, et 20 % le double.',
        es: '60: el 10 % son 30, y el 20 % el doble.',
      },
    },
    {
      id: 'echelle',
      front: {
        fr: 'Sur un plan, 1 cm représente 100 m. Que représentent 3 cm ?',
        es: 'En un plano, 1 cm representa 100 m. ¿Qué representan 3 cm?',
      },
      back: '300 m',
    },
    {
      id: 'vitesse',
      front: {
        fr: 'Que veut dire rouler à 60 km/h à vitesse constante ?',
        es: '¿Qué quiere decir ir a 60 km/h a velocidad constante?',
      },
      back: {
        fr: 'Parcourir 60 km pendant chaque heure, donc 30 km en une demi-heure.',
        es: 'Recorrer 60 km en cada hora, es decir, 30 km en media hora.',
      },
    },
  ],
}
