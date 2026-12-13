import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_L_ENERGIE: Lesson = {
  slug: 'l-energie',
  title: {
    fr: 'Suivre l’énergie, de sa source à son usage',
    es: 'Seguir la energía, desde su fuente hasta su uso',
  },
  summary: {
    fr: 'Se déplacer, s’éclairer, cuisiner : rien ne se fait sans énergie. Tu vas repérer ses sources, suivre ses conversions et trouver comment en gaspiller moins.',
    es: 'Desplazarse, alumbrarse, cocinar: nada se hace sin energía. Vas a reconocer sus fuentes, seguir sus conversiones y encontrar cómo desperdiciar menos.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais dire ce que l’énergie permet de faire et reconnaître ses formes.',
      es: 'Sé decir lo que la energía permite hacer y reconocer sus formas.',
    },
    {
      fr: 'Je sais classer des sources d’énergie en renouvelables et non renouvelables.',
      es: 'Sé clasificar fuentes de energía en renovables y no renovables.',
    },
    {
      fr: 'Je sais décrire la conversion d’énergie que réalise un objet.',
      es: 'Sé describir la conversión de energía que realiza un objeto.',
    },
    {
      fr: 'Je sais proposer des gestes qui économisent l’énergie à la maison.',
      es: 'Sé proponer gestos que ahorran energía en casa.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'formes-d-energie',
      title: {
        fr: 'Repérer ce que l’énergie permet de faire',
        es: 'Reconocer lo que la energía permite hacer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ce matin, le réchaud a chauffé ton petit-déjeuner, une lampe t’a éclairé et le bus t’a transporté. Toi aussi, tu as couru pour l’attraper. Rien de tout cela ne se fait sans **énergie**.\n\nL’énergie ne se voit pas. On la reconnaît à ce qu’elle permet : mettre en mouvement, chauffer, éclairer, faire fonctionner un appareil. Elle existe sous plusieurs **formes**.',
            es: 'Esta mañana, la cocina calentó tu desayuno, una lámpara te alumbró y el bus te llevó. Tú también corriste para alcanzarlo. Nada de eso se hace sin *énergie* (**energía**).\n\nLa energía no se ve. Se reconoce por lo que permite: poner en movimiento, calentar, alumbrar, hacer funcionar un aparato. Existe en varias **formas**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six formes d’énergie et où les trouver',
            es: 'Seis formas de energía y dónde encontrarlas',
          },
          headers: [
            { fr: 'Forme', es: 'Forma' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'Énergie de mouvement', es: 'Energía de movimiento' },
              {
                fr: 'Un vélo qui roule, le vent, l’eau d’une rivière',
                es: 'Una bicicleta que rueda, el viento, el agua de un río',
              },
            ],
            [
              { fr: 'Énergie de position', es: 'Energía de posición' },
              {
                fr: 'L’eau retenue en haut d’un barrage, une bille en haut d’une pente',
                es: 'El agua retenida en lo alto de una represa, una canica en lo alto de una pendiente',
              },
            ],
            [
              {
                fr: 'Énergie thermique (chaleur)',
                es: 'Energía térmica (calor)',
              },
              {
                fr: 'Une casserole chaude, le sol en plein soleil',
                es: 'Una olla caliente, el suelo a pleno sol',
              },
            ],
            [
              { fr: 'Énergie lumineuse', es: 'Energía luminosa' },
              {
                fr: 'La lumière du Soleil, celle d’une lampe',
                es: 'La luz del Sol, la de una lámpara',
              },
            ],
            [
              { fr: 'Énergie électrique', es: 'Energía eléctrica' },
              {
                fr: 'Le courant qui circule dans un fil',
                es: 'La corriente que circula por un cable',
              },
            ],
            [
              { fr: 'Énergie chimique', es: 'Energía química' },
              {
                fr: 'Celle qui est stockée dans les aliments, le bois, l’essence, les piles',
                es: 'La que está almacenada en los alimentos, la leña, la gasolina, las pilas',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'L’énergie de position',
            es: 'La energía de posición',
          },
          body: {
            fr: 'Plus un objet est haut, plus il peut prendre de vitesse en descendant. On dit qu’il possède une **énergie de position**. L’eau d’un lac de montagne en a beaucoup : en descendant, elle peut faire tourner une machine.',
            es: 'Cuanto más alto está un objeto, más velocidad puede tomar al bajar. Se dice que tiene *énergie de position* (**energía de posición**). El agua de un lago de montaña tiene mucha: al bajar, puede hacer girar una máquina.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-toboggan',
            kind: 'choice',
            prompt: {
              fr: 'Une balle est posée, immobile, tout en haut d’un toboggan. Quelle forme d’énergie possède-t-elle surtout ?',
              es: 'Una pelota está quieta en lo más alto de un tobogán. ¿Qué forma de energía tiene sobre todo?',
            },
            options: [
              {
                id: 'position',
                text: { fr: 'De position', es: 'De posición' },
              },
              {
                id: 'mouvement',
                text: { fr: 'De mouvement', es: 'De movimiento' },
              },
              {
                id: 'electrique',
                text: { fr: 'Électrique', es: 'Eléctrica' },
              },
              { id: 'lumineuse', text: { fr: 'Lumineuse', es: 'Luminosa' } },
            ],
            answer: 'position',
            hint: {
              fr: 'Elle ne bouge pas encore, mais elle est en hauteur.',
              es: 'Todavía no se mueve, pero está en lo alto.',
            },
            explanation: {
              fr: 'La balle est immobile : elle n’a pas d’énergie de mouvement. Elle est haute : elle a une énergie de position, qui deviendra du mouvement dans la descente.',
              es: 'La pelota está quieta: no tiene energía de movimiento. Está en lo alto: tiene energía de posición, que se volverá movimiento en la bajada.',
            },
          },
        },
      ],
    },
    {
      id: 'sources',
      title: {
        fr: 'Classer les sources d’énergie',
        es: 'Clasificar las fuentes de energía',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **source d’énergie** est ce que la nature fournit et dont on tire de l’énergie : le Soleil, le vent, l’eau des rivières, le bois, le pétrole.\n\nCertaines sources se reconstituent sans cesse ou en peu de temps : elles sont **renouvelables**. D’autres ont mis des millions d’années à se former sous la terre. Ce qu’on en utilise n’est pas remplacé : elles sont **non renouvelables**.',
            es: 'Una *source d’énergie* (**fuente de energía**) es lo que la naturaleza ofrece y de donde se saca energía: el Sol, el viento, el agua de los ríos, la leña, el petróleo.\n\nAlgunas fuentes se reponen sin cesar o en poco tiempo: son *renouvelables* (**renovables**). Otras tardaron millones de años en formarse bajo la tierra. Lo que se usa no se repone: son *non renouvelables* (**no renovables**).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les principales sources et leur famille',
            es: 'Las principales fuentes y su familia',
          },
          headers: [
            { fr: 'Source', es: 'Fuente' },
            { fr: 'Famille', es: 'Familia' },
            { fr: 'À savoir', es: 'Para saber' },
          ],
          rows: [
            [
              { fr: 'Soleil', es: 'Sol' },
              { fr: 'Renouvelable', es: 'Renovable' },
              {
                fr: 'Il éclaire et chauffe la Terre chaque jour.',
                es: 'Alumbra y calienta la Tierra cada día.',
              },
            ],
            [
              { fr: 'Vent', es: 'Viento' },
              { fr: 'Renouvelable', es: 'Renovable' },
              {
                fr: 'Il souffle plus ou moins fort selon les jours.',
                es: 'Sopla más o menos fuerte según el día.',
              },
            ],
            [
              {
                fr: 'Eau des rivières et des barrages',
                es: 'Agua de los ríos y de las represas',
              },
              { fr: 'Renouvelable', es: 'Renovable' },
              {
                fr: 'La pluie la renouvelle grâce au cycle de l’eau.',
                es: 'La lluvia la repone gracias al ciclo del agua.',
              },
            ],
            [
              { fr: 'Chaleur de la Terre', es: 'Calor de la Tierra' },
              { fr: 'Renouvelable', es: 'Renovable' },
              {
                fr: 'Elle est forte près des volcans.',
                es: 'Es fuerte cerca de los volcanes.',
              },
            ],
            [
              { fr: 'Bois', es: 'Leña' },
              {
                fr: 'Renouvelable si l’on replante',
                es: 'Renovable si se vuelve a sembrar',
              },
              {
                fr: 'Un arbre met des années à repousser.',
                es: 'Un árbol tarda años en volver a crecer.',
              },
            ],
            [
              {
                fr: 'Pétrole, gaz naturel, charbon',
                es: 'Petróleo, gas natural, carbón',
              },
              { fr: 'Non renouvelables', es: 'No renovables' },
              {
                fr: 'Ils se sont formés en des millions d’années. Les brûler pollue l’air et réchauffe le climat.',
                es: 'Se formaron durante millones de años. Quemarlos contamina el aire y calienta el clima.',
              },
            ],
            [
              { fr: 'Uranium', es: 'Uranio' },
              { fr: 'Non renouvelable', es: 'No renovable' },
              {
                fr: 'Il sert dans les centrales nucléaires.',
                es: 'Se usa en las centrales nucleares.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'L’électricité n’est pas une source',
            es: 'La electricidad no es una fuente',
          },
          body: {
            fr: 'On ne trouve pas d’électricité prête à l’emploi dans la nature. Il faut la produire dans une centrale, à partir d’une source : l’eau d’un barrage, le vent, le Soleil, du gaz.\n\nL’électricité est donc renouvelable ou non selon la source qui a servi à la produire.',
            es: 'En la naturaleza no hay electricidad lista para usar. Hay que producirla en una central, a partir de una fuente: el agua de una represa, el viento, el Sol, el gas.\n\nPor eso la electricidad es renovable o no según la fuente que sirvió para producirla.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Des rivières et des volcans',
            es: 'Ríos y volcanes',
          },
          body: {
            fr: 'Au Costa Rica, la plus grande partie de l’électricité vient de l’eau des barrages. Près des volcans, des centrales utilisent aussi la chaleur de la Terre. Ces deux sources sont renouvelables.',
            es: 'En Costa Rica, la mayor parte de la electricidad viene del agua de las represas. Cerca de los volcanes, algunas centrales usan también el calor de la Tierra. Esas dos fuentes son renovables.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-source-non-renouvelable',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces sources d’énergie est non renouvelable ?',
              es: '¿Cuál de estas fuentes de energía es no renovable?',
            },
            options: [
              {
                id: 'gaz',
                text: { fr: 'Le gaz naturel', es: 'El gas natural' },
              },
              { id: 'vent', text: { fr: 'Le vent', es: 'El viento' } },
              { id: 'soleil', text: { fr: 'Le Soleil', es: 'El Sol' } },
              {
                id: 'eau',
                text: {
                  fr: 'L’eau des rivières',
                  es: 'El agua de los ríos',
                },
              },
            ],
            answer: 'gaz',
            hint: {
              fr: 'Cherche celle qui s’est formée sous la terre pendant des millions d’années.',
              es: 'Busca la que se formó bajo la tierra durante millones de años.',
            },
            explanation: {
              fr: 'Le gaz naturel s’est formé très lentement sous la terre : ce qu’on brûle n’est pas remplacé. Le vent, le Soleil et l’eau des rivières se renouvellent sans cesse.',
              es: 'El gas natural se formó muy lentamente bajo la tierra: lo que se quema no se repone. El viento, el Sol y el agua de los ríos se renuevan sin cesar.',
            },
          },
        },
      ],
    },
    {
      id: 'conversions',
      title: {
        fr: 'Suivre une conversion d’énergie',
        es: 'Seguir una conversión de energía',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une lampe de poche reçoit de l’énergie électrique et donne de la lumière. Avec la même énergie électrique, un ventilateur produit du mouvement. Ces objets sont des **convertisseurs** : l’énergie y entre sous une forme et en sort sous une autre.\n\nPour décrire un convertisseur, on trace une **chaîne d’énergie** : la forme qui entre, l’objet, la forme qui sort.',
            es: 'Una linterna recibe energía eléctrica y da luz. Con la misma energía eléctrica, un ventilador produce movimiento. Estos objetos son *convertisseurs* (**convertidores**): la energía entra en una forma y sale en otra.\n\nPara describir un convertidor se dibuja una *chaîne d’énergie* (**cadena de energía**): la forma que entra, el objeto, la forma que sale.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La chaîne d’énergie d’un barrage',
            es: 'La cadena de energía de una represa',
          },
          steps: [
            {
              text: {
                fr: 'Le barrage retient l’eau en hauteur. Elle possède une **énergie de position**.',
                es: 'La represa retiene el agua en lo alto. Tiene **energía de posición**.',
              },
            },
            {
              text: {
                fr: 'On ouvre une vanne. L’eau descend dans une grosse conduite et prend de la vitesse. Son énergie de position devient de l’**énergie de mouvement**.',
                es: 'Se abre una compuerta. El agua baja por una tubería grande y toma velocidad. Su energía de posición se vuelve **energía de movimiento**.',
              },
            },
            {
              text: {
                fr: 'L’eau frappe les pales d’une **turbine** et la fait tourner.',
                es: 'El agua golpea las palas de una **turbina** y la hace girar.',
              },
            },
            {
              text: {
                fr: 'La turbine entraîne un **alternateur**. Il convertit l’énergie de mouvement en **énergie électrique**.',
                es: 'La turbina mueve un **alternador** (o generador). Este convierte la energía de movimiento en **energía eléctrica**.',
              },
            },
            {
              text: {
                fr: 'Des câbles transportent l’énergie électrique jusqu’aux maisons.',
                es: 'Unos cables llevan la energía eléctrica hasta las casas.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'Eau en hauteur', es: 'Agua en lo alto' },
                  { fr: 'Eau qui descend', es: 'Agua que baja' },
                  {
                    fr: 'Après l’alternateur',
                    es: 'Después del alternador',
                  },
                ],
                rows: [
                  [
                    { fr: 'énergie de position', es: 'energía de posición' },
                    {
                      fr: 'énergie de mouvement',
                      es: 'energía de movimiento',
                    },
                    { fr: 'énergie électrique', es: 'energía eléctrica' },
                  ],
                ],
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Assemble une chaîne d’énergie',
            es: 'Arma una cadena de energía',
          },
          lab: { id: 'energy-chain' },
          caption: {
            fr: 'Place dans l’ordre la source, le convertisseur et ce qu’on obtient.',
            es: 'Coloca en orden la fuente, el convertidor y lo que se obtiene.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'L’énergie ne disparaît pas',
            es: 'La energía no desaparece',
          },
          body: {
            fr: 'Quand la pile d’une lampe est « vide », son énergie n’a pas disparu. Elle a été convertie en lumière et en chaleur, qui se sont dispersées dans la pièce.\n\nAucun convertisseur ne rend toute l’énergie sous la forme voulue. Une partie devient toujours de la chaleur.',
            es: 'Cuando la pila de una linterna está «gastada», su energía no desapareció. Se convirtió en luz y en calor, que se dispersaron por la habitación.\n\nNingún convertidor entrega toda la energía en la forma deseada. Una parte siempre se vuelve calor.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lampe-de-poche',
            kind: 'cloze',
            prompt: {
              fr: 'Complète la chaîne d’énergie de la lampe de poche.',
              es: 'Completa la cadena de energía de la linterna.',
            },
            text: {
              fr: 'La pile fournit de l’énergie {1}. L’ampoule la convertit en énergie {2} et en {3}.',
              es: 'La pila entrega energía {1}. El bombillo la convierte en energía {2} y en {3}.',
            },
            gaps: [
              {
                id: '1',
                options: [
                  { fr: 'électrique', es: 'eléctrica' },
                  { fr: 'lumineuse', es: 'luminosa' },
                  { fr: 'de position', es: 'de posición' },
                ],
                answer: 0,
              },
              {
                id: '2',
                options: [
                  { fr: 'électrique', es: 'eléctrica' },
                  { fr: 'lumineuse', es: 'luminosa' },
                  { fr: 'de mouvement', es: 'de movimiento' },
                ],
                answer: 1,
              },
              {
                id: '3',
                options: [
                  { fr: 'chaleur', es: 'calor' },
                  { fr: 'vent', es: 'viento' },
                ],
                answer: 0,
              },
            ],
            hint: {
              fr: 'Demande-toi ce qui entre dans l’ampoule, puis ce que tu sens en approchant la main.',
              es: 'Pregúntate qué entra en el bombillo y luego qué sientes al acercar la mano.',
            },
            explanation: {
              fr: 'L’ampoule reçoit de l’énergie électrique. Elle donne de la lumière, et elle chauffe : une partie de l’énergie devient de la chaleur.',
              es: 'El bombillo recibe energía eléctrica. Da luz y se calienta: una parte de la energía se vuelve calor.',
            },
          },
        },
      ],
    },
    {
      id: 'experience-bille',
      title: {
        fr: 'Tester l’énergie de position avec une bille',
        es: 'Probar la energía de posición con una canica',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une bille lâchée de plus haut arrive-t-elle en bas avec plus d’énergie ? Pour le savoir, il faut mesurer quelque chose. Ici, la bille pousse une petite boîte : plus elle a d’énergie, plus la boîte recule.',
            es: '¿Una canica que se suelta desde más arriba llega abajo con más energía? Para saberlo hay que medir algo. Aquí, la canica empuja una cajita: cuanta más energía tiene, más retrocede la caja.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Expérience à la maison : la bille et la boîte',
            es: 'Experimento en casa: la canica y la caja',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Si on lâche la bille de plus haut, la boîte recule-t-elle plus loin ? Écris ton **hypothèse**.',
                es: '**La pregunta.** Si se suelta la canica desde más arriba, ¿la caja retrocede más lejos? Escribe tu **hipótesis**.',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Une bille, trois livres de même épaisseur, un carton rigide pour la rampe, une petite boîte en carton ouverte d’un côté, une règle graduée.',
                es: '**El material.** Una canica, tres libros del mismo grosor, un cartón rígido para la rampa, una cajita de cartón abierta por un lado y una regla.',
              },
            },
            {
              text: {
                fr: '**Le test.** Appuie le carton sur un livre pour faire une rampe. Place la boîte au pied de la rampe, ouverture vers la bille. Lâche la bille du haut, sans la pousser. Mesure le recul de la boîte.',
                es: '**La prueba.** Apoya el cartón en un libro para hacer una rampa. Pon la caja al pie de la rampa, con la abertura hacia la canica. Suelta la canica desde arriba, sin empujarla. Mide cuánto retrocede la caja.',
              },
            },
            {
              text: {
                fr: 'Recommence avec deux livres, puis trois. Garde la même bille, la même boîte et le même sol. Fais trois essais par hauteur.',
                es: 'Repite con dos libros y luego con tres. Usa la misma canica, la misma caja y el mismo piso. Haz tres intentos por cada altura.',
              },
            },
            {
              text: {
                fr: '**L’observation.** Plus la rampe est haute, plus la boîte recule. Voici un exemple de mesures.',
                es: '**La observación.** Cuanto más alta es la rampa, más retrocede la caja. Aquí hay un ejemplo de medidas.',
              },
              visual: {
                kind: 'bars',
                unit: 'cm',
                data: [
                  { label: { fr: '1 livre', es: '1 libro' }, value: 6 },
                  { label: { fr: '2 livres', es: '2 libros' }, value: 13 },
                  { label: { fr: '3 livres', es: '3 libros' }, value: 19 },
                ],
              },
            },
            {
              text: {
                fr: '**La conclusion.** En haut de la rampe, la bille a une énergie de position. Dans la descente, elle devient de l’énergie de mouvement, qui pousse la boîte. Plus la bille part de haut, plus elle en a.',
                es: '**La conclusión.** En lo alto de la rampa, la canica tiene energía de posición. En la bajada se vuelve energía de movimiento, que empuja la caja. Cuanto más arriba empieza la canica, más energía tiene.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Un seul changement à la fois',
            es: 'Un solo cambio a la vez',
          },
          body: {
            fr: 'Pour savoir ce qui cause un résultat, on ne change qu’une chose entre deux essais. Ici, c’est la hauteur. Si tu changeais aussi de bille, tu ne saurais plus ce qui a fait reculer la boîte.',
            es: 'Para saber qué causa un resultado, se cambia una sola cosa entre dos intentos. Aquí es la altura. Si también cambiaras de canica, ya no sabrías qué hizo retroceder la caja.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-meme-bille',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi garder la même bille et la même boîte à chaque essai ?',
              es: '¿Por qué usar la misma canica y la misma caja en cada intento?',
            },
            options: [
              {
                id: 'une-cause',
                text: {
                  fr: 'Pour que la hauteur soit la seule chose qui change.',
                  es: 'Para que la altura sea lo único que cambia.',
                },
              },
              {
                id: 'vite',
                text: {
                  fr: 'Pour aller plus vite.',
                  es: 'Para ir más rápido.',
                },
              },
              {
                id: 'user',
                text: {
                  fr: 'Pour ne pas abîmer les autres billes.',
                  es: 'Para no dañar las otras canicas.',
                },
              },
              {
                id: 'hasard',
                text: {
                  fr: 'Cela n’a aucune importance.',
                  es: 'No tiene ninguna importancia.',
                },
              },
            ],
            answer: 'une-cause',
            hint: {
              fr: 'Que se passerait-il si une bille plus lourde roulait sur la rampe la plus haute ?',
              es: '¿Qué pasaría si una canica más pesada rodara por la rampa más alta?',
            },
            explanation: {
              fr: 'Si deux choses changent en même temps, on ne sait pas laquelle explique le résultat. On ne modifie donc que la hauteur.',
              es: 'Si dos cosas cambian al mismo tiempo, no se sabe cuál explica el resultado. Por eso solo se modifica la altura.',
            },
          },
        },
      ],
    },
    {
      id: 'economiser',
      title: {
        fr: 'Économiser l’énergie à la maison',
        es: 'Ahorrar energía en casa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Produire de l’énergie utilise des ressources et transforme les paysages, même avec une source renouvelable : un barrage noie une vallée. Économiser l’énergie, c’est obtenir le même service en en consommant moins. Chaque geste du tableau y parvient pour une raison précise.',
            es: 'Producir energía usa recursos y transforma los paisajes, incluso con una fuente renovable: una represa inunda un valle. Ahorrar energía es obtener el mismo servicio consumiendo menos. Cada gesto de la tabla lo logra por una razón precisa.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des gestes et leur raison',
            es: 'Gestos y su razón',
          },
          headers: [
            { fr: 'Geste', es: 'Gesto' },
            { fr: 'Pourquoi cela marche', es: 'Por qué funciona' },
          ],
          rows: [
            [
              {
                fr: 'Éteindre la lumière en quittant une pièce',
                es: 'Apagar la luz al salir de una habitación',
              },
              {
                fr: 'Une lampe allumée pour personne convertit de l’énergie pour rien.',
                es: 'Una lámpara encendida para nadie convierte energía para nada.',
              },
            ],
            [
              {
                fr: 'Éteindre les appareils au lieu de les laisser en veille',
                es: 'Apagar los aparatos en lugar de dejarlos en espera',
              },
              {
                fr: 'Un appareil en veille consomme encore un peu, jour et nuit.',
                es: 'Un aparato en espera sigue consumiendo un poco, día y noche.',
              },
            ],
            [
              {
                fr: 'Poser un couvercle sur la casserole',
                es: 'Poner una tapa en la olla',
              },
              {
                fr: 'La chaleur reste dans la casserole : l’eau bout plus vite.',
                es: 'El calor se queda en la olla: el agua hierve más rápido.',
              },
            ],
            [
              {
                fr: 'Faire sécher le linge au soleil',
                es: 'Secar la ropa al sol',
              },
              {
                fr: 'Le Soleil et le vent remplacent la sécheuse électrique.',
                es: 'El Sol y el viento reemplazan la secadora eléctrica.',
              },
            ],
            [
              {
                fr: 'Fermer portes et fenêtres quand la climatisation fonctionne',
                es: 'Cerrar puertas y ventanas cuando el aire acondicionado funciona',
              },
              {
                fr: 'L’air frais reste dans la pièce.',
                es: 'El aire fresco se queda en la habitación.',
              },
            ],
            [
              {
                fr: 'Refermer vite le réfrigérateur',
                es: 'Cerrar rápido el refrigerador',
              },
              {
                fr: 'L’air chaud qui entre doit ensuite être refroidi.',
                es: 'El aire caliente que entra después tiene que enfriarse.',
              },
            ],
            [
              {
                fr: 'Prendre une douche courte',
                es: 'Tomar una ducha corta',
              },
              {
                fr: 'Chauffer l’eau demande beaucoup d’énergie.',
                es: 'Calentar el agua necesita mucha energía.',
              },
            ],
            [
              {
                fr: 'Choisir des ampoules LED',
                es: 'Elegir bombillos LED',
              },
              {
                fr: 'Elles donnent autant de lumière avec beaucoup moins d’électricité.',
                es: 'Dan la misma luz con mucha menos electricidad.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-gestes',
            kind: 'multi',
            prompt: {
              fr: 'Quels gestes économisent de l’énergie ?',
              es: '¿Qué gestos ahorran energía?',
            },
            options: [
              {
                id: 'couvercle',
                text: {
                  fr: 'Poser un couvercle sur la casserole',
                  es: 'Poner una tapa en la olla',
                },
              },
              {
                id: 'veille',
                text: {
                  fr: 'Laisser la télévision en veille toute la nuit',
                  es: 'Dejar el televisor en espera toda la noche',
                },
              },
              {
                id: 'linge',
                text: {
                  fr: 'Faire sécher le linge au soleil',
                  es: 'Secar la ropa al sol',
                },
              },
              {
                id: 'frigo',
                text: {
                  fr: 'Garder le réfrigérateur ouvert pendant qu’on choisit',
                  es: 'Dejar el refrigerador abierto mientras uno elige',
                },
              },
            ],
            answers: ['couvercle', 'linge'],
            hint: {
              fr: 'Pour chaque geste, demande-toi si un appareil travaille pour rien.',
              es: 'Para cada gesto, pregúntate si un aparato trabaja para nada.',
            },
            explanation: {
              fr: 'Le couvercle garde la chaleur et le soleil sèche le linge sans électricité. La veille et le réfrigérateur ouvert font consommer de l’énergie pour rien.',
              es: 'La tapa conserva el calor y el sol seca la ropa sin electricidad. El modo de espera y el refrigerador abierto hacen consumir energía para nada.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'L’**énergie** permet de mettre en mouvement, de chauffer, d’éclairer et de faire fonctionner les appareils.',
      es: 'La **energía** permite poner en movimiento, calentar, alumbrar y hacer funcionar los aparatos.',
    },
    {
      fr: 'Le Soleil, le vent, l’eau et la chaleur de la Terre sont des sources **renouvelables**. Le pétrole, le gaz, le charbon et l’uranium sont **non renouvelables**.',
      es: 'El Sol, el viento, el agua y el calor de la Tierra son fuentes **renovables**. El petróleo, el gas, el carbón y el uranio son **no renovables**.',
    },
    {
      fr: 'L’électricité n’est pas une source : on la produit à partir d’une source.',
      es: 'La electricidad no es una fuente: se produce a partir de una fuente.',
    },
    {
      fr: 'Un **convertisseur** reçoit l’énergie sous une forme et la rend sous une autre. Une partie devient toujours de la chaleur.',
      es: 'Un **convertidor** recibe la energía en una forma y la entrega en otra. Una parte siempre se vuelve calor.',
    },
    {
      fr: 'Économiser l’énergie, c’est obtenir le même service en en consommant moins : éteindre, couvrir, fermer.',
      es: 'Ahorrar energía es obtener el mismo servicio consumiendo menos: apagar, tapar, cerrar.',
    },
  ],
  terms: [
    {
      term: { fr: 'énergie', es: 'énergie (energía)' },
      definition: {
        fr: 'Ce qui permet de mettre en mouvement, de chauffer, d’éclairer ou de faire fonctionner un appareil.',
        es: 'Lo que permite poner en movimiento, calentar, alumbrar o hacer funcionar un aparato.',
      },
    },
    {
      term: {
        fr: 'source d’énergie',
        es: 'source d’énergie (fuente de energía)',
      },
      definition: {
        fr: 'Ce que la nature fournit et dont on tire de l’énergie : Soleil, vent, eau, pétrole.',
        es: 'Lo que la naturaleza ofrece y de donde se saca energía: Sol, viento, agua, petróleo.',
      },
    },
    {
      term: { fr: 'renouvelable', es: 'renouvelable (renovable)' },
      definition: {
        fr: 'Se dit d’une source qui se reconstitue sans cesse ou en peu de temps.',
        es: 'Se dice de una fuente que se repone sin cesar o en poco tiempo.',
      },
    },
    {
      term: { fr: 'non renouvelable', es: 'non renouvelable (no renovable)' },
      definition: {
        fr: 'Se dit d’une source dont le stock ne se reforme pas à l’échelle d’une vie humaine.',
        es: 'Se dice de una fuente cuya reserva no se vuelve a formar en el tiempo de una vida humana.',
      },
    },
    {
      term: { fr: 'convertisseur', es: 'convertisseur (convertidor)' },
      definition: {
        fr: 'Un objet qui reçoit l’énergie sous une forme et la rend sous une autre : lampe, moteur, panneau solaire.',
        es: 'Un objeto que recibe la energía en una forma y la entrega en otra: lámpara, motor, panel solar.',
      },
    },
    {
      term: {
        fr: 'énergie de position',
        es: 'énergie de position (energía de posición)',
      },
      definition: {
        fr: 'L’énergie qu’un objet possède parce qu’il est en hauteur.',
        es: 'La energía que tiene un objeto por estar en lo alto.',
      },
    },
    {
      term: {
        fr: 'énergie de mouvement',
        es: 'énergie de mouvement (energía de movimiento)',
      },
      definition: {
        fr: 'L’énergie qu’un objet possède parce qu’il se déplace.',
        es: 'La energía que tiene un objeto porque se desplaza.',
      },
    },
    {
      term: {
        fr: 'chaîne d’énergie',
        es: 'chaîne d’énergie (cadena de energía)',
      },
      definition: {
        fr: 'Le schéma qui montre la forme d’énergie qui entre dans un objet et celle qui en sort.',
        es: 'El esquema que muestra la forma de energía que entra en un objeto y la que sale.',
      },
    },
  ],
  practice: [
    {
      id: 'relier-formes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque situation à la forme d’énergie qu’elle montre.',
        es: 'Une cada situación con la forma de energía que muestra.',
      },
      pairs: [
        {
          id: 'barrage',
          left: {
            fr: 'l’eau retenue en haut d’un barrage',
            es: 'el agua retenida en lo alto de una represa',
          },
          right: { fr: 'énergie de position', es: 'energía de posición' },
        },
        {
          id: 'vent',
          left: { fr: 'le vent qui souffle', es: 'el viento que sopla' },
          right: { fr: 'énergie de mouvement', es: 'energía de movimiento' },
        },
        {
          id: 'soleil',
          left: {
            fr: 'la lumière du Soleil',
            es: 'la luz del Sol',
          },
          right: { fr: 'énergie lumineuse', es: 'energía luminosa' },
        },
        {
          id: 'casserole',
          left: { fr: 'une casserole brûlante', es: 'una olla muy caliente' },
          right: { fr: 'énergie thermique', es: 'energía térmica' },
        },
        {
          id: 'fil',
          left: {
            fr: 'le courant dans un fil',
            es: 'la corriente en un cable',
          },
          right: { fr: 'énergie électrique', es: 'energía eléctrica' },
        },
      ],
      hint: {
        fr: 'Cherche le mot clé de chaque situation : en haut, souffle, lumière, brûlante, courant.',
        es: 'Busca la palabra clave de cada situación: en lo alto, sopla, luz, caliente, corriente.',
      },
      explanation: {
        fr: 'En hauteur : position. Qui se déplace : mouvement. Qui éclaire : lumineuse. Qui est chaud : thermique. Dans un fil : électrique.',
        es: 'En lo alto: posición. Que se desplaza: movimiento. Que alumbra: luminosa. Que está caliente: térmica. En un cable: eléctrica.',
      },
    },
    {
      id: 'classer-sources',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque source dans sa famille.',
        es: 'Coloca cada fuente en su familia.',
      },
      categories: [
        {
          id: 'renouvelable',
          label: { fr: 'Renouvelable', es: 'Renovable' },
        },
        {
          id: 'non-renouvelable',
          label: { fr: 'Non renouvelable', es: 'No renovable' },
        },
      ],
      items: [
        {
          id: 'soleil',
          text: { fr: 'le Soleil', es: 'el Sol' },
          category: 'renouvelable',
        },
        {
          id: 'petrole',
          text: { fr: 'le pétrole', es: 'el petróleo' },
          category: 'non-renouvelable',
        },
        {
          id: 'vent',
          text: { fr: 'le vent', es: 'el viento' },
          category: 'renouvelable',
        },
        {
          id: 'charbon',
          text: { fr: 'le charbon', es: 'el carbón' },
          category: 'non-renouvelable',
        },
        {
          id: 'riviere',
          text: { fr: 'l’eau d’une rivière', es: 'el agua de un río' },
          category: 'renouvelable',
        },
        {
          id: 'gaz',
          text: { fr: 'le gaz naturel', es: 'el gas natural' },
          category: 'non-renouvelable',
        },
        {
          id: 'geothermie',
          text: {
            fr: 'la chaleur de la Terre',
            es: 'el calor de la Tierra',
          },
          category: 'renouvelable',
        },
        {
          id: 'uranium',
          text: { fr: 'l’uranium', es: 'el uranio' },
          category: 'non-renouvelable',
        },
      ],
      hint: {
        fr: 'Demande-toi si la source se reconstitue toute seule en peu de temps.',
        es: 'Pregúntate si la fuente se repone sola en poco tiempo.',
      },
      explanation: {
        fr: 'Le Soleil, le vent, l’eau et la chaleur de la Terre se renouvellent. Le pétrole, le charbon, le gaz et l’uranium sont des stocks qui s’épuisent.',
        es: 'El Sol, el viento, el agua y el calor de la Tierra se renuevan. El petróleo, el carbón, el gas y el uranio son reservas que se agotan.',
      },
    },
    {
      id: 'electricite-source',
      kind: 'truefalse',
      prompt: {
        fr: 'L’électricité de la maison est une source d’énergie puisée telle quelle dans la nature.',
        es: 'La electricidad de la casa es una fuente de energía que se toma tal cual de la naturaleza.',
      },
      answer: false,
      hint: {
        fr: 'D’où vient le courant avant d’arriver chez toi ?',
        es: '¿De dónde viene la corriente antes de llegar a tu casa?',
      },
      explanation: {
        fr: 'Faux. L’électricité est produite dans une centrale à partir d’une source : eau, vent, Soleil, gaz.',
        es: 'Falso. La electricidad se produce en una central a partir de una fuente: agua, viento, Sol, gas.',
      },
    },
    {
      id: 'ventilateur',
      kind: 'choice',
      prompt: {
        fr: 'Quelle conversion d’énergie un ventilateur réalise-t-il ?',
        es: '¿Qué conversión de energía realiza un ventilador?',
      },
      options: [
        {
          id: 'elec-mouvement',
          text: {
            fr: 'Énergie électrique → énergie de mouvement',
            es: 'Energía eléctrica → energía de movimiento',
          },
        },
        {
          id: 'mouvement-elec',
          text: {
            fr: 'Énergie de mouvement → énergie électrique',
            es: 'Energía de movimiento → energía eléctrica',
          },
        },
        {
          id: 'elec-lumiere',
          text: {
            fr: 'Énergie électrique → énergie lumineuse',
            es: 'Energía eléctrica → energía luminosa',
          },
        },
        {
          id: 'lumiere-elec',
          text: {
            fr: 'Énergie lumineuse → énergie électrique',
            es: 'Energía luminosa → energía eléctrica',
          },
        },
      ],
      answer: 'elec-mouvement',
      hint: {
        fr: 'Repère ce qui entre par le fil, puis ce que font les pales.',
        es: 'Fíjate en lo que entra por el cable y luego en lo que hacen las aspas.',
      },
      explanation: {
        fr: 'Le ventilateur reçoit de l’énergie électrique et fait tourner ses pales : il la convertit en énergie de mouvement. L’inverse est le travail d’une éolienne.',
        es: 'El ventilador recibe energía eléctrica y hace girar sus aspas: la convierte en energía de movimiento. Lo contrario es el trabajo de una turbina eólica.',
      },
    },
    {
      id: 'panneau-dynamo',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les deux conversions.',
        es: 'Completa las dos conversiones.',
      },
      text: {
        fr: 'Un panneau solaire convertit l’énergie {1} en énergie {2}. Une dynamo de vélo convertit l’énergie de {3} en énergie électrique.',
        es: 'Un panel solar convierte la energía {1} en energía {2}. Un dínamo de bicicleta convierte la energía de {3} en energía eléctrica.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'lumineuse', es: 'luminosa' },
            { fr: 'électrique', es: 'eléctrica' },
            { fr: 'chimique', es: 'química' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'lumineuse', es: 'luminosa' },
            { fr: 'électrique', es: 'eléctrica' },
            { fr: 'thermique', es: 'térmica' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'position', es: 'posición' },
            { fr: 'mouvement', es: 'movimiento' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Le panneau a besoin de soleil. La dynamo a besoin que la roue tourne.',
        es: 'El panel necesita sol. El dínamo necesita que la rueda gire.',
      },
      explanation: {
        fr: 'Le panneau reçoit de la lumière et donne de l’électricité. La dynamo reçoit le mouvement de la roue et donne aussi de l’électricité.',
        es: 'El panel recibe luz y da electricidad. El dínamo recibe el movimiento de la rueda y también da electricidad.',
      },
    },
    {
      id: 'ordre-barrage',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes de la production d’électricité dans un barrage.',
        es: 'Ordena las etapas de la producción de electricidad en una represa.',
      },
      items: [
        {
          id: 'retenue',
          text: {
            fr: 'L’eau est retenue en hauteur.',
            es: 'El agua queda retenida en lo alto.',
          },
        },
        {
          id: 'conduite',
          text: {
            fr: 'L’eau descend dans une conduite.',
            es: 'El agua baja por una tubería.',
          },
        },
        {
          id: 'turbine',
          text: {
            fr: 'Elle fait tourner une turbine.',
            es: 'Hace girar una turbina.',
          },
        },
        {
          id: 'alternateur',
          text: {
            fr: 'L’alternateur produit de l’électricité.',
            es: 'El alternador produce electricidad.',
          },
        },
        {
          id: 'cables',
          text: {
            fr: 'Des câbles l’amènent aux maisons.',
            es: 'Unos cables la llevan a las casas.',
          },
        },
      ],
      hint: {
        fr: 'Suis l’eau de haut en bas, puis suis l’électricité.',
        es: 'Sigue el agua de arriba abajo y luego sigue la electricidad.',
      },
      explanation: {
        fr: 'Énergie de position en haut, énergie de mouvement dans la descente, puis énergie électrique après la turbine et l’alternateur.',
        es: 'Energía de posición arriba, energía de movimiento en la bajada y luego energía eléctrica después de la turbina y el alternador.',
      },
    },
    {
      id: 'gestes-economes',
      kind: 'multi',
      prompt: {
        fr: 'Il fait très chaud. Quels gestes économisent de l’énergie ?',
        es: 'Hace mucho calor. ¿Qué gestos ahorran energía?',
      },
      options: [
        {
          id: 'fermer',
          text: {
            fr: 'Fermer les fenêtres quand la climatisation fonctionne',
            es: 'Cerrar las ventanas cuando el aire acondicionado funciona',
          },
        },
        {
          id: 'eteindre',
          text: {
            fr: 'Éteindre le ventilateur en quittant la pièce',
            es: 'Apagar el ventilador al salir de la habitación',
          },
        },
        {
          id: 'frigo',
          text: {
            fr: 'Ouvrir le réfrigérateur pour rafraîchir la cuisine',
            es: 'Abrir el refrigerador para refrescar la cocina',
          },
        },
        {
          id: 'ombre',
          text: {
            fr: 'Tirer les rideaux du côté du soleil',
            es: 'Cerrar las cortinas del lado del sol',
          },
        },
        {
          id: 'lampes',
          text: {
            fr: 'Laisser toutes les lampes allumées en plein jour',
            es: 'Dejar todas las lámparas encendidas en pleno día',
          },
        },
      ],
      answers: ['fermer', 'eteindre', 'ombre'],
      hint: {
        fr: 'Garde ce qui empêche la chaleur d’entrer et ce qui arrête un appareil inutile.',
        es: 'Quédate con lo que impide que entre el calor y con lo que detiene un aparato inútil.',
      },
      explanation: {
        fr: 'Fenêtres fermées et rideaux tirés gardent la fraîcheur. Un ventilateur sans personne tourne pour rien. Un réfrigérateur ouvert chauffe la cuisine au lieu de la rafraîchir.',
        es: 'Las ventanas cerradas y las cortinas corridas conservan el fresco. Un ventilador sin nadie gira para nada. Un refrigerador abierto calienta la cocina en lugar de refrescarla.',
      },
    },
    {
      id: 'compter-renouvelables',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans cette liste, combien de sources sont renouvelables ? Vent, charbon, Soleil, pétrole, eau des rivières.',
        es: 'En esta lista, ¿cuántas fuentes son renovables? Viento, carbón, Sol, petróleo, agua de los ríos.',
      },
      answers: ['3'],
      hint: {
        fr: 'Écarte celles qui sont extraites du sous-sol et brûlées.',
        es: 'Descarta las que se extraen del subsuelo y se queman.',
      },
      explanation: {
        fr: 'Le vent, le Soleil et l’eau des rivières sont renouvelables : 3 sources. Le charbon et le pétrole ne le sont pas.',
        es: 'El viento, el Sol y el agua de los ríos son renovables: 3 fuentes. El carbón y el petróleo no lo son.',
      },
    },
    {
      id: 'deux-billes',
      kind: 'choice',
      prompt: {
        fr: 'Deux billes identiques sont lâchées sur la même rampe, l’une de 10 cm de haut, l’autre de 30 cm. Laquelle pousse la boîte le plus loin ?',
        es: 'Dos canicas idénticas se sueltan en la misma rampa, una desde 10 cm de altura y la otra desde 30 cm. ¿Cuál empuja la caja más lejos?',
      },
      options: [
        {
          id: 'haute',
          text: {
            fr: 'Celle lâchée de 30 cm',
            es: 'La que se suelta desde 30 cm',
          },
        },
        {
          id: 'basse',
          text: {
            fr: 'Celle lâchée de 10 cm',
            es: 'La que se suelta desde 10 cm',
          },
        },
        {
          id: 'pareil',
          text: {
            fr: 'Les deux pareil, car les billes sont identiques',
            es: 'Las dos igual, porque las canicas son idénticas',
          },
        },
      ],
      answer: 'haute',
      hint: {
        fr: 'Laquelle a le plus d’énergie de position au départ ?',
        es: '¿Cuál tiene más energía de posición al empezar?',
      },
      explanation: {
        fr: 'La bille la plus haute a plus d’énergie de position. Elle arrive en bas avec plus d’énergie de mouvement et pousse la boîte plus loin.',
        es: 'La canica que está más arriba tiene más energía de posición. Llega abajo con más energía de movimiento y empuja la caja más lejos.',
      },
    },
    {
      id: 'probleme-pile-vide',
      kind: 'choice',
      prompt: {
        fr: 'La lampe de poche de Mateo s’éteint : la pile est « vide ». Qu’est devenue son énergie ?',
        es: 'La linterna de Mateo se apaga: la pila está «gastada». ¿Qué pasó con su energía?',
      },
      options: [
        {
          id: 'convertie',
          text: {
            fr: 'Elle a été convertie en lumière et en chaleur.',
            es: 'Se convirtió en luz y en calor.',
          },
        },
        {
          id: 'disparue',
          text: {
            fr: 'Elle a disparu.',
            es: 'Desapareció.',
          },
        },
        {
          id: 'ampoule',
          text: {
            fr: 'Elle est restée enfermée dans l’ampoule.',
            es: 'Se quedó encerrada en el bombillo.',
          },
        },
        {
          id: 'retour',
          text: {
            fr: 'Elle est revenue dans la pile.',
            es: 'Volvió a la pila.',
          },
        },
      ],
      answer: 'convertie',
      hint: {
        fr: 'Qu’a fait la lampe pendant tout le temps où elle était allumée ?',
        es: '¿Qué hizo la linterna durante todo el tiempo que estuvo encendida?',
      },
      explanation: {
        fr: 'L’énergie de la pile a été convertie par l’ampoule en lumière et en chaleur, qui se sont dispersées. Elle n’a pas disparu.',
        es: 'El bombillo convirtió la energía de la pila en luz y en calor, que se dispersaron. No desapareció.',
      },
    },
    {
      id: 'probleme-climatisation',
      kind: 'choice',
      prompt: {
        fr: 'Chez Awa, la climatisation tourne toute la journée, fenêtres ouvertes, et la pièce reste chaude. Que lui conseilles-tu en premier ?',
        es: 'En casa de Awa, el aire acondicionado funciona todo el día con las ventanas abiertas, y la habitación sigue caliente. ¿Qué le aconsejas primero?',
      },
      options: [
        {
          id: 'fermer',
          text: {
            fr: 'Fermer les portes et les fenêtres.',
            es: 'Cerrar las puertas y las ventanas.',
          },
        },
        {
          id: 'baisser',
          text: {
            fr: 'Régler la climatisation encore plus froid.',
            es: 'Poner el aire acondicionado todavía más frío.',
          },
        },
        {
          id: 'deuxieme',
          text: {
            fr: 'Allumer un deuxième climatiseur.',
            es: 'Encender un segundo aire acondicionado.',
          },
        },
        {
          id: 'nuit',
          text: {
            fr: 'La laisser tourner aussi la nuit.',
            es: 'Dejarlo funcionando también de noche.',
          },
        },
      ],
      answer: 'fermer',
      hint: {
        fr: 'Où part l’air que l’appareil vient de refroidir ?',
        es: '¿Adónde se va el aire que el aparato acaba de enfriar?',
      },
      explanation: {
        fr: 'Fenêtres ouvertes, l’air frais s’échappe et l’air chaud entre : l’appareil travaille pour rien. Fermer garde la fraîcheur sans consommer plus.',
        es: 'Con las ventanas abiertas, el aire fresco se escapa y el aire caliente entra: el aparato trabaja para nada. Cerrar conserva el fresco sin consumir más.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-velo',
      kind: 'choice',
      prompt: {
        fr: 'Un vélo roule sur une route plate. Quelle forme d’énergie possède-t-il surtout ?',
        es: 'Una bicicleta rueda por una calle plana. ¿Qué forma de energía tiene sobre todo?',
      },
      options: [
        {
          id: 'mouvement',
          text: { fr: 'De mouvement', es: 'De movimiento' },
        },
        { id: 'position', text: { fr: 'De position', es: 'De posición' } },
        { id: 'lumineuse', text: { fr: 'Lumineuse', es: 'Luminosa' } },
        { id: 'electrique', text: { fr: 'Électrique', es: 'Eléctrica' } },
      ],
      answer: 'mouvement',
      explanation: {
        fr: 'Le vélo se déplace : il possède une énergie de mouvement. L’énergie de position dépend de la hauteur, et la route est plate.',
        es: 'La bicicleta se desplaza: tiene energía de movimiento. La energía de posición depende de la altura, y la calle es plana.',
      },
    },
    {
      id: 'quiz-renouvelables',
      kind: 'multi',
      prompt: {
        fr: 'Quelles sources d’énergie sont renouvelables ?',
        es: '¿Qué fuentes de energía son renovables?',
      },
      options: [
        { id: 'charbon', text: { fr: 'Le charbon', es: 'El carbón' } },
        { id: 'vent', text: { fr: 'Le vent', es: 'El viento' } },
        {
          id: 'gaz',
          text: { fr: 'Le gaz naturel', es: 'El gas natural' },
        },
        {
          id: 'terre',
          text: { fr: 'La chaleur de la Terre', es: 'El calor de la Tierra' },
        },
        { id: 'soleil', text: { fr: 'Le Soleil', es: 'El Sol' } },
      ],
      answers: ['vent', 'terre', 'soleil'],
      explanation: {
        fr: 'Le vent, la chaleur de la Terre et le Soleil se renouvellent sans cesse. Le charbon et le gaz naturel sont des stocks formés en des millions d’années.',
        es: 'El viento, el calor de la Tierra y el Sol se renuevan sin cesar. El carbón y el gas natural son reservas formadas durante millones de años.',
      },
    },
    {
      id: 'quiz-petrole',
      kind: 'truefalse',
      prompt: {
        fr: 'Le pétrole que l’on brûle aujourd’hui sera remplacé par la nature en quelques années.',
        es: 'El petróleo que se quema hoy será repuesto por la naturaleza en unos pocos años.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le pétrole a mis des millions d’années à se former. C’est une source non renouvelable.',
        es: 'Falso. El petróleo tardó millones de años en formarse. Es una fuente no renovable.',
      },
    },
    {
      id: 'quiz-electricite',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi dit-on que l’électricité n’est pas une source d’énergie ?',
        es: '¿Por qué se dice que la electricidad no es una fuente de energía?',
      },
      options: [
        {
          id: 'produite',
          text: {
            fr: 'Parce qu’il faut la produire à partir d’une source.',
            es: 'Porque hay que producirla a partir de una fuente.',
          },
        },
        {
          id: 'invisible',
          text: {
            fr: 'Parce qu’elle est invisible.',
            es: 'Porque es invisible.',
          },
        },
        {
          id: 'dangereuse',
          text: {
            fr: 'Parce qu’elle est dangereuse.',
            es: 'Porque es peligrosa.',
          },
        },
        {
          id: 'chere',
          text: {
            fr: 'Parce qu’elle coûte de l’argent.',
            es: 'Porque cuesta dinero.',
          },
        },
      ],
      answer: 'produite',
      explanation: {
        fr: 'Une source est fournie par la nature. L’électricité, elle, sort d’une centrale qui convertit l’énergie de l’eau, du vent, du Soleil ou d’un combustible.',
        es: 'Una fuente la ofrece la naturaleza. La electricidad, en cambio, sale de una central que convierte la energía del agua, del viento, del Sol o de un combustible.',
      },
    },
    {
      id: 'quiz-convertisseurs',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque convertisseur à la conversion qu’il réalise.',
        es: 'Une cada convertidor con la conversión que realiza.',
      },
      pairs: [
        {
          id: 'panneau',
          left: { fr: 'un panneau solaire', es: 'un panel solar' },
          right: { fr: 'lumière → électricité', es: 'luz → electricidad' },
        },
        {
          id: 'eolienne',
          left: { fr: 'une éolienne', es: 'una turbina eólica' },
          right: {
            fr: 'mouvement → électricité',
            es: 'movimiento → electricidad',
          },
        },
        {
          id: 'lampe',
          left: { fr: 'une lampe', es: 'una lámpara' },
          right: { fr: 'électricité → lumière', es: 'electricidad → luz' },
        },
        {
          id: 'moteur',
          left: {
            fr: 'le moteur d’un ventilateur',
            es: 'el motor de un ventilador',
          },
          right: {
            fr: 'électricité → mouvement',
            es: 'electricidad → movimiento',
          },
        },
      ],
      explanation: {
        fr: 'Le panneau et l’éolienne produisent de l’électricité, l’un avec la lumière, l’autre avec le vent. La lampe et le moteur la convertissent en lumière ou en mouvement.',
        es: 'El panel y la turbina eólica producen electricidad, uno con la luz y la otra con el viento. La lámpara y el motor la convierten en luz o en movimiento.',
      },
    },
    {
      id: 'quiz-barrage',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la chaîne d’énergie du barrage.',
        es: 'Completa la cadena de energía de la represa.',
      },
      text: {
        fr: 'En haut du barrage, l’eau possède une énergie de {1}. En descendant, elle gagne une énergie de {2}. La turbine et l’alternateur la convertissent en énergie {3}.',
        es: 'En lo alto de la represa, el agua tiene energía de {1}. Al bajar, gana energía de {2}. La turbina y el alternador la convierten en energía {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'mouvement', es: 'movimiento' },
            { fr: 'position', es: 'posición' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'mouvement', es: 'movimiento' },
            { fr: 'position', es: 'posición' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'lumineuse', es: 'luminosa' },
            { fr: 'électrique', es: 'eléctrica' },
            { fr: 'chimique', es: 'química' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Hauteur : énergie de position. Descente : énergie de mouvement. Après l’alternateur : énergie électrique.',
        es: 'Altura: energía de posición. Bajada: energía de movimiento. Después del alternador: energía eléctrica.',
      },
    },
    {
      id: 'quiz-ampoule-chaude',
      kind: 'choice',
      prompt: {
        fr: 'Une ampoule allumée depuis une heure est brûlante. Qu’est-ce que cela montre ?',
        es: 'Un bombillo encendido desde hace una hora está muy caliente. ¿Qué muestra eso?',
      },
      options: [
        {
          id: 'chaleur',
          text: {
            fr: 'Une partie de l’énergie électrique est convertie en chaleur.',
            es: 'Una parte de la energía eléctrica se convierte en calor.',
          },
        },
        {
          id: 'trop',
          text: {
            fr: 'L’ampoule reçoit trop d’électricité.',
            es: 'El bombillo recibe demasiada electricidad.',
          },
        },
        {
          id: 'lumiere',
          text: {
            fr: 'Toute l’énergie électrique devient de la lumière.',
            es: 'Toda la energía eléctrica se vuelve luz.',
          },
        },
        {
          id: 'panne',
          text: {
            fr: 'L’ampoule est en panne.',
            es: 'El bombillo está dañado.',
          },
        },
      ],
      answer: 'chaleur',
      explanation: {
        fr: 'Un convertisseur ne rend jamais toute l’énergie sous la forme voulue. L’ampoule donne de la lumière, et une partie de l’énergie devient de la chaleur.',
        es: 'Un convertidor nunca entrega toda la energía en la forma deseada. El bombillo da luz, y una parte de la energía se vuelve calor.',
      },
    },
    {
      id: 'quiz-geste',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces gestes économise de l’énergie ?',
        es: '¿Cuál de estos gestos ahorra energía?',
      },
      options: [
        {
          id: 'eteindre',
          text: {
            fr: 'Éteindre la lumière en quittant une pièce.',
            es: 'Apagar la luz al salir de una habitación.',
          },
        },
        {
          id: 'couvercle',
          text: {
            fr: 'Faire bouillir l’eau sans couvercle.',
            es: 'Hervir el agua sin tapa.',
          },
        },
        {
          id: 'veille',
          text: {
            fr: 'Laisser la console en veille toute la semaine.',
            es: 'Dejar la consola en espera toda la semana.',
          },
        },
        {
          id: 'douche',
          text: {
            fr: 'Laisser couler l’eau chaude en se savonnant.',
            es: 'Dejar correr el agua caliente mientras uno se enjabona.',
          },
        },
      ],
      answer: 'eteindre',
      explanation: {
        fr: 'Une lampe éteinte ne convertit plus d’énergie pour rien. Les trois autres gestes en gaspillent : chaleur qui s’échappe de la casserole, veille, eau chaude inutile.',
        es: 'Una lámpara apagada ya no convierte energía para nada. Los otros tres gestos la desperdician: calor que se escapa de la olla, modo de espera, agua caliente inútil.',
      },
    },
  ],
  flashcards: [
    {
      id: 'role-energie',
      front: {
        fr: 'Que permet de faire l’énergie ?',
        es: '¿Qué permite hacer la energía?',
      },
      back: {
        fr: 'Mettre en mouvement, chauffer, éclairer, faire fonctionner un appareil.',
        es: 'Poner en movimiento, calentar, alumbrar, hacer funcionar un aparato.',
      },
    },
    {
      id: 'renouvelables',
      front: {
        fr: 'Cite quatre sources d’énergie renouvelables.',
        es: 'Nombra cuatro fuentes de energía renovables.',
      },
      back: {
        fr: 'Le Soleil, le vent, l’eau, la chaleur de la Terre.',
        es: 'El Sol, el viento, el agua, el calor de la Tierra.',
      },
    },
    {
      id: 'non-renouvelables',
      front: {
        fr: 'Cite trois sources d’énergie non renouvelables.',
        es: 'Nombra tres fuentes de energía no renovables.',
      },
      back: {
        fr: 'Le pétrole, le gaz naturel, le charbon. Il y a aussi l’uranium.',
        es: 'El petróleo, el gas natural, el carbón. También está el uranio.',
      },
    },
    {
      id: 'electricite',
      front: {
        fr: 'L’électricité est-elle une source d’énergie ?',
        es: '¿La electricidad es una fuente de energía?',
      },
      back: {
        fr: 'Non. On la produit dans une centrale à partir d’une source.',
        es: 'No. Se produce en una central a partir de una fuente.',
      },
    },
    {
      id: 'convertisseur',
      front: {
        fr: 'Qu’est-ce qu’un convertisseur d’énergie ?',
        es: '¿Qué es un convertidor de energía?',
      },
      back: {
        fr: 'Un objet qui reçoit l’énergie sous une forme et la rend sous une autre.',
        es: 'Un objeto que recibe la energía en una forma y la entrega en otra.',
      },
    },
    {
      id: 'barrage',
      front: {
        fr: 'Quelles formes d’énergie se suivent dans un barrage ?',
        es: '¿Qué formas de energía se suceden en una represa?',
      },
      back: {
        fr: 'Énergie de position, énergie de mouvement, énergie électrique.',
        es: 'Energía de posición, energía de movimiento, energía eléctrica.',
      },
    },
    {
      id: 'economiser',
      front: {
        fr: 'Donne trois gestes qui économisent l’énergie à la maison.',
        es: 'Da tres gestos que ahorran energía en casa.',
      },
      back: {
        fr: 'Éteindre lumières et appareils, couvrir la casserole, sécher le linge au soleil.',
        es: 'Apagar luces y aparatos, tapar la olla, secar la ropa al sol.',
      },
    },
  ],
}
