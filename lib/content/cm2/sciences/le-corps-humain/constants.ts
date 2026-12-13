import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_LE_CORPS_HUMAIN: Lesson = {
  slug: 'le-corps-humain',
  title: {
    fr: 'Le corps humain : manger, respirer, faire circuler le sang',
    es: 'El cuerpo humano: comer, respirar, hacer circular la sangre',
  },
  summary: {
    fr: 'Après une course, ton cœur cogne, tu respires vite et tu as faim. Tu vas suivre le trajet des aliments et de l’air, voir ce que le sang transporte, puis mesurer ton pouls pour comprendre l’effort.',
    es: 'Después de una carrera, tu corazón late fuerte, respiras rápido y tienes hambre. Vas a seguir el camino de los alimentos y del aire, ver lo que transporta la sangre y medir tu pulso para entender el esfuerzo.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais décrire le trajet des aliments et dire où les nutriments passent dans le sang.',
      es: 'Sé describir el camino de los alimentos y decir dónde pasan los nutrientes a la sangre.',
    },
    {
      fr: 'Je sais décrire le trajet de l’air et dire quels gaz s’échangent dans les poumons.',
      es: 'Sé describir el camino del aire y decir qué gases se intercambian en los pulmones.',
    },
    {
      fr: 'Je sais dire ce que le sang transporte et quel organe le fait circuler.',
      es: 'Sé decir lo que transporta la sangre y qué órgano la hace circular.',
    },
    {
      fr: 'Je sais expliquer pourquoi le cœur et la respiration accélèrent pendant un effort.',
      es: 'Sé explicar por qué el corazón y la respiración se aceleran durante un esfuerzo.',
    },
    {
      fr: 'Je sais dire ce que le sommeil, une alimentation variée et le mouvement apportent au corps.',
      es: 'Sé decir lo que el sueño, una alimentación variada y el movimiento le aportan al cuerpo.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'besoins',
      title: {
        fr: 'Ce dont tes organes ont besoin',
        es: 'Lo que necesitan tus órganos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu viens de courir. Ton cœur cogne, tu respires vite, et dans une heure tu auras faim. Ces trois signes ont la même cause.\n\nTes muscles, ton cerveau et tous tes **organes** travaillent jour et nuit. Il leur faut des **nutriments**, qui viennent des aliments, et du **dioxygène**, un gaz qui vient de l’air. Avec les deux, ils obtiennent de l’énergie. Ils rejettent des déchets, dont un autre gaz : le **dioxyde de carbone**.',
            es: 'Acabas de correr. Tu corazón late fuerte, respiras rápido y dentro de una hora tendrás hambre. Estas tres señales tienen la misma causa.\n\nTus músculos, tu cerebro y todos tus **órganos** trabajan día y noche. Necesitan **nutrientes** (*nutriments*), que vienen de los alimentos, y **oxígeno** (en francés *dioxygène*), un gas que viene del aire. Con los dos obtienen energía. Expulsan desechos, entre ellos otro gas: el **dióxido de carbono**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois fonctions se partagent le travail',
            es: 'Tres funciones se reparten el trabajo',
          },
          headers: [
            { fr: 'Fonction', es: 'Función' },
            { fr: 'Ce qu’elle fait', es: 'Lo que hace' },
            { fr: 'Organes', es: 'Órganos' },
          ],
          rows: [
            [
              { fr: 'La digestion', es: 'La digestión' },
              {
                fr: 'Elle transforme les aliments en nutriments.',
                es: 'Transforma los alimentos en nutrientes.',
              },
              {
                fr: 'bouche, estomac, intestins',
                es: 'boca, estómago, intestinos',
              },
            ],
            [
              { fr: 'La respiration', es: 'La respiración' },
              {
                fr: 'Elle fait entrer le dioxygène et sortir le dioxyde de carbone.',
                es: 'Hace entrar el oxígeno y salir el dióxido de carbono.',
              },
              {
                fr: 'trachée, bronches, poumons',
                es: 'tráquea, bronquios, pulmones',
              },
            ],
            [
              {
                fr: 'La circulation du sang',
                es: 'La circulación de la sangre',
              },
              {
                fr: 'Elle transporte les nutriments, le dioxygène et les déchets.',
                es: 'Transporta los nutrientes, el oxígeno y los desechos.',
              },
              { fr: 'cœur, artères, veines', es: 'corazón, arterias, venas' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Des repas de temps en temps, des besoins tout le temps',
            es: 'Comidas de vez en cuando, necesidades todo el tiempo',
          },
          body: {
            fr: 'Tu manges trois ou quatre fois par jour. Tes organes, eux, ont besoin de nutriments à chaque instant, même la nuit. Le corps met donc des nutriments en réserve, et le sang les distribue sans arrêt.',
            es: 'Comes tres o cuatro veces al día. Tus órganos, en cambio, necesitan nutrientes a cada instante, incluso de noche. El cuerpo guarda entonces nutrientes en reserva, y la sangre los reparte sin parar.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Une question à garder',
            es: 'Una pregunta para guardar',
          },
          body: {
            fr: 'Pourquoi le cœur bat-il plus vite quand on court ? Écris ta réponse maintenant. Tu la vérifieras plus loin en mesurant ton pouls.',
            es: '¿Por qué el corazón late más rápido cuando uno corre? Escribe tu respuesta ahora. La vas a comprobar más adelante midiendo tu pulso.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-besoins',
            kind: 'choice',
            prompt: {
              fr: 'De quoi un muscle a-t-il besoin pour travailler ?',
              es: '¿Qué necesita un músculo para trabajar?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'De nutriments et de dioxygène',
                  es: 'Nutrientes y oxígeno',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'De dioxyde de carbone',
                  es: 'Dióxido de carbono',
                },
              },
              {
                id: 'c',
                text: { fr: 'Seulement d’eau', es: 'Solamente agua' },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'L’un vient des aliments, l’autre de l’air.',
              es: 'Uno viene de los alimentos y el otro del aire.',
            },
            explanation: {
              fr: 'Un muscle utilise des nutriments et du dioxygène pour obtenir de l’énergie. Le dioxyde de carbone est un déchet qu’il rejette.',
              es: 'Un músculo usa nutrientes y oxígeno para obtener energía. El dióxido de carbono es un desecho que expulsa.',
            },
          },
        },
      ],
    },
    {
      id: 'digestion',
      title: {
        fr: 'Suivre le trajet des aliments',
        es: 'Seguir el camino de los alimentos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Prends une bouchée de riz et de haricots. Elle va parcourir un long tube ouvert aux deux bouts : le **tube digestif**. Tout au long du trajet, elle est transformée.',
            es: 'Toma un bocado de arroz con frijoles. Va a recorrer un tubo largo abierto en los dos extremos: el **tubo digestivo** (*tube digestif*). A lo largo del camino se va transformando.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'D’une bouchée aux nutriments',
            es: 'De un bocado a los nutrientes',
          },
          steps: [
            {
              text: {
                fr: '**La bouche.** Les dents coupent et écrasent. La salive mouille les aliments et commence à les transformer.',
                es: '**La boca.** Los dientes cortan y trituran. La saliva moja los alimentos y empieza a transformarlos.',
              },
            },
            {
              text: {
                fr: '**L’œsophage.** Ce tube a des muscles qui poussent la bouchée vers l’estomac. Les aliments ne tombent pas : les astronautes avalent normalement, alors que rien ne tombe dans leur vaisseau.',
                es: '**El esófago.** Este tubo tiene músculos que empujan el bocado hacia el estómago. Los alimentos no caen: los astronautas tragan normalmente, aunque nada cae dentro de su nave.',
              },
            },
            {
              text: {
                fr: '**L’estomac.** Cette poche brasse les aliments pendant plusieurs heures avec des sucs digestifs. Ils deviennent une bouillie.',
                es: '**El estómago.** Esta bolsa mezcla los alimentos durante varias horas con jugos digestivos. Se convierten en una papilla.',
              },
            },
            {
              text: {
                fr: '**L’intestin grêle.** Long de plusieurs mètres, il termine la transformation. Les aliments sont devenus des nutriments, assez petits pour traverser sa paroi et **passer dans le sang**.',
                es: '**El intestino delgado.** Mide varios metros y termina la transformación. Los alimentos ya son nutrientes, tan pequeños que atraviesan su pared y **pasan a la sangre**.',
              },
            },
            {
              text: {
                fr: '**Le gros intestin.** Il récupère l’eau. Ce qui n’a pas été digéré forme les excréments, qui sortent par l’anus.',
                es: '**El intestino grueso.** Recupera el agua. Lo que no se digirió forma los excrementos, que salen por el ano.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le trajet des aliments dans le corps',
            es: 'El camino de los alimentos en el cuerpo',
          },
          lab: { id: 'body', system: 'digestion' },
          caption: {
            fr: 'Repère l’endroit où les nutriments quittent le tube digestif pour le sang.',
            es: 'Ubica el lugar donde los nutrientes salen del tubo digestivo hacia la sangre.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Deux idées à corriger', es: 'Dos ideas por corregir' },
          body: {
            fr: 'Le corps n’a pas un tuyau pour les solides et un autre pour les liquides. Ce que tu bois suit le même tube que ce que tu manges. L’urine ne vient pas directement des boissons : les reins la fabriquent en filtrant le sang.\n\nL’estomac ne fait pas toute la digestion. Le passage des nutriments vers le sang a lieu surtout dans l’intestin grêle.',
            es: 'El cuerpo no tiene un tubo para los sólidos y otro para los líquidos. Lo que bebes sigue el mismo tubo que lo que comes. La orina no viene directamente de las bebidas: los riñones la fabrican al filtrar la sangre.\n\nEl estómago no hace toda la digestión. El paso de los nutrientes a la sangre ocurre sobre todo en el intestino delgado.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-trajet-aliments',
            kind: 'order',
            prompt: {
              fr: 'Range les organes dans l’ordre où les aliments les traversent.',
              es: 'Ordena los órganos en el orden en que los alimentos los atraviesan.',
            },
            items: [
              { id: 'bouche', text: { fr: 'la bouche', es: 'la boca' } },
              { id: 'oesophage', text: { fr: 'l’œsophage', es: 'el esófago' } },
              { id: 'estomac', text: { fr: 'l’estomac', es: 'el estómago' } },
              {
                id: 'grele',
                text: { fr: 'l’intestin grêle', es: 'el intestino delgado' },
              },
              {
                id: 'gros',
                text: { fr: 'le gros intestin', es: 'el intestino grueso' },
              },
            ],
            hint: {
              fr: 'L’estomac vient avant les deux intestins, et le plus long des deux passe en premier.',
              es: 'El estómago va antes que los dos intestinos, y el más largo de los dos va primero.',
            },
            explanation: {
              fr: 'Bouche, œsophage, estomac, intestin grêle, gros intestin. Les nutriments passent dans le sang au niveau de l’intestin grêle.',
              es: 'Boca, esófago, estómago, intestino delgado, intestino grueso. Los nutrientes pasan a la sangre en el intestino delgado.',
            },
          },
        },
      ],
    },
    {
      id: 'respiration',
      title: {
        fr: 'Suivre le trajet de l’air',
        es: 'Seguir el camino del aire',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pose une main sur ta poitrine et inspire : elle se soulève. L’air entre par le nez ou la bouche et descend dans la **trachée**. Il passe ensuite dans deux **bronches**, une pour chaque **poumon**. Les bronches se divisent en tuyaux de plus en plus fins, jusqu’à des millions de petits sacs : les **alvéoles**.\n\nLa paroi d’une alvéole est très fine et entourée de sang. Le dioxygène de l’air la traverse et passe dans le sang. Dans l’autre sens, le dioxyde de carbone quitte le sang et repart avec l’air que tu expires.',
            es: 'Pon una mano sobre tu pecho e inspira: se levanta. El aire entra por la nariz o la boca y baja por la **tráquea**. Pasa después a dos **bronquios**, uno para cada **pulmón**. Los bronquios se dividen en tubos cada vez más finos, hasta llegar a millones de saquitos: los **alvéolos** (*alvéoles*).\n\nLa pared de un alvéolo es muy fina y está rodeada de sangre. El oxígeno del aire la atraviesa y pasa a la sangre. En el otro sentido, el dióxido de carbono sale de la sangre y se va con el aire que espiras.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le dioxygène dans l’air inspiré et dans l’air expiré',
            es: 'El oxígeno en el aire inspirado y en el aire espirado',
          },
          visual: {
            kind: 'bars',
            unit: { fr: 'litres sur 100', es: 'litros de cada 100' },
            data: [
              { label: { fr: 'air inspiré', es: 'aire inspirado' }, value: 21 },
              { label: { fr: 'air expiré', es: 'aire espirado' }, value: 16 },
            ],
          },
          caption: {
            fr: 'Sur 100 litres d’air inspiré, 21 sont du dioxygène. Dans 100 litres d’air expiré, il en reste environ 16.',
            es: 'De cada 100 litros de aire inspirado, 21 son oxígeno. En 100 litros de aire espirado quedan unos 16.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'On n’expire pas que du dioxyde de carbone',
            es: 'No se espira solo dióxido de carbono',
          },
          body: {
            fr: 'L’air que tu inspires n’est pas du dioxygène pur : il en contient environ un cinquième. L’air que tu expires en contient encore, un peu moins, avec davantage de dioxyde de carbone.\n\nLes poumons ne sont pas des ballons vides. Ils ressemblent à des éponges et ne se gonflent pas tout seuls. Le **diaphragme**, un muscle placé juste dessous, et les muscles des côtes les font se gonfler.',
            es: 'El aire que inspiras no es oxígeno puro: contiene más o menos una quinta parte. El aire que espiras todavía contiene, un poco menos, con más dióxido de carbono.\n\nLos pulmones no son globos vacíos. Se parecen a esponjas y no se inflan solos. El **diafragma**, un músculo situado justo debajo, y los músculos de las costillas hacen que se inflen.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le trajet de l’air dans le corps',
            es: 'El camino del aire en el cuerpo',
          },
          lab: { id: 'body', system: 'respiration' },
          caption: {
            fr: 'Suis l’air jusqu’aux alvéoles et regarde quels gaz changent de côté.',
            es: 'Sigue el aire hasta los alvéolos y mira qué gases cambian de lado.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-alveoles',
            kind: 'choice',
            prompt: {
              fr: 'Où le dioxygène passe-t-il de l’air au sang ?',
              es: '¿Dónde pasa el oxígeno del aire a la sangre?',
            },
            options: [
              {
                id: 'alveoles',
                text: {
                  fr: 'Dans les alvéoles des poumons',
                  es: 'En los alvéolos de los pulmones',
                },
              },
              {
                id: 'trachee',
                text: { fr: 'Dans la trachée', es: 'En la tráquea' },
              },
              {
                id: 'coeur',
                text: { fr: 'Dans le cœur', es: 'En el corazón' },
              },
              {
                id: 'estomac',
                text: { fr: 'Dans l’estomac', es: 'En el estómago' },
              },
            ],
            answer: 'alveoles',
            hint: {
              fr: 'Cherche l’endroit où l’air et le sang ne sont séparés que par une paroi très fine.',
              es: 'Busca el lugar donde el aire y la sangre solo están separados por una pared muy fina.',
            },
            explanation: {
              fr: 'L’échange a lieu dans les alvéoles, au bout des bronches. La trachée est un simple conduit, et l’air ne va ni dans le cœur ni dans l’estomac.',
              es: 'El intercambio ocurre en los alvéolos, al final de los bronquios. La tráquea es un simple conducto, y el aire no va ni al corazón ni al estómago.',
            },
          },
        },
      ],
    },
    {
      id: 'circulation',
      title: {
        fr: 'Le sang, un transport en circuit fermé',
        es: 'La sangre, un transporte en circuito cerrado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les nutriments entrent dans le sang par l’intestin grêle, le dioxygène par les poumons. Il reste à les livrer partout, jusqu’au bout des orteils. C’est le travail du sang.\n\nLe **cœur** est un muscle creux, gros comme ton poing. À chaque battement, il se contracte et pousse le sang dans des tuyaux : les **vaisseaux sanguins**. Les **artères** emportent le sang du cœur vers les organes. Les **veines** le ramènent au cœur. Entre les deux, des vaisseaux plus fins qu’un cheveu, les **capillaires**, laissent passer les nutriments et les gaz.\n\nLe sang ne sort jamais des vaisseaux : il tourne en **circuit fermé**.',
            es: 'Los nutrientes entran en la sangre por el intestino delgado y el oxígeno por los pulmones. Falta llevarlos a todas partes, hasta la punta de los dedos de los pies. Ese es el trabajo de la sangre.\n\nEl **corazón** es un músculo hueco, del tamaño de tu puño. En cada latido se contrae y empuja la sangre por unos tubos: los **vasos sanguíneos**. Las **arterias** (*artères*) llevan la sangre del corazón a los órganos. Las **venas** (*veines*) la devuelven al corazón. Entre unas y otras, vasos más finos que un cabello, los **capilares**, dejan pasar los nutrientes y los gases.\n\nLa sangre nunca sale de los vasos: da vueltas en **circuito cerrado**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que le sang transporte',
            es: 'Lo que transporta la sangre',
          },
          headers: [
            { fr: 'Il transporte', es: 'Transporta' },
            { fr: 'Depuis', es: 'Desde' },
            { fr: 'Vers', es: 'Hacia' },
          ],
          rows: [
            [
              { fr: 'le dioxygène', es: 'el oxígeno' },
              { fr: 'les poumons', es: 'los pulmones' },
              { fr: 'tous les organes', es: 'todos los órganos' },
            ],
            [
              { fr: 'les nutriments', es: 'los nutrientes' },
              { fr: 'l’intestin grêle', es: 'el intestino delgado' },
              { fr: 'tous les organes', es: 'todos los órganos' },
            ],
            [
              { fr: 'le dioxyde de carbone', es: 'el dióxido de carbono' },
              { fr: 'les organes', es: 'los órganos' },
              {
                fr: 'les poumons, qui le rejettent',
                es: 'los pulmones, que lo expulsan',
              },
            ],
            [
              { fr: 'd’autres déchets', es: 'otros desechos' },
              { fr: 'les organes', es: 'los órganos' },
              {
                fr: 'les reins, qui fabriquent l’urine',
                es: 'los riñones, que fabrican la orina',
              },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Un tour complet du sang',
            es: 'Una vuelta completa de la sangre',
          },
          steps: [
            {
              text: {
                fr: 'Le cœur pousse le sang vers les poumons. Le sang y laisse du dioxyde de carbone et se charge en dioxygène.',
                es: 'El corazón empuja la sangre hacia los pulmones. Allí la sangre deja dióxido de carbono y se carga de oxígeno.',
              },
            },
            {
              text: {
                fr: 'Le sang revient au cœur, qui le pousse cette fois vers tous les autres organes.',
                es: 'La sangre vuelve al corazón, que esta vez la empuja hacia todos los demás órganos.',
              },
            },
            {
              text: {
                fr: 'Dans les organes, il livre le dioxygène et les nutriments, et il emporte les déchets.',
                es: 'En los órganos entrega el oxígeno y los nutrientes, y se lleva los desechos.',
              },
            },
            {
              text: {
                fr: 'Il revient au cœur par les veines, et le tour recommence. Au repos, un tour complet dure environ une minute.',
                es: 'Vuelve al corazón por las venas, y la vuelta empieza de nuevo. En reposo, una vuelta completa dura más o menos un minuto.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le trajet du sang dans le corps',
            es: 'El camino de la sangre en el cuerpo',
          },
          lab: { id: 'body', system: 'circulation' },
          caption: {
            fr: 'Suis le sang à partir du cœur : il passe par les poumons avant de repartir vers les organes.',
            es: 'Sigue la sangre desde el corazón: pasa por los pulmones antes de salir hacia los órganos.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le sang n’est jamais bleu',
            es: 'La sangre nunca es azul',
          },
          body: {
            fr: 'Sur les schémas, on colorie en rouge le sang riche en dioxygène et en bleu celui qui en contient moins. C’est un code de couleurs. Le vrai sang est toujours rouge, plus clair ou plus sombre.\n\nLe cœur n’est pas tout à gauche. Il est près du milieu de la poitrine, entre les deux poumons, un peu décalé vers la gauche, avec la pointe tournée vers la gauche.',
            es: 'En los esquemas se pinta de rojo la sangre rica en oxígeno y de azul la que contiene menos. Es un código de colores. La sangre de verdad siempre es roja, más clara o más oscura.\n\nEl corazón no está del todo a la izquierda. Está cerca del centro del pecho, entre los dos pulmones, un poco corrido hacia la izquierda, con la punta dirigida hacia la izquierda.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-veine',
            kind: 'choice',
            prompt: {
              fr: 'Quel vaisseau ramène le sang des organes vers le cœur ?',
              es: '¿Qué vaso devuelve la sangre de los órganos al corazón?',
            },
            options: [
              { id: 'veine', text: { fr: 'Une veine', es: 'Una vena' } },
              { id: 'artere', text: { fr: 'Une artère', es: 'Una arteria' } },
              { id: 'bronche', text: { fr: 'Une bronche', es: 'Un bronquio' } },
            ],
            answer: 'veine',
            hint: {
              fr: 'L’autre vaisseau part du cœur.',
              es: 'El otro vaso sale del corazón.',
            },
            explanation: {
              fr: 'Les veines ramènent le sang au cœur. Les artères l’emportent du cœur vers les organes. Une bronche transporte de l’air, pas du sang.',
              es: 'Las venas devuelven la sangre al corazón. Las arterias la llevan del corazón a los órganos. Un bronquio transporta aire, no sangre.',
            },
          },
        },
      ],
    },
    {
      id: 'effort',
      title: {
        fr: 'Mesurer l’effet d’un effort',
        es: 'Medir el efecto de un esfuerzo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Reprends ta réponse du début : pourquoi le cœur bat-il plus vite quand on court ? Une mesure va t’aider à la vérifier.\n\nÀ chaque battement, le cœur envoie une vague de sang dans les artères. Tu peux la sentir au poignet : c’est le **pouls**.',
            es: 'Retoma tu respuesta del principio: ¿por qué el corazón late más rápido cuando uno corre? Una medición te va a ayudar a comprobarla.\n\nEn cada latido, el corazón envía una ola de sangre a las arterias. Puedes sentirla en la muñeca: es el **pulso** (*pouls*).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compte ton pouls avant et après un effort',
            es: 'Cuenta tu pulso antes y después de un esfuerzo',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Le nombre de battements par minute change-t-il après un effort ?',
                es: '**La pregunta.** ¿Cambia el número de latidos por minuto después de un esfuerzo?',
              },
            },
            {
              text: {
                fr: '**Ta prévision.** Écris ce que tu penses, avec un nombre si tu peux : « Je pense que mon pouls va… ».',
                es: '**Tu predicción.** Escribe lo que piensas, con un número si puedes: «Creo que mi pulso va a…».',
              },
            },
            {
              text: {
                fr: '**Trouver le pouls.** Pose l’index et le majeur sur l’intérieur du poignet, du côté du pouce. N’appuie pas avec le pouce : il a son propre pouls.',
                es: '**Encontrar el pulso.** Pon el índice y el dedo medio en la parte interior de la muñeca, del lado del pulgar. No aprietes con el pulgar: tiene su propio pulso.',
              },
            },
            {
              text: {
                fr: '**Au repos.** Reste assis deux minutes. Compte les battements pendant 15 secondes avec une montre, puis multiplie par 4 : tu obtiens les battements par minute.',
                es: '**En reposo.** Quédate sentado dos minutos. Cuenta los latidos durante 15 segundos con un reloj y multiplica por 4: obtienes los latidos por minuto.',
              },
            },
            {
              text: {
                fr: '**Après l’effort.** Saute sur place 30 fois. Compte tout de suite, de la même façon. Si tu te sens mal, arrête-toi et assieds-toi.',
                es: '**Después del esfuerzo.** Salta en el mismo lugar 30 veces. Cuenta enseguida, de la misma manera. Si te sientes mal, detente y siéntate.',
              },
            },
            {
              text: {
                fr: '**Après le repos.** Assieds-toi trois minutes et compte encore une fois.',
                es: '**Después del descanso.** Siéntate tres minutos y cuenta una vez más.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Range tes trois nombres dans un tableau et compare-les à ta prévision.',
                es: '**La conclusión.** Ordena tus tres números en una tabla y compáralos con tu predicción.',
              },
            },
          ],
        },
        {
          kind: 'visual',
          title: { fr: 'Les mesures de Sofía', es: 'Las mediciones de Sofía' },
          visual: {
            kind: 'bars',
            unit: { fr: 'battements par minute', es: 'latidos por minuto' },
            data: [
              { label: { fr: 'au repos', es: 'en reposo' }, value: 84 },
              {
                label: { fr: 'juste après l’effort', es: 'justo después' },
                value: 132,
              },
              {
                label: {
                  fr: 'après 3 min de repos',
                  es: 'tras 3 min de reposo',
                },
                value: 92,
              },
            ],
          },
          caption: {
            fr: 'Au repos, Sofía a compté 21 battements en 15 secondes : 21 × 4 = 84. Juste après l’effort, 33 battements : 33 × 4 = 132.',
            es: 'En reposo, Sofía contó 21 latidos en 15 segundos: 21 × 4 = 84. Justo después del esfuerzo, 33 latidos: 33 × 4 = 132.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce que montre la mesure',
            es: 'Lo que muestra la medición',
          },
          body: {
            fr: 'Pendant l’effort, les muscles travaillent plus. Ils demandent plus de dioxygène et de nutriments et produisent plus de dioxyde de carbone. Le cœur bat plus vite pour leur envoyer davantage de sang, et la respiration s’accélère pour échanger plus de gaz. Au repos, tout ralentit.',
            es: 'Durante el esfuerzo, los músculos trabajan más. Piden más oxígeno y nutrientes y producen más dióxido de carbono. El corazón late más rápido para enviarles más sangre, y la respiración se acelera para intercambiar más gases. En reposo, todo va más despacio.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pouls',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Tu comptes 24 battements en 15 secondes. Combien cela fait-il par minute ?',
              es: 'Cuentas 24 latidos en 15 segundos. ¿Cuántos son por minuto?',
            },
            answers: ['96'],
            suffix: { fr: 'battements par minute', es: 'latidos por minuto' },
            hint: {
              fr: 'Combien de fois 15 secondes dans une minute ?',
              es: '¿Cuántas veces caben 15 segundos en un minuto?',
            },
            explanation: {
              fr: 'Une minute, c’est 4 fois 15 secondes. 24 × 4 = 96 battements par minute.',
              es: 'Un minuto son 4 veces 15 segundos. 24 × 4 = 96 latidos por minuto.',
            },
          },
        },
      ],
    },
    {
      id: 'habitudes',
      title: {
        fr: 'Ce qui aide ton corps chaque jour',
        es: 'Lo que ayuda a tu cuerpo cada día',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Trois habitudes agissent sur les fonctions que tu viens d’étudier : dormir, manger varié et bouger.',
            es: 'Tres hábitos actúan sobre las funciones que acabas de estudiar: dormir, comer variado y moverse.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que chaque habitude apporte',
            es: 'Lo que aporta cada hábito',
          },
          headers: [
            { fr: 'Habitude', es: 'Hábito' },
            {
              fr: 'Ce qui se passe dans le corps',
              es: 'Lo que pasa en el cuerpo',
            },
            { fr: 'Un repère', es: 'Una referencia' },
          ],
          rows: [
            [
              { fr: 'Dormir', es: 'Dormir' },
              {
                fr: 'Pendant le sommeil, le corps grandit et se répare. Le cerveau range ce qu’il a appris.',
                es: 'Durante el sueño, el cuerpo crece y se repara. El cerebro ordena lo que aprendió.',
              },
              {
                fr: 'À dix ans, la plupart des enfants ont besoin de neuf à onze heures par nuit.',
                es: 'A los diez años, la mayoría de los niños necesita de nueve a once horas por noche.',
              },
            ],
            [
              { fr: 'Manger varié', es: 'Comer variado' },
              {
                fr: 'Chaque famille d’aliments apporte des nutriments différents. Aucune ne les apporte tous.',
                es: 'Cada grupo de alimentos aporta nutrientes diferentes. Ninguno los aporta todos.',
              },
              {
                fr: 'Plusieurs familles à chaque repas, et de l’eau pour boire.',
                es: 'Varios grupos en cada comida, y agua para beber.',
              },
            ],
            [
              { fr: 'Bouger', es: 'Moverse' },
              {
                fr: 'Le cœur et les muscles deviennent plus forts quand ils travaillent.',
                es: 'El corazón y los músculos se vuelven más fuertes cuando trabajan.',
              },
              {
                fr: 'L’Organisation mondiale de la santé conseille aux enfants au moins une heure par jour en moyenne d’une activité qui fait respirer plus vite.',
                es: 'La Organización Mundial de la Salud aconseja a los niños al menos una hora al día en promedio de una actividad que haga respirar más rápido.',
              },
            ],
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que les familles d’aliments apportent surtout',
            es: 'Lo que aportan sobre todo los grupos de alimentos',
          },
          headers: [
            { fr: 'Famille', es: 'Grupo' },
            { fr: 'Elle apporte surtout', es: 'Aporta sobre todo' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'Féculents', es: 'Cereales y tubérculos' },
              {
                fr: 'de l’énergie qui dure',
                es: 'energía que dura',
              },
              {
                fr: 'riz, pain, pâtes, tortillas de maïs, pommes de terre',
                es: 'arroz, pan, pastas, tortillas de maíz, papas',
              },
            ],
            [
              { fr: 'Fruits et légumes', es: 'Frutas y verduras' },
              {
                fr: 'des vitamines, des fibres, de l’eau',
                es: 'vitaminas, fibra, agua',
              },
              {
                fr: 'papaye, mangue, pomme, carotte, chou',
                es: 'papaya, mango, manzana, zanahoria, repollo',
              },
            ],
            [
              {
                fr: 'Viande, poisson, œufs, légumes secs',
                es: 'Carne, pescado, huevos, leguminosas',
              },
              {
                fr: 'des protéines, pour construire et réparer le corps',
                es: 'proteínas, para construir y reparar el cuerpo',
              },
              {
                fr: 'poulet, sardines, œufs, haricots noirs, lentilles',
                es: 'pollo, sardinas, huevos, frijoles negros, lentejas',
              },
            ],
            [
              { fr: 'Produits laitiers', es: 'Lácteos' },
              { fr: 'du calcium, pour les os', es: 'calcio, para los huesos' },
              { fr: 'lait, yaourt, fromage', es: 'leche, yogur, queso' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Une assiette de riz et de haricots',
            es: 'Un plato de arroz con frijoles',
          },
          body: {
            fr: 'Du riz et des haricots noirs dans la même assiette : un féculent et un aliment riche en protéines. Avec un morceau de fromage, une tranche de papaye et un verre d’eau, quatre familles sont réunies.\n\nLes sodas et les bonbons apportent beaucoup de sucre et presque rien d’autre. L’eau est la seule boisson dont le corps a besoin.',
            es: 'Arroz y frijoles negros en el mismo plato: un cereal y un alimento rico en proteínas. Con un pedazo de queso, una tajada de papaya y un vaso de agua, se reúnen cuatro grupos.\n\nLas gaseosas y los dulces aportan mucho azúcar y casi nada más. El agua es la única bebida que el cuerpo necesita.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-varie',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi manger des aliments de plusieurs familles ?',
              es: '¿Por qué comer alimentos de varios grupos?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Chaque famille apporte des nutriments différents.',
                  es: 'Cada grupo aporta nutrientes diferentes.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Une seule famille suffit, les autres sont pour le goût.',
                  es: 'Un solo grupo basta, los otros son para el sabor.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Pour manger de plus grandes quantités.',
                  es: 'Para comer cantidades más grandes.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Relis le tableau : que trouve-t-on dans chaque famille ?',
              es: 'Vuelve a leer la tabla: ¿qué se encuentra en cada grupo?',
            },
            explanation: {
              fr: 'Les féculents apportent surtout de l’énergie, les fruits et légumes des vitamines, d’autres aliments des protéines ou du calcium. Aucune famille n’apporte tout.',
              es: 'Los cereales y tubérculos aportan sobre todo energía, las frutas y verduras vitaminas, otros alimentos proteínas o calcio. Ningún grupo aporta todo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La **digestion** transforme les aliments en nutriments. Ils passent dans le sang à travers la paroi de l’**intestin grêle**.',
      es: 'La **digestión** transforma los alimentos en nutrientes. Pasan a la sangre a través de la pared del **intestino delgado**.',
    },
    {
      fr: 'L’air descend par la trachée et les bronches jusqu’aux **alvéoles** des poumons. Le dioxygène y passe dans le sang et le dioxyde de carbone en sort.',
      es: 'El aire baja por la tráquea y los bronquios hasta los **alvéolos** de los pulmones. Allí el oxígeno pasa a la sangre y el dióxido de carbono sale de ella.',
    },
    {
      fr: 'Le **cœur** pousse le sang dans un circuit fermé. Le sang livre aux organes les nutriments et le dioxygène, et emporte leurs déchets.',
      es: 'El **corazón** empuja la sangre en un circuito cerrado. La sangre entrega a los órganos los nutrientes y el oxígeno, y se lleva sus desechos.',
    },
    {
      fr: 'Pendant un effort, les muscles demandent plus de dioxygène et de nutriments : le cœur et la respiration **accélèrent**.',
      es: 'Durante un esfuerzo, los músculos piden más oxígeno y nutrientes: el corazón y la respiración **se aceleran**.',
    },
    {
      fr: 'Dormir assez, manger varié et bouger chaque jour aident ces trois fonctions.',
      es: 'Dormir lo suficiente, comer variado y moverse cada día ayudan a estas tres funciones.',
    },
  ],
  terms: [
    {
      term: { fr: 'nutriment', es: 'nutriment (nutriente)' },
      definition: {
        fr: 'Ce que deviennent les aliments après la digestion : des éléments assez petits pour passer dans le sang.',
        es: 'En lo que se convierten los alimentos después de la digestión: elementos tan pequeños que pasan a la sangre.',
      },
    },
    {
      term: { fr: 'tube digestif', es: 'tube digestif (tubo digestivo)' },
      definition: {
        fr: 'Le long tube que suivent les aliments, de la bouche à l’anus.',
        es: 'El tubo largo que siguen los alimentos, de la boca al ano.',
      },
    },
    {
      term: { fr: 'intestin grêle', es: 'intestin grêle (intestino delgado)' },
      definition: {
        fr: 'La partie du tube digestif où les nutriments passent dans le sang.',
        es: 'La parte del tubo digestivo donde los nutrientes pasan a la sangre.',
      },
    },
    {
      term: { fr: 'dioxygène', es: 'dioxygène (oxígeno)' },
      definition: {
        fr: 'Le gaz de l’air dont les organes ont besoin.',
        es: 'El gas del aire que necesitan los órganos.',
      },
    },
    {
      term: { fr: 'alvéole', es: 'alvéole (alvéolo)' },
      definition: {
        fr: 'Un tout petit sac au bout des bronches, où l’air et le sang échangent leurs gaz.',
        es: 'Un saquito al final de los bronquios, donde el aire y la sangre intercambian sus gases.',
      },
    },
    {
      term: { fr: 'artère', es: 'artère (arteria)' },
      definition: {
        fr: 'Un vaisseau qui emporte le sang du cœur vers les organes.',
        es: 'Un vaso que lleva la sangre del corazón a los órganos.',
      },
    },
    {
      term: { fr: 'veine', es: 'veine (vena)' },
      definition: {
        fr: 'Un vaisseau qui ramène le sang des organes vers le cœur.',
        es: 'Un vaso que devuelve la sangre de los órganos al corazón.',
      },
    },
    {
      term: { fr: 'pouls', es: 'pouls (pulso)' },
      definition: {
        fr: 'Les battements du cœur qu’on sent dans une artère, au poignet par exemple.',
        es: 'Los latidos del corazón que se sienten en una arteria, por ejemplo en la muñeca.',
      },
    },
  ],
  practice: [
    {
      id: 'trajet-air',
      kind: 'order',
      prompt: {
        fr: 'Range ces organes dans l’ordre où l’air inspiré les traverse.',
        es: 'Ordena estos órganos en el orden en que el aire inspirado los atraviesa.',
      },
      items: [
        { id: 'nez', text: { fr: 'le nez', es: 'la nariz' } },
        { id: 'trachee', text: { fr: 'la trachée', es: 'la tráquea' } },
        { id: 'bronches', text: { fr: 'les bronches', es: 'los bronquios' } },
        { id: 'alveoles', text: { fr: 'les alvéoles', es: 'los alvéolos' } },
      ],
      hint: {
        fr: 'Les tuyaux deviennent de plus en plus fins.',
        es: 'Los tubos se vuelven cada vez más finos.',
      },
      explanation: {
        fr: 'L’air entre par le nez, descend dans la trachée, passe dans les bronches et arrive aux alvéoles.',
        es: 'El aire entra por la nariz, baja por la tráquea, pasa a los bronquios y llega a los alvéolos.',
      },
    },
    {
      id: 'organe-role',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque organe à ce qu’il fait.',
        es: 'Une cada órgano con lo que hace.',
      },
      pairs: [
        {
          id: 'dents',
          left: { fr: 'les dents', es: 'los dientes' },
          right: {
            fr: 'coupent et écrasent les aliments',
            es: 'cortan y trituran los alimentos',
          },
        },
        {
          id: 'estomac',
          left: { fr: 'l’estomac', es: 'el estómago' },
          right: {
            fr: 'brasse les aliments avec des sucs digestifs',
            es: 'mezcla los alimentos con jugos digestivos',
          },
        },
        {
          id: 'grele',
          left: { fr: 'l’intestin grêle', es: 'el intestino delgado' },
          right: {
            fr: 'laisse passer les nutriments dans le sang',
            es: 'deja pasar los nutrientes a la sangre',
          },
        },
        {
          id: 'poumons',
          left: { fr: 'les poumons', es: 'los pulmones' },
          right: {
            fr: 'échangent des gaz entre l’air et le sang',
            es: 'intercambian gases entre el aire y la sangre',
          },
        },
        {
          id: 'coeur',
          left: { fr: 'le cœur', es: 'el corazón' },
          right: {
            fr: 'pousse le sang dans les vaisseaux',
            es: 'empuja la sangre por los vasos',
          },
        },
      ],
      hint: {
        fr: 'Commence par les organes du tube digestif, dans l’ordre du trajet.',
        es: 'Empieza por los órganos del tubo digestivo, en el orden del camino.',
      },
      explanation: {
        fr: 'Les dents écrasent, l’estomac brasse, l’intestin grêle laisse passer les nutriments. Les poumons échangent les gaz et le cœur pousse le sang.',
        es: 'Los dientes trituran, el estómago mezcla, el intestino delgado deja pasar los nutrientes. Los pulmones intercambian los gases y el corazón empuja la sangre.',
      },
    },
    {
      id: 'trois-fonctions',
      kind: 'classify',
      prompt: {
        fr: 'À quelle fonction chaque organe participe-t-il ?',
        es: '¿En qué función participa cada órgano?',
      },
      categories: [
        { id: 'digestion', label: { fr: 'Digestion', es: 'Digestión' } },
        { id: 'respiration', label: { fr: 'Respiration', es: 'Respiración' } },
        { id: 'circulation', label: { fr: 'Circulation', es: 'Circulación' } },
      ],
      items: [
        {
          id: 'oesophage',
          text: { fr: 'l’œsophage', es: 'el esófago' },
          category: 'digestion',
        },
        {
          id: 'trachee',
          text: { fr: 'la trachée', es: 'la tráquea' },
          category: 'respiration',
        },
        {
          id: 'coeur',
          text: { fr: 'le cœur', es: 'el corazón' },
          category: 'circulation',
        },
        {
          id: 'estomac',
          text: { fr: 'l’estomac', es: 'el estómago' },
          category: 'digestion',
        },
        {
          id: 'bronches',
          text: { fr: 'les bronches', es: 'los bronquios' },
          category: 'respiration',
        },
        {
          id: 'arteres',
          text: { fr: 'les artères', es: 'las arterias' },
          category: 'circulation',
        },
        {
          id: 'grele',
          text: { fr: 'l’intestin grêle', es: 'el intestino delgado' },
          category: 'digestion',
        },
        {
          id: 'veines',
          text: { fr: 'les veines', es: 'las venas' },
          category: 'circulation',
        },
      ],
      hint: {
        fr: 'Demande-toi ce qui passe dans l’organe : des aliments, de l’air ou du sang ?',
        es: 'Pregúntate qué pasa por el órgano: ¿alimentos, aire o sangre?',
      },
      explanation: {
        fr: 'Les aliments passent par l’œsophage, l’estomac et l’intestin grêle. L’air passe par la trachée et les bronches. Le sang passe par le cœur, les artères et les veines.',
        es: 'Los alimentos pasan por el esófago, el estómago y el intestino delgado. El aire pasa por la tráquea y los bronquios. La sangre pasa por el corazón, las arterias y las venas.',
      },
    },
    {
      id: 'sang-transporte',
      kind: 'multi',
      prompt: {
        fr: 'Que transporte le sang ?',
        es: '¿Qué transporta la sangre?',
      },
      options: [
        { id: 'dioxygene', text: { fr: 'Du dioxygène', es: 'Oxígeno' } },
        {
          id: 'aliments',
          text: {
            fr: 'Des morceaux d’aliments',
            es: 'Pedazos de alimentos',
          },
        },
        { id: 'nutriments', text: { fr: 'Des nutriments', es: 'Nutrientes' } },
        {
          id: 'dioxyde',
          text: { fr: 'Du dioxyde de carbone', es: 'Dióxido de carbono' },
        },
        {
          id: 'excrements',
          text: { fr: 'Des excréments', es: 'Excrementos' },
        },
      ],
      answers: ['dioxygene', 'nutriments', 'dioxyde'],
      hint: {
        fr: 'Pense à ce qu’il livre aux organes, puis à ce qu’il en ramène.',
        es: 'Piensa en lo que les entrega a los órganos y luego en lo que se lleva de ellos.',
      },
      explanation: {
        fr: 'Le sang livre le dioxygène et les nutriments, et emporte le dioxyde de carbone. Les aliments doivent d’abord devenir des nutriments. Les excréments restent dans le tube digestif.',
        es: 'La sangre entrega el oxígeno y los nutrientes, y se lleva el dióxido de carbono. Los alimentos tienen que convertirse primero en nutrientes. Los excrementos se quedan en el tubo digestivo.',
      },
    },
    {
      id: 'deux-tuyaux',
      kind: 'truefalse',
      prompt: {
        fr: 'L’eau que tu bois descend par un autre tuyau que les aliments.',
        es: 'El agua que bebes baja por un tubo distinto al de los alimentos.',
      },
      answer: false,
      hint: {
        fr: 'Combien de tubes partent de la bouche vers l’estomac ?',
        es: '¿Cuántos tubos salen de la boca hacia el estómago?',
      },
      explanation: {
        fr: 'Faux. Les boissons et les aliments suivent le même tube digestif. L’eau passe dans le sang par l’intestin, et les reins fabriquent l’urine en filtrant le sang.',
        es: 'Falso. Las bebidas y los alimentos siguen el mismo tubo digestivo. El agua pasa a la sangre por el intestino, y los riñones fabrican la orina al filtrar la sangre.',
      },
    },
    {
      id: 'texte-echanges',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bons mots.',
        es: 'Completa con las palabras correctas.',
      },
      text: {
        fr: 'Dans les alvéoles, le {1} passe de l’air au sang, et le {2} passe du sang à l’air. Le {3} pousse ensuite le sang vers les organes.',
        es: 'En los alvéolos, el {1} pasa del aire a la sangre, y el {2} pasa de la sangre al aire. El {3} empuja después la sangre hacia los órganos.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'dioxygène', es: 'oxígeno' },
            { fr: 'dioxyde de carbone', es: 'dióxido de carbono' },
            { fr: 'nutriment', es: 'nutriente' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'dioxygène', es: 'oxígeno' },
            { fr: 'dioxyde de carbone', es: 'dióxido de carbono' },
            { fr: 'nutriment', es: 'nutriente' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'poumon', es: 'pulmón' },
            { fr: 'diaphragme', es: 'diafragma' },
            { fr: 'cœur', es: 'corazón' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Le gaz utile entre dans le sang, le gaz déchet en sort.',
        es: 'El gas útil entra en la sangre, el gas de desecho sale.',
      },
      explanation: {
        fr: 'Le dioxygène entre dans le sang, le dioxyde de carbone en sort. Le cœur est la pompe qui fait circuler le sang.',
        es: 'El oxígeno entra en la sangre, el dióxido de carbono sale. El corazón es la bomba que hace circular la sangre.',
      },
    },
    {
      id: 'pouls-amadou',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Amadou compte 19 battements en 15 secondes. Quel est son pouls ?',
        es: 'Amadou cuenta 19 latidos en 15 segundos. ¿Cuál es su pulso?',
      },
      answers: ['76'],
      suffix: { fr: 'battements par minute', es: 'latidos por minuto' },
      hint: {
        fr: 'Une minute, c’est quatre fois 15 secondes.',
        es: 'Un minuto son cuatro veces 15 segundos.',
      },
      explanation: {
        fr: '19 × 4 = 76 battements par minute.',
        es: '19 × 4 = 76 latidos por minuto.',
      },
    },
    {
      id: 'sens-artere',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel sens le sang circule-t-il dans une artère ?',
        es: '¿En qué sentido circula la sangre en una arteria?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Du cœur vers les organes',
            es: 'Del corazón a los órganos',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Des organes vers le cœur',
            es: 'De los órganos al corazón',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Dans un sens, puis dans l’autre',
            es: 'En un sentido y luego en el otro',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Le pouls se sent dans une artère : d’où vient la vague de sang ?',
        es: 'El pulso se siente en una arteria: ¿de dónde viene la ola de sangre?',
      },
      explanation: {
        fr: 'Une artère emporte le sang du cœur vers les organes. Le retour se fait par les veines. Le sang circule toujours dans le même sens.',
        es: 'Una arteria lleva la sangre del corazón a los órganos. El regreso se hace por las venas. La sangre circula siempre en el mismo sentido.',
      },
    },
    {
      id: 'schema-bleu',
      kind: 'choice',
      prompt: {
        fr: 'Sur un schéma, certaines veines sont coloriées en bleu. Pourquoi ?',
        es: 'En un esquema, algunas venas están pintadas de azul. ¿Por qué?',
      },
      options: [
        {
          id: 'code',
          text: {
            fr: 'C’est un code : le sang y contient moins de dioxygène.',
            es: 'Es un código: allí la sangre contiene menos oxígeno.',
          },
        },
        {
          id: 'bleu',
          text: {
            fr: 'Le sang y est vraiment bleu.',
            es: 'Allí la sangre es azul de verdad.',
          },
        },
        {
          id: 'eau',
          text: {
            fr: 'Ces veines transportent de l’eau.',
            es: 'Esas venas transportan agua.',
          },
        },
      ],
      answer: 'code',
      hint: {
        fr: 'De quelle couleur est le sang quand on se coupe ?',
        es: '¿De qué color es la sangre cuando uno se corta?',
      },
      explanation: {
        fr: 'Le sang est toujours rouge. Le bleu des schémas signale le sang qui a déjà livré une partie de son dioxygène.',
        es: 'La sangre siempre es roja. El azul de los esquemas señala la sangre que ya entregó una parte de su oxígeno.',
      },
    },
    {
      id: 'battements-heure',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Au repos, le cœur de Noa bat 75 fois par minute. Combien de fois bat-il en une heure ?',
        es: 'En reposo, el corazón de Noa late 75 veces por minuto. ¿Cuántas veces late en una hora?',
      },
      answers: ['4500'],
      hint: {
        fr: 'Combien de minutes dans une heure ?',
        es: '¿Cuántos minutos tiene una hora?',
      },
      explanation: {
        fr: 'Une heure dure 60 minutes. 75 × 60 = 4 500 battements.',
        es: 'Una hora tiene 60 minutos. 75 × 60 = 4 500 latidos.',
      },
    },
    {
      id: 'course-lucia',
      kind: 'choice',
      prompt: {
        fr: 'Lucía mesure son pouls : 80 au repos, 140 juste après une course, 88 cinq minutes plus tard. Quelle phrase explique ces mesures ?',
        es: 'Lucía mide su pulso: 80 en reposo, 140 justo después de una carrera, 88 cinco minutos más tarde. ¿Qué frase explica estas mediciones?',
      },
      options: [
        {
          id: 'besoin',
          text: {
            fr: 'En courant, ses muscles demandaient plus de dioxygène et de nutriments. Son cœur a battu plus vite pour les livrer.',
            es: 'Al correr, sus músculos pedían más oxígeno y nutrientes. Su corazón latió más rápido para entregárselos.',
          },
        },
        {
          id: 'fatigue',
          text: {
            fr: 'La course a abîmé son cœur, qui s’est déréglé.',
            es: 'La carrera le dañó el corazón, que se desajustó.',
          },
        },
        {
          id: 'erreur',
          text: {
            fr: 'Elle a mal compté : le pouls ne change jamais.',
            es: 'Contó mal: el pulso nunca cambia.',
          },
        },
      ],
      answer: 'besoin',
      hint: {
        fr: 'Qui travaille davantage pendant une course, et que lui faut-il ?',
        es: '¿Quién trabaja más durante una carrera, y qué necesita?',
      },
      explanation: {
        fr: 'Des muscles qui travaillent plus ont besoin de plus de dioxygène et de nutriments. Le cœur accélère pour envoyer plus de sang, puis ralentit quand l’effort s’arrête : 88 est déjà proche de 80.',
        es: 'Unos músculos que trabajan más necesitan más oxígeno y nutrientes. El corazón se acelera para enviar más sangre y luego va más despacio cuando el esfuerzo termina: 88 ya está cerca de 80.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-digestion',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le trajet des aliments.',
        es: 'Completa el camino de los alimentos.',
      },
      text: {
        fr: 'Les dents écrasent les aliments dans la {1}. L’{2} les brasse pendant plusieurs heures. Dans l’{3}, les nutriments passent dans le sang.',
        es: 'Los dientes trituran los alimentos en la {1}. El {2} los mezcla durante varias horas. En el {3}, los nutrientes pasan a la sangre.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'bouche', es: 'boca' },
            { fr: 'trachée', es: 'tráquea' },
            { fr: 'gorge', es: 'garganta' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'œsophage', es: 'esófago' },
            { fr: 'estomac', es: 'estómago' },
            { fr: 'intestin grêle', es: 'intestino delgado' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'œsophage', es: 'esófago' },
            { fr: 'estomac', es: 'estómago' },
            { fr: 'intestin grêle', es: 'intestino delgado' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'Les dents sont dans la bouche. L’estomac brasse les aliments. Les nutriments passent dans le sang à travers la paroi de l’intestin grêle.',
        es: 'Los dientes están en la boca. El estómago mezcla los alimentos. Los nutrientes pasan a la sangre a través de la pared del intestino delgado.',
      },
    },
    {
      id: 'quiz-gaz',
      kind: 'choice',
      prompt: {
        fr: 'Quel gaz le sang prend-il dans les poumons ?',
        es: '¿Qué gas toma la sangre en los pulmones?',
      },
      options: [
        { id: 'a', text: { fr: 'Le dioxygène', es: 'El oxígeno' } },
        {
          id: 'b',
          text: { fr: 'Le dioxyde de carbone', es: 'El dióxido de carbono' },
        },
        {
          id: 'c',
          text: {
            fr: 'Aucun : l’air reste dans les poumons',
            es: 'Ninguno: el aire se queda en los pulmones',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Dans les alvéoles, le dioxygène passe de l’air au sang. Le dioxyde de carbone fait le chemin inverse.',
        es: 'En los alvéolos, el oxígeno pasa del aire a la sangre. El dióxido de carbono hace el camino contrario.',
      },
    },
    {
      id: 'quiz-expire',
      kind: 'truefalse',
      prompt: {
        fr: 'L’air que tu expires ne contient plus du tout de dioxygène.',
        es: 'El aire que espiras ya no contiene nada de oxígeno.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. L’air expiré contient encore du dioxygène, environ 16 litres sur 100 au lieu de 21. Le corps n’en prélève qu’une partie.',
        es: 'Falso. El aire espirado todavía contiene oxígeno, unos 16 litros de cada 100 en lugar de 21. El cuerpo solo toma una parte.',
      },
    },
    {
      id: 'quiz-livraison',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce que le sang livre aux organes ?',
        es: '¿Qué les entrega la sangre a los órganos?',
      },
      options: [
        { id: 'dioxygene', text: { fr: 'Du dioxygène', es: 'Oxígeno' } },
        {
          id: 'dioxyde',
          text: { fr: 'Du dioxyde de carbone', es: 'Dióxido de carbono' },
        },
        { id: 'nutriments', text: { fr: 'Des nutriments', es: 'Nutrientes' } },
        { id: 'urine', text: { fr: 'De l’urine', es: 'Orina' } },
      ],
      answers: ['dioxygene', 'nutriments'],
      explanation: {
        fr: 'Le sang livre le dioxygène et les nutriments. Le dioxyde de carbone est un déchet qu’il emporte, et l’urine est fabriquée par les reins.',
        es: 'La sangre entrega el oxígeno y los nutrientes. El dióxido de carbono es un desecho que se lleva, y la orina la fabrican los riñones.',
      },
    },
    {
      id: 'quiz-coeur',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le rôle du cœur ?',
        es: '¿Cuál es la función del corazón?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Fabriquer le sang', es: 'Fabricar la sangre' },
        },
        {
          id: 'b',
          text: {
            fr: 'Pousser le sang dans les vaisseaux',
            es: 'Empujar la sangre por los vasos',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Mettre du dioxygène dans le sang',
            es: 'Poner oxígeno en la sangre',
          },
        },
        {
          id: 'd',
          text: { fr: 'Filtrer le sang', es: 'Filtrar la sangre' },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Le cœur est un muscle qui pousse le sang. Le dioxygène entre dans le sang par les poumons, et ce sont les reins qui le filtrent.',
        es: 'El corazón es un músculo que empuja la sangre. El oxígeno entra en la sangre por los pulmones, y son los riñones los que la filtran.',
      },
    },
    {
      id: 'quiz-effort',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi ton cœur bat-il plus vite quand tu cours ?',
        es: '¿Por qué tu corazón late más rápido cuando corres?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Parce qu’il se fatigue et perd son rythme.',
            es: 'Porque se cansa y pierde el ritmo.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Parce que les muscles demandent plus de dioxygène et de nutriments.',
            es: 'Porque los músculos piden más oxígeno y nutrientes.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Parce que le sang chauffe et coule plus vite tout seul.',
            es: 'Porque la sangre se calienta y corre más rápido sola.',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Des muscles qui travaillent plus ont besoin de plus de dioxygène et de nutriments. Le cœur accélère pour leur envoyer davantage de sang.',
        es: 'Unos músculos que trabajan más necesitan más oxígeno y nutrientes. El corazón se acelera para enviarles más sangre.',
      },
    },
    {
      id: 'quiz-pouls',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Tu comptes 22 battements en 15 secondes. Quel est ton pouls ?',
        es: 'Cuentas 22 latidos en 15 segundos. ¿Cuál es tu pulso?',
      },
      answers: ['88'],
      suffix: { fr: 'battements par minute', es: 'latidos por minuto' },
      explanation: {
        fr: 'Une minute, c’est 4 fois 15 secondes. 22 × 4 = 88 battements par minute.',
        es: 'Un minuto son 4 veces 15 segundos. 22 × 4 = 88 latidos por minuto.',
      },
    },
    {
      id: 'quiz-sommeil',
      kind: 'choice',
      prompt: {
        fr: 'Que se passe-t-il dans ton corps pendant que tu dors ?',
        es: '¿Qué pasa en tu cuerpo mientras duermes?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Il grandit et se répare, et le cerveau range ce qu’il a appris.',
            es: 'Crece y se repara, y el cerebro ordena lo que aprendió.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Tout s’arrête jusqu’au matin.',
            es: 'Todo se detiene hasta la mañana.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le cœur cesse de battre pour se reposer.',
            es: 'El corazón deja de latir para descansar.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Pendant le sommeil, le corps grandit et se répare, et le cerveau met en mémoire la journée. Le cœur et la respiration ralentissent, mais ne s’arrêtent jamais.',
        es: 'Durante el sueño, el cuerpo crece y se repara, y el cerebro guarda en la memoria lo del día. El corazón y la respiración van más despacio, pero nunca se detienen.',
      },
    },
  ],
  flashcards: [
    {
      id: 'passage-nutriments',
      front: {
        fr: 'Où les nutriments passent-ils dans le sang ?',
        es: '¿Dónde pasan los nutrientes a la sangre?',
      },
      back: {
        fr: 'Dans l’intestin grêle, à travers sa paroi.',
        es: 'En el intestino delgado, a través de su pared.',
      },
    },
    {
      id: 'trajet-aliments',
      front: {
        fr: 'Quel est le trajet des aliments ?',
        es: '¿Cuál es el camino de los alimentos?',
      },
      back: {
        fr: 'Bouche, œsophage, estomac, intestin grêle, gros intestin.',
        es: 'Boca, esófago, estómago, intestino delgado, intestino grueso.',
      },
    },
    {
      id: 'trajet-air',
      front: {
        fr: 'Quel est le trajet de l’air ?',
        es: '¿Cuál es el camino del aire?',
      },
      back: {
        fr: 'Nez ou bouche, trachée, bronches, alvéoles des poumons.',
        es: 'Nariz o boca, tráquea, bronquios, alvéolos de los pulmones.',
      },
    },
    {
      id: 'echange-gaz',
      front: {
        fr: 'Quels gaz s’échangent dans les alvéoles ?',
        es: '¿Qué gases se intercambian en los alvéolos?',
      },
      back: {
        fr: 'Le dioxygène entre dans le sang, le dioxyde de carbone en sort.',
        es: 'El oxígeno entra en la sangre, el dióxido de carbono sale.',
      },
    },
    {
      id: 'sang-transporte',
      front: {
        fr: 'Que transporte le sang ?',
        es: '¿Qué transporta la sangre?',
      },
      back: {
        fr: 'Le dioxygène et les nutriments vers les organes, les déchets depuis les organes.',
        es: 'El oxígeno y los nutrientes hacia los órganos, los desechos desde los órganos.',
      },
    },
    {
      id: 'artere-veine',
      front: {
        fr: 'Quelle différence entre une artère et une veine ?',
        es: '¿Qué diferencia hay entre una arteria y una vena?',
      },
      back: {
        fr: 'L’artère part du cœur vers les organes. La veine ramène le sang au cœur.',
        es: 'La arteria sale del corazón hacia los órganos. La vena devuelve la sangre al corazón.',
      },
    },
    {
      id: 'effort',
      front: {
        fr: 'Pourquoi le cœur accélère-t-il pendant un effort ?',
        es: '¿Por qué se acelera el corazón durante un esfuerzo?',
      },
      back: {
        fr: 'Les muscles demandent plus de dioxygène et de nutriments : il faut leur envoyer plus de sang.',
        es: 'Los músculos piden más oxígeno y nutrientes: hay que enviarles más sangre.',
      },
    },
  ],
}
