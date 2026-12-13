import type { Guide } from '@/lib/guides/schema'

export const GUIDE_PREMIERS_PAS: Guide = {
  slug: 'premiers-pas',
  title: {
    fr: 'Premiers pas avec Quetzal',
    es: 'Primeros pasos con Quetzal',
  },
  summary: {
    fr: 'Ce que le cours apporte et ce qu’il ne donne pas, une première visite de vingt minutes avec l’enfant, le rôle de chaque outil et l’endroit où le travail est enregistré.',
    es: 'Lo que el curso aporta y lo que no da, una primera visita de veinte minutos con el niño, para qué sirve cada herramienta y dónde queda guardado el trabajo.',
  },
  minutes: 8,
  reviewed: '2026-12-13',
  sources: [
    'francais-cycle3-2025',
    'maths-cycle3-2025',
    'emc-2024',
    'cycle3-2023',
    'calendrier-programmes-2026',
    'patall-2008',
    'hill-tyson-2009',
    'eef-parents-2018',
    'mdn-stockage-navigateur',
    'cnil-mineurs-recommandation-8',
  ],
  sections: [
    {
      id: 'ce-que-c-est',
      title: {
        fr: 'Ce que Quetzal apporte et ce qu’il ne donne pas',
        es: 'Lo que Quetzal aporta y lo que no da',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quetzal est un cours gratuit, en français, avec une édition en espagnol. Il suit les programmes français du CM2 (dernière année de l’école primaire) et de la sixième (première année du collège), pour des enfants de dix à douze ans. Il a été pensé d’abord pour ceux qui étudient à la maison, hors de France.\n\nLe cours est indépendant : aucune école, aucun organisme d’enseignement à distance et aucun ministère ne le publie ni ne le contrôle. Les leçons sont écrites à partir des programmes officiels, que la page « Sources officielles » liste avec leur date.',
            es: 'Quetzal es un curso gratuito, en francés, con una edición en español. Sigue los programas franceses de *CM2* (último año de la escuela primaria) y de *sixième* o *6e* (primer año del *collège*, los cuatro primeros años de secundaria), para niños de diez a doce años. Fue pensado primero para quienes estudian en casa, fuera de Francia.\n\nEl curso es independiente: ninguna escuela, ningún organismo de enseñanza a distancia y ningún ministerio lo publica ni lo controla. Las lecciones se escriben a partir de los programas oficiales, que la página «Fuentes oficiales» lista con su fecha.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Au 13 décembre 2026, les leçons de français et de mathématiques suivent les programmes de 2025, et celles d’enseignement moral et civique le programme de 2024. En CM2, l’histoire-géographie et les sciences suivent le texte consolidé de 2023, que de nouveaux programmes remplaceront à la rentrée de septembre 2027. En 6e, ces leçons suivent déjà les programmes de 2026, qui s’y appliquent à partir de septembre 2027.',
            es: 'Al 13 de diciembre de 2026, las lecciones de francés y de matemáticas siguen los programas de 2025, y las de educación moral y cívica, el programa de 2024. En CM2, historia-geografía y ciencias siguen el texto consolidado de 2023, que nuevos programas reemplazarán a partir de septiembre de 2027. En 6e, esas lecciones siguen ya los programas de 2026, que se aplican allí a partir de septiembre de 2027.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce que le cours ne donne pas',
            es: 'Lo que el curso no da',
          },
          body: {
            fr: 'Quetzal n’est pas une école. L’enfant n’y est pas inscrit et personne n’y tient de dossier à son nom.\n\nIl ne délivre ni diplôme, ni bulletin, ni certificat de scolarité, ni décision de passage dans la classe suivante.\n\nIl ne remplace aucune inscription. Ce que la loi exige pour la scolarité d’un enfant dépend du pays où vous vivez. Ce qu’une école française demandera pour l’accueillir dépend de cette école et de l’administration française. Les guides de l’Espace parents sur le système scolaire français décrivent ces règles et nomment qui décide.\n\nAucun enseignant ne corrige les travaux. Le cours corrige les exercices ; vous relisez les textes de l’enfant avec la grille de l’atelier d’écriture.',
            es: 'Quetzal no es una escuela. El niño no está matriculado en él y nadie lleva un expediente a su nombre.\n\nNo entrega diploma, ni boletín de notas, ni constancia de escolaridad, ni decisión de paso al grado siguiente.\n\nNo reemplaza ninguna matrícula. Lo que la ley exige para la escolaridad de un niño depende del país donde usted vive. Lo que una escuela francesa pedirá para recibirlo depende de esa escuela y de la administración francesa. Las guías del Espacio para padres sobre el sistema escolar francés describen esas normas y dicen quién decide.\n\nNingún docente corrige los trabajos. El curso corrige los ejercicios; usted revisa los textos del niño con la lista del taller de escritura.',
          },
        },
      ],
    },
    {
      id: 'premiere-visite',
      title: {
        fr: 'Une première visite de vingt minutes avec l’enfant',
        es: 'Una primera visita de veinte minutos con el niño',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Asseyez-vous à côté de l’enfant, devant l’appareil qu’il utilisera le plus souvent. Laissez-le toucher l’écran ou tenir la souris : c’est lui qui travaillera ici. Les durées sont indicatives.',
            es: 'Siéntese al lado del niño, frente al aparato que él usará más a menudo. Deje que sea él quien toque la pantalla o mueva el mouse: es él quien va a trabajar aquí. Los tiempos son aproximados.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La première visite, étape par étape',
            es: 'La primera visita, paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Deux minutes. Ouvrez « Mes progrès ». Donnez au profil un prénom ou un surnom et choisissez la classe : CM2 ou 6e.',
                es: 'Dos minutos. Abra «Mi progreso». Póngale al perfil un nombre o un apodo y elija el grado: CM2 o 6e.',
              },
            },
            {
              text: {
                fr: 'Cinq minutes. Ouvrez une leçon de mathématiques de sa classe et lisez la première partie ensemble. Laissez-le manipuler le laboratoire de la leçon et répondre à la première question.',
                es: 'Cinco minutos. Abra una lección de matemáticas de su grado y lean juntos la primera parte. Deje que manipule el laboratorio de la lección y que responda la primera pregunta.',
              },
            },
            {
              text: {
                fr: 'Trois minutes. Faites une manche de calcul mental : une minute de calculs, puis le résultat. Une deuxième manche lui montre que son score peut bouger.',
                es: 'Tres minutos. Hagan una ronda de cálculo mental: un minuto de cálculos y después el resultado. Una segunda ronda le muestra que su puntaje puede cambiar.',
              },
            },
            {
              text: {
                fr: 'Quatre minutes. Essayez une dictée courte. L’appareil dicte, l’enfant écrit, puis il corrige ses erreurs une par une. C’est le moment de vérifier que le son fonctionne.',
                es: 'Cuatro minutos. Prueben un dictado corto. El aparato dicta, el niño escribe y luego corrige sus errores uno por uno. Es el momento de comprobar que el sonido funciona.',
              },
            },
            {
              text: {
                fr: 'Trois minutes. Ouvrez « Mon plan de travail » et regardez ensemble ce que propose la semaine. Décidez avec lui par quoi il commencera demain.',
                es: 'Tres minutos. Abra «Mi plan de trabajo» y miren juntos lo que propone la semana. Decida con él por dónde empezará mañana.',
              },
            },
            {
              text: {
                fr: 'Trois minutes. Revenez à « Mes progrès ». Montrez-lui ses premières étoiles, puis téléchargez le fichier de sauvegarde pour voir où il se range sur l’appareil.',
                es: 'Tres minutos. Vuelva a «Mi progreso». Muéstrele sus primeras estrellas y descargue el archivo de copia de seguridad para ver dónde queda guardado en el aparato.',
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
            fr: 'Le bouton de langue affiche la même page en espagnol. Les deux éditions ont les mêmes leçons, dans le même ordre : vous pouvez lire l’explication en espagnol pendant que l’enfant travaille en français.',
            es: 'El botón de idioma muestra la misma página en español. Las dos ediciones tienen las mismas lecciones, en el mismo orden: usted puede leer la explicación en español mientras el niño trabaja en francés.',
          },
        },
      ],
    },
    {
      id: 'outils',
      title: {
        fr: 'À quoi sert chaque outil',
        es: 'Para qué sirve cada herramienta',
      },
      blocks: [
        {
          kind: 'table',
          caption: {
            fr: 'Les outils du menu, dans l’ordre où ils apparaissent.',
            es: 'Las herramientas del menú, en el orden en que aparecen.',
          },
          headers: [
            { fr: 'Outil', es: 'Herramienta' },
            { fr: 'Ce que l’enfant y fait', es: 'Lo que el niño hace allí' },
            { fr: 'Quand l’ouvrir', es: 'Cuándo abrirla' },
          ],
          rows: [
            [
              { fr: 'Leçons (CM2, 6e)', es: 'Lecciones (CM2, 6e)' },
              {
                fr: 'Il lit une explication courte, suit un exemple, manipule, puis s’exerce. Un quiz termine la leçon.',
                es: 'Lee una explicación corta, sigue un ejemplo, manipula y después practica. Un quiz cierra la lección.',
              },
              { fr: 'À chaque séance.', es: 'En cada sesión.' },
            ],
            [
              { fr: 'Calcul mental', es: 'Cálculo mental' },
              {
                fr: 'Une manche d’une minute : tables, compléments, doubles, décimaux.',
                es: 'Una ronda de un minuto: tablas, complementos, dobles, decimales.',
              },
              {
                fr: 'Chaque jour, en début de séance.',
                es: 'Cada día, al empezar la sesión.',
              },
            ],
            [
              { fr: 'Dictées', es: 'Dictados' },
              {
                fr: 'L’appareil dicte, il écrit, puis corrige ses erreurs une par une.',
                es: 'El aparato dicta, él escribe y luego corrige sus errores uno por uno.',
              },
              {
                fr: 'Deux ou trois fois par semaine.',
                es: 'Dos o tres veces por semana.',
              },
            ],
            [
              { fr: 'Atelier d’écriture', es: 'Taller de escritura' },
              {
                fr: 'Il choisit un sujet, suit un plan pour démarrer et relit son texte avec une grille.',
                es: 'Elige un tema, sigue un plan para empezar y revisa su texto con una lista.',
              },
              {
                fr: 'Une fois par semaine ; vous relisez ensuite avec lui.',
                es: 'Una vez por semana; después usted lo revisa con él.',
              },
            ],
            [
              { fr: 'Expériences', es: 'Experimentos' },
              {
                fr: 'Il prévoit ce qui va se passer, fait l’expérience avec ce qu’il y a dans la cuisine, note ce qu’il observe et conclut.',
                es: 'Predice lo que va a pasar, hace el experimento con lo que hay en la cocina, anota lo que observa y saca una conclusión.',
              },
              {
                fr: 'Quand un adulte est disponible.',
                es: 'Cuando haya un adulto disponible.',
              },
            ],
            [
              { fr: 'Le labo', es: 'El laboratorio' },
              {
                fr: 'Il manipule librement les laboratoires des leçons.',
                es: 'Manipula libremente los laboratorios de las lecciones.',
              },
              {
                fr: 'Après une leçon, pour refaire à la main ce qu’elle explique.',
                es: 'Después de una lección, para rehacer con las manos lo que ella explica.',
              },
            ],
            [
              { fr: 'Évaluations', es: 'Evaluaciones' },
              {
                fr: 'Il passe un contrôle noté sur 20, qu’il peut refaire.',
                es: 'Hace una prueba con nota sobre 20, que puede repetir.',
              },
              {
                fr: 'À la fin d’un chapitre ou d’une période.',
                es: 'Al final de un capítulo o de un período.',
              },
            ],
            [
              { fr: 'Révisions', es: 'Repasos' },
              {
                fr: 'Il revoit les cartes des leçons déjà vues. Chaque carte revient après 1, 2, 4, 8 puis 16 jours.',
                es: 'Repasa las tarjetas de las lecciones ya vistas. Cada tarjeta vuelve después de 1, 2, 4, 8 y 16 días.',
              },
              {
                fr: 'Chaque jour, quelques minutes.',
                es: 'Cada día, unos minutos.',
              },
            ],
            [
              { fr: 'Mon plan de travail', es: 'Mi plan de trabajo' },
              {
                fr: 'Il voit les 36 semaines de l’année et ce qu’il y a à faire cette semaine.',
                es: 'Ve las 36 semanas del año y lo que toca hacer esta semana.',
              },
              {
                fr: 'Le lundi pour décider, le vendredi pour faire le point.',
                es: 'El lunes para decidir, el viernes para revisar.',
              },
            ],
            [
              { fr: 'Mes progrès', es: 'Mi progreso' },
              {
                fr: 'Il retrouve ses étoiles par matière, ses jours de travail et la sauvegarde.',
                es: 'Encuentra sus estrellas por materia, sus días de trabajo y la copia de seguridad.',
              },
              {
                fr: 'Une fois par semaine, avec vous.',
                es: 'Una vez por semana, con usted.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les étoiles indiquent où en est une leçon. Une étoile : la leçon est commencée. Deux étoiles : elle est comprise, avec au moins 60 % de bonnes réponses au quiz. Trois étoiles : elle est maîtrisée, à partir de 85 %.',
            es: 'Las estrellas indican en qué punto está una lección. Una estrella: la lección está empezada. Dos estrellas: está comprendida, con al menos 60 % de respuestas correctas en el quiz. Tres estrellas: está dominada, a partir de 85 %.',
          },
        },
      ],
    },
    {
      id: 'part-de-l-adulte',
      title: {
        fr: 'La part de l’adulte',
        es: 'La parte del adulto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Vous n’avez pas à faire la classe : le cours explique et corrige les exercices. Les études sur le rôle des parents désignent d’autres gestes, qui restent de votre côté.',
            es: 'Usted no tiene que dar la clase: el curso explica y corrige los ejercicios. Los estudios sobre el papel de los padres señalan otras tareas, que sí quedan de su lado.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Tenir le cadre : une heure, un lieu, des règles connues d’avance. Dans la synthèse de Patall, Cooper et Robinson (2008) sur les devoirs, les règles fixées par les parents sont la forme d’engagement la plus liée aux bons résultats.',
              es: 'Mantener el marco: una hora, un lugar y reglas conocidas de antemano. En la síntesis de Patall, Cooper y Robinson (2008) sobre las tareas escolares, las reglas que fijan los padres son la forma de participación más relacionada con los buenos resultados.',
            },
            {
              fr: 'Dire pourquoi l’on apprend, et parler de ce que l’enfant veut savoir faire plus tard. La méta-analyse de Hill et Tyson (2009), sur 50 études menées au début de l’adolescence, trouve là le lien le plus fort avec la réussite. Elle ne trouve pas de lien positif pour l’aide directe aux devoirs.',
              es: 'Decir para qué se aprende y hablar de lo que el niño quiere saber hacer más adelante. El metaanálisis de Hill y Tyson (2009), con 50 estudios hechos al comienzo de la adolescencia, encuentra ahí la relación más fuerte con el buen rendimiento. No encuentra una relación positiva para la ayuda directa con las tareas.',
            },
            {
              fr: 'Regarder avec lui le plan et les progrès une fois par semaine. Le guide de l’Education Endowment Foundation (2018) estime qu’encourager un enfant à se fixer des buts et à organiser son temps est souvent plus utile que l’aider à faire l’exercice.',
              es: 'Mirar con él el plan y el progreso una vez por semana. La guía de la Education Endowment Foundation (2018) considera que animar a un niño a ponerse metas y a organizar su tiempo suele ser más útil que ayudarle a hacer el ejercicio.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Vous n’avez pas besoin de connaître les réponses, ni de parler français, ni de rester assis à côté de lui pendant toute la séance. Le guide « Accompagner sans faire à la place » décrit les questions et les gestes qui aident.',
            es: 'Usted no necesita conocer las respuestas, ni hablar francés, ni quedarse sentado a su lado durante toda la sesión. La guía «Acompañar sin hacer el trabajo por el niño» describe las preguntas y los gestos que ayudan.',
          },
        },
      ],
    },
    {
      id: 'donnees',
      title: {
        fr: 'Où le travail de l’enfant est enregistré',
        es: 'Dónde queda guardado el trabajo del niño',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tout ce que l’enfant fait est enregistré dans le navigateur de l’appareil qu’il utilise, et seulement là. Quetzal n’a ni compte ni mot de passe, et aucun serveur ne reçoit ses réponses : rien n’est envoyé à personne. Le nom du profil, les résultats et les textes de l’atelier d’écriture ne quittent pas l’appareil.\n\nLa CNIL, l’autorité française de protection des données, recommande pour les mineurs des réglages protecteurs par défaut, le profilage désactivé par défaut et aucune réutilisation de leurs données à des fins commerciales ou publicitaires (recommandation du 9 juin 2021). Le cours applique cette recommandation en ne collectant aucune donnée.',
            es: 'Todo lo que el niño hace queda guardado en el navegador del aparato que usa, y solo ahí. Quetzal no tiene cuenta ni contraseña, y ningún servidor recibe sus respuestas: no se envía nada a nadie. El nombre del perfil, los resultados y los textos del taller de escritura no salen del aparato.\n\nLa CNIL, la autoridad francesa de protección de datos, recomienda para los menores una configuración protectora por defecto, la elaboración de perfiles desactivada por defecto y ninguna reutilización de sus datos con fines comerciales o publicitarios (recomendación del 9 de junio de 2021). El curso aplica esa recomendación al no recoger ningún dato.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'En contrepartie, le travail n’existe qu’à un seul endroit.',
            es: 'A cambio, el trabajo existe en un solo lugar.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Un autre appareil, ou un autre navigateur sur le même appareil, ne voit pas le travail fait ici.',
              es: 'Otro aparato, u otro navegador en el mismo aparato, no ve el trabajo hecho aquí.',
            },
            {
              fr: 'Effacer les données de navigation efface aussi le travail.',
              es: 'Borrar los datos de navegación borra también el trabajo.',
            },
            {
              fr: 'Le navigateur peut effacer ces données de lui-même. La documentation de Mozilla (MDN) explique que ce stockage n’est pas garanti : il peut être vidé quand l’espace de stockage de l’appareil manque, et Safari, quand sa protection contre le pistage est active, supprime les données d’un site avec lequel l’utilisateur n’a eu aucune interaction (un clic, un toucher) pendant sept jours d’utilisation du navigateur.',
              es: 'El navegador puede borrar esos datos por su cuenta. La documentación de Mozilla (MDN) explica que este almacenamiento no está garantizado: puede vaciarse cuando falta espacio de almacenamiento en el aparato, y Safari, cuando su protección contra el rastreo está activa, elimina los datos de un sitio con el que el usuario no tuvo ninguna interacción (un clic, un toque) durante siete días de uso del navegador.',
            },
            {
              fr: 'Personne ne peut retrouver un travail perdu à votre place : il n’en existe aucune copie ailleurs.',
              es: 'Nadie puede recuperar por usted un trabajo perdido: no existe ninguna copia en otro lugar.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'La sauvegarde, une fois par semaine',
            es: 'La copia de seguridad, una vez por semana',
          },
          body: {
            fr: 'La page « Mes progrès » permet de télécharger un fichier de sauvegarde et de le recharger plus tard, sur cet appareil ou sur un autre. Téléchargez-le une fois par semaine, par exemple le vendredi, et rangez-le hors de l’appareil : sur une clé USB, ou en vous l’envoyant par courriel ou par messagerie.\n\nLe fichier contient le nom du profil, les résultats et les textes écrits par l’enfant. Si vous l’envoyez par une messagerie, le service de messagerie le voit passer. Un surnom à la place du prénom et du nom de famille limite ce que le fichier dit de l’enfant.\n\nAvant de recharger un ancien fichier sur un appareil qui contient déjà du travail, téléchargez d’abord une sauvegarde de cet appareil.',
            es: 'La página «Mi progreso» permite descargar un archivo de copia de seguridad y volver a cargarlo más tarde, en este aparato o en otro. Descárguelo una vez por semana, por ejemplo el viernes, y guárdelo fuera del aparato: en una memoria USB, o enviándoselo a usted mismo por correo o por mensajería.\n\nEl archivo contiene el nombre del perfil, los resultados y los textos escritos por el niño. Si lo envía por una aplicación de mensajería, ese servicio lo ve pasar. Un apodo en lugar del nombre y los apellidos limita lo que el archivo dice del niño.\n\nAntes de cargar un archivo antiguo en un aparato que ya contiene trabajo, descargue primero una copia de seguridad de ese aparato.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que chaque situation implique.',
            es: 'Lo que implica cada situación.',
          },
          headers: [
            { fr: 'Situation', es: 'Situación' },
            { fr: 'Ce que cela implique', es: 'Lo que implica' },
            { fr: 'Ce qu’il faut faire', es: 'Qué hacer' },
          ],
          rows: [
            [
              {
                fr: 'Un téléphone partagé par la famille',
                es: 'Un celular compartido por la familia',
              },
              {
                fr: 'Toute personne qui ouvre le navigateur voit le profil et peut modifier le travail. Jusqu’à six élèves peuvent y avoir chacun leur profil. Un téléphone dont la mémoire est pleine est le cas typique où le navigateur efface les données.',
                es: 'Cualquier persona que abra el navegador ve el perfil y puede modificar el trabajo. Hasta seis alumnos pueden tener cada uno su perfil. Un celular con la memoria llena es el caso típico en que el navegador borra los datos.',
              },
              {
                fr: 'Un profil par enfant, toujours dans le même navigateur. Une sauvegarde par semaine, rangée hors du téléphone.',
                es: 'Un perfil por niño, siempre en el mismo navegador. Una copia de seguridad por semana, guardada fuera del celular.',
              },
            ],
            [
              {
                fr: 'Un ordinateur de cybercafé ou de bibliothèque',
                es: 'Una computadora de un café internet o de una biblioteca',
              },
              {
                fr: 'Le travail reste sur cet ordinateur, à la vue des personnes suivantes. Il peut aussi être effacé à la fermeture ou lors du nettoyage du poste.',
                es: 'El trabajo queda en esa computadora, a la vista de las personas que la usen después. También puede borrarse al cerrar o cuando limpian el equipo.',
              },
              {
                fr: 'Venir avec la sauvegarde sur une clé USB ou dans sa messagerie. La recharger au début de la séance, la télécharger de nouveau à la fin. Utiliser un surnom.',
                es: 'Llegar con la copia de seguridad en una memoria USB o en su mensajería. Cargarla al empezar la sesión y descargarla de nuevo al terminar. Usar un apodo.',
              },
            ],
            [
              {
                fr: 'Deux appareils à la maison',
                es: 'Dos aparatos en casa',
              },
              {
                fr: 'Chaque appareil garde son propre travail. Rien ne passe de l’un à l’autre tout seul.',
                es: 'Cada aparato guarda su propio trabajo. Nada pasa solo de uno a otro.',
              },
              {
                fr: 'Choisir un appareil principal. Pour en changer, transporter la sauvegarde.',
                es: 'Elegir un aparato principal. Para cambiar, llevar la copia de seguridad.',
              },
            ],
          ],
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Faire la première visite de vingt minutes avec l’enfant.',
      es: 'Hacer la primera visita de veinte minutos con el niño.',
    },
    {
      fr: 'Donner au profil un prénom ou un surnom et choisir la classe.',
      es: 'Ponerle al perfil un nombre o un apodo y elegir el grado.',
    },
    {
      fr: 'Fixer avec lui l’heure et le lieu des séances de la semaine.',
      es: 'Fijar con él la hora y el lugar de las sesiones de la semana.',
    },
    {
      fr: 'Télécharger une première sauvegarde et la ranger hors de l’appareil.',
      es: 'Descargar una primera copia de seguridad y guardarla fuera del aparato.',
    },
    {
      fr: 'Choisir le jour de la sauvegarde hebdomadaire.',
      es: 'Elegir el día de la copia de seguridad semanal.',
    },
  ],
}
