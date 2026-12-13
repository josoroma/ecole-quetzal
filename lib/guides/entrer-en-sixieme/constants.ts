import type { Guide } from '@/lib/guides/schema'

export const GUIDE_ENTRER_EN_SIXIEME: Guide = {
  slug: 'entrer-en-sixieme',
  title: {
    fr: 'Entrer en sixième : démarches, examen et premiers mois au collège',
    es: 'Entrar a sixième: trámites, examen y primeros meses en el collège',
  },
  summary: {
    fr: 'Ce qui décide de l’entrée en 6e selon l’endroit où l’enfant a fait son CM2, l’examen d’admission et qui l’organise, les bureaux à contacter avec la question à leur poser, les papiers à garder, la vie en 6e et le brevet qui vient ensuite.',
    es: 'Lo que decide el ingreso a 6e según dónde cursó el niño CM2, el examen de admisión y quién lo organiza, las oficinas que hay que contactar con la pregunta que conviene hacerles, los papeles que hay que guardar, la vida en 6e y el brevet que viene después.',
  },
  minutes: 11,
  reviewed: '2026-12-13',
  sources: [
    'sp-passage-cm2-6e',
    'sp-inscription-college',
    'sp-prive-vers-public',
    'sp-eleve-venant-etranger',
    'nancy-metz-prive-public-2026',
    'aefe-inscription-2023',
    'cned-mode-emploi-2026',
    'cned-international-2026',
    'cned-reglementee-international-2026',
    'guide-rentree-6e-2024',
    'sp-conseil-classe',
    'sp-delegues-classe',
    'sp-droits-collegien',
    'evaluation-6e-2026-presentation',
    'histoire-geo-2026',
    'bo13-2026-brevet',
    'sp-brevet-2026',
    'bo-special-2-2026-examens',
  ],
  sections: [
    {
      id: 'ce-qui-decide',
      title: {
        fr: 'Ce qui décide de l’entrée en 6e : le cadre de l’année de CM2',
        es: 'Lo que decide el ingreso a 6e: el marco del año de CM2',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La **sixième** (6e) est la première classe du collège, en général l’année des 11–12 ans. Pour y entrer dans un collège public ou privé sous contrat en France, ce qui compte d’abord est le cadre dans lequel l’enfant a fait son CM2.\n\nSi une école reconnue par l’État français a écrit une décision de passage, l’inscription suit le chemin ordinaire. Sinon, l’enfant passe un examen (Service-public, fiches F21304, vérifiée le 5 août 2026, et F1410, vérifiée le 10 mars 2026).',
            es: 'La **sixième** (6e) es el primer grado del *collège* (los cuatro primeros años de secundaria en Francia), por lo general el año de los 11–12 años. Para entrar a un *collège* público o privado con contrato en Francia, lo que cuenta primero es el marco en el que el niño cursó CM2.\n\nSi una escuela reconocida por el Estado francés escribió una decisión de paso, la inscripción sigue el camino ordinario. Si no, el niño presenta un examen (Service-public, fichas F21304, verificada el 5 de agosto de 2026, y F1410, verificada el 10 de marzo de 2026).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Entrer en 6e dans un collège public ou privé sous contrat en France, selon le cadre du CM2. Règles relues le 13 décembre 2026.',
            es: 'Entrar a 6e en un collège público o privado con contrato en Francia, según el marco de CM2. Normas releídas el 13 de diciembre de 2026.',
          },
          headers: [
            { fr: 'Où l’enfant fait son CM2', es: 'Dónde cursa el niño CM2' },
            {
              fr: 'Ce qui se passe pour la 6e',
              es: 'Lo que pasa para 6e',
            },
            { fr: 'Source', es: 'Fuente' },
          ],
          rows: [
            [
              {
                fr: 'École publique ou privée sous contrat en France',
                es: 'Escuela pública o privada con contrato en Francia',
              },
              {
                fr: 'Le conseil des maîtres décide du passage. La famille reçoit un dossier d’inscription avant les vacances de printemps, et l’enfant est affecté au collège de son secteur.',
                es: 'El *conseil des maîtres* (consejo de maestros) decide el paso. La familia recibe un expediente de inscripción antes de las vacaciones de primavera, y el niño queda asignado al *collège* de su sector.',
              },
              {
                fr: 'Service-public F1870 (20 octobre 2025)',
                es: 'Service-public F1870 (20 de octubre de 2025)',
              },
            ],
            [
              {
                fr: 'Établissement français à l’étranger',
                es: 'Centro francés en el extranjero',
              },
              {
                fr: 'Traité comme un changement d’adresse. La famille présente le certificat de radiation ; la décision d’orientation de l’établissement vaut dans le public et le privé sous contrat.',
                es: 'Se trata como un cambio de domicilio. La familia presenta el *certificat de radiation* (constancia de baja); la decisión de orientación del centro vale en las escuelas públicas y privadas con contrato.',
              },
              {
                fr: 'Service-public F21304 (5 août 2026)',
                es: 'Service-public F21304 (5 de agosto de 2026)',
              },
            ],
            [
              {
                fr: 'CNED, classe complète réglementée',
                es: 'CNED, *classe complète réglementée*',
              },
              {
                fr: 'Traité comme un changement d’adresse. Le certificat de radiation et l’avis de passage du CNED sont valables.',
                es: 'Se trata como un cambio de domicilio. El *certificat de radiation* y el dictamen de paso del CNED son válidos.',
              },
              {
                fr: 'Service-public F21304 ; CNED (7 septembre 2026)',
                es: 'Service-public F21304; CNED (7 de septiembre de 2026)',
              },
            ],
            [
              {
                fr: 'CNED, classe complète libre',
                es: 'CNED, *classe complète libre*',
              },
              {
                fr: 'Pas de décision de passage ni de certificat de scolarité. Dans l’académie de Nancy-Metz, en 2026, ces élèves passaient l’examen. Demandez à la DSDEN ce qui vaut dans votre département.',
                es: 'No hay decisión de paso ni certificado de escolaridad. En la academia de Nancy-Metz, en 2026, estos alumnos presentaban el examen. Pregunte a la DSDEN qué vale en su departamento.',
              },
              {
                fr: 'CNED (4 novembre 2026) ; académie de Nancy-Metz (27 mars 2026)',
                es: 'CNED (4 de noviembre de 2026); academia de Nancy-Metz (27 de marzo de 2026)',
              },
            ],
            [
              {
                fr: 'École non française, dans le pays où vit la famille',
                es: 'Escuela no francesa, en el país donde vive la familia',
              },
              {
                fr: 'Examen. Contactez le collège de secteur ou la DSDEN ; le Dasen fixe le contenu et prend la décision.',
                es: 'Examen. Contacte al *collège* del sector o a la DSDEN; el *Dasen* fija el contenido y toma la decisión.',
              },
              {
                fr: 'Service-public F21304',
                es: 'Service-public F21304',
              },
            ],
            [
              {
                fr: 'Instruction dans la famille',
                es: 'Instrucción en familia (en casa)',
              },
              {
                fr: 'Même procédure que pour une école non française : examen.',
                es: 'El mismo procedimiento que para una escuela no francesa: examen.',
              },
              {
                fr: 'Service-public F21304',
                es: 'Service-public F21304',
              },
            ],
            [
              {
                fr: 'École privée hors contrat, dont les cours privés à distance',
                es: 'Escuela privada sin contrato, incluidos los cursos privados a distancia',
              },
              {
                fr: 'Examen d’admission. La DSDEN donne la procédure et la date.',
                es: 'Examen de admisión. La DSDEN da el procedimiento y la fecha.',
              },
              {
                fr: 'Service-public F2322 (20 mars 2026) et F1410',
                es: 'Service-public F2322 (20 de marzo de 2026) y F1410',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce tableau vaut pour un collège en France',
            es: 'Esta tabla vale para un collège en Francia',
          },
          body: {
            fr: 'Un établissement français à l’étranger suit sa propre procédure (voir plus bas). Ces lignes résument des fiches officielles relues le 13 décembre 2026. Pour un collège en France, c’est la DSDEN du département où l’enfant vivra qui dit ce qui s’applique à votre situation.',
            es: 'Un centro francés en el extranjero sigue su propio procedimiento (ver más abajo). Estas filas resumen fichas oficiales releídas el 13 de diciembre de 2026. Para un *collège* en Francia, es la DSDEN del departamento donde vivirá el niño la que dice qué se aplica a su situación.',
          },
        },
      ],
    },
    {
      id: 'examen-d-admission',
      title: {
        fr: 'L’examen d’admission : qui l’organise et sur quoi',
        es: 'El examen de admisión: quién lo organiza y sobre qué',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour un élève qui vient d’une école privée hors contrat, la fiche F1410 décrit un examen écrit. Il porte sur les principales matières enseignées à la fois dans la classe suivie (le CM2) et dans la classe demandée (la 6e). Le **Dasen**, qui dirige les services de l’Éducation nationale du département, en fixe le contenu. Le chef du collège d’accueil l’organise et préside le jury ; le Dasen décide ensuite de l’affectation. Un examen peut aussi être organisé en dehors des périodes habituelles pour une raison particulière, par exemple un déménagement ou un événement familial. La fiche renvoie à la note de service n° 81-173 du 16 avril 1981 (Service-public, fiche F1410, vérifiée le 10 mars 2026).\n\nPour un enfant qui vient d’une école étrangère ou de l’instruction dans la famille, la fiche F21304 prévoit aussi un examen, dont le Dasen fixe le contenu. Il est organisé par le chef de l’établissement d’accueil ou par les services départementaux (Service-public, fiche F21304, vérifiée le 5 août 2026).\n\nLa bonne adresse est la **DSDEN** (direction des services départementaux de l’Éducation nationale) du département où l’enfant va vivre. Le fait que les parents habitent à l’étranger ne peut pas être une cause de refus d’inscription. L’enfant est inscrit dans une commune où la famille a une résidence, ou dans celle du domicile de la personne qui le garde (Service-public, fiche F2322, vérifiée le 20 mars 2026).',
            es: 'Para un alumno que viene de una escuela privada sin contrato, la ficha F1410 describe un examen escrito. Trata de las principales materias que se enseñan a la vez en el grado cursado (CM2) y en el grado solicitado (6e). El **Dasen**, que dirige los servicios de Educación Nacional del departamento, fija su contenido. El director del *collège* de destino lo organiza y preside el jurado; luego el *Dasen* decide la asignación. También se puede organizar un examen fuera de los períodos habituales por una razón particular, por ejemplo una mudanza o un acontecimiento familiar. La ficha remite a la nota de servicio n.º 81-173 del 16 de abril de 1981 (Service-public, ficha F1410, verificada el 10 de marzo de 2026).\n\nPara un niño que viene de una escuela extranjera o de la instrucción en familia, la ficha F21304 también prevé un examen, cuyo contenido fija el *Dasen*. Lo organiza el director del centro de destino o los servicios departamentales (Service-public, ficha F21304, verificada el 5 de agosto de 2026).\n\nLa oficina indicada es la **DSDEN** (*direction des services départementaux de l’Éducation nationale*, la oficina departamental de Educación Nacional) del departamento donde el niño va a vivir. Que los padres vivan en el extranjero no puede ser un motivo para negar la inscripción. El niño se inscribe en una comuna donde la familia tiene una residencia, o en la del domicilio de la persona que lo cuida (Service-public, ficha F2322, verificada el 20 de marzo de 2026).',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Un exemple : l’académie de Nancy-Metz en 2026',
            es: 'Un ejemplo: la academia de Nancy-Metz en 2026',
          },
          body: {
            fr: 'Son guide d’affectation pour la rentrée 2026 appelle cette épreuve « examen de contrôle des connaissances », organisé par la DSDEN. Il la demande aux élèves venus du privé hors contrat, aux élèves francophones d’écoles étrangères sans accord avec le ministère, aux élèves du CNED en inscription libre et aux enfants instruits dans la famille. Les demandes y étaient attendues début mai pour la rentrée de septembre.\n\nLes élèves du réseau de l’AEFE, des établissements partenaires et des écoles européennes en sont dispensés. Les dates et les matières changent d’un département à l’autre.',
            es: 'Su guía de asignación para septiembre de 2026 llama a esta prueba *examen de contrôle des connaissances* (examen de control de conocimientos), organizado por la DSDEN. Lo exige a los alumnos que vienen de escuelas privadas sin contrato, a los alumnos francófonos de escuelas extranjeras sin acuerdo con el ministerio, a los alumnos del CNED con inscripción libre y a los niños instruidos en familia. Allí las solicitudes se esperaban a principios de mayo para el inicio de clases de septiembre.\n\nLos alumnos de la red de la AEFE, de los centros asociados y de las escuelas europeas están exentos. Las fechas y las materias cambian de un departamento a otro.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce que nous n’avons pas trouvé',
            es: 'Lo que no encontramos',
          },
          body: {
            fr: 'Aucun texte national lu pour ce guide ne donne les matières, la note à obtenir ni la date d’un examen d’entrée en 6e. Seule la DSDEN peut vous les donner : demandez-les par écrit.',
            es: 'Ningún texto nacional leído para esta guía da las materias, la nota necesaria ni la fecha de un examen de ingreso a 6e. Solo la DSDEN puede dárselas: pídalas por escrito.',
          },
        },
      ],
    },
    {
      id: 'etablissement-francais-ou-cned',
      title: {
        fr: 'Entrer en 6e dans un établissement français à l’étranger ou au CNED',
        es: 'Entrar a 6e en un centro francés en el extranjero o en el CNED',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans le réseau de l’**AEFE** (Agence pour l’enseignement français à l’étranger), chaque établissement gère ses inscriptions, parfois avec le service culturel de l’ambassade. La procédure et le calendrier changent d’un pays à l’autre. Les pièces demandées sont en général l’état civil, un justificatif de domicile, une fiche médicale, le dossier scolaire et, pour le primaire, l’avis de passage (AEFE, « Comment s’inscrire ? », 6 avril 2023).\n\nQuand les places manquent, l’établissement tient une liste d’attente. Dans la limite des places, la priorité va aux élèves français qui viennent d’une école publique ou sous contrat en France ou d’un établissement homologué à l’étranger ; la fratrie, l’âge et le dossier scolaire comptent aussi. Pour un enfant qui ne vient d’aucun de ces établissements, beaucoup d’écoles organisent un test de niveau, pour choisir la classe, ou un test d’admission. Il n’existe pas d’annales de ces tests (même page).',
            es: 'En la red de la **AEFE** (*Agence pour l’enseignement français à l’étranger*, la agencia de la enseñanza francesa en el extranjero), cada centro gestiona sus inscripciones, a veces con el servicio cultural de la embajada. El procedimiento y el calendario cambian de un país a otro. Los documentos que se piden suelen ser los de estado civil, un comprobante de domicilio, una ficha médica, el expediente escolar y, para la primaria, el dictamen de paso (AEFE, «Comment s’inscrire ?», 6 de abril de 2023).\n\nCuando faltan cupos, el centro lleva una lista de espera. Dentro del límite de cupos, la prioridad es para los alumnos franceses que vienen de una escuela pública o con contrato en Francia o de un centro homologado en el extranjero; los hermanos, la edad y el expediente escolar también cuentan. Para un niño que no viene de ninguno de esos centros, muchas escuelas organizan una prueba de nivel, para elegir el grado, o una prueba de admisión. No existen exámenes de años anteriores para practicar (misma página).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le CNED pour une 6e suivie depuis l’étranger. Sources : CNED, pages du 1er juin 2026 et du 4 novembre 2026. Les tarifs n’y figurent pas.',
            es: 'El CNED para una 6e cursada desde el extranjero. Fuentes: CNED, páginas del 1 de junio de 2026 y del 4 de noviembre de 2026. No incluyen las tarifas.',
          },
          headers: [
            { fr: 'Formule', es: 'Fórmula' },
            { fr: 'Condition', es: 'Condición' },
            { fr: 'Ce qu’elle donne', es: 'Lo que da' },
          ],
          rows: [
            [
              {
                fr: 'Classe complète réglementée',
                es: '*Classe complète réglementée*',
              },
              {
                fr: 'L’année précédente passée dans une école publique ou sous contrat en France, un établissement homologué ou le CNED réglementé, avec un avis d’orientation pour la 6e et les bulletins. L’avis favorable du conseiller culturel de l’ambassade est demandé pour une première inscription et pour l’entrée dans certaines classes, dont la 6e. Formule pensée pour les familles sans établissement homologué près de chez elles.',
                es: 'Haber cursado el año anterior en una escuela pública o con contrato en Francia, un centro homologado o el CNED reglamentado, con un dictamen de orientación para 6e y los boletines. Se pide el dictamen favorable del consejero cultural de la embajada para una primera inscripción y para el ingreso a ciertos grados, entre ellos 6e. Fórmula pensada para las familias sin un centro homologado cerca de su casa.',
              },
              {
                fr: 'Certificat de scolarité, bulletins, avis d’orientation en fin d’année, statut de candidat scolaire aux examens.',
                es: 'Certificado de escolaridad, boletines, dictamen de orientación al final del año, condición de candidato escolar en los exámenes.',
              },
            ],
            [
              {
                fr: 'Classe complète libre',
                es: '*Classe complète libre*',
              },
              { fr: 'Aucune', es: 'Ninguna' },
              {
                fr: 'Ni décision de passage ni certificat de scolarité. Un relevé de notes et une attestation sur demande. Examens en candidat individuel.',
                es: 'Ni decisión de paso ni certificado de escolaridad. Un registro de notas y una constancia a pedido. Exámenes como candidato individual.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un enfant instruit à la maison en CM2',
            es: 'Un niño instruido en casa en CM2',
          },
          body: {
            fr: 'D’après la page du CNED du 1er juin 2026, la classe réglementée suivie depuis l’étranger demande une année précédente passée dans le système français. Un enfant instruit à la maison, ou inscrit dans un cours hors contrat, ne remplit donc pas cette condition, à la lecture de cette page. La même page précise que l’inscription en classe complète libre reste possible. Demandez au CNED et au conseiller culturel de l’ambassade s’il existe une autre voie pour votre enfant.',
            es: 'Según la página del CNED del 1 de junio de 2026, la *classe réglementée* cursada desde el extranjero exige haber pasado el año anterior en el sistema francés. Un niño instruido en casa, o inscrito en un curso sin contrato, no cumple entonces esa condición, según se lee en esa página. La misma página precisa que la inscripción en *classe complète libre* sigue siendo posible. Pregunte al CNED y al consejero cultural de la embajada si existe otra vía para su hijo.',
          },
        },
      ],
    },
    {
      id: 'qui-contacter',
      title: {
        fr: 'Qui contacter, et quelle question poser',
        es: 'A quién contactar y qué preguntar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Choisissez d’abord la voie visée pour la 6e : collège en France, établissement français à l’étranger, CNED, ou instruction à la maison qui continue. Les papiers et l’examen en dépendent (Service-public, fiche F21304 ; CNED, 1er juin 2026 ; AEFE, 2023). Posez ensuite vos questions par écrit et gardez les réponses.',
            es: 'Elija primero la vía que busca para 6e: *collège* en Francia, centro francés en el extranjero, CNED, o instrucción en casa que continúa. Los papeles y el examen dependen de eso (Service-public, ficha F21304; CNED, 1 de junio de 2026; AEFE, 2023). Luego haga sus preguntas por escrito y guarde las respuestas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Les questions à poser, bureau par bureau',
            es: 'Las preguntas, oficina por oficina',
          },
          steps: [
            {
              text: {
                fr: 'À la DSDEN du département où l’enfant vivra, pour un collège en France : « Mon enfant fait son CM2 à la maison (ou dans un cours hors contrat, ou dans une école étrangère). Doit-il passer un examen pour entrer en 6e dans un collège public ? Sur quelles matières, à quelle date, et avant quand faut-il le demander ? »',
                es: 'A la DSDEN del departamento donde vivirá el niño, para un *collège* en Francia: «Mi hijo cursa CM2 en casa (o en un curso sin contrato, o en una escuela extranjera). ¿Debe presentar un examen para entrar a 6e en un *collège* público? ¿Sobre qué materias, en qué fecha y hasta cuándo hay que solicitarlo?»',
              },
            },
            {
              text: {
                fr: 'Au collège de secteur : « Quelles pièces demandez-vous pour l’inscription en 6e, et peut-on la faire en ligne ? » La fiche officielle cite le formulaire, les pièces d’identité, le livret de famille, un justificatif de domicile et des photos ; certains établissements proposent aussi l’inscription en ligne, avec EduConnect (Service-public, fiche F2322).',
                es: 'Al *collège* del sector: «¿Qué documentos piden para la inscripción en 6e, y se puede hacer en línea?» La ficha oficial menciona el formulario, los documentos de identidad, el *livret de famille* (libreta de familia), un comprobante de domicilio y fotos; algunos centros ofrecen también la inscripción en línea, con EduConnect (Service-public, ficha F2322).',
              },
            },
            {
              text: {
                fr: 'À l’établissement français visé, à l’étranger : « Quels sont votre procédure et votre calendrier d’inscription en 6e ? Faites-vous passer un test à un enfant qui vient de l’instruction en famille, et sur quoi porte-t-il ? »',
                es: 'Al centro francés que le interesa, en el extranjero: «¿Cuál es su procedimiento y su calendario de inscripción en 6e? ¿Hacen una prueba a un niño que viene de la instrucción en familia, y sobre qué trata?»',
              },
            },
            {
              text: {
                fr: 'Au conseiller culturel de l’ambassade de France, si vous pensez au CNED en classe réglementée : « Pouvez-vous donner un avis pour une inscription en 6e, et à quelles conditions ? »',
                es: 'Al consejero cultural de la embajada de Francia, si piensa en el CNED en *classe réglementée*: «¿Puede dar un dictamen para una inscripción en 6e, y con qué condiciones?»',
              },
            },
            {
              text: {
                fr: 'Au CNED : « Quelle formule mon enfant peut-il suivre en 6e, quels documents faut-il fournir, et quel en est le tarif ? »',
                es: 'Al CNED: «¿Qué fórmula puede seguir mi hijo en 6e, qué documentos hay que entregar y cuál es la tarifa?»',
              },
            },
            {
              text: {
                fr: 'À l’école ou au CNED que l’enfant quitte, en fin d’année : « Pouvez-vous me remettre le certificat de radiation et la décision ou l’avis de passage en 6e ? » (Service-public, fiche F21304)',
                es: 'A la escuela o al CNED que el niño deja, al final del año: «¿Pueden entregarme el *certificat de radiation* (constancia de baja) y la decisión o el dictamen de paso a 6e?» (Service-public, ficha F21304)',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Quand écrire', es: 'Cuándo escribir' },
          body: {
            fr: 'Les textes lus ne donnent pas de date nationale. L’exemple de Nancy-Metz (demandes début mai pour septembre) montre que les démarches se font plusieurs mois avant la rentrée. Ce guide vous propose d’écrire dès le début de l’année de CM2 : seule la réponse de la DSDEN ou de l’établissement vous donnera les vraies dates.',
            es: 'Los textos leídos no dan una fecha nacional. El ejemplo de Nancy-Metz (solicitudes a principios de mayo para septiembre) muestra que los trámites se hacen varios meses antes del inicio de clases. Esta guía le propone escribir desde el comienzo del año de CM2: solo la respuesta de la DSDEN o del centro le dará las fechas reales.',
          },
        },
      ],
    },
    {
      id: 'papiers-a-garder',
      title: {
        fr: 'Les papiers à préparer et à garder',
        es: 'Los papeles que hay que preparar y guardar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'L’instruction à la maison et la classe libre du CNED ne produisent pas de décision de passage (CNED, 4 novembre 2026). L’entrée dans un établissement reposera alors sur un examen ou un test, et sur ce que vous pourrez montrer du travail de l’année.',
            es: 'La instrucción en casa y la *classe libre* del CNED no producen una decisión de paso (CNED, 4 de noviembre de 2026). El ingreso a un centro dependerá entonces de un examen o de una prueba, y de lo que usted pueda mostrar del trabajo del año.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Un dossier daté : dictées corrigées, textes écrits avec leur brouillon, problèmes résolus.',
              es: 'Una carpeta con fechas: dictados corregidos, textos escritos con su borrador, problemas resueltos.',
            },
            {
              fr: 'La liste des livres lus dans l’année, avec les dates.',
              es: 'La lista de los libros leídos en el año, con las fechas.',
            },
            {
              fr: 'Les bulletins, relevés de notes ou attestations reçus, s’il y en a.',
              es: 'Los boletines, registros de notas o constancias recibidos, si los hay.',
            },
            {
              fr: 'Les pièces d’état civil et un justificatif de domicile, souvent demandés (Service-public, fiche F2322 ; AEFE, 2023).',
              es: 'Los documentos de estado civil y un comprobante de domicilio, que se piden a menudo (Service-public, ficha F2322; AEFE, 2023).',
            },
            {
              fr: 'Le choix de la première langue vivante et des options, à indiquer dans le dossier d’inscription en 6e (Service-public, fiche F1870).',
              es: 'La elección de la primera lengua viva y de las opciones, que se indica en el expediente de inscripción en 6e (Service-public, ficha F1870).',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Savoir nager à la fin de la 6e',
            es: 'Saber nadar al final de 6e',
          },
          body: {
            fr: 'Le nouveau programme d’EPS, qui s’applique en 6e à partir de la rentrée 2027, demande que les élèves aient validé l’« attestation du savoir nager en sécurité » à la fin de la 6e (Bulletin officiel n° 22 du 28 mai 2026). Si l’enfant ne nage pas encore, c’est une chose concrète à préparer pendant le CM2.',
            es: 'El nuevo programa de EPS (educación física), que se aplica en 6e desde septiembre de 2027, pide que los alumnos hayan validado la *attestation du savoir nager en sécurité* (certificado de saber nadar con seguridad) al final de 6e (Bulletin officiel n.º 22 del 28 de mayo de 2026). Si el niño todavía no nada, es algo concreto que se puede preparar durante CM2.',
          },
        },
      ],
    },
    {
      id: 'la-vie-en-sixieme',
      title: {
        fr: 'À quoi ressemble la 6e',
        es: 'Cómo es 6e',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le ministère résume le changement ainsi : un nouvel établissement, plusieurs professeurs, d’autres méthodes de travail. Les matières ont chacune leur professeur, et l’emploi du temps suit une grille de 25 heures par semaine. Tous les élèves de 6e ont aussi, chaque semaine, « Devoirs faits », un temps d’aide aux devoirs qui doit les rendre plus autonomes dans leur travail personnel (dépliant « Bien préparer sa rentrée en 6e », 2024-2025 ; l’édition 2026-2027 n’a pas été lue).',
            es: 'El ministerio resume el cambio así: un centro nuevo, varios profesores, otros métodos de trabajo. Cada materia tiene su profesor, y el horario sigue una tabla de 25 horas por semana. Todos los alumnos de 6e tienen además, cada semana, *Devoirs faits* (tareas hechas), un tiempo de apoyo con las tareas que busca hacerlos más autónomos en su trabajo personal (folleto «Bien préparer sa rentrée en 6e», 2024-2025; la edición 2026-2027 no se leyó).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que l’enfant rencontre au collège. Sources : Service-public, fiches F1394 (9 janvier 2026), F1370 (9 octobre 2025) et F1363 (7 août 2025) ; dépliant « Bien préparer sa rentrée en 6e » (2024-2025) pour la dernière ligne.',
            es: 'Lo que el niño encuentra en el collège. Fuentes: Service-public, fichas F1394 (9 de enero de 2026), F1370 (9 de octubre de 2025) y F1363 (7 de agosto de 2025); folleto «Bien préparer sa rentrée en 6e» (2024-2025) para la última fila.',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Ce que c’est', es: 'Lo que es' },
          ],
          rows: [
            [
              'Professeur principal',
              {
                fr: 'Il présente le bilan de la classe au conseil de classe. Il organise l’élection des délégués, sauf si le chef d’établissement désigne un autre professeur.',
                es: 'Presenta el balance de la clase ante el *conseil de classe*. Organiza la elección de los delegados, salvo si el director del centro designa a otro profesor.',
              },
            ],
            [
              { fr: 'Vie scolaire, CPE', es: 'Vie scolaire, CPE' },
              {
                fr: 'Le conseiller principal d’éducation siège au conseil de classe et y rend compte des absences et de la vie scolaire.',
                es: 'El *conseiller principal d’éducation* (consejero principal de educación) forma parte del *conseil de classe* y allí informa sobre las ausencias y la vida escolar.',
              },
            ],
            [
              'Carnet de correspondance',
              {
                fr: 'Le carnet que l’élève doit avoir en cours, avec le matériel demandé.',
                es: 'La libreta de comunicación que el alumno debe llevar a clase, con el material que se pide.',
              },
            ],
            [
              'Règlement intérieur',
              {
                fr: 'Il dit comment s’appliquent les droits et les devoirs et contient une charte de civilité. Un manquement aux devoirs peut entraîner une punition ou une sanction prévue par ce règlement.',
                es: 'El reglamento interno: dice cómo se aplican los derechos y los deberes y contiene una carta de civismo. No cumplir con los deberes puede llevar a un castigo o a una sanción previstos por ese reglamento.',
              },
            ],
            [
              { fr: 'Téléphone portable', es: 'Celular' },
              {
                fr: 'Son usage est interdit dans le collège, et il peut être confisqué ; des exceptions existent pour la santé ou le handicap.',
                es: 'Su uso está prohibido en el *collège*, y puede ser confiscado; hay excepciones por salud o discapacidad.',
              },
            ],
            [
              { fr: 'Délégués de classe', es: 'Délégués de classe' },
              {
                fr: 'Chaque classe élit deux délégués et deux suppléants, à bulletin secret, avant la fin de la septième semaine de l’année.',
                es: 'Cada clase elige a dos delegados y dos suplentes, por voto secreto, antes del final de la séptima semana del año.',
              },
            ],
            [
              'Conseil de classe',
              {
                fr: 'Il se réunit au moins trois fois par an et arrête l’appréciation générale du bilan périodique. Ce n’est pas une instance disciplinaire. Le redoublement doit rester exceptionnel, et les parents peuvent contester une décision de redoublement devant une commission d’appel.',
                es: 'Se reúne al menos tres veces al año y fija la valoración general del *bilan périodique* (informe periódico). No es un órgano disciplinario. La repetición de año debe seguir siendo excepcional, y los padres pueden impugnar una decisión de repetición ante una comisión de apelación.',
              },
            ],
            [
              { fr: 'Programme Phare', es: 'Programa Phare' },
              {
                fr: 'Le programme de lutte contre le harcèlement : tous les collèges y sont engagés. Le 3018 est le numéro unique contre le harcèlement, joignable 7 jours sur 7, de 9 h à 23 h. Le dépliant ne dit pas s’il peut être appelé depuis l’étranger.',
                es: 'El programa de lucha contra el acoso escolar: todos los *collèges* participan en él. El 3018 es el número único contra el acoso, disponible los 7 días de la semana, de 9 h a 23 h. El folleto no dice si se puede llamar desde el extranjero.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'En septembre, les élèves de 6e des collèges publics et privés sous contrat passent l’évaluation nationale : une minute de lecture à voix haute avec un professeur, puis deux épreuves de 50 minutes sur ordinateur, en français et en mathématiques. Les parents reçoivent le bilan, et les professeurs s’en servent pour former des groupes d’accompagnement en français ou en mathématiques (présentation Éduscol, 21 août 2026). Le guide « Évaluer les progrès » détaille ce qu’elle mesure.',
            es: 'En septiembre, los alumnos de 6e de los *collèges* públicos y privados con contrato presentan la evaluación nacional: un minuto de lectura en voz alta con un profesor, y luego dos pruebas de 50 minutos en computadora, de francés y de matemáticas. Los padres reciben el informe, y los profesores lo usan para formar grupos de apoyo en francés o en matemáticas (presentación Éduscol, 21 de agosto de 2026). La guía «Evaluar los avances» explica en detalle lo que mide.',
          },
        },
      ],
    },
    {
      id: 'le-brevet',
      title: {
        fr: 'Ce qui vient ensuite : le brevet, à la fin de la 3e',
        es: 'Lo que viene después: el brevet, al final de 3e',
      },
      blocks: [
        {
          kind: 'visual',
          title: {
            fr: 'Du CM2 au brevet',
            es: 'De CM2 al brevet',
          },
          visual: {
            kind: 'timeline',
            start: 2026,
            end: 2031,
            events: [
              { year: 2026, label: 'CM2' },
              { year: 2027, label: '6e' },
              { year: 2028, label: '5e' },
              { year: 2029, label: '4e' },
              { year: 2030, label: '3e' },
              {
                year: 2031,
                label: { fr: 'Brevet, en juin', es: 'Brevet, en junio' },
              },
            ],
          },
          caption: {
            fr: 'Chaque classe commence en septembre de l’année indiquée. Un enfant qui entre en 6e en septembre 2027 et passe une classe par an arrive au brevet en juin 2031.',
            es: 'Cada grado empieza en septiembre del año indicado. Un niño que entra a 6e en septiembre de 2027 y pasa un grado por año llega al brevet en junio de 2031.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le **diplôme national du brevet** (DNB) se passe à la fin de la 3e. Il comprend quatre épreuves écrites (français, mathématiques, sciences, histoire-géographie et EMC) et un oral. Depuis la session 2026, les épreuves finales comptent pour 60 % et le contrôle continu pour 40 % ; le contrôle continu prend en compte la moyenne annuelle des notes de toutes les matières. Le résultat est une moyenne sur 20. L’épreuve de mathématiques commence par 20 minutes d’automatismes sans calculatrice, et la qualité de la rédaction (orthographe, syntaxe, clarté) compte dans la note des épreuves (Bulletin officiel n° 13 du 27 mars 2026 ; Service-public, actualité du 27 mars 2026).\n\nPour la session 2027, en métropole et dans les départements et régions d’outre-mer, les épreuves écrites ont lieu les 24, 25 et 28 juin ; les candidats individuels passent en plus une épreuve écrite de langue vivante le 29 juin (Bulletin officiel spécial n° 2 du 25 août 2026). Ce texte ne donne pas de dates pour les centres d’examen à l’étranger : demandez-les à l’établissement ou au centre où l’enfant passera l’examen. Un élève du CNED en classe libre passe les examens en candidat individuel ; en classe réglementée, il a le statut de candidat scolaire (CNED, 4 novembre 2026).',
            es: 'El **diplôme national du brevet** (DNB, diploma nacional del *brevet*) se presenta al final de 3e. Tiene cuatro pruebas escritas (francés, matemáticas, ciencias, historia-geografía y EMC) y una oral. Desde la convocatoria de 2026, las pruebas finales cuentan un 60 % y la evaluación continua un 40 %; la evaluación continua toma en cuenta el promedio anual de las notas de todas las materias. El resultado es un promedio sobre 20. La prueba de matemáticas empieza con 20 minutos de automatismos sin calculadora, y la calidad de la redacción (ortografía, sintaxis, claridad) cuenta en la nota de las pruebas (Bulletin officiel n.º 13 del 27 de marzo de 2026; Service-public, noticia del 27 de marzo de 2026).\n\nPara la convocatoria de 2027, en la Francia metropolitana y en los departamentos y regiones de ultramar, las pruebas escritas son el 24, el 25 y el 28 de junio; los candidatos individuales presentan además una prueba escrita de lengua viva el 29 de junio (Bulletin officiel especial n.º 2 del 25 de agosto de 2026). Ese texto no da fechas para los centros de examen en el extranjero: pídalas al centro educativo o al centro donde el niño presentará el examen. Un alumno del CNED en *classe libre* presenta los exámenes como candidato individual; en *classe réglementée*, tiene la condición de candidato escolar (CNED, 4 de noviembre de 2026).',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les règles du brevet de 2031 ne sont pas publiées',
            es: 'Las normas del brevet de 2031 no están publicadas',
          },
          body: {
            fr: 'Ces règles sont celles des sessions 2026 et 2027. Au 12 décembre 2026, rien n’était publié pour la session 2031. La définition exacte du candidat individuel n’a pas été vérifiée. Relisez la fiche brevet de Service-public quand l’enfant sera en 4e.',
            es: 'Estas normas son las de las convocatorias de 2026 y 2027. Al 12 de diciembre de 2026 no había nada publicado para la de 2031. La definición exacta de candidato individual no se verificó. Vuelva a leer la ficha del brevet en Service-public cuando el niño esté en 4e.',
          },
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Repérez dans le premier tableau la ligne qui correspond au CM2 de l’enfant.',
      es: 'Ubique en la primera tabla la fila que corresponde al CM2 del niño.',
    },
    {
      fr: 'Écrivez à la DSDEN du département où l’enfant vivra, ou à l’établissement français visé, avec la question de ce guide ; gardez la réponse.',
      es: 'Escriba a la DSDEN del departamento donde vivirá el niño, o al centro francés que le interesa, con la pregunta de esta guía; guarde la respuesta.',
    },
    {
      fr: 'Commencez ou complétez le dossier daté des travaux de l’année.',
      es: 'Empiece o complete la carpeta con fechas de los trabajos del año.',
    },
    {
      fr: 'Parlez avec l’enfant de sa première langue vivante pour la 6e.',
      es: 'Hable con el niño sobre su primera lengua viva para 6e.',
    },
    {
      fr: 'Si l’enfant ne nage pas encore, cherchez où il pourrait apprendre cette année.',
      es: 'Si el niño todavía no nada, busque dónde podría aprender este año.',
    },
  ],
}
