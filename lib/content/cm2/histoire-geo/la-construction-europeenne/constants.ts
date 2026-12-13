import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_LA_CONSTRUCTION_EUROPEENNE: Lesson = {
  slug: 'la-construction-europeenne',
  title: {
    fr: 'Comprendre comment d’anciens ennemis ont construit l’Union européenne',
    es: 'Entender cómo antiguos enemigos construyeron la Unión Europea',
  },
  summary: {
    fr: 'Après deux guerres mondiales, des pays d’Europe décident de travailler ensemble pour ne plus se battre. Tu vas suivre cette construction de 1950 à aujourd’hui et voir ce que l’Union européenne change dans la vie de tous les jours.',
    es: 'Después de dos guerras mundiales, algunos países de Europa deciden trabajar juntos para no volver a pelear. Vas a seguir esta construcción de 1950 a hoy y ver lo que la Unión Europea cambia en la vida diaria.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais expliquer pourquoi des pays d’Europe décident de s’unir après 1945.',
      es: 'Sé explicar por qué algunos países de Europa deciden unirse después de 1945.',
    },
    {
      fr: 'Je sais situer 1951 et 1957 et nommer les six pays fondateurs.',
      es: 'Sé situar 1951 y 1957 y nombrar los seis países fundadores.',
    },
    {
      fr: 'Je sais raconter comment l’Union s’agrandit jusqu’à 27 pays.',
      es: 'Sé contar cómo la Unión crece hasta 27 países.',
    },
    {
      fr: 'Je sais donner des exemples de ce que l’Union change dans la vie quotidienne et dire comment elle décide.',
      es: 'Sé dar ejemplos de lo que la Unión cambia en la vida diaria y decir cómo decide.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'plus-jamais-la-guerre',
      title: {
        fr: 'Comprendre pourquoi d’anciens ennemis s’unissent',
        es: 'Entender por qué antiguos enemigos se unen',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En 1945, l’Europe sort de la guerre en ruines. Des villes entières sont détruites, des millions de familles sont en deuil. Entre 1870 et 1945, la France et ses voisins allemands se sont fait la guerre trois fois.\n\nDes responsables politiques cherchent un moyen pour que cela ne recommence pas. Leur idée : lier les pays voisins par des intérêts communs, pour qu’une guerre entre eux devienne impossible.',
            es: 'En 1945, Europa sale de la guerra en ruinas. Ciudades enteras están destruidas, millones de familias están de luto. Entre 1870 y 1945, Francia y sus vecinos alemanes se hicieron la guerra tres veces.\n\nAlgunos dirigentes políticos buscan una manera de que eso no se repita. Su idea: unir a los países vecinos con intereses comunes, para que una guerra entre ellos se vuelva imposible.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Trois guerres, puis une idée de paix',
            es: 'Tres guerras y luego una idea de paz',
          },
          visual: {
            kind: 'timeline',
            start: 1860,
            end: 1960,
            events: [
              {
                year: 1870,
                label: { fr: 'Guerre de 1870', es: 'Guerra de 1870' },
              },
              {
                year: 1914,
                label: {
                  fr: 'Première Guerre mondiale',
                  es: 'Primera Guerra Mundial',
                },
              },
              {
                year: 1939,
                label: {
                  fr: 'Seconde Guerre mondiale',
                  es: 'Segunda Guerra Mundial',
                },
              },
              {
                year: 1950,
                label: {
                  fr: 'Déclaration Schuman',
                  es: 'Declaración Schuman',
                },
              },
            ],
          },
          caption: {
            fr: 'En 75 ans, trois guerres opposent la France à ses voisins allemands. En 1950, une proposition change la donne.',
            es: 'En 75 años, tres guerras enfrentan a Francia con sus vecinos alemanes. En 1950, una propuesta cambia las cosas.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le **9 mai 1950**, Robert Schuman, ministre français des Affaires étrangères, fait une proposition préparée avec Jean Monnet. La France et l’Allemagne de l’Ouest mettraient en commun leur **charbon** et leur **acier**, sous une autorité commune. D’autres pays pourraient les rejoindre.\n\nPourquoi le charbon et l’acier ? Avec eux, on fabrique des canons, des chars et des navires de guerre. Un pays qui partage son charbon et son acier avec son voisin ne peut plus préparer une guerre contre lui en secret. Le 9 mai est devenu la journée de l’Europe.',
            es: 'El **9 de mayo de 1950**, Robert Schuman, ministro francés de Relaciones Exteriores, hace una propuesta preparada con Jean Monnet. Francia y Alemania Occidental pondrían en común su **carbón** y su **acero**, bajo una autoridad común. Otros países podrían unirse.\n\n¿Por qué el carbón y el acero? Con ellos se fabrican cañones, tanques y barcos de guerra. Un país que comparte su carbón y su acero con su vecino ya no puede preparar en secreto una guerra contra él. El 9 de mayo se convirtió en el día de Europa.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Deux Allemagnes', es: 'Dos Alemanias' },
          body: {
            fr: 'En 1949, l’Allemagne est coupée en deux. À l’ouest, la République fédérale d’Allemagne (**RFA**) est proche des États-Unis. À l’est, la République démocratique allemande (**RDA**) est contrôlée par l’URSS. Elles se réunissent en 1990.',
            es: 'En 1949, Alemania queda dividida en dos. Al oeste, la República Federal de Alemania (**RFA**) es cercana a Estados Unidos. Al este, la República Democrática Alemana (**RDA**) está controlada por la URSS. Se reunifican en 1990.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-charbon-acier',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi mettre en commun le charbon et l’acier ?',
              es: '¿Por qué poner en común el carbón y el acero?',
            },
            options: [
              {
                id: 'armes',
                text: {
                  fr: 'Ils servent à fabriquer des armes : en les partageant, on ne peut plus préparer une guerre en secret.',
                  es: 'Sirven para fabricar armas: al compartirlos, ya no se puede preparar una guerra en secreto.',
                },
              },
              {
                id: 'euro',
                text: {
                  fr: 'Pour fabriquer les pièces en euros.',
                  es: 'Para fabricar las monedas de euro.',
                },
              },
              {
                id: 'manque',
                text: {
                  fr: 'Parce que la France n’en a pas du tout.',
                  es: 'Porque Francia no tiene nada.',
                },
              },
            ],
            answer: 'armes',
            hint: {
              fr: 'Demande-toi ce qu’on fabrique avec de l’acier.',
              es: 'Pregúntate qué se fabrica con acero.',
            },
            explanation: {
              fr: 'Le charbon fait fondre le fer et l’acier sert aux armes. En les partageant sous une autorité commune, la France et l’Allemagne de l’Ouest ne peuvent plus s’armer l’une contre l’autre en secret. L’euro n’arrive qu’en 2002.',
              es: 'El carbón funde el hierro y el acero sirve para las armas. Al compartirlos bajo una autoridad común, Francia y Alemania Occidental ya no pueden armarse en secreto una contra otra. El euro llega recién en 2002.',
            },
          },
        },
      ],
    },
    {
      id: 'six-pays-fondateurs',
      title: {
        fr: 'Situer 1951 et 1957 et les six pays fondateurs',
        es: 'Situar 1951 y 1957 y los seis países fundadores',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **traité** est un accord écrit, signé par plusieurs pays, qui les engage à respecter des règles communes.\n\nLe 18 avril 1951, six pays signent le traité de Paris. Ils créent la **CECA**, la Communauté européenne du charbon et de l’acier. Ce sont les six **pays fondateurs** : la France, l’Allemagne de l’Ouest, l’Italie, la Belgique, les Pays-Bas et le Luxembourg.',
            es: 'Un **tratado** es un acuerdo escrito, firmado por varios países, que los compromete a respetar reglas comunes.\n\nEl 18 de abril de 1951, seis países firman el tratado de París. Crean la **CECA**, la Comunidad Europea del Carbón y del Acero. Son los seis **países fundadores**: Francia, Alemania Occidental, Italia, Bélgica, los Países Bajos y Luxemburgo.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le 25 mars 1957, les mêmes six pays signent les **traités de Rome**. Ils créent la **CEE**, la Communauté économique européenne. C’est un marché commun : peu à peu, les marchandises passent d’un pays à l’autre sans payer de **droits de douane**, la taxe prélevée à la frontière.',
            es: 'El 25 de marzo de 1957, los mismos seis países firman los **tratados de Roma**. Crean la **CEE**, la Comunidad Económica Europea. Es un mercado común: poco a poco, las mercancías pasan de un país a otro sin pagar **aranceles**, el impuesto que se cobra en la frontera.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six pays fondateurs, six façons de parler',
            es: 'Seis países fundadores, seis maneras de hablar',
          },
          headers: [
            { fr: 'Pays fondateur', es: 'País fundador' },
            { fr: 'Langues officielles', es: 'Lenguas oficiales' },
          ],
          rows: [
            [
              { fr: 'France', es: 'Francia' },
              { fr: 'français', es: 'francés' },
            ],
            [
              {
                fr: 'Allemagne de l’Ouest (RFA)',
                es: 'Alemania Occidental (RFA)',
              },
              { fr: 'allemand', es: 'alemán' },
            ],
            [
              { fr: 'Italie', es: 'Italia' },
              { fr: 'italien', es: 'italiano' },
            ],
            [
              { fr: 'Belgique', es: 'Bélgica' },
              {
                fr: 'néerlandais, français, allemand',
                es: 'neerlandés, francés, alemán',
              },
            ],
            [
              { fr: 'Pays-Bas', es: 'Países Bajos' },
              { fr: 'néerlandais', es: 'neerlandés' },
            ],
            [
              { fr: 'Luxembourg', es: 'Luxemburgo' },
              {
                fr: 'luxembourgeois, français, allemand',
                es: 'luxemburgués, francés, alemán',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un même projet, plusieurs noms',
            es: 'Un mismo proyecto, varios nombres',
          },
          body: {
            fr: 'CECA en 1951, CEE en 1957, puis **Union européenne** : ce dernier nom n’apparaît qu’en 1992, avec le traité de Maastricht. Pour 1957, on ne parle donc pas encore d’Union européenne.',
            es: 'CECA en 1951, CEE en 1957 y luego **Unión Europea**: este último nombre aparece recién en 1992, con el tratado de Maastricht. Para 1957, todavía no se habla de Unión Europea.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La réconciliation passe aussi par les habitants. En 1963, la France et l’Allemagne de l’Ouest signent le traité de l’Élysée, un traité d’amitié. Depuis, des millions de jeunes Français et Allemands ont participé à des échanges. Beaucoup de villes françaises sont jumelées avec une ville allemande : elles organisent des visites et des fêtes ensemble.',
            es: 'La reconciliación también pasa por los habitantes. En 1963, Francia y Alemania Occidental firman el tratado del Elíseo, un tratado de amistad. Desde entonces, millones de jóvenes franceses y alemanes participaron en intercambios. Muchas ciudades francesas están hermanadas con una ciudad alemana: organizan visitas y fiestas juntas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fondateurs',
            kind: 'multi',
            prompt: {
              fr: 'Quels pays font partie des six pays fondateurs ?',
              es: '¿Qué países forman parte de los seis países fundadores?',
            },
            options: [
              { id: 'france', text: { fr: 'France', es: 'Francia' } },
              { id: 'italie', text: { fr: 'Italie', es: 'Italia' } },
              {
                id: 'royaume-uni',
                text: { fr: 'Royaume-Uni', es: 'Reino Unido' },
              },
              { id: 'belgique', text: { fr: 'Belgique', es: 'Bélgica' } },
              { id: 'espagne', text: { fr: 'Espagne', es: 'España' } },
              {
                id: 'luxembourg',
                text: { fr: 'Luxembourg', es: 'Luxemburgo' },
              },
            ],
            answers: ['france', 'italie', 'belgique', 'luxembourg'],
            hint: {
              fr: 'Relis la liste du traité de Paris de 1951.',
              es: 'Vuelve a leer la lista del tratado de París de 1951.',
            },
            explanation: {
              fr: 'Les six fondateurs : France, Allemagne de l’Ouest, Italie, Belgique, Pays-Bas, Luxembourg. Le Royaume-Uni entre en 1973 et l’Espagne en 1986.',
              es: 'Los seis fundadores: Francia, Alemania Occidental, Italia, Bélgica, Países Bajos, Luxemburgo. El Reino Unido entra en 1973 y España en 1986.',
            },
          },
        },
      ],
    },
    {
      id: 'elargissements',
      title: {
        fr: 'Suivre l’Union qui s’agrandit',
        es: 'Seguir a la Unión que crece',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'D’autres pays demandent à entrer. Chaque arrivée s’appelle un **élargissement**. Pour être accepté, un pays doit être une démocratie et respecter les droits humains. La Grèce, l’Espagne et le Portugal entrent dans les années 1980, quelques années après la fin de leurs dictatures.\n\nEn 1989, le mur de Berlin tombe : l’Europe n’est plus coupée en deux. En 2004, dix pays entrent d’un coup, la plupart d’Europe centrale et de l’Est.',
            es: 'Otros países piden entrar. Cada llegada se llama una **ampliación**. Para ser aceptado, un país debe ser una democracia y respetar los derechos humanos. Grecia, España y Portugal entran en la década de 1980, pocos años después del fin de sus dictaduras.\n\nEn 1989 cae el muro de Berlín: Europa ya no está dividida en dos. En 2004 entran diez países de una vez, la mayoría de Europa central y del Este.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Regarde l’Union grandir',
            es: 'Mira cómo crece la Unión',
          },
          lab: { id: 'europe-union' },
          caption: {
            fr: 'Fais avancer les années depuis 1957 et regarde les pays s’allumer. Touche un pays pour lire son année d’entrée.',
            es: 'Haz avanzar los años desde 1957 y mira cómo se encienden los países. Toca un país para leer su año de entrada.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'De 6 à 27 pays',
            es: 'De 6 a 27 países',
          },
          headers: [
            { fr: 'Année', es: 'Año' },
            { fr: 'Ce qui change', es: 'Lo que cambia' },
            { fr: 'Nombre de pays', es: 'Número de países' },
          ],
          rows: [
            [
              '1958',
              {
                fr: 'Les six fondateurs : la CEE naît (traités signés en 1957)',
                es: 'Los seis fundadores: nace la CEE (tratados firmados en 1957)',
              },
              '6',
            ],
            [
              '1973',
              {
                fr: 'Royaume-Uni, Irlande, Danemark',
                es: 'Reino Unido, Irlanda, Dinamarca',
              },
              '9',
            ],
            ['1981', { fr: 'Grèce', es: 'Grecia' }, '10'],
            ['1986', { fr: 'Espagne, Portugal', es: 'España, Portugal' }, '12'],
            [
              '1995',
              {
                fr: 'Autriche, Finlande, Suède',
                es: 'Austria, Finlandia, Suecia',
              },
              '15',
            ],
            [
              '2004',
              {
                fr: 'Dix pays, dont la Pologne, la Hongrie et la République tchèque',
                es: 'Diez países, entre ellos Polonia, Hungría y la República Checa',
              },
              '25',
            ],
            [
              '2007',
              { fr: 'Bulgarie, Roumanie', es: 'Bulgaria, Rumania' },
              '27',
            ],
            ['2013', { fr: 'Croatie', es: 'Croacia' }, '28'],
            [
              '2020',
              {
                fr: 'Départ du Royaume-Uni',
                es: 'Salida del Reino Unido',
              },
              '27',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Un pays qui part',
            es: 'Un país que se va',
          },
          body: {
            fr: 'En 2016, les électeurs du Royaume-Uni votent par référendum pour quitter l’Union. Le départ a lieu le 31 janvier 2020. C’est le premier pays membre à partir. D’autres pays, eux, demandent à entrer.',
            es: 'En 2016, los electores del Reino Unido votan en un referéndum para salir de la Unión. La salida ocurre el 31 de enero de 2020. Es el primer país miembro que se va. Otros países, en cambio, piden entrar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-27',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Combien de pays l’Union européenne compte-t-elle en 2026 ?',
              es: '¿Cuántos países tiene la Unión Europea en 2026?',
            },
            answers: ['27'],
            hint: {
              fr: 'Regarde la dernière ligne du tableau.',
              es: 'Mira la última fila de la tabla.',
            },
            explanation: {
              fr: 'L’Union est passée à 28 pays en 2013, puis à 27 après le départ du Royaume-Uni en 2020. En 2026, elle compte 27 pays et environ 450 millions d’habitants.',
              es: 'La Unión pasó a 28 países en 2013 y luego a 27 después de la salida del Reino Unido en 2020. En 2026 tiene 27 países y unos 450 millones de habitantes.',
            },
          },
        },
      ],
    },
    {
      id: 'vie-quotidienne',
      title: {
        fr: 'Voir ce que l’Union change dans la vie de tous les jours',
        es: 'Ver lo que la Unión cambia en la vida diaria',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Zoé habite à Lille. L’été, elle part en voiture en Espagne avec sa famille. À la frontière, en temps normal, personne ne les arrête. Sur place, ils paient en euros, comme en France. Le soir, Zoé appelle sa grand-mère : l’appel coûte le même prix qu’à la maison.',
            es: 'Zoé vive en Lille, en Francia. En verano viaja en carro a España con su familia. En la frontera, normalmente, nadie los detiene. Allí pagan en euros, como en Francia. En la noche, Zoé llama a su abuela: la llamada cuesta lo mismo que en casa.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'L’**euro** est une monnaie commune. Les pièces et les billets arrivent le 1er janvier 2002 dans douze pays. Ils remplacent le franc en France, la peseta en Espagne, le mark en Allemagne, la lire en Italie. En 2026, une vingtaine de pays de l’Union utilisent l’euro. Chaque pièce a une face commune et une face propre au pays qui l’a frappée.\n\nDans l’**espace Schengen**, on passe d’un pays à l’autre sans contrôle à la frontière, en temps normal. Un pays peut remettre des contrôles pour un temps.',
            es: 'El **euro** es una moneda común. Las monedas y los billetes llegan el 1 de enero de 2002 a doce países. Reemplazan al franco en Francia, a la peseta en España, al marco en Alemania, a la lira en Italia. En 2026, una veintena de países de la Unión usan el euro. Cada moneda tiene una cara común y una cara propia del país que la acuñó.\n\nEn el **espacio Schengen**, se pasa de un país a otro sin control en la frontera, en tiempos normales. Un país puede volver a poner controles por un tiempo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que l’Union change dans la vie quotidienne',
            es: 'Lo que la Unión cambia en la vida diaria',
          },
          headers: [
            { fr: 'Dans la vie', es: 'En la vida' },
            { fr: 'Ce qui change', es: 'Lo que cambia' },
          ],
          rows: [
            [
              { fr: 'L’argent', es: 'El dinero' },
              {
                fr: 'L’euro, dans une vingtaine de pays',
                es: 'El euro, en una veintena de países',
              },
            ],
            [
              { fr: 'Les voyages', es: 'Los viajes' },
              {
                fr: 'Pas de contrôle aux frontières entre les pays de l’espace Schengen, en temps normal',
                es: 'Sin control en las fronteras entre los países del espacio Schengen, en tiempos normales',
              },
            ],
            [
              { fr: 'Les études', es: 'Los estudios' },
              {
                fr: 'Le programme Erasmus, créé en 1987, aide des jeunes à étudier dans un autre pays.',
                es: 'El programa Erasmus, creado en 1987, ayuda a jóvenes a estudiar en otro país.',
              },
            ],
            [
              { fr: 'Le travail', es: 'El trabajo' },
              {
                fr: 'Un citoyen d’un pays de l’Union peut vivre et travailler dans un autre.',
                es: 'Un ciudadano de un país de la Unión puede vivir y trabajar en otro.',
              },
            ],
            [
              { fr: 'Le téléphone', es: 'El teléfono' },
              {
                fr: 'Depuis 2017, appeler depuis un autre pays de l’Union coûte le même prix qu’à la maison.',
                es: 'Desde 2017, llamar desde otro país de la Unión cuesta lo mismo que en casa.',
              },
            ],
            [
              { fr: 'Les jouets', es: 'Los juguetes' },
              {
                fr: 'Le marquage CE : le fabricant déclare respecter les règles européennes de sécurité.',
                es: 'La marca CE: el fabricante declara que respeta las reglas europeas de seguridad.',
              },
            ],
            [
              { fr: 'Les chargeurs', es: 'Los cargadores' },
              {
                fr: 'Depuis fin 2024, les téléphones neufs vendus dans l’Union se rechargent tous avec un câble USB-C.',
                es: 'Desde fines de 2024, todos los celulares nuevos que se venden en la Unión se cargan con un cable USB-C.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Europe et Union européenne',
            es: 'Europa y Unión Europea',
          },
          body: {
            fr: 'L’Europe est un continent de plus de quarante pays. L’Union européenne en réunit 27. La Suisse, la Norvège, l’Islande ou la Serbie sont en Europe, mais pas dans l’Union. Et tous les pays de l’Union n’ont pas l’euro : le Danemark, la Suède ou la Pologne gardent leur monnaie.',
            es: 'Europa es un continente de más de cuarenta países. La Unión Europea reúne a 27. Suiza, Noruega, Islandia o Serbia están en Europa, pero no en la Unión. Y no todos los países de la Unión tienen el euro: Dinamarca, Suecia o Polonia conservan su moneda.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-europe-union',
            kind: 'truefalse',
            prompt: {
              fr: 'Tous les pays d’Europe font partie de l’Union européenne.',
              es: 'Todos los países de Europa forman parte de la Unión Europea.',
            },
            answer: false,
            hint: {
              fr: 'Compare le nombre de pays d’Europe et le nombre de pays de l’Union.',
              es: 'Compara el número de países de Europa y el número de países de la Unión.',
            },
            explanation: {
              fr: 'Faux. L’Europe compte plus de quarante pays, l’Union 27. La Suisse et la Norvège, par exemple, n’en font pas partie.',
              es: 'Falso. Europa tiene más de cuarenta países y la Unión 27. Suiza y Noruega, por ejemplo, no forman parte de ella.',
            },
          },
        },
      ],
    },
    {
      id: 'qui-decide',
      title: {
        fr: 'Savoir qui décide dans l’Union et reconnaître ses symboles',
        es: 'Saber quién decide en la Unión y reconocer sus símbolos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Depuis 1979, les citoyens élisent directement les députés du **Parlement européen**, tous les 5 ans. Le Parlement se réunit à Strasbourg et à Bruxelles. Le premier Parlement élu choisit pour présidente une Française, Simone Veil. Adolescente, elle avait survécu à sa déportation à Auschwitz.',
            es: 'Desde 1979, los ciudadanos eligen directamente a los diputados del **Parlamento Europeo**, cada 5 años. El Parlamento se reúne en Estrasburgo y en Bruselas. El primer Parlamento elegido escoge como presidenta a una francesa, Simone Veil. De adolescente, había sobrevivido a su deportación a Auschwitz.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Comment naît une règle européenne',
            es: 'Cómo nace una regla europea',
          },
          steps: [
            {
              text: {
                fr: 'La **Commission européenne**, à Bruxelles, propose une règle.',
                es: 'La **Comisión Europea**, en Bruselas, propone una regla.',
              },
            },
            {
              text: {
                fr: 'Les députés du Parlement européen en débattent et la votent.',
                es: 'Los diputados del Parlamento Europeo la debaten y la votan.',
              },
            },
            {
              text: {
                fr: 'Les ministres des 27 pays la votent aussi, réunis au Conseil de l’Union.',
                es: 'Los ministros de los 27 países también la votan, reunidos en el Consejo de la Unión.',
              },
            },
            {
              text: {
                fr: 'Si le Parlement et le Conseil sont d’accord, la règle s’applique dans tous les pays de l’Union.',
                es: 'Si el Parlamento y el Consejo están de acuerdo, la regla se aplica en todos los países de la Unión.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les symboles de l’Union',
            es: 'Los símbolos de la Unión',
          },
          headers: [
            { fr: 'Symbole', es: 'Símbolo' },
            { fr: 'Ce que c’est', es: 'Qué es' },
          ],
          rows: [
            [
              { fr: 'Le drapeau', es: 'La bandera' },
              {
                fr: '12 étoiles dorées en cercle sur fond bleu. Le nombre 12 ne change pas quand des pays entrent.',
                es: '12 estrellas doradas en círculo sobre fondo azul. El número 12 no cambia cuando entran países.',
              },
            ],
            [
              { fr: 'L’hymne', es: 'El himno' },
              {
                fr: 'L’« Ode à la joie », tirée de la 9e symphonie de Beethoven, jouée sans paroles',
                es: 'La «Oda a la alegría», tomada de la 9.ª sinfonía de Beethoven, tocada sin letra',
              },
            ],
            [
              { fr: 'La devise', es: 'El lema' },
              {
                fr: '« Unie dans la diversité »',
                es: '«Unida en la diversidad»',
              },
            ],
            [
              { fr: 'La journée de l’Europe', es: 'El día de Europa' },
              {
                fr: 'Le 9 mai, en souvenir de la déclaration Schuman',
                es: 'El 9 de mayo, en recuerdo de la declaración Schuman',
              },
            ],
            [
              { fr: 'Les langues', es: 'Las lenguas' },
              {
                fr: '24 langues officielles',
                es: '24 lenguas oficiales',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les Européens ne sont pas toujours d’accord sur ce que l’Union doit faire. Certains veulent qu’elle décide de plus de choses, d’autres de moins. Ils en débattent et votent aux élections européennes.',
            es: 'Los europeos no siempre están de acuerdo sobre lo que la Unión debe hacer. Algunos quieren que decida sobre más cosas y otros sobre menos. Lo debaten y votan en las elecciones europeas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-commission',
            kind: 'choice',
            prompt: {
              fr: 'Que fait la Commission européenne ?',
              es: '¿Qué hace la Comisión Europea?',
            },
            options: [
              {
                id: 'propose',
                text: {
                  fr: 'Elle propose les règles européennes.',
                  es: 'Propone las reglas europeas.',
                },
              },
              {
                id: 'elit',
                text: {
                  fr: 'Elle élit les députés européens.',
                  es: 'Elige a los diputados europeos.',
                },
              },
              {
                id: 'seule',
                text: {
                  fr: 'Elle vote seule toutes les règles.',
                  es: 'Vota sola todas las reglas.',
                },
              },
            ],
            answer: 'propose',
            hint: {
              fr: 'Relis la première étape de la naissance d’une règle.',
              es: 'Vuelve a leer el primer paso del nacimiento de una regla.',
            },
            explanation: {
              fr: 'La Commission propose. Le Parlement et les ministres des 27 pays votent. Ce sont les citoyens qui élisent les députés.',
              es: 'La Comisión propone. El Parlamento y los ministros de los 27 países votan. Son los ciudadanos quienes eligen a los diputados.',
            },
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Remets en ordre 70 ans de construction européenne',
            es: 'Ordena 70 años de construcción europea',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: 1945,
            end: 2026,
            events: [
              {
                year: 1950,
                label: {
                  fr: 'Déclaration Schuman',
                  es: 'Declaración Schuman',
                },
              },
              {
                year: 1951,
                label: {
                  fr: 'Six pays créent la CECA',
                  es: 'Seis países crean la CECA',
                },
              },
              {
                year: 1957,
                label: {
                  fr: 'Traités de Rome : la CEE',
                  es: 'Tratados de Roma: la CEE',
                },
              },
              {
                year: 1973,
                label: {
                  fr: 'Premier élargissement, à 9 pays',
                  es: 'Primera ampliación, a 9 países',
                },
              },
              {
                year: 1979,
                label: {
                  fr: 'Première élection du Parlement européen',
                  es: 'Primera elección del Parlamento Europeo',
                },
              },
              {
                year: 1992,
                label: {
                  fr: 'Traité de Maastricht : l’Union européenne',
                  es: 'Tratado de Maastricht: la Unión Europea',
                },
              },
              {
                year: 2002,
                label: {
                  fr: 'Pièces et billets en euros',
                  es: 'Monedas y billetes en euros',
                },
              },
              {
                year: 2004,
                label: {
                  fr: 'Dix nouveaux pays entrent',
                  es: 'Entran diez nuevos países',
                },
              },
              {
                year: 2020,
                label: {
                  fr: 'Départ du Royaume-Uni',
                  es: 'Salida del Reino Unido',
                },
              },
            ],
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Entre 1870 et 1945, la France et ses voisins allemands se font la guerre trois fois. Après 1945, des pays d’Europe s’unissent pour rendre la guerre impossible entre eux.',
      es: 'Entre 1870 y 1945, Francia y sus vecinos alemanes se hacen la guerra tres veces. Después de 1945, algunos países de Europa se unen para que la guerra entre ellos sea imposible.',
    },
    {
      fr: 'En 1951 (CECA) puis en 1957 (traités de Rome), six **pays fondateurs** s’associent : France, Allemagne de l’Ouest, Italie, Belgique, Pays-Bas, Luxembourg.',
      es: 'En 1951 (CECA) y luego en 1957 (tratados de Roma), seis **países fundadores** se asocian: Francia, Alemania Occidental, Italia, Bélgica, Países Bajos, Luxemburgo.',
    },
    {
      fr: 'Par des **élargissements** successifs, l’Union passe de 6 à 28 pays. Depuis le départ du Royaume-Uni en 2020, elle en compte 27.',
      es: 'Con **ampliaciones** sucesivas, la Unión pasa de 6 a 28 países. Desde la salida del Reino Unido en 2020, tiene 27.',
    },
    {
      fr: 'L’Union change la vie quotidienne : l’**euro** dans une vingtaine de pays, des frontières sans contrôle en temps normal, le droit d’étudier et de travailler dans un autre pays.',
      es: 'La Unión cambia la vida diaria: el **euro** en una veintena de países, fronteras sin control en tiempos normales, el derecho a estudiar y trabajar en otro país.',
    },
    {
      fr: 'Les citoyens élisent le **Parlement européen** tous les 5 ans. Le drapeau aux 12 étoiles et le 9 mai sont des symboles de l’Union.',
      es: 'Los ciudadanos eligen el **Parlamento Europeo** cada 5 años. La bandera de las 12 estrellas y el 9 de mayo son símbolos de la Unión.',
    },
  ],
  terms: [
    {
      term: { fr: 'traité', es: 'tratado' },
      definition: {
        fr: 'Un accord écrit et signé entre plusieurs pays.',
        es: 'Un acuerdo escrito y firmado entre varios países.',
      },
    },
    {
      term: { fr: 'pays fondateurs', es: 'países fundadores' },
      definition: {
        fr: 'Les six pays qui commencent la construction européenne en 1951.',
        es: 'Los seis países que empiezan la construcción europea en 1951.',
      },
    },
    {
      term: { fr: 'droits de douane', es: 'aranceles' },
      definition: {
        fr: 'Une taxe payée quand une marchandise passe une frontière.',
        es: 'Un impuesto que se paga cuando una mercancía cruza una frontera.',
      },
    },
    {
      term: { fr: 'élargissement', es: 'ampliación' },
      definition: {
        fr: 'L’entrée de nouveaux pays dans l’Union.',
        es: 'La entrada de nuevos países en la Unión.',
      },
    },
    {
      term: { fr: 'euro', es: 'euro' },
      definition: {
        fr: 'La monnaie commune d’une vingtaine de pays de l’Union, en pièces et billets depuis 2002.',
        es: 'La moneda común de una veintena de países de la Unión, en monedas y billetes desde 2002.',
      },
    },
    {
      term: { fr: 'espace Schengen', es: 'espacio Schengen' },
      definition: {
        fr: 'Les pays entre lesquels on passe la frontière sans contrôle, en temps normal.',
        es: 'Los países entre los que se cruza la frontera sin control, en tiempos normales.',
      },
    },
    {
      term: { fr: 'Parlement européen', es: 'Parlamento Europeo' },
      definition: {
        fr: 'L’assemblée de députés élus par les citoyens de l’Union tous les 5 ans.',
        es: 'La asamblea de diputados elegidos por los ciudadanos de la Unión cada 5 años.',
      },
    },
  ],
  practice: [
    {
      id: 'dates-cles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque date à l’événement.',
        es: 'Une cada fecha con el acontecimiento.',
      },
      pairs: [
        {
          id: 'schuman',
          left: '1950',
          right: { fr: 'Déclaration Schuman', es: 'Declaración Schuman' },
        },
        {
          id: 'ceca',
          left: '1951',
          right: { fr: 'Création de la CECA', es: 'Creación de la CECA' },
        },
        {
          id: 'rome',
          left: '1957',
          right: { fr: 'Traités de Rome', es: 'Tratados de Roma' },
        },
        {
          id: 'euro',
          left: '2002',
          right: {
            fr: 'Pièces et billets en euros',
            es: 'Monedas y billetes en euros',
          },
        },
      ],
      hint: {
        fr: 'La proposition vient avant le traité qui la réalise.',
        es: 'La propuesta viene antes del tratado que la hace realidad.',
      },
      explanation: {
        fr: 'Schuman propose en 1950, la CECA naît en 1951, la CEE en 1957 avec les traités de Rome, et l’euro arrive dans les porte-monnaie en 2002.',
        es: 'Schuman propone en 1950, la CECA nace en 1951, la CEE en 1957 con los tratados de Roma, y el euro llega a los bolsillos en 2002.',
      },
    },
    {
      id: 'combien-fondateurs',
      kind: 'choice',
      prompt: {
        fr: 'Combien de pays fondent la CECA en 1951 ?',
        es: '¿Cuántos países fundan la CECA en 1951?',
      },
      options: [
        { id: 'six', text: '6' },
        { id: 'douze', text: '12' },
        { id: 'deux', text: '2' },
        { id: 'vingt-sept', text: '27' },
      ],
      answer: 'six',
      hint: {
        fr: 'On parle des « pays fondateurs ». Compte-les dans la liste.',
        es: 'Se habla de los «países fundadores». Cuéntalos en la lista.',
      },
      explanation: {
        fr: 'Six pays : France, Allemagne de l’Ouest, Italie, Belgique, Pays-Bas, Luxembourg. 12, ce sont les étoiles du drapeau ; 27, les pays de l’Union en 2026.',
        es: 'Seis países: Francia, Alemania Occidental, Italia, Bélgica, Países Bajos, Luxemburgo. 12 son las estrellas de la bandera; 27, los países de la Unión en 2026.',
      },
    },
    {
      id: 'douze-etoiles',
      kind: 'truefalse',
      prompt: {
        fr: 'Les 12 étoiles du drapeau européen représentent 12 pays.',
        es: 'Las 12 estrellas de la bandera europea representan 12 países.',
      },
      answer: false,
      hint: {
        fr: 'Combien de pays compte l’Union en 2026 ? Le drapeau a-t-il changé ?',
        es: '¿Cuántos países tiene la Unión en 2026? ¿Cambió la bandera?',
      },
      explanation: {
        fr: 'Faux. Le nombre 12 est un symbole d’unité. Il reste le même quand des pays entrent ou sortent.',
        es: 'Falso. El número 12 es un símbolo de unidad. Sigue igual cuando entran o salen países.',
      },
    },
    {
      id: 'dans-l-union',
      kind: 'classify',
      prompt: {
        fr: 'Ce pays fait-il partie de l’Union européenne en 2026 ?',
        es: '¿Este país forma parte de la Unión Europea en 2026?',
      },
      categories: [
        { id: 'membre', label: { fr: 'Dans l’Union', es: 'En la Unión' } },
        {
          id: 'hors',
          label: { fr: 'Hors de l’Union', es: 'Fuera de la Unión' },
        },
      ],
      items: [
        {
          id: 'france',
          text: { fr: 'France', es: 'Francia' },
          category: 'membre',
        },
        {
          id: 'espagne',
          text: { fr: 'Espagne', es: 'España' },
          category: 'membre',
        },
        {
          id: 'pologne',
          text: { fr: 'Pologne', es: 'Polonia' },
          category: 'membre',
        },
        {
          id: 'suede',
          text: { fr: 'Suède', es: 'Suecia' },
          category: 'membre',
        },
        { id: 'suisse', text: { fr: 'Suisse', es: 'Suiza' }, category: 'hors' },
        {
          id: 'norvege',
          text: { fr: 'Norvège', es: 'Noruega' },
          category: 'hors',
        },
        {
          id: 'royaume-uni',
          text: { fr: 'Royaume-Uni', es: 'Reino Unido' },
          category: 'hors',
        },
        {
          id: 'islande',
          text: { fr: 'Islande', es: 'Islandia' },
          category: 'hors',
        },
      ],
      hint: {
        fr: 'Pense au pays qui est parti en 2020, et aux pays d’Europe restés en dehors.',
        es: 'Piensa en el país que se fue en 2020 y en los países de Europa que se quedaron fuera.',
      },
      explanation: {
        fr: 'France, Espagne, Pologne et Suède sont membres. La Suisse, la Norvège et l’Islande sont en Europe sans être dans l’Union. Le Royaume-Uni l’a quittée en 2020.',
        es: 'Francia, España, Polonia y Suecia son miembros. Suiza, Noruega e Islandia están en Europa sin estar en la Unión. El Reino Unido salió en 2020.',
      },
    },
    {
      id: 'ordre-elargissements',
      kind: 'order',
      prompt: {
        fr: 'Range ces étapes de la plus ancienne à la plus récente.',
        es: 'Ordena estas etapas de la más antigua a la más reciente.',
      },
      items: [
        {
          id: 'premier',
          text: {
            fr: 'Entrée du Royaume-Uni, de l’Irlande et du Danemark',
            es: 'Entrada del Reino Unido, Irlanda y Dinamarca',
          },
        },
        {
          id: 'iberique',
          text: {
            fr: 'Entrée de l’Espagne et du Portugal',
            es: 'Entrada de España y Portugal',
          },
        },
        {
          id: 'est',
          text: {
            fr: 'Entrée de dix pays, dont la Pologne',
            es: 'Entrada de diez países, entre ellos Polonia',
          },
        },
        {
          id: 'croatie',
          text: {
            fr: 'Entrée de la Croatie',
            es: 'Entrada de Croacia',
          },
        },
        {
          id: 'depart',
          text: {
            fr: 'Départ du Royaume-Uni',
            es: 'Salida del Reino Unido',
          },
        },
      ],
      hint: {
        fr: 'Le Royaume-Uni apparaît deux fois : il ne peut pas partir avant d’être entré.',
        es: 'El Reino Unido aparece dos veces: no puede salir antes de haber entrado.',
      },
      explanation: {
        fr: '1973 (Royaume-Uni, Irlande, Danemark), 1986 (Espagne, Portugal), 2004 (dix pays), 2013 (Croatie), 2020 (départ du Royaume-Uni).',
        es: '1973 (Reino Unido, Irlanda, Dinamarca), 1986 (España, Portugal), 2004 (diez países), 2013 (Croacia), 2020 (salida del Reino Unido).',
      },
    },
    {
      id: 'vie-quotidienne',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce que l’Union européenne change dans la vie quotidienne ?',
        es: '¿Qué cambia la Unión Europea en la vida diaria?',
      },
      options: [
        {
          id: 'euro',
          text: {
            fr: 'Payer en euros dans une vingtaine de pays',
            es: 'Pagar en euros en una veintena de países',
          },
        },
        {
          id: 'frontieres',
          text: {
            fr: 'Passer les frontières entre les pays de l’espace Schengen sans contrôle, en temps normal',
            es: 'Cruzar las fronteras entre los países del espacio Schengen sin control, en tiempos normales',
          },
        },
        {
          id: 'telephone',
          text: {
            fr: 'Téléphoner depuis un autre pays de l’Union au prix de chez soi',
            es: 'Llamar desde otro país de la Unión al precio de casa',
          },
        },
        {
          id: 'langue',
          text: {
            fr: 'Parler la même langue partout',
            es: 'Hablar el mismo idioma en todas partes',
          },
        },
        {
          id: 'president',
          text: {
            fr: 'Élire le président d’un autre pays',
            es: 'Elegir al presidente de otro país',
          },
        },
      ],
      answers: ['euro', 'frontieres', 'telephone'],
      hint: {
        fr: 'Pense au voyage de Zoé en Espagne.',
        es: 'Piensa en el viaje de Zoé a España.',
      },
      explanation: {
        fr: 'L’euro, les frontières ouvertes et le téléphone au même prix font partie de la vie quotidienne. L’Union a 24 langues officielles, et chaque pays garde ses propres élections.',
        es: 'El euro, las fronteras abiertas y el teléfono al mismo precio forman parte de la vida diaria. La Unión tiene 24 lenguas oficiales y cada país mantiene sus propias elecciones.',
      },
    },
    {
      id: 'traites-de-rome',
      kind: 'cloze',
      prompt: {
        fr: 'Complète.',
        es: 'Completa.',
      },
      text: {
        fr: 'En 1957, six pays signent les traités de {1}. Ils créent la {2}, un marché commun où les marchandises circulent peu à peu sans {3}.',
        es: 'En 1957, seis países firman los tratados de {1}. Crean la {2}, un mercado común donde las mercancías circulan poco a poco sin {3}.',
      },
      gaps: [
        { id: '1', options: ['Rome', 'Maastricht', 'Versailles'], answer: 0 },
        { id: '2', options: ['CEE', 'ONU', 'RDA'], answer: 0 },
        {
          id: '3',
          options: [
            { fr: 'droits de douane', es: 'aranceles' },
            { fr: 'camions', es: 'camiones' },
            { fr: 'monnaie', es: 'moneda' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Maastricht, c’est 1992 ; Versailles, c’est la paix de 1919.',
        es: 'Maastricht es 1992; Versalles es la paz de 1919.',
      },
      explanation: {
        fr: 'Les traités de Rome créent la CEE, la Communauté économique européenne. Les marchandises y passent les frontières sans droits de douane.',
        es: 'Los tratados de Roma crean la CEE, la Comunidad Económica Europea. Allí las mercancías cruzan las fronteras sin aranceles.',
      },
    },
    {
      id: 'dix-pays',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En 2004, l’Union passe de 15 à 25 pays. Combien de pays entrent cette année-là ?',
        es: 'En 2004, la Unión pasa de 15 a 25 países. ¿Cuántos países entran ese año?',
      },
      answers: ['10'],
      hint: {
        fr: 'Calcule l’écart entre 15 et 25.',
        es: 'Calcula la diferencia entre 15 y 25.',
      },
      explanation: {
        fr: '25 − 15 = 10. Dix pays entrent en 2004, le plus grand élargissement de l’histoire de l’Union.',
        es: '25 − 15 = 10. Diez países entran en 2004, la mayor ampliación de la historia de la Unión.',
      },
    },
    {
      id: 'democratie',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi la Grèce, l’Espagne et le Portugal n’entrent-ils que dans les années 1980 ?',
        es: '¿Por qué Grecia, España y Portugal solo entran en la década de 1980?',
      },
      options: [
        {
          id: 'dictature',
          text: {
            fr: 'Ils étaient des dictatures jusqu’aux années 1970 ; il faut être une démocratie pour entrer.',
            es: 'Eran dictaduras hasta la década de 1970; hay que ser una democracia para entrar.',
          },
        },
        {
          id: 'loin',
          text: {
            fr: 'Ils sont trop loin de la France.',
            es: 'Están demasiado lejos de Francia.',
          },
        },
        {
          id: 'euro',
          text: {
            fr: 'Ils n’avaient pas encore l’euro.',
            es: 'Todavía no tenían el euro.',
          },
        },
      ],
      answer: 'dictature',
      hint: {
        fr: 'Relis la condition pour être accepté dans l’Union.',
        es: 'Vuelve a leer la condición para ser aceptado en la Unión.',
      },
      explanation: {
        fr: 'Ces trois pays sortent de dictatures au milieu des années 1970. Devenus des démocraties, ils entrent en 1981 et en 1986. L’euro n’existe qu’à partir de 1999.',
        es: 'Estos tres países salen de dictaduras a mediados de la década de 1970. Ya democráticos, entran en 1981 y en 1986. El euro existe recién a partir de 1999.',
      },
    },
    {
      id: 'anniversaire-rome',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En 2027, on fêtera l’anniversaire des traités de Rome, signés en 1957. Combien d’années se seront écoulées depuis leur signature ?',
        es: 'En 2027 se celebrará el aniversario de los tratados de Roma, firmados en 1957. ¿Cuántos años cumplirán?',
      },
      answers: ['70'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Soustrais l’année de la signature de l’année de la fête.',
        es: 'Resta el año de la firma del año de la celebración.',
      },
      explanation: {
        fr: '2027 − 1957 = 70. Les traités de Rome auront 70 ans.',
        es: '2027 − 1957 = 70. Los tratados de Roma cumplirán 70 años.',
      },
    },
    {
      id: 'strasbourg-kehl',
      kind: 'choice',
      prompt: {
        fr: 'Nadia habite à Strasbourg. Elle va voir sa tante à Kehl, en Allemagne, juste de l’autre côté du Rhin. Que doit-elle prévoir pour payer ?',
        es: 'Nadia vive en Estrasburgo, Francia. Va a ver a su tía en Kehl, en Alemania, justo al otro lado del Rin. ¿Qué debe prever para pagar?',
      },
      options: [
        {
          id: 'rien',
          text: {
            fr: 'Rien de spécial : on paie en euros des deux côtés.',
            es: 'Nada especial: se paga en euros de los dos lados.',
          },
        },
        {
          id: 'marks',
          text: {
            fr: 'Changer ses euros en marks allemands.',
            es: 'Cambiar sus euros por marcos alemanes.',
          },
        },
        {
          id: 'francs',
          text: {
            fr: 'Changer ses euros en francs suisses.',
            es: 'Cambiar sus euros por francos suizos.',
          },
        },
      ],
      answer: 'rien',
      hint: {
        fr: 'La France et l’Allemagne utilisent-elles la même monnaie depuis 2002 ?',
        es: '¿Francia y Alemania usan la misma moneda desde 2002?',
      },
      explanation: {
        fr: 'La France et l’Allemagne utilisent l’euro. Le mark a disparu en 2002, et le franc suisse est la monnaie de la Suisse, qui n’est pas dans l’Union.',
        es: 'Francia y Alemania usan el euro. El marco desapareció en 2002, y el franco suizo es la moneda de Suiza, que no está en la Unión.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-schuman',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le but de la déclaration Schuman, le 9 mai 1950 ?',
        es: '¿Cuál es el objetivo de la declaración Schuman, el 9 de mayo de 1950?',
      },
      options: [
        {
          id: 'paix',
          text: {
            fr: 'Rendre la guerre impossible entre la France et l’Allemagne en mettant en commun le charbon et l’acier',
            es: 'Hacer imposible la guerra entre Francia y Alemania poniendo en común el carbón y el acero',
          },
        },
        {
          id: 'euro',
          text: {
            fr: 'Créer une monnaie commune, l’euro',
            es: 'Crear una moneda común, el euro',
          },
        },
        {
          id: 'territoire',
          text: {
            fr: 'Agrandir le territoire de la France',
            es: 'Agrandar el territorio de Francia',
          },
        },
      ],
      answer: 'paix',
      explanation: {
        fr: 'Robert Schuman propose de partager le charbon et l’acier, qui servent à faire la guerre. Le but est la paix. L’euro n’arrive que bien plus tard.',
        es: 'Robert Schuman propone compartir el carbón y el acero, que sirven para hacer la guerra. El objetivo es la paz. El euro llega mucho más tarde.',
      },
    },
    {
      id: 'quiz-trois-guerres',
      kind: 'truefalse',
      prompt: {
        fr: 'Entre 1870 et 1945, la France et ses voisins allemands se sont fait la guerre trois fois.',
        es: 'Entre 1870 y 1945, Francia y sus vecinos alemanes se hicieron la guerra tres veces.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : en 1870, en 1914-1918 et en 1939-1945. C’est pour cela que la paix entre ces deux pays est au départ de la construction européenne.',
        es: 'Verdadero: en 1870, en 1914-1918 y en 1939-1945. Por eso la paz entre estos dos países está en el origen de la construcción europea.',
      },
    },
    {
      id: 'quiz-rome',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En quelle année les traités de Rome sont-ils signés ?',
        es: '¿En qué año se firman los tratados de Roma?',
      },
      answers: ['1957'],
      explanation: {
        fr: 'Les traités de Rome sont signés le 25 mars 1957. Ils créent la CEE.',
        es: 'Los tratados de Roma se firman el 25 de marzo de 1957. Crean la CEE.',
      },
    },
    {
      id: 'quiz-pas-fondateur',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces pays n’est pas un des six pays fondateurs ?',
        es: '¿Cuál de estos países no es uno de los seis países fundadores?',
      },
      options: [
        { id: 'espagne', text: { fr: 'Espagne', es: 'España' } },
        { id: 'italie', text: { fr: 'Italie', es: 'Italia' } },
        { id: 'pays-bas', text: { fr: 'Pays-Bas', es: 'Países Bajos' } },
        { id: 'luxembourg', text: { fr: 'Luxembourg', es: 'Luxemburgo' } },
      ],
      answer: 'espagne',
      explanation: {
        fr: 'L’Espagne entre en 1986, après la fin de sa dictature. L’Italie, les Pays-Bas et le Luxembourg sont des fondateurs.',
        es: 'España entra en 1986, después del fin de su dictadura. Italia, los Países Bajos y Luxemburgo son fundadores.',
      },
    },
    {
      id: 'quiz-1986',
      kind: 'choice',
      prompt: {
        fr: 'Quels pays entrent dans la Communauté en 1986 ?',
        es: '¿Qué países entran en la Comunidad en 1986?',
      },
      options: [
        {
          id: 'iberique',
          text: { fr: 'L’Espagne et le Portugal', es: 'España y Portugal' },
        },
        {
          id: 'ru-irlande',
          text: {
            fr: 'Le Royaume-Uni et l’Irlande',
            es: 'El Reino Unido e Irlanda',
          },
        },
        {
          id: 'pologne-hongrie',
          text: { fr: 'La Pologne et la Hongrie', es: 'Polonia y Hungría' },
        },
        {
          id: 'suisse-norvege',
          text: { fr: 'La Suisse et la Norvège', es: 'Suiza y Noruega' },
        },
      ],
      answer: 'iberique',
      explanation: {
        fr: 'L’Espagne et le Portugal entrent en 1986. Le Royaume-Uni et l’Irlande sont entrés en 1973, la Pologne et la Hongrie en 2004. La Suisse et la Norvège ne sont pas membres.',
        es: 'España y Portugal entran en 1986. El Reino Unido e Irlanda entraron en 1973, Polonia y Hungría en 2004. Suiza y Noruega no son miembros.',
      },
    },
    {
      id: 'quiz-depart',
      kind: 'truefalse',
      prompt: {
        fr: 'Le Royaume-Uni a quitté l’Union européenne en 2020.',
        es: 'El Reino Unido salió de la Unión Europea en 2020.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Après un référendum en 2016, le Royaume-Uni est parti le 31 janvier 2020. L’Union est alors passée de 28 à 27 pays.',
        es: 'Verdadero. Después de un referéndum en 2016, el Reino Unido salió el 31 de enero de 2020. La Unión pasó entonces de 28 a 27 países.',
      },
    },
    {
      id: 'quiz-quotidien',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque domaine à ce que l’Union y change.',
        es: 'Une cada ámbito con lo que la Unión cambia en él.',
      },
      pairs: [
        {
          id: 'argent',
          left: { fr: 'L’argent', es: 'El dinero' },
          right: { fr: 'l’euro', es: 'el euro' },
        },
        {
          id: 'voyages',
          left: { fr: 'Les voyages', es: 'Los viajes' },
          right: { fr: 'l’espace Schengen', es: 'el espacio Schengen' },
        },
        {
          id: 'etudes',
          left: { fr: 'Les études', es: 'Los estudios' },
          right: { fr: 'le programme Erasmus', es: 'el programa Erasmus' },
        },
        {
          id: 'jouets',
          left: { fr: 'Les jouets', es: 'Los juguetes' },
          right: { fr: 'le marquage CE', es: 'la marca CE' },
        },
      ],
      explanation: {
        fr: 'L’euro pour payer, l’espace Schengen pour passer les frontières, Erasmus pour étudier ailleurs, le marquage CE pour des règles de sécurité communes.',
        es: 'El euro para pagar, el espacio Schengen para cruzar las fronteras, Erasmus para estudiar en otro lugar, la marca CE para reglas de seguridad comunes.',
      },
    },
    {
      id: 'quiz-deputes',
      kind: 'choice',
      prompt: {
        fr: 'Qui élit les députés du Parlement européen ?',
        es: '¿Quién elige a los diputados del Parlamento Europeo?',
      },
      options: [
        {
          id: 'citoyens',
          text: {
            fr: 'Les citoyens des pays de l’Union, tous les 5 ans',
            es: 'Los ciudadanos de los países de la Unión, cada 5 años',
          },
        },
        {
          id: 'commission',
          text: {
            fr: 'La Commission européenne',
            es: 'La Comisión Europea',
          },
        },
        {
          id: 'presidents',
          text: {
            fr: 'Les présidents des 27 pays',
            es: 'Los presidentes de los 27 países',
          },
        },
      ],
      answer: 'citoyens',
      explanation: {
        fr: 'Depuis 1979, les citoyens élisent directement leurs députés européens, tous les 5 ans. La Commission, elle, propose les règles.',
        es: 'Desde 1979, los ciudadanos eligen directamente a sus diputados europeos, cada 5 años. La Comisión, en cambio, propone las reglas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'neuf-mai',
      front: {
        fr: 'Que s’est-il passé le 9 mai 1950 ?',
        es: '¿Qué pasó el 9 de mayo de 1950?',
      },
      back: {
        fr: 'La déclaration Schuman : mettre en commun le charbon et l’acier pour rendre la guerre impossible. C’est la journée de l’Europe.',
        es: 'La declaración Schuman: poner en común el carbón y el acero para hacer imposible la guerra. Es el día de Europa.',
      },
    },
    {
      id: 'ceca',
      front: {
        fr: 'Que crée le traité de Paris en 1951 ?',
        es: '¿Qué crea el tratado de París en 1951?',
      },
      back: {
        fr: 'La CECA, la Communauté européenne du charbon et de l’acier, avec six pays.',
        es: 'La CECA, la Comunidad Europea del Carbón y del Acero, con seis países.',
      },
    },
    {
      id: 'rome',
      front: {
        fr: 'Que créent les traités de Rome en 1957 ?',
        es: '¿Qué crean los tratados de Roma en 1957?',
      },
      back: {
        fr: 'La CEE, un marché commun sans droits de douane entre les six pays.',
        es: 'La CEE, un mercado común sin aranceles entre los seis países.',
      },
    },
    {
      id: 'fondateurs',
      front: {
        fr: 'Quels sont les six pays fondateurs ?',
        es: '¿Cuáles son los seis países fundadores?',
      },
      back: {
        fr: 'France, Allemagne de l’Ouest, Italie, Belgique, Pays-Bas, Luxembourg.',
        es: 'Francia, Alemania Occidental, Italia, Bélgica, Países Bajos, Luxemburgo.',
      },
    },
    {
      id: 'vingt-sept',
      front: {
        fr: 'Combien de pays compte l’Union européenne en 2026 ?',
        es: '¿Cuántos países tiene la Unión Europea en 2026?',
      },
      back: {
        fr: '27 pays, depuis le départ du Royaume-Uni en 2020.',
        es: '27 países, desde la salida del Reino Unido en 2020.',
      },
    },
    {
      id: 'euro',
      front: {
        fr: 'Depuis quand utilise-t-on les pièces et les billets en euros ?',
        es: '¿Desde cuándo se usan las monedas y los billetes en euros?',
      },
      back: {
        fr: 'Depuis le 1er janvier 2002.',
        es: 'Desde el 1 de enero de 2002.',
      },
    },
    {
      id: 'drapeau',
      front: {
        fr: 'Combien d’étoiles a le drapeau européen, et que représentent-elles ?',
        es: '¿Cuántas estrellas tiene la bandera europea y qué representan?',
      },
      back: {
        fr: '12 étoiles, un symbole d’unité. Leur nombre ne dépend pas du nombre de pays.',
        es: '12 estrellas, un símbolo de unidad. Su número no depende del número de países.',
      },
    },
  ],
}
