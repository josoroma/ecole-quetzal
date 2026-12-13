import type { Guide } from '@/lib/guides/schema'

export const GUIDE_EVALUER_LES_PROGRES: Guide = {
  slug: 'evaluer-les-progres',
  title: {
    fr: 'Évaluer les progrès en CM2 et à l’entrée en 6e',
    es: 'Evaluar los avances en CM2 y al entrar a 6e',
  },
  summary: {
    fr: 'Ce que mesurent les évaluations nationales françaises et qui les passe, ce qu’une famille peut observer à la maison, comment lire les notes et les étoiles de ce cours, et à quoi ressemble « acquis » en lecture, en écriture et en calcul à la fin du CM2.',
    es: 'Qué miden las evaluaciones nacionales francesas y quién las presenta, qué puede observar una familia en casa, cómo leer las notas y las estrellas de este curso, y qué aspecto tiene lo «adquirido» en lectura, escritura y cálculo al final de CM2.',
  },
  minutes: 10,
  reviewed: '2026-12-13',
  sources: [
    'reperes-cm2-2026-guide',
    'reperes-cm2-2026-resultats',
    'evaluation-6e-2026-presentation',
    'evaluation-6e-2026-resultats',
    'rentree-2026-dossier-presse',
    'francais-cycle3-2025',
    'maths-cycle3-2025',
    'livret-scolaire-2016',
  ],
  sections: [
    {
      id: 'evaluations-nationales',
      title: {
        fr: 'Deux évaluations nationales, en septembre',
        es: 'Dos evaluaciones nacionales, en septiembre',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En France, les élèves passent des évaluations nationales de français et de mathématiques au début de plusieurs classes, dont le CM2 et la 6e. Elles existent en CM2 depuis la rentrée 2024 ; septembre 2026 en était la troisième édition (DEPP, résultats « Repères CM2 », novembre 2026).',
            es: 'En Francia, los alumnos presentan evaluaciones nacionales de francés y de matemáticas al inicio de varios grados, entre ellos CM2 y 6e. Existen en CM2 desde septiembre de 2024; septiembre de 2026 fue su tercera edición (DEPP, resultados «Repères CM2», noviembre de 2026).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les deux évaluations en septembre 2026. Sources : guide du professeur « Repères CM2 2026 », dossier de presse de rentrée (24 août 2026), présentation Éduscol de l’évaluation de 6e (21 août 2026) et résultats publiés par la DEPP en novembre 2026.',
            es: 'Las dos evaluaciones en septiembre de 2026. Fuentes: guía del profesor «Repères CM2 2026», dossier de prensa de inicio de año (24 de agosto de 2026), presentación Éduscol de la evaluación de 6e (21 de agosto de 2026) y resultados publicados por la DEPP en noviembre de 2026.',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Début de CM2', es: 'Inicio de CM2' },
            { fr: 'Début de 6e', es: 'Inicio de 6e' },
          ],
          rows: [
            [
              { fr: 'Quand ?', es: '¿Cuándo?' },
              {
                fr: 'Du 7 au 18 septembre 2026',
                es: 'Del 7 al 18 de septiembre de 2026',
              },
              {
                fr: 'Du 7 au 25 septembre 2026 pour les épreuves sur ordinateur ; la lecture à voix haute dès les premiers jours',
                es: 'Del 7 al 25 de septiembre de 2026 para las pruebas en computadora; la lectura en voz alta desde los primeros días',
              },
            ],
            [
              { fr: 'Qui ?', es: '¿Quién?' },
              {
                fr: 'Les élèves des écoles publiques et privées sous contrat : environ 747 000 en 2026',
                es: 'Los alumnos de las escuelas públicas y privadas con contrato: unos 747 000 en 2026',
              },
              {
                fr: 'Tous les élèves de 6e des collèges publics et privés sous contrat : environ 755 000 en 2026',
                es: 'Todos los alumnos de 6e de los *collèges* públicos y privados con contrato: unos 755 000 en 2026',
              },
            ],
            [
              { fr: 'Sous quelle forme ?', es: '¿De qué forma?' },
              {
                fr: 'Un cahier papier, en six séquences chronométrées : trois de français en classe entière, une minute de lecture à voix haute seul avec l’enseignant, et deux de mathématiques',
                es: 'Un cuadernillo en papel, en seis secuencias cronometradas: tres de francés con toda la clase, un minuto de lectura en voz alta a solas con el docente y dos de matemáticas',
              },
              {
                fr: 'Sur ordinateur, une séquence de 50 minutes en français et une en mathématiques, corrigées automatiquement ; et une minute de lecture à voix haute, seul avec un professeur',
                es: 'En computadora, una secuencia de 50 minutos de francés y otra de matemáticas, corregidas automáticamente; y un minuto de lectura en voz alta, a solas con un profesor',
              },
            ],
            [
              { fr: 'Quel retour ?', es: '¿Qué se devuelve?' },
              {
                fr: 'Pour chaque compétence, trois groupes : besoin d’accompagnement identifié, acquis fragiles, pas de difficulté identifiée. Un bilan individuel va à l’enseignant, à l’élève et à la famille.',
                es: 'Para cada competencia, tres grupos: necesidad de apoyo identificada, logros frágiles, ninguna dificultad identificada. Un informe individual llega al docente, al alumno y a la familia.',
              },
              {
                fr: 'Un bilan individuel situe l’élève dans l’un de trois groupes de maîtrise et il est transmis aux parents. Il aide les professeurs à former les groupes d’accompagnement.',
                es: 'Un informe individual sitúa al alumno en uno de tres grupos de dominio y se transmite a los padres. Ayuda a los profesores a formar los grupos de apoyo.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Ces évaluations se passent dans les écoles et les collèges publics et privés sous contrat. Par déduction, un enfant instruit à la maison ou inscrit dans un cours privé hors contrat ne les passe que s’il entre en septembre dans l’un de ces établissements.\n\nLe guide du professeur de 2026 annonce des évolutions pour le CM2 à la rentrée 2027. Le 12 décembre 2026, nous n’avons pas trouvé les dates de septembre 2027.',
            es: 'Estas evaluaciones se hacen en las escuelas y los *collèges* públicos y privados con contrato. Por deducción, un niño que estudia en casa o está inscrito en un curso privado sin contrato solo las presenta si entra en septiembre a uno de esos centros.\n\nLa guía del profesor de 2026 anuncia cambios para CM2 en septiembre de 2027. Al 12 de diciembre de 2026 no encontramos las fechas de septiembre de 2027.',
          },
        },
      ],
    },
    {
      id: 'ce-qu-elles-regardent',
      title: {
        fr: 'Ce que ces évaluations regardent',
        es: 'Lo que miran estas evaluaciones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La liste des compétences évaluées au début du CM2 peut servir de repère à la maison, sans passer l’évaluation.',
            es: 'La lista de competencias evaluadas al inicio de CM2 puede servir de referencia en casa, sin presentar la evaluación.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Compétences évaluées en septembre 2026 au début du CM2. Source : « Repères CM2 2026. Guide pour le professeur ».',
            es: 'Competencias evaluadas en septiembre de 2026 al inicio de CM2. Fuente: «Repères CM2 2026. Guide pour le professeur».',
          },
          headers: [
            { fr: 'Domaine', es: 'Área' },
            {
              fr: 'Ce que l’élève doit faire',
              es: 'Lo que el alumno debe hacer',
            },
          ],
          rows: [
            [
              { fr: 'Lecture', es: 'Lectura' },
              {
                fr: 'Lire un texte à voix haute ; comprendre un texte lu seul.',
                es: 'Leer un texto en voz alta; comprender un texto leído a solas.',
              },
            ],
            [
              { fr: 'Oral', es: 'Oral' },
              {
                fr: 'Comprendre un texte entendu.',
                es: 'Comprender un texto escuchado.',
              },
            ],
            [
              { fr: 'Vocabulaire', es: 'Vocabulario' },
              {
                fr: 'Trouver des synonymes et des mots de la même famille ; écrire des mots dictés.',
                es: 'Encontrar sinónimos y palabras de la misma familia; escribir palabras dictadas.',
              },
            ],
            [
              {
                fr: 'Grammaire et orthographe',
                es: 'Gramática y ortografía',
              },
              {
                fr: 'Repérer les principaux constituants de la phrase ; distinguer les principales classes de mots ; accorder dans le groupe nominal ; accorder le sujet et le verbe ; connaître des temps de conjugaison.',
                es: 'Identificar los principales constituyentes de la oración; distinguir las principales clases de palabras; hacer la concordancia dentro del grupo nominal; concordar el sujeto y el verbo; conocer tiempos de conjugación.',
              },
            ],
            [
              { fr: 'Nombres', es: 'Números' },
              {
                fr: 'Écrire des nombres entiers ; comparer des nombres décimaux ; placer un nombre sur une ligne graduée ; lire, représenter et comparer des fractions.',
                es: 'Escribir números enteros; comparar números decimales; ubicar un número en una recta graduada; leer, representar y comparar fracciones.',
              },
            ],
            [
              { fr: 'Calcul', es: 'Cálculo' },
              {
                fr: 'Poser et effectuer des opérations ; connaître des faits numériques ; appliquer des procédures de calcul en temps limité.',
                es: 'Plantear y resolver operaciones; saber de memoria resultados numéricos; aplicar procedimientos de cálculo en tiempo limitado.',
              },
            ],
            [
              { fr: 'Problèmes', es: 'Problemas' },
              {
                fr: 'Résoudre des problèmes additifs, multiplicatifs et à plusieurs étapes ; des problèmes de durées, de données (tableau, diagramme, graphique) et de proportionnalité.',
                es: 'Resolver problemas aditivos, multiplicativos y de varios pasos; problemas de duraciones, de datos (tabla, diagrama, gráfico) y de proporcionalidad.',
              },
            ],
            [
              { fr: 'Géométrie', es: 'Geometría' },
              {
                fr: 'Lire les codages usuels d’une figure.',
                es: 'Leer las marcas habituales de una figura.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Au début de la 6e, l’évaluation porte en français sur la compréhension de l’écrit (un texte littéraire et un texte documentaire), l’étude de la langue (vocabulaire, grammaire, orthographe) et la compréhension de l’oral. En mathématiques, elle porte sur les nombres et les calculs, les grandeurs et les mesures, l’espace et la géométrie, avec des tests d’automatismes et de résolution de problèmes (présentation Éduscol du 21 août 2026).',
            es: 'Al inicio de 6e, la evaluación trata en francés de la comprensión escrita (un texto literario y un texto documental), del estudio de la lengua (vocabulario, gramática, ortografía) y de la comprensión oral. En matemáticas trata de los números y los cálculos, las magnitudes y las medidas, el espacio y la geometría, con pruebas de automatismos y de resolución de problemas (presentación Éduscol del 21 de agosto de 2026).',
          },
        },
      ],
    },
    {
      id: 'a-la-maison',
      title: {
        fr: 'Ce qu’une famille peut utiliser à la place',
        es: 'Lo que una familia puede usar en su lugar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une évaluation sert à décider quoi travailler ensuite. À la maison, quatre outils suffisent pour cela, et aucun ne demande de matériel.',
            es: 'Una evaluación sirve para decidir qué trabajar después. En casa bastan cuatro herramientas para eso, y ninguna requiere material.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Une minute de lecture à voix haute, une fois par mois (méthode ci-dessous).',
              es: 'Un minuto de lectura en voz alta, una vez al mes (método más abajo).',
            },
            {
              fr: 'Les quiz, les évaluations, les dictées et le calcul mental de ce cours.',
              es: 'Los quiz, las evaluaciones, los dictados y el cálculo mental de este curso.',
            },
            {
              fr: 'Le tableau des compétences ci-dessus, relu tous les deux ou trois mois : que fait l’enfant seul, avec de l’aide, pas encore ?',
              es: 'La tabla de competencias de arriba, releída cada dos o tres meses: ¿qué hace el niño solo, con ayuda, todavía no?',
            },
            {
              fr: 'Un dossier daté des travaux de l’année : textes écrits, dictées corrigées, problèmes résolus.',
              es: 'Una carpeta con fecha de los trabajos del año: textos escritos, dictados corregidos, problemas resueltos.',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Mesurer la lecture à voix haute en une minute',
            es: 'Medir la lectura en voz alta en un minuto',
          },
          steps: [
            {
              text: {
                fr: 'Choisissez un texte que l’enfant n’a jamais lu, d’environ 200 mots. Le test national de 6e utilise un texte documentaire de 210 mots (DEPP, novembre 2026).',
                es: 'Elija un texto que el niño nunca haya leído, de unas 200 palabras. La prueba nacional de 6e usa un texto informativo de 210 palabras (DEPP, noviembre de 2026).',
              },
            },
            {
              text: {
                fr: 'Demandez-lui de lire à voix haute pendant une minute, aussi vite qu’il le peut : c’est la consigne du test national de CM2 (guide du professeur, 2026). Seuls les mots lus correctement compteront. Chronométrez.',
                es: 'Pídale que lea en voz alta durante un minuto, tan rápido como pueda: es la consigna de la prueba nacional de CM2 (guía del profesor, 2026). Solo contarán las palabras leídas correctamente. Cronometre.',
              },
            },
            {
              text: {
                fr: 'Suivez sur une copie du texte et barrez chaque mot mal lu ou sauté.',
                es: 'Siga la lectura en una copia del texto y tache cada palabra mal leída o saltada.',
              },
            },
            {
              text: {
                fr: 'Comptez les mots lus en une minute et retirez les mots barrés. Vous obtenez le nombre de mots correctement lus par minute.',
                es: 'Cuente las palabras leídas en un minuto y reste las tachadas. Obtiene el número de palabras leídas correctamente por minuto.',
              },
            },
            {
              text: {
                fr: 'Notez la date et le nombre. Recommencez un mois plus tard avec un autre texte, et comparez l’enfant à lui-même.',
                es: 'Anote la fecha y el número. Repita un mes después con otro texto y compare al niño consigo mismo.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce que cette minute ne dit pas',
            es: 'Lo que ese minuto no dice',
          },
          body: {
            fr: 'Elle compte des mots lus juste. Pour la compréhension, demandez à l’enfant de raconter ce qu’il vient de lire. Et un seul chiffre, un seul jour, pèse peu : regardez la suite des mesures.',
            es: 'Cuenta palabras bien leídas. Para la comprensión, pídale al niño que cuente lo que acaba de leer. Y una sola cifra, un solo día, pesa poco: mire la serie de mediciones.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Gardez le dossier daté d’une année sur l’autre. Le guide « Entrer en sixième » explique à quoi il sert si l’enfant rejoint un établissement.',
            es: 'Conserve la carpeta con fecha de un año a otro. La guía «Entrar a sixième» explica para qué sirve si el niño ingresa a un centro educativo.',
          },
        },
      ],
    },
    {
      id: 'notes-et-etoiles',
      title: {
        fr: 'Lire les notes et les étoiles de ce cours',
        es: 'Leer las notas y las estrellas de este curso',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chaque leçon se termine par un quiz de cinq à huit questions : une seule réponse par question, sans indice. La note est sur 20, au demi-point près, et le cours garde la meilleure. L’entraînement qui précède le quiz donne des indices et deux essais ; il ne compte pas dans la note.',
            es: 'Cada lección termina con un quiz de cinco a ocho preguntas: una sola respuesta por pregunta, sin pistas. La nota es sobre 20, con precisión de medio punto, y el curso guarda la mejor. La práctica que precede al quiz da pistas y dos intentos; no cuenta en la nota.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que veulent dire les étoiles d’une leçon dans ce cours.',
            es: 'Lo que significan las estrellas de una lección en este curso.',
          },
          headers: [
            { fr: 'Étoiles', es: 'Estrellas' },
            { fr: 'Nom affiché', es: 'Nombre que aparece' },
            { fr: 'Ce qu’il a fallu', es: 'Lo que hizo falta' },
          ],
          rows: [
            [
              { fr: 'Aucune', es: 'Ninguna' },
              { fr: 'Pas commencée', es: 'Sin empezar' },
              {
                fr: 'Aucun exercice fait.',
                es: 'Ningún ejercicio hecho.',
              },
            ],
            [
              { fr: 'Une', es: 'Una' },
              { fr: 'Commencée', es: 'Empezada' },
              {
                fr: 'Un exercice d’entraînement fait, un quiz tenté ou la leçon marquée comme terminée.',
                es: 'Un ejercicio de práctica hecho, un quiz intentado o la lección marcada como terminada.',
              },
            ],
            [
              { fr: 'Deux', es: 'Dos' },
              { fr: 'Comprise', es: 'Comprendida' },
              {
                fr: 'Au meilleur quiz, au moins 60 % de réponses justes : 12 sur 20.',
                es: 'En el mejor quiz, al menos 60 % de respuestas correctas: 12 sobre 20.',
              },
            ],
            [
              { fr: 'Trois', es: 'Tres' },
              { fr: 'Maîtrisée', es: 'Dominada' },
              {
                fr: 'Au meilleur quiz, au moins 85 % de réponses justes : 17 sur 20.',
                es: 'En el mejor quiz, al menos 85 % de respuestas correctas: 17 sobre 20.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Ces seuils sont un choix de ce cours. Ils ne viennent d’aucun texte officiel et ne correspondent pas aux quatre niveaux du livret scolaire français (objectifs « non atteints », « partiellement atteints », « atteints », « dépassés », selon la fiche Éduscol de 2016).\n\nUn quiz compte peu de questions : une seule erreur d’inattention coûte entre 2,5 et 4 points sur 20. Regardez la suite des notes d’une matière plutôt qu’une note isolée, et proposez de refaire le quiz quelques jours plus tard, puisque seule la meilleure note reste.',
            es: 'Estos umbrales son una decisión de este curso. No vienen de ningún texto oficial y no corresponden a los cuatro niveles del *livret scolaire* francés (objetivos no alcanzados, parcialmente alcanzados, alcanzados, superados, según la ficha Éduscol de 2016).\n\nUn quiz tiene pocas preguntas: un solo error por distracción cuesta entre 2,5 y 4 puntos sobre 20. Mire la serie de notas de una materia más que una nota aislada, y proponga repetir el quiz unos días después, ya que solo queda la mejor nota.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Mes progrès** réunit les étoiles par matière, les jours de travail et la sauvegarde.',
              es: '**Mi progreso** reúne las estrellas por materia, los días de trabajo y la copia de seguridad.',
            },
            {
              fr: '**Évaluations** propose des contrôles notés sur 20, que l’enfant peut refaire autant de fois qu’il le veut.',
              es: '**Evaluaciones** propone pruebas con nota sobre 20, que el niño puede repetir cuantas veces quiera.',
            },
            {
              fr: '**Révisions** fait revenir les cartes des leçons déjà vues après 1, 2, 4, 8 puis 16 jours.',
              es: '**Repasos** hace volver las tarjetas de las lecciones ya vistas después de 1, 2, 4, 8 y 16 días.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Les résultats restent sur l’appareil',
            es: 'Los resultados se quedan en el dispositivo',
          },
          body: {
            fr: 'Le cours n’a ni compte ni serveur : personne d’autre ne voit les notes de l’enfant. Si vous changez d’appareil, faites la sauvegarde depuis « Mes progrès ».',
            es: 'El curso no tiene cuenta ni servidor: nadie más ve las notas del niño. Si cambia de dispositivo, haga la copia de seguridad desde «Mi progreso».',
          },
        },
      ],
    },
    {
      id: 'acquis-fin-de-cm2',
      title: {
        fr: 'À quoi ressemble « acquis » à la fin du CM2',
        es: 'Qué aspecto tiene lo «adquirido» al final de CM2',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Colonne du milieu : programmes de français et de mathématiques du cycle 3 (BO du 17 avril 2025). Colonne de droite : des façons de regarder, proposées par ce guide.',
            es: 'Columna del medio: programas de francés y de matemáticas del ciclo 3 (BO del 17 de abril de 2025). Columna de la derecha: maneras de observar, propuestas por esta guía.',
          },
          headers: [
            { fr: 'Domaine', es: 'Área' },
            {
              fr: 'Ce que le programme attend en fin de CM2',
              es: 'Lo que el programa espera al final de CM2',
            },
            {
              fr: 'Ce que vous pouvez observer',
              es: 'Lo que usted puede observar',
            },
          ],
          rows: [
            [
              { fr: 'Lecture à voix haute', es: 'Lectura en voz alta' },
              {
                fr: 'Lire correctement environ 120 mots par minute en moyenne (110 en fin de CM1, 130 en fin de 6e), et lire avec expression.',
                es: 'Leer correctamente unas 120 palabras por minuto en promedio (110 al final de CM1, 130 al final de 6e), y leer con expresión.',
              },
              {
                fr: 'La mesure d’une minute, une fois par mois. L’enfant lit-il un paragraphe à quelqu’un sans buter ?',
                es: 'La medición de un minuto, una vez al mes. ¿El niño le lee un párrafo a alguien sin trabarse?',
              },
            ],
            [
              { fr: 'Compréhension', es: 'Comprensión' },
              {
                fr: 'Trouver les informations explicites et implicites, faire des inférences, mettre deux documents en relation. Lire au moins sept œuvres complètes dans l’année.',
                es: 'Encontrar la información explícita e implícita, hacer inferencias, relacionar dos documentos. Leer al menos siete obras completas en el año.',
              },
              {
                fr: 'Peut-il raconter ce qu’il a lu, et dire comment il sait une chose que le texte ne dit pas mot pour mot ?',
                es: '¿Puede contar lo que leyó y decir cómo sabe algo que el texto no dice palabra por palabra?',
              },
            ],
            [
              { fr: 'Écriture', es: 'Escritura' },
              {
                fr: 'Écrire chaque jour : copie de textes, écrits courts, dictées, textes personnels. Acquérir des stratégies de copie. Décrire, faire dialoguer des personnages. Faire un brouillon, puis réviser son texte.',
                es: 'Escribir cada día: copia de textos, escritos cortos, dictados, textos personales. Adquirir estrategias de copia. Describir, hacer dialogar a personajes. Hacer un borrador y luego revisar su texto.',
              },
              {
                fr: 'Une copie soignée, relue par l’enfant. Un texte qu’il a relu et corrigé lui-même.',
                es: 'Una copia cuidada, releída por el niño. Un texto que él releyó y corrigió por sí mismo.',
              },
            ],
            [
              {
                fr: 'Orthographe et grammaire',
                es: 'Ortografía y gramática',
              },
              {
                fr: 'Accorder dans le groupe nominal ; accorder le sujet et le verbe ; accorder le participe passé avec être et, dans les cas étudiés, avec avoir. Conjuguer au passé simple et au plus-que-parfait.',
                es: 'Hacer la concordancia en el grupo nominal; concordar el sujeto y el verbo; concordar el participio pasado con *être* y, en los casos estudiados, con *avoir*. Conjugar en *passé simple* y en *plus-que-parfait*.',
              },
              {
                fr: 'Dans une dictée, combien d’accords sont justes parmi ceux qu’il fallait faire ?',
                es: 'En un dictado, ¿cuántas concordancias están bien entre las que había que hacer?',
              },
            ],
            [
              { fr: 'Nombres', es: 'Números' },
              {
                fr: 'Lire, écrire et comparer les entiers jusqu’à 999 999 999 et les décimaux jusqu’aux millièmes. Additionner et soustraire des fractions ; multiplier une fraction par un entier.',
                es: 'Leer, escribir y comparar los enteros hasta 999 999 999 y los decimales hasta las milésimas. Sumar y restar fracciones; multiplicar una fracción por un entero.',
              },
              {
                fr: 'Placer un nombre sur une droite graduée. Dire lequel de deux nombres est le plus grand, et pourquoi.',
                es: 'Ubicar un número en una recta graduada. Decir cuál de dos números es mayor, y por qué.',
              },
            ],
            [
              { fr: 'Calcul', es: 'Cálculo' },
              {
                fr: 'Connaître les tables d’addition et de multiplication. Multiplier ou diviser de tête un décimal par 10, 100 ou 1 000. Poser la multiplication d’un décimal par un entier et la division par un nombre à un chiffre. Pas de calculatrice personnelle.',
                es: 'Saber las tablas de sumar y de multiplicar. Multiplicar o dividir mentalmente un decimal por 10, 100 o 1 000. Plantear la multiplicación de un decimal por un entero y la división entre un número de una cifra. Sin calculadora personal.',
              },
              {
                fr: 'Le calcul mental du cours, une minute par jour. Une opération posée, puis vérifiée par un ordre de grandeur.',
                es: 'El cálculo mental del curso, un minuto al día. Una operación planteada y luego comprobada con un orden de magnitud.',
              },
            ],
            [
              { fr: 'Problèmes', es: 'Problemas' },
              {
                fr: 'Résoudre des problèmes en une ou plusieurs étapes. Le programme en demande au moins dix par semaine en classe.',
                es: 'Resolver problemas de uno o varios pasos. El programa pide al menos diez por semana en clase.',
              },
              {
                fr: 'L’enfant dit-il ce qu’il cherche avant de calculer ?',
                es: '¿El niño dice lo que busca antes de calcular?',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Le repère de lecture a des chiffres nationaux. En septembre 2026, au début de la 6e, la moyenne était de 128 mots correctement lus par minute. 61,2 % des élèves atteignaient 120 mots, 23,6 % lisaient entre 90 et 119 mots et 15,2 % moins de 90 (DEPP, résultats de l’évaluation de début de sixième, novembre 2026). Près de quatre élèves sur dix entrent donc en 6e sous le repère de fin de CM2.',
            es: 'La referencia de lectura tiene cifras nacionales. En septiembre de 2026, al inicio de 6e, el promedio era de 128 palabras leídas correctamente por minuto. El 61,2 % de los alumnos alcanzaba 120 palabras, el 23,6 % leía entre 90 y 119 palabras y el 15,2 % menos de 90 (DEPP, resultados de la evaluación de inicio de sixième, noviembre de 2026). Casi cuatro de cada diez alumnos entran entonces a 6e por debajo de la referencia de fin de CM2.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Un repère de fin d’année',
            es: 'Una referencia de fin de año',
          },
          body: {
            fr: 'Les 120 mots valent pour la fin du CM2. En cours d’année, comparez l’enfant à ses mesures précédentes. Si l’écart ne se réduit pas après plusieurs mois de lecture régulière, demandez l’avis d’un enseignant.',
            es: 'Las 120 palabras valen para el final de CM2. Durante el año, compare al niño con sus mediciones anteriores. Si la diferencia no se reduce después de varios meses de lectura regular, pida la opinión de un docente.',
          },
        },
      ],
    },
    {
      id: 'parler-d-un-resultat',
      title: {
        fr: 'Parler d’un résultat sans juger l’enfant',
        es: 'Hablar de un resultado sin juzgar al niño',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les évaluations nationales de CM2 rangent les résultats de chaque compétence en trois groupes : besoin d’accompagnement identifié, acquis fragiles, pas de difficulté identifiée (DEPP, novembre 2026). Aucun de ces noms ne qualifie l’élève. Une note de ce cours se lit de la même façon : elle décrit quelques réponses, un jour donné.',
            es: 'Las evaluaciones nacionales de CM2 ordenan los resultados de cada competencia en tres grupos: necesidad de apoyo identificada, logros frágiles, ninguna dificultad identificada (DEPP, noviembre de 2026). Ninguno de esos nombres califica al alumno. Una nota de este curso se lee de la misma manera: describe unas cuantas respuestas, un día determinado.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Décrivez le travail : « Tu as accordé tous les adjectifs de la dictée » plutôt que « Tu es fort en orthographe ».',
              es: 'Describa el trabajo: «Hiciste la concordancia de todos los adjetivos del dictado» en lugar de «Eres bueno en ortografía».',
            },
            {
              fr: 'Après une note basse, choisissez ensemble une seule chose à reprendre : « Demain on revoit la division par 10, puis tu refais le quiz. »',
              es: 'Después de una nota baja, elijan juntos una sola cosa para retomar: «Mañana repasamos la división entre 10 y luego repites el quiz».',
            },
            {
              fr: 'Comparez l’enfant à lui-même : « 96 mots en octobre, 104 en décembre. »',
              es: 'Compare al niño consigo mismo: «96 palabras en octubre, 104 en diciembre».',
            },
            {
              fr: 'Laissez-le annoncer sa note lui-même, et ne la répétez pas à d’autres sans son accord.',
              es: 'Deje que él mismo anuncie su nota, y no la repita a otras personas sin su acuerdo.',
            },
            {
              fr: 'N’attachez ni récompense ni punition à une note.',
              es: 'No asocie ni premio ni castigo a una nota.',
            },
          ],
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Faites une première mesure de lecture à voix haute d’une minute ; notez la date et le nombre de mots lus juste.',
      es: 'Haga una primera medición de lectura en voz alta de un minuto; anote la fecha y el número de palabras bien leídas.',
    },
    {
      fr: 'Ouvrez « Mes progrès » avec l’enfant et regardez les étoiles par matière : laquelle veut-il faire avancer ?',
      es: 'Abra «Mi progreso» con el niño y miren las estrellas por materia: ¿cuál quiere hacer avanzar?',
    },
    {
      fr: 'Choisissez une seule ligne du tableau de fin de CM2 à observer cette semaine.',
      es: 'Elija una sola fila de la tabla de fin de CM2 para observar esta semana.',
    },
    {
      fr: 'Commencez un dossier daté : une dictée corrigée, un problème résolu, un texte écrit.',
      es: 'Empiece una carpeta con fecha: un dictado corregido, un problema resuelto, un texto escrito.',
    },
    {
      fr: 'Après le prochain quiz, dites à l’enfant une chose précise qu’il a réussie.',
      es: 'Después del próximo quiz, dígale al niño una cosa precisa que le salió bien.',
    },
  ],
}
