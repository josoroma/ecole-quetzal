import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_LA_REPUBLIQUE_ET_SES_VALEURS: Lesson = {
  slug: 'la-republique-et-ses-valeurs',
  title: {
    fr: 'Expliquer les valeurs de la République et la façon dont on y décide',
    es: 'Explicar los valores de la República francesa y cómo se decide en ella',
  },
  summary: {
    fr: 'Liberté, égalité, fraternité, laïcité : tu vas expliquer ces mots avec des situations de tous les jours. Puis tu verras comment les citoyens décident ensemble, de la commune jusqu’à la loi.',
    es: 'Libertad, igualdad, fraternidad, laicidad: vas a explicar estas palabras con situaciones de todos los días. Luego verás cómo los ciudadanos deciden juntos, desde el municipio hasta la ley.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais expliquer liberté, égalité et fraternité avec un exemple de tous les jours.',
      es: 'Sé explicar libertad, igualdad y fraternidad con un ejemplo de todos los días.',
    },
    {
      fr: 'Je sais dire ce qu’est la laïcité et ce qu’elle protège.',
      es: 'Sé decir qué es la laicidad y qué protege.',
    },
    {
      fr: 'Je sais distinguer un droit d’un devoir et dire que la loi s’applique à tous.',
      es: 'Sé distinguir un derecho de un deber y decir que la ley se aplica a todos.',
    },
    {
      fr: 'Je sais expliquer comment on décide en République : le vote, les élus, la commune.',
      es: 'Sé explicar cómo se decide en la República: el voto, los representantes elegidos, el municipio.',
    },
    {
      fr: 'Je sais reconnaître les symboles de la République.',
      es: 'Sé reconocer los símbolos de la República francesa.',
    },
  ],
  programme: ['emc-2024'],
  sections: [
    {
      id: 'la-devise',
      title: {
        fr: 'Expliquer la devise avec des cas de tous les jours',
        es: 'Explicar el lema con casos de todos los días',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En France, sur la façade de la mairie ou de l’école, trois mots sont gravés : **Liberté, Égalité, Fraternité**. C’est la **devise** de la République. Elle est écrite dans la Constitution, le texte qui fixe les règles de l’État.\n\nCes trois mots disent comment les habitants veulent vivre ensemble. On les comprend mieux avec des situations de tous les jours.',
            es: 'En Francia, en la fachada de la alcaldía o de la escuela hay tres palabras grabadas: **Libertad, Igualdad, Fraternidad** (*Liberté, Égalité, Fraternité*). Es el **lema** de la República. Está escrito en la Constitución, el texto que fija las reglas del Estado.\n\nEstas tres palabras dicen cómo quieren vivir juntos los habitantes. Se entienden mejor con situaciones de todos los días.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les trois mots de la devise',
            es: 'Las tres palabras del lema',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Ce qu’il veut dire', es: 'Qué quiere decir' },
            { fr: 'Un cas de tous les jours', es: 'Un caso de todos los días' },
          ],
          rows: [
            [
              { fr: 'Liberté', es: 'Libertad' },
              {
                fr: 'Chacun peut penser, parler, croire et agir comme il le choisit, sans faire de tort aux autres.',
                es: 'Cada persona puede pensar, hablar, creer y actuar como elija, sin hacer daño a los demás.',
              },
              {
                fr: 'Amara choisit le théâtre, son frère le football. Personne ne leur impose une activité.',
                es: 'Amara elige el teatro y su hermano el fútbol. Nadie les impone una actividad.',
              },
            ],
            [
              { fr: 'Égalité', es: 'Igualdad' },
              {
                fr: 'Tout le monde a les mêmes droits, et la même loi s’applique à tous.',
                es: 'Todas las personas tienen los mismos derechos, y la misma ley se aplica a todos.',
              },
              {
                fr: 'L’école publique accueille chaque enfant, riche ou pauvre, né en France ou ailleurs.',
                es: 'La escuela pública recibe a cada niño, rico o pobre, nacido en Francia o en otro lugar.',
              },
            ],
            [
              { fr: 'Fraternité', es: 'Fraternidad' },
              {
                fr: 'Se sentir lié aux autres et s’entraider.',
                es: 'Sentirse unido a los demás y ayudarse unos a otros.',
              },
              {
                fr: 'Après une inondation, des voisins hébergent une famille dont la maison est sous l’eau.',
                es: 'Después de una inundación, unos vecinos reciben en su casa a una familia cuya vivienda quedó bajo el agua.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La liberté a une limite',
            es: 'La libertad tiene un límite',
          },
          body: {
            fr: 'Être libre ne veut pas dire faire tout ce qu’on veut. La Déclaration des droits de l’homme et du citoyen de 1789 le dit : la liberté, c’est pouvoir faire tout ce qui ne nuit pas aux autres.\n\nInsulter un camarade ou publier sa photo sans lui demander lui fait du tort.',
            es: 'Ser libre no quiere decir hacer todo lo que uno quiere. La Declaración de los Derechos del Hombre y del Ciudadano de 1789 lo dice: la libertad consiste en poder hacer todo lo que no perjudique a los demás.\n\nInsultar a un compañero o publicar su foto sin preguntarle le hace daño.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Retrouve la devise parmi les symboles',
            es: 'Encuentra el lema entre los símbolos',
          },
          lab: { id: 'republic', view: 'symboles' },
          caption: {
            fr: 'La Constitution nomme le drapeau bleu, blanc, rouge, l’hymne (La Marseillaise) et la devise. Marianne et la fête nationale du 14 Juillet sont aussi des symboles de la République.',
            es: 'La Constitución nombra la bandera azul, blanca y roja, el himno (La Marsellesa) y el lema. Marianne y la fiesta nacional del 14 de julio también son símbolos de la República.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-liberte',
            kind: 'choice',
            prompt: {
              fr: 'Léo dit : « Je suis libre, donc je peux me moquer de qui je veux. » A-t-il raison ?',
              es: 'Leo dice: «Soy libre, así que puedo burlarme de quien quiera». ¿Tiene razón?',
            },
            options: [
              {
                id: 'limite',
                text: {
                  fr: 'Non : la liberté s’arrête là où elle fait du tort aux autres.',
                  es: 'No: la libertad termina donde empieza el daño a los demás.',
                },
              },
              {
                id: 'tout',
                text: {
                  fr: 'Oui : être libre, c’est pouvoir tout faire.',
                  es: 'Sí: ser libre es poder hacerlo todo.',
                },
              },
              {
                id: 'pour-rire',
                text: {
                  fr: 'Oui, si c’est seulement pour rire.',
                  es: 'Sí, si es solo para reírse.',
                },
              },
            ],
            answer: 'limite',
            hint: {
              fr: 'Relis la limite que fixe la Déclaration de 1789.',
              es: 'Vuelve a leer el límite que fija la Declaración de 1789.',
            },
            explanation: {
              fr: 'Se moquer de quelqu’un lui fait du tort, même « pour rire ». La liberté de Léo s’arrête là où commence le tort fait aux autres.',
              es: 'Burlarse de alguien le hace daño, aunque sea «para reírse». La libertad de Leo termina donde empieza el daño a los demás.',
            },
          },
        },
      ],
    },
    {
      id: 'la-laicite',
      title: {
        fr: 'Comprendre la laïcité : croire ou ne pas croire, librement',
        es: 'Entender la laicidad: creer o no creer, con libertad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans la classe de Yasmine, il y a des élèves chrétiens, musulmans, juifs, bouddhistes, et d’autres qui n’ont pas de religion. Tous suivent les mêmes leçons et jouent dans la même cour.\n\nLa Constitution dit que la France est une République **laïque**. La **laïcité** a deux faces. L’État ne choisit aucune religion et les traite toutes de la même façon. Chaque personne est libre de croire en une religion, d’en changer ou de n’en avoir aucune : c’est la **liberté de conscience**.',
            es: 'En la clase de Yasmine hay alumnos cristianos, musulmanes, judíos, budistas y otros que no tienen religión. Todos siguen las mismas lecciones y juegan en el mismo patio.\n\nLa Constitución dice que Francia es una República **laica**. La **laicidad** (*laïcité*) tiene dos caras. El Estado no elige ninguna religión y las trata a todas de la misma manera. Cada persona es libre de creer en una religión, de cambiarla o de no tener ninguna: es la **libertad de conciencia**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'La laïcité à l’école publique, en France',
            es: 'La laicidad en la escuela pública, en Francia',
          },
          headers: [
            { fr: 'La règle', es: 'La regla' },
            { fr: 'Ce qu’elle protège', es: 'Lo que protege' },
          ],
          rows: [
            [
              {
                fr: 'Les enseignants ne disent pas aux élèves ce qu’ils doivent croire.',
                es: 'Los docentes no les dicen a los alumnos qué deben creer.',
              },
              {
                fr: 'La liberté de chaque élève de se faire sa propre idée.',
                es: 'La libertad de cada alumno de formarse su propia idea.',
              },
            ],
            [
              {
                fr: 'L’école enseigne des savoirs. On peut y étudier l’histoire des religions sans en défendre aucune.',
                es: 'La escuela enseña conocimientos. Se puede estudiar la historia de las religiones sin defender ninguna.',
              },
              {
                fr: 'Le droit de tous à apprendre les mêmes choses.',
                es: 'El derecho de todos a aprender lo mismo.',
              },
            ],
            [
              {
                fr: 'Depuis une loi de 2004, les élèves ne portent pas de signe religieux ostensible, c’est-à-dire très visible.',
                es: 'Desde una ley de 2004, los alumnos no llevan símbolos religiosos ostensibles, es decir, muy visibles.',
              },
              {
                fr: 'Les élèves, qui ne subissent pas de pression à cause d’une religion.',
                es: 'A los alumnos, que no reciben presiones por causa de una religión.',
              },
            ],
            [
              {
                fr: 'Personne ne peut imposer sa croyance aux autres, ni se moquer de la leur.',
                es: 'Nadie puede imponer su creencia a los demás ni burlarse de la de ellos.',
              },
              {
                fr: 'Le respect entre élèves de toutes les croyances.',
                es: 'El respeto entre alumnos de todas las creencias.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'La loi de 1905 et le 9 décembre',
            es: 'La ley de 1905 y el 9 de diciembre',
          },
          body: {
            fr: 'La loi du 9 décembre 1905 a séparé les Églises et l’État. Depuis, l’État ne reconnaît aucune religion en particulier et ne paie plus les prêtres, les pasteurs ni les rabbins. L’Alsace et la Moselle font exception : elles ont gardé des règles plus anciennes.\n\nLe 9 décembre est devenu la journée de la laïcité dans les écoles.',
            es: 'La ley del 9 de diciembre de 1905 separó las Iglesias y el Estado. Desde entonces, el Estado no reconoce ninguna religión en particular y ya no paga a los sacerdotes, pastores ni rabinos. Alsacia y Mosela son la excepción: conservaron reglas más antiguas.\n\nEl 9 de diciembre se convirtió en el día de la laicidad en las escuelas.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Ailleurs dans le monde',
            es: 'En otros lugares del mundo',
          },
          body: {
            fr: 'Chaque pays règle la question à sa façon. La Constitution du Mexique dit, comme celle de la France, que la république est laïque. Celle du Costa Rica nomme une religion de l’État, la religion catholique, et garantit aussi la liberté des autres cultes.',
            es: 'Cada país resuelve la cuestión a su manera. La Constitución de México dice, como la de Francia, que la república es laica. La de Costa Rica nombra una religión del Estado, la católica, y garantiza también la libertad de los demás cultos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-laicite',
            kind: 'truefalse',
            prompt: {
              fr: 'La laïcité oblige chaque personne à n’avoir aucune religion.',
              es: 'La laicidad obliga a cada persona a no tener ninguna religión.',
            },
            answer: false,
            hint: {
              fr: 'La laïcité a deux faces : l’une concerne l’État, l’autre chaque personne.',
              es: 'La laicidad tiene dos caras: una tiene que ver con el Estado y la otra con cada persona.',
            },
            explanation: {
              fr: 'Faux. C’est l’État qui ne choisit aucune religion. Chaque personne reste libre de croire, de changer de religion ou de ne pas croire.',
              es: 'Falso. Es el Estado el que no elige ninguna religión. Cada persona sigue libre de creer, de cambiar de religión o de no creer.',
            },
          },
        },
      ],
    },
    {
      id: 'droits-et-devoirs',
      title: {
        fr: 'Distinguer les droits et les devoirs, avec une loi pour tous',
        es: 'Distinguir derechos y deberes, con una ley para todos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **droit**, c’est ce que la loi te permet ou te garantit : être soigné, aller à l’école, dire ce que tu penses. Un **devoir**, c’est ce que chacun doit faire pour que tous puissent vivre ensemble : respecter la loi, respecter les autres et ce qui appartient à tous.\n\nLes droits viennent avec des devoirs. Tu as le droit de t’exprimer et le devoir de ne pas insulter. Les adultes paient des impôts : cet argent paie, par exemple, les écoles publiques et les hôpitaux.',
            es: 'Un **derecho** es lo que la ley te permite o te garantiza: recibir atención médica, ir a la escuela, decir lo que piensas. Un **deber** es lo que cada persona tiene que hacer para que todos puedan vivir juntos: respetar la ley, respetar a los demás y lo que es de todos.\n\nLos derechos vienen con deberes. Tienes derecho a expresarte y el deber de no insultar. Los adultos pagan impuestos: ese dinero paga, por ejemplo, las escuelas públicas y los hospitales.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un droit, et le devoir qui va avec',
            es: 'Un derecho y el deber que lo acompaña',
          },
          headers: [
            { fr: 'Mon droit', es: 'Mi derecho' },
            { fr: 'Mon devoir', es: 'Mi deber' },
          ],
          rows: [
            [
              { fr: 'Dire ce que je pense', es: 'Decir lo que pienso' },
              {
                fr: 'Ne pas insulter ni menacer',
                es: 'No insultar ni amenazar',
              },
            ],
            [
              {
                fr: 'Être protégé contre la violence',
                es: 'Estar protegido contra la violencia',
              },
              { fr: 'Ne pas frapper les autres', es: 'No golpear a los demás' },
            ],
            [
              {
                fr: 'Profiter des parcs et des bibliothèques',
                es: 'Disfrutar de los parques y las bibliotecas',
              },
              {
                fr: 'Ne pas abîmer ce qui appartient à tous',
                es: 'No dañar lo que es de todos',
              },
            ],
            [
              {
                fr: 'Pratiquer une religion ou n’en pratiquer aucune',
                es: 'Practicar una religión o no practicar ninguna',
              },
              {
                fr: 'Respecter les croyances des autres',
                es: 'Respetar las creencias de los demás',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'La **loi** est la règle commune, votée pour tout le pays. Elle s’applique à tous de la même façon. Un maire, un ministre ou une vedette du football qui ne la respecte pas peut être jugé, comme n’importe qui. C’est l’**égalité devant la loi**.',
            es: 'La **ley** es la regla común, votada para todo el país. Se aplica a todos de la misma manera. Un alcalde, un ministro o una estrella del fútbol que no la respeta puede ser juzgado, como cualquier persona. Es la **igualdad ante la ley**.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Les textes qui écrivent les droits',
            es: 'Los textos que escriben los derechos',
          },
          body: {
            fr: 'En France, la Déclaration des droits de l’homme et du citoyen date de 1789. En 1948, à Paris, l’ONU adopte la Déclaration universelle des droits de l’homme, pour tous les pays du monde. En 1989, une convention de l’ONU fixe aussi les droits de l’enfant.',
            es: 'En Francia, la Declaración de los Derechos del Hombre y del Ciudadano es de 1789. En 1948, en París, la ONU aprueba la Declaración Universal de los Derechos Humanos, para todos los países del mundo. En 1989, una convención de la ONU fija también los derechos del niño.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-devoir',
            kind: 'choice',
            prompt: {
              fr: 'Lequel de ces exemples est un devoir ?',
              es: '¿Cuál de estos ejemplos es un deber?',
            },
            options: [
              {
                id: 'respecter',
                text: { fr: 'Respecter la loi', es: 'Respetar la ley' },
              },
              {
                id: 'soigne',
                text: {
                  fr: 'Être soigné quand on est malade',
                  es: 'Recibir atención médica cuando uno está enfermo',
                },
              },
              {
                id: 'exprimer',
                text: {
                  fr: 'Dire ce que l’on pense',
                  es: 'Decir lo que uno piensa',
                },
              },
            ],
            answer: 'respecter',
            hint: {
              fr: 'Un devoir, c’est ce que tu dois faire. Un droit, c’est ce qu’on te garantit.',
              es: 'Un deber es lo que tienes que hacer. Un derecho es lo que se te garantiza.',
            },
            explanation: {
              fr: 'Respecter la loi est un devoir pour tous. Être soigné et dire ce que l’on pense sont des droits.',
              es: 'Respetar la ley es un deber para todos. Recibir atención médica y decir lo que uno piensa son derechos.',
            },
          },
        },
      ],
    },
    {
      id: 'voter-et-elire',
      title: {
        fr: 'Décider ensemble : voter et élire',
        es: 'Decidir juntos: votar y elegir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ta classe doit choisir la sortie de fin d’année : le musée ou la forêt. Chacun vote, on compte les voix, et le choix qui en a le plus l’emporte. C’est la règle de la **majorité**.\n\nUn pays entier ne peut pas voter chaque jour sur chaque question. Les citoyens élisent donc des représentants, les **élus**, qui décident en leur nom pendant quelques années. Ensuite, on vote de nouveau. Ce pouvoir du peuple s’appelle la **démocratie**.',
            es: 'Tu clase tiene que elegir el paseo de fin de año: el museo o el bosque. Cada uno vota, se cuentan los votos y gana la opción que tiene más. Es la regla de la **mayoría**.\n\nUn país entero no puede votar cada día sobre cada asunto. Por eso los ciudadanos eligen representantes, que deciden en su nombre durante algunos años. Después se vuelve a votar. Este poder del pueblo se llama **democracia**.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'En France, tout citoyen peut voter à partir de 18 ans : c’est le **suffrage universel**.',
              es: 'En Francia, todo ciudadano puede votar a partir de los 18 años: es el **sufragio universal**.',
            },
            {
              fr: 'Le vote est **secret**. On choisit seul dans l’isoloir, puis on glisse l’enveloppe dans l’urne.',
              es: 'El voto es **secreto**. Cada persona elige sola en la cabina y luego mete el sobre en la urna.',
            },
            {
              fr: 'Voter n’est pas obligatoire en France. C’est un droit, et on dit aussi que c’est un devoir civique. En Belgique ou en Australie, voter est obligatoire.',
              es: 'En Francia votar no es obligatorio. Es un derecho, y también se dice que es un deber cívico. En Bélgica o en Australia, votar es obligatorio.',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le chemin d’une loi',
            es: 'El camino de una ley',
          },
          steps: [
            {
              text: {
                fr: 'Le gouvernement ou des parlementaires écrivent un texte : un projet ou une proposition de loi.',
                es: 'El gobierno o algunos parlamentarios escriben un texto: un proyecto o una propuesta de ley.',
              },
            },
            {
              text: {
                fr: 'Le **Parlement** discute le texte et peut le modifier. Il a deux assemblées : l’Assemblée nationale, avec les députés, et le Sénat, avec les sénateurs.',
                es: 'El **Parlamento** discute el texto y puede cambiarlo. Tiene dos cámaras: la Asamblea Nacional, con los diputados, y el Senado, con los senadores.',
              },
            },
            {
              text: {
                fr: 'Le Parlement vote. Si le texte est adopté, il devient une loi.',
                es: 'El Parlamento vota. Si el texto se aprueba, se convierte en ley.',
              },
            },
            {
              text: {
                fr: 'Le président de la République, élu pour cinq ans, **promulgue** la loi : il la signe pour qu’elle s’applique.',
                es: 'El presidente de la República, elegido por cinco años, **promulga** la ley: la firma para que se aplique.',
              },
            },
            {
              text: {
                fr: 'La loi est publiée au *Journal officiel*. À partir de là, elle s’applique à tout le monde.',
                es: 'La ley se publica en el *Journal officiel* (el diario oficial). A partir de ahí, se aplica a todo el mundo.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Qui est élu, et pour décider quoi ?',
            es: '¿Quién es elegido y para decidir qué?',
          },
          lab: { id: 'republic', view: 'institutions' },
          caption: {
            fr: 'Pour chaque institution, cherche qui l’élit et ce qu’elle décide.',
            es: 'En cada institución, busca quién la elige y qué decide.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lois',
            kind: 'choice',
            prompt: {
              fr: 'En France, qui vote les lois ?',
              es: 'En Francia, ¿quién vota las leyes?',
            },
            options: [
              {
                id: 'parlement',
                text: {
                  fr: 'Le Parlement : les députés et les sénateurs',
                  es: 'El Parlamento: los diputados y los senadores',
                },
              },
              {
                id: 'president',
                text: {
                  fr: 'Le président de la République, seul',
                  es: 'El presidente de la República, solo',
                },
              },
              {
                id: 'maires',
                text: { fr: 'Les maires', es: 'Los alcaldes' },
              },
            ],
            answer: 'parlement',
            hint: {
              fr: 'Relis la troisième étape du chemin d’une loi.',
              es: 'Vuelve a leer el tercer paso del camino de una ley.',
            },
            explanation: {
              fr: 'Le Parlement discute et vote les lois. Le président les promulgue ensuite, mais il ne les vote pas. Les maires décident pour leur commune.',
              es: 'El Parlamento discute y vota las leyes. Después el presidente las promulga, pero no las vota. Los alcaldes deciden para su municipio.',
            },
          },
        },
      ],
    },
    {
      id: 'la-commune',
      title: {
        fr: 'Voir la démocratie de près : la commune',
        es: 'Ver la democracia de cerca: el municipio',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La France compte près de 35 000 **communes**, du petit village à la grande ville. Tous les six ans, les habitants qui ont le droit de vote élisent le **conseil municipal**. Ce conseil élit ensuite le **maire** parmi ses membres.\n\nLa commune s’occupe de ce qui est tout près de toi : les bâtiments des écoles maternelles et élémentaires, la cantine, les rues, les parcs, la bibliothèque. À la mairie, on déclare aussi les naissances et on célèbre les mariages.',
            es: 'Francia tiene cerca de 35 000 **municipios** (*communes*), desde el pueblito hasta la gran ciudad. Cada seis años, los habitantes con derecho a voto eligen el **concejo municipal** (*conseil municipal*). Luego ese concejo elige al **alcalde** o a la alcaldesa (*maire*) entre sus miembros.\n\nEl municipio se ocupa de lo que está muy cerca de ti: los edificios de las escuelas de preescolar y primaria, el comedor escolar, las calles, los parques, la biblioteca. En la alcaldía también se registran los nacimientos y se celebran los matrimonios.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une piste cyclable pour aller à l’école',
            es: 'Una ciclovía para ir a la escuela',
          },
          steps: [
            {
              text: {
                fr: 'Des parents et des enfants demandent une piste cyclable : la route vers l’école est dangereuse à vélo.',
                es: 'Algunos padres y niños piden una ciclovía: la calle hacia la escuela es peligrosa en bicicleta.',
              },
            },
            {
              text: {
                fr: 'Le maire et des conseillers étudient le projet : son prix, son tracé, les arbres à garder.',
                es: 'El alcalde y algunos concejales estudian el proyecto: su precio, su recorrido, los árboles que hay que conservar.',
              },
            },
            {
              text: {
                fr: 'Le conseil municipal en débat en séance publique. Chaque habitant peut venir écouter.',
                es: 'El concejo municipal lo discute en sesión pública. Cualquier habitante puede ir a escuchar.',
              },
            },
            {
              text: {
                fr: 'Le conseil vote. Si la majorité dit oui, la commune fait les travaux.',
                es: 'El concejo vota. Si la mayoría dice que sí, el municipio hace las obras.',
              },
            },
            {
              text: {
                fr: 'Aux élections suivantes, les habitants jugent par leur vote le travail des élus.',
                es: 'En las elecciones siguientes, los habitantes juzgan con su voto el trabajo de los concejales.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Les enfants ont aussi leur conseil',
            es: 'Los niños también tienen su concejo',
          },
          body: {
            fr: 'Beaucoup de communes ont un conseil municipal des enfants ou des jeunes. Des élèves y sont élus par leurs camarades et proposent des projets au maire.',
            es: 'Muchos municipios franceses tienen un concejo municipal de niños o de jóvenes. Sus compañeros eligen a algunos alumnos, que proponen proyectos al alcalde.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Au Costa Rica', es: 'En Costa Rica' },
          body: {
            fr: 'Au Costa Rica, le pays est divisé en cantons. Chaque canton a une municipalité, avec un maire (*alcalde*) et un conseil (*concejo municipal*) élus par les habitants. Comme en France, les décisions de la vie de tous les jours se prennent tout près des habitants.',
            es: 'En Costa Rica, el país se divide en cantones. Cada cantón tiene una municipalidad, con un alcalde y un concejo municipal elegidos por los habitantes. Como en Francia, las decisiones de la vida diaria se toman muy cerca de la gente.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-maire',
            kind: 'choice',
            prompt: {
              fr: 'En France, qui élit le maire ?',
              es: 'En Francia, ¿quién elige al alcalde?',
            },
            options: [
              {
                id: 'conseil',
                text: {
                  fr: 'Le conseil municipal',
                  es: 'El concejo municipal',
                },
              },
              {
                id: 'habitants',
                text: {
                  fr: 'Les habitants, directement',
                  es: 'Los habitantes, directamente',
                },
              },
              {
                id: 'president',
                text: {
                  fr: 'Le président de la République',
                  es: 'El presidente de la República',
                },
              },
            ],
            answer: 'conseil',
            hint: {
              fr: 'Il y a deux votes, l’un après l’autre. Relis le premier paragraphe.',
              es: 'Hay dos votaciones, una después de la otra. Vuelve a leer el primer párrafo.',
            },
            explanation: {
              fr: 'Les habitants élisent le conseil municipal. Puis le conseil élit le maire parmi ses membres.',
              es: 'Los habitantes eligen el concejo municipal. Después el concejo elige al alcalde entre sus miembros.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La devise de la République est **Liberté, Égalité, Fraternité**. Avec le drapeau et La Marseillaise, elle est écrite dans la Constitution.',
      es: 'El lema de la República es **Libertad, Igualdad, Fraternidad**. Junto con la bandera y La Marsellesa, está escrito en la Constitución.',
    },
    {
      fr: 'La liberté s’arrête là où elle fait du tort aux autres.',
      es: 'La libertad termina donde empieza el daño a los demás.',
    },
    {
      fr: 'Avec la **laïcité**, l’État ne choisit aucune religion, et chacun est libre de croire ou de ne pas croire.',
      es: 'Con la **laicidad**, el Estado no elige ninguna religión, y cada persona es libre de creer o de no creer.',
    },
    {
      fr: 'Chacun a des droits et des devoirs, et la loi s’applique à tous de la même façon.',
      es: 'Cada persona tiene derechos y deberes, y la ley se aplica a todos de la misma manera.',
    },
    {
      fr: 'Dès 18 ans, les citoyens votent pour élire leurs représentants. Le conseil municipal élit le maire, et le Parlement vote les lois.',
      es: 'Desde los 18 años, los ciudadanos votan para elegir a sus representantes. El concejo municipal elige al alcalde y el Parlamento vota las leyes.',
    },
  ],
  terms: [
    {
      term: { fr: 'république', es: 'república' },
      definition: {
        fr: 'Un pays sans roi, où les dirigeants sont élus pour un temps limité.',
        es: 'Un país sin rey, donde los gobernantes son elegidos por un tiempo limitado.',
      },
    },
    {
      term: { fr: 'citoyen', es: 'ciudadano' },
      definition: {
        fr: 'Une personne de nationalité française qui, à 18 ans, peut voter et se présenter aux élections.',
        es: 'Una persona de nacionalidad francesa que, a los 18 años, puede votar y presentarse a las elecciones.',
      },
    },
    {
      term: { fr: 'laïcité', es: 'laïcité (laicidad)' },
      definition: {
        fr: 'L’État ne choisit aucune religion et laisse chacun libre de croire ou de ne pas croire.',
        es: 'El Estado no elige ninguna religión y deja a cada persona libre de creer o de no creer.',
      },
    },
    {
      term: { fr: 'loi', es: 'ley' },
      definition: {
        fr: 'Une règle votée par le Parlement, qui s’applique à tous dans le pays.',
        es: 'Una regla votada por el Parlamento, que se aplica a todos en el país.',
      },
    },
    {
      term: { fr: 'élu', es: 'representante elegido' },
      definition: {
        fr: 'Une personne choisie par un vote pour décider au nom des autres.',
        es: 'Una persona escogida por votación para decidir en nombre de los demás.',
      },
    },
    {
      term: { fr: 'suffrage universel', es: 'sufragio universal' },
      definition: {
        fr: 'Le droit de vote donné à tous les citoyens adultes.',
        es: 'El derecho a votar que tienen todos los ciudadanos adultos.',
      },
    },
    {
      term: { fr: 'commune', es: 'commune (municipio)' },
      definition: {
        fr: 'La plus petite division de la France, du village à la grande ville, dirigée par un maire.',
        es: 'La división más pequeña de Francia, del pueblo a la gran ciudad, dirigida por un alcalde.',
      },
    },
    {
      term: {
        fr: 'conseil municipal',
        es: 'conseil municipal (concejo municipal)',
      },
      definition: {
        fr: 'Le groupe d’élus qui décide pour la commune et qui élit le maire.',
        es: 'El grupo de representantes que decide por el municipio y que elige al alcalde.',
      },
    },
  ],
  practice: [
    {
      id: 'devise-cas',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à la situation qui le montre.',
        es: 'Une cada palabra con la situación que la muestra.',
      },
      pairs: [
        {
          id: 'liberte',
          left: { fr: 'Liberté', es: 'Libertad' },
          right: {
            fr: 'Amara choisit le théâtre, son frère le football.',
            es: 'Amara elige el teatro y su hermano el fútbol.',
          },
        },
        {
          id: 'egalite',
          left: { fr: 'Égalité', es: 'Igualdad' },
          right: {
            fr: 'L’école publique accueille chaque enfant, riche ou pauvre.',
            es: 'La escuela pública recibe a cada niño, rico o pobre.',
          },
        },
        {
          id: 'fraternite',
          left: { fr: 'Fraternité', es: 'Fraternidad' },
          right: {
            fr: 'Des voisins hébergent une famille dont la maison est inondée.',
            es: 'Unos vecinos reciben a una familia cuya casa se inundó.',
          },
        },
        {
          id: 'laicite',
          left: { fr: 'Laïcité', es: 'Laicidad' },
          right: {
            fr: 'L’État ne favorise aucune religion.',
            es: 'El Estado no favorece ninguna religión.',
          },
        },
      ],
      hint: {
        fr: 'Choisir, être traité pareil, s’entraider, ne favoriser aucune croyance : à quel mot va chaque idée ?',
        es: 'Elegir, recibir el mismo trato, ayudarse, no favorecer ninguna creencia: ¿a qué palabra va cada idea?',
      },
      explanation: {
        fr: 'Choisir son activité, c’est la liberté. Accueillir chaque enfant, c’est l’égalité. Aider des voisins, c’est la fraternité. Ne favoriser aucune religion, c’est la laïcité.',
        es: 'Elegir su actividad es libertad. Recibir a cada niño es igualdad. Ayudar a los vecinos es fraternidad. No favorecer ninguna religión es laicidad.',
      },
    },
    {
      id: 'texte-des-symboles',
      kind: 'choice',
      prompt: {
        fr: 'Quel texte nomme le drapeau, l’hymne et la devise de la République ?',
        es: '¿Qué texto nombra la bandera, el himno y el lema de la República?',
      },
      options: [
        {
          id: 'constitution',
          text: { fr: 'La Constitution', es: 'La Constitución' },
        },
        {
          id: 'declaration',
          text: {
            fr: 'La Déclaration des droits de l’homme et du citoyen',
            es: 'La Declaración de los Derechos del Hombre y del Ciudadano',
          },
        },
        {
          id: 'loi-1905',
          text: { fr: 'La loi de 1905', es: 'La ley de 1905' },
        },
        {
          id: 'reglement',
          text: {
            fr: 'Le règlement de l’école',
            es: 'El reglamento de la escuela',
          },
        },
      ],
      answer: 'constitution',
      hint: {
        fr: 'C’est le texte qui fixe les règles de l’État.',
        es: 'Es el texto que fija las reglas del Estado.',
      },
      explanation: {
        fr: 'La Constitution nomme le drapeau, La Marseillaise et la devise. La Déclaration de 1789 parle des droits, la loi de 1905 de la séparation des Églises et de l’État.',
        es: 'La Constitución nombra la bandera, La Marsellesa y el lema. La Declaración de 1789 habla de los derechos, y la ley de 1905, de la separación de las Iglesias y el Estado.',
      },
    },
    {
      id: 'droit-ou-devoir',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque exemple : est-ce un droit ou un devoir ?',
        es: 'Clasifica cada ejemplo: ¿es un derecho o un deber?',
      },
      categories: [
        { id: 'droit', label: { fr: 'Un droit', es: 'Un derecho' } },
        { id: 'devoir', label: { fr: 'Un devoir', es: 'Un deber' } },
      ],
      items: [
        {
          id: 'soigne',
          text: {
            fr: 'Être soigné quand on est malade',
            es: 'Recibir atención médica cuando uno está enfermo',
          },
          category: 'droit',
        },
        {
          id: 'penser',
          text: { fr: 'Dire ce que l’on pense', es: 'Decir lo que uno piensa' },
          category: 'droit',
        },
        {
          id: 'protege',
          text: {
            fr: 'Être protégé contre la violence',
            es: 'Estar protegido contra la violencia',
          },
          category: 'droit',
        },
        {
          id: 'religion',
          text: {
            fr: 'Pratiquer une religion ou n’en pratiquer aucune',
            es: 'Practicar una religión o no practicar ninguna',
          },
          category: 'droit',
        },
        {
          id: 'loi',
          text: { fr: 'Respecter la loi', es: 'Respetar la ley' },
          category: 'devoir',
        },
        {
          id: 'materiel',
          text: {
            fr: 'Ne pas abîmer le matériel de l’école',
            es: 'No dañar el material de la escuela',
          },
          category: 'devoir',
        },
        {
          id: 'impots',
          text: {
            fr: 'Payer ses impôts, une fois adulte',
            es: 'Pagar impuestos, una vez adulto',
          },
          category: 'devoir',
        },
        {
          id: 'croyances',
          text: {
            fr: 'Respecter les croyances des autres',
            es: 'Respetar las creencias de los demás',
          },
          category: 'devoir',
        },
      ],
      hint: {
        fr: 'Demande-toi : est-ce qu’on me le garantit, ou est-ce que je dois le faire ?',
        es: 'Pregúntate: ¿me lo garantizan o tengo que hacerlo yo?',
      },
      explanation: {
        fr: 'Être soigné, s’exprimer, être protégé et choisir sa croyance sont des droits. Respecter la loi, le matériel commun et les croyances des autres, et payer ses impôts sont des devoirs.',
        es: 'Recibir atención médica, expresarse, estar protegido y elegir su creencia son derechos. Respetar la ley, el material común y las creencias de los demás, y pagar impuestos son deberes.',
      },
    },
    {
      id: 'vote-obligatoire',
      kind: 'truefalse',
      prompt: {
        fr: 'En France, voter est obligatoire.',
        es: 'En Francia, votar es obligatorio.',
      },
      answer: false,
      hint: {
        fr: 'Relis la liste sur le vote : on y compare la France et d’autres pays.',
        es: 'Vuelve a leer la lista sobre el voto: compara Francia con otros países.',
      },
      explanation: {
        fr: 'Faux. En France, voter est un droit, et on dit que c’est un devoir civique, mais personne n’est puni s’il ne vote pas. En Belgique ou en Australie, voter est obligatoire.',
        es: 'Falso. En Francia, votar es un derecho, y se dice que es un deber cívico, pero nadie recibe un castigo si no vota. En Bélgica o en Australia, votar es obligatorio.',
      },
    },
    {
      id: 'laicite-a-l-ecole',
      kind: 'multi',
      prompt: {
        fr: 'À l’école publique, en France, quelles situations respectent la laïcité ?',
        es: 'En la escuela pública, en Francia, ¿qué situaciones respetan la laicidad?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'L’enseignante ne dit pas aux élèves ce qu’ils doivent croire.',
            es: 'La maestra no les dice a los alumnos qué deben creer.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'En histoire, la classe étudie des fêtes de plusieurs religions.',
            es: 'En historia, la clase estudia fiestas de varias religiones.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Un élève oblige un camarade à suivre sa religion.',
            es: 'Un alumno obliga a un compañero a seguir su religión.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Des élèves se moquent d’une camarade à cause de sa religion.',
            es: 'Unos alumnos se burlan de una compañera por su religión.',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Chaque élève est libre de croire en une religion ou en aucune.',
            es: 'Cada alumno es libre de creer en una religión o en ninguna.',
          },
        },
      ],
      answers: ['a', 'b', 'e'],
      hint: {
        fr: 'La laïcité protège la liberté de chacun. Cherche les situations où personne n’impose rien et où personne n’est rejeté.',
        es: 'La laicidad protege la libertad de cada uno. Busca las situaciones en las que nadie impone nada y nadie es rechazado.',
      },
      explanation: {
        fr: 'L’école peut faire étudier les religions sans en défendre aucune, et chacun reste libre de croire. Imposer sa religion ou se moquer de celle d’un autre va contre la laïcité.',
        es: 'La escuela puede hacer estudiar las religiones sin defender ninguna, y cada uno sigue libre de creer. Imponer su religión o burlarse de la de otro va contra la laicidad.',
      },
    },
    {
      id: 'completer-vote',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les phrases.',
        es: 'Completa las oraciones.',
      },
      text: {
        fr: 'En démocratie, les représentants sont {1} par les citoyens. Les lois sont votées par {2}. Le vote est {3} : personne ne voit ton choix dans l’isoloir.',
        es: 'En democracia, los representantes son {1} por los ciudadanos. Las leyes las vota {2}. El voto es {3}: nadie ve lo que eliges en la cabina.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'élus', es: 'elegidos' },
            { fr: 'nommés par le roi', es: 'nombrados por el rey' },
            { fr: 'tirés au sort', es: 'sorteados' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'le Parlement', es: 'el Parlamento' },
            { fr: 'le maire', es: 'el alcalde' },
            { fr: 'la police', es: 'la policía' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'secret', es: 'secreto' },
            { fr: 'public', es: 'público' },
            { fr: 'obligatoire', es: 'obligatorio' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Relis la liste sur le vote et le chemin d’une loi.',
        es: 'Vuelve a leer la lista sobre el voto y el camino de una ley.',
      },
      explanation: {
        fr: 'Les citoyens élisent leurs représentants. Le Parlement vote les lois. Le vote est secret pour que chacun choisisse librement.',
        es: 'Los ciudadanos eligen a sus representantes. El Parlamento vota las leyes. El voto es secreto para que cada uno elija con libertad.',
      },
    },
    {
      id: 'age-du-vote',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En France, à partir de quel âge un citoyen peut-il voter ?',
        es: 'En Francia, ¿a partir de qué edad puede votar un ciudadano?',
      },
      answers: ['18'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'C’est l’âge où l’on devient majeur.',
        es: 'Es la edad en la que uno se vuelve mayor de edad.',
      },
      explanation: {
        fr: 'Un citoyen français vote dès 18 ans, l’âge de la majorité.',
        es: 'Un ciudadano francés vota desde los 18 años, la edad de la mayoría de edad.',
      },
    },
    {
      id: 'chemin-d-une-loi',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes du chemin d’une loi.',
        es: 'Ordena los pasos del camino de una ley.',
      },
      items: [
        {
          id: 'ecrire',
          text: {
            fr: 'Le gouvernement ou des parlementaires écrivent un texte.',
            es: 'El gobierno o algunos parlamentarios escriben un texto.',
          },
        },
        {
          id: 'discuter',
          text: {
            fr: 'Le Parlement discute le texte et peut le modifier.',
            es: 'El Parlamento discute el texto y puede cambiarlo.',
          },
        },
        {
          id: 'voter',
          text: {
            fr: 'Le Parlement vote le texte.',
            es: 'El Parlamento vota el texto.',
          },
        },
        {
          id: 'promulguer',
          text: {
            fr: 'Le président de la République promulgue la loi.',
            es: 'El presidente de la República promulga la ley.',
          },
        },
        {
          id: 'appliquer',
          text: {
            fr: 'La loi est publiée et s’applique à tous.',
            es: 'La ley se publica y se aplica a todos.',
          },
        },
      ],
      hint: {
        fr: 'Un texte doit être écrit avant d’être discuté, et voté avant d’être signé.',
        es: 'Un texto tiene que escribirse antes de discutirse, y votarse antes de firmarse.',
      },
      explanation: {
        fr: 'On écrit le texte, le Parlement le discute puis le vote, le président le promulgue, et la loi publiée s’applique à tous.',
        es: 'Se escribe el texto, el Parlamento lo discute y luego lo vota, el presidente lo promulga y la ley publicada se aplica a todos.',
      },
    },
    {
      id: 'photo-sans-demander',
      kind: 'choice',
      prompt: {
        fr: 'Sacha a pris une photo drôle de Lou qui tombe dans une flaque. Il veut la publier sur Internet sans lui demander. Que dit le principe de liberté ?',
        es: 'Sacha tomó una foto graciosa de Lou cayéndose en un charco. Quiere publicarla en internet sin preguntarle. ¿Qué dice el principio de libertad?',
      },
      options: [
        {
          id: 'demander',
          text: {
            fr: 'Sacha doit demander à Lou : sa liberté s’arrête là où elle fait du tort à Lou.',
            es: 'Sacha tiene que preguntarle a Lou: su libertad termina donde empieza el daño a Lou.',
          },
        },
        {
          id: 'libre',
          text: {
            fr: 'Sacha est libre : il peut publier ce qu’il veut.',
            es: 'Sacha es libre: puede publicar lo que quiera.',
          },
        },
        {
          id: 'drole',
          text: {
            fr: 'Sacha peut la publier si la photo est vraiment drôle.',
            es: 'Sacha puede publicarla si la foto es muy graciosa.',
          },
        },
        {
          id: 'sans-nom',
          text: {
            fr: 'Sacha peut la publier s’il n’écrit pas le nom de Lou.',
            es: 'Sacha puede publicarla si no escribe el nombre de Lou.',
          },
        },
      ],
      answer: 'demander',
      hint: {
        fr: 'Demande-toi si cette photo peut faire du tort à Lou.',
        es: 'Pregúntate si esa foto puede hacerle daño a Lou.',
      },
      explanation: {
        fr: 'La photo peut faire rire les autres aux dépens de Lou, même sans son nom : on la reconnaît. Sacha doit demander à Lou et accepter un refus.',
        es: 'La foto puede hacer que los demás se rían de Lou, aunque no aparezca su nombre: se le reconoce. Sacha tiene que preguntarle a Lou y aceptar un no.',
      },
    },
    {
      id: 'projet-de-lina',
      kind: 'choice',
      prompt: {
        fr: 'Dans la commune de Lina, le conseil municipal hésite entre un skatepark et une bibliothèque. Lina a 10 ans. Que peut-elle faire ?',
        es: 'En el municipio de Lina, el concejo municipal duda entre una pista de patinetas y una biblioteca. Lina tiene 10 años. ¿Qué puede hacer?',
      },
      options: [
        {
          id: 'avis',
          text: {
            fr: 'Donner son avis : écrire au maire ou passer par le conseil municipal des enfants, s’il existe.',
            es: 'Dar su opinión: escribirle al alcalde o pasar por el concejo municipal de niños, si existe.',
          },
        },
        {
          id: 'voter',
          text: {
            fr: 'Voter aux élections municipales.',
            es: 'Votar en las elecciones municipales.',
          },
        },
        {
          id: 'decider',
          text: {
            fr: 'Décider à la place du conseil municipal.',
            es: 'Decidir en lugar del concejo municipal.',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Rien : les enfants n’ont pas de droits.',
            es: 'Nada: los niños no tienen derechos.',
          },
        },
      ],
      answer: 'avis',
      hint: {
        fr: 'À quel âge vote-t-on ? Et qui décide pour la commune ?',
        es: '¿A qué edad se vota? ¿Y quién decide por el municipio?',
      },
      explanation: {
        fr: 'Lina ne vote pas avant 18 ans, et c’est le conseil municipal qui décide. Elle a pourtant le droit de s’exprimer : elle peut donner son avis au maire ou au conseil des enfants.',
        es: 'Lina no vota antes de los 18 años, y es el concejo municipal quien decide. Pero tiene derecho a expresarse: puede dar su opinión al alcalde o al concejo de niños.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-egalite',
      kind: 'choice',
      prompt: {
        fr: 'Dans la devise, que veut dire « Égalité » ?',
        es: 'En el lema, ¿qué quiere decir «Igualdad»?',
      },
      options: [
        {
          id: 'droits',
          text: {
            fr: 'Chacun a les mêmes droits, et la même loi s’applique à tous.',
            es: 'Cada persona tiene los mismos derechos, y la misma ley se aplica a todos.',
          },
        },
        {
          id: 'argent',
          text: {
            fr: 'Tout le monde gagne la même somme d’argent.',
            es: 'Todo el mundo gana la misma cantidad de dinero.',
          },
        },
        {
          id: 'penser',
          text: {
            fr: 'Tout le monde doit penser la même chose.',
            es: 'Todo el mundo debe pensar lo mismo.',
          },
        },
        {
          id: 'metier',
          text: {
            fr: 'Tout le monde fait le même métier.',
            es: 'Todo el mundo tiene el mismo oficio.',
          },
        },
      ],
      answer: 'droits',
      explanation: {
        fr: 'L’égalité porte sur les droits et sur la loi. Chacun garde ses idées, son métier et ses revenus.',
        es: 'La igualdad se refiere a los derechos y a la ley. Cada uno conserva sus ideas, su oficio y sus ingresos.',
      },
    },
    {
      id: 'quiz-religion-de-l-etat',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans la République française, l’État choisit une religion officielle.',
        es: 'En la República francesa, el Estado elige una religión oficial.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. La République est laïque : l’État ne choisit aucune religion et respecte toutes les croyances.',
        es: 'Falso. La República es laica: el Estado no elige ninguna religión y respeta todas las creencias.',
      },
    },
    {
      id: 'quiz-qui-fait-quoi',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque institution à son rôle.',
        es: 'Une cada institución con su función.',
      },
      pairs: [
        {
          id: 'conseil',
          left: { fr: 'Le conseil municipal', es: 'El concejo municipal' },
          right: {
            fr: 'Vote les projets de la commune',
            es: 'Vota los proyectos del municipio',
          },
        },
        {
          id: 'maire',
          left: { fr: 'Le maire', es: 'El alcalde' },
          right: {
            fr: 'Dirige la commune et célèbre les mariages',
            es: 'Dirige el municipio y celebra los matrimonios',
          },
        },
        {
          id: 'parlement',
          left: { fr: 'Le Parlement', es: 'El Parlamento' },
          right: {
            fr: 'Discute et vote les lois',
            es: 'Discute y vota las leyes',
          },
        },
        {
          id: 'president',
          left: {
            fr: 'Le président de la République',
            es: 'El presidente de la República',
          },
          right: {
            fr: 'Est élu pour cinq ans et promulgue les lois',
            es: 'Es elegido por cinco años y promulga las leyes',
          },
        },
      ],
      explanation: {
        fr: 'Le conseil municipal vote pour la commune, le maire la dirige. Le Parlement vote les lois du pays, et le président, élu pour cinq ans, les promulgue.',
        es: 'El concejo municipal vota por el municipio y el alcalde lo dirige. El Parlamento vota las leyes del país, y el presidente, elegido por cinco años, las promulga.',
      },
    },
    {
      id: 'quiz-mandat-municipal',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour combien d’années le conseil municipal est-il élu ?',
        es: '¿Por cuántos años se elige el concejo municipal?',
      },
      answers: ['6'],
      suffix: { fr: 'ans', es: 'años' },
      explanation: {
        fr: 'Les habitants élisent le conseil municipal tous les six ans.',
        es: 'Los habitantes eligen el concejo municipal cada seis años.',
      },
    },
    {
      id: 'quiz-fraternite',
      kind: 'choice',
      prompt: {
        fr: 'Quelle situation montre la fraternité ?',
        es: '¿Qué situación muestra la fraternidad?',
      },
      options: [
        {
          id: 'aider',
          text: {
            fr: 'Des élèves aident un nouveau camarade à trouver sa place.',
            es: 'Unos alumnos ayudan a un compañero nuevo a encontrar su lugar.',
          },
        },
        {
          id: 'sport',
          text: {
            fr: 'Chacun choisit le sport qu’il préfère.',
            es: 'Cada uno elige el deporte que prefiere.',
          },
        },
        {
          id: 'regle',
          text: {
            fr: 'La même règle s’applique à tous les joueurs.',
            es: 'La misma regla se aplica a todos los jugadores.',
          },
        },
        {
          id: 'isoloir',
          text: {
            fr: 'On vote seul dans l’isoloir.',
            es: 'Se vota solo en la cabina.',
          },
        },
      ],
      answer: 'aider',
      explanation: {
        fr: 'S’entraider, c’est la fraternité. Choisir son sport montre la liberté, et la même règle pour tous montre l’égalité.',
        es: 'Ayudarse es la fraternidad. Elegir su deporte muestra la libertad, y la misma regla para todos muestra la igualdad.',
      },
    },
    {
      id: 'quiz-vote-secret',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi le vote est-il secret ?',
        es: '¿Por qué el voto es secreto?',
      },
      options: [
        {
          id: 'librement',
          text: {
            fr: 'Pour que chacun choisisse librement, sans pression des autres.',
            es: 'Para que cada uno elija con libertad, sin presión de los demás.',
          },
        },
        {
          id: 'vite',
          text: {
            fr: 'Pour que l’on compte les voix plus vite.',
            es: 'Para que los votos se cuenten más rápido.',
          },
        },
        {
          id: 'enfants',
          text: {
            fr: 'Pour que les enfants ne sachent pas qu’il y a une élection.',
            es: 'Para que los niños no sepan que hay una elección.',
          },
        },
        {
          id: 'resultat',
          text: {
            fr: 'Pour que personne ne connaisse le résultat.',
            es: 'Para que nadie conozca el resultado.',
          },
        },
      ],
      answer: 'librement',
      explanation: {
        fr: 'Personne ne sait pour qui tu votes, donc personne ne peut te forcer ni te punir pour ton choix. Le résultat, lui, est connu de tous.',
        es: 'Nadie sabe por quién votas, así que nadie puede obligarte ni castigarte por tu elección. El resultado, en cambio, lo conocen todos.',
      },
    },
    {
      id: 'quiz-loi-pour-tous',
      kind: 'truefalse',
      prompt: {
        fr: 'Une vedette du football qui enfreint la loi peut être jugée, comme n’importe qui.',
        es: 'Una estrella del fútbol que infringe la ley puede ser juzgada, como cualquier persona.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. La loi s’applique à tous de la même façon : c’est l’égalité devant la loi.',
        es: 'Verdadero. La ley se aplica a todos de la misma manera: es la igualdad ante la ley.',
      },
    },
    {
      id: 'quiz-symboles',
      kind: 'multi',
      prompt: {
        fr: 'Lesquels sont des symboles de la République française ?',
        es: '¿Cuáles son símbolos de la República francesa?',
      },
      options: [
        {
          id: 'drapeau',
          text: {
            fr: 'Le drapeau bleu, blanc, rouge',
            es: 'La bandera azul, blanca y roja',
          },
        },
        {
          id: 'marseillaise',
          text: { fr: 'La Marseillaise', es: 'La Marsellesa' },
        },
        { id: 'marianne', text: 'Marianne' },
        {
          id: 'tour-eiffel',
          text: { fr: 'La tour Eiffel', es: 'La torre Eiffel' },
        },
        {
          id: 'mont-blanc',
          text: { fr: 'Le mont Blanc', es: 'El Mont Blanc' },
        },
      ],
      answers: ['drapeau', 'marseillaise', 'marianne'],
      explanation: {
        fr: 'Le drapeau, La Marseillaise et Marianne sont des symboles de la République. La tour Eiffel est un monument célèbre et le mont Blanc une montagne : ce ne sont pas des symboles officiels.',
        es: 'La bandera, La Marsellesa y Marianne son símbolos de la República. La torre Eiffel es un monumento famoso y el Mont Blanc una montaña: no son símbolos oficiales.',
      },
    },
  ],
  flashcards: [
    {
      id: 'devise',
      front: {
        fr: 'Quelle est la devise de la République française ?',
        es: '¿Cuál es el lema de la República francesa?',
      },
      back: {
        fr: 'Liberté, Égalité, Fraternité.',
        es: 'Libertad, Igualdad, Fraternidad (Liberté, Égalité, Fraternité).',
      },
    },
    {
      id: 'limite-de-la-liberte',
      front: {
        fr: 'Où s’arrête la liberté ?',
        es: '¿Dónde termina la libertad?',
      },
      back: {
        fr: 'Là où elle fait du tort aux autres.',
        es: 'Donde empieza el daño a los demás.',
      },
    },
    {
      id: 'laicite',
      front: {
        fr: 'Que veut dire « laïcité » ?',
        es: '¿Qué quiere decir «laicidad»?',
      },
      back: {
        fr: 'L’État ne choisit aucune religion, et chacun est libre de croire ou de ne pas croire.',
        es: 'El Estado no elige ninguna religión, y cada persona es libre de creer o de no creer.',
      },
    },
    {
      id: 'droit-et-devoir',
      front: {
        fr: 'Donne un droit et le devoir qui va avec.',
        es: 'Da un derecho y el deber que lo acompaña.',
      },
      back: {
        fr: 'Le droit de dire ce que je pense, et le devoir de ne pas insulter.',
        es: 'El derecho a decir lo que pienso y el deber de no insultar.',
      },
    },
    {
      id: 'election-du-maire',
      front: {
        fr: 'Qui élit le maire ?',
        es: '¿Quién elige al alcalde?',
      },
      back: {
        fr: 'Le conseil municipal, lui-même élu par les habitants tous les six ans.',
        es: 'El concejo municipal, que a su vez eligen los habitantes cada seis años.',
      },
    },
    {
      id: 'vote-des-lois',
      front: {
        fr: 'Qui vote les lois en France ?',
        es: '¿Quién vota las leyes en Francia?',
      },
      back: {
        fr: 'Le Parlement : l’Assemblée nationale et le Sénat.',
        es: 'El Parlamento: la Asamblea Nacional y el Senado.',
      },
    },
    {
      id: 'age-du-vote',
      front: {
        fr: 'À quel âge un citoyen français peut-il voter ?',
        es: '¿A qué edad puede votar un ciudadano francés?',
      },
      back: { fr: 'À 18 ans.', es: 'A los 18 años.' },
    },
  ],
}
