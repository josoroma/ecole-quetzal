import type { Guide } from '@/lib/guides/schema'

export const GUIDE_ETUDIER_DEPUIS_L_ETRANGER: Guide = {
  slug: 'etudier-depuis-l-etranger',
  title: {
    fr: 'Étudier à la maison hors de France : ce que disent les règles',
    es: 'Estudiar en casa fuera de Francia: lo que dicen las normas',
  },
  summary: {
    fr: 'Pour un enfant français instruit à la maison hors de France : ce que disent les règles françaises, ce qui a été trouvé sur les règles du pays d’accueil avec l’exemple du Costa Rica, le réseau français à l’étranger, le CNED, et les questions à poser au consulat et au ministère du pays.',
    es: 'Para un niño francés que estudia en casa fuera de Francia: lo que dicen las normas francesas, lo que se encontró sobre las normas del país de acogida con el ejemplo de Costa Rica, la red francesa en el extranjero, el CNED, y las preguntas para el consulado y el ministerio del país.',
  },
  minutes: 12,
  reviewed: '2026-12-13',
  sources: [
    'sp-instruction-famille',
    'sp-scolariser-etranger',
    'colypro-ecole-maison-2019',
    'ecija-costa-rica-2026',
    'hslda-costa-rica-2024',
    'france-diplomatie-costa-rica-2026',
    'fei-costa-rica-2026',
    'aefe-inscription-2023',
    'cned-international-2026',
    'cned-reglementee-international-2026',
    'cned-sci-2026',
    'sp-ecole-retour-etranger',
    'sp-eleve-venant-etranger',
    'sp-inscription-college',
  ],
  sections: [
    {
      id: 'a-lire-d-abord',
      title: {
        fr: 'Une information datée du 12 décembre 2026, pas un avis juridique',
        es: 'Información con fecha del 12 de diciembre de 2026, no un consejo legal',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ce guide rapporte ce que disaient, le 12 décembre 2026, des fiches officielles françaises, des pages du CNED et de l’AEFE, et quelques sources sur le Costa Rica. Ce n’est pas un avis juridique. Les règles changent, et leur effet dépend de la situation de chaque famille : nationalité, pays de résidence, inscription consulaire, projet de retour en France.\n\nChaque phrase qui énonce une règle donne sa source entre parenthèses. Un point que nous n’avons pas pu vérifier est écrit comme une question, avec le bureau qui peut y répondre.',
            es: 'Esta guía recoge lo que decían, el 12 de diciembre de 2026, fichas oficiales francesas, páginas del CNED y de la AEFE, y algunas fuentes sobre Costa Rica. No es un consejo legal. Las normas cambian, y su efecto depende de la situación de cada familia: nacionalidad, país de residencia, inscripción consular, proyecto de regreso a Francia.\n\nCada frase que enuncia una norma da su fuente entre paréntesis. Un punto que no pudimos verificar aparece como una pregunta, con la oficina que puede responderla.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Qui décide de quoi, d’après les sources de ce guide.',
            es: 'Quién decide qué, según las fuentes de esta guía.',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Qui décide ou répond', es: 'Quién decide o responde' },
          ],
          rows: [
            [
              {
                fr: 'L’obligation scolaire dans le pays où vous vivez',
                es: 'La escolaridad obligatoria en el país donde usted vive',
              },
              {
                fr: 'Le pays de résidence et son ministère de l’éducation. C’est la lecture que ce guide fait de la fiche Service-public F23429 (section suivante) : à confirmer auprès du consulat.',
                es: 'El país de residencia y su ministerio de educación. Es la lectura que esta guía hace de la ficha Service-public F23429 (sección siguiente): hay que confirmarla con el consulado.',
              },
            ],
            [
              {
                fr: 'L’entrée dans un établissement français à l’étranger',
                es: 'El ingreso a un centro francés en el extranjero',
              },
              {
                fr: 'Chaque établissement, parfois avec le service culturel de l’ambassade (AEFE, 6 avril 2023).',
                es: 'Cada centro, a veces con el servicio cultural de la embajada (AEFE, 6 de abril de 2023).',
              },
            ],
            [
              {
                fr: 'L’inscription au CNED en classe réglementée',
                es: 'La inscripción en el CNED en *classe réglementée*',
              },
              {
                fr: 'Le CNED, avec l’avis du conseiller culturel de l’ambassade de France (CNED, 1er juin 2026).',
                es: 'El CNED, con el dictamen del consejero cultural de la embajada de Francia (CNED, 1 de junio de 2026).',
              },
            ],
            [
              {
                fr: 'L’entrée dans un collège public en France',
                es: 'El ingreso a un *collège* público en Francia',
              },
              {
                fr: 'Le Dasen du département, après un examen si l’enfant n’a pas de décision de passage reconnue (Service-public, fiche F21304, vérifiée le 5 août 2026).',
                es: 'El *Dasen* del departamento, después de un examen si el niño no tiene una decisión de paso reconocida (Service-public, ficha F21304, verificada el 5 de agosto de 2026).',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'regles-francaises',
      title: {
        fr: 'Ce que disent les règles françaises',
        es: 'Lo que dicen las normas francesas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En France, l’instruction est obligatoire de 3 à 16 ans. L’**instruction dans la famille** n’y est possible qu’avec une autorisation préalable du Dasen du département de résidence, demandée entre le 1er mars et le 31 mai pour l’année suivante ; des contrôles suivent (Service-public, fiche F23429, vérifiée le 30 janvier 2026).\n\nLa même fiche dit qu’un enfant qui réside en France peut être instruit dans la famille quelle que soit sa nationalité, et qu’un enfant français qui vit à l’étranger « n’est pas concerné » (F23429). Le régime français d’autorisation et de contrôle ne s’applique donc pas à une famille qui réside hors de France. Les articles du code de l’éducation que cite la fiche n’ont pas pu être relus sur Légifrance.',
            es: 'En Francia, la instrucción es obligatoria de los 3 a los 16 años. La **instruction dans la famille** (educación en casa) solo es posible allí con una autorización previa del *Dasen* (director de los servicios departamentales de Educación Nacional) del departamento de residencia, solicitada entre el 1 de marzo y el 31 de mayo para el año siguiente; luego hay controles (Service-public, ficha F23429, verificada el 30 de enero de 2026).\n\nLa misma ficha dice que un niño que reside en Francia puede recibir instrucción en familia sea cual sea su nacionalidad, y que un niño francés que vive en el extranjero «n’est pas concerné» (no está incluido) (F23429). El régimen francés de autorización y control no se aplica entonces a una familia que reside fuera de Francia. Los artículos del código de educación que cita la ficha no pudieron releerse en Légifrance.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce que cette phrase ne dit pas',
            es: 'Lo que esa frase no dice',
          },
          body: {
            fr: 'La fiche ne dit pas que l’instruction à la maison est permise dans le pays où vous vivez. Elle dit seulement que la règle française ne vous vise pas. Ce que le pays exige se demande à son ministère de l’éducation (questions plus bas).',
            es: 'La ficha no dice que la educación en casa esté permitida en el país donde usted vive. Solo dice que la norma francesa no se le aplica. Lo que exige el país se pregunta a su ministerio de educación (preguntas más abajo).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les trois voies proposées aux familles qui vivent hors de l’Espace économique européen. Source : Service-public, fiche F32800, vérifiée le 14 octobre 2026.',
            es: 'Las tres vías que se proponen a las familias que viven fuera del Espacio Económico Europeo. Fuente: Service-public, ficha F32800, verificada el 14 de octubre de 2026.',
          },
          headers: [
            { fr: 'Voie', es: 'Vía' },
            { fr: 'Ce qu’en dit la fiche', es: 'Lo que dice la ficha' },
          ],
          rows: [
            [
              {
                fr: 'Un établissement français à l’étranger',
                es: 'Un centro francés en el extranjero',
              },
              {
                fr: 'Ses frais de scolarité varient selon le pays.',
                es: 'Sus costos de escolaridad varían según el país.',
              },
            ],
            [
              {
                fr: 'Le CNED, programme complet à distance',
                es: 'El CNED, programa completo a distancia',
              },
              {
                fr: 'Proposé s’il n’y a pas d’établissement français dans le pays d’accueil.',
                es: 'Se propone si no hay un centro francés en el país de acogida.',
              },
            ],
            [
              { fr: 'Une école locale', es: 'Una escuela local' },
              {
                fr: 'Avec, si la famille le souhaite, un complément du CNED : un cours plus léger sur trois matières principales.',
                es: 'Con, si la familia lo desea, un complemento del CNED: un curso más ligero sobre tres materias principales.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les **bourses scolaires** de l’AEFE demandent que l’enfant soit français, ait au moins 3 ans, vive à l’étranger avec un parent inscrit au registre consulaire, et fréquente un établissement français reconnu ou, à défaut, une école dont au moins 50 % de l’enseignement est en français. Les ressources de la famille doivent aussi rester sous un plafond fixé chaque année (Service-public, fiche F32800). L’instruction à la maison ne figure pas parmi ces cas.',
            es: 'Las **becas escolares** de la AEFE exigen que el niño sea francés, tenga al menos 3 años, viva en el extranjero con un padre o una madre inscrito en el registro consular, y asista a un centro francés reconocido o, en su defecto, a una escuela donde al menos el 50 % de la enseñanza sea en francés. Los ingresos de la familia también deben quedar por debajo de un tope fijado cada año (Service-public, ficha F32800). La educación en casa no figura entre esos casos.',
          },
        },
      ],
    },
    {
      id: 'pays-d-accueil',
      title: {
        fr: 'Les règles du pays d’accueil : ce qui a été trouvé pour le Costa Rica',
        es: 'Las normas del país de acogida: lo que se encontró sobre Costa Rica',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour ce guide, seul le Costa Rica a été étudié, et aucune page du ministère de l’éducation publique du pays (MEP) n’a pu être ouverte. Tout ce qui suit vient de sources indirectes, dont la nature est indiquée à chaque ligne. Pour un autre pays, passez directement aux questions à poser au ministère.',
            es: 'Para esta guía solo se estudió Costa Rica, y no se pudo abrir ninguna página del Ministerio de Educación Pública (MEP). Todo lo que sigue viene de fuentes indirectas, cuya naturaleza se indica en cada fila. Para otro país, pase directamente a las preguntas para el ministerio.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Costa Rica : ce que disent les sources lues le 12 décembre 2026.',
            es: 'Costa Rica: lo que dicen las fuentes leídas el 12 de diciembre de 2026.',
          },
          headers: [
            { fr: 'Ce que dit la source', es: 'Lo que dice la fuente' },
            { fr: 'Source et nature', es: 'Fuente y naturaleza' },
          ],
          rows: [
            [
              {
                fr: 'Le service juridique du MEP écrit, le 14 mars 2019, que le ministère n’a ni document ni règlement sur l’éducation à la maison, qu’il ne reconnaît pas cette modalité, et que seul le Conseil supérieur de l’éducation peut approuver une modalité (article 81 de la Constitution).',
                es: 'La asesoría jurídica del MEP escribe, el 14 de marzo de 2019, que el ministerio no tiene ningún documento ni reglamento sobre la educación en casa, que no reconoce esa modalidad y que solo el Consejo Superior de Educación puede aprobar una modalidad (artículo 81 de la Constitución).',
              },
              {
                fr: 'Rapport de 2019 du Colypro, ordre professionnel des enseignants du pays, pages 3 et 13 à 15, qui reproduit cette lettre.',
                es: 'Informe de 2019 del Colypro, colegio profesional de docentes del país, páginas 3 y 13 a 15, que reproduce ese oficio.',
              },
            ],
            [
              {
                fr: 'L’article 78 de la Constitution rend obligatoires l’éducation préscolaire, l’éducation générale de base et l’éducation diversifiée. L’article 64 du Code de l’enfance et de l’adolescence oblige les parents à inscrire leurs enfants mineurs dans l’établissement correspondant et à exiger qu’ils y aillent régulièrement. Les écoles privées sont agréées et contrôlées par la direction de l’enseignement privé du MEP.',
                es: 'El artículo 78 de la Constitución hace obligatorias la educación preescolar, la educación general básica y la educación diversificada. El artículo 64 del Código de la Niñez y la Adolescencia obliga a los padres a matricular a sus hijos menores en el centro correspondiente y a exigir su asistencia regular. Los centros privados son acreditados y supervisados por la Dirección de Educación Privada del MEP.',
              },
              {
                fr: 'Même rapport du Colypro (2019), qui cite ces textes.',
                es: 'El mismo informe del Colypro (2019), que cita esos textos.',
              },
            ],
            [
              {
                fr: 'Aucune règle ne reconnaît l’éducation à la maison comme équivalente à la scolarité ordinaire ; des projets de loi ont été déposés, aucun n’est devenu loi. Le MEP ne reconnaît pas les études faites à la maison, par correspondance ou dans un cadre sans équivalent dans le système du pays. Conséquences possibles : un passage compliqué vers une école reconnue, des bulletins sans valeur officielle. Voies citées : des procédures ou examens d’équivalence, le Bachillerato por madurez (dès 18 ans), l’Educación Diversificada a Distancia (dès 16 ans, après la 9e année).',
                es: 'Ninguna norma reconoce la educación en casa como equivalente a la escolaridad regular; se han presentado proyectos de ley, pero ninguno se convirtió en ley. El MEP no reconoce los estudios hechos en casa, por correspondencia o en un marco sin equivalente en el sistema del país. Consecuencias posibles: un traslado complicado a una escuela reconocida, boletines sin validez oficial. Vías mencionadas: procedimientos o exámenes de equiparación, el Bachillerato por madurez (desde los 18 años), la Educación Diversificada a Distancia (desde los 16 años, después de noveno año).',
              },
              {
                fr: 'Article d’un cabinet d’avocats du pays, 6 novembre 2026. Ce n’est pas un texte officiel.',
                es: 'Artículo de un bufete de abogados del país, 6 de noviembre de 2026. No es un texto oficial.',
              },
            ],
            [
              {
                fr: 'L’éducation à la maison n’est pas reconnue. Tous les mineurs, costariciens ou étrangers, doivent fréquenter un établissement autorisé par le MEP, public ou privé.',
                es: 'La educación en casa no está reconocida. Todos los menores, costarricenses o extranjeros, deben asistir a un centro autorizado por el MEP, público o privado.',
              },
              {
                fr: 'Page d’une organisation de défense de l’instruction à domicile, 6 décembre 2024. Ce n’est pas une source officielle.',
                es: 'Página de una organización de defensa de la educación en casa, 6 de diciembre de 2024. No es una fuente oficial.',
              },
            ],
            [
              {
                fr: 'Le pays compte un seul établissement français homologué par le ministère français de l’Éducation nationale, conventionné avec l’AEFE.',
                es: 'El país tiene un solo centro francés homologado por el Ministerio de Educación Nacional francés, que tiene convenio con la AEFE.',
              },
              {
                fr: 'France Diplomatie, page mise à jour le 22 octobre 2026. Ce statut n’a pas été confirmé sur une page de l’AEFE.',
                es: 'France Diplomatie, página actualizada el 22 de octubre de 2026. Ese estatus no se confirmó en una página de la AEFE.',
              },
            ],
            [
              {
                fr: 'Un centre d’examen fait passer le DELF et le DALF, des diplômes de français langue étrangère : 1 193 inscriptions en 2025, dont 640 au DELF junior et 308 au DELF Prim.',
                es: 'Un centro de examen aplica el DELF y el DALF, diplomas de francés como lengua extranjera: 1193 inscripciones en 2025, de las cuales 640 en el DELF junior y 308 en el DELF Prim.',
              },
              {
                fr: 'France Éducation international, fiche mise à jour le 22 mai 2026.',
                es: 'France Éducation international, ficha actualizada el 22 de mayo de 2026.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce que nous n’avons pas trouvé',
            es: 'Lo que no encontramos',
          },
          body: {
            fr: 'Nous n’avons trouvé aucune source sur ce que font en pratique les familles étrangères qui instruisent leurs enfants à la maison, sur une tolérance éventuelle du ministère, sur un examen de validation pour le primaire ou sur les sanctions possibles. L’état actuel des projets de loi n’est pas connu.\n\nPosez ces questions au MEP (direction de l’enseignement privé, ou DGEC) ou à un avocat du pays spécialisé en droit de l’éducation, et au consulat de France.',
            es: 'No encontramos ninguna fuente sobre lo que hacen en la práctica las familias extranjeras que educan a sus hijos en casa, sobre una posible tolerancia del ministerio, sobre un examen de validación para la primaria o sobre las sanciones posibles. No se conoce el estado actual de los proyectos de ley.\n\nHaga esas preguntas al MEP (Dirección de Educación Privada, o la DGEC) o a un abogado del país especializado en derecho educativo, y al consulado de Francia.',
          },
        },
      ],
    },
    {
      id: 'reseau-et-cned',
      title: {
        fr: 'Le réseau français à l’étranger et le CNED',
        es: 'La red francesa en el extranjero y el CNED',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les établissements du réseau de l’**AEFE** (Agence pour l’enseignement français à l’étranger) gèrent chacun leurs inscriptions, avec leur procédure et leur calendrier. Pour un enfant qui ne vient pas d’une école française, beaucoup organisent un test de niveau ou d’admission (AEFE, « Comment s’inscrire ? », 6 avril 2023). La décision de passage d’un établissement français à l’étranger vaut ensuite dans les écoles publiques et sous contrat en France (Service-public, fiche F21304).\n\nLe **CNED** (Centre national d’enseignement à distance) est l’opérateur public d’enseignement à distance. Pour les élèves qui vivent hors de France, il propose la classe complète, en inscription réglementée ou libre, des cours à la carte et une scolarité complémentaire internationale (CNED, 4 novembre 2026). Les tarifs ne figurent pas sur les pages lues.',
            es: 'Los centros de la red de la **AEFE** (*Agence pour l’enseignement français à l’étranger*, la agencia de la enseñanza francesa en el extranjero) gestionan cada uno sus inscripciones, con su procedimiento y su calendario. Para un niño que no viene de una escuela francesa, muchos organizan una prueba de nivel o de admisión (AEFE, «Comment s’inscrire ?», 6 de abril de 2023). La decisión de paso de un centro francés en el extranjero vale luego en las escuelas públicas y con contrato en Francia (Service-public, ficha F21304).\n\nEl **CNED** (*Centre national d’enseignement à distance*) es el operador público francés de enseñanza a distancia. Para los alumnos que viven fuera de Francia, propone la *classe complète* (año completo), con inscripción reglamentada o libre, *cours à la carte* (materias sueltas) y una *scolarité complémentaire internationale* (escolaridad complementaria internacional) (CNED, 4 de noviembre de 2026). Las páginas leídas no incluyen las tarifas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les formules du CNED à l’international. Sources : CNED, pages du 4 novembre 2026 et du 1er juin 2026, et page d’inscription à la scolarité complémentaire (2026).',
            es: 'Las fórmulas del CNED a nivel internacional. Fuentes: CNED, páginas del 4 de noviembre de 2026 y del 1 de junio de 2026, y página de inscripción a la escolaridad complementaria (2026).',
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
                fr: 'Avis favorable du conseiller culturel de l’ambassade pour une première inscription et pour l’entrée dans certaines classes, dont la 6e. L’année précédente passée dans le système français (école publique ou sous contrat, établissement homologué ou CNED réglementé), avec un avis d’orientation et les bulletins. Pensée pour les familles sans établissement homologué près de chez elles.',
                es: 'Dictamen favorable del consejero cultural de la embajada para una primera inscripción y para el ingreso a ciertos grados, entre ellos 6e. Haber cursado el año anterior en el sistema francés (escuela pública o con contrato, centro homologado o CNED reglamentado), con un dictamen de orientación y los boletines. Pensada para las familias sin un centro homologado cerca de su casa.',
              },
              {
                fr: 'Certificat de scolarité, bulletins, avis d’orientation en fin d’année, statut de candidat scolaire aux examens. Les familles françaises peuvent demander une bourse.',
                es: 'Certificado de escolaridad, boletines, dictamen de orientación al final del año, condición de candidato escolar en los exámenes. Las familias francesas pueden solicitar una beca.',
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
            [
              { fr: 'Cours à la carte', es: '*Cours à la carte*' },
              {
                fr: 'Une matière ou plus. En libre, sans autorisation ; en réglementé, pour un élève de collège ou de lycée d’un établissement homologué, avec l’accord du chef d’établissement.',
                es: 'Una materia o más. En modalidad libre, sin autorización; en modalidad reglamentada, para un alumno de *collège* o de *lycée* de un centro homologado, con el acuerdo del director del centro.',
              },
              {
                fr: 'En libre, un relevé de notes envoyé à la fin de la formation. En réglementé, le relevé est intégré au dossier de l’établissement et compte pour son avis d’orientation.',
                es: 'En modalidad libre, un registro de notas que se envía al final del curso. En modalidad reglamentada, el registro se integra al expediente del centro y cuenta para su dictamen de orientación.',
              },
            ],
            [
              {
                fr: 'Scolarité complémentaire internationale',
                es: '*Scolarité complémentaire internationale*',
              },
              {
                fr: 'L’enfant fréquente une école locale non française.',
                es: 'El niño asiste a una escuela local no francesa.',
              },
              {
                fr: 'Trois matières sur une année : français, mathématiques, histoire-géographie et EMC, en CM1-CM2 comme au collège. Une attestation de suivi en primaire si au moins 75 % des devoirs de chaque matière sont rendus. Sur demande, le conseiller culturel peut attester un niveau équivalent au système français. Aucune décision de passage n’est mentionnée.',
                es: 'Tres materias durante un año: francés, matemáticas, historia-geografía y EMC, tanto en CM1-CM2 como en el *collège*. Una constancia de seguimiento en primaria si se entrega al menos el 75 % de las tareas de cada materia. A pedido, el consejero cultural puede certificar un nivel equivalente al sistema francés. No se menciona ninguna decisión de paso.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce cours ne donne aucun statut scolaire',
            es: 'Este curso no da ningún estatus escolar',
          },
          body: {
            fr: 'Ce cours est gratuit et indépendant. Il ne délivre ni certificat de scolarité, ni bulletin officiel, ni décision de passage, et il ne remplace aucune des voies ci-dessus. Il peut accompagner l’une d’elles.',
            es: 'Este curso es gratuito e independiente. No entrega certificado de escolaridad, ni boletín oficial, ni decisión de paso, y no sustituye ninguna de las vías anteriores. Puede acompañar a cualquiera de ellas.',
          },
        },
      ],
    },
    {
      id: 'retour-en-france',
      title: {
        fr: 'Si l’enfant entre un jour dans une école en France',
        es: 'Si el niño entra algún día a una escuela en Francia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À l’école élémentaire, par exemple pendant le CM2, la famille d’un enfant instruit à la maison ou venu d’une école non française l’inscrit à la mairie. L’enfant peut aller en classe tout de suite, et l’équipe de l’école l’évalue pour décider de sa classe. La décision d’un établissement français à l’étranger, ou l’avis de passage du CNED, vaut dans les écoles publiques et sous contrat (Service-public, fiche F1866, vérifiée le 19 juin 2026).\n\nAu collège, un enfant instruit à la maison ou venu d’une école non française passe un examen dont le Dasen fixe le contenu. Un élève qui vient d’un établissement français à l’étranger ou du CNED est traité comme s’il changeait d’adresse (Service-public, fiche F21304). La classe libre du CNED ne donne pas de décision de passage (CNED, 4 novembre 2026) : pour cet élève, demandez à la DSDEN ce qui s’applique. Le fait que les parents habitent à l’étranger ne peut pas être une cause de refus d’inscription. L’enfant est inscrit dans une commune où la famille a une résidence, ou dans celle du domicile de la personne qui le garde (Service-public, fiche F2322, vérifiée le 20 mars 2026).',
            es: 'En la primaria, por ejemplo durante CM2, la familia de un niño instruido en casa o que viene de una escuela no francesa lo inscribe en la *mairie* (alcaldía). El niño puede ir a clase de inmediato, y el equipo de la escuela lo evalúa para decidir su grado. La decisión de un centro francés en el extranjero, o el dictamen de paso del CNED, vale en las escuelas públicas y con contrato (Service-public, ficha F1866, verificada el 19 de junio de 2026).\n\nEn el *collège*, un niño instruido en casa o que viene de una escuela no francesa presenta un examen cuyo contenido fija el *Dasen*. Un alumno que viene de un centro francés en el extranjero o del CNED se trata como si cambiara de domicilio (Service-public, ficha F21304). La *classe libre* del CNED no da una decisión de paso (CNED, 4 de noviembre de 2026): para ese alumno, pregunte a la DSDEN qué se aplica. Que los padres vivan en el extranjero no puede ser un motivo para negar la inscripción. El niño se inscribe en una comuna donde la familia tiene una residencia, o en la del domicilio de la persona que lo cuida (Service-public, ficha F2322, verificada el 20 de marzo de 2026).',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Un dossier qui suit l’enfant',
            es: 'Una carpeta que acompaña al niño',
          },
          body: {
            fr: 'Une équipe qui évalue l’enfant regarde ce qu’il sait faire. Un dossier daté de ses travaux (dictées, textes, problèmes, livres lus) lui donne de quoi s’appuyer. Le guide « Entrer en sixième » détaille les démarches pour le collège.',
            es: 'Un equipo que evalúa al niño mira lo que sabe hacer. Una carpeta con fechas de sus trabajos (dictados, textos, problemas, libros leídos) le da en qué apoyarse. La guía «Entrar a sixième» explica en detalle los trámites para el *collège*.',
          },
        },
      ],
    },
    {
      id: 'questions-au-consulat',
      title: {
        fr: 'Les questions à poser au consulat et à l’ambassade de France',
        es: 'Las preguntas para el consulado y la embajada de Francia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le conseiller culturel de l’ambassade intervient pour le CNED : son avis est demandé pour la classe réglementée (CNED, 1er juin 2026), et il peut attester un niveau pour la scolarité complémentaire (CNED, page d’inscription, 2026). Écrivez, notez la date de chaque envoi et gardez les réponses.',
            es: 'El consejero cultural de la embajada interviene para el CNED: se pide su dictamen para la *classe réglementée* (CNED, 1 de junio de 2026), y puede certificar un nivel para la escolaridad complementaria (CNED, página de inscripción, 2026). Escriba, anote la fecha de cada envío y guarde las respuestas.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: '« Notre famille est-elle bien inscrite au registre consulaire ? » C’est une condition des bourses scolaires de l’AEFE (Service-public, fiche F32800).',
              es: '«¿Nuestra familia está inscrita en el registro consular?» Es una condición de las becas escolares de la AEFE (Service-public, ficha F32800).',
            },
            {
              fr: '« D’après la fiche F23429, la règle française sur l’instruction dans la famille ne concerne pas un enfant français qui vit à l’étranger. Le confirmez-vous pour notre situation ? »',
              es: '«Según la ficha F23429, la norma francesa sobre la instrucción en familia no se aplica a un niño francés que vive en el extranjero. ¿Lo confirma para nuestra situación?»',
            },
            {
              fr: '« Que savez-vous des règles du pays sur l’instruction à la maison pour un enfant français qui y réside ? »',
              es: '«¿Qué sabe de las normas del país sobre la educación en casa para un niño francés que reside aquí?»',
            },
            {
              fr: '« Quel établissement homologué existe près de chez nous, et comment y inscrire un enfant qui vient de l’instruction en famille ? »',
              es: '«¿Qué centro homologado existe cerca de nuestra casa, y cómo se inscribe allí a un niño que viene de la instrucción en familia?»',
            },
            {
              fr: 'Au conseiller culturel : « Donnez-vous un avis pour une inscription au CNED en classe complète réglementée, en particulier pour l’entrée en 6e ? À quelles conditions ? »',
              es: 'Al consejero cultural: «¿Da usted un dictamen para una inscripción en el CNED en *classe complète réglementée*, en particular para el ingreso a 6e? ¿Con qué condiciones?»',
            },
            {
              fr: 'Au conseiller culturel : « Si l’enfant fréquente une école locale et suit la scolarité complémentaire du CNED, pouvez-vous attester son niveau par rapport au système français ? »',
              es: 'Al consejero cultural: «Si el niño asiste a una escuela local y sigue la escolaridad complementaria del CNED, ¿puede certificar su nivel con respecto al sistema francés?»',
            },
          ],
        },
      ],
    },
    {
      id: 'questions-au-ministere',
      title: {
        fr: 'Les questions à poser au ministère de l’éducation du pays',
        es: 'Las preguntas para el ministerio de educación del país',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au Costa Rica, adressez-vous au ministère de l’éducation publique (MEP), à sa direction de l’enseignement privé ou à la DGEC ; un avocat du pays spécialisé en droit de l’éducation peut aussi vous répondre. Dans un autre pays, cherchez le service du ministère chargé des écoles privées. Demandez une réponse écrite.',
            es: 'En Costa Rica, diríjase al Ministerio de Educación Pública (MEP), a su Dirección de Educación Privada o a la DGEC; un abogado del país especializado en derecho educativo también puede responderle. En otro país, busque la oficina del ministerio encargada de los centros privados. Pida una respuesta por escrito.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: '« Un enfant étranger qui réside dans le pays doit-il être inscrit dans un établissement autorisé par le ministère ? Existe-t-il un cas prévu pour un enfant qui suit à distance l’enseignement de son pays d’origine ? »',
              es: '«¿Un niño extranjero que reside en el país debe estar matriculado en un centro autorizado por el ministerio? ¿Existe algún caso previsto para un niño que sigue a distancia la enseñanza de su país de origen?»',
            },
            {
              fr: '« L’école que nous envisageons est-elle reconnue par le ministère ? » Un cabinet d’avocats du pays rappelle, en novembre 2026, que toutes les écoles privées ne sont pas reconnues.',
              es: '«¿La escuela que estamos considerando está reconocida por el ministerio?» Un bufete de abogados del país recuerda, en noviembre de 2026, que no todos los centros privados están reconocidos.',
            },
            {
              fr: '« Si l’enfant entre plus tard dans une école du pays, comment fait-on reconnaître ses études faites à distance ou à la maison ? Existe-t-il un examen pour le primaire ? »',
              es: '«Si el niño entra más adelante a una escuela del país, ¿cómo se reconocen sus estudios hechos a distancia o en casa? ¿Existe un examen para la primaria?»',
            },
            {
              fr: '« Où en sont les projets de loi sur l’éducation à la maison ? »',
              es: '«¿En qué estado están los proyectos de ley sobre la educación en casa?»',
            },
            {
              fr: '« Que risque une famille dont l’enfant n’est inscrit dans aucun établissement du pays ? »',
              es: '«¿Qué riesgo corre una familia cuyo hijo no está matriculado en ningún centro del país?»',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Garder les réponses ensemble',
            es: 'Guardar las respuestas juntas',
          },
          body: {
            fr: 'Classez les réponses écrites du consulat et du ministère avec le dossier de l’enfant. Elles serviront si votre situation change ou si l’enfant entre dans un établissement.',
            es: 'Archive las respuestas escritas del consulado y del ministerio junto con la carpeta del niño. Servirán si su situación cambia o si el niño entra a un centro educativo.',
          },
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Notez votre situation en une ligne : pays de résidence, inscription consulaire, cadre actuel de la scolarité de l’enfant.',
      es: 'Anote su situación en una línea: país de residencia, inscripción consular, marco actual de la escolaridad del niño.',
    },
    {
      fr: 'Envoyez au consulat les questions de ce guide qui vous concernent.',
      es: 'Envíe al consulado las preguntas de esta guía que le corresponden.',
    },
    {
      fr: 'Écrivez au ministère de l’éducation du pays, ou consultez un avocat spécialisé, et gardez la réponse.',
      es: 'Escriba al ministerio de educación del país, o consulte a un abogado especializado, y guarde la respuesta.',
    },
    {
      fr: 'Si une 6e au CNED réglementé ou dans un établissement français est envisagée, écrivez dès cette année au conseiller culturel ou à l’établissement.',
      es: 'Si se considera una 6e en el CNED reglamentado o en un centro francés, escriba desde este año al consejero cultural o al centro.',
    },
    {
      fr: 'Rangez les réponses et le dossier daté des travaux de l’enfant au même endroit.',
      es: 'Guarde las respuestas y la carpeta con fechas de los trabajos del niño en el mismo lugar.',
    },
  ],
}
