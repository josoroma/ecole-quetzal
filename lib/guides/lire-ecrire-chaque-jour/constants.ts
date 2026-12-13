import type { Guide } from '@/lib/guides/schema'

export const GUIDE_LIRE_ECRIRE_CHAQUE_JOUR: Guide = {
  slug: 'lire-ecrire-chaque-jour',
  title: {
    fr: 'Lire et écrire chaque jour',
    es: 'Leer y escribir todos los días',
  },
  summary: {
    fr: 'Lire à voix haute et en silence, les repères de fluence pour le CM2 et la sixième, chronométrer une minute sans mettre l’enfant sous pression, trouver des livres avec peu d’argent, une dictée et quelques lignes d’écriture par jour, et garder deux langues vivantes à la maison.',
    es: 'Leer en voz alta y en silencio, las referencias de fluidez lectora para CM2 y sixième, cronometrar un minuto sin presionar al niño, conseguir libros con poco dinero, un dictado y unas líneas de escritura por día, y mantener vivos dos idiomas en casa.',
  },
  minutes: 11,
  reviewed: '2026-12-13',
  sources: [
    'francais-cycle3-2025',
    'depp-fluence-2026',
    'note-service-grammaire-2018',
    'dictee-quebec-2016',
    'montrul-2026',
    'melby-lervag-2011',
    'chao-2017',
    'huang-chalmers-2023',
  ],
  sections: [
    {
      id: 'ce-que-demande-le-programme',
      title: {
        fr: 'Ce que le programme de français demande',
        es: 'Lo que pide el programa de francés',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En vigueur en sixième depuis la rentrée 2025 et en CM2 depuis la rentrée 2026, le programme de 2025 fait lire et écrire les élèves tous les jours.',
            es: 'Vigente en *sixième* (6e, primer año del *collège*, la secundaria francesa) desde septiembre de 2025 y en *CM2* (último año de la primaria francesa) desde septiembre de 2026, el programa oficial de francés de 2025 hace leer y escribir a los alumnos todos los días.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'La lecture et l’écriture dans le programme de français de 2025.',
            es: 'La lectura y la escritura en el programa de francés de 2025.',
          },
          headers: [
            { fr: 'Classe', es: 'Grado' },
            { fr: 'Lire', es: 'Leer' },
            { fr: 'Écrire', es: 'Escribir' },
          ],
          rows: [
            [
              'CM2',
              {
                fr: 'Au moins sept œuvres complètes par an au cours moyen (CM1 et CM2). En CM2, au moins trois œuvres du patrimoine et quatre livres de littérature de jeunesse. Une lecture personnelle et silencieuse chaque jour. La lecture à voix haute expressive.',
                es: 'Al menos siete obras completas por año en el *cours moyen* (CM1 y CM2). En CM2, al menos tres obras clásicas y cuatro libros de literatura infantil y juvenil. Una lectura personal y silenciosa todos los días. La lectura expresiva en voz alta.',
              },
              {
                fr: 'Écrire chaque jour : copie de textes, écrits courts, dictées, textes personnels. Acquérir des stratégies de copie. Deux situations d’écriture mises en avant : décrire et faire dialoguer.',
                es: 'Escribir todos los días: copia de textos, escritos cortos, dictados, textos personales. Adquirir estrategias de copia. Dos situaciones de escritura destacadas: describir y hacer dialogar a personajes.',
              },
            ],
            [
              { fr: 'Sixième', es: 'Sixième' },
              {
                fr: 'Au moins six œuvres complètes par an : trois œuvres du patrimoine étudiées en entier en classe, et au moins trois lues seul. Lire à voix haute un texte de 10 à 20 lignes en regardant son public.',
                es: 'Al menos seis obras completas por año: tres obras clásicas estudiadas completas en clase y al menos tres leídas por cuenta propia. Leer en voz alta un texto de 10 a 20 líneas mirando al público.',
              },
              {
                fr: 'Écrire à chaque séance : textes courts de travail, textes personnels, et régulièrement des textes plus longs, avec un brouillon et une relecture.',
                es: 'Escribir en cada sesión: textos cortos de trabajo, textos personales y, con regularidad, textos más largos, con un borrador y una revisión.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'lire-chaque-jour',
      title: {
        fr: 'Lire à voix haute et lire en silence',
        es: 'Leer en voz alta y leer en silencio',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le programme demande les deux : lire à voix haute et lire seul, en silence. Les durées ci-dessous sont une proposition de ce cours.',
            es: 'El programa pide las dos cosas: leer en voz alta y leer solo, en silencio. Los tiempos que siguen son una propuesta de este curso.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Dix minutes à voix haute, avec vous : un passage de 10 à 20 lignes, la longueur que le programme de sixième demande de lire devant un public.',
              es: 'Diez minutos en voz alta, con usted: un pasaje de 10 a 20 líneas, la extensión que el programa de *sixième* pide leer frente a un público.',
            },
            {
              fr: 'Quinze à vingt minutes en silence, dans un livre qu’il a choisi. À la fin, une seule question : « Qu’est-ce qui s’est passé ? »',
              es: 'De quince a veinte minutos en silencio, con un libro que él eligió. Al final, una sola pregunta: «¿Qué pasó?»',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une lecture à voix haute, étape par étape',
            es: 'Una lectura en voz alta, paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Il lit d’abord le passage une fois, en silence.',
                es: 'Primero lee el pasaje una vez, en silencio.',
              },
            },
            {
              text: {
                fr: 'Il le lit à voix haute. Vous suivez sans l’interrompre à chaque erreur.',
                es: 'Lo lee en voz alta. Usted lo sigue sin interrumpirlo en cada error.',
              },
            },
            {
              text: {
                fr: 'À la fin, revenez sur un ou deux mots seulement, ceux qui changent le sens de la phrase.',
                es: 'Al final, vuelva solo sobre una o dos palabras, las que cambian el sentido de la oración.',
              },
            },
            {
              text: {
                fr: 'Le lendemain, il relit le même passage avant d’en commencer un autre : il entend lui-même qu’il lit mieux.',
                es: 'Al día siguiente, relee el mismo pasaje antes de empezar otro: él mismo oye que lee mejor.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Si vous ne lisez pas le français',
            es: 'Si usted no lee francés',
          },
          body: {
            fr: 'Dans les leçons de français, les textes à lire peuvent être écoutés avec la voix de l’appareil. L’enfant écoute une fois, puis lit lui-même. Vous pouvez aussi l’enregistrer avec le téléphone une fois par mois et écouter avec lui les enregistrements l’un après l’autre.',
            es: 'En las lecciones de francés, los textos para leer se pueden escuchar con la voz del aparato. El niño escucha una vez y después lee él mismo. También puede grabarlo con el celular una vez al mes y escuchar con él las grabaciones una tras otra.',
          },
        },
      ],
    },
    {
      id: 'fluence',
      title: {
        fr: 'La fluence : les repères pour le CM2 et la sixième',
        es: 'La fluidez lectora: las referencias para CM2 y sixième',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La fluence de lecture est le nombre de mots lus correctement à voix haute en une minute. En France, les élèves du CE1 à la quatrième passent ce test en début d’année, un par un ; les résultats nationaux de septembre 2025 portent sur 5,3 millions d’élèves (DEPP, 2026). Le programme de français de 2025 attend environ 120 mots par minute en fin de CM2 et 130 en fin de sixième.',
            es: 'La fluidez lectora (*fluence*) es el número de palabras leídas correctamente en voz alta en un minuto. En Francia, los alumnos de *CE1* a *quatrième* (de 7 a 14 años) hacen esta prueba al comienzo del año, uno por uno; los resultados nacionales de septiembre de 2025 abarcan a 5,3 millones de alumnos (DEPP, 2026). El programa de francés de 2025 espera unas 120 palabras por minuto al final de CM2 y 130 al final de *sixième*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Repères de fluence, en mots lus correctement par minute. Sources : programme de français de 2025 et DEPP (2026).',
            es: 'Referencias de fluidez, en palabras leídas correctamente por minuto. Fuentes: programa de francés de 2025 y DEPP (2026).',
          },
          headers: [
            { fr: 'Moment', es: 'Momento' },
            { fr: 'Repère', es: 'Referencia' },
            {
              fr: 'Moyenne nationale en septembre 2025',
              es: 'Promedio nacional en septiembre de 2025',
            },
          ],
          rows: [
            [
              { fr: 'Début du CM2', es: 'Comienzo de CM2' },
              {
                fr: '110, seuil du groupe « satisfaisant »',
                es: '110, umbral del grupo «satisfactorio»',
              },
              '112',
            ],
            [
              {
                fr: 'Fin du CM2 et début de la sixième',
                es: 'Final de CM2 y comienzo de sixième',
              },
              {
                fr: '120, attendu du programme en fin de CM2 et seuil « satisfaisant » en début de sixième',
                es: '120, lo esperado por el programa al final de CM2 y umbral «satisfactorio» al comienzo de sixième',
              },
              {
                fr: '128 en début de sixième',
                es: '128 al comienzo de sixième',
              },
            ],
            [
              { fr: 'Fin de la sixième', es: 'Final de sixième' },
              {
                fr: '130, attendu du programme',
                es: '130, lo esperado por el programa',
              },
              {
                fr: '136 en début de cinquième',
                es: '136 al comienzo de cinquième (el año siguiente)',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'En septembre 2025, 53,2 % des élèves de début de CM2 étaient dans le groupe « satisfaisant », et 61,1 % des élèves de début de sixième lisaient 120 mots ou plus. Le test mesure l’automatisation du déchiffrage : il ne mesure ni la compréhension ni la lecture expressive.\n\nCes chiffres décrivent des élèves scolarisés en France. Pour un enfant qui vit dans une autre langue, ils indiquent une direction. Le plus utile reste de comparer l’enfant à lui-même, d’un mois à l’autre.',
            es: 'En septiembre de 2025, el 53,2 % de los alumnos al comienzo de CM2 estaba en el grupo «satisfactorio», y el 61,1 % de los alumnos al comienzo de *sixième* leía 120 palabras o más. La prueba mide la automatización de la decodificación: no mide la comprensión ni la lectura expresiva.\n\nEstas cifras describen a alumnos escolarizados en Francia. Para un niño que vive en otro idioma, indican una dirección. Lo más útil sigue siendo comparar al niño consigo mismo, de un mes al otro.',
          },
        },
      ],
    },
    {
      id: 'chronometrer',
      title: {
        fr: 'Chronométrer une minute avec douceur',
        es: 'Cronometrar un minuto con calma',
      },
      blocks: [
        {
          kind: 'steps',
          title: {
            fr: 'Une minute de lecture, une fois par mois',
            es: 'Un minuto de lectura, una vez al mes',
          },
          steps: [
            {
              text: {
                fr: 'Choisissez un texte de son niveau qu’il n’a jamais lu, assez long pour qu’il ne le finisse pas en une minute : une page de livre ou le texte d’une leçon d’histoire.',
                es: 'Elija un texto de su nivel que nunca haya leído, lo bastante largo para que no lo termine en un minuto: una página de un libro o el texto de una lección de historia.',
              },
            },
            {
              text: {
                fr: 'Dites-lui ce que vous faites : « Je compte les mots que tu lis pendant une minute. Lis bien, sans sauter de mots. »',
                es: 'Dígale lo que va a hacer: «Voy a contar las palabras que lees durante un minuto. Lee bien, sin saltarte palabras.»',
              },
            },
            {
              text: {
                fr: 'Lancez le minuteur du téléphone. Pendant qu’il lit, comptez sur un papier les mots sautés ou mal lus.',
                es: 'Ponga en marcha el temporizador del celular. Mientras lee, anote en un papel las palabras saltadas o mal leídas.',
              },
            },
            {
              text: {
                fr: 'À la minute, dites « stop » calmement et repérez le dernier mot lu. S’il veut finir sa phrase, laissez-le.',
                es: 'Al minuto, diga «alto» con calma y marque la última palabra leída. Si quiere terminar la oración, déjelo.',
              },
            },
            {
              text: {
                fr: 'Comptez les mots lus jusqu’à ce mot, puis enlevez les erreurs : vous obtenez les mots lus correctement en une minute.',
                es: 'Cuente las palabras leídas hasta esa palabra y reste los errores: obtiene las palabras leídas correctamente en un minuto.',
              },
            },
            {
              text: {
                fr: 'Notez le nombre et la date dans un cahier. Dites-lui une chose qui allait bien dans sa lecture, et regardez les nombres avec lui d’un mois sur l’autre.',
                es: 'Anote el número y la fecha en un cuaderno. Dígale algo que estuvo bien en su lectura, y miren juntos los números de un mes al otro.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pour que la minute reste un repère',
            es: 'Para que el minuto siga siendo una referencia',
          },
          body: {
            fr: 'Pas plus d’une fois par mois. Jamais quand il est fatigué, malade ou contrarié, ni devant ses frères et sœurs. Comparez son nombre à ses propres nombres passés, à rien d’autre. S’il se crispe à l’idée du chronomètre, laissez-le de côté quelques semaines : la lecture de chaque jour continue sans lui.',
            es: 'No más de una vez al mes. Nunca cuando está cansado, enfermo o molesto, ni delante de sus hermanos. Compare su número con sus propios números anteriores, con nada más. Si se pone tenso con la idea del cronómetro, déjelo de lado unas semanas: la lectura de cada día sigue sin él.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Si vous ne lisez pas le français, comptez seulement les mots lus jusqu’au signal. Le nombre sera un peu plus haut que celui des mots lus correctement, mais il montre la progression d’un mois à l’autre.',
            es: 'Si usted no lee francés, cuente solo las palabras leídas hasta la señal. El número será un poco más alto que el de palabras leídas correctamente, pero muestra el progreso de un mes al otro.',
          },
        },
      ],
    },
    {
      id: 'livres',
      title: {
        fr: 'Des livres avec peu d’argent',
        es: 'Libros con poco dinero',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le programme demande six ou sept œuvres complètes par an, selon la classe. Il n’oblige pas à acheter des livres neufs.',
            es: 'El programa pide seis o siete obras completas por año, según el grado. No obliga a comprar libros nuevos.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'La bibliothèque : demandez à la bibliothèque municipale, à celle d’une école ou d’une université s’il y a des livres pour enfants en français.',
              es: 'La biblioteca: pregunte en la biblioteca municipal, en la de una escuela o en la de una universidad si tienen libros infantiles en francés.',
            },
            {
              fr: 'Les textes anciens, en ligne : beaucoup de livres écrits en français il y a plus d’un siècle, comme les contes de Charles Perrault, les fables de Jean de La Fontaine ou les romans de Jules Verne, se lisent gratuitement sur des bibliothèques numériques publiques. Cherchez le titre suivi de « texte intégral ».',
              es: 'Los textos antiguos, en línea: muchos libros escritos en francés hace más de un siglo, como los cuentos de Charles Perrault, las fábulas de Jean de La Fontaine o las novelas de Jules Verne, se leen gratis en bibliotecas digitales públicas. Busque el título seguido de «texte intégral» (texto completo).',
            },
            {
              fr: 'La relecture : un livre aimé peut se relire, et la deuxième lecture compte dans le temps de lecture du jour.',
              es: 'La relectura: un libro que le gustó se puede releer, y la segunda lectura cuenta como el tiempo de lectura del día.',
            },
            {
              fr: 'Les échanges : avec d’autres familles qui parlent français près de chez vous, un livre passe d’un enfant à l’autre.',
              es: 'Los intercambios: con otras familias que hablan francés cerca de usted, un libro pasa de un niño a otro.',
            },
            {
              fr: 'Les textes du cours : les textes à lire des leçons de français et les textes des dictées servent aussi pour la lecture à voix haute.',
              es: 'Los textos del curso: los textos para leer de las lecciones de francés y los textos de los dictados sirven también para la lectura en voz alta.',
            },
          ],
        },
      ],
    },
    {
      id: 'dictee-et-ecriture',
      title: {
        fr: 'Une dictée courte et quelques lignes chaque jour',
        es: 'Un dictado corto y unas líneas cada día',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une note de service du ministère (2018) demande que la dictée devienne un exercice quotidien à l’école élémentaire. Toutes ses formes y ont leur place : l’autodictée, où l’enfant écrit de mémoire un texte appris ; la dictée préparée ; la dictée où l’on raisonne sur chaque accord ; la dictée de contrôle. Chaque séance peut annoncer un point précis, par exemple l’accord dans le groupe nominal.\n\nAu Québec, une recherche d’un an dans 40 classes, avec plus de 900 élèves, a suivi des dictées pendant lesquelles les élèves discutent et justifient l’orthographe des mots. L’élève moyen a fait 4 à 5 erreurs d’accord de moins en dictée, contre un gain habituel de 1 à 1,5 par an. Le progrès s’est retrouvé dans ses propres textes, surtout chez les élèves sous la moyenne. La page ne dit pas si l’étude comparait ces classes à un groupe témoin.',
            es: 'Una nota de servicio del ministerio francés (2018) pide que el dictado se vuelva un ejercicio diario en la escuela primaria. Todas sus formas tienen lugar: el autodictado, en el que el niño escribe de memoria un texto aprendido; el dictado preparado; el dictado en el que se razona sobre cada concordancia; el dictado de control. Cada sesión puede anunciar un punto preciso, por ejemplo la concordancia dentro del grupo nominal.\n\nEn Quebec, una investigación de un año en 40 clases, con más de 900 alumnos, siguió dictados durante los cuales los alumnos discuten y justifican la ortografía de las palabras. El alumno promedio cometió de 4 a 5 errores de concordancia menos en el dictado, frente a una mejora habitual de 1 a 1,5 por año. El progreso apareció también en sus propios textos, sobre todo en los alumnos por debajo del promedio. La página no dice si el estudio comparó esas clases con un grupo de control.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La phrase du jour, en cinq minutes',
            es: 'La oración del día, en cinco minutos',
          },
          steps: [
            {
              text: {
                fr: 'Dictez une phrase de dix à quinze mots. Si vous ne parlez pas français, prenez une dictée de Quetzal : l’appareil la lit.',
                es: 'Dicte una oración de diez a quince palabras. Si usted no habla francés, use un dictado de Quetzal: el aparato lo lee.',
              },
            },
            {
              text: {
                fr: 'L’enfant l’écrit dans son cahier.',
                es: 'El niño la escribe en su cuaderno.',
              },
            },
            {
              text: {
                fr: 'Pour chaque mot qui s’accorde, il dit pourquoi il l’a écrit ainsi : « tombaient, avec -aient, parce que le sujet est les feuilles, au pluriel ».',
                es: 'Para cada palabra que concuerda, dice por qué la escribió así: «*tombaient*, con *-aient*, porque el sujeto es *les feuilles*, en plural».',
              },
            },
            {
              text: {
                fr: 'Il compare avec le modèle et corrige lui-même.',
                es: 'Compara con el modelo y corrige él mismo.',
              },
            },
            {
              text: {
                fr: 'Il note en marge le point travaillé : l’accord du verbe avec le sujet, le pluriel des noms.',
                es: 'Anota en el margen el punto trabajado: la concordancia del verbo con el sujeto, el plural de los sustantivos.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Le programme de CM2 demande aussi d’écrire chaque jour. Nous proposons trois à cinq lignes par jour dans un cahier, et l’atelier d’écriture de Quetzal pour le texte plus long de la semaine.',
            es: 'El programa de CM2 pide también escribir todos los días. Proponemos de tres a cinco líneas por día en un cuaderno, y el taller de escritura de Quetzal para el texto más largo de la semana.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Une semaine d’écriture courte, à adapter.',
            es: 'Una semana de escritura corta, para adaptar.',
          },
          headers: [
            { fr: 'Jour', es: 'Día' },
            { fr: 'Quelques lignes', es: 'Unas líneas' },
          ],
          rows: [
            [
              { fr: 'Lundi', es: 'Lunes' },
              {
                fr: 'Copier sans erreur cinq lignes du livre de la semaine.',
                es: 'Copiar sin errores cinco líneas del libro de la semana.',
              },
            ],
            [
              { fr: 'Mardi', es: 'Martes' },
              {
                fr: 'La phrase du jour, puis décrire un objet de la maison en quatre phrases.',
                es: 'La oración del día y después describir un objeto de la casa en cuatro oraciones.',
              },
            ],
            [
              { fr: 'Mercredi', es: 'Miércoles' },
              {
                fr: 'Un dialogue de quatre répliques entre deux personnages du livre.',
                es: 'Un diálogo de cuatro intervenciones entre dos personajes del libro.',
              },
            ],
            [
              { fr: 'Jeudi', es: 'Jueves' },
              {
                fr: 'L’atelier d’écriture de Quetzal.',
                es: 'El taller de escritura de Quetzal.',
              },
            ],
            [
              { fr: 'Vendredi', es: 'Viernes' },
              {
                fr: 'Trois lignes sur la semaine : ce qui était difficile, ce qui a avancé.',
                es: 'Tres líneas sobre la semana: qué fue difícil, qué avanzó.',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'deux-langues',
      title: {
        fr: 'Garder deux langues vivantes à la maison',
        es: 'Mantener vivos dos idiomas en casa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un enfant peut parler français à la maison et espagnol à l’école ou dans la rue, ou l’inverse. Montrul et ses collègues (2026) présentent un ensemble d’études sur la langue de la maison quand l’école se fait dans une autre langue. L’usage de la langue de la maison a tendance à chuter dès que l’enfant est scolarisé dans la langue du pays. Savoir la lire et l’écrire aide probablement beaucoup à la garder, pour le vocabulaire, les phrases et les façons de dire. Les élèves qui lisent et écrivent la langue de la maison ont tendance à mieux réussir aussi dans celle de l’école, et l’attitude des parents comme la lecture à la maison, dans les deux langues, comptent. Ce texte est un éditorial qui résume des études, et non une revue systématique.\n\nCe qui passe d’une langue à l’autre est limité. Chez l’enfant bilingue, la méta-analyse de Melby-Lervåg et Lervåg (2011) trouve que le déchiffrage et la conscience des sons vont de pair dans les deux langues, beaucoup moins le vocabulaire et la compréhension orale. Au Costa Rica, une étude de textes écrits en français par des élèves hispanophones de deux écoles publiques bilingues (Chao Chao, 2017) relève des interférences de l’espagnol dans la syntaxe, la forme des mots, le vocabulaire et l’orthographe.',
            es: 'Un niño puede hablar francés en casa y español en la escuela o en la calle, o al revés. Montrul y sus colegas (2026) presentan un conjunto de estudios sobre el idioma de la casa cuando la escuela se hace en otro idioma. El uso del idioma de la casa tiende a caer en cuanto el niño se escolariza en el idioma del país. Saber leerlo y escribirlo probablemente ayuda mucho a conservarlo, en el vocabulario, en las oraciones y en las maneras de decir. Los alumnos que leen y escriben el idioma de la casa tienden a tener también mejores resultados en el de la escuela, y cuentan la actitud de los padres y la lectura en casa, en los dos idiomas. Ese texto es un editorial que resume estudios, no una revisión sistemática.\n\nLo que pasa de un idioma al otro es limitado. En el niño bilingüe, el metaanálisis de Melby-Lervåg y Lervåg (2011) encuentra que la decodificación y la conciencia de los sonidos van de la mano en los dos idiomas, mucho menos el vocabulario y la comprensión oral. En Costa Rica, un estudio de textos escritos en francés por alumnos hispanohablantes de dos escuelas públicas bilingües (Chao Chao, 2017) señala interferencias del español en la sintaxis, la forma de las palabras, el vocabulario y la ortografía.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quelques pièges entre le français et l’espagnol. Ces exemples sont les nôtres ; l’étude costaricienne n’en donne pas dans son résumé.',
            es: 'Algunas trampas entre el francés y el español. Estos ejemplos son nuestros; el estudio costarricense no da ejemplos en su resumen.',
          },
          headers: [
            { fr: 'Français', es: 'Francés' },
            { fr: 'Espagnol', es: 'Español' },
            { fr: 'Le piège', es: 'La trampa' },
          ],
          rows: [
            [
              'différent, appartement, professeur',
              'diferente, apartamento, profesor',
              {
                fr: 'Le français double des consonnes que l’espagnol écrit simples.',
                es: 'El francés duplica consonantes que el español escribe simples.',
              },
            ],
            [
              'quatre, quand',
              'cuatro, cuando',
              {
                fr: 'Le français écrit qu là où l’espagnol écrit cu.',
                es: 'El francés escribe *qu* donde el español escribe *cu*.',
              },
            ],
            [
              'large',
              'largo',
              {
                fr: 'Large veut dire « ancho » ; largo se dit « long » en français.',
                es: '*Large* significa «ancho»; «largo» en francés se dice *long*.',
              },
            ],
            [
              'attendre',
              'atender',
              {
                fr: 'Attendre veut dire « esperar » ; atender se dit « s’occuper de » en français.',
                es: '*Attendre* significa «esperar»; «atender» en francés se dice *s’occuper de*.',
              },
            ],
            [
              'nombre',
              'nombre',
              {
                fr: 'En français, un nombre est un « número » ; nombre, en espagnol, veut dire « nom ».',
                es: 'En francés, *nombre* significa «número»; «nombre» en francés se dice *nom*.',
              },
            ],
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Lisez dans les deux langues. Si l’école du pays se fait en espagnol, la lecture du soir peut se faire en français ; si la maison parle espagnol, gardez aussi des livres en espagnol.',
              es: 'Lean en los dos idiomas. Si la escuela del país es en español, la lectura de la noche puede ser en francés; si en casa se habla español, conserven también libros en español.',
            },
            {
              fr: 'Laissez l’espagnol aider à comprendre une consigne. La revue de Huang et Chalmers (2023) porte sur des classes d’anglais langue étrangère, avec dix études de qualité souvent faible : elle ne permet de conclure ni que passer par une autre langue nuit, ni que cela fait progresser. Les mots nouveaux, eux, s’apprennent en français : un carnet avec le mot, une phrase en français qui l’emploie, puis la traduction.',
              es: 'Deje que el español ayude a entender una instrucción. La revisión de Huang y Chalmers (2023) trata de clases de inglés como lengua extranjera, con diez estudios de calidad a menudo baja: no permite concluir que pasar por otra lengua perjudique ni que haga progresar. Las palabras nuevas, en cambio, se aprenden en francés: una libreta con la palabra, una oración en francés que la use y después la traducción.',
            },
            {
              fr: 'Quand un mot de l’autre langue se glisse dans une phrase, reprenez la phrase dans la bonne langue, sans moquerie ni commentaire.',
              es: 'Cuando una palabra del otro idioma se cuela en una oración, repita la oración en el idioma correcto, sin burla ni comentario.',
            },
            {
              fr: 'Gardez un moment en français hors du travail : une histoire le soir, une chanson, un appel à des proches qui parlent français.',
              es: 'Reserve un momento en francés fuera del trabajo: un cuento por la noche, una canción, una llamada a familiares o amigos que hablen francés.',
            },
          ],
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Fixer un moment de lecture chaque jour : dix minutes à voix haute, puis en silence.',
      es: 'Fijar un momento de lectura cada día: diez minutos en voz alta y después en silencio.',
    },
    {
      fr: 'Faire une première minute chronométrée et noter le nombre et la date, sans commenter le chiffre devant l’enfant.',
      es: 'Hacer un primer minuto cronometrado y anotar el número y la fecha, sin comentar la cifra delante del niño.',
    },
    {
      fr: 'Demander à la bibliothèque la plus proche s’il y a des livres pour enfants en français.',
      es: 'Preguntar en la biblioteca más cercana si tienen libros infantiles en francés.',
    },
    {
      fr: 'Ouvrir un cahier pour quelques lignes par jour.',
      es: 'Empezar un cuaderno para unas líneas por día.',
    },
    {
      fr: 'Essayer la phrase du jour deux fois cette semaine.',
      es: 'Probar la oración del día dos veces esta semana.',
    },
    {
      fr: 'Choisir un moment en français hors du travail : une histoire, une chanson, un appel.',
      es: 'Elegir un momento en francés fuera del trabajo: un cuento, una canción, una llamada.',
    },
  ],
}
