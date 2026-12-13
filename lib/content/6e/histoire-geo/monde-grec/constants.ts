import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_HISTOIRE_GEO_MONDE_GREC: Lesson = {
  slug: 'monde-grec',
  title: {
    fr: 'Le monde grec : comprendre les cités, la démocratie d’Athènes et Alexandre',
    es: 'El mundo griego: entender las ciudades, la democracia de Atenas y Alejandro',
  },
  summary: {
    fr: 'Les Grecs vivent dans des centaines de cités rivales, mais partagent une langue, des dieux et des fêtes. Tu vas voir comment Athènes se gouverne, puis jusqu’où va Alexandre le Grand.',
    es: 'Los griegos viven en cientos de ciudades rivales, pero comparten una lengua, dioses y fiestas. Vas a ver cómo se gobierna Atenas y hasta dónde llega Alejandro Magno.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais expliquer ce qui unit et ce qui sépare les cités grecques.',
      es: 'Sé explicar qué une y qué separa a las ciudades griegas.',
    },
    {
      fr: 'Je sais décrire comment les citoyens d’Athènes décident au Ve siècle avant J.-C.',
      es: 'Sé describir cómo deciden los ciudadanos de Atenas en el siglo V a. C.',
    },
    {
      fr: 'Je sais dire qui est exclu de la citoyenneté : les femmes, les étrangers, les esclaves.',
      es: 'Sé decir quién queda excluido de la ciudadanía: las mujeres, los extranjeros, los esclavos.',
    },
    {
      fr: 'Je sais présenter une fête grecque et dire à quoi elle sert.',
      es: 'Sé presentar una fiesta griega y decir para qué sirve.',
    },
    {
      fr: 'Je sais situer les conquêtes d’Alexandre le Grand, de 336 à 323 avant J.-C.',
      es: 'Sé situar las conquistas de Alejandro Magno, de 336 a 323 a. C.',
    },
  ],
  programme: ['histoire-geo-2026'],
  sections: [
    {
      id: 'cites-et-culture',
      title: {
        fr: 'Des centaines de cités, une seule culture',
        es: 'Cientos de ciudades, una sola cultura',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Deux équipes de football d’un même pays se battent pour gagner. Pourtant leurs joueurs parlent la même langue et suivent les mêmes règles. Les Grecs de l’Antiquité vivent un peu ainsi.\n\nLa Grèce est un pays de montagnes, de petites plaines et d’îles. Les Grecs n’y forment pas un seul État. Ils vivent dans des centaines de **cités**, comme Athènes, Sparte ou Corinthe. Une cité est un petit État : une ville, sa campagne, ses lois, son armée, sa monnaie.',
            es: 'Dos equipos de fútbol de un mismo país luchan por ganar. Sin embargo, sus jugadores hablan la misma lengua y siguen las mismas reglas. Los griegos de la Antigüedad viven un poco así.\n\nGrecia es un país de montañas, llanuras pequeñas e islas. Los griegos no forman allí un solo Estado. Viven en cientos de **ciudades** (*cités*), como Atenas, Esparta o Corinto. Una ciudad griega es un Estado pequeño: una ciudad, su campo, sus leyes, su ejército, su moneda.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Des Grecs ont aussi fondé des cités tout autour de la mer Méditerranée. Marseille, appelée alors Massalia, est fondée vers 600 avant J.-C.\n\nCes cités se disputent et se font la guerre. Elles savent aussi s’unir : au début du Ve siècle avant J.-C., plusieurs repoussent ensemble les armées de l’immense Empire perse.',
            es: 'Algunos griegos también fundaron ciudades alrededor de todo el mar Mediterráneo. Marsella, llamada entonces Massalia, se funda hacia 600 a. C.\n\nEsas ciudades discuten y se hacen la guerra. También saben unirse: a comienzos del siglo V a. C., varias rechazan juntas a los ejércitos del inmenso Imperio persa.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Une **langue**, le grec, écrite avec un alphabet de 24 lettres.',
              es: 'Una **lengua**, el griego, escrita con un alfabeto de 24 letras.',
            },
            {
              fr: 'Des **dieux** : Zeus, le roi des dieux, Athéna, Apollon, Poséidon et beaucoup d’autres. Les Grecs sont polythéistes : ils croient en plusieurs dieux.',
              es: 'Unos **dioses**: Zeus, el rey de los dioses, Atenea, Apolo, Poseidón y muchos otros. Los griegos son politeístas: creen en varios dioses.',
            },
            {
              fr: 'Des **récits** : l’*Iliade* et l’*Odyssée*, deux longs poèmes sans doute composés au VIIIe siècle avant J.-C., que la tradition attribue à Homère. Ils racontent la guerre de Troie et le retour d’Ulysse.',
              es: 'Unos **relatos**: la *Ilíada* y la *Odisea*, dos largos poemas compuestos probablemente en el siglo VIII a. C., que la tradición atribuye a Homero. Cuentan la guerra de Troya y el regreso de Ulises.',
            },
            {
              fr: 'Des **sanctuaires** communs, des lieux consacrés à un dieu. À Olympie, des concours sportifs honorent Zeus tous les quatre ans.',
              es: 'Unos **santuarios** comunes, lugares dedicados a un dios. En Olimpia, unas competencias deportivas honran a Zeus cada cuatro años.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Cinq siècles de monde grec',
            es: 'Cinco siglos de mundo griego',
          },
          lab: {
            id: 'timeline',
            mode: 'explorer',
            start: -800,
            end: -300,
            events: [
              {
                year: -800,
                end: -701,
                label: {
                  fr: 'Poèmes d’Homère',
                  es: 'Poemas de Homero',
                },
                detail: {
                  fr: 'L’Iliade et l’Odyssée sont sans doute composées vers la fin du VIIIe siècle avant J.-C. Les historiens discutent encore la date exacte.',
                  es: 'La Ilíada y la Odisea se componen probablemente hacia finales del siglo VIII a. C. Los historiadores todavía discuten la fecha exacta.',
                },
              },
              {
                year: -776,
                label: {
                  fr: 'Premiers concours d’Olympie',
                  es: 'Primeras competencias de Olimpia',
                },
                detail: {
                  fr: '776 avant J.-C. : c’est la date que donnait la tradition grecque.',
                  es: '776 a. C.: es la fecha que daba la tradición griega.',
                },
              },
              {
                year: -600,
                label: {
                  fr: 'Fondation de Massalia',
                  es: 'Fundación de Massalia',
                },
                detail: {
                  fr: 'Vers 600 avant J.-C., des Grecs venus de la cité de Phocée fondent Marseille.',
                  es: 'Hacia 600 a. C., unos griegos llegados de la ciudad de Focea fundan Marsella.',
                },
              },
              {
                year: -508,
                label: {
                  fr: 'Réformes de Clisthène à Athènes',
                  es: 'Reformas de Clístenes en Atenas',
                },
                detail: {
                  fr: 'Vers 508 avant J.-C. : la démocratie se met en place.',
                  es: 'Hacia 508 a. C.: la democracia empieza a organizarse.',
                },
              },
              {
                year: -490,
                label: {
                  fr: 'Bataille de Marathon',
                  es: 'Batalla de Maratón',
                },
                detail: {
                  fr: '490 avant J.-C. : les Athéniens repoussent une armée perse.',
                  es: '490 a. C.: los atenienses rechazan a un ejército persa.',
                },
              },
              {
                year: -447,
                end: -432,
                label: {
                  fr: 'Construction du Parthénon',
                  es: 'Construcción del Partenón',
                },
                detail: {
                  fr: 'De 447 à 432 avant J.-C., au temps de Périclès, sur l’Acropole d’Athènes.',
                  es: 'De 447 a 432 a. C., en tiempos de Pericles, en la Acrópolis de Atenas.',
                },
              },
              {
                year: -338,
                label: {
                  fr: 'Bataille de Chéronée',
                  es: 'Batalla de Queronea',
                },
                detail: {
                  fr: '338 avant J.-C. : Philippe II de Macédoine bat les cités grecques.',
                  es: '338 a. C.: Filipo II de Macedonia vence a las ciudades griegas.',
                },
              },
              {
                year: -336,
                end: -323,
                label: {
                  fr: 'Règne d’Alexandre le Grand',
                  es: 'Reinado de Alejandro Magno',
                },
                detail: {
                  fr: 'De 336 à 323 avant J.-C. : il conquiert l’Empire perse.',
                  es: 'De 336 a 323 a. C.: conquista el Imperio persa.',
                },
              },
            ],
          },
          caption: {
            fr: 'Le Ve siècle avant J.-C. va de 500 à 401 avant J.-C. : c’est celui de Périclès.',
            es: 'El siglo V a. C. va de 500 a 401 a. C.: es el de Pericles.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-unite-diversite',
            kind: 'classify',
            prompt: {
              fr: 'Qu’est-ce qui unit les Grecs, et qu’est-ce qui les sépare ?',
              es: '¿Qué une a los griegos y qué los separa?',
            },
            categories: [
              { id: 'unit', label: { fr: 'Ce qui unit', es: 'Lo que une' } },
              {
                id: 'separe',
                label: { fr: 'Ce qui sépare', es: 'Lo que separa' },
              },
            ],
            items: [
              {
                id: 'langue',
                text: { fr: 'La langue grecque', es: 'La lengua griega' },
                category: 'unit',
              },
              {
                id: 'dieux',
                text: {
                  fr: 'Zeus, Athéna et les autres dieux',
                  es: 'Zeus, Atenea y los demás dioses',
                },
                category: 'unit',
              },
              {
                id: 'olympie',
                text: {
                  fr: 'Les concours d’Olympie',
                  es: 'Las competencias de Olimpia',
                },
                category: 'unit',
              },
              {
                id: 'lois',
                text: {
                  fr: 'Chaque cité a ses propres lois.',
                  es: 'Cada ciudad tiene sus propias leyes.',
                },
                category: 'separe',
              },
              {
                id: 'armee',
                text: {
                  fr: 'Chaque cité a sa propre armée.',
                  es: 'Cada ciudad tiene su propio ejército.',
                },
                category: 'separe',
              },
              {
                id: 'guerres',
                text: {
                  fr: 'Les guerres entre cités',
                  es: 'Las guerras entre ciudades',
                },
                category: 'separe',
              },
            ],
            hint: {
              fr: 'Demande-toi si un Athénien et un Spartiate ont cela en commun.',
              es: 'Pregúntate si un ateniense y un espartano tienen eso en común.',
            },
            explanation: {
              fr: 'Tous les Grecs partagent la langue, les dieux et les grands sanctuaires. Mais chaque cité est un État à part, avec ses lois et son armée.',
              es: 'Todos los griegos comparten la lengua, los dioses y los grandes santuarios. Pero cada ciudad es un Estado aparte, con sus leyes y su ejército.',
            },
          },
        },
      ],
    },
    {
      id: 'democratie-athenes',
      title: {
        fr: 'À Athènes, les citoyens décident ensemble',
        es: 'En Atenas, los ciudadanos deciden juntos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans beaucoup de cités, un roi ou quelques familles riches décident de tout. À Athènes, à partir de la fin du VIe siècle avant J.-C., ce sont les **citoyens** qui votent les lois. Ce régime s’appelle la **démocratie**, de deux mots grecs : *dêmos*, le peuple, et *kratos*, le pouvoir.\n\nTout au long de l’année, les citoyens se réunissent en plein air sur une colline, la Pnyx. Cette assemblée s’appelle l’**Ecclésia**. Quelques milliers de citoyens y viennent. Chacun peut y prendre la parole.',
            es: 'En muchas ciudades, un rey o unas pocas familias ricas lo deciden todo. En Atenas, desde finales del siglo VI a. C., son los **ciudadanos** (*citoyens*) quienes votan las leyes. Ese régimen se llama **democracia** (*démocratie*), de dos palabras griegas: *dêmos*, el pueblo, y *kratos*, el poder.\n\nA lo largo de todo el año, los ciudadanos se reúnen al aire libre en una colina, la Pnyx. Esa asamblea se llama la **Ecclésia**. Asisten unos miles de ciudadanos. Cada uno puede tomar la palabra.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une décision à Athènes, étape par étape',
            es: 'Una decisión en Atenas, paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Un conseil, la **Boulè**, prépare les sujets. Ses 500 membres sont des citoyens **tirés au sort** pour un an.',
                es: 'Un consejo, la *Boulè*, prepara los temas. Sus 500 miembros son ciudadanos **elegidos por sorteo** para un año.',
              },
            },
            {
              text: {
                fr: 'Les citoyens se rassemblent sur la Pnyx. Un crieur invite ceux qui le veulent à prendre la parole.',
                es: 'Los ciudadanos se reúnen en la Pnyx. Un pregonero invita a tomar la palabra a quienes quieran.',
              },
            },
            {
              text: {
                fr: 'Certains parlent, les autres écoutent. Les bons orateurs, comme Périclès, emportent souvent la décision.',
                es: 'Algunos hablan, los demás escuchan. Los buenos oradores, como Pericles, a menudo convencen a la mayoría.',
              },
            },
            {
              text: {
                fr: 'On vote **à main levée**. La majorité l’emporte, et tous doivent obéir à la loi votée.',
                es: 'Se vota **a mano alzada**. Gana la mayoría, y todos deben obedecer la ley votada.',
              },
            },
            {
              text: {
                fr: 'Des **magistrats** appliquent la décision. La plupart sont tirés au sort. Les dix **stratèges**, qui commandent l’armée, sont élus.',
                es: 'Unos **magistrados** aplican la decisión. La mayoría se elige por sorteo. Los diez **estrategos** (*stratèges*), que mandan el ejército, son elegidos por votación.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: '**Périclès** est élu stratège pendant une quinzaine d’années, au milieu du Ve siècle avant J.-C. Il fait verser une petite somme aux citoyens tirés au sort comme juges. Ainsi, même un citoyen pauvre peut laisser son travail une journée pour servir la cité.',
            es: '**Pericles** es elegido estratego durante unos quince años, a mediados del siglo V a. C. Hace pagar una pequeña suma a los ciudadanos elegidos por sorteo como jueces. Así, incluso un ciudadano pobre puede dejar su trabajo un día para servir a la ciudad.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Un vote sur des morceaux de poterie',
            es: 'Una votación en pedazos de cerámica',
          },
          body: {
            fr: 'Les Athéniens peuvent voter pour éloigner un citoyen jugé trop puissant. Chacun grave un nom sur un morceau de poterie, un *ostrakon*. Celui qui est désigné quitte la cité pour dix ans : c’est l’ostracisme.\n\nLes archéologues ont retrouvé des milliers de ces morceaux, avec les noms gravés. On connaît aussi la démocratie d’Athènes par les textes d’auteurs grecs et par des lois gravées sur la pierre.',
            es: 'Los atenienses pueden votar para alejar a un ciudadano considerado demasiado poderoso. Cada uno graba un nombre en un pedazo de cerámica, un *ostrakon*. El designado deja la ciudad por diez años: es el ostracismo.\n\nLos arqueólogos han encontrado miles de esos pedazos, con los nombres grabados. También se conoce la democracia de Atenas por los textos de autores griegos y por leyes grabadas en piedra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-boule',
            kind: 'choice',
            prompt: {
              fr: 'Comment sont choisis les 500 membres de la Boulè ?',
              es: '¿Cómo se eligen los 500 miembros de la Boulè?',
            },
            options: [
              {
                id: 'sort',
                text: {
                  fr: 'Ils sont tirés au sort parmi les citoyens.',
                  es: 'Se eligen por sorteo entre los ciudadanos.',
                },
              },
              {
                id: 'elus',
                text: {
                  fr: 'Ils sont élus par un vote à main levée.',
                  es: 'Se eligen por votación a mano alzada.',
                },
              },
              {
                id: 'herite',
                text: {
                  fr: 'Ils héritent de la place de leur père.',
                  es: 'Heredan el puesto de su padre.',
                },
              },
            ],
            answer: 'sort',
            hint: {
              fr: 'À Athènes, l’élection est réservée à quelques charges, comme celle de stratège.',
              es: 'En Atenas, la elección por votación se reserva a pocos cargos, como el de estratego.',
            },
            explanation: {
              fr: 'Les membres de la Boulè sont tirés au sort pour un an. Pour les Athéniens, le tirage au sort donne à chaque citoyen la même chance de servir.',
              es: 'Los miembros de la Boulè se eligen por sorteo para un año. Para los atenienses, el sorteo da a cada ciudadano la misma oportunidad de servir.',
            },
          },
        },
      ],
    },
    {
      id: 'citoyens-et-exclus',
      title: {
        fr: 'Qui est citoyen, et qui ne l’est pas',
        es: 'Quién es ciudadano y quién no',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour être citoyen d’Athènes, il faut être un homme, être libre et avoir un père citoyen. À partir de 451 avant J.-C., il faut aussi une mère athénienne. Les citoyens sont donc une petite partie des habitants.\n\nPersonne ne connaît les chiffres exacts. Les historiens estiment qu’Athènes comptait environ 40 000 citoyens au temps de Périclès, pour plusieurs centaines de milliers d’habitants.',
            es: 'Para ser ciudadano de Atenas hay que ser hombre, ser libre y tener un padre ciudadano. Desde 451 a. C. también hace falta una madre ateniense. Los ciudadanos son entonces una pequeña parte de los habitantes.\n\nNadie conoce las cifras exactas. Los historiadores estiman que Atenas tenía unos 40 000 ciudadanos en tiempos de Pericles, para varios cientos de miles de habitantes.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les habitants d’Athènes au Ve siècle avant J.-C.',
            es: 'Los habitantes de Atenas en el siglo V a. C.',
          },
          headers: [
            { fr: 'Groupe', es: 'Grupo' },
            { fr: 'Qui sont-ils ?', es: '¿Quiénes son?' },
            { fr: 'Votent-ils ?', es: '¿Votan?' },
          ],
          rows: [
            [
              { fr: 'Citoyens', es: 'Ciudadanos' },
              {
                fr: 'hommes libres nés de parents athéniens',
                es: 'hombres libres nacidos de padres atenienses',
              },
              { fr: 'oui', es: 'sí' },
            ],
            [
              {
                fr: 'Femmes et filles de citoyens',
                es: 'Esposas e hijas de ciudadanos',
              },
              {
                fr: 'elles dirigent la maison, participent aux fêtes religieuses et transmettent la citoyenneté à leurs fils',
                es: 'dirigen la casa, participan en las fiestas religiosas y transmiten la ciudadanía a sus hijos',
              },
              { fr: 'non', es: 'no' },
            ],
            [
              { fr: 'Métèques', es: 'Metecos' },
              {
                fr: 'étrangers libres installés à Athènes, souvent artisans ou commerçants',
                es: 'extranjeros libres establecidos en Atenas, a menudo artesanos o comerciantes',
              },
              { fr: 'non', es: 'no' },
            ],
            [
              { fr: 'Esclaves', es: 'Esclavos' },
              {
                fr: 'personnes qui appartiennent à un maître',
                es: 'personas que pertenecen a un amo',
              },
              { fr: 'non, aucun droit', es: 'no, ningún derecho' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les **esclaves** sont souvent des prisonniers de guerre ou des enfants d’esclaves. Un maître peut les acheter et les vendre. Ils travaillent dans les maisons, les champs, les ateliers et les mines d’argent du Laurion, près d’Athènes. L’esclavage existe dans toutes les cités grecques. Aujourd’hui, la loi l’interdit dans tous les pays.',
            es: 'Los **esclavos** son a menudo prisioneros de guerra o hijos de esclavos. Un amo puede comprarlos y venderlos. Trabajan en las casas, los campos, los talleres y las minas de plata del Laurión, cerca de Atenas. La esclavitud existe en todas las ciudades griegas. Hoy, la ley la prohíbe en todos los países.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Droits** du citoyen : voter, parler à l’assemblée, être tiré au sort, posséder une terre.',
              es: '**Derechos** del ciudadano: votar, hablar en la asamblea, ser elegido por sorteo, poseer una tierra.',
            },
            {
              fr: '**Devoirs** du citoyen : défendre la cité comme soldat ou comme rameur, obéir aux lois, participer aux fêtes en l’honneur des dieux.',
              es: '**Deberes** del ciudadano: defender la ciudad como soldado o como remero, obedecer las leyes, participar en las fiestas en honor de los dioses.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une démocratie, mais pas pour tous',
            es: 'Una democracia, pero no para todos',
          },
          body: {
            fr: 'Le mot démocratie ne veut pas dire que tous les habitants votaient. À Athènes, les femmes, les métèques et les esclaves n’ont aucune part aux décisions.\n\nAutre différence avec aujourd’hui : les citoyens votaient eux-mêmes les lois, sans élire de députés. C’est une démocratie **directe**.',
            es: 'La palabra democracia no quiere decir que todos los habitantes votaban. En Atenas, las mujeres, los metecos y los esclavos no participan en las decisiones.\n\nOtra diferencia con hoy: los ciudadanos votaban ellos mismos las leyes, sin elegir diputados. Es una democracia **directa**.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Le mot a traversé les siècles',
            es: 'La palabra atravesó los siglos',
          },
          body: {
            fr: 'Dans une démocratie d’aujourd’hui, comme la France ou le Costa Rica, les femmes votent comme les hommes. Les citoyens élisent des représentants qui votent les lois à leur place.\n\nLe mot, lui, est resté grec : *démocratie* en français, *democracia* en espagnol. « Politique » vient aussi du grec *polis*, la cité.',
            es: 'En una democracia de hoy, como Francia o Costa Rica, las mujeres votan igual que los hombres. Los ciudadanos eligen representantes que votan las leyes en su lugar.\n\nLa palabra, en cambio, sigue siendo griega: *démocratie* en francés, *democracia* en español. «Política» también viene del griego *polis*, la ciudad.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-citoyen',
            kind: 'classify',
            prompt: {
              fr: 'Ces habitants d’Athènes sont-ils citoyens ?',
              es: '¿Estos habitantes de Atenas son ciudadanos?',
            },
            categories: [
              { id: 'oui', label: { fr: 'Citoyen', es: 'Ciudadano' } },
              {
                id: 'non',
                label: { fr: 'Pas citoyen', es: 'No ciudadano' },
              },
            ],
            items: [
              {
                id: 'potier',
                text: {
                  fr: 'Un potier de 30 ans, fils de parents athéniens',
                  es: 'Un alfarero de 30 años, hijo de padres atenienses',
                },
                category: 'oui',
              },
              {
                id: 'epouse',
                text: {
                  fr: 'L’épouse athénienne d’un citoyen',
                  es: 'La esposa ateniense de un ciudadano',
                },
                category: 'non',
              },
              {
                id: 'marchand',
                text: {
                  fr: 'Un riche marchand venu de Corinthe, installé à Athènes',
                  es: 'Un comerciante rico llegado de Corinto, establecido en Atenas',
                },
                category: 'non',
              },
              {
                id: 'mineur',
                text: {
                  fr: 'Un esclave des mines du Laurion',
                  es: 'Un esclavo de las minas del Laurión',
                },
                category: 'non',
              },
              {
                id: 'paysan',
                text: {
                  fr: 'Un paysan pauvre de 25 ans, fils de parents athéniens',
                  es: 'Un campesino pobre de 25 años, hijo de padres atenienses',
                },
                category: 'oui',
              },
            ],
            hint: {
              fr: 'Trois conditions : être un homme, être libre, avoir des parents athéniens. La richesse ne compte pas.',
              es: 'Tres condiciones: ser hombre, ser libre, tener padres atenienses. La riqueza no cuenta.',
            },
            explanation: {
              fr: 'Le potier et le paysan sont des hommes libres nés de parents athéniens : ils sont citoyens, riches ou pauvres. L’épouse, le métèque et l’esclave ne le sont pas.',
              es: 'El alfarero y el campesino son hombres libres nacidos de padres atenienses: son ciudadanos, ricos o pobres. La esposa, el meteco y el esclavo no lo son.',
            },
          },
        },
      ],
    },
    {
      id: 'fetes',
      title: {
        fr: 'Des fêtes pour les dieux et pour la cité',
        es: 'Fiestas para los dioses y para la ciudad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chez les Grecs, la religion et la vie de la cité vont ensemble. Chaque cité honore un dieu protecteur. Celui d’Athènes est la déesse Athéna. Son temple, le **Parthénon**, est bâti sur la colline de l’Acropole entre 447 et 432 avant J.-C., au temps de Périclès.\n\nChaque été, les Athéniens fêtent Athéna : ce sont les **Panathénées**. Une longue procession traverse la ville et monte à l’Acropole. Citoyens, femmes et métèques y marchent, chacun à sa place. On offre à la déesse un vêtement tissé par des jeunes filles. Puis on sacrifie des bœufs et on partage la viande.',
            es: 'Entre los griegos, la religión y la vida de la ciudad van juntas. Cada ciudad honra a un dios protector. El de Atenas es la diosa Atenea. Su templo, el **Partenón**, se construye en la colina de la Acrópolis entre 447 y 432 a. C., en tiempos de Pericles.\n\nCada verano, los atenienses festejan a Atenea: son las **Panateneas** (*Panathénées*). Una larga procesión cruza la ciudad y sube a la Acrópolis. Ciudadanos, mujeres y metecos caminan en ella, cada uno en su lugar. Se ofrece a la diosa una prenda tejida por muchachas. Luego se sacrifican bueyes y se reparte la carne.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'D’autres fêtes honorent le dieu Dionysos. On y joue des pièces de **théâtre**, tragédies et comédies, devant des milliers de spectateurs assis sur des gradins en plein air.\n\nÀ Olympie, les concours rassemblent des athlètes de tout le monde grec. Pendant la fête, une trêve protège ceux qui voyagent vers le sanctuaire. Seuls les hommes grecs libres peuvent concourir. Le vainqueur reçoit une couronne d’olivier. Les Jeux olympiques d’aujourd’hui, organisés pour la première fois en 1896, ont repris leur nom.',
            es: 'Otras fiestas honran al dios Dioniso. En ellas se representan obras de **teatro**, tragedias y comedias, ante miles de espectadores sentados en gradas al aire libre.\n\nEn Olimpia, las competencias reúnen a atletas de todo el mundo griego. Durante la fiesta, una tregua protege a quienes viajan hacia el santuario. Solo los hombres griegos libres pueden competir. El vencedor recibe una corona de olivo. Los Juegos Olímpicos de hoy, celebrados por primera vez en 1896, retomaron su nombre.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois grandes fêtes grecques',
            es: 'Tres grandes fiestas griegas',
          },
          headers: [
            { fr: 'Fête', es: 'Fiesta' },
            { fr: 'Lieu', es: 'Lugar' },
            { fr: 'En l’honneur de', es: 'En honor de' },
            { fr: 'Ce qu’on y fait', es: 'Lo que se hace' },
          ],
          rows: [
            [
              { fr: 'Panathénées', es: 'Panateneas' },
              { fr: 'Athènes', es: 'Atenas' },
              { fr: 'Athéna', es: 'Atenea' },
              {
                fr: 'procession, offrande d’un vêtement, sacrifices',
                es: 'procesión, ofrenda de una prenda, sacrificios',
              },
            ],
            [
              { fr: 'Fêtes de Dionysos', es: 'Fiestas de Dioniso' },
              { fr: 'Athènes', es: 'Atenas' },
              { fr: 'Dionysos', es: 'Dioniso' },
              { fr: 'concours de théâtre', es: 'concursos de teatro' },
            ],
            [
              { fr: 'Concours olympiques', es: 'Competencias olímpicas' },
              { fr: 'Olympie', es: 'Olimpia' },
              'Zeus',
              {
                fr: 'courses à pied, lutte, courses de chars',
                es: 'carreras a pie, lucha, carreras de carros',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'À quoi sert une fête ?',
            es: '¿Para qué sirve una fiesta?',
          },
          body: {
            fr: 'Les Grecs pensent qu’une cité a besoin de la protection de ses dieux. La fête sert à les honorer. Elle rassemble aussi tous les habitants et leur rappelle qu’ils forment une même cité.',
            es: 'Los griegos piensan que una ciudad necesita la protección de sus dioses. La fiesta sirve para honrarlos. También reúne a todos los habitantes y les recuerda que forman una misma ciudad.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-panathenees',
            kind: 'choice',
            prompt: {
              fr: 'À quoi servent les Panathénées ?',
              es: '¿Para qué sirven las Panateneas?',
            },
            options: [
              {
                id: 'honorer',
                text: {
                  fr: 'À honorer Athéna et à rassembler la cité',
                  es: 'Para honrar a Atenea y reunir a la ciudad',
                },
              },
              {
                id: 'elire',
                text: {
                  fr: 'À élire les dix stratèges',
                  es: 'Para elegir a los diez estrategos',
                },
              },
              {
                id: 'zeus',
                text: {
                  fr: 'À honorer Zeus par des concours sportifs',
                  es: 'Para honrar a Zeus con competencias deportivas',
                },
              },
            ],
            answer: 'honorer',
            hint: {
              fr: 'Le nom de la fête contient celui de la déesse.',
              es: 'El nombre de la fiesta contiene el de la diosa.',
            },
            explanation: {
              fr: 'Les Panathénées honorent Athéna, protectrice d’Athènes, et réunissent les habitants dans une même procession. Les concours en l’honneur de Zeus ont lieu à Olympie.',
              es: 'Las Panateneas honran a Atenea, protectora de Atenas, y reúnen a los habitantes en una misma procesión. Las competencias en honor de Zeus se hacen en Olimpia.',
            },
          },
        },
      ],
    },
    {
      id: 'alexandre',
      title: {
        fr: 'Alexandre conquiert un empire jusqu’à l’Indus',
        es: 'Alejandro conquista un imperio hasta el Indo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au IVe siècle avant J.-C., les cités grecques sont affaiblies par leurs guerres. En 338 avant J.-C., Philippe II, roi de **Macédoine**, un royaume du nord de la Grèce, les bat et les place sous son autorité.\n\nSon fils **Alexandre** devient roi en 336 avant J.-C., à 20 ans. Il a eu pour professeur le philosophe grec Aristote. Avec une armée de Macédoniens et de Grecs, il attaque l’Empire perse, le plus vaste de son temps.',
            es: 'En el siglo IV a. C., las ciudades griegas están debilitadas por sus guerras. En 338 a. C., Filipo II, rey de **Macedonia**, un reino del norte de Grecia, las vence y las pone bajo su autoridad.\n\nSu hijo **Alejandro** se vuelve rey en 336 a. C., a los 20 años. Tuvo como maestro al filósofo griego Aristóteles. Con un ejército de macedonios y griegos, ataca al Imperio persa, el más extenso de su tiempo.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: '**334 avant J.-C.** : Alexandre passe en Asie avec son armée.',
              es: '**334 a. C.**: Alejandro pasa a Asia con su ejército.',
            },
            {
              fr: '**331 avant J.-C.** : en Égypte, il fonde la ville d’**Alexandrie**.',
              es: '**331 a. C.**: en Egipto, funda la ciudad de **Alejandría**.',
            },
            {
              fr: '**331 avant J.-C.** : il bat le roi perse Darius III et entre dans Babylone.',
              es: '**331 a. C.**: vence al rey persa Darío III y entra en Babilonia.',
            },
            {
              fr: '**326 avant J.-C.** : il franchit le fleuve Indus, à l’entrée de l’Inde. Ses soldats, épuisés, refusent d’aller plus loin.',
              es: '**326 a. C.**: cruza el río Indo, a la entrada de la India. Sus soldados, agotados, se niegan a seguir.',
            },
            {
              fr: '**323 avant J.-C.** : il meurt à Babylone, à 32 ans.',
              es: '**323 a. C.**: muere en Babilonia, a los 32 años.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Un empire sur trois continents',
            es: 'Un imperio en tres continentes',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Repère l’Europe, l’Afrique et l’Asie : l’empire d’Alexandre va de la Grèce à l’Égypte et jusqu’à l’Indus.',
            es: 'Ubica Europa, África y Asia: el imperio de Alejandro va de Grecia a Egipto y hasta el Indo.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'L’empire ne survit pas à Alexandre : ses généraux se le partagent en plusieurs royaumes. Mais dans les villes qu’il a fondées, on parle grec, on bâtit des théâtres et des gymnases. La langue et la culture grecques se mêlent à celles de l’Égypte, de la Perse et de l’Inde.',
            es: 'El imperio no sobrevive a Alejandro: sus generales se lo reparten en varios reinos. Pero en las ciudades que fundó se habla griego, se construyen teatros y gimnasios. La lengua y la cultura griegas se mezclan con las de Egipto, Persia y la India.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des récits écrits bien plus tard',
            es: 'Relatos escritos mucho más tarde',
          },
          body: {
            fr: 'Les récits détaillés de la vie d’Alexandre que nous pouvons lire ont été écrits plusieurs siècles après sa mort, à partir de textes aujourd’hui perdus. Les historiens les comparent entre eux, et avec les monnaies, les inscriptions et les fouilles.',
            es: 'Los relatos detallados de la vida de Alejandro que podemos leer se escribieron varios siglos después de su muerte, a partir de textos hoy perdidos. Los historiadores los comparan entre sí, y con las monedas, las inscripciones y las excavaciones.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place les repères d’Athènes à Alexandre',
            es: 'Coloca las referencias de Atenas a Alejandro',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: -520,
            end: -300,
            events: [
              {
                year: -508,
                label: {
                  fr: 'Réformes de Clisthène',
                  es: 'Reformas de Clístenes',
                },
              },
              {
                year: -490,
                label: {
                  fr: 'Bataille de Marathon',
                  es: 'Batalla de Maratón',
                },
              },
              {
                year: -447,
                end: -432,
                label: {
                  fr: 'Construction du Parthénon',
                  es: 'Construcción del Partenón',
                },
              },
              {
                year: -338,
                label: {
                  fr: 'Bataille de Chéronée',
                  es: 'Batalla de Queronea',
                },
              },
              {
                year: -336,
                end: -323,
                label: {
                  fr: 'Règne d’Alexandre le Grand',
                  es: 'Reinado de Alejandro Magno',
                },
              },
            ],
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-regne-alexandre',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Alexandre devient roi en 336 avant J.-C. et meurt en 323 avant J.-C. Combien d’années a-t-il régné ?',
              es: 'Alejandro se vuelve rey en 336 a. C. y muere en 323 a. C. ¿Cuántos años reinó?',
            },
            answers: ['13'],
            suffix: { fr: 'ans', es: 'años' },
            hint: {
              fr: 'Avant J.-C., on soustrait la plus petite année de la plus grande.',
              es: 'Antes de Cristo, se resta el año menor del mayor.',
            },
            explanation: {
              fr: '336 − 323 = 13. En treize ans, Alexandre conquiert un empire qui va de la Grèce à l’Indus.',
              es: '336 − 323 = 13. En trece años, Alejandro conquista un imperio que va de Grecia al Indo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Les Grecs vivent dans des centaines de **cités** indépendantes. Ils partagent une langue, des dieux, les poèmes d’Homère et des sanctuaires comme Olympie.',
      es: 'Los griegos viven en cientos de **ciudades** independientes. Comparten una lengua, dioses, los poemas de Homero y santuarios como Olimpia.',
    },
    {
      fr: 'Au Ve siècle avant J.-C., Athènes est une **démocratie** : les citoyens votent les lois à l’assemblée et beaucoup de charges sont tirées au sort.',
      es: 'En el siglo V a. C., Atenas es una **democracia**: los ciudadanos votan las leyes en la asamblea y muchos cargos se eligen por sorteo.',
    },
    {
      fr: 'Cette démocratie a des limites : les femmes, les métèques et les esclaves ne sont pas citoyens.',
      es: 'Esa democracia tiene límites: las mujeres, los metecos y los esclavos no son ciudadanos.',
    },
    {
      fr: 'Les fêtes, comme les Panathénées, honorent les dieux et rassemblent la cité.',
      es: 'Las fiestas, como las Panateneas, honran a los dioses y reúnen a la ciudad.',
    },
    {
      fr: 'De 336 à 323 avant J.-C., **Alexandre le Grand** conquiert l’Empire perse jusqu’à l’Indus et répand la langue et la culture grecques.',
      es: 'De 336 a 323 a. C., **Alejandro Magno** conquista el Imperio persa hasta el Indo y difunde la lengua y la cultura griegas.',
    },
  ],
  terms: [
    {
      term: { fr: 'cité', es: 'cité (ciudad griega, polis)' },
      definition: {
        fr: 'Un petit État grec : une ville, sa campagne et ses habitants, avec leurs propres lois.',
        es: 'Un Estado griego pequeño: una ciudad, su campo y sus habitantes, con sus propias leyes.',
      },
    },
    {
      term: { fr: 'citoyen', es: 'citoyen (ciudadano)' },
      definition: {
        fr: 'À Athènes, un homme libre né de parents athéniens, qui a le droit de voter.',
        es: 'En Atenas, un hombre libre nacido de padres atenienses, que tiene derecho a votar.',
      },
    },
    {
      term: { fr: 'démocratie', es: 'démocratie (democracia)' },
      definition: {
        fr: 'Un régime où le pouvoir appartient aux citoyens.',
        es: 'Un régimen en el que el poder pertenece a los ciudadanos.',
      },
    },
    {
      term: { fr: 'Ecclésia', es: 'Ecclésia (asamblea de Atenas)' },
      definition: {
        fr: 'L’assemblée des citoyens d’Athènes, qui vote les lois.',
        es: 'La asamblea de los ciudadanos de Atenas, que vota las leyes.',
      },
    },
    {
      term: { fr: 'stratège', es: 'stratège (estratego)' },
      definition: {
        fr: 'L’un des dix chefs de l’armée d’Athènes, élus chaque année.',
        es: 'Uno de los diez jefes del ejército de Atenas, elegidos cada año.',
      },
    },
    {
      term: { fr: 'métèque', es: 'métèque (meteco)' },
      definition: {
        fr: 'À Athènes, un étranger libre installé dans la cité, sans droit de vote.',
        es: 'En Atenas, un extranjero libre establecido en la ciudad, sin derecho a votar.',
      },
    },
    {
      term: { fr: 'esclave', es: 'esclave (esclavo)' },
      definition: {
        fr: 'Une personne qui appartient à un maître et n’a aucun droit.',
        es: 'Una persona que pertenece a un amo y no tiene ningún derecho.',
      },
    },
    {
      term: { fr: 'sanctuaire', es: 'sanctuaire (santuario)' },
      definition: {
        fr: 'Un lieu consacré à un dieu, avec son temple et son autel.',
        es: 'Un lugar dedicado a un dios, con su templo y su altar.',
      },
    },
  ],
  practice: [
    {
      id: 'definir-cite',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’une cité grecque ?',
        es: '¿Qué es una ciudad griega (*cité*)?',
      },
      options: [
        {
          id: 'etat',
          text: {
            fr: 'Un petit État : une ville, sa campagne, ses lois',
            es: 'Un Estado pequeño: una ciudad, su campo, sus leyes',
          },
        },
        {
          id: 'pays',
          text: {
            fr: 'Toute la Grèce réunie sous un seul roi',
            es: 'Toda Grecia reunida bajo un solo rey',
          },
        },
        {
          id: 'temple',
          text: {
            fr: 'Un grand temple entouré de murailles',
            es: 'Un gran templo rodeado de murallas',
          },
        },
      ],
      answer: 'etat',
      hint: {
        fr: 'Athènes, Sparte et Corinthe sont trois cités différentes.',
        es: 'Atenas, Esparta y Corinto son tres ciudades diferentes.',
      },
      explanation: {
        fr: 'Une cité est un petit État indépendant. La Grèce n’a pas de roi commun : chaque cité se gouverne seule.',
        es: 'Una ciudad griega es un Estado pequeño e independiente. Grecia no tiene un rey común: cada ciudad se gobierna sola.',
      },
    },
    {
      id: 'dieux-et-lieux',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque nom à ce qui lui correspond.',
        es: 'Une cada nombre con lo que le corresponde.',
      },
      pairs: [
        {
          id: 'zeus',
          left: 'Zeus',
          right: {
            fr: 'les concours d’Olympie',
            es: 'las competencias de Olimpia',
          },
        },
        {
          id: 'athena',
          left: { fr: 'Athéna', es: 'Atenea' },
          right: { fr: 'le Parthénon', es: 'el Partenón' },
        },
        {
          id: 'dionysos',
          left: { fr: 'Dionysos', es: 'Dioniso' },
          right: { fr: 'le théâtre', es: 'el teatro' },
        },
        {
          id: 'homere',
          left: { fr: 'Homère', es: 'Homero' },
          right: {
            fr: 'l’Iliade et l’Odyssée',
            es: 'la Ilíada y la Odisea',
          },
        },
      ],
      hint: {
        fr: 'Trois sont des dieux honorés par une fête, le quatrième est un poète.',
        es: 'Tres son dioses honrados con una fiesta; el cuarto es un poeta.',
      },
      explanation: {
        fr: 'Zeus est honoré à Olympie, Athéna au Parthénon, Dionysos par le théâtre. La tradition attribue l’Iliade et l’Odyssée à Homère.',
        es: 'Zeus es honrado en Olimpia, Atenea en el Partenón, Dioniso con el teatro. La tradición atribuye la Ilíada y la Odisea a Homero.',
      },
    },
    {
      id: 'mot-democratie',
      kind: 'cloze',
      prompt: {
        fr: 'Complète l’origine du mot.',
        es: 'Completa el origen de la palabra.',
      },
      text: {
        fr: 'Le mot démocratie vient du grec dêmos, le {1}, et kratos, le {2}.',
        es: 'La palabra democracia viene del griego dêmos, el {1}, y kratos, el {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'roi', es: 'rey' },
            { fr: 'peuple', es: 'pueblo' },
            { fr: 'dieu', es: 'dios' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'pouvoir', es: 'poder' },
            { fr: 'pays', es: 'país' },
            { fr: 'vote', es: 'voto' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Qui décide, dans une démocratie ?',
        es: '¿Quién decide en una democracia?',
      },
      explanation: {
        fr: 'Dêmos, le peuple ; kratos, le pouvoir. La démocratie est le pouvoir du peuple, c’est-à-dire des citoyens.',
        es: 'Dêmos, el pueblo; kratos, el poder. La democracia es el poder del pueblo, es decir, de los ciudadanos.',
      },
    },
    {
      id: 'droits-devoirs',
      kind: 'classify',
      prompt: {
        fr: 'Droit ou devoir du citoyen athénien ?',
        es: '¿Derecho o deber del ciudadano ateniense?',
      },
      categories: [
        { id: 'droit', label: { fr: 'Droit', es: 'Derecho' } },
        { id: 'devoir', label: { fr: 'Devoir', es: 'Deber' } },
      ],
      items: [
        {
          id: 'voter',
          text: { fr: 'Voter les lois', es: 'Votar las leyes' },
          category: 'droit',
        },
        {
          id: 'parler',
          text: {
            fr: 'Prendre la parole à l’assemblée',
            es: 'Tomar la palabra en la asamblea',
          },
          category: 'droit',
        },
        {
          id: 'defendre',
          text: {
            fr: 'Défendre la cité à la guerre',
            es: 'Defender la ciudad en la guerra',
          },
          category: 'devoir',
        },
        {
          id: 'obeir',
          text: { fr: 'Obéir aux lois', es: 'Obedecer las leyes' },
          category: 'devoir',
        },
        {
          id: 'terre',
          text: { fr: 'Posséder une terre', es: 'Poseer una tierra' },
          category: 'droit',
        },
        {
          id: 'fetes',
          text: {
            fr: 'Participer aux fêtes des dieux',
            es: 'Participar en las fiestas de los dioses',
          },
          category: 'devoir',
        },
      ],
      hint: {
        fr: 'Un droit, c’est ce que le citoyen peut faire. Un devoir, c’est ce que la cité attend de lui.',
        es: 'Un derecho es lo que el ciudadano puede hacer. Un deber es lo que la ciudad espera de él.',
      },
      explanation: {
        fr: 'Droits : voter, parler, posséder une terre. Devoirs : défendre la cité, obéir aux lois, honorer les dieux.',
        es: 'Derechos: votar, hablar, poseer una tierra. Deberes: defender la ciudad, obedecer las leyes, honrar a los dioses.',
      },
    },
    {
      id: 'vrai-faux-femmes',
      kind: 'truefalse',
      prompt: {
        fr: 'À Athènes, les épouses des citoyens votaient à l’assemblée.',
        es: 'En Atenas, las esposas de los ciudadanos votaban en la asamblea.',
      },
      answer: false,
      hint: {
        fr: 'Relis les conditions pour être citoyen.',
        es: 'Repasa las condiciones para ser ciudadano.',
      },
      explanation: {
        fr: 'Faux. Seuls les hommes sont citoyens. Les Athéniennes participent aux fêtes religieuses et transmettent la citoyenneté à leurs fils, mais elles ne votent pas.',
        es: 'Falso. Solo los hombres son ciudadanos. Las atenienses participan en las fiestas religiosas y transmiten la ciudadanía a sus hijos, pero no votan.',
      },
    },
    {
      id: 'exclus',
      kind: 'multi',
      prompt: {
        fr: 'Qui n’est pas citoyen à Athènes ?',
        es: '¿Quién no es ciudadano en Atenas?',
      },
      options: [
        { id: 'femmes', text: { fr: 'Les femmes', es: 'Las mujeres' } },
        { id: 'meteques', text: { fr: 'Les métèques', es: 'Los metecos' } },
        { id: 'esclaves', text: { fr: 'Les esclaves', es: 'Los esclavos' } },
        {
          id: 'pauvres',
          text: {
            fr: 'Les hommes pauvres nés de parents athéniens',
            es: 'Los hombres pobres nacidos de padres atenienses',
          },
        },
      ],
      answers: ['femmes', 'meteques', 'esclaves'],
      hint: {
        fr: 'La richesse ne fait pas partie des conditions.',
        es: 'La riqueza no forma parte de las condiciones.',
      },
      explanation: {
        fr: 'Les femmes, les métèques et les esclaves sont exclus. Un homme libre né de parents athéniens est citoyen, même pauvre.',
        es: 'Las mujeres, los metecos y los esclavos quedan excluidos. Un hombre libre nacido de padres atenienses es ciudadano, aunque sea pobre.',
      },
    },
    {
      id: 'ordre-grec',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range ces repères du plus ancien au plus récent.',
        es: 'Ordena estas referencias de la más antigua a la más reciente.',
      },
      items: [
        {
          id: 'homere',
          text: { fr: 'Poèmes d’Homère', es: 'Poemas de Homero' },
        },
        {
          id: 'massalia',
          text: { fr: 'Fondation de Massalia', es: 'Fundación de Massalia' },
        },
        {
          id: 'clisthene',
          text: {
            fr: 'Réformes de Clisthène à Athènes',
            es: 'Reformas de Clístenes en Atenas',
          },
        },
        {
          id: 'parthenon',
          text: {
            fr: 'Construction du Parthénon',
            es: 'Construcción del Partenón',
          },
        },
        {
          id: 'alexandre',
          text: {
            fr: 'Mort d’Alexandre le Grand',
            es: 'Muerte de Alejandro Magno',
          },
        },
      ],
      hint: {
        fr: 'Avant J.-C., le VIIIe siècle vient avant le Ve, qui vient avant le IVe.',
        es: 'Antes de Cristo, el siglo VIII va antes del V, que va antes del IV.',
      },
      explanation: {
        fr: 'Homère au VIIIe siècle, Massalia vers 600, Clisthène vers 508, le Parthénon de 447 à 432, la mort d’Alexandre en 323 avant J.-C.',
        es: 'Homero en el siglo VIII, Massalia hacia 600, Clístenes hacia 508, el Partenón de 447 a 432, la muerte de Alejandro en 323 a. C.',
      },
    },
    {
      id: 'duree-parthenon',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le Parthénon est bâti de 447 à 432 avant J.-C. Combien d’années durent les travaux ?',
        es: 'El Partenón se construye de 447 a 432 a. C. ¿Cuántos años duran las obras?',
      },
      answers: ['15'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Soustrais la plus petite année de la plus grande.',
        es: 'Resta el año menor del mayor.',
      },
      explanation: {
        fr: '447 − 432 = 15. Les travaux durent 15 ans.',
        es: '447 − 432 = 15. Las obras duran 15 años.',
      },
    },
    {
      id: 'siecle-pericles',
      kind: 'choice',
      prompt: {
        fr: 'Périclès meurt en 429 avant J.-C. C’est dans quel siècle ?',
        es: 'Pericles muere en 429 a. C. ¿En qué siglo es?',
      },
      options: [
        {
          id: 'cinquieme',
          text: { fr: 'Le Ve siècle avant J.-C.', es: 'El siglo V a. C.' },
        },
        {
          id: 'quatrieme',
          text: { fr: 'Le IVe siècle avant J.-C.', es: 'El siglo IV a. C.' },
        },
        {
          id: 'sixieme',
          text: { fr: 'Le VIe siècle avant J.-C.', es: 'El siglo VI a. C.' },
        },
      ],
      answer: 'cinquieme',
      hint: {
        fr: 'Regarde le chiffre des centaines et ajoute 1.',
        es: 'Mira la cifra de las centenas y suma 1.',
      },
      explanation: {
        fr: 'Le Ve siècle avant J.-C. va de 500 à 401 avant J.-C. : 429 en fait partie. Le chiffre des centaines est 4, et 4 + 1 = 5.',
        es: 'El siglo V a. C. va de 500 a 401 a. C.: 429 está dentro. La cifra de las centenas es 4, y 4 + 1 = 5.',
      },
    },
    {
      id: 'designer-strateges',
      kind: 'choice',
      prompt: {
        fr: 'Comment les dix stratèges sont-ils désignés ?',
        es: '¿Cómo se designa a los diez estrategos?',
      },
      options: [
        {
          id: 'elus',
          text: {
            fr: 'Ils sont élus par les citoyens.',
            es: 'Son elegidos por votación de los ciudadanos.',
          },
        },
        {
          id: 'sort',
          text: {
            fr: 'Ils sont tirés au sort.',
            es: 'Se eligen por sorteo.',
          },
        },
        {
          id: 'roi',
          text: {
            fr: 'Ils sont nommés par le roi.',
            es: 'Los nombra el rey.',
          },
        },
      ],
      answer: 'elus',
      hint: {
        fr: 'Confierais-tu une armée à quelqu’un choisi au hasard ?',
        es: '¿Le confiarías un ejército a alguien elegido al azar?',
      },
      explanation: {
        fr: 'Commander l’armée demande de l’expérience : les Athéniens élisent leurs stratèges. La plupart des autres charges sont tirées au sort. Athènes n’a pas de roi.',
        es: 'Mandar el ejército exige experiencia: los atenienses eligen por votación a sus estrategos. La mayoría de los demás cargos se sortea. Atenas no tiene rey.',
      },
    },
    {
      id: 'probleme-nikos',
      kind: 'choice',
      prompt: {
        fr: 'Nikos, citoyen d’Athènes, est potier. Ce matin, il ferme son atelier et monte sur la Pnyx. Que va-t-il y faire ?',
        es: 'Nikos, ciudadano de Atenas, es alfarero. Esta mañana cierra su taller y sube a la Pnyx. ¿Qué va a hacer allí?',
      },
      options: [
        {
          id: 'voter',
          text: {
            fr: 'Écouter les orateurs et voter à main levée',
            es: 'Escuchar a los oradores y votar a mano alzada',
          },
        },
        {
          id: 'depute',
          text: {
            fr: 'Élire un député qui votera les lois pour lui',
            es: 'Elegir a un diputado que votará las leyes por él',
          },
        },
        {
          id: 'theatre',
          text: {
            fr: 'Assister à une pièce de théâtre',
            es: 'Asistir a una obra de teatro',
          },
        },
      ],
      answer: 'voter',
      hint: {
        fr: 'La Pnyx est la colline où se réunit l’Ecclésia.',
        es: 'La Pnyx es la colina donde se reúne la Ecclésia.',
      },
      explanation: {
        fr: 'Sur la Pnyx se réunit l’assemblée. Nikos y vote lui-même les lois : à Athènes, la démocratie est directe, sans députés.',
        es: 'En la Pnyx se reúne la asamblea. Nikos vota allí él mismo las leyes: en Atenas, la democracia es directa, sin diputados.',
      },
    },
    {
      id: 'probleme-classes',
      kind: 'choice',
      prompt: {
        fr: 'Dans la classe de Sofía, tous les élèves votent pour choisir la sortie de fin d’année. Dans celle de Malik, les élèves élisent deux délégués qui choisiront. Quelle classe décide comme l’assemblée d’Athènes ?',
        es: 'En la clase de Sofía, todos los alumnos votan para elegir el paseo de fin de año. En la de Malik, los alumnos eligen a dos delegados que decidirán. ¿Qué clase decide como la asamblea de Atenas?',
      },
      options: [
        {
          id: 'sofia',
          text: {
            fr: 'Celle de Sofía : chacun vote directement.',
            es: 'La de Sofía: cada uno vota directamente.',
          },
        },
        {
          id: 'malik',
          text: {
            fr: 'Celle de Malik : on élit des représentants.',
            es: 'La de Malik: se eligen representantes.',
          },
        },
        {
          id: 'aucune',
          text: {
            fr: 'Aucune : à Athènes, un roi décidait.',
            es: 'Ninguna: en Atenas decidía un rey.',
          },
        },
      ],
      answer: 'sofia',
      hint: {
        fr: 'À Athènes, y avait-il des députés ?',
        es: 'En Atenas, ¿había diputados?',
      },
      explanation: {
        fr: 'À Athènes, les citoyens votent eux-mêmes : c’est une démocratie directe, comme dans la classe de Sofía. La classe de Malik ressemble aux démocraties d’aujourd’hui, où l’on élit des représentants.',
        es: 'En Atenas, los ciudadanos votan ellos mismos: es una democracia directa, como en la clase de Sofía. La clase de Malik se parece a las democracias de hoy, donde se eligen representantes.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-commun',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce que tous les Grecs ont en commun ?',
        es: '¿Qué tienen en común todos los griegos?',
      },
      options: [
        { id: 'langue', text: { fr: 'La langue', es: 'La lengua' } },
        { id: 'dieux', text: { fr: 'Les dieux', es: 'Los dioses' } },
        {
          id: 'homere',
          text: { fr: 'Les poèmes d’Homère', es: 'Los poemas de Homero' },
        },
        { id: 'roi', text: { fr: 'Un seul roi', es: 'Un solo rey' } },
        {
          id: 'lois',
          text: { fr: 'Les mêmes lois', es: 'Las mismas leyes' },
        },
      ],
      answers: ['langue', 'dieux', 'homere'],
      explanation: {
        fr: 'Les Grecs partagent la langue, les dieux et les poèmes d’Homère. Mais ils n’ont ni roi commun ni lois communes : chaque cité a les siennes.',
        es: 'Los griegos comparten la lengua, los dioses y los poemas de Homero. Pero no tienen un rey común ni leyes comunes: cada ciudad tiene las suyas.',
      },
    },
    {
      id: 'quiz-qui-vote',
      kind: 'choice',
      prompt: {
        fr: 'Qui vote les lois à Athènes au Ve siècle avant J.-C. ?',
        es: '¿Quién vota las leyes en Atenas en el siglo V a. C.?',
      },
      options: [
        {
          id: 'citoyens',
          text: {
            fr: 'Les citoyens réunis en assemblée',
            es: 'Los ciudadanos reunidos en asamblea',
          },
        },
        {
          id: 'tous',
          text: {
            fr: 'Tous les habitants, femmes et esclaves compris',
            es: 'Todos los habitantes, incluidos mujeres y esclavos',
          },
        },
        {
          id: 'pericles',
          text: { fr: 'Périclès, seul', es: 'Pericles, solo' },
        },
      ],
      answer: 'citoyens',
      explanation: {
        fr: 'Les lois sont votées à main levée par les citoyens réunis sur la Pnyx. Périclès peut convaincre, mais il ne décide pas seul. Les femmes et les esclaves ne votent pas.',
        es: 'Las leyes las votan a mano alzada los ciudadanos reunidos en la Pnyx. Pericles puede convencer, pero no decide solo. Las mujeres y los esclavos no votan.',
      },
    },
    {
      id: 'quiz-tirage',
      kind: 'truefalse',
      prompt: {
        fr: 'À Athènes, beaucoup de charges sont attribuées par tirage au sort.',
        es: 'En Atenas, muchos cargos se atribuyen por sorteo.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Les 500 membres de la Boulè, les juges et la plupart des magistrats sont tirés au sort. Seules quelques charges, comme celle de stratège, sont élues.',
        es: 'Verdadero. Los 500 miembros de la Boulè, los jueces y la mayoría de los magistrados se eligen por sorteo. Solo unos pocos cargos, como el de estratego, se eligen por votación.',
      },
    },
    {
      id: 'quiz-citoyen',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces habitants d’Athènes est citoyen ?',
        es: '¿Cuál de estos habitantes de Atenas es ciudadano?',
      },
      options: [
        {
          id: 'homme',
          text: {
            fr: 'Un homme libre né de parents athéniens',
            es: 'Un hombre libre nacido de padres atenienses',
          },
        },
        {
          id: 'femme',
          text: {
            fr: 'Une Athénienne mariée à un citoyen',
            es: 'Una ateniense casada con un ciudadano',
          },
        },
        {
          id: 'meteque',
          text: {
            fr: 'Un métèque qui a fait fortune',
            es: 'Un meteco que hizo fortuna',
          },
        },
        {
          id: 'esclave',
          text: {
            fr: 'Un esclave né à Athènes',
            es: 'Un esclavo nacido en Atenas',
          },
        },
      ],
      answer: 'homme',
      explanation: {
        fr: 'Il faut être un homme, libre, né de parents athéniens. Ni la fortune ni le lieu de naissance ne suffisent.',
        es: 'Hay que ser hombre, libre y nacido de padres atenienses. Ni la fortuna ni el lugar de nacimiento bastan.',
      },
    },
    {
      id: 'quiz-fetes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase.',
        es: 'Completa la oración.',
      },
      text: {
        fr: 'À Athènes, les {1} honorent Athéna. Les concours d’{2} honorent Zeus.',
        es: 'En Atenas, las {1} honran a Atenea. Las competencias de {2} honran a Zeus.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'Panathénées', es: 'Panateneas' },
            { fr: 'fêtes de Dionysos', es: 'fiestas de Dioniso' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'Alexandrie', es: 'Alejandría' },
            { fr: 'Olympie', es: 'Olimpia' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Les Panathénées sont la fête d’Athéna, protectrice d’Athènes. Les concours d’Olympie honorent Zeus.',
        es: 'Las Panateneas son la fiesta de Atenea, protectora de Atenas. Las competencias de Olimpia honran a Zeus.',
      },
    },
    {
      id: 'quiz-etapes-alexandre',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range les étapes de la vie d’Alexandre dans l’ordre.',
        es: 'Ordena las etapas de la vida de Alejandro.',
      },
      items: [
        {
          id: 'roi',
          text: {
            fr: 'Il devient roi de Macédoine.',
            es: 'Se vuelve rey de Macedonia.',
          },
        },
        {
          id: 'asie',
          text: { fr: 'Il passe en Asie.', es: 'Pasa a Asia.' },
        },
        {
          id: 'alexandrie',
          text: {
            fr: 'Il fonde Alexandrie, en Égypte.',
            es: 'Funda Alejandría, en Egipto.',
          },
        },
        {
          id: 'indus',
          text: {
            fr: 'Il franchit l’Indus.',
            es: 'Cruza el Indo.',
          },
        },
        {
          id: 'mort',
          text: {
            fr: 'Il meurt à Babylone.',
            es: 'Muere en Babilonia.',
          },
        },
      ],
      explanation: {
        fr: 'Roi en 336, passage en Asie en 334, Alexandrie en 331, l’Indus en 326, mort à Babylone en 323 avant J.-C.',
        es: 'Rey en 336, paso a Asia en 334, Alejandría en 331, el Indo en 326, muerte en Babilonia en 323 a. C.',
      },
    },
    {
      id: 'quiz-age-alexandre',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Alexandre naît en 356 avant J.-C. Il devient roi en 336 avant J.-C. Quel âge a-t-il alors ?',
        es: 'Alejandro nace en 356 a. C. Se vuelve rey en 336 a. C. ¿Qué edad tiene entonces?',
      },
      answers: ['20'],
      suffix: { fr: 'ans', es: 'años' },
      explanation: {
        fr: '356 − 336 = 20. Alexandre devient roi à 20 ans.',
        es: '356 − 336 = 20. Alejandro se vuelve rey a los 20 años.',
      },
    },
    {
      id: 'quiz-apres-alexandre',
      kind: 'choice',
      prompt: {
        fr: 'Que devient l’empire d’Alexandre après sa mort ?',
        es: '¿Qué pasa con el imperio de Alejandro después de su muerte?',
      },
      options: [
        {
          id: 'partage',
          text: {
            fr: 'Ses généraux se le partagent en plusieurs royaumes.',
            es: 'Sus generales se lo reparten en varios reinos.',
          },
        },
        {
          id: 'democratie',
          text: {
            fr: 'Il devient une grande démocratie.',
            es: 'Se vuelve una gran democracia.',
          },
        },
        {
          id: 'perses',
          text: {
            fr: 'Les rois perses le reprennent en entier.',
            es: 'Los reyes persas lo recuperan por completo.',
          },
        },
      ],
      answer: 'partage',
      explanation: {
        fr: 'L’empire est partagé entre les généraux d’Alexandre. La langue et la culture grecques restent présentes de l’Égypte jusqu’à l’Asie.',
        es: 'El imperio se reparte entre los generales de Alejandro. La lengua y la cultura griegas siguen presentes desde Egipto hasta Asia.',
      },
    },
  ],
  flashcards: [
    {
      id: 'cite',
      front: {
        fr: 'Qu’est-ce qu’une cité grecque ?',
        es: '¿Qué es una ciudad griega?',
      },
      back: {
        fr: 'Un petit État : une ville, sa campagne et ses lois.',
        es: 'Un Estado pequeño: una ciudad, su campo y sus leyes.',
      },
    },
    {
      id: 'democratie',
      front: {
        fr: 'Que veut dire « démocratie » ?',
        es: '¿Qué quiere decir «democracia»?',
      },
      back: {
        fr: 'Le pouvoir du peuple, c’est-à-dire des citoyens.',
        es: 'El poder del pueblo, es decir, de los ciudadanos.',
      },
    },
    {
      id: 'citoyen',
      front: {
        fr: 'Qui est citoyen à Athènes ?',
        es: '¿Quién es ciudadano en Atenas?',
      },
      back: {
        fr: 'Un homme libre né de parents athéniens.',
        es: 'Un hombre libre nacido de padres atenienses.',
      },
    },
    {
      id: 'exclus',
      front: {
        fr: 'Qui est exclu de la citoyenneté à Athènes ?',
        es: '¿Quién queda excluido de la ciudadanía en Atenas?',
      },
      back: {
        fr: 'Les femmes, les métèques et les esclaves.',
        es: 'Las mujeres, los metecos y los esclavos.',
      },
    },
    {
      id: 'pericles',
      front: {
        fr: 'Qui est Périclès ?',
        es: '¿Quién es Pericles?',
      },
      back: {
        fr: 'Un stratège athénien du Ve siècle avant J.-C., réélu une quinzaine d’années.',
        es: 'Un estratego ateniense del siglo V a. C., reelegido durante unos quince años.',
      },
    },
    {
      id: 'panathenees',
      front: {
        fr: 'Que sont les Panathénées ?',
        es: '¿Qué son las Panateneas?',
      },
      back: {
        fr: 'La grande fête d’Athènes en l’honneur d’Athéna.',
        es: 'La gran fiesta de Atenas en honor de Atenea.',
      },
    },
    {
      id: 'alexandre',
      front: {
        fr: 'Quand règne Alexandre le Grand, et jusqu’où va son empire ?',
        es: '¿Cuándo reina Alejandro Magno y hasta dónde llega su imperio?',
      },
      back: {
        fr: 'De 336 à 323 avant J.-C. ; de la Grèce jusqu’à l’Indus.',
        es: 'De 336 a 323 a. C.; desde Grecia hasta el Indo.',
      },
    },
  ],
}
