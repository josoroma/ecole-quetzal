import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_HISTOIRE_GEO_PREMIERS_ETATS_PREMIERES_ECRITURES: Lesson = {
  slug: 'premiers-etats-premieres-ecritures',
  title: {
    fr: 'Mésopotamie et Égypte : voir naître les premiers États et l’écriture',
    es: 'Mesopotamia y Egipto: ver nacer los primeros Estados y la escritura',
  },
  summary: {
    fr: 'Au bord de grands fleuves, des villages deviennent des villes, des rois commandent et des scribes écrivent. Tu vas comparer la Mésopotamie et l’Égypte des pharaons.',
    es: 'A orillas de grandes ríos, las aldeas se vuelven ciudades, los reyes mandan y los escribas escriben. Vas a comparar Mesopotamia y el Egipto de los faraones.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais situer la Mésopotamie et l’Égypte sur une carte et sur une frise.',
      es: 'Sé situar Mesopotamia y Egipto en un mapa y en una línea de tiempo.',
    },
    {
      fr: 'Je sais expliquer ce qu’est un État et ce qu’est une cité-État.',
      es: 'Sé explicar qué es un Estado y qué es una ciudad-Estado.',
    },
    {
      fr: 'Je sais dire où, quand et pourquoi l’écriture a été inventée.',
      es: 'Sé decir dónde, cuándo y por qué se inventó la escritura.',
    },
    {
      fr: 'Je sais présenter un roi ou un pharaon et ses pouvoirs.',
      es: 'Sé presentar a un rey o a un faraón y sus poderes.',
    },
    {
      fr: 'Je sais distinguer le polythéisme du monothéisme.',
      es: 'Sé distinguir el politeísmo del monoteísmo.',
    },
  ],
  programme: ['histoire-geo-2026'],
  sections: [
    {
      id: 'fleuves',
      title: {
        fr: 'Des champs et des villes au bord des fleuves',
        es: 'Campos y ciudades a orillas de los ríos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sans eau, pas de récolte. Tu le vois dans un jardin pendant la saison sèche : il faut arroser. Il y a plus de 5 000 ans, deux régions très sèches nourrissent pourtant beaucoup de monde, grâce à leurs fleuves.\n\nLa **Mésopotamie** s’étend entre le Tigre et l’Euphrate, surtout dans l’Irak actuel. Son nom grec veut dire « le pays entre les fleuves ». L’**Égypte** suit le Nil, au nord-est de l’Afrique. Chaque été, le Nil débordait et déposait sur ses rives une boue fertile, le **limon**.',
            es: 'Sin agua no hay cosecha. Lo ves en un huerto durante la estación seca: hay que regar. Hace más de 5 000 años, dos regiones muy secas alimentan sin embargo a mucha gente, gracias a sus ríos.\n\n**Mesopotamia** se extiende entre el Tigris y el Éufrates, sobre todo en el Irak actual. Su nombre griego quiere decir «el país entre los ríos». **Egipto** sigue el Nilo, en el noreste de África. Cada verano, el Nilo se desbordaba y dejaba en sus orillas un lodo fértil, el **limo** (*limon*).',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Les paysans creusent des canaux pour conduire l’eau jusqu’aux champs : c’est l’**irrigation**. Les récoltes dépassent ce qu’il faut pour manger. Ce surplus nourrit des gens qui ne cultivent pas : artisans, prêtres, soldats.\n\nDes villages grossissent et deviennent des villes. Vers 3000 avant J.-C., Ourouk, en Mésopotamie, compte plusieurs dizaines de milliers d’habitants.',
            es: 'Los campesinos cavan canales para llevar el agua hasta los campos: es la **irrigación** o riego. Las cosechas superan lo necesario para comer. Ese excedente alimenta a gente que no cultiva: artesanos, sacerdotes, soldados.\n\nAlgunas aldeas crecen y se vuelven ciudades. Hacia 3000 a. C., Uruk (*Ourouk*), en Mesopotamia, tiene varias decenas de miles de habitantes.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Situe les deux régions sur la carte',
            es: 'Sitúa las dos regiones en el mapa',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Repère l’Afrique et l’Asie. L’Égypte est au nord-est de l’Afrique ; la Mésopotamie est en Asie, tout près.',
            es: 'Ubica África y Asia. Egipto está en el noreste de África; Mesopotamia está en Asia, muy cerca.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux régions, trois fleuves',
            es: 'Dos regiones, tres ríos',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Mésopotamie', es: 'Mesopotamia' },
            { fr: 'Égypte', es: 'Egipto' },
          ],
          rows: [
            [
              { fr: 'Quels fleuves ?', es: '¿Qué ríos?' },
              { fr: 'le Tigre et l’Euphrate', es: 'el Tigris y el Éufrates' },
              { fr: 'le Nil', es: 'el Nilo' },
            ],
            [
              { fr: 'Quel continent ?', es: '¿Qué continente?' },
              { fr: 'Asie', es: 'Asia' },
              { fr: 'Afrique', es: 'África' },
            ],
            [
              { fr: 'Quel pays aujourd’hui ?', es: '¿Qué país hoy?' },
              { fr: 'surtout l’Irak', es: 'sobre todo Irak' },
              { fr: 'l’Égypte', es: 'Egipto' },
            ],
            [
              {
                fr: 'D’où vient l’eau des champs ?',
                es: '¿De dónde viene el agua de los campos?',
              },
              {
                fr: 'de canaux creusés depuis les fleuves',
                es: 'de canales cavados desde los ríos',
              },
              {
                fr: 'de la crue du Nil, chaque été, puis de canaux',
                es: 'de la crecida del Nilo, cada verano, y luego de canales',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-mesopotamie',
            kind: 'choice',
            prompt: {
              fr: 'Que veut dire le mot « Mésopotamie » ?',
              es: '¿Qué quiere decir la palabra «Mesopotamia»?',
            },
            options: [
              {
                id: 'fleuves',
                text: {
                  fr: '« Le pays entre les fleuves »',
                  es: '«El país entre los ríos»',
                },
              },
              {
                id: 'nil',
                text: { fr: '« Le pays du Nil »', es: '«El país del Nilo»' },
              },
              {
                id: 'rois',
                text: {
                  fr: '« Le pays des rois »',
                  es: '«El país de los reyes»',
                },
              },
            ],
            answer: 'fleuves',
            hint: {
              fr: 'Pense au Tigre et à l’Euphrate.',
              es: 'Piensa en el Tigris y el Éufrates.',
            },
            explanation: {
              fr: 'En grec, Mésopotamie veut dire « le pays entre les fleuves » : le Tigre et l’Euphrate. Le Nil, lui, coule en Égypte.',
              es: 'En griego, Mesopotamia quiere decir «el país entre los ríos»: el Tigris y el Éufrates. El Nilo corre por Egipto.',
            },
          },
        },
      ],
    },
    {
      id: 'etats',
      title: {
        fr: 'Qui commande ? Des cités-États et un royaume',
        es: '¿Quién manda? Ciudades-Estado y un reino',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand des milliers de personnes vivent ensemble, il faut décider qui creuse les canaux, qui garde les réserves de grain, qui défend la ville. Un pouvoir s’installe au-dessus des familles et des villages : l’**État**.\n\nUn État, c’est un territoire, une population et un pouvoir qui se fait obéir de tous. Il a un chef, des lois, une armée. Il prélève des **impôts**, souvent une part des récoltes.',
            es: 'Cuando miles de personas viven juntas, hay que decidir quién cava los canales, quién cuida las reservas de grano, quién defiende la ciudad. Un poder se instala por encima de las familias y las aldeas: el **Estado** (*État*).\n\nUn Estado es un territorio, una población y un poder al que todos obedecen. Tiene un jefe, leyes, un ejército. Cobra **impuestos** (*impôts*), a menudo una parte de las cosechas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Du village à l’État',
            es: 'De la aldea al Estado',
          },
          steps: [
            {
              text: {
                fr: 'Des villages d’agriculteurs irriguent leurs champs. Les récoltes laissent un **surplus**.',
                es: 'Aldeas de agricultores riegan sus campos. Las cosechas dejan un **excedente**.',
              },
            },
            {
              text: {
                fr: 'Le surplus nourrit des artisans, des prêtres, des soldats. Les plus gros villages deviennent des **villes**.',
                es: 'El excedente alimenta a artesanos, sacerdotes, soldados. Las aldeas más grandes se vuelven **ciudades**.',
              },
            },
            {
              text: {
                fr: 'Un chef organise les travaux, garde les réserves et commande l’armée : il devient **roi**.',
                es: 'Un jefe organiza los trabajos, cuida las reservas y manda el ejército: se vuelve **rey**.',
              },
            },
            {
              text: {
                fr: 'Pour compter ce qui entre et sort des réserves, ses employés inventent des signes : l’**écriture** arrive.',
                es: 'Para contar lo que entra y sale de las reservas, sus empleados inventan signos: llega la **escritura**.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'En Mésopotamie, dès la fin du IVe millénaire avant J.-C., chaque grande ville forme un petit État avec la campagne qui l’entoure. C’est une **cité-État**. Ourouk, Our ou Lagash ont chacune leur roi, leurs murailles et leur dieu protecteur. Ces cités se font souvent la guerre. Plus tard, des rois conquérants en réunissent plusieurs dans un même royaume.\n\nEn Égypte, vers 3100 avant J.-C., un roi réunit tout le pays, du sud jusqu’à la mer. On l’appelle le **pharaon**. L’Égypte reste un royaume pendant près de 3 000 ans, avec des périodes de division.',
            es: 'En Mesopotamia, desde finales del IV milenio a. C., cada gran ciudad forma un pequeño Estado con el campo que la rodea. Es una **ciudad-Estado** (*cité-État*). Uruk, Ur o Lagash tienen cada una su rey, sus murallas y su dios protector. Esas ciudades se hacen la guerra a menudo. Más tarde, reyes conquistadores reúnen varias en un mismo reino.\n\nEn Egipto, hacia 3100 a. C., un rey reúne todo el país, desde el sur hasta el mar. Se le llama **faraón** (*pharaon*). Egipto sigue siendo un reino durante casi 3 000 años, con periodos de división.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Lire un millénaire et un siècle avant J.-C.',
            es: 'Leer un milenio y un siglo antes de Cristo',
          },
          body: {
            fr: 'Un millénaire dure 1 000 ans, un siècle 100 ans. Avant J.-C., on compte à l’envers. Le IVe millénaire avant J.-C. va de 4000 à 3001 avant J.-C. Le VIe siècle avant J.-C. va de 600 à 501 avant J.-C.\n\nPour une année comme 562 avant J.-C., regarde le chiffre des centaines, 5, et ajoute 1 : c’est le VIe siècle. Cela marche pour toutes les années qui ne finissent pas par 00.',
            es: 'Un milenio dura 1 000 años; un siglo, 100 años. Antes de Cristo se cuenta al revés. El IV milenio a. C. va de 4000 a 3001 a. C. El siglo VI a. C. va de 600 a 501 a. C.\n\nPara un año como 562 a. C., mira la cifra de las centenas, 5, y suma 1: es el siglo VI. Funciona con todos los años que no terminan en 00.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cite-etat',
            kind: 'choice',
            prompt: {
              fr: 'Qu’est-ce qu’une cité-État ?',
              es: '¿Qué es una ciudad-Estado?',
            },
            options: [
              {
                id: 'ville',
                text: {
                  fr: 'Une ville et sa campagne, qui se gouvernent seules',
                  es: 'Una ciudad y su campo, que se gobiernan solas',
                },
              },
              {
                id: 'pays',
                text: {
                  fr: 'Un grand pays réuni sous un seul roi',
                  es: 'Un país grande reunido bajo un solo rey',
                },
              },
              {
                id: 'quartier',
                text: {
                  fr: 'Le quartier du temple dans une ville',
                  es: 'El barrio del templo en una ciudad',
                },
              },
            ],
            answer: 'ville',
            hint: {
              fr: 'Le mot réunit « cité », la ville, et « État », le pouvoir.',
              es: 'La palabra reúne «ciudad» y «Estado», el poder.',
            },
            explanation: {
              fr: 'Une cité-État est un petit État : une ville, la campagne autour, un roi, des lois. Un grand pays sous un seul roi, c’est l’Égypte du pharaon.',
              es: 'Una ciudad-Estado es un Estado pequeño: una ciudad, el campo de alrededor, un rey, leyes. Un país grande bajo un solo rey es el Egipto del faraón.',
            },
          },
        },
      ],
    },
    {
      id: 'ecriture',
      title: {
        fr: 'Écrire pour compter, puis pour tout dire',
        es: 'Escribir para contar y luego para decirlo todo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À Ourouk, les réserves du temple reçoivent des sacs d’orge, des jarres, des moutons. Comment se souvenir de qui a livré quoi ? Vers 3300 avant J.-C., des employés tracent des signes sur de petites plaques d’argile fraîche, les **tablettes**. Les plus anciens textes connus sont des comptes.\n\nLes premiers signes sont de petits dessins : un épi, une tête de bœuf. Vers 3000 avant J.-C., les **scribes**, spécialistes de l’écriture, enfoncent dans l’argile un roseau taillé. Il laisse des marques en forme de coin. Cette écriture s’appelle le **cunéiforme**. Elle sert pendant environ 3 000 ans.',
            es: 'En Uruk, las reservas del templo reciben sacos de cebada, jarras, ovejas. ¿Cómo recordar quién entregó qué? Hacia 3300 a. C., unos empleados trazan signos en pequeñas placas de arcilla fresca, las **tablillas** (*tablettes*). Los textos más antiguos que se conocen son cuentas.\n\nLos primeros signos son dibujitos: una espiga, una cabeza de buey. Hacia 3000 a. C., los **escribas** (*scribes*), especialistas de la escritura, hunden en la arcilla una caña cortada. Deja marcas en forma de cuña. Esa escritura se llama **cuneiforme** (*cunéiforme*). Se usa durante unos 3 000 años.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'En Égypte, vers 3200 avant J.-C., apparaissent les **hiéroglyphes**. Ce sont des dessins précis : un oiseau, un œil, une vague. Certains notent une idée, d’autres un son. Les scribes les gravent dans la pierre ou les tracent à l’encre sur du **papyrus**, une feuille faite avec une plante du Nil.\n\nAvec l’écriture, un roi envoie des ordres au loin et fixe des lois. Vers 1750 avant J.-C., le roi Hammurabi de Babylone fait graver les siennes sur une haute pierre, une stèle. Elle est aujourd’hui au musée du Louvre, à Paris. On écrit aussi des prières, des lettres, des récits. Peu de gens savent lire : apprendre des centaines de signes demande des années.',
            es: 'En Egipto, hacia 3200 a. C., aparecen los **jeroglíficos** (*hiéroglyphes*). Son dibujos precisos: un pájaro, un ojo, una ola. Algunos anotan una idea, otros un sonido. Los escribas los graban en la piedra o los trazan con tinta sobre **papiro**, una hoja hecha con una planta del Nilo.\n\nCon la escritura, un rey envía órdenes lejos y fija leyes. Hacia 1750 a. C., el rey Hammurabi de Babilonia manda grabar las suyas en una piedra alta, una estela. Hoy está en el museo del Louvre, en París. También se escriben oraciones, cartas, relatos. Poca gente sabe leer: aprender cientos de signos toma años.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux écritures parmi les plus anciennes',
            es: 'Dos de las escrituras más antiguas',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Cunéiforme', es: 'Cuneiforme' },
            { fr: 'Hiéroglyphes', es: 'Jeroglíficos' },
          ],
          rows: [
            [
              { fr: 'Où ?', es: '¿Dónde?' },
              { fr: 'Mésopotamie', es: 'Mesopotamia' },
              { fr: 'Égypte', es: 'Egipto' },
            ],
            [
              { fr: 'Depuis quand ?', es: '¿Desde cuándo?' },
              {
                fr: 'premiers signes vers 3300 avant J.-C.',
                es: 'primeros signos hacia 3300 a. C.',
              },
              { fr: 'vers 3200 avant J.-C.', es: 'hacia 3200 a. C.' },
            ],
            [
              { fr: 'Sur quoi ?', es: '¿Sobre qué?' },
              { fr: 'tablette d’argile', es: 'tablilla de arcilla' },
              { fr: 'pierre, papyrus', es: 'piedra, papiro' },
            ],
            [
              { fr: 'Avec quoi ?', es: '¿Con qué?' },
              { fr: 'roseau taillé', es: 'caña cortada' },
              {
                fr: 'ciseau, ou roseau et encre',
                es: 'cincel, o caña y tinta',
              },
            ],
            [
              { fr: 'Aspect', es: 'Aspecto' },
              { fr: 'marques en forme de coin', es: 'marcas en forma de cuña' },
              { fr: 'dessins précis', es: 'dibujos precisos' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Des textes à lire : l’Histoire commence',
            es: 'Textos para leer: empieza la Historia',
          },
          body: {
            fr: 'Avec les premiers textes, les historiens peuvent lire ce que les gens de l’époque ont écrit. Par convention, c’est là que finit la Préhistoire et que commence l’Histoire.\n\nLes fouilles des archéologues restent nécessaires : elles montrent ce que les textes ne disent pas. Et il a fallu réapprendre à lire ces écritures oubliées. Jean-François Champollion déchiffre les hiéroglyphes en 1822.',
            es: 'Con los primeros textos, los historiadores pueden leer lo que escribió la gente de la época. Por convención, ahí termina la Prehistoria y empieza la Historia.\n\nLas excavaciones de los arqueólogos siguen siendo necesarias: muestran lo que los textos no dicen. Y hubo que volver a aprender a leer esas escrituras olvidadas. Jean-François Champollion descifra los jeroglíficos en 1822.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Les Mayas aussi ont inventé une écriture',
            es: 'Los mayas también inventaron una escritura',
          },
          body: {
            fr: 'L’écriture a été inventée plusieurs fois, par des peuples qui ne se connaissaient pas. En Mésoamérique, les **Mayas** écrivaient avec des signes appelés glyphes, il y a plus de 2 000 ans. Ils les sculptaient dans la pierre et les peignaient dans des livres en écorce.\n\nÀ Copán, au Honduras, un escalier porte le plus long texte maya gravé dans la pierre que l’on connaisse.',
            es: 'La escritura se inventó varias veces, por pueblos que no se conocían. En Mesoamérica, los **mayas** escribían con signos llamados glifos, hace más de 2 000 años. Los esculpían en la piedra y los pintaban en libros de corteza.\n\nEn Copán, en Honduras, una escalinata lleva el texto maya grabado en piedra más largo que se conoce.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-premiers-textes',
            kind: 'cloze',
            prompt: {
              fr: 'Complète la phrase.',
              es: 'Completa la oración.',
            },
            text: {
              fr: 'Les plus anciens textes connus sont des {1}. Ils sont tracés sur des tablettes d’{2}.',
              es: 'Los textos más antiguos que se conocen son {1}. Están trazados en tablillas de {2}.',
            },
            gaps: [
              {
                id: '1',
                options: [
                  { fr: 'poèmes', es: 'poemas' },
                  { fr: 'comptes', es: 'cuentas' },
                  { fr: 'lettres', es: 'cartas' },
                ],
                answer: 1,
              },
              {
                id: '2',
                options: [
                  { fr: 'argile', es: 'arcilla' },
                  { fr: 'écorce', es: 'corteza' },
                ],
                answer: 0,
              },
            ],
            hint: {
              fr: 'Pense aux sacs d’orge qui arrivent dans les réserves du temple.',
              es: 'Piensa en los sacos de cebada que llegan a las reservas del templo.',
            },
            explanation: {
              fr: 'L’écriture sert d’abord à compter les livraisons. En Mésopotamie, on écrit sur l’argile, que l’on trouve partout au bord des fleuves.',
              es: 'La escritura sirve primero para contar las entregas. En Mesopotamia se escribe sobre arcilla, que se encuentra en todas partes a orillas de los ríos.',
            },
          },
        },
      ],
    },
    {
      id: 'rois-et-pharaons',
      title: {
        fr: 'Un roi qui commande, bâtit et fait la guerre',
        es: 'Un rey que manda, construye y hace la guerra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le roi ou le pharaon réunit tous les pouvoirs. Il commande l’armée, rend la justice, fait construire des temples, des murailles et des canaux. Il dit agir au nom des dieux. Les Égyptiens voient même dans le pharaon le fils d’un dieu.\n\nLes pharaons se font bâtir des tombeaux géants. Vers 2550 avant J.-C., des milliers d’ouvriers élèvent à Gizeh la grande pyramide du pharaon Khéops. Les fouilles ont retrouvé leur village : ils étaient logés et nourris par l’État.',
            es: 'El rey o el faraón reúne todos los poderes. Manda el ejército, imparte justicia, hace construir templos, murallas y canales. Dice actuar en nombre de los dioses. Los egipcios ven incluso en el faraón al hijo de un dios.\n\nLos faraones se hacen construir tumbas gigantes. Hacia 2550 a. C., miles de obreros levantan en Guiza la gran pirámide del faraón Keops. Las excavaciones encontraron su aldea: el Estado les daba casa y comida.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Ramsès II, pharaon bâtisseur',
            es: 'Ramsés II, faraón constructor',
          },
          body: {
            fr: '**Ramsès II** est pharaon au XIIIe siècle avant J.-C. Il règne 66 ans. Il fait bâtir d’immenses temples, comme ceux d’Abou Simbel, où quatre statues géantes le montrent assis.\n\nIl combat les Hittites, un royaume puissant situé dans la Turquie actuelle, à la bataille de Qadesh. Plus tard, il signe avec eux un traité de paix, l’un des plus anciens que l’on ait conservés.',
            es: '**Ramsés II** es faraón en el siglo XIII a. C. Reina 66 años. Hace construir templos inmensos, como los de Abu Simbel, donde cuatro estatuas gigantes lo muestran sentado.\n\nCombate contra los hititas, un reino poderoso situado en la Turquía actual, en la batalla de Qadesh. Más tarde firma con ellos un tratado de paz, uno de los más antiguos que se conservan.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Qui raconte la bataille ?',
            es: '¿Quién cuenta la batalla?',
          },
          body: {
            fr: 'Sur les murs de ses temples, Ramsès II fait raconter Qadesh comme une grande victoire. Les textes des Hittites disent le contraire. En comparant les deux récits, on comprend qu’aucun camp n’a vraiment gagné.\n\nUn roi fait écrire pour sa gloire. L’historien compare toujours plusieurs sources avant de conclure.',
            es: 'En los muros de sus templos, Ramsés II hace contar Qadesh como una gran victoria. Los textos de los hititas dicen lo contrario. Al comparar los dos relatos, se entiende que ningún bando ganó de verdad.\n\nUn rey manda escribir para su gloria. El historiador siempre compara varias fuentes antes de concluir.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Nabuchodonosor II, roi conquérant',
            es: 'Nabucodonosor II, rey conquistador',
          },
          body: {
            fr: '**Nabuchodonosor II** règne sur Babylone de 605 à 562 avant J.-C. Ses armées conquièrent les pays voisins jusqu’à la Méditerranée. Au début du VIe siècle avant J.-C., elles prennent la ville de Jérusalem et emmènent une partie de ses habitants à Babylone.\n\nAvec les richesses des conquêtes, le roi entoure sa capitale de murailles. Il fait élever la porte d’Ishtar, couverte de briques bleues.',
            es: '**Nabucodonosor II** reina en Babilonia de 605 a 562 a. C. Sus ejércitos conquistan los países vecinos hasta el Mediterráneo. A comienzos del siglo VI a. C., toman la ciudad de Jerusalén y se llevan a una parte de sus habitantes a Babilonia.\n\nCon las riquezas de las conquistas, el rey rodea su capital de murallas. Hace levantar la puerta de Ishtar, cubierta de ladrillos azules.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Trois mille ans sur une frise',
            es: 'Tres mil años en una línea de tiempo',
          },
          lab: {
            id: 'timeline',
            mode: 'explorer',
            start: -3500,
            end: 0,
            events: [
              {
                year: -3300,
                label: {
                  fr: 'Premières tablettes écrites à Ourouk',
                  es: 'Primeras tablillas escritas en Uruk',
                },
                detail: {
                  fr: 'Vers 3300 avant J.-C., en Mésopotamie. Ce sont des comptes.',
                  es: 'Hacia 3300 a. C., en Mesopotamia. Son cuentas.',
                },
              },
              {
                year: -3200,
                label: {
                  fr: 'Premiers hiéroglyphes',
                  es: 'Primeros jeroglíficos',
                },
                detail: {
                  fr: 'Vers 3200 avant J.-C., en Égypte.',
                  es: 'Hacia 3200 a. C., en Egipto.',
                },
              },
              {
                year: -3100,
                label: {
                  fr: 'L’Égypte réunie sous un seul roi',
                  es: 'Egipto reunido bajo un solo rey',
                },
                detail: {
                  fr: 'Vers 3100 avant J.-C. : le temps des pharaons commence.',
                  es: 'Hacia 3100 a. C.: empieza el tiempo de los faraones.',
                },
              },
              {
                year: -2550,
                label: {
                  fr: 'Grande pyramide de Gizeh',
                  es: 'Gran pirámide de Guiza',
                },
                detail: {
                  fr: 'Tombeau du pharaon Khéops, vers 2550 avant J.-C.',
                  es: 'Tumba del faraón Keops, hacia 2550 a. C.',
                },
              },
              {
                year: -1750,
                label: {
                  fr: 'Lois de Hammurabi',
                  es: 'Leyes de Hammurabi',
                },
                detail: {
                  fr: 'Vers 1750 avant J.-C., le roi de Babylone fait graver ses lois sur une stèle.',
                  es: 'Hacia 1750 a. C., el rey de Babilonia manda grabar sus leyes en una estela.',
                },
              },
              {
                year: -1279,
                end: -1213,
                label: {
                  fr: 'Règne de Ramsès II',
                  es: 'Reinado de Ramsés II',
                },
                detail: {
                  fr: 'Vers 1279-1213 avant J.-C. : 66 ans de règne, au XIIIe siècle avant J.-C.',
                  es: 'Hacia 1279-1213 a. C.: 66 años de reinado, en el siglo XIII a. C.',
                },
              },
              {
                year: -605,
                end: -562,
                label: {
                  fr: 'Règne de Nabuchodonosor II',
                  es: 'Reinado de Nabucodonosor II',
                },
                detail: {
                  fr: 'De 605 à 562 avant J.-C., à Babylone.',
                  es: 'De 605 a 562 a. C., en Babilonia.',
                },
              },
              {
                year: -300,
                label: {
                  fr: 'Plus anciennes inscriptions mayas connues',
                  es: 'Inscripciones mayas más antiguas conocidas',
                },
                detail: {
                  fr: 'Vers 300 avant J.-C., en Mésoamérique, sans lien avec l’Égypte ni la Mésopotamie.',
                  es: 'Hacia 300 a. C., en Mesoamérica, sin relación con Egipto ni Mesopotamia.',
                },
              },
            ],
          },
          caption: {
            fr: 'Plus le nombre après le signe moins est grand, plus la date est ancienne.',
            es: 'Cuanto mayor es el número después del signo menos, más antigua es la fecha.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-duree-regne',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Nabuchodonosor II règne de 605 à 562 avant J.-C. Combien d’années dure son règne ?',
              es: 'Nabucodonosor II reina de 605 a 562 a. C. ¿Cuántos años dura su reinado?',
            },
            answers: ['43'],
            suffix: { fr: 'ans', es: 'años' },
            hint: {
              fr: 'Avant J.-C., les années diminuent. Soustrais la plus petite de la plus grande.',
              es: 'Antes de Cristo, los años van disminuyendo. Resta el menor del mayor.',
            },
            explanation: {
              fr: '605 − 562 = 43. Son règne dure 43 ans.',
              es: '605 − 562 = 43. Su reinado dura 43 años.',
            },
          },
        },
      ],
    },
    {
      id: 'dieux-et-temples',
      title: {
        fr: 'Des dieux nombreux, des temples, puis un Dieu unique',
        es: 'Muchos dioses, templos y luego un Dios único',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les habitants de la Mésopotamie et de l’Égypte croient en de nombreux dieux. Cette croyance s’appelle le **polythéisme**. Chaque dieu a son domaine. Pour les Égyptiens, Rê est le soleil, Osiris règne sur les morts, Horus protège le pharaon. En Mésopotamie, chaque cité honore un dieu protecteur, comme Mardouk à Babylone.\n\nLe **temple** est la maison du dieu. Dans sa salle la plus secrète, seuls les prêtres entrent pour s’occuper de la statue. Le temple possède aussi des champs, des troupeaux et des réserves. En Mésopotamie, il est parfois bâti au sommet d’une tour à étages en briques, la **ziggourat**.',
            es: 'Los habitantes de Mesopotamia y de Egipto creen en muchos dioses. Esa creencia se llama **politeísmo** (*polythéisme*). Cada dios tiene su dominio. Para los egipcios, Ra es el sol, Osiris reina sobre los muertos, Horus protege al faraón. En Mesopotamia, cada ciudad honra a un dios protector, como Marduk en Babilonia.\n\nEl **templo** es la casa del dios. En su sala más secreta solo entran los sacerdotes para ocuparse de la estatua. El templo también posee campos, rebaños y reservas. En Mesopotamia, a veces se construye en lo alto de una torre de ladrillo con varios pisos, el **zigurat** (*ziggourat*).',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Les Égyptiens croient à une vie après la mort. Pour s’y préparer, ils conservent le corps des défunts sous forme de **momie**. Ils déposent dans la tombe de la nourriture et des objets.\n\nAu Ier millénaire avant J.-C., un petit peuple installé à l’est de la Méditerranée, les Hébreux, en vient à honorer un seul Dieu. Croire en un dieu unique s’appelle le **monothéisme**. Leur religion, le judaïsme, est toujours pratiquée aujourd’hui. Ses récits et ses lois forment un ensemble de livres, la Bible hébraïque, mise par écrit peu à peu pendant ce millénaire.',
            es: 'Los egipcios creen en una vida después de la muerte. Para prepararse, conservan el cuerpo de los difuntos en forma de **momia**. Dejan en la tumba comida y objetos.\n\nEn el I milenio a. C., un pueblo pequeño establecido al este del Mediterráneo, los hebreos, llega a honrar a un solo Dios. Creer en un dios único se llama **monoteísmo** (*monothéisme*). Su religión, el judaísmo, se sigue practicando hoy. Sus relatos y sus leyes forman un conjunto de libros, la Biblia hebrea, puesta por escrito poco a poco durante ese milenio.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Parler d’une croyance en historien',
            es: 'Hablar de una creencia como historiador',
          },
          body: {
            fr: 'L’historien ne dit pas si une croyance est vraie ou fausse. Il décrit ce que les gens de l’époque croyaient et ce que cela changeait dans leur vie. Il écrit donc : « Les Égyptiens croyaient que… », « La Bible raconte que… ».',
            es: 'El historiador no dice si una creencia es verdadera o falsa. Describe lo que creía la gente de la época y lo que eso cambiaba en su vida. Por eso escribe: «Los egipcios creían que…», «La Biblia cuenta que…».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'La Mésopotamie et l’Égypte côte à côte',
            es: 'Mesopotamia y Egipto, lado a lado',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Mésopotamie', es: 'Mesopotamia' },
            { fr: 'Égypte', es: 'Egipto' },
          ],
          rows: [
            [
              { fr: 'Qui commande ?', es: '¿Quién manda?' },
              {
                fr: 'des rois de cités-États, puis de royaumes comme Babylone',
                es: 'reyes de ciudades-Estado y luego de reinos como Babilonia',
              },
              { fr: 'le pharaon', es: 'el faraón' },
            ],
            [
              { fr: 'Quelle écriture ?', es: '¿Qué escritura?' },
              {
                fr: 'cunéiforme, sur tablette d’argile',
                es: 'cuneiforme, en tablilla de arcilla',
              },
              {
                fr: 'hiéroglyphes, sur pierre et papyrus',
                es: 'jeroglíficos, en piedra y papiro',
              },
            ],
            [
              { fr: 'Quels monuments ?', es: '¿Qué monumentos?' },
              {
                fr: 'ziggourats, porte d’Ishtar',
                es: 'zigurats, puerta de Ishtar',
              },
              {
                fr: 'pyramides, temples d’Abou Simbel',
                es: 'pirámides, templos de Abu Simbel',
              },
            ],
            [
              { fr: 'Quelles croyances ?', es: '¿Qué creencias?' },
              {
                fr: 'polythéisme : un dieu protecteur par cité',
                es: 'politeísmo: un dios protector por ciudad',
              },
              {
                fr: 'polythéisme : Rê, Osiris, Horus',
                es: 'politeísmo: Ra, Osiris, Horus',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Replace les repères sur la frise',
            es: 'Vuelve a colocar las referencias en la línea de tiempo',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: -3500,
            end: -500,
            events: [
              {
                year: -3300,
                label: {
                  fr: 'Premières tablettes écrites',
                  es: 'Primeras tablillas escritas',
                },
              },
              {
                year: -3100,
                label: {
                  fr: 'L’Égypte réunie sous un seul roi',
                  es: 'Egipto reunido bajo un solo rey',
                },
              },
              {
                year: -2550,
                label: {
                  fr: 'Grande pyramide de Gizeh',
                  es: 'Gran pirámide de Guiza',
                },
              },
              {
                year: -1279,
                end: -1213,
                label: {
                  fr: 'Règne de Ramsès II',
                  es: 'Reinado de Ramsés II',
                },
              },
              {
                year: -605,
                end: -562,
                label: {
                  fr: 'Règne de Nabuchodonosor II',
                  es: 'Reinado de Nabucodonosor II',
                },
              },
            ],
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-croyances',
            kind: 'classify',
            prompt: {
              fr: 'Polythéisme ou monothéisme ?',
              es: '¿Politeísmo o monoteísmo?',
            },
            categories: [
              { id: 'poly', label: { fr: 'Polythéisme', es: 'Politeísmo' } },
              { id: 'mono', label: { fr: 'Monothéisme', es: 'Monoteísmo' } },
            ],
            items: [
              {
                id: 'egyptiens',
                text: {
                  fr: 'Les Égyptiens honorent Rê, Osiris et Horus.',
                  es: 'Los egipcios honran a Ra, Osiris y Horus.',
                },
                category: 'poly',
              },
              {
                id: 'babylone',
                text: {
                  fr: 'Babylone honore Mardouk parmi beaucoup d’autres dieux.',
                  es: 'Babilonia honra a Marduk entre muchos otros dioses.',
                },
                category: 'poly',
              },
              {
                id: 'hebreux',
                text: {
                  fr: 'Les Hébreux honorent un seul Dieu.',
                  es: 'Los hebreos honran a un solo Dios.',
                },
                category: 'mono',
              },
              {
                id: 'judaisme',
                text: { fr: 'Le judaïsme', es: 'El judaísmo' },
                category: 'mono',
              },
            ],
            hint: {
              fr: 'En grec, « poly » veut dire plusieurs et « mono » veut dire un seul.',
              es: 'En griego, «poli» quiere decir varios y «mono» quiere decir uno solo.',
            },
            explanation: {
              fr: 'Plusieurs dieux : polythéisme, comme en Égypte et en Mésopotamie. Un seul Dieu : monothéisme, comme dans le judaïsme.',
              es: 'Varios dioses: politeísmo, como en Egipto y en Mesopotamia. Un solo Dios: monoteísmo, como en el judaísmo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La **Mésopotamie**, entre le Tigre et l’Euphrate, et l’**Égypte**, le long du Nil, nourrissent des villes grâce à l’irrigation.',
      es: '**Mesopotamia**, entre el Tigris y el Éufrates, y **Egipto**, a lo largo del Nilo, alimentan ciudades gracias al riego.',
    },
    {
      fr: 'Un **État** est un pouvoir qui commande un territoire et sa population. La Mésopotamie compte d’abord des **cités-États** ; l’Égypte est réunie sous un **pharaon** vers 3100 avant J.-C.',
      es: 'Un **Estado** es un poder que manda sobre un territorio y su población. Mesopotamia tiene primero **ciudades-Estado**; Egipto se reúne bajo un **faraón** hacia 3100 a. C.',
    },
    {
      fr: 'L’**écriture** apparaît vers 3300 avant J.-C. en Mésopotamie, où elle devient le cunéiforme, et vers 3200 en Égypte avec les hiéroglyphes. Elle sert d’abord à compter.',
      es: 'La **escritura** aparece hacia 3300 a. C. en Mesopotamia, donde se vuelve el cuneiforme, y hacia 3200 en Egipto con los jeroglíficos. Sirve primero para contar.',
    },
    {
      fr: 'Le roi ou le pharaon commande l’armée, rend la justice et fait bâtir, au nom des dieux. Ramsès II et Nabuchodonosor II en sont deux exemples.',
      es: 'El rey o el faraón manda el ejército, imparte justicia y hace construir, en nombre de los dioses. Ramsés II y Nabucodonosor II son dos ejemplos.',
    },
    {
      fr: 'Ces peuples sont **polythéistes**. Au Ier millénaire avant J.-C. apparaît un **monothéisme**, le judaïsme.',
      es: 'Esos pueblos son **politeístas**. En el I milenio a. C. aparece un **monoteísmo**, el judaísmo.',
    },
  ],
  terms: [
    {
      term: { fr: 'État', es: 'État (Estado)' },
      definition: {
        fr: 'Un pouvoir qui commande un territoire et ses habitants, avec un chef, des lois, une armée et des impôts.',
        es: 'Un poder que manda sobre un territorio y sus habitantes, con un jefe, leyes, un ejército e impuestos.',
      },
    },
    {
      term: { fr: 'cité-État', es: 'cité-État (ciudad-Estado)' },
      definition: {
        fr: 'Une ville et la campagne autour, qui forment un petit État.',
        es: 'Una ciudad y el campo de alrededor, que forman un Estado pequeño.',
      },
    },
    {
      term: { fr: 'pharaon', es: 'pharaon (faraón)' },
      definition: {
        fr: 'Le roi de l’Égypte ancienne.',
        es: 'El rey del antiguo Egipto.',
      },
    },
    {
      term: { fr: 'scribe', es: 'scribe (escriba)' },
      definition: {
        fr: 'Personne dont le métier est d’écrire et de compter pour le roi ou le temple.',
        es: 'Persona cuyo oficio es escribir y contar para el rey o el templo.',
      },
    },
    {
      term: { fr: 'cunéiforme', es: 'cunéiforme (cuneiforme)' },
      definition: {
        fr: 'L’écriture de Mésopotamie, faite de marques en forme de coin dans l’argile.',
        es: 'La escritura de Mesopotamia, hecha de marcas en forma de cuña en la arcilla.',
      },
    },
    {
      term: { fr: 'hiéroglyphes', es: 'hiéroglyphes (jeroglíficos)' },
      definition: {
        fr: 'Les signes dessinés de l’écriture égyptienne.',
        es: 'Los signos dibujados de la escritura egipcia.',
      },
    },
    {
      term: { fr: 'polythéisme', es: 'polythéisme (politeísmo)' },
      definition: {
        fr: 'Le fait de croire en plusieurs dieux.',
        es: 'Creer en varios dioses.',
      },
    },
    {
      term: { fr: 'monothéisme', es: 'monothéisme (monoteísmo)' },
      definition: {
        fr: 'Le fait de croire en un seul dieu.',
        es: 'Creer en un solo dios.',
      },
    },
  ],
  practice: [
    {
      id: 'fleuves-mesopotamie',
      kind: 'choice',
      prompt: {
        fr: 'Entre quels fleuves s’étend la Mésopotamie ?',
        es: '¿Entre qué ríos se extiende Mesopotamia?',
      },
      options: [
        {
          id: 'tigre-euphrate',
          text: { fr: 'Le Tigre et l’Euphrate', es: 'El Tigris y el Éufrates' },
        },
        {
          id: 'nil-tigre',
          text: { fr: 'Le Nil et le Tigre', es: 'El Nilo y el Tigris' },
        },
        {
          id: 'nil-euphrate',
          text: { fr: 'Le Nil et l’Euphrate', es: 'El Nilo y el Éufrates' },
        },
      ],
      answer: 'tigre-euphrate',
      hint: {
        fr: 'Le Nil coule en Afrique. La Mésopotamie est en Asie.',
        es: 'El Nilo corre por África. Mesopotamia está en Asia.',
      },
      explanation: {
        fr: 'La Mésopotamie est « le pays entre les fleuves » : le Tigre et l’Euphrate. Le Nil est le fleuve de l’Égypte.',
        es: 'Mesopotamia es «el país entre los ríos»: el Tigris y el Éufrates. El Nilo es el río de Egipto.',
      },
    },
    {
      id: 'classer-regions',
      kind: 'classify',
      prompt: {
        fr: 'Mésopotamie ou Égypte ?',
        es: '¿Mesopotamia o Egipto?',
      },
      categories: [
        { id: 'meso', label: { fr: 'Mésopotamie', es: 'Mesopotamia' } },
        { id: 'egypte', label: { fr: 'Égypte', es: 'Egipto' } },
      ],
      items: [
        {
          id: 'tigre',
          text: { fr: 'le Tigre', es: 'el Tigris' },
          category: 'meso',
        },
        {
          id: 'nil',
          text: { fr: 'le Nil', es: 'el Nilo' },
          category: 'egypte',
        },
        {
          id: 'pharaon',
          text: { fr: 'le pharaon', es: 'el faraón' },
          category: 'egypte',
        },
        {
          id: 'ourouk',
          text: {
            fr: 'la cité-État d’Ourouk',
            es: 'la ciudad-Estado de Uruk',
          },
          category: 'meso',
        },
        {
          id: 'ziggourat',
          text: { fr: 'la ziggourat', es: 'el zigurat' },
          category: 'meso',
        },
        {
          id: 'pyramide',
          text: {
            fr: 'la pyramide de Gizeh',
            es: 'la pirámide de Guiza',
          },
          category: 'egypte',
        },
        {
          id: 'papyrus',
          text: { fr: 'le papyrus', es: 'el papiro' },
          category: 'egypte',
        },
        {
          id: 'babylone',
          text: { fr: 'Babylone', es: 'Babilonia' },
          category: 'meso',
        },
      ],
      hint: {
        fr: 'Commence par les fleuves, puis pense à ce que tu as vu au bord de chacun.',
        es: 'Empieza por los ríos y luego piensa en lo que viste a orillas de cada uno.',
      },
      explanation: {
        fr: 'Mésopotamie : Tigre, Ourouk, ziggourat, Babylone. Égypte : Nil, pharaon, pyramide, papyrus.',
        es: 'Mesopotamia: Tigris, Uruk, zigurat, Babilonia. Egipto: Nilo, faraón, pirámide, papiro.',
      },
    },
    {
      id: 'ecritures-supports',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque écriture à son support.',
        es: 'Une cada escritura con su soporte.',
      },
      pairs: [
        {
          id: 'cuneiforme',
          left: { fr: 'cunéiforme', es: 'cuneiforme' },
          right: { fr: 'tablette d’argile', es: 'tablilla de arcilla' },
        },
        {
          id: 'hieroglyphes',
          left: { fr: 'hiéroglyphes', es: 'jeroglíficos' },
          right: { fr: 'papyrus', es: 'papiro' },
        },
        {
          id: 'glyphes',
          left: { fr: 'glyphes mayas', es: 'glifos mayas' },
          right: { fr: 'livre en écorce', es: 'libro de corteza' },
        },
      ],
      hint: {
        fr: 'Chaque peuple écrit sur ce qu’il trouve près de chez lui : argile des fleuves, plante du Nil, écorce des arbres.',
        es: 'Cada pueblo escribe sobre lo que encuentra cerca: arcilla de los ríos, planta del Nilo, corteza de los árboles.',
      },
      explanation: {
        fr: 'Le cunéiforme s’imprime dans l’argile, les hiéroglyphes se tracent sur le papyrus, les Mayas peignaient leurs glyphes dans des livres en écorce.',
        es: 'El cuneiforme se imprime en la arcilla, los jeroglíficos se trazan sobre el papiro y los mayas pintaban sus glifos en libros de corteza.',
      },
    },
    {
      id: 'vrai-faux-premiers-textes',
      kind: 'truefalse',
      prompt: {
        fr: 'Les plus anciens textes connus racontent les aventures de héros.',
        es: 'Los textos más antiguos que se conocen cuentan aventuras de héroes.',
      },
      answer: false,
      hint: {
        fr: 'Demande-toi pour quel besoin l’écriture a été inventée.',
        es: 'Pregúntate para qué necesidad se inventó la escritura.',
      },
      explanation: {
        fr: 'Faux. Les plus anciennes tablettes sont des comptes : des sacs d’orge, des animaux, des jarres. Les récits viennent plus tard.',
        es: 'Falso. Las tablillas más antiguas son cuentas: sacos de cebada, animales, jarras. Los relatos llegan más tarde.',
      },
    },
    {
      id: 'ordre-frise',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range ces repères du plus ancien au plus récent.',
        es: 'Ordena estas referencias de la más antigua a la más reciente.',
      },
      items: [
        {
          id: 'tablettes',
          text: {
            fr: 'Premières tablettes écrites à Ourouk',
            es: 'Primeras tablillas escritas en Uruk',
          },
        },
        {
          id: 'unification',
          text: {
            fr: 'L’Égypte réunie sous un seul roi',
            es: 'Egipto reunido bajo un solo rey',
          },
        },
        {
          id: 'pyramide',
          text: {
            fr: 'Grande pyramide de Gizeh',
            es: 'Gran pirámide de Guiza',
          },
        },
        {
          id: 'ramses',
          text: { fr: 'Règne de Ramsès II', es: 'Reinado de Ramsés II' },
        },
        {
          id: 'nabuchodonosor',
          text: {
            fr: 'Règne de Nabuchodonosor II',
            es: 'Reinado de Nabucodonosor II',
          },
        },
      ],
      hint: {
        fr: 'Avant J.-C., la date la plus ancienne porte le plus grand nombre.',
        es: 'Antes de Cristo, la fecha más antigua lleva el número más grande.',
      },
      explanation: {
        fr: 'Vers 3300, vers 3100, vers 2550, puis le XIIIe siècle et enfin 605-562 avant J.-C.',
        es: 'Hacia 3300, hacia 3100, hacia 2550, luego el siglo XIII y por último 605-562 a. C.',
      },
    },
    {
      id: 'duree-ramses',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Les historiens placent le règne de Ramsès II de 1279 à 1213 avant J.-C. Combien d’années dure-t-il ?',
        es: 'Los historiadores sitúan el reinado de Ramsés II de 1279 a 1213 a. C. ¿Cuántos años dura?',
      },
      answers: ['66'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Soustrais la plus petite année de la plus grande.',
        es: 'Resta el año menor del mayor.',
      },
      explanation: {
        fr: '1279 − 1213 = 66. Ramsès II règne 66 ans.',
        es: '1279 − 1213 = 66. Ramsés II reina 66 años.',
      },
    },
    {
      id: 'phrase-pouvoir',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bons mots.',
        es: 'Completa con las palabras correctas.',
      },
      text: {
        fr: 'Ourouk est une {1} : une ville et sa campagne qui se gouvernent seules. En Égypte, le roi s’appelle le {2}.',
        es: 'Uruk es {1}: una ciudad y su campo que se gobiernan solas. En Egipto, el rey se llama {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'ziggourat', es: 'un zigurat' },
            { fr: 'cité-État', es: 'una ciudad-Estado' },
            { fr: 'tablette', es: 'una tablilla' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'scribe', es: 'escriba' },
            { fr: 'pharaon', es: 'faraón' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Relis la différence entre plusieurs petits États et un seul royaume.',
        es: 'Repasa la diferencia entre varios Estados pequeños y un solo reino.',
      },
      explanation: {
        fr: 'Ourouk est une cité-État de Mésopotamie. L’Égypte est un seul royaume, dirigé par le pharaon.',
        es: 'Uruk es una ciudad-Estado de Mesopotamia. Egipto es un solo reino, dirigido por el faraón.',
      },
    },
    {
      id: 'pouvoirs-pharaon',
      kind: 'multi',
      prompt: {
        fr: 'Quels sont les pouvoirs du pharaon ?',
        es: '¿Cuáles son los poderes del faraón?',
      },
      options: [
        {
          id: 'armee',
          text: { fr: 'Il commande l’armée.', es: 'Manda el ejército.' },
        },
        {
          id: 'temples',
          text: {
            fr: 'Il fait construire des temples.',
            es: 'Hace construir templos.',
          },
        },
        {
          id: 'justice',
          text: { fr: 'Il rend la justice.', es: 'Imparte justicia.' },
        },
        {
          id: 'elu',
          text: {
            fr: 'Il est élu par les habitants.',
            es: 'Es elegido por los habitantes.',
          },
        },
      ],
      answers: ['armee', 'temples', 'justice'],
      hint: {
        fr: 'Un roi de cette époque ne doit pas son pouvoir à un vote.',
        es: 'Un rey de esa época no debe su poder a una votación.',
      },
      explanation: {
        fr: 'Le pharaon commande l’armée, bâtit et juge. Personne ne l’élit : il dit tenir son pouvoir des dieux.',
        es: 'El faraón manda el ejército, construye y juzga. Nadie lo elige: dice que su poder viene de los dioses.',
      },
    },
    {
      id: 'siecle-605',
      kind: 'choice',
      prompt: {
        fr: 'Nabuchodonosor II devient roi en 605 avant J.-C. C’est dans quel siècle ?',
        es: 'Nabucodonosor II se vuelve rey en 605 a. C. ¿En qué siglo es?',
      },
      options: [
        {
          id: 'septieme',
          text: {
            fr: 'Le VIIe siècle avant J.-C.',
            es: 'El siglo VII a. C.',
          },
        },
        {
          id: 'sixieme',
          text: { fr: 'Le VIe siècle avant J.-C.', es: 'El siglo VI a. C.' },
        },
        {
          id: 'cinquieme',
          text: { fr: 'Le Ve siècle avant J.-C.', es: 'El siglo V a. C.' },
        },
      ],
      answer: 'septieme',
      hint: {
        fr: 'Regarde le chiffre des centaines et ajoute 1.',
        es: 'Mira la cifra de las centenas y suma 1.',
      },
      explanation: {
        fr: 'Le VIIe siècle avant J.-C. va de 700 à 601 avant J.-C. : 605 en fait partie. Le chiffre des centaines est 6, et 6 + 1 = 7.',
        es: 'El siglo VII a. C. va de 700 a 601 a. C.: 605 está dentro. La cifra de las centenas es 6, y 6 + 1 = 7.',
      },
    },
    {
      id: 'sources-qadesh',
      kind: 'choice',
      prompt: {
        fr: 'Ramsès II a fait graver le récit de Qadesh comme une victoire. Que fait une historienne qui lit ce texte ?',
        es: 'Ramsés II mandó grabar el relato de Qadesh como una victoria. ¿Qué hace una historiadora que lee ese texto?',
      },
      options: [
        {
          id: 'comparer',
          text: {
            fr: 'Elle le compare avec d’autres sources, comme les textes hittites.',
            es: 'Lo compara con otras fuentes, como los textos hititas.',
          },
        },
        {
          id: 'croire',
          text: {
            fr: 'Elle le croit, puisqu’il est gravé dans la pierre.',
            es: 'Lo cree, porque está grabado en piedra.',
          },
        },
        {
          id: 'rejeter',
          text: {
            fr: 'Elle le rejette, puisqu’il est très ancien.',
            es: 'Lo rechaza, porque es muy antiguo.',
          },
        },
      ],
      answer: 'comparer',
      hint: {
        fr: 'Demande-toi qui a fait écrire ce récit, et pourquoi.',
        es: 'Pregúntate quién mandó escribir ese relato y por qué.',
      },
      explanation: {
        fr: 'Un roi fait écrire pour sa gloire. Le récit reste une source utile, à condition de le comparer avec ce que disent ses adversaires et les fouilles.',
        es: 'Un rey manda escribir para su gloria. El relato sigue siendo una fuente útil si se compara con lo que dicen sus adversarios y las excavaciones.',
      },
    },
    {
      id: 'probleme-tablette',
      kind: 'choice',
      prompt: {
        fr: 'Dans un musée, Lina voit une petite plaque d’argile couverte de marques en forme de coin. D’où vient-elle sans doute ?',
        es: 'En un museo, Lina ve una pequeña placa de arcilla cubierta de marcas en forma de cuña. ¿De dónde viene probablemente?',
      },
      options: [
        {
          id: 'meso',
          text: {
            fr: 'De Mésopotamie : c’est une tablette en cunéiforme.',
            es: 'De Mesopotamia: es una tablilla en cuneiforme.',
          },
        },
        {
          id: 'egypte',
          text: {
            fr: 'D’Égypte : c’est un papyrus couvert de hiéroglyphes.',
            es: 'De Egipto: es un papiro cubierto de jeroglíficos.',
          },
        },
        {
          id: 'paleo',
          text: {
            fr: 'D’une grotte du Paléolithique : c’est une peinture.',
            es: 'De una cueva del Paleolítico: es una pintura.',
          },
        },
      ],
      answer: 'meso',
      hint: {
        fr: 'Deux indices : la matière de la plaque et la forme des marques.',
        es: 'Dos pistas: el material de la placa y la forma de las marcas.',
      },
      explanation: {
        fr: 'L’argile et les marques en forme de coin sont celles du cunéiforme, l’écriture de Mésopotamie. Les hiéroglyphes sont des dessins.',
        es: 'La arcilla y las marcas en forma de cuña son las del cuneiforme, la escritura de Mesopotamia. Los jeroglíficos son dibujos.',
      },
    },
    {
      id: 'probleme-pourquoi-ecrire',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi l’écriture apparaît-elle dans de grandes villes comme Ourouk, et non dans de petits villages ?',
        es: '¿Por qué la escritura aparece en grandes ciudades como Uruk y no en aldeas pequeñas?',
      },
      options: [
        {
          id: 'comptes',
          text: {
            fr: 'Parce qu’il faut y garder la trace de très nombreuses livraisons.',
            es: 'Porque allí hay que llevar el registro de muchísimas entregas.',
          },
        },
        {
          id: 'argile',
          text: {
            fr: 'Parce que les villages n’ont pas d’argile.',
            es: 'Porque las aldeas no tienen arcilla.',
          },
        },
        {
          id: 'histoires',
          text: {
            fr: 'Parce que les rois veulent lire des histoires.',
            es: 'Porque los reyes quieren leer historias.',
          },
        },
      ],
      answer: 'comptes',
      hint: {
        fr: 'Dans un village de vingt familles, la mémoire suffit. Et dans une ville de dizaines de milliers d’habitants ?',
        es: 'En una aldea de veinte familias, la memoria alcanza. ¿Y en una ciudad de decenas de miles de habitantes?',
      },
      explanation: {
        fr: 'Dans une grande ville, les réserves du temple et du roi reçoivent trop de livraisons pour s’en souvenir. L’écriture sert d’abord de mémoire pour les comptes.',
        es: 'En una ciudad grande, las reservas del templo y del rey reciben demasiadas entregas para recordarlas. La escritura sirve primero de memoria para las cuentas.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-situer',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase.',
        es: 'Completa la oración.',
      },
      text: {
        fr: 'L’Égypte se trouve en {1}, le long du {2}. La Mésopotamie se trouve en {3}.',
        es: 'Egipto está en {1}, a lo largo del {2}. Mesopotamia está en {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'Asie', es: 'Asia' },
            { fr: 'Afrique', es: 'África' },
            { fr: 'Europe', es: 'Europa' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'Tigre', es: 'Tigris' },
            { fr: 'Nil', es: 'Nilo' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'Asie', es: 'Asia' },
            { fr: 'Afrique', es: 'África' },
            { fr: 'Europe', es: 'Europa' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'L’Égypte est au nord-est de l’Afrique, le long du Nil. La Mésopotamie est en Asie, entre le Tigre et l’Euphrate.',
        es: 'Egipto está en el noreste de África, a lo largo del Nilo. Mesopotamia está en Asia, entre el Tigris y el Éufrates.',
      },
    },
    {
      id: 'quiz-etat',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’un État ?',
        es: '¿Qué es un Estado?',
      },
      options: [
        {
          id: 'pouvoir',
          text: {
            fr: 'Un pouvoir qui commande un territoire et ses habitants, avec des lois, une armée et des impôts',
            es: 'Un poder que manda sobre un territorio y sus habitantes, con leyes, un ejército e impuestos',
          },
        },
        {
          id: 'famille',
          text: {
            fr: 'Une grande famille qui cultive les mêmes champs',
            es: 'Una familia grande que cultiva los mismos campos',
          },
        },
        {
          id: 'temple',
          text: {
            fr: 'Le temple principal d’une ville',
            es: 'El templo principal de una ciudad',
          },
        },
      ],
      answer: 'pouvoir',
      explanation: {
        fr: 'Un État réunit un territoire, une population et un pouvoir qui se fait obéir : un chef, des lois, une armée, des impôts.',
        es: 'Un Estado reúne un territorio, una población y un poder al que se obedece: un jefe, leyes, un ejército, impuestos.',
      },
    },
    {
      id: 'quiz-comptes',
      kind: 'truefalse',
      prompt: {
        fr: 'L’écriture a d’abord servi à tenir des comptes.',
        es: 'La escritura sirvió primero para llevar cuentas.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Les plus anciennes tablettes d’Ourouk comptent des sacs de grain, des animaux et des jarres.',
        es: 'Verdadero. Las tablillas más antiguas de Uruk cuentan sacos de grano, animales y jarras.',
      },
    },
    {
      id: 'quiz-ordre',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range du plus ancien au plus récent.',
        es: 'Ordena de lo más antiguo a lo más reciente.',
      },
      items: [
        {
          id: 'hieroglyphes',
          text: {
            fr: 'Premiers hiéroglyphes en Égypte',
            es: 'Primeros jeroglíficos en Egipto',
          },
        },
        {
          id: 'hammurabi',
          text: {
            fr: 'Lois de Hammurabi à Babylone',
            es: 'Leyes de Hammurabi en Babilonia',
          },
        },
        {
          id: 'nabuchodonosor',
          text: {
            fr: 'Règne de Nabuchodonosor II',
            es: 'Reinado de Nabucodonosor II',
          },
        },
        {
          id: 'mayas',
          text: {
            fr: 'Plus anciennes inscriptions mayas connues',
            es: 'Inscripciones mayas más antiguas conocidas',
          },
        },
      ],
      explanation: {
        fr: 'Hiéroglyphes vers 3200, Hammurabi vers 1750, Nabuchodonosor II de 605 à 562, inscriptions mayas vers 300 avant J.-C.',
        es: 'Jeroglíficos hacia 3200, Hammurabi hacia 1750, Nabucodonosor II de 605 a 562, inscripciones mayas hacia 300 a. C.',
      },
    },
    {
      id: 'quiz-ecart',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'L’Égypte est réunie vers 3100 avant J.-C. La grande pyramide est bâtie vers 2550 avant J.-C. Combien d’années environ les séparent ?',
        es: 'Egipto se reúne hacia 3100 a. C. La gran pirámide se construye hacia 2550 a. C. ¿Cuántos años aproximadamente las separan?',
      },
      answers: ['550'],
      suffix: { fr: 'ans', es: 'años' },
      explanation: {
        fr: '3100 − 2550 = 550. Environ 550 ans séparent ces deux repères.',
        es: '3100 − 2550 = 550. Unos 550 años separan esas dos referencias.',
      },
    },
    {
      id: 'quiz-rois',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque roi à ce qu’il a fait construire ou graver.',
        es: 'Une cada rey con lo que mandó construir o grabar.',
      },
      pairs: [
        {
          id: 'ramses',
          left: { fr: 'Ramsès II', es: 'Ramsés II' },
          right: {
            fr: 'les temples d’Abou Simbel',
            es: 'los templos de Abu Simbel',
          },
        },
        {
          id: 'nabuchodonosor',
          left: { fr: 'Nabuchodonosor II', es: 'Nabucodonosor II' },
          right: {
            fr: 'la porte d’Ishtar, à Babylone',
            es: 'la puerta de Ishtar, en Babilonia',
          },
        },
        {
          id: 'hammurabi',
          left: 'Hammurabi',
          right: {
            fr: 'des lois gravées sur une stèle',
            es: 'leyes grabadas en una estela',
          },
        },
        {
          id: 'kheops',
          left: { fr: 'Khéops', es: 'Keops' },
          right: {
            fr: 'la grande pyramide de Gizeh',
            es: 'la gran pirámide de Guiza',
          },
        },
      ],
      explanation: {
        fr: 'Ramsès II : Abou Simbel. Nabuchodonosor II : la porte d’Ishtar. Hammurabi : la stèle de ses lois. Khéops : la grande pyramide.',
        es: 'Ramsés II: Abu Simbel. Nabucodonosor II: la puerta de Ishtar. Hammurabi: la estela de sus leyes. Keops: la gran pirámide.',
      },
    },
    {
      id: 'quiz-polytheisme',
      kind: 'choice',
      prompt: {
        fr: 'Les Égyptiens honoraient Rê, Osiris, Horus et bien d’autres dieux. Comment s’appelle cette croyance ?',
        es: 'Los egipcios honraban a Ra, Osiris, Horus y muchos otros dioses. ¿Cómo se llama esa creencia?',
      },
      options: [
        {
          id: 'poly',
          text: { fr: 'Le polythéisme', es: 'El politeísmo' },
        },
        {
          id: 'mono',
          text: { fr: 'Le monothéisme', es: 'El monoteísmo' },
        },
        {
          id: 'irrigation',
          text: { fr: 'L’irrigation', es: 'La irrigación' },
        },
      ],
      answer: 'poly',
      explanation: {
        fr: 'Croire en plusieurs dieux, c’est le polythéisme. Le monothéisme, c’est croire en un seul dieu, comme dans le judaïsme.',
        es: 'Creer en varios dioses es el politeísmo. El monoteísmo es creer en un solo dios, como en el judaísmo.',
      },
    },
    {
      id: 'quiz-mayas',
      kind: 'choice',
      prompt: {
        fr: 'Quel peuple de Mésoamérique a inventé sa propre écriture, sans lien avec la Mésopotamie ?',
        es: '¿Qué pueblo de Mesoamérica inventó su propia escritura, sin relación con Mesopotamia?',
      },
      options: [
        { id: 'mayas', text: { fr: 'Les Mayas', es: 'Los mayas' } },
        { id: 'hittites', text: { fr: 'Les Hittites', es: 'Los hititas' } },
        { id: 'hebreux', text: { fr: 'Les Hébreux', es: 'Los hebreos' } },
      ],
      answer: 'mayas',
      explanation: {
        fr: 'Les Mayas écrivaient avec des glyphes il y a plus de 2 000 ans. L’écriture a été inventée plusieurs fois dans le monde.',
        es: 'Los mayas escribían con glifos hace más de 2 000 años. La escritura se inventó varias veces en el mundo.',
      },
    },
  ],
  flashcards: [
    {
      id: 'mesopotamie',
      front: {
        fr: 'Que veut dire « Mésopotamie » ?',
        es: '¿Qué quiere decir «Mesopotamia»?',
      },
      back: {
        fr: '« Le pays entre les fleuves » : le Tigre et l’Euphrate.',
        es: '«El país entre los ríos»: el Tigris y el Éufrates.',
      },
    },
    {
      id: 'cite-etat',
      front: {
        fr: 'Qu’est-ce qu’une cité-État ?',
        es: '¿Qué es una ciudad-Estado?',
      },
      back: {
        fr: 'Une ville et sa campagne, qui forment un petit État.',
        es: 'Una ciudad y su campo, que forman un Estado pequeño.',
      },
    },
    {
      id: 'naissance-ecriture',
      front: {
        fr: 'Où et quand apparaît l’écriture ?',
        es: '¿Dónde y cuándo aparece la escritura?',
      },
      back: {
        fr: 'En Mésopotamie vers 3300 avant J.-C., puis en Égypte vers 3200.',
        es: 'En Mesopotamia hacia 3300 a. C. y luego en Egipto hacia 3200.',
      },
    },
    {
      id: 'premier-usage',
      front: {
        fr: 'À quoi sert d’abord l’écriture ?',
        es: '¿Para qué sirve primero la escritura?',
      },
      back: {
        fr: 'À tenir les comptes des réserves.',
        es: 'Para llevar las cuentas de las reservas.',
      },
    },
    {
      id: 'ramses',
      front: {
        fr: 'Qui est Ramsès II ?',
        es: '¿Quién es Ramsés II?',
      },
      back: {
        fr: 'Un pharaon du XIIIe siècle avant J.-C. Il règne 66 ans et fait bâtir Abou Simbel.',
        es: 'Un faraón del siglo XIII a. C. Reina 66 años y hace construir Abu Simbel.',
      },
    },
    {
      id: 'nabuchodonosor',
      front: {
        fr: 'Qui est Nabuchodonosor II ?',
        es: '¿Quién es Nabucodonosor II?',
      },
      back: {
        fr: 'Le roi de Babylone de 605 à 562 avant J.-C., conquérant et bâtisseur.',
        es: 'El rey de Babilonia de 605 a 562 a. C., conquistador y constructor.',
      },
    },
    {
      id: 'croyances',
      front: {
        fr: 'Quelle différence entre polythéisme et monothéisme ?',
        es: '¿Qué diferencia hay entre politeísmo y monoteísmo?',
      },
      back: {
        fr: 'Polythéisme : plusieurs dieux. Monothéisme : un seul dieu.',
        es: 'Politeísmo: varios dioses. Monoteísmo: un solo dios.',
      },
    },
  ],
}
