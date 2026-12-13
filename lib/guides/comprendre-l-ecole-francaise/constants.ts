import type { Guide } from '@/lib/guides/schema'

export const GUIDE_COMPRENDRE_L_ECOLE_FRANCAISE: Guide = {
  slug: 'comprendre-l-ecole-francaise',
  title: {
    fr: 'Comprendre l’école française, du CM2 au collège',
    es: 'Entender la escuela francesa, de CM2 al collège',
  },
  summary: {
    fr: 'Les classes, les cycles, les matières et leurs heures, la façon dont l’école dit où en est un élève, et les mots français qu’un parent rencontre, expliqués pour qui a connu un autre système scolaire.',
    es: 'Los grados, los ciclos, las materias y sus horas, la manera en que la escuela informa del avance de un alumno y las palabras francesas que un padre encuentra, explicadas para quien conoció otro sistema escolar.',
  },
  minutes: 10,
  reviewed: '2026-12-13',
  sources: [
    'sp-instruction-famille',
    'calendrier-programmes-2026',
    'cycle3-2023',
    'francais-cycle3-2025',
    'maths-cycle3-2025',
    'eurydice-organisation-primaire-2023',
    'eurydice-horaires-primaire-2026',
    'histoire-geo-2026',
    'guide-rentree-6e-2024',
    'livret-scolaire-2016',
    'sp-conseil-classe',
    'sp-delegues-classe',
    'bo13-2026-brevet',
    'sp-brevet-2026',
    'anglais-college-2025',
    'sp-passage-cm2-6e',
    'sp-eleve-venant-etranger',
    'sp-prive-vers-public',
    'sp-inscription-college',
    'cned-mode-emploi-2026',
    'cned-reglementee-international-2026',
    'france-diplomatie-costa-rica-2026',
    'reperes-cm2-2026-resultats',
    'evaluation-6e-2026-presentation',
  ],
  sections: [
    {
      id: 'classes-et-cycles',
      title: {
        fr: 'Où se placent le CM2 et la 6e',
        es: 'Dónde se ubican CM2 y 6e',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En France, l’instruction est obligatoire de 3 à 16 ans (Service-public, « Instruction dans la famille », fiche vérifiée le 30 janvier 2026). L’enfant passe par l’école maternelle, puis par l’**école élémentaire** (cinq classes : CP, CE1, CE2, CM1, CM2), par le **collège** (quatre classes : 6e, 5e, 4e, 3e) et par le lycée (seconde, première, terminale).\n\nAu collège, les numéros descendent : la sixième est la première année, la troisième la dernière. Le **CM2** (cours moyen 2e année) est la dernière classe de l’école élémentaire, en général l’année des 10–11 ans. La **sixième** (6e) est la première classe du collège, en général l’année des 11–12 ans.',
            es: 'En Francia, la instrucción es obligatoria de los 3 a los 16 años (Service-public, «Instruction dans la famille», ficha verificada el 30 de enero de 2026). El niño pasa por la *école maternelle* (preescolar), luego por la **école élémentaire** (la primaria, con cinco grados: CP, CE1, CE2, CM1, CM2), por el **collège** (los cuatro primeros años de secundaria: 6e, 5e, 4e, 3e) y por el *lycée* (los tres últimos: seconde, première, terminale).\n\nEn el *collège*, los números van hacia abajo: la *sixième* es el primer año y la *troisième* el último. **CM2** (*cours moyen 2e année*) es el último grado de la primaria, por lo general el año de los 10–11 años. La **sixième** (6e) es el primer grado del *collège*, por lo general el año de los 11–12 años.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les classes de l’école élémentaire et du collège, par cycle. Sources : calendrier Éduscol des nouveaux programmes (juillet 2026) et programme consolidé du cycle 3.',
            es: 'Los grados de la primaria y del collège, por ciclo. Fuentes: calendario Éduscol de los nuevos programas (julio de 2026) y programa consolidado del ciclo 3.',
          },
          headers: [
            { fr: 'Classes', es: 'Grados' },
            { fr: 'Établissement', es: 'Centro' },
            { fr: 'Cycle', es: 'Ciclo' },
          ],
          rows: [
            [
              'CP, CE1, CE2',
              {
                fr: 'École élémentaire',
                es: '*École élémentaire* (primaria)',
              },
              { fr: 'Cycle 2', es: 'Ciclo 2' },
            ],
            [
              'CM1, CM2',
              {
                fr: 'École élémentaire',
                es: '*École élémentaire* (primaria)',
              },
              { fr: 'Cycle 3', es: 'Ciclo 3' },
            ],
            [
              '6e',
              { fr: 'Collège', es: '*Collège*' },
              { fr: 'Cycle 3', es: 'Ciclo 3' },
            ],
            [
              '5e, 4e, 3e',
              { fr: 'Collège', es: '*Collège*' },
              {
                fr: 'Cycle 4. Le brevet se passe en fin de 3e.',
                es: 'Ciclo 4. El *brevet* se presenta al final de 3e.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le CM2 et la 6e appartiennent au même cycle',
            es: 'CM2 y 6e pertenecen al mismo ciclo',
          },
          body: {
            fr: 'Un **cycle** réunit trois années autour d’un même programme. Le CM1, le CM2 et la 6e forment le cycle 3, que les textes appellent « cycle de consolidation ». Les programmes de français et de mathématiques de ce cycle (Bulletin officiel du 17 avril 2025) fixent des objectifs année par année : CM1, CM2, puis 6e.\n\nPour l’enfant, la 6e continue donc le travail du CM2, dans un nouvel établissement et avec plusieurs professeurs.',
            es: 'Un **ciclo** reúne tres años en torno a un mismo programa. CM1, CM2 y 6e forman el ciclo 3, que los textos llaman *cycle de consolidation* (ciclo de consolidación). Los programas de francés y de matemáticas de este ciclo (Bulletin officiel del 17 de abril de 2025) fijan objetivos año por año: CM1, CM2 y luego 6e.\n\nPara el niño, 6e continúa entonces el trabajo de CM2, en un centro nuevo y con varios profesores.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Aucune équivalence officielle avec un autre pays',
            es: 'Ninguna equivalencia oficial con otro país',
          },
          body: {
            fr: 'Les sources de ce guide ne donnent pas d’équivalence officielle entre le CM2 ou la 6e et les classes d’un autre système scolaire. Repérez-vous par l’âge de l’enfant. Si une école ou une administration a besoin d’une équivalence, demandez-la-lui par écrit.',
            es: 'Las fuentes de esta guía no dan ninguna equivalencia oficial entre CM2 o 6e y los grados de otro sistema escolar. Guíese por la edad del niño. Si una escuela o una administración necesita una equivalencia, pídasela por escrito.',
          },
        },
      ],
    },
    {
      id: 'semaine-de-cm2',
      title: {
        fr: 'Ce qu’un élève de CM2 étudie en une semaine',
        es: 'Lo que un alumno de CM2 estudia en una semana',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À l’école élémentaire, l’année compte au moins 36 semaines, réparties en cinq périodes de travail que séparent quatre périodes de vacances. La semaine compte au plus 24 heures d’enseignement, la journée au plus 5 h 30 et la demi-journée au plus 3 h 30 (Eurydice, page mise à jour le 14 décembre 2023).',
            es: 'En la primaria francesa, el año tiene al menos 36 semanas, repartidas en cinco períodos de trabajo separados por cuatro períodos de vacaciones. La semana tiene como máximo 24 horas de clase, el día 5 h 30 y la media jornada 3 h 30 (Eurydice, página actualizada el 14 de diciembre de 2023).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Heures du CM1 et du CM2. Source : Eurydice (Commission européenne), page mise à jour le 27 février 2026, qui attribue cette grille à l’arrêté du 9 novembre 2015.',
            es: 'Horas de CM1 y CM2. Fuente: Eurydice (Comisión Europea), página actualizada el 27 de febrero de 2026, que atribuye esta tabla a la orden ministerial del 9 de noviembre de 2015.',
          },
          headers: [
            { fr: 'Matière', es: 'Materia' },
            { fr: 'Par semaine', es: 'Por semana' },
            { fr: 'Par an', es: 'Por año' },
          ],
          rows: [
            [{ fr: 'Français', es: 'Francés' }, '8 h', '288 h'],
            [{ fr: 'Mathématiques', es: 'Matemáticas' }, '5 h', '180 h'],
            [
              {
                fr: 'Langue vivante (étrangère ou régionale)',
                es: 'Lengua viva (extranjera o regional)',
              },
              '1 h 30',
              '54 h',
            ],
            [
              {
                fr: 'Éducation physique et sportive (EPS)',
                es: 'Educación física y deportiva (EPS)',
              },
              '3 h',
              '108 h',
            ],
            [
              { fr: 'Sciences et technologie', es: 'Ciencias y tecnología' },
              '2 h',
              '72 h',
            ],
            [
              { fr: 'Enseignements artistiques', es: 'Enseñanzas artísticas' },
              '2 h',
              '72 h',
            ],
            [
              {
                fr: 'Histoire-géographie et EMC (enseignement moral et civique)',
                es: 'Historia-geografía y EMC (educación moral y cívica)',
              },
              '2 h 30',
              '90 h',
            ],
            ['Total', '24 h', '864 h'],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'La semaine de CM2, en heures',
            es: 'La semana de CM2, en horas',
          },
          visual: {
            kind: 'bars',
            unit: 'h',
            data: [
              { label: { fr: 'Français', es: 'Francés' }, value: 8 },
              { label: { fr: 'Maths', es: 'Mate' }, value: 5 },
              { label: 'EPS', value: 3 },
              { label: { fr: 'Hist.-géo', es: 'Hist.-geo' }, value: 2.5 },
              { label: { fr: 'Sciences', es: 'Ciencias' }, value: 2 },
              { label: { fr: 'Arts', es: 'Artes' }, value: 2 },
              { label: { fr: 'Langue', es: 'Lengua' }, value: 1.5 },
            ],
          },
          caption: {
            fr: 'Le français et les mathématiques occupent 13 des 24 heures.',
            es: 'El francés y las matemáticas ocupan 13 de las 24 horas.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Les 108 heures annuelles d’EPS figurent aussi dans le programme d’EPS paru au Bulletin officiel du 28 mai 2026. Les autres lignes viennent de la seule page Eurydice : l’arrêté de 2015 n’a pas pu être ouvert. Sur cette page, la ligne « histoire-géographie et EMC » est mal mise en forme ; une note y donne 36 heures d’EMC par an, soit 1 heure par semaine.',
            es: 'Las 108 horas anuales de EPS aparecen también en el programa de EPS publicado en el Bulletin officiel del 28 de mayo de 2026. Las demás líneas vienen solo de la página de Eurydice: la orden ministerial de 2015 no se pudo abrir. En esa página, la línea «historia-geografía y EMC» está mal presentada; una nota indica 36 horas de EMC al año, es decir, 1 hora por semana.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Ces 24 heures sont le maximum d’une classe',
            es: 'Esas 24 horas son el máximo de una clase',
          },
          body: {
            fr: 'Elles comprennent le sport, les arts et les récréations, d’environ 15 minutes à l’école élémentaire, prises de façon équilibrée sur toutes les matières (Eurydice, 27 février 2026). À la maison, un adulte qui suit un seul enfant n’a pas à reproduire ce total. Regardez plutôt les proportions : le français et les mathématiques prennent plus de la moitié de la semaine.',
            es: 'Incluyen el deporte, las artes y los recreos, de unos 15 minutos en la primaria, descontados de manera equilibrada de todas las materias (Eurydice, 27 de febrero de 2026). En casa, un adulto que acompaña a un solo niño no tiene que reproducir ese total. Mire más bien las proporciones: el francés y las matemáticas ocupan más de la mitad de la semana.',
          },
        },
      ],
    },
    {
      id: 'semaine-de-sixieme',
      title: {
        fr: 'Ce qui change en 6e : les heures et les professeurs',
        es: 'Lo que cambia en 6e: las horas y los profesores',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Heures par semaine. Colonne 6e : dépliant du ministère « Bien préparer sa rentrée en 6e », année scolaire 2024-2025. Colonne CM2 : Eurydice, 27 février 2026.',
            es: 'Horas por semana. Columna 6e: folleto del ministerio «Bien préparer sa rentrée en 6e», año escolar 2024-2025. Columna CM2: Eurydice, 27 de febrero de 2026.',
          },
          headers: [
            { fr: 'Enseignement', es: 'Enseñanza' },
            { fr: 'En 6e', es: 'En 6e' },
            { fr: 'En CM2', es: 'En CM2' },
          ],
          rows: [
            [{ fr: 'Français', es: 'Francés' }, '4 h 30', '8 h'],
            [{ fr: 'Mathématiques', es: 'Matemáticas' }, '4 h 30', '5 h'],
            [{ fr: 'Langue vivante', es: 'Lengua viva' }, '4 h', '1 h 30'],
            [
              {
                fr: 'Histoire-géographie et EMC',
                es: 'Historia-geografía y EMC',
              },
              {
                fr: '3 h, dont 30 min d’EMC',
                es: '3 h, de las cuales 30 min de EMC',
              },
              '2 h 30',
            ],
            [
              { fr: 'Sciences', es: 'Ciencias' },
              {
                fr: '3 h (SVT et physique-chimie)',
                es: '3 h (SVT y física-química)',
              },
              {
                fr: '2 h (sciences et technologie)',
                es: '2 h (ciencias y tecnología)',
              },
            ],
            [
              {
                fr: 'Éducation physique et sportive',
                es: 'Educación física y deportiva',
              },
              '4 h',
              '3 h',
            ],
            [
              {
                fr: 'Arts plastiques et éducation musicale',
                es: 'Artes plásticas y educación musical',
              },
              '1 h + 1 h',
              '2 h',
            ],
            ['Total', '25 h', '24 h'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'En 6e, chaque matière a son professeur et la semaine suit un emploi du temps bâti sur cette grille. Le ministère résume le changement en trois points : un nouvel établissement, plusieurs professeurs, d’autres méthodes de travail (même dépliant). SVT veut dire sciences de la vie et de la Terre.\n\nLa langue vivante passe de 1 h 30 à 4 heures par semaine : c’est la plus forte hausse du tableau. Le français passe de 8 heures à 4 h 30.',
            es: 'En 6e, cada materia tiene su profesor y la semana sigue un horario construido sobre esta tabla. El ministerio resume el cambio en tres puntos: un centro nuevo, varios profesores y otros métodos de trabajo (mismo folleto). SVT significa *sciences de la vie et de la Terre* (ciencias de la vida y de la Tierra).\n\nLa lengua viva pasa de 1 h 30 a 4 horas por semana: es el mayor aumento de la tabla. El francés pasa de 8 horas a 4 h 30.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une grille datée de 2024-2025',
            es: 'Una tabla fechada en 2024-2025',
          },
          body: {
            fr: 'C’est la seule grille officielle de 6e qui a pu être lue pour ce guide. L’édition 2026-2027 du dépliant n’a pas été ouverte et, le 12 décembre 2026, aucun changement n’était publié pour 2027-2028. Demandez au collège sa grille de l’année.\n\nLe guide « Entrer en sixième » décrit la vie au collège et les démarches d’inscription.',
            es: 'Es la única tabla oficial de 6e que se pudo leer para esta guía. La edición 2026-2027 del folleto no se abrió y, al 12 de diciembre de 2026, no había ningún cambio publicado para 2027-2028. Pida al *collège* su tabla del año.\n\nLa guía «Entrar a sixième» describe la vida en el *collège* y los trámites de inscripción.',
          },
        },
      ],
    },
    {
      id: 'suivi-de-l-eleve',
      title: {
        fr: 'Comment l’école dit où en est un élève',
        es: 'Cómo informa la escuela del avance de un alumno',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Du CP à la 3e, chaque élève a un **livret scolaire** (fiche Éduscol « Livret scolaire unique du CP à la 3e », 2016). Il contient deux sortes de bilans, chacun avec sa propre échelle à quatre niveaux.',
            es: 'De CP a 3e, cada alumno tiene un **livret scolaire** (expediente escolar; ficha Éduscol «Livret scolaire unique du CP à la 3e», 2016). Contiene dos tipos de informes, cada uno con su propia escala de cuatro niveles.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les deux échelles du livret scolaire. Source : fiche Éduscol de 2016, non revérifiée pour 2026-2027.',
            es: 'Las dos escalas del livret scolaire. Fuente: ficha Éduscol de 2016, no verificada de nuevo para 2026-2027.',
          },
          headers: [
            { fr: 'Bilan', es: 'Informe' },
            { fr: 'Ce qu’il situe', es: 'Lo que sitúa' },
            { fr: 'Les quatre niveaux', es: 'Los cuatro niveles' },
          ],
          rows: [
            [
              {
                fr: 'Bilan périodique, pendant l’année à l’école élémentaire',
                es: '*Bilan périodique* (informe periódico), durante el año en la primaria',
              },
              {
                fr: 'L’élève face aux objectifs de la période, par domaine d’enseignement',
                es: 'Al alumno frente a los objetivos del período, por área de enseñanza',
              },
              {
                fr: 'Objectifs « non atteints », « partiellement atteints », « atteints », « dépassés »',
                es: 'Objetivos *non atteints* (no alcanzados), *partiellement atteints* (parcialmente alcanzados), *atteints* (alcanzados), *dépassés* (superados)',
              },
            ],
            [
              { fr: 'Bilan de fin de cycle', es: 'Informe de fin de ciclo' },
              {
                fr: 'L’élève sur chacune des huit composantes du socle commun, avec une appréciation écrite',
                es: 'Al alumno en cada uno de los ocho componentes del *socle commun*, con una valoración escrita',
              },
              {
                fr: '« Maîtrise insuffisante », « maîtrise fragile », « maîtrise satisfaisante », « très bonne maîtrise »',
                es: '*Maîtrise insuffisante* (dominio insuficiente), *maîtrise fragile* (dominio frágil), *maîtrise satisfaisante* (dominio satisfactorio), *très bonne maîtrise* (muy buen dominio)',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'À la fin du CM2, le directeur de l’école doit s’assurer que le livret est complet (même fiche).\n\nAu collège, le **conseil de classe** se réunit au moins trois fois par an. Le chef d’établissement le préside ; y siègent les professeurs de la classe, deux élèves délégués, deux parents délégués, le conseiller principal d’éducation (CPE) et le psychologue de l’Éducation nationale. Il arrête l’appréciation générale qui figure sur le bilan périodique de chaque élève et peut accorder une mention prévue par le règlement intérieur, par exemple des encouragements ou des félicitations (Service-public, « Conseil de classe au collège ou au lycée », fiche vérifiée le 9 janvier 2026).',
            es: 'Al final de CM2, el director de la escuela debe asegurarse de que el *livret* esté completo (misma ficha).\n\nEn el *collège*, el **conseil de classe** (consejo de clase) se reúne al menos tres veces al año. Lo preside el director del centro; participan los profesores de la clase, dos alumnos delegados, dos padres delegados, el *conseiller principal d’éducation* (CPE, consejero principal de educación) y el psicólogo de la Educación Nacional. Fija la valoración general que aparece en el *bilan périodique* de cada alumno y puede otorgar una mención prevista por el reglamento interno, por ejemplo *encouragements* (ánimos) o *félicitations* (felicitaciones) (Service-public, «Conseil de classe au collège ou au lycée», ficha verificada el 9 de enero de 2026).',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le diplôme de fin de collège, le **brevet**, donne une moyenne sur 20 depuis la session 2026. Le contrôle continu, qui prend en compte la moyenne annuelle des notes de toutes les matières, y compte pour 40 % (Bulletin officiel du 27 mars 2026 ; Service-public, actualité du 27 mars 2026). L’échelle sur 20 est donc celle de l’examen.\n\nNous n’avons pas pu confirmer sur une page officielle si chaque collège note sur 20 dès la 6e ou remet aussi des bilans par compétences : posez la question au collège.',
            es: 'El diploma de fin de *collège*, el **brevet**, da un promedio sobre 20 desde la convocatoria de 2026. La evaluación continua, que toma en cuenta el promedio anual de las notas de todas las materias, cuenta en él un 40 % (Bulletin officiel del 27 de marzo de 2026; Service-public, noticia del 27 de marzo de 2026). La escala sobre 20 es entonces la del examen.\n\nNo pudimos confirmar en una página oficial si cada *collège* califica sobre 20 desde 6e o si entrega también informes por competencias: hágale la pregunta al *collège*.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Dans ce cours', es: 'En este curso' },
          body: {
            fr: 'Les quiz et les évaluations de ce cours sont notés sur 20 pour que l’enfant s’habitue à cette échelle. Le guide « Évaluer les progrès » explique comment lire ces notes et les étoiles des leçons.',
            es: 'Los quiz y las evaluaciones de este curso se califican sobre 20 para que el niño se acostumbre a esa escala. La guía «Evaluar los avances» explica cómo leer esas notas y las estrellas de las lecciones.',
          },
        },
      ],
    },
    {
      id: 'socle-commun',
      title: {
        fr: 'Ce que regroupe le socle commun',
        es: 'Lo que agrupa el socle commun',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le **socle commun de connaissances, de compétences et de culture** range ce que l’école enseigne en cinq domaines. Le programme du cycle 3 indique ce que chaque matière apporte à chacun d’eux (texte consolidé du cycle 3, en vigueur à la rentrée 2023).',
            es: 'El **socle commun de connaissances, de compétences et de culture** (base común de conocimientos, competencias y cultura) ordena lo que la escuela enseña en cinco ámbitos. El programa del ciclo 3 indica lo que cada materia aporta a cada uno (texto consolidado del ciclo 3, vigente desde septiembre de 2023).',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Les langages pour penser et communiquer',
              es: 'Los lenguajes para pensar y comunicar',
            },
            {
              fr: 'Les méthodes et outils pour apprendre',
              es: 'Los métodos y herramientas para aprender',
            },
            {
              fr: 'La formation de la personne et du citoyen',
              es: 'La formación de la persona y del ciudadano',
            },
            {
              fr: 'Les systèmes naturels et les systèmes techniques',
              es: 'Los sistemas naturales y los sistemas técnicos',
            },
            {
              fr: 'Les représentations du monde et l’activité humaine',
              es: 'Las representaciones del mundo y la actividad humana',
            },
          ],
        },
      ],
    },
    {
      id: 'mots-a-connaitre',
      title: {
        fr: 'Les mots français qu’un parent rencontre',
        es: 'Las palabras francesas que un padre encuentra',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Les classes et les textes',
            es: 'Los grados y los textos',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Ce qu’il veut dire', es: 'Lo que quiere decir' },
          ],
          rows: [
            [
              'CM2',
              {
                fr: 'Cours moyen 2e année : la dernière classe de l’école élémentaire et la deuxième année du cycle 3.',
                es: '*Cours moyen 2e année*: el último grado de la primaria y el segundo año del ciclo 3.',
              },
            ],
            [
              'Sixième (6e)',
              {
                fr: 'La première classe du collège et la dernière année du cycle 3.',
                es: 'El primer grado del *collège* y el último año del ciclo 3.',
              },
            ],
            [
              'Collège',
              {
                fr: 'Les quatre classes qui suivent l’école élémentaire : 6e, 5e, 4e, 3e.',
                es: 'Los cuatro grados que siguen a la primaria: 6e, 5e, 4e, 3e. Son los primeros años de la secundaria.',
              },
            ],
            [
              { fr: 'Cycle', es: 'Cycle (ciclo)' },
              {
                fr: 'Trois années réunies autour d’un même programme. Cycle 2 : CP, CE1, CE2. Cycle 3 : CM1, CM2, 6e. Cycle 4 : 5e, 4e, 3e.',
                es: 'Tres años reunidos en torno a un mismo programa. Ciclo 2: CP, CE1, CE2. Ciclo 3: CM1, CM2, 6e. Ciclo 4: 5e, 4e, 3e.',
              },
            ],
            [
              { fr: 'Programme', es: 'Programme (programa)' },
              {
                fr: 'Le texte officiel et national qui dit ce qui s’enseigne dans une matière, classe par classe ou cycle par cycle.',
                es: 'El texto oficial y nacional que dice lo que se enseña en una materia, grado por grado o ciclo por ciclo.',
              },
            ],
            [
              'Bulletin officiel (BO)',
              {
                fr: 'La publication du ministère de l’Éducation nationale où paraissent les programmes. On cite un texte par le numéro et la date de son BO.',
                es: 'La publicación del Ministerio de Educación Nacional francés donde aparecen los programas. Un texto se cita por el número y la fecha de su BO.',
              },
            ],
            [
              'Rentrée',
              {
                fr: 'Le début de l’année scolaire, en septembre en France. « La rentrée 2027 » désigne septembre 2027.',
                es: 'El inicio del año escolar, en septiembre en Francia. «La rentrée 2027» designa septiembre de 2027.',
              },
            ],
            [
              'Socle commun',
              {
                fr: 'Les cinq domaines de connaissances, de compétences et de culture auxquels toutes les matières contribuent.',
                es: 'Los cinco ámbitos de conocimientos, competencias y cultura a los que contribuyen todas las materias.',
              },
            ],
            [
              'EMC, EPS, SVT',
              {
                fr: 'Enseignement moral et civique ; éducation physique et sportive ; sciences de la vie et de la Terre.',
                es: '*Enseignement moral et civique* (educación moral y cívica); *éducation physique et sportive* (educación física y deportiva); *sciences de la vie et de la Terre* (ciencias de la vida y de la Tierra).',
              },
            ],
            [
              'LVA, LVB',
              {
                fr: 'La première et la deuxième langue vivante du collège ; on dit aussi LV1 et LV2 (programme d’anglais de 2025).',
                es: 'La primera y la segunda lengua viva del *collège*; también se dice LV1 y LV2 (programa de inglés de 2025).',
              },
            ],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le suivi de l’élève',
            es: 'El seguimiento del alumno',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Ce qu’il veut dire', es: 'Lo que quiere decir' },
          ],
          rows: [
            [
              'Livret scolaire',
              {
                fr: 'Le dossier qui suit l’élève du CP à la 3e et réunit ses bilans.',
                es: 'El expediente que sigue al alumno de CP a 3e y reúne sus informes.',
              },
            ],
            [
              'Bilan périodique',
              {
                fr: 'Le bulletin remis plusieurs fois par an. Au collège, il porte l’appréciation générale du conseil de classe.',
                es: 'El informe que se entrega varias veces al año. En el *collège* lleva la valoración general del *conseil de classe*.',
              },
            ],
            [
              'Conseil de classe',
              {
                fr: 'Au collège, la réunion qui examine la classe puis chaque élève, au moins trois fois par an. Elle ne prend pas de sanctions disciplinaires.',
                es: 'En el *collège*, la reunión que examina a la clase y luego a cada alumno, al menos tres veces al año. No toma sanciones disciplinarias.',
              },
            ],
            [
              'Professeur principal',
              {
                fr: 'Le professeur qui présente le bilan de la classe au conseil de classe. Il organise l’élection des délégués, sauf si le chef d’établissement désigne un autre professeur.',
                es: 'El profesor que presenta el balance de la clase ante el *conseil de classe*. Organiza la elección de los delegados, salvo si el director del centro designa a otro profesor.',
              },
            ],
            [
              'Évaluations nationales',
              {
                fr: 'Des tests de français et de mathématiques passés en septembre, entre autres en CM2 et en 6e, dans les écoles publiques et privées sous contrat.',
                es: 'Pruebas de francés y de matemáticas que se hacen en septiembre, entre otros grados en CM2 y en 6e, en las escuelas públicas y privadas con contrato.',
              },
            ],
            [
              'Brevet (DNB)',
              {
                fr: 'Diplôme national du brevet : l’examen de fin de 3e, avec quatre épreuves écrites et un oral.',
                es: '*Diplôme national du brevet*: el examen de fin de 3e, con cuatro pruebas escritas y una oral.',
              },
            ],
            [
              {
                fr: 'Décision ou avis de passage',
                es: 'Décision o avis de passage',
              },
              {
                fr: 'Ce qu’une école écrit en fin d’année pour dire que l’élève passe dans la classe suivante. En CM2, le conseil des maîtres décide du passage en 6e.',
                es: 'Lo que una escuela escribe al final del año para decir que el alumno pasa al grado siguiente. En CM2, el *conseil des maîtres* (consejo de maestros) decide el paso a 6e.',
              },
            ],
            [
              'Certificat de radiation',
              {
                fr: 'Le document que remet l’école quittée ; le nouvel établissement le demande.',
                es: 'El documento que entrega la escuela que el alumno deja; el nuevo centro lo pide.',
              },
            ],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les bureaux et les statuts',
            es: 'Las oficinas y los estatus',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Ce qu’il veut dire', es: 'Lo que quiere decir' },
          ],
          rows: [
            [
              'DSDEN',
              {
                fr: 'Direction des services départementaux de l’Éducation nationale : le bureau de l’Éducation nationale dans chaque département. Une famille s’y adresse pour une affectation, une dérogation ou un examen d’entrée.',
                es: '*Direction des services départementaux de l’Éducation nationale*: la oficina de Educación Nacional en cada departamento francés. Una familia acude a ella para una asignación de centro, una excepción o un examen de ingreso.',
              },
            ],
            [
              'Dasen',
              {
                fr: 'Le directeur de ce service. Il fixe le contenu de l’examen d’entrée et décide de l’affectation.',
                es: 'El director de ese servicio. Fija el contenido del examen de ingreso y decide la asignación.',
              },
            ],
            [
              'Sous contrat, hors contrat',
              {
                fr: 'Une école privée a un contrat avec l’État (sous contrat) ou n’en a pas (hors contrat). Un élève du privé hors contrat passe un examen pour entrer dans un collège public.',
                es: 'Una escuela privada tiene un contrato con el Estado francés (*sous contrat*) o no lo tiene (*hors contrat*). Un alumno de una escuela *hors contrat* presenta un examen para entrar a un *collège* público.',
              },
            ],
            [
              'Instruction dans la famille',
              {
                fr: 'L’enseignement donné à la maison. En France, il demande une autorisation préalable du Dasen. La fiche officielle précise qu’un enfant français qui vit à l’étranger n’est pas concerné.',
                es: 'La enseñanza que se da en casa. En Francia requiere una autorización previa del Dasen. La ficha oficial precisa que un niño francés que vive en el extranjero no está incluido.',
              },
            ],
            [
              'CNED',
              {
                fr: 'Centre national d’enseignement à distance, l’opérateur public. Sa « classe complète réglementée » donne un certificat de scolarité et un avis de fin d’année ; sa « classe complète libre » n’en donne pas.',
                es: '*Centre national d’enseignement à distance*, el operador público francés de enseñanza a distancia. Su *classe complète réglementée* da un certificado de escolaridad y un dictamen de fin de año; su *classe complète libre* no los da.',
              },
            ],
            [
              'AEFE',
              {
                fr: 'Agence pour l’enseignement français à l’étranger : le réseau des établissements français hors de France.',
                es: '*Agence pour l’enseignement français à l’étranger*: la red de centros franceses fuera de Francia.',
              },
            ],
            [
              'Établissement homologué',
              {
                fr: 'Un établissement à l’étranger reconnu par le ministère français de l’Éducation nationale. Sa décision d’orientation vaut dans les écoles publiques et sous contrat en France.',
                es: 'Un centro en el extranjero reconocido por el Ministerio de Educación Nacional francés. Su decisión de orientación vale en las escuelas públicas y con contrato en Francia.',
              },
            ],
            [
              'Conseiller culturel (COCAC)',
              {
                fr: 'Le conseiller de coopération et d’action culturelle de l’ambassade de France. Pour une classe réglementée suivie depuis l’étranger, le CNED demande son avis favorable lors d’une première inscription et pour l’entrée dans certaines classes, dont la 6e.',
                es: 'El consejero de cooperación y de acción cultural de la embajada de Francia. Para una *classe réglementée* seguida desde el extranjero, el CNED pide su dictamen favorable en una primera inscripción y para el ingreso a ciertos grados, entre ellos 6e.',
              },
            ],
            [
              'Éduscol',
              {
                fr: 'Le site du ministère destiné aux enseignants, où paraissent les programmes, leur calendrier et les guides des évaluations.',
                es: 'El sitio del ministerio destinado a los docentes, donde aparecen los programas, su calendario y las guías de las evaluaciones.',
              },
            ],
          ],
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Situez l’enfant : sa classe française, son cycle et les deux années qui l’attendent.',
      es: 'Sitúe al niño: su grado francés, su ciclo y los dos años que le esperan.',
    },
    {
      fr: 'Comparez sa semaine au tableau des heures de CM2 : quelle matière reçoit le moins de temps chez vous ?',
      es: 'Compare su semana con la tabla de horas de CM2: ¿qué materia recibe menos tiempo en su casa?',
    },
    {
      fr: 'Ouvrez une leçon du cours et lisez, en bas de page, le programme officiel qu’elle suit.',
      es: 'Abra una lección del curso y lea, al final de la página, el programa oficial que sigue.',
    },
    {
      fr: 'Notez les sigles que vous croisez dans un courrier ou sur un site, puis cherchez-les dans les tableaux de ce guide.',
      es: 'Anote las siglas que encuentre en una carta o en un sitio web y búsquelas después en las tablas de esta guía.',
    },
    {
      fr: 'Si une entrée en 6e dans un établissement se prépare, lisez ensuite « Entrer en sixième ».',
      es: 'Si se prepara un ingreso a 6e en un centro educativo, lea después «Entrar a sixième».',
    },
  ],
}
