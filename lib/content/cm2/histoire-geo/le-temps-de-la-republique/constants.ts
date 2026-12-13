import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_LE_TEMPS_DE_LA_REPUBLIQUE: Lesson = {
  slug: 'le-temps-de-la-republique',
  title: {
    fr: "Suivre l'installation de la République, de 1870 à 1905",
    es: 'Seguir cómo se afianza la República en Francia, de 1870 a 1905',
  },
  summary: {
    fr: "Après un siècle de rois, d'empereurs et de révolutions, la France devient une république qui dure. Tu vas voir ses symboles, son école, ses nouvelles libertés, et qui avait alors le droit de voter.",
    es: 'Después de un siglo de reyes, emperadores y revoluciones, Francia se convierte en una república que dura. Vas a ver sus símbolos, su escuela, sus nuevas libertades y quién tenía entonces derecho a votar.',
  },
  minutes: 45,
  objectives: [
    {
      fr: "Je sais dire ce qu'est une république et placer la IIIe République sur une frise.",
      es: 'Sé decir qué es una república y situar la Tercera República en una línea del tiempo.',
    },
    {
      fr: 'Je sais reconnaître les symboles de la République et dire quand ils ont été adoptés.',
      es: 'Sé reconocer los símbolos de la República francesa y decir cuándo se adoptaron.',
    },
    {
      fr: "Je sais expliquer les trois mots de l'école de Jules Ferry : gratuite, laïque, obligatoire.",
      es: 'Sé explicar las tres palabras de la escuela de Jules Ferry: gratuita, laica, obligatoria.',
    },
    {
      fr: 'Je sais citer des libertés gagnées entre 1881 et 1905.',
      es: 'Sé nombrar libertades conseguidas entre 1881 y 1905.',
    },
    {
      fr: 'Je sais dire qui pouvait voter à cette époque et depuis quand les femmes votent.',
      es: 'Sé decir quién podía votar en esa época y desde cuándo votan las mujeres.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'rois-empereurs-republiques',
      title: {
        fr: 'Un siècle pour choisir un régime',
        es: 'Un siglo para elegir un régimen',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Dans une équipe, le capitaine peut être choisi de deux façons. Soit il l'est parce que son père l'était avant lui, et il le reste toute sa vie. Soit les joueurs votent, et ils revoteront à la saison suivante.\n\nPour un pays, la question est la même. Dans une **monarchie** ou un **empire**, un roi ou un empereur règne à vie, et le pouvoir passe souvent à son fils. Dans une **république**, les dirigeants sont élus pour un temps limité.\n\nLa France a hésité longtemps. Entre la Révolution de 1789 et 1870, elle a connu des rois, deux empereurs et deux républiques qui n'ont pas duré.",
            es: 'En un equipo, el capitán puede elegirse de dos maneras. O lo es porque su padre lo fue antes, y sigue siéndolo toda la vida. O los jugadores votan, y volverán a votar la temporada siguiente.\n\nPara un país, la pregunta es la misma. En una **monarquía** o un **imperio**, un rey o un emperador reina de por vida, y el poder suele pasar a su hijo. En una **república**, los gobernantes son elegidos por un tiempo limitado.\n\nFrancia dudó mucho tiempo. Entre la Revolución de 1789 y 1870 tuvo reyes, dos emperadores y dos repúblicas que no duraron.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Parcours les régimes de 1789 à 1940',
            es: 'Recorre los regímenes de 1789 a 1940',
          },
          lab: {
            id: 'timeline',
            mode: 'explorer',
            start: 1789,
            end: 1940,
            events: [
              {
                year: 1789,
                label: {
                  fr: 'Révolution française',
                  es: 'Revolución francesa',
                },
                detail: {
                  fr: "Le roi Louis XVI doit partager son pouvoir avec une assemblée d'élus. La Déclaration des droits de l'homme et du citoyen est adoptée en août.",
                  es: 'El rey Luis XVI tiene que compartir su poder con una asamblea de representantes elegidos. En agosto se aprueba la Declaración de los Derechos del Hombre y del Ciudadano.',
                },
              },
              {
                year: 1792,
                end: 1804,
                label: { fr: 'Première République', es: 'Primera República' },
                detail: {
                  fr: "La royauté est abolie en septembre 1792. Pour la première fois, la France n'a plus de roi.",
                  es: 'La monarquía es abolida en septiembre de 1792. Por primera vez, Francia no tiene rey.',
                },
              },
              {
                year: 1804,
                end: 1815,
                label: { fr: 'Premier Empire', es: 'Primer Imperio' },
                detail: {
                  fr: 'Napoléon Ier est empereur. Il perd le pouvoir en 1814, le reprend quelques mois en 1815, puis le perd pour de bon.',
                  es: 'Napoleón I es emperador. Pierde el poder en 1814, lo recupera unos meses en 1815 y luego lo pierde definitivamente.',
                },
              },
              {
                year: 1815,
                end: 1830,
                label: {
                  fr: 'Restauration : le retour des rois',
                  es: 'Restauración: vuelven los reyes',
                },
                detail: {
                  fr: "Deux frères de Louis XVI règnent l'un après l'autre : Louis XVIII, puis Charles X. Une révolution chasse Charles X en juillet 1830.",
                  es: 'Dos hermanos de Luis XVI reinan uno tras otro: Luis XVIII y luego Carlos X. Una revolución expulsa a Carlos X en julio de 1830.',
                },
              },
              {
                year: 1830,
                end: 1848,
                label: { fr: 'Monarchie de Juillet', es: 'Monarquía de Julio' },
                detail: {
                  fr: 'Louis-Philippe est roi. Seuls les hommes les plus riches votent. Une révolution le renverse en février 1848.',
                  es: 'Luis Felipe es rey. Solo votan los hombres más ricos. Una revolución lo derroca en febrero de 1848.',
                },
              },
              {
                year: 1848,
                end: 1852,
                label: { fr: 'Deuxième République', es: 'Segunda República' },
                detail: {
                  fr: "Tous les hommes adultes obtiennent le droit de vote. L'esclavage est aboli dans les colonies françaises.",
                  es: 'Todos los hombres adultos obtienen el derecho al voto. Se abole la esclavitud en las colonias francesas.',
                },
              },
              {
                year: 1852,
                end: 1870,
                label: { fr: 'Second Empire', es: 'Segundo Imperio' },
                detail: {
                  fr: "Louis-Napoléon Bonaparte, élu président en 1848, prend tout le pouvoir par la force en 1851. Il devient l'empereur Napoléon III.",
                  es: 'Luis Napoleón Bonaparte, elegido presidente en 1848, toma todo el poder por la fuerza en 1851. Se convierte en el emperador Napoleón III.',
                },
              },
              {
                year: 1870,
                end: 1940,
                label: { fr: 'Troisième République', es: 'Tercera República' },
                detail: {
                  fr: 'Proclamée le 4 septembre 1870, elle dure près de soixante-dix ans.',
                  es: 'Proclamada el 4 de septiembre de 1870, dura casi setenta años.',
                },
              },
            ],
          },
          caption: {
            fr: 'Pour chaque période, demande-toi qui gouverne : un roi, un empereur ou des élus.',
            es: 'En cada período, pregúntate quién gobierna: un rey, un emperador o representantes elegidos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-republique',
            kind: 'choice',
            prompt: {
              fr: "Qu'est-ce qui distingue une république d'une monarchie ?",
              es: '¿Qué distingue a una república de una monarquía?',
            },
            options: [
              {
                id: 'elus',
                text: {
                  fr: 'Les dirigeants sont élus pour un temps limité.',
                  es: 'Los gobernantes son elegidos por un tiempo limitado.',
                },
              },
              {
                id: 'sans-chef',
                text: {
                  fr: "Le pays n'a aucun chef.",
                  es: 'El país no tiene ningún jefe.',
                },
              },
              {
                id: 'a-vie',
                text: {
                  fr: 'Le chef règne à vie et son fils lui succède.',
                  es: 'El jefe reina de por vida y su hijo lo sucede.',
                },
              },
              {
                id: 'sans-lois',
                text: {
                  fr: "Il n'y a plus de lois.",
                  es: 'Ya no hay leyes.',
                },
              },
            ],
            answer: 'elus',
            hint: {
              fr: 'Pense aux deux façons de choisir le capitaine.',
              es: 'Piensa en las dos maneras de elegir al capitán.',
            },
            explanation: {
              fr: 'Dans une république, les dirigeants sont choisis par un vote et pour une durée fixée. Un roi ou un empereur règne à vie.',
              es: 'En una república, los gobernantes se eligen por votación y por un tiempo fijado. Un rey o un emperador reina de por vida.',
            },
          },
        },
      ],
    },
    {
      id: 'la-republique-s-installe',
      title: {
        fr: "La IIIe République s'installe et se donne des symboles",
        es: 'La Tercera República se afianza y se da símbolos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "En 1870, la France est en guerre contre la Prusse et ses alliés allemands. L'empereur Napoléon III est battu et fait prisonnier à Sedan. Le 4 septembre 1870, à Paris, la république est proclamée. C'est la troisième : on l'appelle la **IIIe République**.\n\nSes débuts sont fragiles. Beaucoup de députés veulent encore un roi. En 1875, des lois fixent enfin les règles. Les hommes élisent des **députés**, qui votent les lois avec les sénateurs. Les députés et les sénateurs réunis élisent le président de la République.\n\nPour que les Français s'attachent à ce régime, les républicains lui donnent des **symboles** : des images, un chant et une fête que tout le monde reconnaît.",
            es: 'En 1870, Francia está en guerra contra Prusia y sus aliados alemanes. El emperador Napoleón III es derrotado y hecho prisionero en Sedán. El 4 de septiembre de 1870, en París, se proclama la república. Es la tercera: se la llama **Tercera República** (*IIIe République*).\n\nSus comienzos son frágiles. Muchos diputados todavía quieren un rey. En 1875, unas leyes fijan por fin las reglas. Los hombres eligen a los **diputados**, que votan las leyes junto con los senadores. Los diputados y los senadores, reunidos, eligen al presidente de la República.\n\nPara que los franceses se encariñen con este régimen, los republicanos le dan **símbolos**: imágenes, un canto y una fiesta que todo el mundo reconoce.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: "**La Marseillaise**, chant écrit en 1792 pendant la Révolution, redevient l'hymne national en 1879.",
              es: '**La Marsellesa** (*La Marseillaise*), canto escrito en 1792 durante la Revolución, vuelve a ser el himno nacional en 1879.',
            },
            {
              fr: "**Le 14 juillet** devient la fête nationale en 1880. Il rappelle la prise de la Bastille, en 1789, et la grande fête d'union de 1790.",
              es: 'El **14 de julio** se convierte en fiesta nacional en 1880. Recuerda la toma de la Bastilla, en 1789, y la gran fiesta de unión de 1790.',
            },
            {
              fr: '**Le drapeau tricolore**, bleu, blanc et rouge, date de la Révolution.',
              es: 'La **bandera tricolor**, azul, blanca y roja, viene de la Revolución.',
            },
            {
              fr: '**La devise** « Liberté, Égalité, Fraternité » est inscrite sur les bâtiments publics à partir de 1880.',
              es: 'El **lema** «Libertad, Igualdad, Fraternidad» (*Liberté, Égalité, Fraternité*) se inscribe en los edificios públicos a partir de 1880.',
            },
            {
              fr: "**Marianne**, une femme coiffée d'un bonnet rouge de la Révolution, représente la République. Son buste entre dans les mairies, les maisons communes où travaillent les maires.",
              es: '**Marianne**, una mujer con un gorro rojo de la Revolución, representa a la República. Su busto entra en las alcaldías (*mairies*), los edificios donde trabajan los alcaldes.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Reconnais les symboles de la République',
            es: 'Reconoce los símbolos de la República',
          },
          lab: { id: 'republic', view: 'symboles' },
          caption: {
            fr: "Pour chaque symbole, cherche ce qu'il montre et d'où il vient.",
            es: 'En cada símbolo, busca qué muestra y de dónde viene.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: '1892 : la République fête ses cent ans',
            es: '1892: la República celebra sus cien años',
          },
          body: {
            fr: "En septembre 1892, la IIIe République fête les cent ans de la toute première, née en septembre 1792. Elle a alors vingt-deux ans. Depuis la Révolution, aucun régime n'avait tenu aussi longtemps en France.",
            es: 'En septiembre de 1892, la Tercera República celebra los cien años de la primera, nacida en septiembre de 1792. Tiene entonces veintidós años. Desde la Revolución, ningún régimen había durado tanto en Francia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-symboles',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi la République se donne-t-elle des symboles autour de 1880 ?',
              es: '¿Por qué la República se da símbolos hacia 1880?',
            },
            options: [
              {
                id: 'attacher',
                text: {
                  fr: "Pour que les Français reconnaissent ce régime et s'y attachent.",
                  es: 'Para que los franceses reconozcan este régimen y se encariñen con él.',
                },
              },
              {
                id: 'victoire',
                text: {
                  fr: 'Pour fêter une victoire contre la Prusse.',
                  es: 'Para celebrar una victoria contra Prusia.',
                },
              },
              {
                id: 'roi',
                text: {
                  fr: "Parce qu'un roi l'a ordonné.",
                  es: 'Porque un rey lo ordenó.',
                },
              },
              {
                id: 'lois',
                text: {
                  fr: 'Pour remplacer les lois.',
                  es: 'Para reemplazar las leyes.',
                },
              },
            ],
            answer: 'attacher',
            hint: {
              fr: 'En 1870, beaucoup de Français ne sont pas encore républicains.',
              es: 'En 1870, muchos franceses todavía no son republicanos.',
            },
            explanation: {
              fr: "La République est jeune et contestée. Un hymne, une fête, un drapeau et le visage de Marianne la rendent présente partout. La guerre de 1870, elle, s'est terminée par une défaite.",
              es: 'La República es joven y discutida. Un himno, una fiesta, una bandera y el rostro de Marianne la hacen presente en todas partes. La guerra de 1870, en cambio, terminó en una derrota.',
            },
          },
        },
      ],
    },
    {
      id: 'l-ecole-de-jules-ferry',
      title: {
        fr: "L'école de Jules Ferry : gratuite, laïque, obligatoire",
        es: 'La escuela de Jules Ferry: gratuita, laica, obligatoria',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Avant 1880, beaucoup d'enfants ne vont pas à l'école, ou n'y vont que l'hiver. Le reste de l'année, ils gardent les bêtes ou aident aux champs. Beaucoup de familles doivent payer l'école, et c'est souvent l'Église qui la tient.\n\nLes républicains pensent qu'un citoyen qui vote doit savoir lire, écrire et compter. Le ministre Jules Ferry fait voter deux lois, en 1881 et en 1882. Elles tiennent en trois mots.",
            es: 'Antes de 1880, muchos niños no van a la escuela, o solo van en invierno. El resto del año cuidan los animales o ayudan en el campo. Muchas familias tienen que pagar la escuela, y a menudo la dirige la Iglesia.\n\nLos republicanos piensan que un ciudadano que vota debe saber leer, escribir y contar. El ministro Jules Ferry hace aprobar dos leyes, en 1881 y en 1882. Caben en tres palabras.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les trois mots des lois Ferry',
            es: 'Las tres palabras de las leyes Ferry',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Loi', es: 'Ley' },
            { fr: 'Ce que cela change', es: 'Lo que cambia' },
          ],
          rows: [
            [
              { fr: 'Gratuite', es: 'Gratuita' },
              { fr: '16 juin 1881', es: '16 de junio de 1881' },
              {
                fr: "Les familles ne paient plus l'école primaire publique.",
                es: 'Las familias ya no pagan la escuela primaria pública.',
              },
            ],
            [
              { fr: 'Obligatoire', es: 'Obligatoria' },
              { fr: '28 mars 1882', es: '28 de marzo de 1882' },
              {
                fr: "Filles et garçons doivent être instruits de 6 à 13 ans, à l'école ou dans leur famille.",
                es: 'Niñas y niños deben recibir instrucción de los 6 a los 13 años, en la escuela o en su familia.',
              },
            ],
            [
              { fr: 'Laïque', es: 'Laica' },
              { fr: '28 mars 1882', es: '28 de marzo de 1882' },
              {
                fr: "L'école publique n'enseigne plus la religion. Une leçon de morale et d'instruction civique la remplace.",
                es: 'La escuela pública ya no enseña religión. La reemplaza una lección de moral y de educación cívica.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Sur les photographies de classe de cette époque, les élèves sont assis deux par deux à des pupitres de bois. Chacun a un encrier et écrit à la plume. Au mur, on voit un tableau noir et une carte de France. Garçons et filles ont le plus souvent des écoles ou des classes séparées. Le maître s'appelle l'**instituteur**, la maîtresse l'**institutrice**.\n\nLe jeudi, il n'y a pas classe. Les parents qui le souhaitent utilisent ce jour pour faire donner à leurs enfants une instruction religieuse, en dehors de l'école.",
            es: 'En las fotografías escolares de esa época, los alumnos están sentados de dos en dos en pupitres de madera. Cada uno tiene un tintero y escribe con pluma. En la pared se ven un pizarrón y un mapa de Francia. Niños y niñas tienen casi siempre escuelas o clases separadas. El maestro se llama *instituteur* y la maestra, *institutrice*.\n\nLos jueves no hay clase. Los padres que lo desean usan ese día para que sus hijos reciban instrucción religiosa, fuera de la escuela.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce que « laïque » veut dire',
            es: 'Lo que quiere decir «laica»',
          },
          body: {
            fr: "Une école laïque ne prend parti pour aucune religion. Elle n'interdit à personne de croire : chaque famille garde ses croyances et les pratique en dehors de l'école.",
            es: 'Una escuela laica no toma partido por ninguna religión. No le prohíbe a nadie creer: cada familia conserva sus creencias y las practica fuera de la escuela.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Ailleurs, dans les mêmes années',
            es: 'En otros países, por los mismos años',
          },
          body: {
            fr: "D'autres pays ouvrent l'école à tous à la même époque. Au Costa Rica, la Constitution de 1869 déclare déjà l'école primaire gratuite et obligatoire. En Argentine, une loi de 1884 fait de même. Partout, il a ensuite fallu des années pour ouvrir assez d'écoles et former les maîtres.",
            es: 'Otros países abren la escuela a todos en la misma época. En Costa Rica, la Constitución de 1869 ya declara la escuela primaria gratuita y obligatoria. En Argentina, una ley de 1884 hace lo mismo. En todas partes hicieron falta luego muchos años para abrir suficientes escuelas y formar maestros.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-laique',
            kind: 'choice',
            prompt: {
              fr: 'Une école publique « laïque », c’est une école…',
              es: 'Una escuela pública «laica» es una escuela…',
            },
            options: [
              {
                id: 'neutre',
                text: {
                  fr: "qui n'enseigne aucune religion et n'en favorise aucune.",
                  es: 'que no enseña ninguna religión ni favorece a ninguna.',
                },
              },
              {
                id: 'interdit',
                text: {
                  fr: 'qui interdit aux élèves de croire en Dieu.',
                  es: 'que prohíbe a los alumnos creer en Dios.',
                },
              },
              {
                id: 'gratuite',
                text: {
                  fr: 'où les familles ne paient rien.',
                  es: 'donde las familias no pagan nada.',
                },
              },
              {
                id: 'garcons',
                text: {
                  fr: 'réservée aux garçons.',
                  es: 'reservada a los varones.',
                },
              },
            ],
            answer: 'neutre',
            hint: {
              fr: 'Le mot parle de religion, pas d’argent.',
              es: 'La palabra habla de religión, no de dinero.',
            },
            explanation: {
              fr: "Laïque : l'école publique n'enseigne pas la religion et reste neutre. Chacun garde le droit de croire. « Où l'on ne paie rien », c'est le mot gratuite.",
              es: 'Laica: la escuela pública no enseña religión y se mantiene neutral. Cada persona conserva el derecho de creer. «Donde no se paga nada» corresponde a la palabra gratuita.',
            },
          },
        },
      ],
    },
    {
      id: 'des-libertes-nouvelles',
      title: {
        fr: 'Des libertés votées une à une',
        es: 'Libertades aprobadas una por una',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une république protège aussi des **libertés** : ce que chacun a le droit de faire sans demander la permission au pouvoir. Avant 1881, le gouvernement pouvait empêcher un journal de paraître ou une réunion de se tenir. Entre 1881 et 1905, les députés votent plusieurs lois qui changent cela.',
            es: 'Una república también protege **libertades**: lo que cada persona tiene derecho a hacer sin pedirle permiso al poder. Antes de 1881, el gobierno podía impedir que saliera un periódico o que se celebrara una reunión. Entre 1881 y 1905, los diputados votan varias leyes que cambian eso.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Cinq lois, cinq libertés',
            es: 'Cinco leyes, cinco libertades',
          },
          headers: [
            { fr: 'Année', es: 'Año' },
            { fr: 'Loi', es: 'Ley' },
            { fr: "Ce qu'elle permet", es: 'Lo que permite' },
          ],
          rows: [
            [
              '1881',
              { fr: 'Liberté de réunion', es: 'Libertad de reunión' },
              {
                fr: "Se réunir en public pour discuter sans demander d'autorisation.",
                es: 'Reunirse en público para debatir sin pedir autorización.',
              },
            ],
            [
              '1881',
              { fr: 'Liberté de la presse', es: 'Libertad de prensa' },
              {
                fr: 'Publier un journal ou un livre sans le faire contrôler avant.',
                es: 'Publicar un periódico o un libro sin que nadie lo revise antes.',
              },
            ],
            [
              '1884',
              { fr: 'Syndicats autorisés', es: 'Sindicatos autorizados' },
              {
                fr: "Les travailleurs peuvent s'unir pour défendre leurs salaires et leurs conditions de travail.",
                es: 'Los trabajadores pueden unirse para defender sus salarios y sus condiciones de trabajo.',
              },
            ],
            [
              '1901',
              { fr: "Liberté d'association", es: 'Libertad de asociación' },
              {
                fr: 'Créer librement une association : un club de sport, une chorale.',
                es: 'Crear libremente una asociación: un club deportivo, un coro.',
              },
            ],
            [
              '1905',
              {
                fr: "Séparation des Églises et de l'État",
                es: 'Separación de las Iglesias y el Estado',
              },
              {
                fr: "L'État ne finance plus aucune religion. Chacun est libre de croire ou de ne pas croire.",
                es: 'El Estado ya no financia ninguna religión. Cada persona es libre de creer o de no creer.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Une liberté a aussi des limites, fixées par la loi. La loi sur la presse interdit par exemple d'injurier quelqu'un, ou de l'accuser sans preuve d'un fait qui salit sa réputation.",
            es: 'Una libertad también tiene límites, fijados por la ley. La ley de prensa prohíbe, por ejemplo, insultar a alguien o acusarlo sin pruebas de un hecho que manche su reputación.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Un État laïque', es: 'Un Estado laico' },
          body: {
            fr: "Depuis la loi de 1905, l'État français est **laïque** : il est séparé des religions, n'en favorise aucune et protège la liberté de conscience. La même idée guidait déjà l'école publique depuis 1882.",
            es: 'Desde la ley de 1905, el Estado francés es **laico**: está separado de las religiones, no favorece a ninguna y protege la libertad de conciencia. La misma idea ya guiaba la escuela pública desde 1882.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-1905',
            kind: 'choice',
            prompt: {
              fr: 'Que change la loi de 1905 ?',
              es: '¿Qué cambia la ley de 1905?',
            },
            options: [
              {
                id: 'separe',
                text: {
                  fr: "Elle sépare les Églises et l'État.",
                  es: 'Separa las Iglesias y el Estado.',
                },
              },
              {
                id: 'interdit',
                text: {
                  fr: 'Elle interdit les religions.',
                  es: 'Prohíbe las religiones.',
                },
              },
              {
                id: 'ecole',
                text: {
                  fr: "Elle rend l'instruction obligatoire.",
                  es: 'Hace obligatoria la instrucción.',
                },
              },
              {
                id: 'vote',
                text: {
                  fr: 'Elle donne le droit de vote aux femmes.',
                  es: 'Da el derecho al voto a las mujeres.',
                },
              },
            ],
            answer: 'separe',
            hint: {
              fr: 'Relis la dernière ligne du tableau.',
              es: 'Vuelve a leer la última fila de la tabla.',
            },
            explanation: {
              fr: "La loi de 1905 sépare les Églises et l'État : l'État ne finance aucune religion et garantit à chacun la liberté de croire ou non. L'instruction obligatoire date de 1882, le vote des femmes de 1944.",
              es: 'La ley de 1905 separa las Iglesias y el Estado: el Estado no financia ninguna religión y garantiza a cada persona la libertad de creer o no. La instrucción obligatoria es de 1882 y el voto de las mujeres, de 1944.',
            },
          },
        },
      ],
    },
    {
      id: 'qui-vote',
      title: {
        fr: 'Qui vote, et qui ne vote pas encore',
        es: 'Quién vota y quién todavía no',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Depuis 1848, tous les hommes français de 21 ans ou plus peuvent voter : c'est le **suffrage universel masculin**. Le mot « universel » trompe, car il laisse de côté la moitié des adultes.\n\nLes femmes ne votent pas. Elles obtiennent ce droit en 1944 seulement, et votent pour la première fois en 1945. Dans les **colonies**, des territoires d'Afrique et d'Asie que la France domine et agrandit à cette époque, la plupart des habitants ne votent pas non plus. Ils sont soumis à des règles plus dures que les citoyens français.\n\nL'âge du vote change lui aussi : il passe de 21 à 18 ans en 1974.",
            es: 'Desde 1848, todos los hombres franceses de 21 años o más pueden votar: es el **sufragio universal masculino**. La palabra «universal» engaña, porque deja fuera a la mitad de los adultos.\n\nLas mujeres no votan. Obtienen ese derecho apenas en 1944 y votan por primera vez en 1945. En las **colonias**, territorios de África y Asia que Francia domina y agranda en esa época, la mayoría de los habitantes tampoco vota. Están sometidos a reglas más duras que los ciudadanos franceses.\n\nLa edad para votar también cambia: pasa de 21 a 18 años en 1974.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le droit de vote en France, étape par étape',
            es: 'El derecho al voto en Francia, paso a paso',
          },
          visual: {
            kind: 'timeline',
            start: 1840,
            end: 1980,
            events: [
              {
                year: 1848,
                label: {
                  fr: 'tous les hommes de 21 ans et plus',
                  es: 'todos los hombres de 21 años o más',
                },
              },
              {
                year: 1944,
                label: { fr: 'les femmes aussi', es: 'también las mujeres' },
              },
              {
                year: 1974,
                label: { fr: 'dès 18 ans', es: 'desde los 18 años' },
              },
            ],
          },
          caption: {
            fr: 'Près d’un siècle sépare le vote des hommes et celui des femmes.',
            es: 'Casi un siglo separa el voto de los hombres y el de las mujeres.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-vote-1900',
            kind: 'truefalse',
            prompt: {
              fr: 'En 1900, les Françaises votent comme les Français.',
              es: 'En 1900, las francesas votan igual que los franceses.',
            },
            answer: false,
            hint: {
              fr: 'Cherche sur la frise la date du vote des femmes.',
              es: 'Busca en la línea del tiempo la fecha del voto de las mujeres.',
            },
            explanation: {
              fr: 'Faux. En 1900, seuls les hommes de 21 ans et plus votent. Les femmes obtiennent le droit de vote en 1944.',
              es: 'Falso. En 1900 solo votan los hombres de 21 años o más. Las mujeres obtienen el derecho al voto en 1944.',
            },
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Replace les grandes dates de la IIIe République',
            es: 'Vuelve a colocar las grandes fechas de la Tercera República',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: 1865,
            end: 1950,
            events: [
              {
                year: 1870,
                label: {
                  fr: 'Proclamation de la IIIe République',
                  es: 'Proclamación de la Tercera República',
                },
                detail: {
                  fr: 'Le 4 septembre, à Paris, après la défaite de Napoléon III à Sedan.',
                  es: 'El 4 de septiembre, en París, tras la derrota de Napoleón III en Sedán.',
                },
              },
              {
                year: 1875,
                label: {
                  fr: 'Des lois organisent la République',
                  es: 'Unas leyes organizan la República',
                },
                detail: {
                  fr: 'Elles disent qui vote les lois et qui élit le président.',
                  es: 'Dicen quién vota las leyes y quién elige al presidente.',
                },
              },
              {
                year: 1880,
                label: {
                  fr: 'Le 14 juillet devient la fête nationale',
                  es: 'El 14 de julio pasa a ser la fiesta nacional',
                },
                detail: {
                  fr: "Un an plus tôt, La Marseillaise est redevenue l'hymne national.",
                  es: 'Un año antes, La Marsellesa volvió a ser el himno nacional.',
                },
              },
              {
                year: 1881,
                label: {
                  fr: 'École gratuite, presse et réunions libres',
                  es: 'Escuela gratuita, prensa y reuniones libres',
                },
                detail: {
                  fr: "Trois lois la même année : l'école primaire publique gratuite, la liberté de réunion et la liberté de la presse.",
                  es: 'Tres leyes el mismo año: la escuela primaria pública gratuita, la libertad de reunión y la libertad de prensa.',
                },
              },
              {
                year: 1882,
                label: {
                  fr: 'Instruction obligatoire, école publique laïque',
                  es: 'Instrucción obligatoria, escuela pública laica',
                },
                detail: {
                  fr: 'De 6 à 13 ans, pour les filles comme pour les garçons.',
                  es: 'De los 6 a los 13 años, tanto para las niñas como para los niños.',
                },
              },
              {
                year: 1884,
                label: {
                  fr: 'Les syndicats sont autorisés',
                  es: 'Se autorizan los sindicatos',
                },
              },
              {
                year: 1901,
                label: {
                  fr: "Liberté d'association",
                  es: 'Libertad de asociación',
                },
              },
              {
                year: 1905,
                label: {
                  fr: "Séparation des Églises et de l'État",
                  es: 'Separación de las Iglesias y el Estado',
                },
              },
              {
                year: 1944,
                label: {
                  fr: 'Droit de vote des femmes',
                  es: 'Derecho al voto de las mujeres',
                },
                detail: {
                  fr: 'Elles votent pour la première fois en 1945.',
                  es: 'Votan por primera vez en 1945.',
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
      fr: 'Dans une **république**, les dirigeants sont élus pour un temps limité. La IIIe République dure de 1870 à 1940.',
      es: 'En una **república**, los gobernantes son elegidos por un tiempo limitado. La Tercera República dura de 1870 a 1940.',
    },
    {
      fr: "Ses symboles s'installent autour de 1880 : La Marseillaise, le 14 juillet, le drapeau tricolore, la devise et Marianne.",
      es: 'Sus símbolos se instalan hacia 1880: La Marsellesa, el 14 de julio, la bandera tricolor, el lema y Marianne.',
    },
    {
      fr: "Les lois Ferry (1881-1882) rendent l'école primaire publique **gratuite et laïque**, et l'instruction **obligatoire** de 6 à 13 ans.",
      es: 'Las leyes Ferry (1881-1882) hacen la escuela primaria pública **gratuita y laica**, y la instrucción **obligatoria** de los 6 a los 13 años.',
    },
    {
      fr: "De 1881 à 1905, des lois garantissent la liberté de se réunir, de publier, de se syndiquer et de s'associer. La loi de 1905 sépare les Églises et l'État.",
      es: 'De 1881 a 1905, unas leyes garantizan la libertad de reunirse, de publicar, de formar sindicatos y de asociarse. La ley de 1905 separa las Iglesias y el Estado.',
    },
    {
      fr: 'Seuls les hommes votent alors. Les femmes obtiennent le droit de vote en **1944**.',
      es: 'En esa época solo votan los hombres. Las mujeres obtienen el derecho al voto en **1944**.',
    },
  ],
  terms: [
    {
      term: { fr: 'république', es: 'república' },
      definition: {
        fr: 'Régime où les dirigeants sont élus pour un temps limité.',
        es: 'Régimen en el que los gobernantes son elegidos por un tiempo limitado.',
      },
    },
    {
      term: { fr: 'régime', es: 'régimen' },
      definition: {
        fr: 'La façon dont un pays est gouverné : monarchie, empire, république.',
        es: 'La manera en que se gobierna un país: monarquía, imperio, república.',
      },
    },
    {
      term: { fr: 'député', es: 'diputado (député)' },
      definition: {
        fr: 'Personne élue par les citoyens pour voter les lois.',
        es: 'Persona elegida por los ciudadanos para votar las leyes.',
      },
    },
    {
      term: { fr: 'symbole', es: 'símbolo' },
      definition: {
        fr: 'Image, chant ou objet qui représente une idée ou un pays.',
        es: 'Imagen, canto u objeto que representa una idea o un país.',
      },
    },
    {
      term: { fr: 'laïque', es: 'laico, laica (laïque)' },
      definition: {
        fr: "Séparé des religions : l'école ou l'État laïque n'en enseigne et n'en favorise aucune.",
        es: 'Separado de las religiones: la escuela o el Estado laico no enseña ni favorece ninguna.',
      },
    },
    {
      term: { fr: 'suffrage universel', es: 'sufragio universal' },
      definition: {
        fr: 'Droit de vote donné à tous les citoyens adultes. De 1848 à 1944, il ne concerne que les hommes.',
        es: 'Derecho al voto de todos los ciudadanos adultos. De 1848 a 1944 solo incluye a los hombres.',
      },
    },
    {
      term: { fr: 'colonie', es: 'colonia' },
      definition: {
        fr: 'Territoire conquis et dirigé par un autre pays.',
        es: 'Territorio conquistado y gobernado por otro país.',
      },
    },
    {
      term: { fr: 'mairie', es: 'alcaldía (mairie)' },
      definition: {
        fr: "Bâtiment où travaille le maire, l'élu qui dirige une commune (une ville ou un village).",
        es: 'Edificio donde trabaja el alcalde, la persona elegida que dirige un municipio (una ciudad o un pueblo).',
      },
    },
  ],
  practice: [
    {
      id: 'date-proclamation',
      kind: 'choice',
      prompt: {
        fr: 'En quelle année la IIIe République est-elle proclamée ?',
        es: '¿En qué año se proclama la Tercera República?',
      },
      options: [
        { id: 'a', text: '1789' },
        { id: 'b', text: '1848' },
        { id: 'c', text: '1870' },
        { id: 'd', text: '1905' },
      ],
      answer: 'c',
      hint: {
        fr: 'Elle naît juste après la défaite de Napoléon III.',
        es: 'Nace justo después de la derrota de Napoleón III.',
      },
      explanation: {
        fr: 'La IIIe République est proclamée le 4 septembre 1870. 1789 est la Révolution, 1848 la Deuxième République, 1905 la séparation des Églises et de l’État.',
        es: 'La Tercera República se proclama el 4 de septiembre de 1870. 1789 es la Revolución, 1848 la Segunda República y 1905 la separación de las Iglesias y el Estado.',
      },
    },
    {
      id: 'regimes-qui-gouverne',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque régime à celui qui gouverne.',
        es: 'Une cada régimen con quien gobierna.',
      },
      pairs: [
        {
          id: 'monarchie',
          left: { fr: 'monarchie', es: 'monarquía' },
          right: { fr: 'un roi', es: 'un rey' },
        },
        {
          id: 'empire',
          left: { fr: 'empire', es: 'imperio' },
          right: { fr: 'un empereur', es: 'un emperador' },
        },
        {
          id: 'republique',
          left: { fr: 'république', es: 'república' },
          right: {
            fr: 'des dirigeants élus',
            es: 'gobernantes elegidos',
          },
        },
      ],
      hint: {
        fr: 'Un seul de ces régimes choisit ses dirigeants par un vote.',
        es: 'Solo uno de estos regímenes elige a sus gobernantes por votación.',
      },
      explanation: {
        fr: 'Un roi dirige une monarchie, un empereur un empire. Dans une république, les dirigeants sont élus.',
        es: 'Un rey dirige una monarquía y un emperador, un imperio. En una república, los gobernantes son elegidos.',
      },
    },
    {
      id: 'symboles-ou-non',
      kind: 'classify',
      prompt: {
        fr: 'Symbole de la République, ou symbole des rois et des empereurs ?',
        es: '¿Símbolo de la República, o símbolo de los reyes y los emperadores?',
      },
      categories: [
        {
          id: 'republique',
          label: { fr: 'La République', es: 'La República' },
        },
        {
          id: 'rois',
          label: { fr: 'Les rois ou les empereurs', es: 'Reyes o emperadores' },
        },
      ],
      items: [
        {
          id: 'marseillaise',
          text: { fr: 'La Marseillaise', es: 'La Marsellesa' },
          category: 'republique',
        },
        {
          id: 'couronne',
          text: { fr: 'la couronne', es: 'la corona' },
          category: 'rois',
        },
        { id: 'marianne', text: 'Marianne', category: 'republique' },
        {
          id: 'lys',
          text: { fr: 'la fleur de lys', es: 'la flor de lis' },
          category: 'rois',
        },
        {
          id: 'devise',
          text: {
            fr: '« Liberté, Égalité, Fraternité »',
            es: '«Libertad, Igualdad, Fraternidad»',
          },
          category: 'republique',
        },
        {
          id: 'aigle',
          text: { fr: "l'aigle impérial", es: 'el águila imperial' },
          category: 'rois',
        },
      ],
      hint: {
        fr: 'Demande-toi si le signe représente un homme qui règne seul, ou tout un peuple.',
        es: 'Pregúntate si el signo representa a un hombre que reina solo, o a todo un pueblo.',
      },
      explanation: {
        fr: 'La Marseillaise, Marianne et la devise représentent la République. La couronne et la fleur de lys sont les signes des rois, l’aigle celui des empereurs Napoléon.',
        es: 'La Marsellesa, Marianne y el lema representan a la República. La corona y la flor de lis son los signos de los reyes, y el águila, el de los emperadores Napoleón.',
      },
    },
    {
      id: 'ordre-regimes',
      kind: 'order',
      prompt: {
        fr: 'Range ces régimes du plus ancien au plus récent.',
        es: 'Ordena estos regímenes del más antiguo al más reciente.',
      },
      items: [
        {
          id: 'r1',
          text: { fr: 'Première République', es: 'Primera República' },
        },
        { id: 'e1', text: { fr: 'Premier Empire', es: 'Primer Imperio' } },
        {
          id: 'r2',
          text: { fr: 'Deuxième République', es: 'Segunda República' },
        },
        { id: 'e2', text: { fr: 'Second Empire', es: 'Segundo Imperio' } },
        {
          id: 'r3',
          text: { fr: 'Troisième République', es: 'Tercera República' },
        },
      ],
      hint: {
        fr: 'Les numéros donnent déjà une partie de l’ordre. Chaque empire suit une république.',
        es: 'Los números ya dan parte del orden. Cada imperio viene después de una república.',
      },
      explanation: {
        fr: 'Première République (1792), Premier Empire (1804), Deuxième République (1848), Second Empire (1852), Troisième République (1870).',
        es: 'Primera República (1792), Primer Imperio (1804), Segunda República (1848), Segundo Imperio (1852), Tercera República (1870).',
      },
    },
    {
      id: 'trois-mots-ferry',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon mot des lois Ferry.',
        es: 'Completa con la palabra correcta de las leyes Ferry.',
      },
      text: {
        fr: "{1} : les familles ne paient plus l'école publique. {2} : tous les enfants de 6 à 13 ans doivent être instruits. {3} : l'école publique n'enseigne aucune religion.",
        es: '{1}: las familias ya no pagan la escuela pública. {2}: todos los niños de 6 a 13 años deben recibir instrucción. {3}: la escuela pública no enseña ninguna religión.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'Laïque', es: 'Laica' },
            { fr: 'Gratuite', es: 'Gratuita' },
            { fr: 'Obligatoire', es: 'Obligatoria' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'Laïque', es: 'Laica' },
            { fr: 'Gratuite', es: 'Gratuita' },
            { fr: 'Obligatoire', es: 'Obligatoria' },
          ],
          answer: 2,
        },
        {
          id: '3',
          options: [
            { fr: 'Laïque', es: 'Laica' },
            { fr: 'Gratuite', es: 'Gratuita' },
            { fr: 'Obligatoire', es: 'Obligatoria' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Un mot parle d’argent, un autre de devoir, le dernier de religion.',
        es: 'Una palabra habla de dinero, otra de deber y la última de religión.',
      },
      explanation: {
        fr: 'Gratuite : on ne paie pas. Obligatoire : tous les enfants doivent être instruits. Laïque : aucune religion n’est enseignée à l’école publique.',
        es: 'Gratuita: no se paga. Obligatoria: todos los niños deben recibir instrucción. Laica: en la escuela pública no se enseña ninguna religión.',
      },
    },
    {
      id: 'age-obligation',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: "Après la loi de 1882, jusqu'à quel âge l'instruction est-elle obligatoire ?",
        es: 'Después de la ley de 1882, ¿hasta qué edad es obligatoria la instrucción?',
      },
      answers: ['13'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Relis le tableau des trois mots des lois Ferry.',
        es: 'Vuelve a leer la tabla de las tres palabras de las leyes Ferry.',
      },
      explanation: {
        fr: "La loi du 28 mars 1882 rend l'instruction obligatoire de 6 à 13 ans, pour les filles comme pour les garçons.",
        es: 'La ley del 28 de marzo de 1882 hace obligatoria la instrucción de los 6 a los 13 años, tanto para las niñas como para los niños.',
      },
    },
    {
      id: 'libertes-votees',
      kind: 'multi',
      prompt: {
        fr: 'Quelles libertés sont garanties par des lois votées entre 1881 et 1905 ?',
        es: '¿Qué libertades quedan garantizadas por leyes aprobadas entre 1881 y 1905?',
      },
      options: [
        {
          id: 'presse',
          text: {
            fr: 'publier un journal sans contrôle avant',
            es: 'publicar un periódico sin revisión previa',
          },
        },
        {
          id: 'reunion',
          text: { fr: 'se réunir en public', es: 'reunirse en público' },
        },
        {
          id: 'vote-femmes',
          text: {
            fr: 'voter, pour les femmes',
            es: 'votar, para las mujeres',
          },
        },
        {
          id: 'syndicat',
          text: { fr: 'créer un syndicat', es: 'crear un sindicato' },
        },
        {
          id: 'association',
          text: { fr: 'créer une association', es: 'crear una asociación' },
        },
        {
          id: 'impots',
          text: {
            fr: "ne plus payer d'impôts",
            es: 'dejar de pagar impuestos',
          },
        },
      ],
      answers: ['presse', 'reunion', 'syndicat', 'association'],
      hint: {
        fr: 'Quatre réponses sont dans le tableau des cinq lois.',
        es: 'Cuatro respuestas están en la tabla de las cinco leyes.',
      },
      explanation: {
        fr: "Presse et réunion en 1881, syndicats en 1884, associations en 1901. Les femmes ne votent qu'à partir de 1944, et aucune loi ne supprime l'impôt.",
        es: 'Prensa y reunión en 1881, sindicatos en 1884, asociaciones en 1901. Las mujeres solo votan a partir de 1944, y ninguna ley suprime los impuestos.',
      },
    },
    {
      id: 'dates-lois',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque année à la loi votée.',
        es: 'Une cada año con la ley aprobada.',
      },
      pairs: [
        {
          id: 'p1881',
          left: '1881',
          right: {
            fr: 'école primaire publique gratuite',
            es: 'escuela primaria pública gratuita',
          },
        },
        {
          id: 'p1882',
          left: '1882',
          right: {
            fr: 'instruction obligatoire',
            es: 'instrucción obligatoria',
          },
        },
        {
          id: 'p1901',
          left: '1901',
          right: { fr: "liberté d'association", es: 'libertad de asociación' },
        },
        {
          id: 'p1905',
          left: '1905',
          right: {
            fr: "séparation des Églises et de l'État",
            es: 'separación de las Iglesias y el Estado',
          },
        },
      ],
      hint: {
        fr: "L'école gratuite vient un an avant l'école obligatoire.",
        es: 'La escuela gratuita llega un año antes que la obligatoria.',
      },
      explanation: {
        fr: "1881 : gratuité. 1882 : obligation et laïcité de l'école publique. 1901 : associations. 1905 : séparation des Églises et de l'État.",
        es: '1881: gratuidad. 1882: obligación y laicidad de la escuela pública. 1901: asociaciones. 1905: separación de las Iglesias y el Estado.',
      },
    },
    {
      id: 'president-elu-par',
      kind: 'truefalse',
      prompt: {
        fr: 'Sous la IIIe République, les citoyens élisent directement le président de la République.',
        es: 'En la Tercera República, los ciudadanos eligen directamente al presidente de la República.',
      },
      answer: false,
      hint: {
        fr: 'Souviens-toi de ce que fixent les lois de 1875 : qui élit qui ?',
        es: 'Recuerda lo que fijan las leyes de 1875: ¿quién elige a quién?',
      },
      explanation: {
        fr: 'Faux. Les hommes élisent les députés. Ce sont les députés et les sénateurs réunis qui élisent le président.',
        es: 'Falso. Los hombres eligen a los diputados. Son los diputados y los senadores, reunidos, quienes eligen al presidente.',
      },
    },
    {
      id: 'universel-vraiment',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi le suffrage « universel » de 1848 ne l’est-il pas vraiment ?',
        es: '¿Por qué el sufragio «universal» de 1848 no lo es de verdad?',
      },
      options: [
        {
          id: 'femmes',
          text: {
            fr: 'Les femmes ne votent pas.',
            es: 'Las mujeres no votan.',
          },
        },
        {
          id: 'riches',
          text: {
            fr: 'Seuls les hommes riches votent.',
            es: 'Solo votan los hombres ricos.',
          },
        },
        {
          id: 'lire',
          text: {
            fr: 'Il faut savoir lire pour voter.',
            es: 'Hay que saber leer para votar.',
          },
        },
        {
          id: 'paris',
          text: {
            fr: 'Seuls les Parisiens votent.',
            es: 'Solo votan los parisinos.',
          },
        },
      ],
      answer: 'femmes',
      hint: {
        fr: 'Cherche qui manque parmi les adultes.',
        es: 'Busca quién falta entre los adultos.',
      },
      explanation: {
        fr: 'Depuis 1848, tous les hommes de 21 ans et plus votent, riches ou pauvres. Mais les femmes, la moitié des adultes, attendent 1944.',
        es: 'Desde 1848 votan todos los hombres de 21 años o más, ricos o pobres. Pero las mujeres, la mitad de los adultos, esperan hasta 1944.',
      },
    },
    {
      id: 'probleme-eleve-1886',
      kind: 'choice',
      prompt: {
        fr: 'En 1886, une fille de 10 ans vit dans un village français. Ses parents ont peu d’argent. Que dit la loi pour elle ?',
        es: 'En 1886, una niña de 10 años vive en un pueblo francés. Sus padres tienen poco dinero. ¿Qué dice la ley sobre ella?',
      },
      options: [
        {
          id: 'instruite',
          text: {
            fr: "Elle doit être instruite, et l'école publique du village est gratuite.",
            es: 'Debe recibir instrucción, y la escuela pública del pueblo es gratuita.',
          },
        },
        {
          id: 'payer',
          text: {
            fr: "Elle va à l'école seulement si ses parents peuvent payer.",
            es: 'Va a la escuela solo si sus padres pueden pagar.',
          },
        },
        {
          id: 'freres',
          text: {
            fr: "L'école est obligatoire pour ses frères, pas pour elle.",
            es: 'La escuela es obligatoria para sus hermanos, no para ella.',
          },
        },
        {
          id: 'travail',
          text: {
            fr: "Elle a passé l'âge : l'obligation s'arrête à 8 ans.",
            es: 'Ya pasó la edad: la obligación termina a los 8 años.',
          },
        },
      ],
      answer: 'instruite',
      hint: {
        fr: 'Deux lois sont déjà votées en 1886. Vérifie son âge et ce que paient les familles.',
        es: 'En 1886 ya hay dos leyes aprobadas. Comprueba su edad y lo que pagan las familias.',
      },
      explanation: {
        fr: "Depuis 1881, l'école primaire publique est gratuite. Depuis 1882, l'instruction est obligatoire de 6 à 13 ans, pour les filles comme pour les garçons. À 10 ans, elle est concernée.",
        es: 'Desde 1881, la escuela primaria pública es gratuita. Desde 1882, la instrucción es obligatoria de los 6 a los 13 años, tanto para las niñas como para los niños. Con 10 años, la ley la incluye.',
      },
    },
    {
      id: 'probleme-premier-vote',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une Française née en janvier 1900 vote pour la première fois en avril 1945. Quel âge a-t-elle ce jour-là ?',
        es: 'Una francesa nacida en enero de 1900 vota por primera vez en abril de 1945. ¿Qué edad tiene ese día?',
      },
      answers: ['45'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Soustrais son année de naissance de l’année du vote. Son anniversaire est déjà passé.',
        es: 'Resta su año de nacimiento al año de la votación. Ya pasó su cumpleaños.',
      },
      explanation: {
        fr: '1945 − 1900 = 45. Elle vote pour la première fois à 45 ans. Un homme du même âge votait depuis ses 21 ans.',
        es: '1945 − 1900 = 45. Vota por primera vez a los 45 años. Un hombre de la misma edad votaba desde los 21.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-1870',
      kind: 'cloze',
      prompt: {
        fr: 'Complète.',
        es: 'Completa.',
      },
      text: {
        fr: 'De 1852 à 1870, la France est dirigée par {1}. Le 4 septembre 1870, on proclame {2}.',
        es: 'De 1852 a 1870, Francia está gobernada por {1}. El 4 de septiembre de 1870 se proclama {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'un roi', es: 'un rey' },
            { fr: 'un empereur', es: 'un emperador' },
            { fr: 'un président', es: 'un presidente' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'la république', es: 'la república' },
            { fr: 'la monarchie', es: 'la monarquía' },
            { fr: "l'empire", es: 'el imperio' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: "De 1852 à 1870, c'est le Second Empire de Napoléon III. Après sa défaite, la IIIe République est proclamée.",
        es: 'De 1852 a 1870 es el Segundo Imperio de Napoleón III. Tras su derrota, se proclama la Tercera República.',
      },
    },
    {
      id: 'quiz-symboles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque symbole à ce qu’il est.',
        es: 'Une cada símbolo con lo que es.',
      },
      pairs: [
        {
          id: 'hymne',
          left: { fr: 'La Marseillaise', es: 'La Marsellesa' },
          right: { fr: "l'hymne national", es: 'el himno nacional' },
        },
        {
          id: 'visage',
          left: 'Marianne',
          right: {
            fr: 'le visage de la République',
            es: 'el rostro de la República',
          },
        },
        {
          id: 'fete',
          left: { fr: 'le 14 juillet', es: 'el 14 de julio' },
          right: { fr: 'la fête nationale', es: 'la fiesta nacional' },
        },
        {
          id: 'drapeau',
          left: { fr: 'bleu, blanc, rouge', es: 'azul, blanco, rojo' },
          right: { fr: 'le drapeau', es: 'la bandera' },
        },
      ],
      explanation: {
        fr: 'La Marseillaise est l’hymne, Marianne le visage de la République, le 14 juillet la fête nationale, et le bleu, blanc, rouge les couleurs du drapeau.',
        es: 'La Marsellesa es el himno, Marianne el rostro de la República, el 14 de julio la fiesta nacional, y azul, blanco y rojo los colores de la bandera.',
      },
    },
    {
      id: 'quiz-14-juillet',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En quelle année le 14 juillet devient-il la fête nationale ?',
        es: '¿En qué año el 14 de julio se convierte en fiesta nacional?',
      },
      answers: ['1880'],
      explanation: {
        fr: 'En 1880, dix ans après la proclamation de la IIIe République.',
        es: 'En 1880, diez años después de la proclamación de la Tercera República.',
      },
    },
    {
      id: 'quiz-ferry',
      kind: 'classify',
      prompt: {
        fr: 'Gratuite, laïque ou obligatoire ? Range chaque phrase.',
        es: '¿Gratuita, laica u obligatoria? Clasifica cada frase.',
      },
      categories: [
        { id: 'gratuite', label: { fr: 'Gratuite', es: 'Gratuita' } },
        { id: 'laique', label: { fr: 'Laïque', es: 'Laica' } },
        { id: 'obligatoire', label: { fr: 'Obligatoire', es: 'Obligatoria' } },
      ],
      items: [
        {
          id: 'i1',
          text: {
            fr: "Les familles ne paient plus l'école publique.",
            es: 'Las familias ya no pagan la escuela pública.',
          },
          category: 'gratuite',
        },
        {
          id: 'i2',
          text: {
            fr: "L'école publique n'enseigne plus la religion.",
            es: 'La escuela pública ya no enseña religión.',
          },
          category: 'laique',
        },
        {
          id: 'i3',
          text: {
            fr: 'Tous les enfants de 6 à 13 ans doivent être instruits.',
            es: 'Todos los niños de 6 a 13 años deben recibir instrucción.',
          },
          category: 'obligatoire',
        },
        {
          id: 'i4',
          text: {
            fr: 'Une leçon de morale remplace la leçon de religion.',
            es: 'Una lección de moral reemplaza la lección de religión.',
          },
          category: 'laique',
        },
        {
          id: 'i5',
          text: {
            fr: 'Un enfant de 9 ans ne peut plus passer toute l’année aux champs sans apprendre.',
            es: 'Un niño de 9 años ya no puede pasar todo el año en el campo sin aprender.',
          },
          category: 'obligatoire',
        },
      ],
      explanation: {
        fr: 'Gratuite parle de ce que paient les familles, laïque de la religion, obligatoire du devoir d’instruire tous les enfants.',
        es: 'Gratuita habla de lo que pagan las familias; laica, de la religión; obligatoria, del deber de instruir a todos los niños.',
      },
    },
    {
      id: 'quiz-presse',
      kind: 'choice',
      prompt: {
        fr: 'Que garantit la loi de 1881 sur la presse ?',
        es: '¿Qué garantiza la ley de prensa de 1881?',
      },
      options: [
        {
          id: 'publier',
          text: {
            fr: 'On peut publier un journal sans le faire contrôler avant.',
            es: 'Se puede publicar un periódico sin que nadie lo revise antes.',
          },
        },
        {
          id: 'gratuits',
          text: {
            fr: 'Les journaux sont gratuits.',
            es: 'Los periódicos son gratuitos.',
          },
        },
        {
          id: 'gouvernement',
          text: {
            fr: 'Seul le gouvernement publie des journaux.',
            es: 'Solo el gobierno publica periódicos.',
          },
        },
        {
          id: 'tout',
          text: {
            fr: 'On peut tout écrire, même des injures.',
            es: 'Se puede escribir cualquier cosa, incluso insultos.',
          },
        },
      ],
      answer: 'publier',
      explanation: {
        fr: 'La loi supprime le contrôle avant publication. Elle garde des limites : l’injure et l’accusation sans preuve restent punies.',
        es: 'La ley suprime la revisión antes de publicar. Conserva límites: el insulto y la acusación sin pruebas siguen castigándose.',
      },
    },
    {
      id: 'quiz-1905',
      kind: 'truefalse',
      prompt: {
        fr: 'La loi de 1905 interdit de pratiquer une religion en France.',
        es: 'La ley de 1905 prohíbe practicar una religión en Francia.',
      },
      answer: false,
      explanation: {
        fr: "Faux. Elle sépare les Églises et l'État et protège la liberté de croire ou de ne pas croire.",
        es: 'Falso. Separa las Iglesias y el Estado y protege la libertad de creer o de no creer.',
      },
    },
    {
      id: 'quiz-vote-femmes',
      kind: 'choice',
      prompt: {
        fr: 'En quelle année les Françaises obtiennent-elles le droit de vote ?',
        es: '¿En qué año obtienen las francesas el derecho al voto?',
      },
      options: [
        { id: 'a', text: '1848' },
        { id: 'b', text: '1882' },
        { id: 'c', text: '1905' },
        { id: 'd', text: '1944' },
      ],
      answer: 'd',
      explanation: {
        fr: 'En 1944. En 1848, seuls les hommes obtiennent le droit de vote.',
        es: 'En 1944. En 1848 solo los hombres obtienen el derecho al voto.',
      },
    },
    {
      id: 'quiz-qui-vote-1900',
      kind: 'multi',
      prompt: {
        fr: 'Qui a le droit de voter en France en 1900 ?',
        es: '¿Quién tiene derecho a votar en Francia en 1900?',
      },
      options: [
        {
          id: 'ouvrier',
          text: { fr: 'un ouvrier de 30 ans', es: 'un obrero de 30 años' },
        },
        {
          id: 'institutrice',
          text: {
            fr: 'une institutrice de 30 ans',
            es: 'una maestra de 30 años',
          },
        },
        {
          id: 'paysan',
          text: { fr: 'un paysan de 45 ans', es: 'un campesino de 45 años' },
        },
        {
          id: 'jeune',
          text: {
            fr: 'un jeune homme de 18 ans',
            es: 'un joven de 18 años',
          },
        },
      ],
      answers: ['ouvrier', 'paysan'],
      explanation: {
        fr: 'En 1900, votent les hommes de 21 ans et plus, quel que soit leur métier. Les femmes attendent 1944, et le vote à 18 ans date de 1974.',
        es: 'En 1900 votan los hombres de 21 años o más, sea cual sea su oficio. Las mujeres esperan hasta 1944, y el voto a los 18 años es de 1974.',
      },
    },
  ],
  flashcards: [
    {
      id: 'definition-republique',
      front: {
        fr: "Qu'est-ce qu'une république ?",
        es: '¿Qué es una república?',
      },
      back: {
        fr: 'Un régime où les dirigeants sont élus pour un temps limité.',
        es: 'Un régimen en el que los gobernantes son elegidos por un tiempo limitado.',
      },
    },
    {
      id: 'dates-troisieme',
      front: {
        fr: 'Quelles sont les dates de la IIIe République ?',
        es: '¿Cuáles son las fechas de la Tercera República?',
      },
      back: '1870-1940',
    },
    {
      id: 'symboles',
      front: {
        fr: 'Cite des symboles de la République française.',
        es: 'Nombra símbolos de la República francesa.',
      },
      back: {
        fr: 'Le drapeau tricolore, La Marseillaise, Marianne, la devise, le 14 juillet.',
        es: 'La bandera tricolor, La Marsellesa, Marianne, el lema, el 14 de julio.',
      },
    },
    {
      id: 'lois-ferry',
      front: {
        fr: "Que veulent dire les trois mots de l'école de Jules Ferry ?",
        es: '¿Qué quieren decir las tres palabras de la escuela de Jules Ferry?',
      },
      back: {
        fr: 'Gratuite : on ne paie pas. Laïque : aucune religion enseignée. Obligatoire : instruction de 6 à 13 ans.',
        es: 'Gratuita: no se paga. Laica: no se enseña ninguna religión. Obligatoria: instrucción de los 6 a los 13 años.',
      },
    },
    {
      id: 'libertes-1881',
      front: {
        fr: 'Quelles libertés datent de 1881 ?',
        es: '¿Qué libertades son de 1881?',
      },
      back: {
        fr: 'La liberté de réunion et la liberté de la presse.',
        es: 'La libertad de reunión y la libertad de prensa.',
      },
    },
    {
      id: 'loi-1905',
      front: {
        fr: 'Que fait la loi de 1905 ?',
        es: '¿Qué hace la ley de 1905?',
      },
      back: {
        fr: "Elle sépare les Églises et l'État. Chacun est libre de croire ou de ne pas croire.",
        es: 'Separa las Iglesias y el Estado. Cada persona es libre de creer o de no creer.',
      },
    },
    {
      id: 'vote-femmes',
      front: {
        fr: 'Depuis quand les femmes votent-elles en France ?',
        es: '¿Desde cuándo votan las mujeres en Francia?',
      },
      back: {
        fr: 'Droit obtenu en 1944, premier vote en 1945.',
        es: 'Derecho obtenido en 1944, primera votación en 1945.',
      },
    },
  ],
}
