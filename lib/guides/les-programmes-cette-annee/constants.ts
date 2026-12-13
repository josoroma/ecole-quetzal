import type { Guide } from '@/lib/guides/schema'

export const GUIDE_LES_PROGRAMMES_CETTE_ANNEE: Guide = {
  slug: 'les-programmes-cette-annee',
  title: {
    fr: 'Quels programmes s’appliquent en CM2 en 2026-2027 et en 6e en 2027-2028',
    es: 'Qué programas se aplican en CM2 en 2026-2027 y en 6e en 2027-2028',
  },
  summary: {
    fr: 'Les programmes français changent matière par matière. Ce guide dit quel texte officiel vaut pour chaque matière cette année et l’an prochain, ce qui est nouveau, ce que suit ce cours et ce que les textes annoncent.',
    es: 'Los programas franceses cambian materia por materia. Esta guía dice qué texto oficial vale para cada materia este año y el próximo, qué es nuevo, qué sigue este curso y qué anuncian los textos.',
  },
  minutes: 8,
  reviewed: '2026-12-13',
  sources: [
    'calendrier-programmes-2026',
    'rentree-2026-dossier-presse',
    'francais-cycle3-2025',
    'maths-cycle3-2025',
    'emc-2024',
    'cycle3-2023',
    'anglais-college-2025',
    'histoire-geo-2026',
    'sciences-cycle3-2026',
    'reperes-cm2-2026-guide',
    'evaluation-6e-2026-presentation',
  ],
  sections: [
    {
      id: 'deux-generations',
      title: {
        fr: 'Une année à cheval sur deux générations de programmes',
        es: 'Un año entre dos generaciones de programas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le ministère remplace les programmes une matière après l’autre, et une classe après l’autre. Son calendrier (Éduscol, juillet 2026) donne l’année où chaque nouveau texte entre en vigueur dans chaque classe.\n\nPour un enfant en CM2 en 2026-2027 puis en 6e en 2027-2028, cela donne deux années différentes. En CM2, il suit les nouveaux programmes de français et de mathématiques, mais encore les textes précédents en histoire-géographie, en sciences, en langue vivante et en éducation physique. En 6e, il suivra les nouveaux programmes d’histoire-géographie, de sciences et d’éducation physique : sa génération sera la première à les suivre en 6e.',
            es: 'El ministerio reemplaza los programas una materia tras otra y un grado tras otro. Su calendario (Éduscol, julio de 2026) da el año en que cada nuevo texto entra en vigor en cada grado.\n\nPara un niño que cursa CM2 en 2026-2027 y 6e en 2027-2028, eso da dos años distintos. En CM2 sigue los nuevos programas de francés y de matemáticas, pero todavía los textos anteriores en historia-geografía, ciencias, lengua viva y educación física. En 6e seguirá los nuevos programas de historia-geografía, de ciencias y de educación física: su generación será la primera que los siga en 6e.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'L’arrivée des nouveaux programmes en CM2 et en 6e',
            es: 'La llegada de los nuevos programas a CM2 y a 6e',
          },
          visual: {
            kind: 'timeline',
            start: 2024,
            end: 2028,
            events: [
              {
                year: 2025,
                label: {
                  fr: 'Français et maths en 6e',
                  es: 'Francés y mate en 6e',
                },
              },
              {
                year: 2026,
                label: {
                  fr: 'Français et maths en CM2',
                  es: 'Francés y mate en CM2',
                },
              },
              {
                year: 2027,
                label: {
                  fr: 'Histoire-géo et sciences en 6e',
                  es: 'Historia-geo y ciencias en 6e',
                },
              },
            ],
          },
          caption: {
            fr: 'Chaque date est celle d’une rentrée de septembre. Le programme d’EMC de 2024 est arrivé en CM2 en 2025 et en 6e en 2026. Source : calendrier Éduscol de juillet 2026.',
            es: 'Cada fecha es la de un inicio de año escolar en septiembre. El programa de EMC de 2024 llegó a CM2 en 2025 y a 6e en 2026. Fuente: calendario Éduscol de julio de 2026.',
          },
        },
      ],
    },
    {
      id: 'cm2-en-2026-2027',
      title: {
        fr: 'En CM2 en 2026-2027 : le texte de chaque matière',
        es: 'En CM2 en 2026-2027: el texto de cada materia',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Textes en vigueur en CM2 pendant l’année scolaire 2026-2027. Sources : calendrier Éduscol (juillet 2026), dossier de presse de rentrée (24 août 2026) et les textes eux-mêmes.',
            es: 'Textos vigentes en CM2 durante el año escolar 2026-2027. Fuentes: calendario Éduscol (julio de 2026), dossier de prensa de inicio de año (24 de agosto de 2026) y los propios textos.',
          },
          headers: [
            { fr: 'Matière', es: 'Materia' },
            { fr: 'Texte appliqué', es: 'Texto aplicado' },
            { fr: 'Date du texte', es: 'Fecha del texto' },
            { fr: 'En CM2', es: 'En CM2' },
          ],
          rows: [
            [
              { fr: 'Français', es: 'Francés' },
              {
                fr: 'Programme de français du cycle 3',
                es: 'Programa de francés del ciclo 3',
              },
              {
                fr: 'BO n° 16 du 17 avril 2025',
                es: 'BO n.º 16 del 17 de abril de 2025',
              },
              {
                fr: 'Nouveau à la rentrée 2026',
                es: 'Nuevo desde septiembre de 2026',
              },
            ],
            [
              { fr: 'Mathématiques', es: 'Matemáticas' },
              {
                fr: 'Programme de mathématiques du cycle 3',
                es: 'Programa de matemáticas del ciclo 3',
              },
              {
                fr: 'BO n° 16 du 17 avril 2025',
                es: 'BO n.º 16 del 17 de abril de 2025',
              },
              {
                fr: 'Nouveau à la rentrée 2026',
                es: 'Nuevo desde septiembre de 2026',
              },
            ],
            [
              {
                fr: 'EMC (enseignement moral et civique)',
                es: 'EMC (educación moral y cívica)',
              },
              { fr: 'Programme d’EMC', es: 'Programa de EMC' },
              {
                fr: 'Arrêté du 29 mai 2024, BO n° 24 du 13 juin 2024',
                es: 'Orden ministerial del 29 de mayo de 2024, BO n.º 24 del 13 de junio de 2024',
              },
              {
                fr: 'Depuis la rentrée 2025',
                es: 'Desde septiembre de 2025',
              },
            ],
            [
              { fr: 'Histoire-géographie', es: 'Historia-geografía' },
              {
                fr: 'Programme consolidé du cycle 3',
                es: 'Programa consolidado del ciclo 3',
              },
              {
                fr: 'D’après le BO n° 31 du 30 juillet 2020',
                es: 'Según el BO n.º 31 del 30 de julio de 2020',
              },
              { fr: 'Jusqu’en juin 2027', es: 'Hasta junio de 2027' },
            ],
            [
              { fr: 'Sciences et technologie', es: 'Ciencias y tecnología' },
              {
                fr: 'Programme de sciences du cycle 3, dans le texte consolidé',
                es: 'Programa de ciencias del ciclo 3, dentro del texto consolidado',
              },
              {
                fr: 'BO n° 25 du 22 juin 2023',
                es: 'BO n.º 25 del 22 de junio de 2023',
              },
              { fr: 'Jusqu’en juin 2027', es: 'Hasta junio de 2027' },
            ],
            [
              { fr: 'Langue vivante', es: 'Lengua viva' },
              {
                fr: 'Programme consolidé du cycle 3',
                es: 'Programa consolidado del ciclo 3',
              },
              {
                fr: 'D’après le BO n° 31 du 30 juillet 2020',
                es: 'Según el BO n.º 31 del 30 de julio de 2020',
              },
              { fr: 'Jusqu’en juin 2027', es: 'Hasta junio de 2027' },
            ],
            [
              {
                fr: 'Éducation physique et sportive',
                es: 'Educación física y deportiva',
              },
              {
                fr: 'Programme consolidé du cycle 3',
                es: 'Programa consolidado del ciclo 3',
              },
              {
                fr: 'D’après le BO n° 31 du 30 juillet 2020',
                es: 'Según el BO n.º 31 del 30 de julio de 2020',
              },
              { fr: 'Jusqu’en juin 2027', es: 'Hasta junio de 2027' },
            ],
            [
              {
                fr: 'Arts plastiques, éducation musicale, histoire des arts',
                es: 'Artes plásticas, educación musical, historia de las artes',
              },
              {
                fr: 'Programme consolidé du cycle 3',
                es: 'Programa consolidado del ciclo 3',
              },
              {
                fr: 'D’après le BO n° 31 du 30 juillet 2020',
                es: 'Según el BO n.º 31 del 30 de julio de 2020',
              },
              {
                fr: 'Absents du calendrier des nouveaux programmes',
                es: 'Ausentes del calendario de nuevos programas',
              },
            ],
            [
              {
                fr: 'EVAR (éducation à la vie affective et relationnelle)',
                es: 'EVAR (educación para la vida afectiva y relacional)',
              },
              { fr: 'Programme d’EVAR', es: 'Programa de EVAR' },
              {
                fr: '2025, année donnée par le calendrier',
                es: '2025, año que da el calendario',
              },
              {
                fr: 'Depuis la rentrée 2025',
                es: 'Desde septiembre de 2025',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Le programme de sciences encore en vigueur fixe ce qui est attendu à la fin du cours moyen, pour le CM1 et le CM2 ensemble : il ne dit pas ce qui revient à chaque année. En langue vivante, le texte vise au moins le niveau A1 dans les cinq activités langagières à la fin du cycle 3, c’est-à-dire à la fin de la 6e (programme consolidé du cycle 3).',
            es: 'El programa de ciencias todavía vigente fija lo que se espera al final del *cours moyen*, para CM1 y CM2 juntos: no dice qué corresponde a cada año. En lengua viva, el texto apunta al menos al nivel A1 en las cinco actividades de lengua al final del ciclo 3, es decir, al final de 6e (programa consolidado del ciclo 3).',
          },
        },
      ],
    },
    {
      id: 'sixieme-en-2027-2028',
      title: {
        fr: 'En 6e en 2027-2028 : le texte de chaque matière',
        es: 'En 6e en 2027-2028: el texto de cada materia',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Textes que l’enfant suivra en 6e à la rentrée 2027, d’après le calendrier Éduscol de juillet 2026.',
            es: 'Textos que el niño seguirá en 6e desde septiembre de 2027, según el calendario Éduscol de julio de 2026.',
          },
          headers: [
            { fr: 'Matière', es: 'Materia' },
            { fr: 'Texte', es: 'Texto' },
            { fr: 'Date du texte', es: 'Fecha del texto' },
            {
              fr: 'Déjà appliqué en 6e en 2026-2027 ?',
              es: '¿Ya se aplica en 6e en 2026-2027?',
            },
          ],
          rows: [
            [
              { fr: 'Français', es: 'Francés' },
              {
                fr: 'Programme de français du cycle 3',
                es: 'Programa de francés del ciclo 3',
              },
              {
                fr: 'BO n° 16 du 17 avril 2025',
                es: 'BO n.º 16 del 17 de abril de 2025',
              },
              {
                fr: 'Oui, depuis la rentrée 2025',
                es: 'Sí, desde septiembre de 2025',
              },
            ],
            [
              { fr: 'Mathématiques', es: 'Matemáticas' },
              {
                fr: 'Programme de mathématiques du cycle 3',
                es: 'Programa de matemáticas del ciclo 3',
              },
              {
                fr: 'BO n° 16 du 17 avril 2025',
                es: 'BO n.º 16 del 17 de abril de 2025',
              },
              {
                fr: 'Oui, depuis la rentrée 2025',
                es: 'Sí, desde septiembre de 2025',
              },
            ],
            [
              {
                fr: 'Anglais, première langue vivante',
                es: 'Inglés, primera lengua viva',
              },
              {
                fr: 'Programme d’anglais pour les classes de collège',
                es: 'Programa de inglés para los grados del *collège*',
              },
              {
                fr: 'BO n° 22 du 29 mai 2025',
                es: 'BO n.º 22 del 29 de mayo de 2025',
              },
              {
                fr: 'Oui, depuis la rentrée 2025',
                es: 'Sí, desde septiembre de 2025',
              },
            ],
            [
              'EMC',
              { fr: 'Programme d’EMC', es: 'Programa de EMC' },
              {
                fr: 'Arrêté du 29 mai 2024, BO n° 24 du 13 juin 2024',
                es: 'Orden ministerial del 29 de mayo de 2024, BO n.º 24 del 13 de junio de 2024',
              },
              {
                fr: 'Oui, depuis la rentrée 2026',
                es: 'Sí, desde septiembre de 2026',
              },
            ],
            [
              { fr: 'Histoire-géographie', es: 'Historia-geografía' },
              {
                fr: 'Nouveau programme du cycle 3',
                es: 'Nuevo programa del ciclo 3',
              },
              {
                fr: 'Arrêté du 22 avril 2026, BO n° 22 du 28 mai 2026',
                es: 'Orden ministerial del 22 de abril de 2026, BO n.º 22 del 28 de mayo de 2026',
              },
              {
                fr: 'Non : il arrive en 6e à la rentrée 2027',
                es: 'No: llega a 6e en septiembre de 2027',
              },
            ],
            [
              { fr: 'Sciences et technologie', es: 'Ciencias y tecnología' },
              {
                fr: 'Nouveau programme du cycle 3',
                es: 'Nuevo programa del ciclo 3',
              },
              {
                fr: 'Arrêté du 5 juin 2026, BO n° 24 du 11 juin 2026',
                es: 'Orden ministerial del 5 de junio de 2026, BO n.º 24 del 11 de junio de 2026',
              },
              {
                fr: 'Non : il arrive en 6e à la rentrée 2027',
                es: 'No: llega a 6e en septiembre de 2027',
              },
            ],
            [
              {
                fr: 'Éducation physique et sportive',
                es: 'Educación física y deportiva',
              },
              {
                fr: 'Nouveau programme du cycle 3',
                es: 'Nuevo programa del ciclo 3',
              },
              {
                fr: 'Arrêté du 22 avril 2026, BO n° 22 du 28 mai 2026',
                es: 'Orden ministerial del 22 de abril de 2026, BO n.º 22 del 28 de mayo de 2026',
              },
              {
                fr: 'Non : il arrive en 6e à la rentrée 2027',
                es: 'No: llega a 6e en septiembre de 2027',
              },
            ],
            [
              {
                fr: 'Arts plastiques, éducation musicale, histoire des arts',
                es: 'Artes plásticas, educación musical, historia de las artes',
              },
              {
                fr: 'Programme consolidé du cycle 3',
                es: 'Programa consolidado del ciclo 3',
              },
              {
                fr: 'D’après le BO n° 31 du 30 juillet 2020',
                es: 'Según el BO n.º 31 del 30 de julio de 2020',
              },
              { fr: 'Oui, inchangé', es: 'Sí, sin cambios' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un état des lieux au 12 décembre 2026',
            es: 'Una situación al 12 de diciembre de 2026',
          },
          body: {
            fr: 'Un texte peut encore être modifié avant septembre 2027. Avant la rentrée, rouvrez le calendrier d’Éduscol, cité en bas de cette page, ou demandez au collège quel programme il applique dans chaque matière.',
            es: 'Un texto todavía puede modificarse antes de septiembre de 2027. Antes del inicio del año, vuelva a abrir el calendario de Éduscol, citado al final de esta página, o pregunte al *collège* qué programa aplica en cada materia.',
          },
        },
      ],
    },
    {
      id: 'ce-qui-est-nouveau',
      title: {
        fr: 'Ce qui est nouveau pour l’enfant',
        es: 'Lo que es nuevo para el niño',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Changements relevés en comparant chaque nouveau texte au programme consolidé du cycle 3 qu’il remplace.',
            es: 'Cambios observados al comparar cada nuevo texto con el programa consolidado del ciclo 3 al que reemplaza.',
          },
          headers: [
            { fr: 'Matière et classe', es: 'Materia y grado' },
            { fr: 'Ce qui change', es: 'Lo que cambia' },
          ],
          rows: [
            [
              {
                fr: 'Français en CM2 (texte de 2025)',
                es: 'Francés en CM2 (texto de 2025)',
              },
              {
                fr: 'Des objectifs année par année au lieu d’objectifs pour tout le cycle. Une cible de lecture à voix haute : environ 120 mots par minute en fin de CM2 (110 en CM1, 130 en 6e). Le CM2 ajoute le passé simple et le plus-que-parfait ; l’impératif présent et le conditionnel présent sont placés en 6e. L’accord du participe passé avec avoir entre dans les objectifs du CM2.',
                es: 'Objetivos año por año en lugar de objetivos para todo el ciclo. Una meta de lectura en voz alta: unas 120 palabras por minuto al final de CM2 (110 en CM1, 130 en 6e). CM2 añade el *passé simple* y el *plus-que-parfait*; el *impératif présent* y el *conditionnel présent* quedan en 6e. La concordancia del participio pasado con *avoir* entra en los objetivos de CM2.',
              },
            ],
            [
              {
                fr: 'Mathématiques en CM2 (texte de 2025)',
                es: 'Matemáticas en CM2 (texto de 2025)',
              },
              {
                fr: 'Les probabilités commencent dès le cours moyen. L’élève n’a pas de calculatrice personnelle. Le coefficient de proportionnalité et le produit en croix ne sont pas enseignés au cours moyen ; les pourcentages attendent la 6e. On additionne et on soustrait des fractions dès le CM1, et le CM2 y ajoute le produit d’un entier par une fraction. Le texte demande au moins dix problèmes par semaine.',
                es: 'Las probabilidades empiezan desde el *cours moyen* (CM1 y CM2). El alumno no tiene calculadora personal. El coeficiente de proporcionalidad y la regla de tres por producto cruzado no se enseñan en el *cours moyen*; los porcentajes esperan a 6e. Se suman y se restan fracciones desde CM1, y CM2 añade el producto de un entero por una fracción. El texto pide al menos diez problemas por semana.',
              },
            ],
            [
              {
                fr: 'Histoire en 6e (texte de 2026)',
                es: 'Historia en 6e (texto de 2026)',
              },
              {
                fr: 'L’année va des premiers humains au Ier siècle avant J.-C. Rome et l’Empire romain quittent la 6e. L’Égypte et la Mésopotamie d’un côté, les mondes celtes de l’autre, ont leur propre thème.',
                es: 'El año va de los primeros humanos al siglo I antes de Cristo. Roma y el Imperio romano salen de 6e. Egipto y Mesopotamia por un lado, y los mundos celtas por otro, tienen su propio tema.',
              },
            ],
            [
              {
                fr: 'Géographie en 6e (texte de 2026)',
                es: 'Geografía en 6e (texto de 2026)',
              },
              {
                fr: 'L’année s’intitule « habiter le monde » : le peuplement de la Terre, les métropoles, les espaces soumis à des contraintes naturelles et les espaces exposés aux risques dans le contexte du dérèglement climatique.',
                es: 'El año se titula *habiter le monde* (habitar el mundo): el poblamiento de la Tierra, las metrópolis, los espacios sometidos a limitaciones naturales y los espacios expuestos a riesgos en el contexto del cambio climático.',
              },
            ],
            [
              {
                fr: 'Sciences et technologie en 6e (texte de 2026)',
                es: 'Ciencias y tecnología en 6e (texto de 2026)',
              },
              {
                fr: 'Un programme écrit année par année, en quatre domaines : la matière, les mouvements et les signaux ; les êtres vivants dans leur environnement ; le corps humain et la santé ; les objets techniques au cœur de la société.',
                es: 'Un programa escrito año por año, en cuatro ámbitos: la materia, los movimientos y las señales; los seres vivos en su entorno; el cuerpo humano y la salud; los objetos técnicos en la sociedad.',
              },
            ],
            [
              {
                fr: 'Anglais en 6e (texte de 2025)',
                es: 'Inglés en 6e (texto de 2025)',
              },
              {
                fr: 'Un niveau visé en fin de 6e : A1+ pour la première langue vivante, c’est-à-dire A1 partout et A2 dans au moins une activité. Cinq axes culturels obligatoires.',
                es: 'Un nivel esperado al final de 6e: A1+ para la primera lengua viva, es decir, A1 en todo y A2 en al menos una actividad. Cinco ejes culturales obligatorios.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'En histoire, l’enfant aura fait son CM1 et son CM2 avec l’ancienne progression avant de passer à la nouvelle en 6e. Nous n’avons trouvé aucune note officielle sur la façon dont ce raccord est prévu : posez la question au professeur d’histoire-géographie à la rentrée.',
            es: 'En historia, el niño habrá cursado CM1 y CM2 con la progresión anterior antes de pasar a la nueva en 6e. No encontramos ninguna nota oficial sobre cómo está previsto ese empalme: hágale la pregunta al profesor de historia-geografía al inicio del año.',
          },
        },
      ],
    },
    {
      id: 'ce-que-suit-ce-cours',
      title: { fr: 'Ce que suit ce cours', es: 'Lo que sigue este curso' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chaque leçon nomme, en bas de page, le texte officiel qu’elle suit, et la page « Les sources du cours » les réunit tous avec leur lien. Ce cours est indépendant : aucun ministère ni aucun établissement ne l’a relu ou validé.',
            es: 'Cada lección nombra, al final de la página, el texto oficial que sigue, y la página «Las fuentes del curso» los reúne todos con su enlace. Este curso es independiente: ningún ministerio ni ningún centro educativo lo ha revisado o validado.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Français et mathématiques : les programmes de 2025, en CM2 comme en 6e.',
              es: 'Francés y matemáticas: los programas de 2025, tanto en CM2 como en 6e.',
            },
            {
              fr: 'EMC : le programme de 2024.',
              es: 'EMC: el programa de 2024.',
            },
            {
              fr: 'Histoire-géographie, sciences et langue vivante en CM2 : le programme consolidé du cycle 3, celui que les écoles appliquent jusqu’en juin 2027.',
              es: 'Historia-geografía, ciencias y lengua viva en CM2: el programa consolidado del ciclo 3, el que las escuelas aplican hasta junio de 2027.',
            },
            {
              fr: 'En 6e : pour un enfant qui y entre en septembre 2027, vérifiez en bas des leçons d’histoire-géographie et de sciences qu’elles citent les programmes de 2026.',
              es: 'En 6e: para un niño que entra en septiembre de 2027, compruebe al final de las lecciones de historia-geografía y de ciencias que citan los programas de 2026.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les leçons de CM2 d’histoire-géographie, de sciences et de langue vivante suivent donc des textes qui seront remplacés en septembre 2027. Un enfant qui commencerait le CM2 à cette date aurait besoin de leçons révisées. La date de la dernière vérification des programmes figure en bas de chaque page du cours.',
            es: 'Las lecciones de CM2 de historia-geografía, de ciencias y de lengua viva siguen entonces textos que serán reemplazados en septiembre de 2027. Un niño que empezara CM2 en esa fecha necesitaría lecciones revisadas. La fecha de la última verificación de los programas aparece al final de cada página del curso.',
          },
        },
      ],
    },
    {
      id: 'ce-qui-est-annonce',
      title: {
        fr: 'Ce que les textes annoncent pour la suite',
        es: 'Lo que los textos anuncian para después',
      },
      blocks: [
        {
          kind: 'list',
          items: [
            {
              fr: '**Rentrée 2027.** Nouveaux programmes d’histoire-géographie, de sciences et technologie, de langue vivante et d’EPS en CM2 ; nouveaux programmes d’histoire-géographie, de sciences et technologie et d’EPS en 6e (calendrier Éduscol, juillet 2026).',
              es: '**Septiembre de 2027.** Nuevos programas de historia-geografía, de ciencias y tecnología, de lengua viva y de EPS en CM2; nuevos programas de historia-geografía, de ciencias y tecnología y de EPS en 6e (calendario Éduscol, julio de 2026).',
            },
            {
              fr: '**Après la 6e.** Les nouveaux programmes de français, de mathématiques et de langues vivantes arrivent en 5e en 2026, en 4e en 2027 et en 3e en 2028 (même calendrier). L’enfant les suivra donc pendant tout son collège.',
              es: '**Después de 6e.** Los nuevos programas de francés, de matemáticas y de lenguas vivas llegan a 5e en 2026, a 4e en 2027 y a 3e en 2028 (mismo calendario). El niño los seguirá entonces durante todo su *collège*.',
            },
            {
              fr: '**Évaluations nationales de CM2.** Le guide du professeur de 2026 annonce des évolutions pour la rentrée 2027.',
              es: '**Evaluaciones nacionales de CM2.** La guía del profesor de 2026 anuncia cambios para septiembre de 2027.',
            },
            {
              fr: '**Évaluation de début de 6e.** En septembre 2026, les exercices se référaient encore aux programmes de 2020 et aux attendus de fin de CM2 (présentation Éduscol du 21 août 2026). Le 12 décembre 2026, nous n’avons trouvé ni les dates ni le programme de référence de septembre 2027.',
              es: '**Evaluación de inicio de 6e.** En septiembre de 2026, los ejercicios todavía se referían a los programas de 2020 y a lo esperado al final de CM2 (presentación Éduscol del 21 de agosto de 2026). Al 12 de diciembre de 2026 no encontramos ni las fechas ni el programa de referencia de septiembre de 2027.',
            },
            {
              fr: '**Arts.** Les arts plastiques, l’éducation musicale et l’histoire des arts ne figurent pas dans le calendrier, et nous n’avons trouvé aucun nouveau texte pour le cycle 3. Cela ne prouve pas qu’il n’y en aura pas.',
              es: '**Artes.** Las artes plásticas, la educación musical y la historia de las artes no aparecen en el calendario, y no encontramos ningún texto nuevo para el ciclo 3. Eso no prueba que no vaya a haberlo.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Vérifier vous-même en deux minutes',
            es: 'Verificarlo usted mismo en dos minutos',
          },
          body: {
            fr: 'Ouvrez le « Calendrier de la mise en œuvre des nouveaux programmes » d’Éduscol, cité dans les sources de ce guide. C’est un tableau d’une page, par classe et par matière, qui donne l’année où chaque nouveau texte entre en vigueur.',
            es: 'Abra el «Calendrier de la mise en œuvre des nouveaux programmes» de Éduscol, citado en las fuentes de esta guía. Es una tabla de una página, por grado y por materia, que da el año en que cada nuevo texto entra en vigor.',
          },
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Relevez, dans les deux tableaux, les matières dont le texte change entre le CM2 de l’enfant et sa 6e.',
      es: 'Anote, en las dos tablas, las materias cuyo texto cambia entre el CM2 del niño y su 6e.',
    },
    {
      fr: 'Ouvrez une leçon de français ou de mathématiques et repérez le programme cité en bas de page.',
      es: 'Abra una lección de francés o de matemáticas y ubique el programa citado al final de la página.',
    },
    {
      fr: 'Si l’enfant entre dans un collège, demandez en septembre 2027 quel programme d’histoire-géographie et de sciences y est appliqué.',
      es: 'Si el niño entra a un *collège*, pregunte en septiembre de 2027 qué programa de historia-geografía y de ciencias se aplica allí.',
    },
    {
      fr: 'Rouvrez le calendrier d’Éduscol avant la rentrée 2027 pour voir si une date a bougé.',
      es: 'Vuelva a abrir el calendario de Éduscol antes de septiembre de 2027 para ver si alguna fecha cambió.',
    },
  ],
}
