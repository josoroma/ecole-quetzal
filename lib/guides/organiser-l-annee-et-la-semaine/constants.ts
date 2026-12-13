import type { Guide } from '@/lib/guides/schema'

export const GUIDE_ORGANISER_L_ANNEE_ET_LA_SEMAINE: Guide = {
  slug: 'organiser-l-annee-et-la-semaine',
  title: {
    fr: 'Organiser l’année et la semaine',
    es: 'Organizar el año y la semana',
  },
  summary: {
    fr: 'L’année scolaire française en 36 semaines, les horaires de l’école et ce qu’ils deviennent à la maison, la durée d’une séance, une semaine type et ce que l’on fait d’une semaine perdue.',
    es: 'El año escolar francés en 36 semanas, los horarios de la escuela y lo que significan en casa, la duración de una sesión, una semana tipo y qué hacer con una semana perdida.',
  },
  minutes: 8,
  reviewed: '2026-12-13',
  sources: [
    'eurydice-organisation-primaire-2023',
    'eurydice-horaires-primaire-2026',
    'note-service-grammaire-2018',
    'oms-activite-2020',
    'enfants-ecrans-2024',
    'aap-medias-2016',
    'rosenshine-2012',
    'eef-parents-2018',
    'csen-passeur-2022',
    'ryan-deci-2000',
    'cepeda-2006',
  ],
  sections: [
    {
      id: 'annee',
      title: {
        fr: 'Trente-six semaines, en cinq périodes',
        es: 'Treinta y seis semanas, en cinco períodos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En France, l’année scolaire compte au moins 36 semaines de classe, réparties en cinq périodes de travail que séparent quatre périodes de vacances. C’est ce que décrit Eurydice, le réseau de la Commission européenne sur les systèmes scolaires. « Mon plan de travail » reprend ces 36 semaines.\n\nUne année civile a 52 semaines. Il en reste donc 16 pour les vacances, les fêtes, les voyages et les jours de maladie. Cette marge sert à absorber les semaines perdues.',
            es: 'En Francia, el año escolar tiene al menos 36 semanas de clase, repartidas en cinco períodos de trabajo separados por cuatro períodos de vacaciones. Así lo describe Eurydice, la red de la Comisión Europea sobre los sistemas escolares. «Mi plan de trabajo» retoma esas 36 semanas.\n\nUn año tiene 52 semanas. Quedan entonces 16 para las vacaciones, las fiestas, los viajes y los días de enfermedad. Ese margen sirve para absorber las semanas perdidas.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le cours ne vous impose pas le calendrier français, qui commence en septembre. Si l’école du pays où vous vivez commence en février ou en mars, vous pouvez poser les 36 semaines sur ce calendrier : l’enfant travaille et se repose alors en même temps que ses voisins. S’il doit rejoindre une école française à une rentrée de septembre, comptez à rebours depuis cette date pour savoir quelle classe terminer avant.\n\nPour poser l’année sur votre calendrier :',
            es: 'El curso no le impone el calendario francés, que empieza en septiembre. Si la escuela del país donde usted vive empieza en febrero o en marzo, puede colocar las 36 semanas sobre ese calendario: así el niño trabaja y descansa al mismo tiempo que sus vecinos. Si debe entrar a una escuela francesa en un mes de septiembre, cuente hacia atrás desde esa fecha para saber qué grado terminar antes.\n\nPara colocar el año en su calendario:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Choisissez la semaine de départ et la semaine où l’année doit être finie.',
              es: 'Elija la semana de inicio y la semana en que el año debe quedar terminado.',
            },
            {
              fr: 'Barrez les semaines où vous savez déjà que l’enfant ne travaillera pas : fêtes, voyages, récolte, visites de la famille.',
              es: 'Tache las semanas en que ya sabe que el niño no va a trabajar: fiestas, viajes, cosecha, visitas de la familia.',
            },
            {
              fr: 'Comptez les semaines qui restent. S’il y en a plus de 36, vous avez de la marge. S’il y en a moins, reculez la date de fin plutôt que d’allonger les journées.',
              es: 'Cuente las semanas que quedan. Si hay más de 36, tiene margen. Si hay menos, atrase la fecha final en lugar de alargar los días.',
            },
            {
              fr: 'Coupez l’année en cinq périodes d’environ sept semaines, par exemple 7, 7, 7, 7 et 8, avec une pause entre deux périodes.',
              es: 'Divida el año en cinco períodos de unas siete semanas, por ejemplo 7, 7, 7, 7 y 8, con una pausa entre un período y otro.',
            },
          ],
        },
      ],
    },
    {
      id: 'horaires',
      title: {
        fr: 'Les horaires de l’école française et ce qu’ils deviennent à la maison',
        es: 'Los horarios de la escuela francesa y lo que significan en casa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À l’école primaire française, la semaine de classe dure au plus 24 heures, la journée au plus 5 h 30 et la demi-journée au plus 3 h 30. Pour le CM1 et le CM2, Eurydice rapporte la répartition suivante, qu’il attribue à l’arrêté du 9 novembre 2015. Nous n’avons pas pu ouvrir l’arrêté lui-même.',
            es: 'En la escuela primaria francesa, la semana de clase dura como máximo 24 horas, el día como máximo 5 h 30 y la media jornada como máximo 3 h 30. Para *CM1* y *CM2* (los dos últimos años de primaria), Eurydice da el reparto siguiente, que atribuye a una orden ministerial (*arrêté*) del 9 de noviembre de 2015. No pudimos abrir la orden misma.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Horaires hebdomadaires du CM1 et du CM2 : 24 heures par semaine, 864 heures par an. Source : Eurydice, page mise à jour le 27 février 2026.',
            es: 'Horarios semanales de CM1 y CM2: 24 horas por semana, 864 horas por año. Fuente: Eurydice, página actualizada el 27 de febrero de 2026.',
          },
          headers: [
            { fr: 'Enseignement', es: 'Enseñanza' },
            { fr: 'Par semaine', es: 'Por semana' },
          ],
          rows: [
            [{ fr: 'Français', es: 'Francés' }, '8 h'],
            [{ fr: 'Mathématiques', es: 'Matemáticas' }, '5 h'],
            [
              {
                fr: 'Éducation physique et sportive',
                es: 'Educación física y deportiva',
              },
              '3 h',
            ],
            [
              {
                fr: 'Histoire-géographie, enseignement moral et civique',
                es: 'Historia-geografía, educación moral y cívica',
              },
              '2 h 30',
            ],
            [
              { fr: 'Sciences et technologie', es: 'Ciencias y tecnología' },
              '2 h',
            ],
            [
              { fr: 'Enseignements artistiques', es: 'Enseñanzas artísticas' },
              '2 h',
            ],
            [
              {
                fr: 'Langue vivante (étrangère ou régionale)',
                es: 'Lengua viva (extranjera o regional)',
              },
              '1 h 30',
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans les 8 heures de français, une note de service du ministère (2018) demande au moins 3 heures d’étude de la langue : grammaire, vocabulaire, orthographe. En sixième, selon la même note, le français occupe 4 h 30 par semaine, dont au moins 1 h 30 d’étude de la langue. Ce guide ne reprend pas la grille complète de sixième.\n\nCes 24 heures sont un plafond fixé pour une classe. Elles comprennent le sport, les arts et les récréations, d’environ 15 minutes à l’école élémentaire (Eurydice, 27 février 2026). Nous ne les prenons pas pour une cible à la maison. Les proportions, elles, se transposent : le français occupe un tiers du temps et les mathématiques un cinquième.',
            es: 'Dentro de las 8 horas de francés, una nota de servicio del ministerio (2018) pide al menos 3 horas de estudio de la lengua: gramática, vocabulario, ortografía. En *sixième* (primer año de secundaria), según la misma nota, el francés ocupa 4 h 30 por semana, de las cuales al menos 1 h 30 son de estudio de la lengua. Esta guía no reproduce el horario completo de *sixième*.\n\nEsas 24 horas son un tope fijado para una clase. Incluyen el deporte, las artes y los recreos, de unos 15 minutos en la primaria (Eurydice, 27 de febrero de 2026). No las tomamos como una meta para la casa. Las proporciones, en cambio, sí se pueden trasladar: el francés ocupa un tercio del tiempo y las matemáticas, una quinta parte.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Notre calcul : les proportions de l’horaire officiel, sans le sport ni les arts, appliquées à 5, 10 et 15 heures de travail par semaine.',
            es: 'Nuestro cálculo: las proporciones del horario oficial, sin el deporte ni las artes, aplicadas a 5, 10 y 15 horas de trabajo por semana.',
          },
          headers: [
            { fr: 'Matière', es: 'Materia' },
            { fr: '5 h par semaine', es: '5 h por semana' },
            { fr: '10 h par semaine', es: '10 h por semana' },
            { fr: '15 h par semaine', es: '15 h por semana' },
          ],
          rows: [
            [{ fr: 'Français', es: 'Francés' }, '2 h 05', '4 h 15', '6 h 20'],
            [
              { fr: 'Mathématiques', es: 'Matemáticas' },
              '1 h 20',
              '2 h 40',
              '3 h 55',
            ],
            [
              {
                fr: 'Histoire-géographie, EMC',
                es: 'Historia-geografía, educación cívica',
              },
              '40 min',
              '1 h 20',
              '2 h',
            ],
            [{ fr: 'Sciences', es: 'Ciencias' }, '30 min', '1 h', '1 h 35'],
            [{ fr: 'Anglais', es: 'Inglés' }, '25 min', '45 min', '1 h 10'],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Cinq heures par semaine font une heure par jour sur cinq jours, ce qui peut s’ajouter à l’école du pays. Dix ou quinze heures font deux ou trois heures par jour, pour un enfant qui étudie surtout à la maison. Ce que la loi du pays demande pour la scolarité d’un enfant est une autre question, à poser aux autorités scolaires de ce pays.\n\nLe sport et les arts ne passent pas par l’écran, mais ils font partie de la semaine : l’école française leur donne 5 heures sur 24. L’Organisation mondiale de la santé recommande aux enfants et aux adolescents au moins 60 minutes par jour en moyenne d’activité physique d’intensité modérée à soutenue.',
            es: 'Cinco horas por semana son una hora por día durante cinco días, lo que puede sumarse a la escuela del país. Diez o quince horas son dos o tres horas por día, para un niño que estudia sobre todo en casa. Lo que la ley del país pide para la escolaridad de un niño es otra pregunta, que se hace a las autoridades educativas de ese país.\n\nEl deporte y las artes no pasan por la pantalla, pero forman parte de la semana: la escuela francesa les da 5 horas de 24. La Organización Mundial de la Salud recomienda a los niños y adolescentes al menos 60 minutos diarios en promedio de actividad física de intensidad moderada a vigorosa.',
          },
        },
      ],
    },
    {
      id: 'duree-des-seances',
      title: {
        fr: 'La durée d’une séance',
        es: 'La duración de una sesión',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Aucune des sources lues pour ce guide ne donne de durée idéale pour le travail d’un enfant de dix ou douze ans. Deux textes sur les écrans vont dans le même sens, sans compter en minutes. Le rapport de la commission d’experts « Enfants et écrans » (2024), dont nous avons lu la synthèse, vise après six ans une exposition modérée et contrôlée, qui garde sa place parmi des activités variées. L’Académie américaine de pédiatrie (2016) estime que les preuves ne justifient pas une limite unique et propose à chaque famille d’écrire ses propres règles.\n\nLe découpage ci-dessous est un choix pratique de ce cours et non un résultat de recherche. Ajustez-le en regardant l’enfant.',
            es: 'Ninguna de las fuentes leídas para esta guía da una duración ideal para el trabajo de un niño de diez o doce años. Dos textos sobre las pantallas van en la misma dirección, sin contar en minutos. El informe de la comisión de expertos «Enfants et écrans» (Francia, 2024), del que leímos la síntesis, busca después de los seis años una exposición moderada y controlada, que tenga su lugar entre actividades variadas. La Academia Estadounidense de Pediatría (2016) considera que las pruebas no justifican un límite único y propone que cada familia escriba sus propias reglas.\n\nLa división que sigue es una decisión práctica de este curso y no un resultado de investigación. Ajústela observando al niño.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Une séance porte sur une seule matière et dure 20 à 30 minutes.',
              es: 'Una sesión trata una sola materia y dura de 20 a 30 minutos.',
            },
            {
              fr: 'Elle commence par cinq minutes de révision : les cartes du jour ou une manche de calcul mental. Rosenshine (2012) rapporte que les enseignants efficaces ouvraient leur cours par 5 à 8 minutes de révision.',
              es: 'Empieza con cinco minutos de repaso: las tarjetas del día o una ronda de cálculo mental. Rosenshine (2012) cuenta que los docentes eficaces abrían su clase con 5 a 8 minutos de repaso.',
            },
            {
              fr: 'Entre deux séances, l’enfant se lève, boit et bouge une dizaine de minutes.',
              es: 'Entre dos sesiones, el niño se levanta, toma agua y se mueve unos diez minutos.',
            },
            {
              fr: 'Une heure par jour, ce sont deux séances. Deux heures, ce sont trois séances à l’écran et une demi-heure sur papier ou à voix haute : lecture, copie, dictée entre vous.',
              es: 'Una hora por día son dos sesiones. Dos horas son tres sesiones frente a la pantalla y media hora en papel o en voz alta: lectura, copia, dictado entre ustedes.',
            },
          ],
        },
      ],
    },
    {
      id: 'lieu-et-heure',
      title: {
        fr: 'Un lieu et une heure fixes',
        es: 'Un lugar y una hora fijos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le guide de l’Education Endowment Foundation (2018) conseille d’aider les familles à installer une routine régulière et de bonnes habitudes de travail. Le Conseil scientifique de l’éducation nationale (CSEN) compte la réduction des distractions parmi les moyens de soutenir l’attention. À la maison, cela se traduit par quelques décisions prises une fois.',
            es: 'La guía de la Education Endowment Foundation (2018) aconseja ayudar a las familias a instalar una rutina regular y buenos hábitos de trabajo. El CSEN, el consejo científico del ministerio francés de educación, cuenta la reducción de las distracciones entre los medios para sostener la atención. En casa, eso se traduce en unas pocas decisiones que se toman una sola vez.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'La même heure chaque jour, choisie avec l’enfant. Ryan et Deci (2000) comptent l’autonomie parmi les trois besoins qui soutiennent la motivation : un horaire décidé ensemble lui laisse une part de choix.',
              es: 'La misma hora cada día, elegida con el niño. Ryan y Deci (2000) cuentan la autonomía entre las tres necesidades que sostienen la motivación: un horario decidido juntos le deja una parte de elección.',
            },
            {
              fr: 'La même place : une table, une chaise, assez de lumière. Un coin de la table de la cuisine convient s’il est libre à cette heure-là.',
              es: 'El mismo lugar: una mesa, una silla y suficiente luz. Una esquina de la mesa de la cocina sirve si está libre a esa hora.',
            },
            {
              fr: 'Sur l’appareil, les notifications coupées et un seul onglet ouvert. Si c’est votre téléphone, mettez-le en mode « ne pas déranger » le temps de la séance.',
              es: 'En el aparato, las notificaciones apagadas y una sola pestaña abierta. Si es su celular, póngalo en modo «no molestar» mientras dura la sesión.',
            },
            {
              fr: 'À portée de main : un cahier, un crayon, de l’eau.',
              es: 'A mano: un cuaderno, un lápiz y agua.',
            },
            {
              fr: 'Une séance placée loin du coucher. La synthèse du rapport « Enfants et écrans » cite le sommeil parmi les risques des écrans, et le CSEN demande de veiller au sommeil des élèves.',
              es: 'Una sesión lejos de la hora de dormir. La síntesis del informe «Enfants et écrans» cita el sueño entre los riesgos de las pantallas, y el CSEN pide cuidar el sueño de los alumnos.',
            },
          ],
        },
      ],
    },
    {
      id: 'semaine-type',
      title: {
        fr: 'Une semaine type, à adapter',
        es: 'Una semana tipo, para adaptar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Cet exemple compte une heure par jour, cinq jours par semaine. Chaque séance commence par les révisions du jour ou une manche de calcul mental.',
            es: 'Este ejemplo cuenta una hora por día, cinco días por semana. Cada sesión empieza con los repasos del día o con una ronda de cálculo mental.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Une semaine d’une heure par jour. Déplacez les matières selon ce que propose le plan de travail.',
            es: 'Una semana de una hora por día. Mueva las materias según lo que proponga el plan de trabajo.',
          },
          headers: [
            { fr: 'Jour', es: 'Día' },
            { fr: 'Première séance', es: 'Primera sesión' },
            { fr: 'Deuxième séance', es: 'Segunda sesión' },
            { fr: 'Sans écran', es: 'Sin pantalla' },
          ],
          rows: [
            [
              { fr: 'Lundi', es: 'Lunes' },
              {
                fr: 'Mathématiques : leçon nouvelle',
                es: 'Matemáticas: lección nueva',
              },
              { fr: 'Français : leçon nouvelle', es: 'Francés: lección nueva' },
              { fr: 'Lecture à voix haute', es: 'Lectura en voz alta' },
            ],
            [
              { fr: 'Mardi', es: 'Martes' },
              {
                fr: 'Français : dictée, puis exercices',
                es: 'Francés: dictado y después ejercicios',
              },
              { fr: 'Histoire-géographie', es: 'Historia-geografía' },
              { fr: 'Lecture silencieuse', es: 'Lectura silenciosa' },
            ],
            [
              { fr: 'Mercredi', es: 'Miércoles' },
              {
                fr: 'Mathématiques : exercices et laboratoire',
                es: 'Matemáticas: ejercicios y laboratorio',
              },
              { fr: 'Anglais', es: 'Inglés' },
              {
                fr: 'Quelques lignes dans un cahier',
                es: 'Unas líneas en un cuaderno',
              },
            ],
            [
              { fr: 'Jeudi', es: 'Jueves' },
              {
                fr: 'Français : atelier d’écriture',
                es: 'Francés: taller de escritura',
              },
              { fr: 'Sciences', es: 'Ciencias' },
              { fr: 'Lecture à voix haute', es: 'Lectura en voz alta' },
            ],
            [
              { fr: 'Vendredi', es: 'Viernes' },
              {
                fr: 'Mathématiques : quiz ou évaluation',
                es: 'Matemáticas: quiz o evaluación',
              },
              {
                fr: 'Français : dictée, puis point sur le plan',
                es: 'Francés: dictado y después revisión del plan',
              },
              { fr: 'Lecture silencieuse', es: 'Lectura silenciosa' },
            ],
            [
              { fr: 'Samedi ou dimanche', es: 'Sábado o domingo' },
              {
                fr: 'Une expérience, si un adulte est libre',
                es: 'Un experimento, si hay un adulto libre',
              },
              { fr: 'Repos', es: 'Descanso' },
              { fr: 'Sport, jeu, dehors', es: 'Deporte, juego, aire libre' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans cette semaine, le français revient quatre fois, les mathématiques trois fois et chacune des autres matières une fois, ce qui suit à peu près les proportions de l’horaire officiel. Pour deux heures par jour, gardez cette trame le matin et ajoutez l’après-midi une séance de français ou de mathématiques et une demi-heure de lecture ou d’écriture sur papier.',
            es: 'En esta semana el francés aparece cuatro veces, las matemáticas tres y cada una de las otras materias una vez, lo que sigue más o menos las proporciones del horario oficial. Para dos horas por día, conserve este esquema por la mañana y agregue por la tarde una sesión de francés o de matemáticas y media hora de lectura o de escritura en papel.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Le vendredi, cinq minutes de bilan',
            es: 'El viernes, cinco minutos de balance',
          },
          body: {
            fr: 'Ouvrez « Mon plan de travail » avec l’enfant. Qu’est-ce qui est fait ? Qu’est-ce qui reste ? Par quoi commencer lundi ? Rosenshine (2012) compte la révision hebdomadaire et mensuelle parmi ses dix principes ; le quiz ou l’évaluation du vendredi en tient lieu. Terminez par la sauvegarde.',
            es: 'Abra «Mi plan de trabajo» con el niño. ¿Qué está hecho? ¿Qué falta? ¿Por dónde empezar el lunes? Rosenshine (2012) cuenta el repaso semanal y mensual entre sus diez principios; el quiz o la evaluación del viernes cumple ese papel. Termine con la copia de seguridad.',
          },
        },
      ],
    },
    {
      id: 'semaine-perdue',
      title: {
        fr: 'Quand une semaine est perdue',
        es: 'Cuando se pierde una semana',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une maladie, un voyage, un travail qui prend tout votre temps, une panne d’électricité ou de connexion : des semaines sautent dans toutes les familles. Les 16 semaines de marge sont là pour cela.',
            es: 'Una enfermedad, un viaje, un trabajo que le toma todo el tiempo, un corte de electricidad o de conexión: en todas las familias hay semanas que se pierden. Las 16 semanas de margen están para eso.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Ne doublez pas la semaine suivante. La méta-analyse de Cepeda et de ses collègues (2006), qui réunit 317 expériences, montre qu’un apprentissage étalé dans le temps tient mieux qu’un apprentissage concentré.',
              es: 'No duplique la semana siguiente. El metaanálisis de Cepeda y sus colegas (2006), que reúne 317 experimentos, muestra que un aprendizaje repartido en el tiempo se conserva mejor que un aprendizaje concentrado.',
            },
            {
              fr: 'Reprenez par « Révisions ». Les cartes dont la date est passée y attendent. Faites-les pendant deux ou trois jours avant d’ouvrir une leçon nouvelle.',
              es: 'Retome por «Repasos». Las tarjetas con la fecha vencida esperan ahí. Hágalas durante dos o tres días antes de abrir una lección nueva.',
            },
            {
              fr: 'Décalez votre calendrier d’une semaine au lieu de sauter ce qui n’a pas été fait. La fin de l’année recule d’autant, ou une semaine de pause devient une semaine de travail.',
              es: 'Corra su calendario una semana en lugar de saltarse lo que no se hizo. El final del año se atrasa lo mismo, o una semana de pausa pasa a ser una semana de trabajo.',
            },
            {
              fr: 'Si plusieurs semaines sont perdues, gardez en entier le français et les mathématiques, qui occupent 13 des 24 heures de l’horaire français, et allégez le reste jusqu’à la fin de la période.',
              es: 'Si se pierden varias semanas, conserve completos el francés y las matemáticas, que ocupan 13 de las 24 horas del horario francés, y aligere lo demás hasta el final del período.',
            },
            {
              fr: 'Pendant la semaine perdue elle-même, gardez une chose si c’est possible : dix minutes de lecture par jour.',
              es: 'Durante la semana perdida, conserve una sola cosa si es posible: diez minutos de lectura por día.',
            },
          ],
        },
      ],
    },
  ],
  actions: [
    {
      fr: 'Compter les semaines disponibles jusqu’à la fin de l’année et les répartir en cinq périodes.',
      es: 'Contar las semanas disponibles hasta el final del año y repartirlas en cinco períodos.',
    },
    {
      fr: 'Décider du temps hebdomadaire que votre famille peut tenir : 5, 10 ou 15 heures.',
      es: 'Decidir el tiempo semanal que su familia puede sostener: 5, 10 o 15 horas.',
    },
    {
      fr: 'Choisir avec l’enfant l’heure et la place des séances.',
      es: 'Elegir con el niño la hora y el lugar de las sesiones.',
    },
    {
      fr: 'Recopier la semaine type sur une feuille et l’afficher près de la table.',
      es: 'Copiar la semana tipo en una hoja y pegarla cerca de la mesa.',
    },
    {
      fr: 'Faire le bilan du vendredi : plan de travail, puis sauvegarde.',
      es: 'Hacer el balance del viernes: plan de trabajo y después copia de seguridad.',
    },
  ],
}
