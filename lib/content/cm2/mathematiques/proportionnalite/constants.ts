import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_PROPORTIONNALITE: Lesson = {
  slug: 'proportionnalite',
  title: {
    fr: 'Reconnaître la proportionnalité et s’en servir',
    es: 'Reconocer la proporcionalidad y usarla',
  },
  summary: {
    fr: 'Deux fois plus de mangues, deux fois plus cher. Tu vas reconnaître ces situations, puis calculer une quantité qui manque dans une recette ou un prix.',
    es: 'El doble de mangos, el doble de precio. Vas a reconocer estas situaciones y luego calcular una cantidad que falta en una receta o en un precio.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais dire si une situation est proportionnelle ou non.',
      es: 'Sé decir si una situación es proporcional o no.',
    },
    {
      fr: 'Je sais multiplier ou diviser les deux quantités par le même nombre.',
      es: 'Sé multiplicar o dividir las dos cantidades por el mismo número.',
    },
    {
      fr: 'Je sais trouver une valeur en ajoutant deux valeurs connues.',
      es: 'Sé encontrar un valor sumando dos valores conocidos.',
    },
    {
      fr: 'Je sais passer par l’unité pour résoudre un problème de recette ou de prix.',
      es: 'Sé pasar por la unidad para resolver un problema de receta o de precio.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'reconnaitre',
      title: {
        fr: 'Deux quantités qui changent ensemble',
        es: 'Dos cantidades que cambian juntas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, Amina achète des mangues à 2 € pièce. Pour 2 mangues, elle paie 4 €. Trois mangues lui coûtent 6 €, et dix mangues 20 €.\n\nQuand le nombre de mangues est multiplié par 3, le prix est multiplié par 3 lui aussi. Deux quantités sont **proportionnelles** quand, si l’une est multipliée ou divisée par un nombre, l’autre est multipliée ou divisée par le même nombre.',
            es: 'En el mercado, Amina compra mangos a 2 € cada uno. Por 2 mangos paga 4 €. Tres mangos le cuestan 6 €, y diez mangos, 20 €.\n\nCuando el número de mangos se multiplica por 3, el precio también se multiplica por 3. Dos cantidades son **proporcionales** (*proportionnelles*) cuando, si una se multiplica o se divide por un número, la otra se multiplica o se divide por el mismo número.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le prix des mangues d’Amina',
            es: 'El precio de los mangos de Amina',
          },
          headers: [
            { fr: 'Nombre de mangues', es: 'Número de mangos' },
            '1',
            '2',
            '3',
            '10',
          ],
          rows: [[{ fr: 'Prix (€)', es: 'Precio (€)' }, '2', '4', '6', '20']],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-mangues',
            kind: 'choice',
            prompt: {
              fr: '4 mangues coûtent 8 €. Combien coûtent 12 mangues ?',
              es: '4 mangos cuestan 8 €. ¿Cuánto cuestan 12 mangos?',
            },
            options: [
              { id: 'a', text: '24 €' },
              { id: 'b', text: '16 €' },
              { id: 'c', text: '12 €' },
              { id: 'd', text: '32 €' },
            ],
            answer: 'a',
            hint: {
              fr: 'Par combien multiplie-t-on 4 pour obtenir 12 ?',
              es: '¿Por cuánto se multiplica 4 para obtener 12?',
            },
            explanation: {
              fr: '12 = 4 × 3 : il y a 3 fois plus de mangues. Le prix est aussi multiplié par 3 : 8 € × 3 = 24 €. Ajouter 8 mangues ne fait pas ajouter 8 €.',
              es: '12 = 4 × 3: hay 3 veces más mangos. El precio también se multiplica por 3: 8 € × 3 = 24 €. Agregar 8 mangos no significa agregar 8 €.',
            },
          },
        },
      ],
    },
    {
      id: 'pas-proportionnel',
      title: {
        fr: 'Repérer une situation qui n’est pas proportionnelle',
        es: 'Detectar una situación que no es proporcional',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deux quantités peuvent augmenter ensemble sans être proportionnelles. À 5 ans, Tomás mesurait 1,10 m. À 10 ans, il mesure 1,40 m. Son âge a doublé, mais sa taille n’est pas passée à 2,20 m.\n\nAu guichet du bus, un ticket coûte 2 € et le carnet de 10 tickets coûte 15 €. Dix tickets coûtent moins que 10 fois le prix d’un ticket : le prix n’est pas proportionnel au nombre de tickets.',
            es: 'Dos cantidades pueden aumentar juntas sin ser proporcionales. A los 5 años, Tomás medía 1,10 m. A los 10 años mide 1,40 m. Su edad se duplicó, pero su estatura no pasó a 2,20 m.\n\nEn la taquilla del bus, un boleto cuesta 2 € y el talonario de 10 boletos cuesta 15 €. Diez boletos cuestan menos que 10 veces el precio de uno: el precio no es proporcional al número de boletos.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Au guichet : 2 € le ticket, 15 € le carnet de 10',
            es: 'En la taquilla: 2 € el boleto, 15 € el talonario de 10',
          },
          headers: [
            { fr: 'Nombre de tickets', es: 'Número de boletos' },
            '1',
            '2',
            '10',
          ],
          rows: [[{ fr: 'Prix (€)', es: 'Precio (€)' }, '2', '4', '15']],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Augmenter ensemble ne suffit pas',
            es: 'Aumentar juntas no basta',
          },
          body: {
            fr: 'Si une quantité augmente et l’autre aussi, cela ne prouve rien. Multiplie l’une par un nombre et regarde si l’autre est multipliée par le même nombre.\n\nUn seul cas où cela ne marche pas montre que la situation n’est pas proportionnelle. Ce cas s’appelle un **contre-exemple**.',
            es: 'Si una cantidad aumenta y la otra también, eso no prueba nada. Multiplica una por un número y mira si la otra se multiplica por el mismo número.\n\nUn solo caso en el que no funciona muestra que la situación no es proporcional. Ese caso se llama **contraejemplo**.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ages',
            kind: 'truefalse',
            prompt: {
              fr: 'Ana a 10 ans et son père a 40 ans. Quand Ana aura 20 ans, son père aura 80 ans.',
              es: 'Ana tiene 10 años y su papá tiene 40. Cuando Ana tenga 20 años, su papá tendrá 80.',
            },
            answer: false,
            hint: {
              fr: 'Combien d’années vont passer pour Ana ? Et pour son père ?',
              es: '¿Cuántos años van a pasar para Ana? ¿Y para su papá?',
            },
            explanation: {
              fr: 'Faux. Dix ans passent pour les deux : le père aura 40 + 10 = 50 ans. L’âge du père n’est pas proportionnel à celui d’Ana.',
              es: 'Falso. Pasan diez años para los dos: el papá tendrá 40 + 10 = 50 años. La edad del papá no es proporcional a la de Ana.',
            },
          },
        },
      ],
    },
    {
      id: 'recette',
      title: {
        fr: 'Adapter une recette au nombre de personnes',
        es: 'Adaptar una receta al número de personas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour 4 personnes, la recette du riz au lait demande 200 g de riz, 1 litre de lait et 80 g de sucre. Pour 8 personnes, il y a deux fois plus de monde : il faut deux fois plus de chaque ingrédient.\n\nLes quantités d’une recette sont proportionnelles au nombre de personnes. Tu peux multiplier **ou diviser** le nombre de personnes et chaque ingrédient par le même nombre.',
            es: 'Para 4 personas, la receta del arroz con leche pide 200 g de arroz, 1 litro de leche y 80 g de azúcar. Para 8 personas hay el doble de gente: hace falta el doble de cada ingrediente.\n\nLas cantidades de una receta son proporcionales al número de personas. Puedes multiplicar **o dividir** el número de personas y cada ingrediente por el mismo número.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Du riz au lait pour 12 personnes',
            es: 'Arroz con leche para 12 personas',
          },
          steps: [
            {
              text: {
                fr: 'La recette est prévue pour 4 personnes. Or 12 = 4 × 3 : il y a 3 fois plus de monde.',
                es: 'La receta es para 4 personas. Como 12 = 4 × 3, hay 3 veces más gente.',
              },
            },
            {
              text: {
                fr: 'Chaque ingrédient est multiplié par 3 : 200 g × 3 = 600 g de riz et 1 L × 3 = 3 L de lait.',
                es: 'Cada ingrediente se multiplica por 3: 200 g × 3 = 600 g de arroz y 1 L × 3 = 3 L de leche.',
              },
            },
            {
              text: {
                fr: 'Pour le sucre : 80 g × 3 = **240 g**.',
                es: 'Para el azúcar: 80 g × 3 = **240 g**.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le riz au lait selon le nombre de personnes',
            es: 'El arroz con leche según el número de personas',
          },
          headers: [{ fr: 'Personnes', es: 'Personas' }, '2', '4', '8', '12'],
          rows: [
            [{ fr: 'Riz (g)', es: 'Arroz (g)' }, '100', '200', '400', '600'],
            [{ fr: 'Lait (L)', es: 'Leche (L)' }, '0,5', '1', '2', '3'],
            [{ fr: 'Sucre (g)', es: 'Azúcar (g)' }, '40', '80', '160', '240'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ajouter le même nombre partout',
            es: 'Sumar el mismo número en todo',
          },
          body: {
            fr: 'Pour passer de 4 à 6 personnes, on ajoute 2 personnes. On n’ajoute pas 2 g de riz pour autant. On ajoute le riz de 2 personnes, soit 100 g : 200 g + 100 g = 300 g.',
            es: 'Para pasar de 4 a 6 personas se agregan 2 personas. Eso no quiere decir agregar 2 g de arroz. Se agrega el arroz de 2 personas, o sea 100 g: 200 g + 100 g = 300 g.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Adapte la recette', es: 'Adapta la receta' },
          lab: { id: 'proportion', scenario: 'recette' },
          caption: {
            fr: 'Observe par quel nombre chaque ingrédient est multiplié.',
            es: 'Observa por qué número se multiplica cada ingrediente.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-recette',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Pour 8 personnes, une soupe demande 6 carottes. Combien de carottes faut-il pour 4 personnes ?',
              es: 'Para 8 personas, una sopa pide 6 zanahorias. ¿Cuántas zanahorias hacen falta para 4 personas?',
            },
            answers: ['3'],
            hint: {
              fr: '4 personnes, c’est combien de fois moins que 8 personnes ?',
              es: '4 personas, ¿cuántas veces menos son que 8 personas?',
            },
            explanation: {
              fr: '8 ÷ 2 = 4 : il y a 2 fois moins de monde. On divise aussi les carottes par 2 : 6 ÷ 2 = 3 carottes.',
              es: '8 ÷ 2 = 4: hay la mitad de gente. También se dividen las zanahorias entre 2: 6 ÷ 2 = 3 zanahorias.',
            },
          },
        },
      ],
    },
    {
      id: 'ajouter',
      title: {
        fr: 'Ajouter deux cas que l’on connaît',
        es: 'Sumar dos casos que ya conoces',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, 3 ananas coûtent 7,50 € et 5 ananas coûtent 12,50 €. Combien coûtent 8 ananas ? 8 n’est ni le double ni le triple de 3 ou de 5.\n\nMais 8 ananas, c’est 3 ananas **et** 5 ananas. Le prix de 8 ananas est donc le prix de 3 ananas plus celui de 5 ananas.',
            es: 'En el mercado, 3 piñas cuestan 7,50 € y 5 piñas cuestan 12,50 €. ¿Cuánto cuestan 8 piñas? 8 no es el doble ni el triple de 3 ni de 5.\n\nPero 8 piñas son 3 piñas **y** 5 piñas. Entonces el precio de 8 piñas es el precio de 3 piñas más el de 5 piñas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: '3 + 5 = 8, donc 7,50 € + 12,50 € = 20 €',
            es: '3 + 5 = 8, entonces 7,50 € + 12,50 € = 20 €',
          },
          headers: [{ fr: 'Ananas', es: 'Piñas' }, '3', '5', '8'],
          rows: [[{ fr: 'Prix (€)', es: 'Precio (€)' }, '7,50', '12,50', '20']],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Ça marche aussi en soustrayant',
            es: 'También funciona restando',
          },
          body: {
            fr: '5 ananas moins 3 ananas, cela fait 2 ananas. Donc 2 ananas coûtent 12,50 € − 7,50 € = 5 €.',
            es: '5 piñas menos 3 piñas son 2 piñas. Entonces 2 piñas cuestan 12,50 € − 7,50 € = 5 €.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ajouter',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Pour 2 bracelets, Zoé utilise 30 perles. Pour 3 bracelets, elle en utilise 45. Combien de perles lui faut-il pour 5 bracelets ?',
              es: 'Para 2 pulseras, Zoé usa 30 cuentas. Para 3 pulseras usa 45. ¿Cuántas cuentas necesita para 5 pulseras?',
            },
            answers: ['75'],
            hint: {
              fr: 'Écris 5 bracelets avec les deux cas que tu connais.',
              es: 'Escribe 5 pulseras con los dos casos que conoces.',
            },
            explanation: {
              fr: '5 bracelets, c’est 2 bracelets et 3 bracelets. Il faut donc 30 + 45 = 75 perles.',
              es: '5 pulseras son 2 pulseras y 3 pulseras. Entonces hacen falta 30 + 45 = 75 cuentas.',
            },
          },
        },
      ],
    },
    {
      id: 'unite',
      title: { fr: 'Passer par l’unité', es: 'Pasar por la unidad' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ravi paie 15 € pour 5 cahiers identiques. Combien paierait-il pour 7 cahiers ? On ne passe pas de 5 à 7 en multipliant par un nombre entier.\n\nOn cherche d’abord le prix d’**un seul** cahier, puis on multiplie. C’est ce qu’on appelle **passer par l’unité**.',
            es: 'Ravi paga 15 € por 5 cuadernos iguales. ¿Cuánto pagaría por 7 cuadernos? No se pasa de 5 a 7 multiplicando por un número entero.\n\nPrimero se busca el precio de **un solo** cuaderno y luego se multiplica. Esto se llama **pasar por la unidad**.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Le prix de 7 cahiers', es: 'El precio de 7 cuadernos' },
          steps: [
            {
              text: {
                fr: '5 cahiers coûtent 15 €.',
                es: '5 cuadernos cuestan 15 €.',
              },
            },
            {
              text: {
                fr: 'Un cahier coûte 5 fois moins : 15 € ÷ 5 = **3 €**.',
                es: 'Un cuaderno cuesta 5 veces menos: 15 € ÷ 5 = **3 €**.',
              },
            },
            {
              text: {
                fr: '7 cahiers coûtent 7 fois plus qu’un cahier : 3 € × 7 = **21 €**.',
                es: '7 cuadernos cuestan 7 veces más que uno: 3 € × 7 = **21 €**.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Calcule des prix', es: 'Calcula precios' },
          lab: { id: 'proportion', scenario: 'prix' },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Quelle méthode choisir ?',
            es: '¿Qué método elegir?',
          },
          body: {
            fr: 'Si un nombre est le double ou le triple d’un autre, multiplie. Si un nombre est la somme de deux autres, ajoute.\n\nSinon, passe par l’unité : cette méthode marche à chaque fois.',
            es: 'Si un número es el doble o el triple de otro, multiplica. Si un número es la suma de otros dos, suma.\n\nSi no, pasa por la unidad: este método funciona siempre.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Plus tard, en sixième',
            es: 'Más adelante, en sixième',
          },
          body: {
            fr: 'Les pourcentages, les échelles des cartes et la vitesse sont aussi des situations de proportionnalité. Tu les étudieras en sixième.',
            es: 'Los porcentajes, las escalas de los mapas y la velocidad también son situaciones de proporcionalidad. Las estudiarás en *sixième* (primer año del *collège*).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-unite',
            kind: 'choice',
            prompt: {
              fr: '6 stylos identiques coûtent 12 €. Combien coûtent 9 stylos ?',
              es: '6 bolígrafos iguales cuestan 12 €. ¿Cuánto cuestan 9 bolígrafos?',
            },
            options: [
              { id: 'a', text: '18 €' },
              { id: 'b', text: '15 €' },
              { id: 'c', text: '24 €' },
              { id: 'd', text: '108 €' },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche d’abord le prix d’un seul stylo.',
              es: 'Busca primero el precio de un solo bolígrafo.',
            },
            explanation: {
              fr: 'Un stylo coûte 12 € ÷ 6 = 2 €. Donc 9 stylos coûtent 2 € × 9 = 18 €.',
              es: 'Un bolígrafo cuesta 12 € ÷ 6 = 2 €. Entonces 9 bolígrafos cuestan 2 € × 9 = 18 €.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Deux quantités sont **proportionnelles** quand, si l’une est multipliée ou divisée par un nombre, l’autre l’est par le même nombre.',
      es: 'Dos cantidades son **proporcionales** cuando, si una se multiplica o se divide por un número, la otra también, por el mismo número.',
    },
    {
      fr: 'Deux quantités qui augmentent ensemble ne sont pas toujours proportionnelles : l’âge et la taille ne le sont pas.',
      es: 'Dos cantidades que aumentan juntas no siempre son proporcionales: la edad y la estatura no lo son.',
    },
    {
      fr: 'On peut **ajouter** deux cas connus : le prix de 3 + 5 objets est le prix de 3 objets plus celui de 5 objets.',
      es: 'Se pueden **sumar** dos casos conocidos: el precio de 3 + 5 objetos es el precio de 3 objetos más el de 5 objetos.',
    },
    {
      fr: '**Passer par l’unité** : on cherche la valeur pour un seul objet, puis on multiplie.',
      es: '**Pasar por la unidad**: se busca el valor para un solo objeto y luego se multiplica.',
    },
  ],
  terms: [
    {
      term: { fr: 'proportionnel', es: 'proportionnel (proporcional)' },
      definition: {
        fr: 'Se dit de deux quantités qui sont multipliées ou divisées en même temps par le même nombre.',
        es: 'Se dice de dos cantidades que se multiplican o se dividen al mismo tiempo por el mismo número.',
      },
    },
    {
      term: {
        fr: 'passer par l’unité',
        es: 'passer par l’unité (pasar por la unidad)',
      },
      definition: {
        fr: 'Chercher la valeur pour un seul objet ou une seule personne avant de calculer le reste.',
        es: 'Buscar el valor para un solo objeto o una sola persona antes de calcular lo demás.',
      },
    },
    {
      term: { fr: 'contre-exemple', es: 'contre-exemple (contraejemplo)' },
      definition: {
        fr: 'Un cas où la règle ne marche pas. Il prouve que la situation n’est pas proportionnelle.',
        es: 'Un caso en el que la regla no funciona. Prueba que la situación no es proporcional.',
      },
    },
    {
      term: { fr: 'prix unitaire', es: 'prix unitaire (precio unitario)' },
      definition: {
        fr: 'Le prix d’un seul objet : 3 € le cahier.',
        es: 'El precio de un solo objeto: 3 € el cuaderno.',
      },
    },
  ],
  practice: [
    {
      id: 'reconnaitre-situations',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque situation dans la bonne boîte.',
        es: 'Coloca cada situación en la caja correcta.',
      },
      categories: [
        {
          id: 'oui',
          label: { fr: 'Proportionnelle', es: 'Proporcional' },
        },
        {
          id: 'non',
          label: { fr: 'Pas proportionnelle', es: 'No proporcional' },
        },
      ],
      items: [
        {
          id: 'tomates',
          text: {
            fr: 'La masse de tomates et le prix payé, à 3 € le kilo',
            es: 'La masa de tomates y el precio pagado, a 3 € el kilo',
          },
          category: 'oui',
        },
        {
          id: 'taille',
          text: {
            fr: 'L’âge d’un enfant et sa taille',
            es: 'La edad de un niño y su estatura',
          },
          category: 'non',
        },
        {
          id: 'velos',
          text: {
            fr: 'Le nombre de vélos et le nombre de leurs roues',
            es: 'El número de bicicletas y el número de sus ruedas',
          },
          category: 'oui',
        },
        {
          id: 'carnet',
          text: {
            fr: 'Le nombre de tickets et le prix, quand le carnet coûte moins cher',
            es: 'El número de boletos y el precio, cuando el talonario sale más barato',
          },
          category: 'non',
        },
        {
          id: 'farine',
          text: {
            fr: 'Le nombre de personnes et la farine d’une recette',
            es: 'El número de personas y la harina de una receta',
          },
          category: 'oui',
        },
        {
          id: 'buts',
          text: {
            fr: 'La durée d’un match et le nombre de buts marqués',
            es: 'La duración de un partido y el número de goles',
          },
          category: 'non',
        },
        {
          id: 'pages',
          text: {
            fr: 'Le nombre de jours et les pages lues, à 10 pages par jour',
            es: 'El número de días y las páginas leídas, a 10 páginas por día',
          },
          category: 'oui',
        },
      ],
      hint: {
        fr: 'Double une des quantités. L’autre double-t-elle à coup sûr ?',
        es: 'Duplica una de las cantidades. ¿La otra se duplica con seguridad?',
      },
      explanation: {
        fr: 'Les tomates, les roues, la farine et les pages doublent quand l’autre quantité double. La taille, le prix du carnet et les buts ne suivent aucune règle de ce genre.',
        es: 'Los tomates, las ruedas, la harina y las páginas se duplican cuando la otra cantidad se duplica. La estatura, el precio del talonario y los goles no siguen ninguna regla así.',
      },
    },
    {
      id: 'oeufs-double',
      kind: 'truefalse',
      prompt: {
        fr: 'Une recette pour 4 personnes demande 3 œufs. Pour 8 personnes, il faut 6 œufs.',
        es: 'Una receta para 4 personas pide 3 huevos. Para 8 personas hacen falta 6 huevos.',
      },
      answer: true,
      hint: {
        fr: '8 personnes, c’est combien de fois 4 personnes ?',
        es: '8 personas, ¿cuántas veces son 4 personas?',
      },
      explanation: {
        fr: 'Vrai. 8 = 4 × 2, donc on multiplie aussi les œufs par 2 : 3 × 2 = 6 œufs.',
        es: 'Verdadero. 8 = 4 × 2, así que los huevos también se multiplican por 2: 3 × 2 = 6 huevos.',
      },
    },
    {
      id: 'tomates-prix',
      kind: 'cloze',
      prompt: {
        fr: '1 kg de tomates coûte 3 €. Complète.',
        es: '1 kg de tomates cuesta 3 €. Completa.',
      },
      text: {
        fr: '2 kg coûtent {1} €. 5 kg coûtent {2} €. 10 kg coûtent {3} €.',
        es: '2 kg cuestan {1} €. 5 kg cuestan {2} €. 10 kg cuestan {3} €.',
      },
      gaps: [
        { id: '1', options: ['5', '6', '9'], answer: 1 },
        { id: '2', options: ['15', '8', '10'], answer: 0 },
        { id: '3', options: ['13', '20', '30'], answer: 2 },
      ],
      hint: {
        fr: 'Par combien multiplie-t-on 1 kg pour obtenir 2 kg, 5 kg, 10 kg ?',
        es: '¿Por cuánto se multiplica 1 kg para obtener 2 kg, 5 kg, 10 kg?',
      },
      explanation: {
        fr: '2 kg : 3 € × 2 = 6 €. 5 kg : 3 € × 5 = 15 €. 10 kg : 3 € × 10 = 30 €. On multiplie le prix, on n’ajoute pas les kilos.',
        es: '2 kg: 3 € × 2 = 6 €. 5 kg: 3 € × 5 = 15 €. 10 kg: 3 € × 10 = 30 €. Se multiplica el precio, no se le suman los kilos.',
      },
    },
    {
      id: 'jus-oranges',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour 2 verres de jus, Lucía presse 5 oranges. Combien d’oranges faut-il pour 6 verres ?',
        es: 'Para 2 vasos de jugo, Lucía exprime 5 naranjas. ¿Cuántas naranjas hacen falta para 6 vasos?',
      },
      answers: ['15'],
      hint: {
        fr: 'Par combien multiplie-t-on 2 verres pour obtenir 6 verres ?',
        es: '¿Por cuánto se multiplican 2 vasos para obtener 6 vasos?',
      },
      explanation: {
        fr: '6 = 2 × 3 : il y a 3 fois plus de verres. Il faut 3 fois plus d’oranges : 5 × 3 = 15.',
        es: '6 = 2 × 3: hay 3 veces más vasos. Hacen falta 3 veces más naranjas: 5 × 3 = 15.',
      },
    },
    {
      id: 'riz-personnes',
      kind: 'match',
      prompt: {
        fr: 'Pour 4 personnes, il faut 200 g de riz. Relie chaque nombre de personnes à la masse de riz.',
        es: 'Para 4 personas hacen falta 200 g de arroz. Une cada número de personas con la masa de arroz.',
      },
      pairs: [
        {
          id: 'deux',
          left: { fr: '2 personnes', es: '2 personas' },
          right: '100 g',
        },
        {
          id: 'six',
          left: { fr: '6 personnes', es: '6 personas' },
          right: '300 g',
        },
        {
          id: 'huit',
          left: { fr: '8 personnes', es: '8 personas' },
          right: '400 g',
        },
        {
          id: 'douze',
          left: { fr: '12 personnes', es: '12 personas' },
          right: '600 g',
        },
      ],
      hint: {
        fr: 'Commence par 2 personnes : c’est la moitié de 4.',
        es: 'Empieza por 2 personas: es la mitad de 4.',
      },
      explanation: {
        fr: '2 personnes : 200 ÷ 2 = 100 g. 8 personnes : 200 × 2 = 400 g. 12 personnes : 200 × 3 = 600 g. 6 personnes, c’est 4 + 2 : 200 + 100 = 300 g.',
        es: '2 personas: 200 ÷ 2 = 100 g. 8 personas: 200 × 2 = 400 g. 12 personas: 200 × 3 = 600 g. 6 personas son 4 + 2: 200 + 100 = 300 g.',
      },
    },
    {
      id: 'papas-diviser',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour 6 personnes, il faut 900 g de pommes de terre. Combien de grammes faut-il pour 2 personnes ?',
        es: 'Para 6 personas hacen falta 900 g de papas. ¿Cuántos gramos hacen falta para 2 personas?',
      },
      answers: ['300'],
      suffix: 'g',
      hint: {
        fr: 'Le nombre de personnes est divisé par combien ?',
        es: '¿Entre cuánto se divide el número de personas?',
      },
      explanation: {
        fr: '6 ÷ 3 = 2 : il y a 3 fois moins de monde. On divise aussi la masse par 3 : 900 g ÷ 3 = 300 g.',
        es: '6 ÷ 3 = 2: hay 3 veces menos gente. También se divide la masa entre 3: 900 g ÷ 3 = 300 g.',
      },
    },
    {
      id: 'riz-ajouter',
      kind: 'choice',
      prompt: {
        fr: '2 kg de riz coûtent 3 € et 3 kg coûtent 4,50 €. Combien coûtent 5 kg ?',
        es: '2 kg de arroz cuestan 3 € y 3 kg cuestan 4,50 €. ¿Cuánto cuestan 5 kg?',
      },
      options: [
        { id: 'a', text: '7,50 €' },
        { id: 'b', text: '7,05 €' },
        { id: 'c', text: '15 €' },
        { id: 'd', text: '9 €' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compare 5 kg avec les deux masses que tu connais.',
        es: 'Compara 5 kg con las dos masas que conoces.',
      },
      explanation: {
        fr: '5 kg = 2 kg + 3 kg. Le prix de 5 kg est donc 3 € + 4,50 € = 7,50 €. Attention : 3 € est le prix de 2 kg, pas de 1 kg.',
        es: '5 kg = 2 kg + 3 kg. Entonces el precio de 5 kg es 3 € + 4,50 € = 7,50 €. Cuidado: 3 € es el precio de 2 kg, no de 1 kg.',
      },
    },
    {
      id: 'billets-cinema',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '4 billets de cinéma coûtent 28 €. Combien coûtent 3 billets ?',
        es: '4 entradas de cine cuestan 28 €. ¿Cuánto cuestan 3 entradas?',
      },
      answers: ['21'],
      suffix: '€',
      hint: {
        fr: 'Cherche d’abord le prix d’un seul billet.',
        es: 'Busca primero el precio de una sola entrada.',
      },
      explanation: {
        fr: 'Un billet coûte 28 € ÷ 4 = 7 €. Donc 3 billets coûtent 7 € × 3 = 21 €.',
        es: 'Una entrada cuesta 28 € ÷ 4 = 7 €. Entonces 3 entradas cuestan 7 € × 3 = 21 €.',
      },
    },
    {
      id: 'etapes-unite',
      kind: 'order',
      prompt: {
        fr: '3 kg de pommes coûtent 6 €. Range les étapes pour trouver le prix de 4 kg.',
        es: '3 kg de manzanas cuestan 6 €. Ordena los pasos para encontrar el precio de 4 kg.',
      },
      layout: 'liste',
      items: [
        {
          id: 'lire',
          text: {
            fr: 'Je lis : 3 kg coûtent 6 €.',
            es: 'Leo: 3 kg cuestan 6 €.',
          },
        },
        {
          id: 'unite',
          text: {
            fr: 'Je cherche le prix de 1 kg : 6 € ÷ 3 = 2 €.',
            es: 'Busco el precio de 1 kg: 6 € ÷ 3 = 2 €.',
          },
        },
        {
          id: 'calcul',
          text: {
            fr: 'Je calcule le prix de 4 kg : 2 € × 4 = 8 €.',
            es: 'Calculo el precio de 4 kg: 2 € × 4 = 8 €.',
          },
        },
        {
          id: 'reponse',
          text: {
            fr: 'Je réponds : 4 kg de pommes coûtent 8 €.',
            es: 'Respondo: 4 kg de manzanas cuestan 8 €.',
          },
        },
      ],
      hint: {
        fr: 'On passe par l’unité : le prix de 1 kg vient avant celui de 4 kg.',
        es: 'Se pasa por la unidad: el precio de 1 kg va antes que el de 4 kg.',
      },
      explanation: {
        fr: 'On lit l’énoncé, on cherche la valeur pour 1 kg, on multiplie, puis on écrit une phrase réponse.',
        es: 'Se lee el enunciado, se busca el valor para 1 kg, se multiplica y luego se escribe una frase de respuesta.',
      },
    },
    {
      id: 'pack-bouteilles',
      kind: 'multi',
      prompt: {
        fr: 'Une bouteille d’eau coûte 1 €. Le pack de 6 bouteilles coûte 4 €. Quelles phrases sont vraies ?',
        es: 'Una botella de agua cuesta 1 €. El paquete de 6 botellas cuesta 4 €. ¿Qué frases son verdaderas?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le prix n’est pas proportionnel au nombre de bouteilles.',
            es: 'El precio no es proporcional al número de botellas.',
          },
        },
        {
          id: 'b',
          text: {
            fr: '6 bouteilles achetées une par une coûtent 6 €.',
            es: '6 botellas compradas una por una cuestan 6 €.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le pack coûte 6 fois plus qu’une bouteille.',
            es: 'El paquete cuesta 6 veces más que una botella.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Deux packs coûtent 8 €.',
            es: 'Dos paquetes cuestan 8 €.',
          },
        },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Compare le prix de 6 bouteilles seules et le prix du pack.',
        es: 'Compara el precio de 6 botellas sueltas con el del paquete.',
      },
      explanation: {
        fr: 'Seules, 6 bouteilles coûtent 6 €, mais le pack coûte 4 € : le prix n’est pas proportionnel. Le pack coûte 4 fois plus qu’une bouteille, pas 6. Deux packs coûtent 4 € × 2 = 8 €.',
        es: 'Sueltas, 6 botellas cuestan 6 €, pero el paquete cuesta 4 €: el precio no es proporcional. El paquete cuesta 4 veces más que una botella, no 6. Dos paquetes cuestan 4 € × 2 = 8 €.',
      },
    },
    {
      id: 'probleme-gateau',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour un gâteau de 6 parts, Mei utilise 300 g de farine. Elle veut faire un gâteau de 10 parts. Combien de grammes de farine lui faut-il ?',
        es: 'Para un pastel de 6 porciones, Mei usa 300 g de harina. Quiere hacer un pastel de 10 porciones. ¿Cuántos gramos de harina necesita?',
      },
      answers: ['500'],
      suffix: 'g',
      hint: {
        fr: '10 n’est pas un multiple de 6. Cherche la farine pour une seule part.',
        es: '10 no es múltiplo de 6. Busca la harina para una sola porción.',
      },
      explanation: {
        fr: 'Pour une part : 300 g ÷ 6 = 50 g. Pour 10 parts : 50 g × 10 = 500 g.',
        es: 'Para una porción: 300 g ÷ 6 = 50 g. Para 10 porciones: 50 g × 10 = 500 g.',
      },
    },
    {
      id: 'probleme-cocos',
      kind: 'choice',
      prompt: {
        fr: 'Au marché, 3 noix de coco coûtent 4,50 €. Sam a 10 €. Peut-il acheter 6 noix de coco ?',
        es: 'En el mercado, 3 cocos cuestan 4,50 €. Sam tiene 10 €. ¿Puede comprar 6 cocos?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Oui, et il lui reste 1 €.',
            es: 'Sí, y le sobra 1 €.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Oui, et il lui reste 5,50 €.',
            es: 'Sí, y le sobran 5,50 €.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Non, il lui manque 1 €.',
            es: 'No, le falta 1 €.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Non, il faut 27 €.',
            es: 'No, hacen falta 27 €.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Combien coûtent 6 noix de coco ? Compare ensuite avec 10 €.',
        es: '¿Cuánto cuestan 6 cocos? Después compara con 10 €.',
      },
      explanation: {
        fr: '6 = 3 × 2, donc 6 noix de coco coûtent 4,50 € × 2 = 9 €. Sam a 10 € : il peut les acheter et il lui reste 10 € − 9 € = 1 €.',
        es: '6 = 3 × 2, así que 6 cocos cuestan 4,50 € × 2 = 9 €. Sam tiene 10 €: puede comprarlos y le sobra 10 € − 9 € = 1 €.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-reconnaitre',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle situation les deux quantités sont-elles proportionnelles ?',
        es: '¿En qué situación las dos cantidades son proporcionales?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le nombre de chaises et le nombre de leurs pieds',
            es: 'El número de sillas y el número de sus patas',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'L’âge d’une personne et sa pointure',
            es: 'La edad de una persona y la talla de su calzado',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le nombre de joueurs d’une équipe et ses buts marqués',
            es: 'El número de jugadores de un equipo y sus goles',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'L’heure de la journée et la température',
            es: 'La hora del día y la temperatura',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Chaque chaise a 4 pieds : 2 chaises ont 8 pieds, 3 chaises 12 pieds. Les autres quantités changent ensemble sans être multipliées par le même nombre.',
        es: 'Cada silla tiene 4 patas: 2 sillas tienen 8 patas, 3 sillas 12 patas. Las otras cantidades cambian juntas sin multiplicarse por el mismo número.',
      },
    },
    {
      id: 'quiz-parking',
      kind: 'truefalse',
      prompt: {
        fr: 'Un parking coûte 3 € pour entrer, puis 2 € par heure. Le prix payé est proportionnel au nombre d’heures.',
        es: 'Un estacionamiento cuesta 3 € por entrar y luego 2 € por hora. El precio pagado es proporcional al número de horas.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. 1 heure coûte 3 € + 2 € = 5 €. 2 heures coûtent 3 € + 4 € = 7 €, et non 10 €. Les heures doublent, le prix ne double pas.',
        es: 'Falso. 1 hora cuesta 3 € + 2 € = 5 €. 2 horas cuestan 3 € + 4 € = 7 €, y no 10 €. Las horas se duplican, el precio no.',
      },
    },
    {
      id: 'quiz-multiplier',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '5 kg de pommes de terre coûtent 4 €. Combien coûtent 15 kg ?',
        es: '5 kg de papas cuestan 4 €. ¿Cuánto cuestan 15 kg?',
      },
      answers: ['12'],
      suffix: '€',
      explanation: {
        fr: '15 = 5 × 3 : il y a 3 fois plus de pommes de terre. Le prix est multiplié par 3 : 4 € × 3 = 12 €.',
        es: '15 = 5 × 3: hay 3 veces más papas. El precio se multiplica por 3: 4 € × 3 = 12 €.',
      },
    },
    {
      id: 'quiz-diviser',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour 8 personnes, il faut 2 L de lait. Combien de litres faut-il pour 2 personnes ?',
        es: 'Para 8 personas hacen falta 2 L de leche. ¿Cuántos litros hacen falta para 2 personas?',
      },
      answers: ['0,5'],
      suffix: 'L',
      explanation: {
        fr: '8 ÷ 4 = 2 : il y a 4 fois moins de monde. On divise le lait par 4 : 2 L ÷ 4 = 0,5 L.',
        es: '8 ÷ 4 = 2: hay 4 veces menos gente. Se divide la leche entre 4: 2 L ÷ 4 = 0,5 L.',
      },
    },
    {
      id: 'quiz-ajouter',
      kind: 'cloze',
      prompt: {
        fr: '4 petits pains coûtent 5 € et 6 petits pains coûtent 7,50 €. Complète.',
        es: '4 panes cuestan 5 € y 6 panes cuestan 7,50 €. Completa.',
      },
      text: {
        fr: '10 petits pains coûtent {1}. 2 petits pains coûtent {2}.',
        es: '10 panes cuestan {1}. 2 panes cuestan {2}.',
      },
      gaps: [
        { id: '1', options: ['12,50 €', '12,05 €', '10 €'], answer: 0 },
        { id: '2', options: ['2 €', '2,50 €', '1,25 €'], answer: 1 },
      ],
      explanation: {
        fr: '10 = 4 + 6, donc 5 € + 7,50 € = 12,50 €. 2 = 6 − 4, donc 7,50 € − 5 € = 2,50 €.',
        es: '10 = 4 + 6, entonces 5 € + 7,50 € = 12,50 €. 2 = 6 − 4, entonces 7,50 € − 5 € = 2,50 €.',
      },
    },
    {
      id: 'quiz-unite',
      kind: 'choice',
      prompt: {
        fr: '8 crayons identiques coûtent 4 €. Combien coûtent 5 crayons ?',
        es: '8 lápices iguales cuestan 4 €. ¿Cuánto cuestan 5 lápices?',
      },
      options: [
        { id: 'a', text: '2,50 €' },
        { id: 'b', text: '1 €' },
        { id: 'c', text: '20 €' },
        { id: 'd', text: '5 €' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Un crayon coûte 4 € ÷ 8 = 0,50 €. Donc 5 crayons coûtent 0,50 € × 5 = 2,50 €.',
        es: 'Un lápiz cuesta 4 € ÷ 8 = 0,50 €. Entonces 5 lápices cuestan 0,50 € × 5 = 2,50 €.',
      },
    },
    {
      id: 'quiz-pizzas',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour 3 pizzas, Yasmine utilise 600 g de farine. Elle a 1 kg de farine. Combien de pizzas peut-elle faire, au plus ?',
        es: 'Para 3 pizzas, Yasmine usa 600 g de harina. Tiene 1 kg de harina. ¿Cuántas pizzas puede hacer, como máximo?',
      },
      answers: ['5'],
      explanation: {
        fr: 'Une pizza demande 600 g ÷ 3 = 200 g. 1 kg = 1 000 g, et 1 000 ÷ 200 = 5. Elle peut faire 5 pizzas.',
        es: 'Una pizza pide 600 g ÷ 3 = 200 g. 1 kg = 1 000 g, y 1 000 ÷ 200 = 5. Puede hacer 5 pizzas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'definition',
      front: {
        fr: 'Quand deux quantités sont-elles proportionnelles ?',
        es: '¿Cuándo son proporcionales dos cantidades?',
      },
      back: {
        fr: 'Quand l’une est multipliée par un nombre, l’autre est multipliée par le même nombre.',
        es: 'Cuando una se multiplica por un número, la otra se multiplica por el mismo número.',
      },
    },
    {
      id: 'age-taille',
      front: {
        fr: 'L’âge et la taille d’un enfant sont-ils proportionnels ?',
        es: '¿La edad y la estatura de un niño son proporcionales?',
      },
      back: {
        fr: 'Non. À 10 ans, on ne mesure pas le double de sa taille à 5 ans.',
        es: 'No. A los 10 años no se mide el doble que a los 5.',
      },
    },
    {
      id: 'unite',
      front: {
        fr: 'Que veut dire « passer par l’unité » ?',
        es: '¿Qué quiere decir « pasar por la unidad »?',
      },
      back: {
        fr: 'Chercher la valeur pour un seul objet, puis multiplier.',
        es: 'Buscar el valor para un solo objeto y luego multiplicar.',
      },
    },
    {
      id: 'recette-double',
      front: {
        fr: 'Une recette pour 4 demande 6 œufs. Combien pour 8 ?',
        es: 'Una receta para 4 pide 6 huevos. ¿Cuántos para 8?',
      },
      back: {
        fr: '12 œufs : deux fois plus de monde, deux fois plus d’œufs.',
        es: '12 huevos: el doble de gente, el doble de huevos.',
      },
    },
    {
      id: 'ajouter',
      front: {
        fr: '1 kg coûte 2 € et 4 kg coûtent 8 €. Combien coûtent 5 kg ?',
        es: '1 kg cuesta 2 € y 4 kg cuestan 8 €. ¿Cuánto cuestan 5 kg?',
      },
      back: {
        fr: '10 €, car 5 = 1 + 4 et 2 € + 8 € = 10 €.',
        es: '10 €, porque 5 = 1 + 4 y 2 € + 8 € = 10 €.',
      },
    },
    {
      id: 'prix-unitaire',
      front: {
        fr: '5 cahiers coûtent 15 €. Combien coûte un cahier ?',
        es: '5 cuadernos cuestan 15 €. ¿Cuánto cuesta un cuaderno?',
      },
      back: {
        fr: '3 €, car 15 ÷ 5 = 3.',
        es: '3 €, porque 15 ÷ 5 = 3.',
      },
    },
  ],
}
