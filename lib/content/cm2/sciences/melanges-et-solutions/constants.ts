import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_MELANGES_ET_SOLUTIONS: Lesson = {
  slug: 'melanges-et-solutions',
  title: {
    fr: 'Mélanger, dissoudre, séparer',
    es: 'Mezclar, disolver, separar',
  },
  summary: {
    fr: 'Du sable dans l’eau, du sel dans l’eau : deux mélanges très différents. Tu vas les reconnaître, puis choisir la technique qui sépare leurs constituants.',
    es: 'Arena en el agua, sal en el agua: dos mezclas muy distintas. Vas a reconocerlas y luego a elegir la técnica que separa sus componentes.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais distinguer un mélange homogène d’un mélange hétérogène.',
      es: 'Sé distinguir una mezcla homogénea de una mezcla heterogénea.',
    },
    {
      fr: 'Je sais expliquer qu’un solide dissous est toujours présent, même si on ne le voit plus.',
      es: 'Sé explicar que un sólido disuelto sigue presente, aunque ya no se vea.',
    },
    {
      fr: 'Je sais calculer la masse d’une solution à partir de celles de l’eau et du solide dissous.',
      es: 'Sé calcular la masa de una solución a partir de las del agua y del sólido disuelto.',
    },
    {
      fr: 'Je sais choisir une technique de séparation : tamisage, décantation, filtration, évaporation ou aimant.',
      es: 'Sé elegir una técnica de separación: tamizado, decantación, filtración, evaporación o imán.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'homogene-heterogene',
      title: {
        fr: 'Regarder un mélange de près',
        es: 'Mirar una mezcla de cerca',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Après un gros orage, l’eau de la rivière est marron : elle transporte de la terre. L’eau de la mer, elle, est transparente, et pourtant elle est salée. Dans les deux cas, l’eau est mélangée à autre chose.\n\nUn **mélange** contient plusieurs **constituants**. Si tu en distingues au moins deux à l’œil nu, le mélange est **hétérogène**. Si tu n’en distingues qu’un seul, il est **homogène**.',
            es: 'Después de una tormenta fuerte, el agua del río es de color café: lleva tierra. El agua del mar, en cambio, es transparente, y sin embargo es salada. En los dos casos, el agua está mezclada con otra cosa.\n\nUn *mélange* (una **mezcla**) contiene varios *constituants* (**componentes**). Si distingues al menos dos a simple vista, la mezcla es *hétérogène* (**heterogénea**). Si solo distingues uno, es *homogène* (**homogénea**).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Cinq mélanges observés dans un verre',
            es: 'Cinco mezclas observadas en un vaso',
          },
          headers: [
            { fr: 'Mélange', es: 'Mezcla' },
            { fr: 'Ce qu’on voit', es: 'Lo que se ve' },
            { fr: 'Type', es: 'Tipo' },
          ],
          rows: [
            [
              { fr: 'Eau et sable', es: 'Agua y arena' },
              {
                fr: 'Des grains au fond du verre',
                es: 'Granos en el fondo del vaso',
              },
              { fr: 'Hétérogène', es: 'Heterogénea' },
            ],
            [
              { fr: 'Eau et huile', es: 'Agua y aceite' },
              {
                fr: 'Deux couches, l’huile au-dessus',
                es: 'Dos capas, el aceite arriba',
              },
              { fr: 'Hétérogène', es: 'Heterogénea' },
            ],
            [
              {
                fr: 'Eau et sel, bien remués',
                es: 'Agua y sal, bien revueltas',
              },
              {
                fr: 'Un liquide limpide, aucun grain',
                es: 'Un líquido transparente, ningún grano',
              },
              { fr: 'Homogène', es: 'Homogénea' },
            ],
            [
              { fr: 'Eau et sirop', es: 'Agua y sirope' },
              {
                fr: 'Un liquide coloré, pareil partout',
                es: 'Un líquido de color, igual en todas partes',
              },
              { fr: 'Homogène', es: 'Homogénea' },
            ],
            [
              { fr: 'Riz et haricots secs', es: 'Arroz y frijoles crudos' },
              { fr: 'Deux sortes de grains', es: 'Dos clases de granos' },
              { fr: 'Hétérogène', es: 'Heterogénea' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Limpide ne veut pas dire pure',
            es: 'Transparente no quiere decir pura',
          },
          body: {
            fr: 'Une eau transparente peut contenir des substances dissoutes. L’eau de mer filtrée est limpide et pleine de sel. L’eau du robinet contient elle aussi des sels minéraux. Ce sont des mélanges homogènes.',
            es: 'Un agua transparente puede contener sustancias disueltas. El agua de mar filtrada es transparente y está llena de sal. El agua de la llave también contiene sales minerales. Son mezclas homogéneas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-eau-de-mer',
            kind: 'choice',
            prompt: {
              fr: 'L’eau de mer filtrée est parfaitement limpide. Qu’est-ce que c’est ?',
              es: 'El agua de mar filtrada es perfectamente transparente. ¿Qué es?',
            },
            options: [
              {
                id: 'homogene',
                text: {
                  fr: 'Un mélange homogène',
                  es: 'Una mezcla homogénea',
                },
              },
              {
                id: 'pure',
                text: {
                  fr: 'De l’eau pure',
                  es: 'Agua pura',
                },
              },
              {
                id: 'heterogene',
                text: {
                  fr: 'Un mélange hétérogène',
                  es: 'Una mezcla heterogénea',
                },
              },
            ],
            answer: 'homogene',
            hint: {
              fr: 'Elle est salée : elle contient donc au moins deux constituants. En vois-tu plusieurs ?',
              es: 'Es salada: contiene entonces al menos dos componentes. ¿Ves varios?',
            },
            explanation: {
              fr: 'L’eau de mer contient de l’eau et du sel dissous. On ne distingue qu’un seul liquide : c’est un mélange homogène.',
              es: 'El agua de mar contiene agua y sal disuelta. Solo se distingue un líquido: es una mezcla homogénea.',
            },
          },
        },
      ],
    },
    {
      id: 'dissolution',
      title: {
        fr: 'Vérifier que le sel dissous est toujours là',
        es: 'Comprobar que la sal disuelta sigue ahí',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Verse une cuillerée de sel dans un verre d’eau et remue. Les grains rapetissent, puis tu ne les vois plus. Le sel s’est **dissous** : il est **soluble** dans l’eau. Le mélange obtenu est une **solution**, ici de l’eau salée.\n\nLe sel a-t-il disparu ? Deux tests permettent de répondre.',
            es: 'Echa una cucharadita de sal en un vaso de agua y revuelve. Los granos se hacen más pequeños y luego dejas de verlos. La sal se **disolvió** (*dissous*): es **soluble** en el agua. La mezcla que se obtiene es una **solución** (*solution*), en este caso agua salada.\n\n¿La sal desapareció? Dos pruebas permiten responder.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Expérience à la maison : où est passé le sel ?',
            es: 'Experimento en casa: ¿adónde se fue la sal?',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Le sel qu’on ne voit plus existe-t-il encore ? Écris ton **hypothèse** avant de commencer.',
                es: '**La pregunta.** ¿La sal que ya no se ve sigue existiendo? Escribe tu **hipótesis** antes de empezar.',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Un verre transparent à moitié rempli d’eau, du sel fin, une petite cuillère, une soucoupe foncée. Une balance de cuisine si tu en as une.',
                es: '**El material.** Un vaso transparente con agua hasta la mitad, sal fina, una cucharita y un platito oscuro. Una balanza de cocina si tienes una.',
              },
            },
            {
              text: {
                fr: '**Premier test : la balance.** Pose sur la balance le verre d’eau et, à côté, un papier avec une cuillerée de sel. Note la masse.',
                es: '**Primera prueba: la balanza.** Pon en la balanza el vaso de agua y, al lado, un papel con una cucharadita de sal. Anota la masa.',
              },
            },
            {
              text: {
                fr: 'Verse le sel dans l’eau et repose le papier sur la balance. Fais tourner l’eau dans le verre jusqu’à ne plus voir de grains. Lis la masse.',
                es: 'Echa la sal en el agua y vuelve a poner el papel en la balanza. Haz girar el agua en el vaso hasta que no veas granos. Lee la masa.',
              },
            },
            {
              text: {
                fr: '**L’observation.** La balance affiche la même masse. Par exemple, 150 g d’eau et 5 g de sel donnent 155 g d’eau salée.',
                es: '**La observación.** La balanza marca la misma masa. Por ejemplo, 150 g de agua y 5 g de sal dan 155 g de agua salada.',
              },
              visual: {
                kind: 'bars',
                unit: 'g',
                data: [
                  { label: { fr: 'Eau', es: 'Agua' }, value: 150 },
                  { label: { fr: 'Sel', es: 'Sal' }, value: 5 },
                  {
                    label: { fr: 'Eau salée', es: 'Agua salada' },
                    value: 155,
                  },
                ],
              },
            },
            {
              text: {
                fr: '**Deuxième test : l’évaporation.** Verse un fond d’eau salée dans la soucoupe. Laisse-la au soleil, derrière une vitre, pendant un à trois jours.',
                es: '**Segunda prueba: la evaporación.** Echa un poquito de agua salada en el platito. Déjalo al sol, detrás de un vidrio, de uno a tres días.',
              },
            },
            {
              text: {
                fr: '**L’observation.** L’eau s’est évaporée. Il reste un dépôt blanc : des cristaux de sel.',
                es: '**La observación.** El agua se evaporó. Queda un depósito blanco: cristales de sal.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Le sel dissous est toujours là. Il est réparti dans toute l’eau, en morceaux trop petits pour être vus. Compare avec ton hypothèse.',
                es: '**La conclusión.** La sal disuelta sigue ahí. Está repartida en toda el agua, en trozos demasiado pequeños para verlos. Compara con tu hipótesis.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Dissoudre n’est pas fondre',
            es: 'Disolver no es derretir',
          },
          body: {
            fr: 'Le sucre ne fond pas dans le thé : il s’y dissout. **Fondre**, c’est passer de l’état solide à l’état liquide en chauffant, comme un glaçon ou du beurre. **Dissoudre** demande deux substances : un solide et un liquide qui le reçoit.',
            es: 'El azúcar no se derrite en el té: se disuelve. **Derretirse** (*fondre*) es pasar del estado sólido al estado líquido al calentarse, como un cubo de hielo o la mantequilla. **Disolver** (*dissoudre*) necesita dos sustancias: un sólido y un líquido que lo recibe.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Peut-on dissoudre autant de sel qu’on veut ?',
            es: '¿Se puede disolver toda la sal que uno quiera?',
          },
          body: {
            fr: 'Ajoute du sel cuillerée après cuillerée. Au bout d’un moment, des grains restent au fond, même si tu remues longtemps. L’eau ne peut plus en dissoudre : la solution est **saturée**. Tu étudieras la saturation en sixième.',
            es: 'Agrega sal cucharadita tras cucharadita. Al cabo de un rato quedan granos en el fondo, aunque revuelvas mucho tiempo. El agua ya no puede disolver más: la solución está **saturada** (*saturée*). Estudiarás la saturación en *sixième* (el primer año del *collège*).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-masse-sucre',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Tu dissous 8 g de sucre dans 100 g d’eau. Quelle est la masse de l’eau sucrée ?',
              es: 'Disuelves 8 g de azúcar en 100 g de agua. ¿Cuál es la masa del agua azucarada?',
            },
            answers: ['108'],
            suffix: 'g',
            hint: {
              fr: 'Le sucre ne se voit plus, mais il est toujours dans le verre.',
              es: 'El azúcar ya no se ve, pero sigue en el vaso.',
            },
            explanation: {
              fr: 'La masse se conserve : 100 g + 8 g = 108 g. Le sucre dissous pèse autant que le sucre en grains.',
              es: 'La masa se conserva: 100 g + 8 g = 108 g. El azúcar disuelto pesa lo mismo que el azúcar en granos.',
            },
          },
        },
      ],
    },
    {
      id: 'separer-heterogene',
      title: {
        fr: 'Séparer un mélange hétérogène',
        es: 'Separar una mezcla heterogénea',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un mélange hétérogène, les constituants restent visibles. Pour les séparer, on se sert de ce qui les distingue : la taille des grains, leur façon de tomber dans l’eau, ou leur attirance pour un aimant.',
            es: 'En una mezcla heterogénea, los componentes siguen siendo visibles. Para separarlos se aprovecha lo que los distingue: el tamaño de los granos, su manera de caer en el agua o su atracción por un imán.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre techniques pour un mélange hétérogène',
            es: 'Cuatro técnicas para una mezcla heterogénea',
          },
          headers: [
            { fr: 'Technique', es: 'Técnica' },
            { fr: 'Comment on fait', es: 'Cómo se hace' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'Tamisage', es: 'Tamisage (tamizado)' },
              {
                fr: 'On secoue le mélange sur un tamis ou une passoire. Les petits grains passent, les gros restent.',
                es: 'Se sacude la mezcla sobre un tamiz o un colador. Los granos pequeños pasan y los grandes se quedan.',
              },
              {
                fr: 'Sable et graviers, farine et grumeaux',
                es: 'Arena y piedritas, harina y grumos',
              },
            ],
            [
              { fr: 'Décantation', es: 'Décantation (decantación)' },
              {
                fr: 'On laisse reposer. Les particules lourdes tombent au fond. On verse doucement le liquide du dessus.',
                es: 'Se deja reposar. Las partículas pesadas caen al fondo. Se vierte con cuidado el líquido de arriba.',
              },
              {
                fr: 'Eau et terre, eau et sable',
                es: 'Agua y tierra, agua y arena',
              },
            ],
            [
              { fr: 'Filtration', es: 'Filtration (filtración)' },
              {
                fr: 'On verse le mélange dans un filtre en papier. Le liquide traverse, les particules solides restent.',
                es: 'Se vierte la mezcla en un filtro de papel. El líquido pasa y las partículas sólidas se quedan.',
              },
              {
                fr: 'Eau et marc de café, eau et terre fine',
                es: 'Agua y café molido, agua y tierra fina',
              },
            ],
            [
              { fr: 'Tri à l’aimant', es: 'Separación con imán' },
              {
                fr: 'On approche un aimant. Il attire les objets en fer et la plupart des objets en acier.',
                es: 'Se acerca un imán. Atrae los objetos de hierro y la mayoría de los objetos de acero.',
              },
              {
                fr: 'Clous et sable, trombones et riz',
                es: 'Clavos y arena, clips y arroz',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Choisis la bonne technique',
            es: 'Elige la técnica adecuada',
          },
          lab: { id: 'mixtures' },
          caption: {
            fr: 'Regarde le mélange, puis choisis l’outil qui sépare ses constituants.',
            es: 'Mira la mezcla y luego elige la herramienta que separa sus componentes.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Limpide ne veut pas dire potable',
            es: 'Transparente no quiere decir potable',
          },
          body: {
            fr: 'Une eau de mare filtrée devient claire. Elle contient encore des microbes et des substances dissoutes, que le filtre en papier ne retient pas. On ne la boit pas.',
            es: 'El agua de una charca, una vez filtrada, queda clara. Todavía contiene microbios y sustancias disueltas que el filtro de papel no retiene. No se bebe.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-trombones',
            kind: 'choice',
            prompt: {
              fr: 'Des trombones en acier sont tombés dans un bac de sable. Quel outil les récupère le plus vite ?',
              es: 'Unos clips de acero cayeron en una caja de arena. ¿Qué herramienta los recupera más rápido?',
            },
            options: [
              { id: 'aimant', text: { fr: 'Un aimant', es: 'Un imán' } },
              {
                id: 'filtre',
                text: { fr: 'Un filtre à café', es: 'Un filtro de café' },
              },
              {
                id: 'soleil',
                text: {
                  fr: 'Le soleil, par évaporation',
                  es: 'El sol, por evaporación',
                },
              },
              {
                id: 'repos',
                text: {
                  fr: 'Un verre qu’on laisse reposer',
                  es: 'Un vaso que se deja reposar',
                },
              },
            ],
            answer: 'aimant',
            hint: {
              fr: 'Qu’est-ce que l’acier a de particulier, et pas le sable ?',
              es: '¿Qué tiene de particular el acero que no tiene la arena?',
            },
            explanation: {
              fr: 'L’acier contient du fer : l’aimant attire les trombones et laisse le sable. Un filtre ou l’évaporation servent pour un mélange avec un liquide.',
              es: 'El acero contiene hierro: el imán atrae los clips y deja la arena. Un filtro o la evaporación sirven para una mezcla con un líquido.',
            },
          },
        },
      ],
    },
    {
      id: 'separer-homogene',
      title: {
        fr: 'Récupérer un solide dissous',
        es: 'Recuperar un sólido disuelto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Verse de l’eau salée dans un filtre à café : elle le traverse en entier, sel compris. Le sel dissous est en morceaux bien trop petits pour être arrêtés.\n\nPour le récupérer, on fait partir l’eau par **évaporation**. L’eau devient de la vapeur et s’en va dans l’air. Le sel reste dans le récipient.',
            es: 'Echa agua salada en un filtro de café: lo atraviesa por completo, con la sal incluida. La sal disuelta está en trozos demasiado pequeños para que el papel los detenga.\n\nPara recuperarla, se hace salir el agua por **evaporación** (*évaporation*). El agua se vuelve vapor y se va al aire. La sal se queda en el recipiente.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Séparer de l’eau, du sable et du sel',
            es: 'Separar agua, arena y sal',
          },
          steps: [
            {
              text: {
                fr: 'Le mélange contient du sable, visible, et du sel, dissous. Il faut deux techniques, l’une après l’autre.',
                es: 'La mezcla contiene arena, visible, y sal, disuelta. Hacen falta dos técnicas, una después de la otra.',
              },
            },
            {
              text: {
                fr: '**Filtration.** On verse le mélange dans un filtre. Le sable reste dans le papier.',
                es: '**Filtración.** Se vierte la mezcla en un filtro. La arena se queda en el papel.',
              },
            },
            {
              text: {
                fr: 'Le liquide qui a traversé est limpide. C’est de l’eau salée : un mélange homogène.',
                es: 'El líquido que pasó es transparente. Es agua salada: una mezcla homogénea.',
              },
            },
            {
              text: {
                fr: '**Évaporation.** On laisse ce liquide dans une assiette au soleil. L’eau s’évapore et les cristaux de sel apparaissent.',
                es: '**Evaporación.** Se deja ese líquido en un plato al sol. El agua se evapora y aparecen los cristales de sal.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Le sel de la mer', es: 'La sal del mar' },
          body: {
            fr: 'Au bord de certaines mers chaudes, on fait entrer l’eau de mer dans de grands bassins peu profonds. Le soleil et le vent font évaporer l’eau. Il reste le sel, que l’on ramasse. Ces bassins s’appellent des **marais salants**.',
            es: 'A orillas de algunos mares cálidos, se hace entrar el agua de mar en grandes estanques poco profundos. El sol y el viento evaporan el agua. Queda la sal, que se recoge. Esos estanques se llaman **salinas** (*marais salants*).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-eau-sable-sel',
            kind: 'order',
            prompt: {
              fr: 'Tu veux récupérer le sel d’un mélange d’eau, de sable et de sel. Range les étapes.',
              es: 'Quieres recuperar la sal de una mezcla de agua, arena y sal. Ordena las etapas.',
            },
            items: [
              {
                id: 'filtrer',
                text: {
                  fr: 'Verser le mélange dans un filtre.',
                  es: 'Verter la mezcla en un filtro.',
                },
              },
              {
                id: 'recueillir',
                text: {
                  fr: 'Recueillir l’eau salée limpide.',
                  es: 'Recoger el agua salada transparente.',
                },
              },
              {
                id: 'evaporer',
                text: {
                  fr: 'Laisser l’eau s’évaporer au soleil.',
                  es: 'Dejar que el agua se evapore al sol.',
                },
              },
              {
                id: 'cristaux',
                text: {
                  fr: 'Ramasser les cristaux de sel.',
                  es: 'Recoger los cristales de sal.',
                },
              },
            ],
            hint: {
              fr: 'Enlève d’abord ce que tu vois, puis occupe-toi de ce qui est dissous.',
              es: 'Quita primero lo que ves y luego ocúpate de lo que está disuelto.',
            },
            explanation: {
              fr: 'Le filtre retient le sable. L’eau salée le traverse. L’évaporation fait ensuite partir l’eau et laisse le sel.',
              es: 'El filtro retiene la arena. El agua salada lo atraviesa. Después, la evaporación hace salir el agua y deja la sal.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Dans un mélange **hétérogène**, on distingue au moins deux constituants. Dans un mélange **homogène**, on n’en distingue qu’un.',
      es: 'En una mezcla **heterogénea** se distinguen al menos dos componentes. En una mezcla **homogénea** solo se distingue uno.',
    },
    {
      fr: 'Un solide **dissous** n’a pas disparu : la masse de la solution est la somme des masses de l’eau et du solide.',
      es: 'Un sólido **disuelto** no desapareció: la masa de la solución es la suma de las masas del agua y del sólido.',
    },
    {
      fr: '**Dissoudre** n’est pas **fondre** : le sucre se dissout dans l’eau, le glaçon fond à la chaleur.',
      es: '**Disolver** no es **derretir**: el azúcar se disuelve en el agua, el cubo de hielo se derrite con el calor.',
    },
    {
      fr: 'Le **tamisage**, la **décantation**, la **filtration** et l’aimant séparent les mélanges hétérogènes. L’**évaporation** récupère un solide dissous.',
      es: 'El **tamizado**, la **decantación**, la **filtración** y el imán separan las mezclas heterogéneas. La **evaporación** recupera un sólido disuelto.',
    },
    {
      fr: 'Une eau limpide n’est pas forcément pure ni potable.',
      es: 'Un agua transparente no es necesariamente pura ni potable.',
    },
  ],
  terms: [
    {
      term: { fr: 'mélange', es: 'mélange (mezcla)' },
      definition: {
        fr: 'Plusieurs constituants réunis, comme de l’eau et du sable.',
        es: 'Varios componentes reunidos, como agua y arena.',
      },
    },
    {
      term: { fr: 'hétérogène', es: 'hétérogène (heterogénea)' },
      definition: {
        fr: 'Se dit d’un mélange où l’on distingue au moins deux constituants à l’œil nu.',
        es: 'Se dice de una mezcla en la que se distinguen al menos dos componentes a simple vista.',
      },
    },
    {
      term: { fr: 'homogène', es: 'homogène (homogénea)' },
      definition: {
        fr: 'Se dit d’un mélange où l’on ne distingue qu’un seul constituant.',
        es: 'Se dice de una mezcla en la que solo se distingue un componente.',
      },
    },
    {
      term: { fr: 'dissoudre', es: 'dissoudre (disolver)' },
      definition: {
        fr: 'Mélanger un solide à un liquide jusqu’à ne plus le voir. Le solide est toujours là.',
        es: 'Mezclar un sólido con un líquido hasta dejar de verlo. El sólido sigue ahí.',
      },
    },
    {
      term: { fr: 'solution', es: 'solution (solución)' },
      definition: {
        fr: 'Le mélange homogène obtenu après une dissolution, comme l’eau salée.',
        es: 'La mezcla homogénea que se obtiene después de disolver, como el agua salada.',
      },
    },
    {
      term: { fr: 'décantation', es: 'décantation (decantación)' },
      definition: {
        fr: 'Laisser reposer un mélange pour que les particules lourdes tombent au fond.',
        es: 'Dejar reposar una mezcla para que las partículas pesadas caigan al fondo.',
      },
    },
    {
      term: { fr: 'filtration', es: 'filtration (filtración)' },
      definition: {
        fr: 'Faire passer un mélange dans un filtre qui retient les particules solides.',
        es: 'Hacer pasar una mezcla por un filtro que retiene las partículas sólidas.',
      },
    },
    {
      term: { fr: 'tamisage', es: 'tamisage (tamizado)' },
      definition: {
        fr: 'Trier des grains selon leur taille avec un tamis.',
        es: 'Separar granos según su tamaño con un tamiz.',
      },
    },
  ],
  practice: [
    {
      id: 'classer-melanges',
      kind: 'classify',
      prompt: {
        fr: 'Mélange homogène ou hétérogène ?',
        es: '¿Mezcla homogénea o heterogénea?',
      },
      categories: [
        { id: 'homogene', label: { fr: 'Homogène', es: 'Homogénea' } },
        { id: 'heterogene', label: { fr: 'Hétérogène', es: 'Heterogénea' } },
      ],
      items: [
        {
          id: 'sable',
          text: { fr: 'eau et sable', es: 'agua y arena' },
          category: 'heterogene',
        },
        {
          id: 'sel',
          text: {
            fr: 'eau et sel, bien remués',
            es: 'agua y sal, bien revueltas',
          },
          category: 'homogene',
        },
        {
          id: 'huile',
          text: { fr: 'eau et huile', es: 'agua y aceite' },
          category: 'heterogene',
        },
        {
          id: 'sirop',
          text: { fr: 'eau et sirop', es: 'agua y sirope' },
          category: 'homogene',
        },
        {
          id: 'pulpe',
          text: {
            fr: 'jus d’orange avec sa pulpe',
            es: 'jugo de naranja con pulpa',
          },
          category: 'heterogene',
        },
        {
          id: 'the',
          text: { fr: 'thé sucré', es: 'té con azúcar' },
          category: 'homogene',
        },
        {
          id: 'riz',
          text: { fr: 'riz et haricots secs', es: 'arroz y frijoles crudos' },
          category: 'heterogene',
        },
      ],
      hint: {
        fr: 'Demande-toi si tu vois une seule chose ou plusieurs.',
        es: 'Pregúntate si ves una sola cosa o varias.',
      },
      explanation: {
        fr: 'Sable, huile, pulpe et haricots se voient : mélanges hétérogènes. Le sel, le sirop et le sucre sont dissous : on ne voit qu’un liquide.',
        es: 'La arena, el aceite, la pulpa y los frijoles se ven: mezclas heterogéneas. La sal, el sirope y el azúcar están disueltos: solo se ve un líquido.',
      },
    },
    {
      id: 'sucre-disparu',
      kind: 'truefalse',
      prompt: {
        fr: 'Quand le sucre est dissous dans l’eau, il a disparu.',
        es: 'Cuando el azúcar está disuelto en el agua, desapareció.',
      },
      answer: false,
      hint: {
        fr: 'Pense à la balance, avant et après.',
        es: 'Piensa en la balanza, antes y después.',
      },
      explanation: {
        fr: 'Faux. Le sucre est réparti dans l’eau en morceaux trop petits pour être vus. La masse totale n’a pas changé.',
        es: 'Falso. El azúcar está repartido en el agua en trozos demasiado pequeños para verlos. La masa total no cambió.',
      },
    },
    {
      id: 'relier-outils',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque outil à la technique qu’il sert.',
        es: 'Une cada herramienta con la técnica para la que sirve.',
      },
      pairs: [
        {
          id: 'passoire',
          left: { fr: 'une passoire', es: 'un colador' },
          right: { fr: 'tamisage', es: 'tamizado' },
        },
        {
          id: 'filtre',
          left: { fr: 'un filtre à café', es: 'un filtro de café' },
          right: { fr: 'filtration', es: 'filtración' },
        },
        {
          id: 'repos',
          left: {
            fr: 'un verre qu’on laisse reposer',
            es: 'un vaso que se deja reposar',
          },
          right: { fr: 'décantation', es: 'decantación' },
        },
        {
          id: 'assiette',
          left: {
            fr: 'une assiette au soleil',
            es: 'un plato al sol',
          },
          right: { fr: 'évaporation', es: 'evaporación' },
        },
        {
          id: 'aimant',
          left: { fr: 'un aimant', es: 'un imán' },
          right: {
            fr: 'tri des objets en fer',
            es: 'separación de los objetos de hierro',
          },
        },
      ],
      hint: {
        fr: 'Imagine ce que tu fais avec chaque objet dans la cuisine.',
        es: 'Imagina lo que haces con cada objeto en la cocina.',
      },
      explanation: {
        fr: 'La passoire trie par taille, le filtre retient les particules, le repos laisse tomber les grains, le soleil fait partir l’eau, l’aimant attire le fer.',
        es: 'El colador separa por tamaño, el filtro retiene las partículas, el reposo deja caer los granos, el sol hace salir el agua y el imán atrae el hierro.',
      },
    },
    {
      id: 'masse-solution',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Tu dissous 12 g de sel dans 250 g d’eau. Quelle est la masse de la solution ?',
        es: 'Disuelves 12 g de sal en 250 g de agua. ¿Cuál es la masa de la solución?',
      },
      answers: ['262'],
      suffix: 'g',
      hint: {
        fr: 'Le sel dissous compte toujours dans la masse.',
        es: 'La sal disuelta sigue contando en la masa.',
      },
      explanation: {
        fr: '250 g + 12 g = 262 g. La masse se conserve pendant une dissolution.',
        es: '250 g + 12 g = 262 g. La masa se conserva cuando algo se disuelve.',
      },
    },
    {
      id: 'dissoudre-ou-fondre',
      kind: 'choice',
      prompt: {
        fr: 'Quel verbe convient ? « Le sucre … dans le café. »',
        es: '¿Qué verbo conviene? «El azúcar … en el café».',
      },
      options: [
        {
          id: 'dissout',
          text: { fr: 'se dissout', es: 'se disuelve' },
        },
        { id: 'fond', text: { fr: 'fond', es: 'se derrite' } },
        { id: 'evapore', text: { fr: 's’évapore', es: 'se evapora' } },
        { id: 'disparait', text: { fr: 'disparaît', es: 'desaparece' } },
      ],
      answer: 'dissout',
      hint: {
        fr: 'Il y a un solide et un liquide qui le reçoit.',
        es: 'Hay un sólido y un líquido que lo recibe.',
      },
      explanation: {
        fr: 'Le sucre se mélange au café jusqu’à ne plus être visible : il se dissout. Fondre, c’est devenir liquide en chauffant, sans autre substance.',
        es: 'El azúcar se mezcla con el café hasta que ya no se ve: se disuelve. Derretirse es volverse líquido al calentarse, sin otra sustancia.',
      },
    },
    {
      id: 'eau-boueuse',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le récit avec les bons mots.',
        es: 'Completa el relato con las palabras correctas.',
      },
      text: {
        fr: 'On laisse reposer l’eau boueuse et la terre tombe au fond : c’est la {1}. On verse ensuite l’eau dans un filtre en papier : c’est la {2}. Le liquide obtenu est {3}, mais on ne le boit pas.',
        es: 'Se deja reposar el agua con barro y la tierra cae al fondo: es la {1}. Luego se vierte el agua en un filtro de papel: es la {2}. El líquido que se obtiene es {3}, pero no se bebe.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'décantation', es: 'decantación' },
            { fr: 'dissolution', es: 'disolución' },
            { fr: 'évaporation', es: 'evaporación' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'fusion', es: 'fusión' },
            { fr: 'filtration', es: 'filtración' },
            { fr: 'décantation', es: 'decantación' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'pur', es: 'puro' },
            { fr: 'limpide', es: 'transparente' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Reposer, puis passer dans un papier : chaque geste a son nom.',
        es: 'Reposar y luego pasar por un papel: cada gesto tiene su nombre.',
      },
      explanation: {
        fr: 'Le repos est une décantation, le passage dans le papier une filtration. Le liquide est limpide, mais il peut encore contenir des microbes et des substances dissoutes.',
        es: 'El reposo es una decantación y el paso por el papel, una filtración. El líquido es transparente, pero todavía puede contener microbios y sustancias disueltas.',
      },
    },
    {
      id: 'filtre-separe',
      kind: 'multi',
      prompt: {
        fr: 'Quels mélanges un filtre à café peut-il séparer ?',
        es: '¿Qué mezclas puede separar un filtro de café?',
      },
      options: [
        {
          id: 'sable',
          text: { fr: 'eau et sable', es: 'agua y arena' },
        },
        {
          id: 'sel',
          text: { fr: 'eau et sel dissous', es: 'agua y sal disuelta' },
        },
        {
          id: 'marc',
          text: { fr: 'eau et marc de café', es: 'agua y café molido' },
        },
        {
          id: 'sucre',
          text: { fr: 'eau et sucre dissous', es: 'agua y azúcar disuelto' },
        },
        {
          id: 'terre',
          text: { fr: 'eau et terre', es: 'agua y tierra' },
        },
      ],
      answers: ['sable', 'marc', 'terre'],
      hint: {
        fr: 'Le papier arrête seulement les particules assez grosses pour être vues.',
        es: 'El papel detiene solo las partículas lo bastante grandes para verse.',
      },
      explanation: {
        fr: 'Le filtre retient le sable, le marc et la terre. Le sel et le sucre dissous le traversent avec l’eau.',
        es: 'El filtro retiene la arena, el café molido y la tierra. La sal y el azúcar disueltos lo atraviesan con el agua.',
      },
    },
    {
      id: 'demarche',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes de la démarche scientifique.',
        es: 'Ordena las etapas del método científico.',
      },
      items: [
        {
          id: 'question',
          text: {
            fr: 'Je me pose une question.',
            es: 'Me hago una pregunta.',
          },
        },
        {
          id: 'hypothese',
          text: {
            fr: 'J’écris mon hypothèse.',
            es: 'Escribo mi hipótesis.',
          },
        },
        {
          id: 'test',
          text: { fr: 'Je fais un test.', es: 'Hago una prueba.' },
        },
        {
          id: 'observation',
          text: {
            fr: 'J’observe et je note.',
            es: 'Observo y anoto.',
          },
        },
        {
          id: 'conclusion',
          text: {
            fr: 'Je conclus et je compare avec mon hypothèse.',
            es: 'Concluyo y comparo con mi hipótesis.',
          },
        },
      ],
      hint: {
        fr: 'Reprends l’ordre de l’expérience du sel.',
        es: 'Retoma el orden del experimento de la sal.',
      },
      explanation: {
        fr: 'Question, hypothèse, test, observation, conclusion. L’hypothèse vient avant le test, sinon on ne peut pas la comparer au résultat.',
        es: 'Pregunta, hipótesis, prueba, observación, conclusión. La hipótesis va antes de la prueba; si no, no se puede comparar con el resultado.',
      },
    },
    {
      id: 'seau-riviere',
      kind: 'choice',
      prompt: {
        fr: 'Tu remplis un seau d’eau de rivière boueuse et tu attends une heure sans y toucher. Que vois-tu ?',
        es: 'Llenas un balde con agua de río llena de barro y esperas una hora sin tocarlo. ¿Qué ves?',
      },
      options: [
        {
          id: 'depot',
          text: {
            fr: 'La terre s’est déposée au fond et l’eau du dessus est plus claire.',
            es: 'La tierra se depositó en el fondo y el agua de arriba está más clara.',
          },
        },
        {
          id: 'dissoute',
          text: {
            fr: 'La terre s’est dissoute : l’eau est devenue limpide partout.',
            es: 'La tierra se disolvió: el agua quedó transparente en todas partes.',
          },
        },
        {
          id: 'evaporee',
          text: {
            fr: 'La terre s’est évaporée.',
            es: 'La tierra se evaporó.',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Rien n’a changé.',
            es: 'Nada cambió.',
          },
        },
      ],
      answer: 'depot',
      hint: {
        fr: 'Les grains de terre sont plus lourds que l’eau.',
        es: 'Los granos de tierra son más pesados que el agua.',
      },
      explanation: {
        fr: 'Au repos, les particules de terre tombent au fond : c’est une décantation. La terre n’est pas soluble dans l’eau.',
        es: 'En reposo, las partículas de tierra caen al fondo: es una decantación. La tierra no es soluble en el agua.',
      },
    },
    {
      id: 'probleme-filtre',
      kind: 'choice',
      prompt: {
        fr: 'Tomás dissout complètement 5 g de sel dans 100 g d’eau, puis verse le tout dans un filtre à café. Quelle masse de sel reste dans le filtre ?',
        es: 'Tomás disuelve por completo 5 g de sal en 100 g de agua y luego vierte todo en un filtro de café. ¿Qué masa de sal queda en el filtro?',
      },
      options: [
        {
          id: 'zero',
          text: {
            fr: 'Presque rien : le sel dissous traverse le filtre.',
            es: 'Casi nada: la sal disuelta atraviesa el filtro.',
          },
        },
        { id: 'cinq', text: '5 g' },
        { id: 'moitie', text: '2,5 g' },
        { id: 'tout', text: '105 g' },
      ],
      answer: 'zero',
      hint: {
        fr: 'Un filtre arrête des grains. Reste-t-il des grains de sel dans l’eau ?',
        es: 'Un filtro detiene granos. ¿Quedan granos de sal en el agua?',
      },
      explanation: {
        fr: 'Le sel dissous est en morceaux bien plus petits que les trous du papier. Il passe avec l’eau. Pour le récupérer, il faut une évaporation.',
        es: 'La sal disuelta está en trozos mucho más pequeños que los agujeros del papel. Pasa con el agua. Para recuperarla hace falta una evaporación.',
      },
    },
    {
      id: 'probleme-limonade',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Inés prépare une boisson : 200 g d’eau et deux cuillerées de sucre de 6 g chacune. Tout le sucre est dissous. Quelle est la masse de la boisson ?',
        es: 'Inés prepara una bebida: 200 g de agua y dos cucharaditas de azúcar de 6 g cada una. Todo el azúcar está disuelto. ¿Cuál es la masa de la bebida?',
      },
      answers: ['212'],
      suffix: 'g',
      hint: {
        fr: 'Calcule d’abord la masse de sucre ajoutée en tout.',
        es: 'Calcula primero la masa total de azúcar que se agregó.',
      },
      explanation: {
        fr: 'Deux cuillerées font 2 × 6 = 12 g de sucre. 200 g + 12 g = 212 g.',
        es: 'Dos cucharaditas son 2 × 6 = 12 g de azúcar. 200 g + 12 g = 212 g.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-heterogene',
      kind: 'choice',
      prompt: {
        fr: 'À quoi reconnaît-on un mélange hétérogène ?',
        es: '¿Cómo se reconoce una mezcla heterogénea?',
      },
      options: [
        {
          id: 'deux',
          text: {
            fr: 'On distingue au moins deux constituants à l’œil nu.',
            es: 'Se distinguen al menos dos componentes a simple vista.',
          },
        },
        {
          id: 'un',
          text: {
            fr: 'On ne distingue qu’un seul constituant.',
            es: 'Solo se distingue un componente.',
          },
        },
        {
          id: 'liquide',
          text: {
            fr: 'Il contient toujours de l’eau.',
            es: 'Siempre contiene agua.',
          },
        },
        {
          id: 'couleur',
          text: {
            fr: 'Il est toujours coloré.',
            es: 'Siempre tiene color.',
          },
        },
      ],
      answer: 'deux',
      explanation: {
        fr: 'Hétérogène veut dire qu’on voit plusieurs constituants, comme le sable au fond de l’eau. Un mélange homogène n’en montre qu’un.',
        es: 'Heterogénea quiere decir que se ven varios componentes, como la arena en el fondo del agua. Una mezcla homogénea solo muestra uno.',
      },
    },
    {
      id: 'quiz-classer',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mélange dans la bonne boîte.',
        es: 'Coloca cada mezcla en la caja correcta.',
      },
      categories: [
        { id: 'homogene', label: { fr: 'Homogène', es: 'Homogénea' } },
        { id: 'heterogene', label: { fr: 'Hétérogène', es: 'Heterogénea' } },
      ],
      items: [
        {
          id: 'gravier',
          text: { fr: 'eau et graviers', es: 'agua y piedritas' },
          category: 'heterogene',
        },
        {
          id: 'sucre',
          text: {
            fr: 'eau et sucre, bien remués',
            es: 'agua y azúcar, bien revueltas',
          },
          category: 'homogene',
        },
        {
          id: 'vinaigrette',
          text: {
            fr: 'huile et vinaigre au repos',
            es: 'aceite y vinagre en reposo',
          },
          category: 'heterogene',
        },
        {
          id: 'mer',
          text: { fr: 'eau de mer filtrée', es: 'agua de mar filtrada' },
          category: 'homogene',
        },
        {
          id: 'coquillages',
          text: { fr: 'sable et coquillages', es: 'arena y conchas' },
          category: 'heterogene',
        },
        {
          id: 'menthe',
          text: {
            fr: 'eau et sirop de menthe',
            es: 'agua y sirope de menta',
          },
          category: 'homogene',
        },
      ],
      explanation: {
        fr: 'Graviers, deux couches de liquide et coquillages se voient : hétérogènes. Sucre, sel de mer et sirop sont dissous : homogènes.',
        es: 'Las piedritas, las dos capas de líquido y las conchas se ven: heterogéneas. El azúcar, la sal del mar y el sirope están disueltos: homogéneas.',
      },
    },
    {
      id: 'quiz-filtre-sel',
      kind: 'truefalse',
      prompt: {
        fr: 'Un filtre en papier retient le sel dissous dans l’eau.',
        es: 'Un filtro de papel retiene la sal disuelta en el agua.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le sel dissous traverse le filtre avec l’eau. Le papier n’arrête que les particules solides visibles.',
        es: 'Falso. La sal disuelta atraviesa el filtro con el agua. El papel solo detiene las partículas sólidas visibles.',
      },
    },
    {
      id: 'quiz-masse',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Tu dissous 15 g de sel dans 200 g d’eau. Quelle est la masse de l’eau salée ?',
        es: 'Disuelves 15 g de sal en 200 g de agua. ¿Cuál es la masa del agua salada?',
      },
      answers: ['215'],
      suffix: 'g',
      explanation: {
        fr: '200 g + 15 g = 215 g. Le sel ne se voit plus, mais sa masse est toujours là.',
        es: '200 g + 15 g = 215 g. La sal ya no se ve, pero su masa sigue ahí.',
      },
    },
    {
      id: 'quiz-recuperer-sel',
      kind: 'choice',
      prompt: {
        fr: 'Quelle technique permet de récupérer le sel d’une eau salée ?',
        es: '¿Qué técnica permite recuperar la sal de un agua salada?',
      },
      options: [
        {
          id: 'evaporation',
          text: { fr: 'L’évaporation', es: 'La evaporación' },
        },
        {
          id: 'filtration',
          text: { fr: 'La filtration', es: 'La filtración' },
        },
        {
          id: 'decantation',
          text: { fr: 'La décantation', es: 'La decantación' },
        },
        { id: 'tamisage', text: { fr: 'Le tamisage', es: 'El tamizado' } },
      ],
      answer: 'evaporation',
      explanation: {
        fr: 'L’eau s’évapore et le sel reste. Filtre, repos et tamis ne séparent que des particules visibles.',
        es: 'El agua se evapora y la sal se queda. El filtro, el reposo y el tamiz solo separan partículas visibles.',
      },
    },
    {
      id: 'quiz-techniques',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque description à sa technique.',
        es: 'Une cada descripción con su técnica.',
      },
      pairs: [
        {
          id: 'decantation',
          left: {
            fr: 'On laisse reposer, puis on verse doucement le liquide du dessus.',
            es: 'Se deja reposar y luego se vierte con cuidado el líquido de arriba.',
          },
          right: { fr: 'décantation', es: 'decantación' },
        },
        {
          id: 'filtration',
          left: {
            fr: 'On fait passer le mélange dans un papier qui retient les grains.',
            es: 'Se hace pasar la mezcla por un papel que retiene los granos.',
          },
          right: { fr: 'filtration', es: 'filtración' },
        },
        {
          id: 'tamisage',
          left: {
            fr: 'On secoue le mélange sur une grille : les petits grains passent.',
            es: 'Se sacude la mezcla sobre una rejilla: los granos pequeños pasan.',
          },
          right: { fr: 'tamisage', es: 'tamizado' },
        },
        {
          id: 'evaporation',
          left: {
            fr: 'On laisse l’eau partir dans l’air.',
            es: 'Se deja que el agua se vaya al aire.',
          },
          right: { fr: 'évaporation', es: 'evaporación' },
        },
      ],
      explanation: {
        fr: 'Reposer : décantation. Papier : filtration. Grille : tamisage. Eau qui part dans l’air : évaporation.',
        es: 'Reposar: decantación. Papel: filtración. Rejilla: tamizado. Agua que se va al aire: evaporación.',
      },
    },
    {
      id: 'quiz-fusion-ou-dissolution',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces exemples est une fusion, et pas une dissolution ?',
        es: '¿Cuál de estos ejemplos es una fusión y no una disolución?',
      },
      options: [
        {
          id: 'glacon',
          text: {
            fr: 'Un glaçon devient liquide dans un verre vide.',
            es: 'Un cubo de hielo se vuelve líquido en un vaso vacío.',
          },
        },
        {
          id: 'sucre',
          text: {
            fr: 'Du sucre se mélange au thé.',
            es: 'El azúcar se mezcla con el té.',
          },
        },
        {
          id: 'sel',
          text: {
            fr: 'Du sel se mélange à la soupe.',
            es: 'La sal se mezcla con la sopa.',
          },
        },
        {
          id: 'sirop',
          text: {
            fr: 'Du sirop se mélange à l’eau.',
            es: 'El sirope se mezcla con el agua.',
          },
        },
      ],
      answer: 'glacon',
      explanation: {
        fr: 'Le glaçon est seul et devient liquide en se réchauffant : c’est une fusion. Dans les trois autres cas, deux substances se mélangent.',
        es: 'El cubo de hielo está solo y se vuelve líquido al calentarse: es una fusión. En los otros tres casos se mezclan dos sustancias.',
      },
    },
    {
      id: 'quiz-potable',
      kind: 'choice',
      prompt: {
        fr: 'Tu as filtré l’eau d’une mare : elle est limpide. Peux-tu la boire ?',
        es: 'Filtraste el agua de una charca: está transparente. ¿Puedes beberla?',
      },
      options: [
        {
          id: 'non',
          text: {
            fr: 'Non : elle peut encore contenir des microbes et des substances dissoutes.',
            es: 'No: todavía puede contener microbios y sustancias disueltas.',
          },
        },
        {
          id: 'oui-limpide',
          text: {
            fr: 'Oui : une eau limpide est une eau pure.',
            es: 'Sí: un agua transparente es un agua pura.',
          },
        },
        {
          id: 'oui-filtre',
          text: {
            fr: 'Oui : le filtre retient tout sauf l’eau.',
            es: 'Sí: el filtro retiene todo menos el agua.',
          },
        },
      ],
      answer: 'non',
      explanation: {
        fr: 'Le filtre en papier arrête les particules visibles. Les microbes et ce qui est dissous passent. Limpide ne veut pas dire potable.',
        es: 'El filtro de papel detiene las partículas visibles. Los microbios y lo que está disuelto pasan. Transparente no quiere decir potable.',
      },
    },
  ],
  flashcards: [
    {
      id: 'heterogene',
      front: {
        fr: 'Qu’est-ce qu’un mélange hétérogène ?',
        es: '¿Qué es una mezcla heterogénea?',
      },
      back: {
        fr: 'Un mélange où l’on distingue au moins deux constituants, comme l’eau et le sable.',
        es: 'Una mezcla en la que se distinguen al menos dos componentes, como agua y arena.',
      },
    },
    {
      id: 'homogene',
      front: {
        fr: 'Qu’est-ce qu’un mélange homogène ?',
        es: '¿Qué es una mezcla homogénea?',
      },
      back: {
        fr: 'Un mélange où l’on ne distingue qu’un seul constituant, comme l’eau salée.',
        es: 'Una mezcla en la que solo se distingue un componente, como el agua salada.',
      },
    },
    {
      id: 'sel-dissous',
      front: {
        fr: 'Le sel dissous dans l’eau a-t-il disparu ?',
        es: '¿La sal disuelta en el agua desapareció?',
      },
      back: {
        fr: 'Non. Il est toujours là : la masse n’a pas changé et l’évaporation le fait réapparaître.',
        es: 'No. Sigue ahí: la masa no cambió y la evaporación la hace reaparecer.',
      },
    },
    {
      id: 'dissoudre-fondre',
      front: {
        fr: 'Quelle est la différence entre dissoudre et fondre ?',
        es: '¿Qué diferencia hay entre disolver y derretir?',
      },
      back: {
        fr: 'Dissoudre : un solide se mélange à un liquide. Fondre : un solide devient liquide en chauffant.',
        es: 'Disolver: un sólido se mezcla con un líquido. Derretir: un sólido se vuelve líquido al calentarse.',
      },
    },
    {
      id: 'decantation',
      front: {
        fr: 'Qu’est-ce que la décantation ?',
        es: '¿Qué es la decantación?',
      },
      back: {
        fr: 'On laisse reposer le mélange : les particules lourdes tombent au fond.',
        es: 'Se deja reposar la mezcla: las partículas pesadas caen al fondo.',
      },
    },
    {
      id: 'recuperer-sel',
      front: {
        fr: 'Comment récupérer le sel d’une eau salée ?',
        es: '¿Cómo se recupera la sal de un agua salada?',
      },
      back: {
        fr: 'Par évaporation : l’eau s’en va dans l’air, le sel reste.',
        es: 'Por evaporación: el agua se va al aire y la sal se queda.',
      },
    },
    {
      id: 'eau-limpide',
      front: {
        fr: 'Une eau limpide est-elle forcément potable ?',
        es: '¿Un agua transparente es necesariamente potable?',
      },
      back: {
        fr: 'Non. Elle peut contenir des microbes et des substances dissoutes.',
        es: 'No. Puede contener microbios y sustancias disueltas.',
      },
    },
  ],
}
