import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_ETATS_DE_L_EAU: Lesson = {
  slug: 'etats-de-l-eau',
  title: {
    fr: 'Suivre l’eau quand elle change d’état',
    es: 'Seguir el agua cuando cambia de estado',
  },
  summary: {
    fr: 'L’eau peut être solide, liquide ou gazeuse. Tu vas nommer ses changements d’état, vérifier que sa masse ne change pas et suivre son voyage dans la nature.',
    es: 'El agua puede ser sólida, líquida o gaseosa. Vas a nombrar sus cambios de estado, comprobar que su masa no cambia y seguir su viaje por la naturaleza.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais reconnaître les trois états de l’eau.',
      es: 'Sé reconocer los tres estados del agua.',
    },
    {
      fr: 'Je sais nommer les changements d’état et donner les repères 0 °C et 100 °C.',
      es: 'Sé nombrar los cambios de estado y dar las referencias 0 °C y 100 °C.',
    },
    {
      fr: 'Je sais expliquer que la masse de l’eau ne change pas quand elle change d’état.',
      es: 'Sé explicar que la masa del agua no cambia cuando cambia de estado.',
    },
    {
      fr: 'Je sais distinguer l’évaporation de l’ébullition.',
      es: 'Sé distinguir la evaporación de la ebullición.',
    },
    {
      fr: 'Je sais décrire les étapes du cycle de l’eau dans la nature.',
      es: 'Sé describir las etapas del ciclo del agua en la naturaleza.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'trois-etats',
      title: {
        fr: 'Reconnaître les trois états de l’eau',
        es: 'Reconocer los tres estados del agua',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Il fait chaud. Tu sors des glaçons du congélateur et tu les poses dans un verre. Dix minutes plus tard, ils ont rapetissé et le fond du verre est mouillé. C’est toujours de l’eau, mais elle a changé d’**état**.\n\nL’eau existe sous trois états. À l’état **solide**, c’est la glace. À l’état **liquide**, elle coule du robinet ou tombe en pluie. À l’état **gazeux**, c’est la **vapeur d’eau**, mélangée à l’air.',
            es: 'Hace calor. Sacas unos cubos de hielo del congelador y los pones en un vaso. Diez minutos después son más pequeños y el fondo del vaso está mojado. Sigue siendo agua, pero cambió de *état* (**estado**).\n\nEl agua existe en tres estados. En estado *solide* (**sólido**) es hielo. En estado *liquide* (**líquido**) sale de la llave o cae como lluvia. En estado *gazeux* (**gaseoso**) es la *vapeur d’eau* (**vapor de agua**), mezclada con el aire.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Comment reconnaître chaque état',
            es: 'Cómo reconocer cada estado',
          },
          headers: [
            { fr: 'État', es: 'Estado' },
            { fr: 'Ce qu’on observe', es: 'Lo que se observa' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'Solide', es: 'Sólido' },
              {
                fr: 'Il garde sa forme : on peut le tenir dans la main.',
                es: 'Conserva su forma: se puede sostener en la mano.',
              },
              {
                fr: 'Glaçon, grêlon, givre du congélateur',
                es: 'Cubo de hielo, granizo, escarcha del congelador',
              },
            ],
            [
              { fr: 'Liquide', es: 'Líquido' },
              {
                fr: 'Il coule et prend la forme du récipient. Au repos, sa surface est plate et horizontale.',
                es: 'Fluye y toma la forma del recipiente. En reposo, su superficie es plana y horizontal.',
              },
              {
                fr: 'Pluie, rivière, rosée',
                es: 'Lluvia, río, rocío',
              },
            ],
            [
              { fr: 'Gaz', es: 'Gas' },
              {
                fr: 'Il est invisible et occupe toute la place disponible.',
                es: 'Es invisible y ocupa todo el espacio disponible.',
              },
              {
                fr: 'Vapeur d’eau dans l’air',
                es: 'Vapor de agua en el aire',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La vapeur d’eau ne se voit pas',
            es: 'El vapor de agua no se ve',
          },
          body: {
            fr: 'Le petit nuage blanc au-dessus d’une casserole est fait de minuscules gouttes d’eau liquide. La vapeur d’eau, elle, est un gaz invisible. Elle se trouve juste au-dessus de l’eau qui bout, là où tu ne vois rien.\n\nLes nuages du ciel sont faits eux aussi de gouttelettes d’eau liquide ou de cristaux de glace.',
            es: 'La nubecita blanca que sale de una olla está hecha de gotas diminutas de agua líquida. El vapor de agua, en cambio, es un gas invisible. Está justo encima del agua que hierve, donde no ves nada.\n\nLas nubes del cielo también están hechas de gotitas de agua líquida o de cristales de hielo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-nuage-casserole',
            kind: 'choice',
            prompt: {
              fr: 'De quoi est fait le nuage blanc qui s’élève d’une casserole d’eau bouillante ?',
              es: '¿De qué está hecha la nube blanca que sube de una olla de agua hirviendo?',
            },
            options: [
              {
                id: 'gouttes',
                text: {
                  fr: 'De minuscules gouttes d’eau liquide.',
                  es: 'De gotas diminutas de agua líquida.',
                },
              },
              {
                id: 'gaz',
                text: {
                  fr: 'De vapeur d’eau, un gaz.',
                  es: 'De vapor de agua, un gas.',
                },
              },
              {
                id: 'fumee',
                text: { fr: 'De fumée.', es: 'De humo.' },
              },
              {
                id: 'air',
                text: { fr: 'D’air chaud.', es: 'De aire caliente.' },
              },
            ],
            answer: 'gouttes',
            hint: {
              fr: 'Un gaz comme la vapeur d’eau est invisible. Ici, tu vois quelque chose.',
              es: 'Un gas como el vapor de agua es invisible. Aquí ves algo.',
            },
            explanation: {
              fr: 'Ce que tu vois est de l’eau liquide en gouttelettes très fines. La vapeur d’eau est invisible : elle s’est refroidie dans l’air et s’est condensée.',
              es: 'Lo que ves es agua líquida en gotitas muy finas. El vapor de agua es invisible: se enfrió en el aire y se condensó.',
            },
          },
        },
      ],
    },
    {
      id: 'changements-d-etat',
      title: {
        fr: 'Nommer les changements d’état',
        es: 'Nombrar los cambios de estado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chauffe de la glace : elle devient liquide. Refroidis assez l’eau liquide : elle redevient de la glace. L’eau passe d’un état à un autre, et chaque passage porte un nom.',
            es: 'Calienta hielo: se vuelve líquido. Enfría lo suficiente el agua líquida: vuelve a ser hielo. El agua pasa de un estado a otro, y cada paso tiene un nombre.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les quatre changements d’état à connaître',
            es: 'Los cuatro cambios de estado que hay que conocer',
          },
          headers: [
            { fr: 'Nom', es: 'Nombre' },
            { fr: 'Passage', es: 'Paso' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              { fr: 'Fusion', es: 'Fusion (fusión)' },
              { fr: 'solide → liquide', es: 'sólido → líquido' },
              {
                fr: 'Un glaçon fond dans un verre.',
                es: 'Un cubo de hielo se derrite en un vaso.',
              },
            ],
            [
              { fr: 'Solidification', es: 'Solidification (solidificación)' },
              { fr: 'liquide → solide', es: 'líquido → sólido' },
              {
                fr: 'L’eau gèle dans le bac à glaçons.',
                es: 'El agua se congela en el molde de hielo.',
              },
            ],
            [
              { fr: 'Vaporisation', es: 'Vaporisation (vaporización)' },
              { fr: 'liquide → gaz', es: 'líquido → gas' },
              {
                fr: 'Le linge mouillé sèche.',
                es: 'La ropa mojada se seca.',
              },
            ],
            [
              {
                fr: 'Condensation (ou liquéfaction)',
                es: 'Condensation (condensación)',
              },
              { fr: 'gaz → liquide', es: 'gas → líquido' },
              {
                fr: 'De la buée se forme sur un verre froid.',
                es: 'Un vaso frío se empaña con gotitas.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Pour l’eau pure, au niveau de la mer, deux températures servent de repères. La glace fond à **0 °C**, et l’eau liquide gèle à cette même température. L’eau bout à **100 °C**.',
            es: 'Para el agua pura, al nivel del mar, dos temperaturas sirven de referencia. El hielo se derrite a **0 °C**, y el agua líquida se congela a esa misma temperatura. El agua hierve a **100 °C**.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les deux repères sur le thermomètre',
            es: 'Las dos referencias en el termómetro',
          },
          visual: {
            kind: 'number-line',
            min: -20,
            max: 120,
            step: 10,
            labelEvery: 2,
            marks: [
              { value: 0, label: '0 °C' },
              { value: 100, label: '100 °C' },
            ],
          },
          caption: {
            fr: 'Au niveau de la mer : en dessous de 0 °C, l’eau est solide. De 0 °C à 100 °C, elle est liquide. À 100 °C, elle bout et devient de la vapeur.',
            es: 'Al nivel del mar: por debajo de 0 °C, el agua es sólida. De 0 °C a 100 °C es líquida. A 100 °C hierve y se vuelve vapor.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Pourquoi « au niveau de la mer » ?',
            es: '¿Por qué «al nivel del mar»?',
          },
          body: {
            fr: 'En altitude, l’air appuie moins fort sur l’eau. Elle bout alors à une température plus basse : vers 93 °C à 2 000 m. Dans une ville de montagne, l’eau du riz bout donc avant 100 °C.',
            es: 'En las alturas, el aire empuja menos sobre el agua. Entonces hierve a una temperatura más baja: cerca de 93 °C a 2 000 m. En una ciudad de montaña, el agua del arroz hierve antes de llegar a 100 °C.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Chauffe et refroidis l’eau',
            es: 'Calienta y enfría el agua',
          },
          lab: { id: 'states-of-matter' },
          caption: {
            fr: 'Change la température et repère le moment où l’eau change d’état.',
            es: 'Cambia la temperatura y fíjate en el momento en que el agua cambia de estado.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fusion',
            kind: 'cloze',
            prompt: {
              fr: 'Complète avec le bon mot et la bonne température.',
              es: 'Completa con la palabra y la temperatura correctas.',
            },
            text: {
              fr: 'Un glaçon devient de l’eau liquide : c’est la {1}. Pour l’eau pure, cela se passe à {2} °C.',
              es: 'Un cubo de hielo se vuelve agua líquida: es la {1}. Para el agua pura, ocurre a {2} °C.',
            },
            gaps: [
              {
                id: '1',
                options: [
                  { fr: 'fusion', es: 'fusión' },
                  { fr: 'solidification', es: 'solidificación' },
                  { fr: 'condensation', es: 'condensación' },
                ],
                answer: 0,
              },
              { id: '2', options: ['0', '10', '100'], answer: 0 },
            ],
            hint: {
              fr: 'On part d’un solide et on arrive à un liquide.',
              es: 'Se parte de un sólido y se llega a un líquido.',
            },
            explanation: {
              fr: 'Le passage du solide au liquide est la fusion. La glace d’eau pure fond à 0 °C.',
              es: 'El paso de sólido a líquido es la fusión. El hielo de agua pura se derrite a 0 °C.',
            },
          },
        },
      ],
    },
    {
      id: 'masse-conservee',
      title: {
        fr: 'Peser l’eau avant et après la fusion',
        es: 'Pesar el agua antes y después de la fusión',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un glaçon qui fond devient-il plus léger ? En sciences, on ne répond pas au hasard. On pose une question, on écrit ce qu’on pense, on fait un test, on observe, puis on conclut. Suis ce chemin avec un bocal et une balance.',
            es: '¿Un cubo de hielo que se derrite se vuelve más liviano? En ciencias no se responde al azar. Se plantea una pregunta, se escribe lo que uno piensa, se hace una prueba, se observa y luego se concluye. Sigue ese camino con un frasco y una balanza.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Expérience à la maison : la glace qui fond',
            es: 'Experimento en casa: el hielo que se derrite',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Quand la glace fond, la masse de l’eau augmente-t-elle, diminue-t-elle ou reste-t-elle la même ? Écris ta réponse avant de commencer : c’est ton **hypothèse**.',
                es: '**La pregunta.** Cuando el hielo se derrite, ¿la masa del agua aumenta, disminuye o sigue igual? Escribe tu respuesta antes de empezar: es tu **hipótesis**.',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Un bocal avec son couvercle, cinq glaçons, une balance de cuisine et un torchon.',
                es: '**El material.** Un frasco con su tapa, cinco cubos de hielo, una balanza de cocina y un trapo.',
              },
            },
            {
              text: {
                fr: '**Le test.** Mets les glaçons dans le bocal et ferme-le. Pèse-le tout de suite et note la masse.',
                es: '**La prueba.** Pon los cubos de hielo en el frasco y ciérralo. Pésalo enseguida y anota la masa.',
              },
            },
            {
              text: {
                fr: 'Laisse le bocal fermé sur la table jusqu’à ce que toute la glace ait fondu.',
                es: 'Deja el frasco cerrado sobre la mesa hasta que todo el hielo se haya derretido.',
              },
            },
            {
              text: {
                fr: 'Essuie le bocal avec le torchon. Les gouttes posées à l’extérieur viennent de l’air de la pièce et fausseraient la mesure. Pèse le bocal à nouveau.',
                es: 'Seca el frasco con el trapo. Las gotas que hay por fuera vienen del aire de la habitación y alterarían la medida. Vuelve a pesar el frasco.',
              },
            },
            {
              text: {
                fr: '**L’observation.** La balance affiche la même masse qu’au début, à un gramme près.',
                es: '**La observación.** La balanza marca la misma masa que al principio, con un gramo de diferencia como mucho.',
              },
              visual: {
                kind: 'bars',
                unit: 'g',
                data: [
                  {
                    label: {
                      fr: 'Bocal avec la glace',
                      es: 'Frasco con hielo',
                    },
                    value: 250,
                  },
                  {
                    label: {
                      fr: 'Bocal avec l’eau liquide',
                      es: 'Frasco con agua líquida',
                    },
                    value: 250,
                  },
                ],
              },
            },
            {
              text: {
                fr: '**La conclusion.** L’eau a changé d’état, mais il y a toujours autant d’eau dans le bocal : **la masse se conserve**. Compare avec ton hypothèse.',
                es: '**La conclusión.** El agua cambió de estado, pero sigue habiendo la misma cantidad de agua en el frasco: **la masa se conserva**. Compara con tu hipótesis.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La masse reste, le volume change',
            es: 'La masa se mantiene, el volumen cambia',
          },
          body: {
            fr: 'La glace prend plus de place que l’eau liquide qui l’a formée : environ un dixième en plus. Une bouteille pleine d’eau peut donc se fendre au congélateur. Sa masse, elle, n’a pas bougé.\n\nMasse et volume sont deux grandeurs différentes. La masse se mesure en grammes, avec une balance. Le volume se mesure en litres.',
            es: 'El hielo ocupa más espacio que el agua líquida de la que salió: cerca de una décima parte más. Por eso una botella llena de agua puede rajarse en el congelador. Su masa, en cambio, no cambió.\n\nMasa y volumen son dos magnitudes distintas. La masa se mide en gramos, con una balanza. El volumen se mide en litros.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-masse-glace',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Tu fais fondre 180 g de glace dans un bocal fermé. Quelle masse d’eau liquide obtiens-tu ?',
              es: 'Derrites 180 g de hielo en un frasco cerrado. ¿Qué masa de agua líquida obtienes?',
            },
            answers: ['180'],
            suffix: 'g',
            hint: {
              fr: 'Rien n’entre dans le bocal et rien n’en sort.',
              es: 'Nada entra en el frasco y nada sale de él.',
            },
            explanation: {
              fr: 'La masse se conserve pendant un changement d’état : 180 g de glace donnent 180 g d’eau liquide.',
              es: 'La masa se conserva durante un cambio de estado: 180 g de hielo dan 180 g de agua líquida.',
            },
          },
        },
      ],
    },
    {
      id: 'evaporation-ebullition',
      title: {
        fr: 'Distinguer l’évaporation de l’ébullition',
        es: 'Distinguir la evaporación de la ebullición',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Après l’averse, la flaque de la cour sèche au soleil. Personne ne l’a chauffée à 100 °C. Son eau est pourtant devenue de la vapeur, lentement, par sa surface : c’est l’**évaporation**.\n\nDans une casserole sur le feu, tout va plus vite. À 100 °C au niveau de la mer, de grosses bulles naissent au fond et montent : c’est l’**ébullition**. Regarde-la de loin et avec un adulte, car la vapeur brûle.\n\nÉvaporation et ébullition sont les deux façons de passer de l’état liquide à l’état gazeux.',
            es: 'Después del aguacero, el charco del patio se seca al sol. Nadie lo calentó a 100 °C. Sin embargo, su agua se volvió vapor, despacio, por la superficie: es la *évaporation* (**evaporación**).\n\nEn una olla sobre el fuego, todo va más rápido. A 100 °C al nivel del mar, nacen burbujas grandes en el fondo y suben: es la *ébullition* (**ebullición**). Mírala de lejos y con un adulto, porque el vapor quema.\n\nLa evaporación y la ebullición son las dos maneras de pasar del estado líquido al estado gaseoso.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Comparer l’évaporation et l’ébullition',
            es: 'Comparar la evaporación y la ebullición',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Évaporation', es: 'Evaporación' },
            { fr: 'Ébullition', es: 'Ebullición' },
          ],
          rows: [
            [
              { fr: 'Où ?', es: '¿Dónde?' },
              {
                fr: 'À la surface du liquide',
                es: 'En la superficie del líquido',
              },
              {
                fr: 'Dans tout le liquide, avec des bulles',
                es: 'En todo el líquido, con burbujas',
              },
            ],
            [
              { fr: 'À quelle température ?', es: '¿A qué temperatura?' },
              { fr: 'À toute température', es: 'A cualquier temperatura' },
              {
                fr: 'À 100 °C au niveau de la mer',
                es: 'A 100 °C al nivel del mar',
              },
            ],
            [
              { fr: 'À quelle vitesse ?', es: '¿A qué velocidad?' },
              { fr: 'Lentement', es: 'Despacio' },
              { fr: 'Rapidement', es: 'Rápido' },
            ],
            [
              { fr: 'Exemple', es: 'Ejemplo' },
              { fr: 'Le linge qui sèche', es: 'La ropa que se seca' },
              {
                fr: 'L’eau qui bout pour le riz',
                es: 'El agua que hierve para el arroz',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Dans les bulles, il y a de l’eau',
            es: 'Dentro de las burbujas hay agua',
          },
          body: {
            fr: 'Les grosses bulles de l’eau qui bout sont remplies de vapeur d’eau. Elles ne contiennent pas d’air.\n\nQuand le niveau baisse dans la casserole, l’eau n’a pas disparu. Elle est passée dans l’air de la cuisine, à l’état de gaz.',
            es: 'Las burbujas grandes del agua que hierve están llenas de vapor de agua. No contienen aire.\n\nCuando el nivel baja en la olla, el agua no desapareció. Pasó al aire de la cocina, en estado gaseoso.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Ce qui accélère l’évaporation',
            es: 'Lo que acelera la evaporación',
          },
          body: {
            fr: 'La chaleur, le vent et une grande surface. Un linge étendu au soleil sèche plus vite qu’un linge roulé en boule à l’ombre.\n\nQuand l’air est déjà très humide, comme avant une grosse pluie, le linge sèche mal.',
            es: 'El calor, el viento y una superficie grande. Una prenda tendida al sol se seca más rápido que una hecha bola a la sombra.\n\nCuando el aire ya está muy húmedo, como antes de un aguacero, la ropa se seca mal.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-linge',
            kind: 'choice',
            prompt: {
              fr: 'Il fait 30 °C. Le linge mouillé sèche sur le fil. Que devient son eau ?',
              es: 'Hay 30 °C. La ropa mojada se seca en el tendedero. ¿Qué pasa con su agua?',
            },
            options: [
              {
                id: 'evaporation',
                text: {
                  fr: 'Elle s’évapore : elle devient de la vapeur d’eau.',
                  es: 'Se evapora: se vuelve vapor de agua.',
                },
              },
              {
                id: 'ebullition',
                text: {
                  fr: 'Elle bout : elle a atteint 100 °C.',
                  es: 'Hierve: llegó a 100 °C.',
                },
              },
              {
                id: 'fusion',
                text: { fr: 'Elle fond.', es: 'Se derrite.' },
              },
              {
                id: 'disparition',
                text: {
                  fr: 'Elle disparaît : il n’y a plus d’eau nulle part.',
                  es: 'Desaparece: ya no hay agua en ninguna parte.',
                },
              },
            ],
            answer: 'evaporation',
            hint: {
              fr: 'L’eau quitte le linge lentement, sans bulles, bien en dessous de 100 °C.',
              es: 'El agua deja la ropa despacio, sin burbujas, muy por debajo de 100 °C.',
            },
            explanation: {
              fr: 'À 30 °C, l’eau ne bout pas. Elle s’évapore par sa surface et se mélange à l’air sous forme de vapeur invisible.',
              es: 'A 30 °C el agua no hierve. Se evapora por su superficie y se mezcla con el aire como vapor invisible.',
            },
          },
        },
      ],
    },
    {
      id: 'cycle-de-l-eau',
      title: {
        fr: 'Suivre l’eau dans la nature',
        es: 'Seguir el agua en la naturaleza',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La pluie d’aujourd’hui est faite d’une eau très ancienne. Elle tourne depuis des millions d’années entre la mer, le ciel et la terre. Ce voyage sans début ni fin s’appelle le **cycle de l’eau**. La chaleur du Soleil le fait tourner.',
            es: 'La lluvia de hoy está hecha de un agua muy antigua. Da vueltas desde hace millones de años entre el mar, el cielo y la tierra. Ese viaje sin principio ni fin se llama *cycle de l’eau* (**ciclo del agua**). El calor del Sol lo mantiene en marcha.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: '**Évaporation.** Le Soleil chauffe la mer, les lacs et les sols mouillés. L’eau liquide devient de la vapeur. Les plantes en rejettent aussi par leurs feuilles.',
              es: '**Evaporación.** El Sol calienta el mar, los lagos y los suelos mojados. El agua líquida se vuelve vapor. Las plantas también lo sueltan por sus hojas.',
            },
            {
              fr: '**Condensation.** En montant, la vapeur se refroidit. Elle redevient liquide, en gouttelettes si petites qu’elles flottent : un nuage se forme.',
              es: '**Condensación.** Al subir, el vapor se enfría. Vuelve a ser líquido, en gotitas tan pequeñas que flotan: se forma una nube.',
            },
            {
              fr: '**Précipitations.** Les gouttelettes grossissent et tombent en pluie, parfois en grêle.',
              es: '**Precipitaciones.** Las gotitas crecen y caen como lluvia, a veces como granizo.',
            },
            {
              fr: '**Ruissellement et infiltration.** Une partie de l’eau coule vers les rivières, puis vers la mer. Une autre partie s’enfonce dans le sol et rejoint les eaux souterraines.',
              es: '**Escorrentía e infiltración.** Una parte del agua corre hacia los ríos y luego hacia el mar. Otra parte penetra en el suelo y llega a las aguas subterráneas.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Fais voyager une goutte d’eau',
            es: 'Haz viajar una gota de agua',
          },
          lab: { id: 'water-cycle' },
          caption: {
            fr: 'Suis l’eau d’étape en étape et nomme chaque changement d’état.',
            es: 'Sigue el agua de etapa en etapa y nombra cada cambio de estado.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Une journée de saison des pluies',
            es: 'Un día de la temporada de lluvias',
          },
          body: {
            fr: 'Sous les tropiques, la matinée est souvent ensoleillée. Le Soleil fait s’évaporer beaucoup d’eau de la mer et de la forêt. Les nuages grossissent vers midi et l’averse tombe l’après-midi. Tu vois presque tout le cycle en une seule journée.',
            es: 'En los trópicos, la mañana suele ser soleada. El Sol evapora mucha agua del mar y del bosque. Las nubes crecen hacia el mediodía y el aguacero cae por la tarde. Ves casi todo el ciclo en un solo día.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cycle',
            kind: 'order',
            prompt: {
              fr: 'Range les étapes du cycle de l’eau, en partant de la mer.',
              es: 'Ordena las etapas del ciclo del agua, empezando por el mar.',
            },
            items: [
              {
                id: 'evaporation',
                text: { fr: 'Évaporation', es: 'Evaporación' },
              },
              {
                id: 'condensation',
                text: { fr: 'Condensation', es: 'Condensación' },
              },
              {
                id: 'precipitations',
                text: { fr: 'Précipitations', es: 'Precipitaciones' },
              },
              {
                id: 'ruissellement',
                text: {
                  fr: 'Ruissellement et infiltration',
                  es: 'Escorrentía e infiltración',
                },
              },
            ],
            hint: {
              fr: 'L’eau doit d’abord monter dans le ciel avant de pouvoir retomber.',
              es: 'El agua primero tiene que subir al cielo para poder caer.',
            },
            explanation: {
              fr: 'L’eau de la mer s’évapore, la vapeur se condense en nuage, la pluie tombe, puis l’eau ruisselle ou s’infiltre et retourne vers la mer.',
              es: 'El agua del mar se evapora, el vapor se condensa en una nube, cae la lluvia y luego el agua corre o se infiltra y vuelve hacia el mar.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'L’eau existe sous trois états : **solide** (la glace), **liquide** et **gazeux** (la vapeur d’eau, invisible).',
      es: 'El agua existe en tres estados: **sólido** (el hielo), **líquido** y **gaseoso** (el vapor de agua, invisible).',
    },
    {
      fr: 'Pour l’eau pure au niveau de la mer, la glace fond à **0 °C** et l’eau bout à **100 °C**.',
      es: 'Para el agua pura al nivel del mar, el hielo se derrite a **0 °C** y el agua hierve a **100 °C**.',
    },
    {
      fr: 'Quand l’eau change d’état, **sa masse ne change pas**. Son volume, lui, peut changer.',
      es: 'Cuando el agua cambia de estado, **su masa no cambia**. Su volumen sí puede cambiar.',
    },
    {
      fr: 'L’**évaporation** est lente, se fait à la surface et à toute température. L’**ébullition** fait des bulles de vapeur dans tout le liquide.',
      es: 'La **evaporación** es lenta, ocurre en la superficie y a cualquier temperatura. La **ebullición** forma burbujas de vapor en todo el líquido.',
    },
    {
      fr: 'Le cycle de l’eau enchaîne **évaporation, condensation, précipitations, ruissellement et infiltration**. Le Soleil en est le moteur.',
      es: 'El ciclo del agua encadena **evaporación, condensación, precipitaciones, escorrentía e infiltración**. El Sol es su motor.',
    },
  ],
  terms: [
    {
      term: { fr: 'état', es: 'état (estado)' },
      definition: {
        fr: 'La forme sous laquelle se présente la matière : solide, liquide ou gaz.',
        es: 'La forma en que se presenta la materia: sólido, líquido o gas.',
      },
    },
    {
      term: { fr: 'fusion', es: 'fusion (fusión)' },
      definition: {
        fr: 'Le passage de l’état solide à l’état liquide.',
        es: 'El paso del estado sólido al estado líquido.',
      },
    },
    {
      term: { fr: 'solidification', es: 'solidification (solidificación)' },
      definition: {
        fr: 'Le passage de l’état liquide à l’état solide.',
        es: 'El paso del estado líquido al estado sólido.',
      },
    },
    {
      term: { fr: 'vaporisation', es: 'vaporisation (vaporización)' },
      definition: {
        fr: 'Le passage de l’état liquide à l’état gazeux, par évaporation ou par ébullition.',
        es: 'El paso del estado líquido al estado gaseoso, por evaporación o por ebullición.',
      },
    },
    {
      term: { fr: 'condensation', es: 'condensation (condensación)' },
      definition: {
        fr: 'Le passage de l’état gazeux à l’état liquide. On dit aussi liquéfaction.',
        es: 'El paso del estado gaseoso al estado líquido.',
      },
    },
    {
      term: { fr: 'vapeur d’eau', es: 'vapeur d’eau (vapor de agua)' },
      definition: {
        fr: 'L’eau à l’état de gaz. Elle est invisible et se mélange à l’air.',
        es: 'El agua en estado gaseoso. Es invisible y se mezcla con el aire.',
      },
    },
    {
      term: { fr: 'précipitations', es: 'précipitations (precipitaciones)' },
      definition: {
        fr: 'L’eau qui tombe des nuages : pluie, grêle, neige.',
        es: 'El agua que cae de las nubes: lluvia, granizo, nieve.',
      },
    },
    {
      term: { fr: 'masse', es: 'masse (masa)' },
      definition: {
        fr: 'La quantité de matière d’un objet. On la mesure avec une balance, en grammes ou en kilogrammes.',
        es: 'La cantidad de materia de un objeto. Se mide con una balanza, en gramos o en kilogramos.',
      },
    },
  ],
  practice: [
    {
      id: 'classer-etats',
      kind: 'classify',
      prompt: {
        fr: 'Dans quel état se trouve l’eau ?',
        es: '¿En qué estado está el agua?',
      },
      categories: [
        { id: 'solide', label: { fr: 'Solide', es: 'Sólido' } },
        { id: 'liquide', label: { fr: 'Liquide', es: 'Líquido' } },
        { id: 'gaz', label: { fr: 'Gaz', es: 'Gas' } },
      ],
      items: [
        {
          id: 'glacon',
          text: { fr: 'un glaçon', es: 'un cubo de hielo' },
          category: 'solide',
        },
        {
          id: 'pluie',
          text: { fr: 'la pluie', es: 'la lluvia' },
          category: 'liquide',
        },
        {
          id: 'vapeur',
          text: {
            fr: 'la vapeur d’eau dans l’air',
            es: 'el vapor de agua en el aire',
          },
          category: 'gaz',
        },
        {
          id: 'buee',
          text: {
            fr: 'la buée sur un miroir',
            es: 'las gotitas que empañan un espejo',
          },
          category: 'liquide',
        },
        {
          id: 'givre',
          text: {
            fr: 'le givre du congélateur',
            es: 'la escarcha del congelador',
          },
          category: 'solide',
        },
        {
          id: 'rosee',
          text: { fr: 'la rosée du matin', es: 'el rocío de la mañana' },
          category: 'liquide',
        },
        {
          id: 'linge',
          text: {
            fr: 'l’eau qui a quitté le linge sec',
            es: 'el agua que salió de la ropa ya seca',
          },
          category: 'gaz',
        },
      ],
      hint: {
        fr: 'Si tu peux la voir sous forme de gouttes, l’eau est liquide. Le gaz est invisible.',
        es: 'Si puedes verla en forma de gotas, el agua es líquida. El gas es invisible.',
      },
      explanation: {
        fr: 'Glaçon et givre sont solides. Pluie, buée et rosée sont des gouttes d’eau liquide. La vapeur d’eau et l’eau évaporée du linge sont un gaz invisible.',
        es: 'El cubo de hielo y la escarcha son sólidos. La lluvia, las gotitas del espejo y el rocío son agua líquida. El vapor de agua y el agua evaporada de la ropa son un gas invisible.',
      },
    },
    {
      id: 'relier-changements',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque changement d’état à son passage.',
        es: 'Une cada cambio de estado con su paso.',
      },
      pairs: [
        {
          id: 'fusion',
          left: { fr: 'fusion', es: 'fusión' },
          right: { fr: 'solide → liquide', es: 'sólido → líquido' },
        },
        {
          id: 'solidification',
          left: { fr: 'solidification', es: 'solidificación' },
          right: { fr: 'liquide → solide', es: 'líquido → sólido' },
        },
        {
          id: 'vaporisation',
          left: { fr: 'vaporisation', es: 'vaporización' },
          right: { fr: 'liquide → gaz', es: 'líquido → gas' },
        },
        {
          id: 'condensation',
          left: { fr: 'condensation', es: 'condensación' },
          right: { fr: 'gaz → liquide', es: 'gas → líquido' },
        },
      ],
      hint: {
        fr: 'Pense à un exemple pour chaque mot : le glaçon qui fond, l’eau qui gèle, le linge qui sèche, la buée.',
        es: 'Piensa en un ejemplo para cada palabra: el hielo que se derrite, el agua que se congela, la ropa que se seca, el espejo empañado.',
      },
      explanation: {
        fr: 'La fusion et la solidification font passer du solide au liquide et inversement. La vaporisation et la condensation font passer du liquide au gaz et inversement.',
        es: 'La fusión y la solidificación hacen pasar de sólido a líquido y al revés. La vaporización y la condensación hacen pasar de líquido a gas y al revés.',
      },
    },
    {
      id: 'temperature-fusion',
      kind: 'choice',
      prompt: {
        fr: 'À quelle température la glace d’eau pure fond-elle ?',
        es: '¿A qué temperatura se derrite el hielo de agua pura?',
      },
      options: [
        { id: 'a', text: '0 °C' },
        { id: 'b', text: '100 °C' },
        { id: 'c', text: '10 °C' },
        { id: 'd', text: '37 °C' },
      ],
      answer: 'a',
      hint: {
        fr: 'C’est aussi la température à laquelle l’eau liquide gèle.',
        es: 'Es también la temperatura a la que el agua líquida se congela.',
      },
      explanation: {
        fr: 'La glace fond à 0 °C. 100 °C est la température d’ébullition de l’eau au niveau de la mer.',
        es: 'El hielo se derrite a 0 °C. 100 °C es la temperatura de ebullición del agua al nivel del mar.',
      },
    },
    {
      id: 'vapeur-visible',
      kind: 'truefalse',
      prompt: {
        fr: 'La vapeur d’eau est un gaz que l’on voit bien : c’est le nuage blanc au-dessus de la casserole.',
        es: 'El vapor de agua es un gas que se ve bien: es la nube blanca que sale de la olla.',
      },
      answer: false,
      hint: {
        fr: 'Un nuage est fait de gouttelettes. Dans quel état est une gouttelette ?',
        es: 'Una nube está hecha de gotitas. ¿En qué estado está una gotita?',
      },
      explanation: {
        fr: 'Faux. La vapeur d’eau est invisible. Le nuage blanc est fait de fines gouttes d’eau liquide.',
        es: 'Falso. El vapor de agua es invisible. La nube blanca está hecha de gotas finas de agua líquida.',
      },
    },
    {
      id: 'masse-congelateur',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un bocal fermé contient 320 g d’eau liquide. Tu le places au congélateur. Quelle est la masse de la glace obtenue ?',
        es: 'Un frasco cerrado contiene 320 g de agua líquida. Lo pones en el congelador. ¿Cuál es la masa del hielo que se obtiene?',
      },
      answers: ['320'],
      suffix: 'g',
      hint: {
        fr: 'Le bocal est fermé : aucune goutte ne s’ajoute, aucune ne s’échappe.',
        es: 'El frasco está cerrado: no entra ni sale ninguna gota.',
      },
      explanation: {
        fr: 'La solidification ne change pas la masse : 320 g d’eau liquide donnent 320 g de glace.',
        es: 'La solidificación no cambia la masa: 320 g de agua líquida dan 320 g de hielo.',
      },
    },
    {
      id: 'evaporation-ou-ebullition',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le mot qui convient.',
        es: 'Elige la palabra adecuada.',
      },
      text: {
        fr: 'Le linge sèche sur le fil : c’est une {1}. L’eau fait de grosses bulles dans la casserole : c’est une {2}. Dans les deux cas, l’eau liquide devient un {3}.',
        es: 'La ropa se seca en el tendedero: es una {1}. El agua hace burbujas grandes en la olla: es una {2}. En los dos casos, el agua líquida se vuelve un {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'évaporation', es: 'evaporación' },
            { fr: 'ébullition', es: 'ebullición' },
            { fr: 'fusion', es: 'fusión' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'évaporation', es: 'evaporación' },
            { fr: 'ébullition', es: 'ebullición' },
            { fr: 'condensation', es: 'condensación' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'solide', es: 'sólido' },
            { fr: 'gaz', es: 'gas' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Les bulles sont le signe de l’ébullition. Sans bulles et sans feu, c’est l’autre.',
        es: 'Las burbujas son la señal de la ebullición. Sin burbujas y sin fuego, es la otra.',
      },
      explanation: {
        fr: 'Le linge sèche par évaporation, lentement et par la surface. Les bulles montrent une ébullition. Les deux sont des vaporisations : l’eau devient un gaz.',
        es: 'La ropa se seca por evaporación, despacio y por la superficie. Las burbujas muestran una ebullición. Las dos son vaporizaciones: el agua se vuelve un gas.',
      },
    },
    {
      id: 'secher-plus-vite',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce qui fait sécher une flaque plus vite ?',
        es: '¿Qué hace que un charco se seque más rápido?',
      },
      options: [
        { id: 'soleil', text: { fr: 'Le soleil', es: 'El sol' } },
        { id: 'vent', text: { fr: 'Le vent', es: 'El viento' } },
        {
          id: 'etalee',
          text: {
            fr: 'Une flaque large et peu profonde',
            es: 'Un charco ancho y poco profundo',
          },
        },
        { id: 'ombre', text: { fr: 'L’ombre', es: 'La sombra' } },
        {
          id: 'humide',
          text: {
            fr: 'Un air déjà très humide',
            es: 'Un aire que ya está muy húmedo',
          },
        },
      ],
      answers: ['soleil', 'vent', 'etalee'],
      hint: {
        fr: 'Pense au linge : où et comment l’étends-tu pour qu’il sèche vite ?',
        es: 'Piensa en la ropa: ¿dónde y cómo la tiendes para que se seque rápido?',
      },
      explanation: {
        fr: 'La chaleur, le vent et une grande surface accélèrent l’évaporation. L’ombre et un air humide la ralentissent.',
        es: 'El calor, el viento y una superficie grande aceleran la evaporación. La sombra y un aire húmedo la frenan.',
      },
    },
    {
      id: 'bouteille-froide',
      kind: 'choice',
      prompt: {
        fr: 'Tu sors une bouteille bien froide du réfrigérateur. Des gouttes apparaissent dessus. D’où viennent-elles ?',
        es: 'Sacas una botella bien fría del refrigerador. Aparecen gotas por fuera. ¿De dónde vienen?',
      },
      options: [
        {
          id: 'air',
          text: {
            fr: 'De la vapeur d’eau de l’air, qui se condense sur la bouteille froide.',
            es: 'Del vapor de agua del aire, que se condensa sobre la botella fría.',
          },
        },
        {
          id: 'traverse',
          text: {
            fr: 'De l’eau de la bouteille, qui a traversé la paroi.',
            es: 'Del agua de la botella, que atravesó la pared.',
          },
        },
        {
          id: 'fond',
          text: {
            fr: 'De la bouteille, qui fond.',
            es: 'De la botella, que se derrite.',
          },
        },
        {
          id: 'frigo',
          text: {
            fr: 'De la pluie tombée dans le réfrigérateur.',
            es: 'De lluvia que cayó dentro del refrigerador.',
          },
        },
      ],
      answer: 'air',
      hint: {
        fr: 'L’air de la pièce contient de l’eau à l’état de gaz. Que lui arrive-t-il quand il se refroidit ?',
        es: 'El aire de la habitación contiene agua en estado gaseoso. ¿Qué le pasa cuando se enfría?',
      },
      explanation: {
        fr: 'L’air contient de la vapeur d’eau invisible. Au contact de la bouteille froide, elle redevient liquide : c’est une condensation. La bouteille ne fuit pas.',
        es: 'El aire contiene vapor de agua invisible. Al tocar la botella fría vuelve a ser líquido: es una condensación. La botella no tiene fugas.',
      },
    },
    {
      id: 'ordre-cycle',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre le voyage de l’eau.',
        es: 'Ordena el viaje del agua.',
      },
      items: [
        {
          id: 'a',
          text: {
            fr: 'L’eau de la mer s’évapore.',
            es: 'El agua del mar se evapora.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'La vapeur monte et se refroidit.',
            es: 'El vapor sube y se enfría.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Des gouttelettes forment un nuage.',
            es: 'Unas gotitas forman una nube.',
          },
        },
        {
          id: 'd',
          text: { fr: 'La pluie tombe.', es: 'Cae la lluvia.' },
        },
        {
          id: 'e',
          text: {
            fr: 'L’eau coule dans la rivière et retourne à la mer.',
            es: 'El agua corre por el río y vuelve al mar.',
          },
        },
      ],
      hint: {
        fr: 'Commence par ce que fait le Soleil au-dessus de la mer.',
        es: 'Empieza por lo que hace el Sol sobre el mar.',
      },
      explanation: {
        fr: 'Évaporation, refroidissement, condensation en nuage, précipitations, puis ruissellement jusqu’à la mer. Le cycle recommence.',
        es: 'Evaporación, enfriamiento, condensación en una nube, precipitaciones y luego escorrentía hasta el mar. El ciclo vuelve a empezar.',
      },
    },
    {
      id: 'altitude',
      kind: 'choice',
      prompt: {
        fr: 'Amina vit à 2 000 m d’altitude. Son eau pure bout et le thermomètre affiche 93 °C. Comment l’expliquer ?',
        es: 'Amina vive a 2 000 m de altitud. Su agua pura hierve y el termómetro marca 93 °C. ¿Cómo se explica?',
      },
      options: [
        {
          id: 'altitude',
          text: {
            fr: 'En altitude, l’eau bout à une température plus basse.',
            es: 'En las alturas, el agua hierve a una temperatura más baja.',
          },
        },
        {
          id: 'casse',
          text: {
            fr: 'Le thermomètre est forcément cassé.',
            es: 'El termómetro tiene que estar dañado.',
          },
        },
        {
          id: 'pas-bout',
          text: {
            fr: 'L’eau ne bout pas vraiment.',
            es: 'El agua no está hirviendo de verdad.',
          },
        },
        {
          id: 'froid',
          text: {
            fr: 'Il fait trop froid dans la cuisine.',
            es: 'Hace demasiado frío en la cocina.',
          },
        },
      ],
      answer: 'altitude',
      hint: {
        fr: 'Le repère de 100 °C est donné pour un endroit précis.',
        es: 'La referencia de 100 °C se da para un lugar preciso.',
      },
      explanation: {
        fr: 'Le repère de 100 °C vaut au niveau de la mer. Plus on monte, moins l’air appuie sur l’eau, et plus elle bout tôt.',
        es: 'La referencia de 100 °C vale al nivel del mar. Cuanto más se sube, menos empuja el aire sobre el agua y antes hierve.',
      },
    },
    {
      id: 'probleme-bouteille',
      kind: 'choice',
      prompt: {
        fr: 'Yao pèse une bouteille d’eau fermée : 500 g. Il la met au congélateur. Le lendemain, la bouteille est toute bombée. Qu’affiche la balance ?',
        es: 'Yao pesa una botella de agua cerrada: 500 g. La mete en el congelador. Al día siguiente la botella está hinchada. ¿Qué marca la balanza?',
      },
      options: [
        { id: 'meme', text: '500 g' },
        {
          id: 'plus',
          text: {
            fr: 'Plus de 500 g, car la glace prend plus de place.',
            es: 'Más de 500 g, porque el hielo ocupa más espacio.',
          },
        },
        {
          id: 'moins',
          text: {
            fr: 'Moins de 500 g, car la glace flotte sur l’eau.',
            es: 'Menos de 500 g, porque el hielo flota en el agua.',
          },
        },
      ],
      answer: 'meme',
      hint: {
        fr: 'La bouteille bombée montre que le volume a changé. La question porte sur la masse.',
        es: 'La botella hinchada muestra que el volumen cambió. La pregunta es sobre la masa.',
      },
      explanation: {
        fr: 'La bouteille est fermée : il y a toujours la même quantité d’eau. Le volume a augmenté, la masse est restée à 500 g.',
        es: 'La botella está cerrada: sigue habiendo la misma cantidad de agua. El volumen aumentó y la masa se quedó en 500 g.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-etat-liquide',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel état l’eau prend-elle la forme du récipient, avec une surface plate ?',
        es: '¿En qué estado el agua toma la forma del recipiente, con una superficie plana?',
      },
      options: [
        { id: 'solide', text: { fr: 'Solide', es: 'Sólido' } },
        { id: 'liquide', text: { fr: 'Liquide', es: 'Líquido' } },
        { id: 'gaz', text: { fr: 'Gaz', es: 'Gas' } },
      ],
      answer: 'liquide',
      explanation: {
        fr: 'Un liquide coule et épouse le récipient, et sa surface au repos est horizontale. Un solide garde sa forme, un gaz occupe toute la place.',
        es: 'Un líquido fluye y se adapta al recipiente, y su superficie en reposo es horizontal. Un sólido conserva su forma y un gas ocupa todo el espacio.',
      },
    },
    {
      id: 'quiz-noms',
      kind: 'cloze',
      prompt: {
        fr: 'Donne le nom de chaque changement d’état.',
        es: 'Da el nombre de cada cambio de estado.',
      },
      text: {
        fr: 'Solide → liquide : {1}. Liquide → solide : {2}. Gaz → liquide : {3}.',
        es: 'Sólido → líquido: {1}. Líquido → sólido: {2}. Gas → líquido: {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'fusion', es: 'fusión' },
            { fr: 'vaporisation', es: 'vaporización' },
            { fr: 'solidification', es: 'solidificación' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'fusion', es: 'fusión' },
            { fr: 'solidification', es: 'solidificación' },
            { fr: 'condensation', es: 'condensación' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'vaporisation', es: 'vaporización' },
            { fr: 'fusion', es: 'fusión' },
            { fr: 'condensation', es: 'condensación' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'La glace fond : fusion. L’eau gèle : solidification. La vapeur redevient liquide : condensation.',
        es: 'El hielo se derrite: fusión. El agua se congela: solidificación. El vapor vuelve a ser líquido: condensación.',
      },
    },
    {
      id: 'quiz-ebullition',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'À quelle température l’eau pure bout-elle au niveau de la mer ?',
        es: '¿A qué temperatura hierve el agua pura al nivel del mar?',
      },
      answers: ['100'],
      suffix: '°C',
      explanation: {
        fr: 'Au niveau de la mer, l’eau pure bout à 100 °C. En altitude, elle bout un peu avant.',
        es: 'Al nivel del mar, el agua pura hierve a 100 °C. En las alturas hierve un poco antes.',
      },
    },
    {
      id: 'quiz-masse',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans un récipient fermé, 200 g de glace qui fondent donnent 200 g d’eau liquide.',
        es: 'En un recipiente cerrado, 200 g de hielo que se derriten dan 200 g de agua líquida.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Un changement d’état ne crée pas d’eau et n’en fait pas disparaître : la masse se conserve.',
        es: 'Verdadero. Un cambio de estado no crea agua ni la hace desaparecer: la masa se conserva.',
      },
    },
    {
      id: 'quiz-bulles',
      kind: 'choice',
      prompt: {
        fr: 'Que contiennent les grosses bulles de l’eau qui bout ?',
        es: '¿Qué contienen las burbujas grandes del agua que hierve?',
      },
      options: [
        {
          id: 'vapeur',
          text: { fr: 'De la vapeur d’eau', es: 'Vapor de agua' },
        },
        { id: 'air', text: { fr: 'De l’air', es: 'Aire' } },
        { id: 'fumee', text: { fr: 'De la fumée', es: 'Humo' } },
        { id: 'vide', text: { fr: 'Rien du tout', es: 'Nada' } },
      ],
      answer: 'vapeur',
      explanation: {
        fr: 'À l’ébullition, l’eau liquide devient de la vapeur dans tout le liquide. Les bulles sont de l’eau à l’état de gaz.',
        es: 'En la ebullición, el agua líquida se vuelve vapor en todo el líquido. Las burbujas son agua en estado gaseoso.',
      },
    },
    {
      id: 'quiz-evaporation-ebullition',
      kind: 'classify',
      prompt: {
        fr: 'Évaporation ou ébullition ?',
        es: '¿Evaporación o ebullición?',
      },
      categories: [
        {
          id: 'evaporation',
          label: { fr: 'Évaporation', es: 'Evaporación' },
        },
        { id: 'ebullition', label: { fr: 'Ébullition', es: 'Ebullición' } },
      ],
      items: [
        {
          id: 'surface',
          text: {
            fr: 'Elle se fait seulement à la surface.',
            es: 'Ocurre solo en la superficie.',
          },
          category: 'evaporation',
        },
        {
          id: 'bulles',
          text: {
            fr: 'Des bulles montent dans tout le liquide.',
            es: 'Suben burbujas por todo el líquido.',
          },
          category: 'ebullition',
        },
        {
          id: 'toute-temperature',
          text: {
            fr: 'Elle se produit à toute température.',
            es: 'Ocurre a cualquier temperatura.',
          },
          category: 'evaporation',
        },
        {
          id: 'cent',
          text: {
            fr: 'Elle se produit à 100 °C au niveau de la mer.',
            es: 'Ocurre a 100 °C al nivel del mar.',
          },
          category: 'ebullition',
        },
        {
          id: 'flaque',
          text: {
            fr: 'Une flaque sèche au soleil.',
            es: 'Un charco se seca al sol.',
          },
          category: 'evaporation',
        },
        {
          id: 'soupe',
          text: {
            fr: 'La soupe bouillonne sur le feu.',
            es: 'La sopa borbotea en el fuego.',
          },
          category: 'ebullition',
        },
      ],
      explanation: {
        fr: 'L’évaporation est lente, par la surface, à toute température. L’ébullition est rapide, avec des bulles, à 100 °C au niveau de la mer.',
        es: 'La evaporación es lenta, por la superficie, a cualquier temperatura. La ebullición es rápida, con burbujas, a 100 °C al nivel del mar.',
      },
    },
    {
      id: 'quiz-nuage',
      kind: 'choice',
      prompt: {
        fr: 'Comment un nuage se forme-t-il ?',
        es: '¿Cómo se forma una nube?',
      },
      options: [
        {
          id: 'condensation',
          text: {
            fr: 'La vapeur d’eau monte, se refroidit et se condense en gouttelettes.',
            es: 'El vapor de agua sube, se enfría y se condensa en gotitas.',
          },
        },
        {
          id: 'fumee',
          text: {
            fr: 'La fumée des feux s’accumule dans le ciel.',
            es: 'El humo de los fuegos se acumula en el cielo.',
          },
        },
        {
          id: 'ebullition',
          text: {
            fr: 'L’eau de la mer bout sous le soleil.',
            es: 'El agua del mar hierve bajo el sol.',
          },
        },
        {
          id: 'gaz',
          text: {
            fr: 'La vapeur d’eau devient visible en chauffant.',
            es: 'El vapor de agua se vuelve visible al calentarse.',
          },
        },
      ],
      answer: 'condensation',
      explanation: {
        fr: 'La mer ne bout pas : son eau s’évapore. En altitude, la vapeur refroidit et redevient liquide. Ces gouttelettes forment le nuage.',
        es: 'El mar no hierve: su agua se evapora. En lo alto, el vapor se enfría y vuelve a ser líquido. Esas gotitas forman la nube.',
      },
    },
    {
      id: 'quiz-infiltration',
      kind: 'choice',
      prompt: {
        fr: 'Après la pluie, une partie de l’eau s’enfonce dans le sol. Comment s’appelle cette étape du cycle ?',
        es: 'Después de la lluvia, una parte del agua penetra en el suelo. ¿Cómo se llama esta etapa del ciclo?',
      },
      options: [
        {
          id: 'infiltration',
          text: { fr: 'L’infiltration', es: 'La infiltración' },
        },
        {
          id: 'evaporation',
          text: { fr: 'L’évaporation', es: 'La evaporación' },
        },
        {
          id: 'condensation',
          text: { fr: 'La condensation', es: 'La condensación' },
        },
        {
          id: 'precipitations',
          text: { fr: 'Les précipitations', es: 'Las precipitaciones' },
        },
      ],
      answer: 'infiltration',
      explanation: {
        fr: 'L’eau qui pénètre dans le sol s’infiltre et rejoint les eaux souterraines. Celle qui coule en surface ruisselle vers les rivières.',
        es: 'El agua que entra en el suelo se infiltra y llega a las aguas subterráneas. La que corre por la superficie va hacia los ríos.',
      },
    },
  ],
  flashcards: [
    {
      id: 'trois-etats',
      front: {
        fr: 'Quels sont les trois états de l’eau ?',
        es: '¿Cuáles son los tres estados del agua?',
      },
      back: {
        fr: 'Solide (glace), liquide, gazeux (vapeur d’eau).',
        es: 'Sólido (hielo), líquido y gaseoso (vapor de agua).',
      },
    },
    {
      id: 'fusion',
      front: {
        fr: 'Comment s’appelle le passage de l’état solide à l’état liquide ?',
        es: '¿Cómo se llama el paso del estado sólido al estado líquido?',
      },
      back: { fr: 'La fusion.', es: 'La fusión (en francés, «fusion»).' },
    },
    {
      id: 'condensation',
      front: {
        fr: 'Comment s’appelle le passage de l’état gazeux à l’état liquide ?',
        es: '¿Cómo se llama el paso del estado gaseoso al estado líquido?',
      },
      back: {
        fr: 'La condensation (ou liquéfaction).',
        es: 'La condensación (en francés, «condensation»).',
      },
    },
    {
      id: 'reperes',
      front: {
        fr: 'Quels sont les deux repères de température de l’eau pure au niveau de la mer ?',
        es: '¿Cuáles son las dos temperaturas de referencia del agua pura al nivel del mar?',
      },
      back: {
        fr: 'La glace fond à 0 °C. L’eau bout à 100 °C.',
        es: 'El hielo se derrite a 0 °C. El agua hierve a 100 °C.',
      },
    },
    {
      id: 'masse',
      front: {
        fr: 'La masse de l’eau change-t-elle quand elle gèle ou quand elle fond ?',
        es: '¿Cambia la masa del agua cuando se congela o se derrite?',
      },
      back: {
        fr: 'Non. La masse se conserve. Seul le volume change.',
        es: 'No. La masa se conserva. Solo cambia el volumen.',
      },
    },
    {
      id: 'evaporation-ebullition',
      front: {
        fr: 'Quelle est la différence entre évaporation et ébullition ?',
        es: '¿Qué diferencia hay entre evaporación y ebullición?',
      },
      back: {
        fr: 'L’évaporation est lente, en surface, à toute température. L’ébullition fait des bulles dans tout le liquide, à 100 °C au niveau de la mer.',
        es: 'La evaporación es lenta, en la superficie, a cualquier temperatura. La ebullición hace burbujas en todo el líquido, a 100 °C al nivel del mar.',
      },
    },
    {
      id: 'nuage',
      front: {
        fr: 'De quoi est fait un nuage ?',
        es: '¿De qué está hecha una nube?',
      },
      back: {
        fr: 'De gouttelettes d’eau liquide ou de cristaux de glace. La vapeur d’eau, elle, est invisible.',
        es: 'De gotitas de agua líquida o de cristales de hielo. El vapor de agua, en cambio, es invisible.',
      },
    },
    {
      id: 'cycle',
      front: {
        fr: 'Cite les étapes du cycle de l’eau.',
        es: 'Nombra las etapas del ciclo del agua.',
      },
      back: {
        fr: 'Évaporation, condensation, précipitations, ruissellement et infiltration.',
        es: 'Evaporación, condensación, precipitaciones, escorrentía e infiltración.',
      },
    },
  ],
}
