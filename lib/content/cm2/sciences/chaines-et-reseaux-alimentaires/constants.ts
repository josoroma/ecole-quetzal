import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_CHAINES_ET_RESEAUX_ALIMENTAIRES: Lesson = {
  slug: 'chaines-et-reseaux-alimentaires',
  title: {
    fr: 'Chaînes et réseaux alimentaires : qui est mangé par qui ?',
    es: 'Cadenas y redes alimentarias: ¿quién es comido por quién?',
  },
  summary: {
    fr: 'Une feuille trouée, une sauterelle, une grenouille qui guette : dans un milieu, les êtres vivants sont reliés par ce qu’ils mangent. Tu vas tracer ces liens et prévoir ce qui arrive quand l’un d’eux casse.',
    es: 'Una hoja con huecos, un saltamontes, una rana al acecho: en un ambiente, los seres vivos están unidos por lo que comen. Vas a trazar esos lazos y a prever lo que pasa cuando uno se rompe.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais reconnaître un producteur, un consommateur et un décomposeur.',
      es: 'Sé reconocer un productor, un consumidor y un descomponedor.',
    },
    {
      fr: 'Je sais écrire une chaîne alimentaire avec la flèche « est mangé par ».',
      es: 'Sé escribir una cadena alimentaria con la flecha «es comido por».',
    },
    {
      fr: 'Je sais lire un réseau alimentaire.',
      es: 'Sé leer una red alimentaria.',
    },
    {
      fr: 'Je sais prévoir ce qui arrive quand un maillon disparaît.',
      es: 'Sé prever lo que pasa cuando un eslabón desaparece.',
    },
    {
      fr: 'Je sais donner un exemple d’effet des activités humaines sur un écosystème.',
      es: 'Sé dar un ejemplo del efecto de las actividades humanas sobre un ecosistema.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'se-nourrir',
      title: {
        fr: 'Trois façons de se nourrir',
        es: 'Tres maneras de alimentarse',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au bord d’un chemin, une feuille est trouée : une sauterelle l’a mangée. Un peu plus loin, une grenouille attend sans bouger. Elle guette la sauterelle.\n\nTous les êtres vivants se nourrissent, mais pas de la même façon. On les range en trois rôles.',
            es: 'Al borde de un camino, una hoja tiene huecos: un saltamontes se la comió. Un poco más lejos, una rana espera sin moverse. Está al acecho del saltamontes.\n\nTodos los seres vivos se alimentan, pero no de la misma manera. Se ordenan en tres papeles.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Les **producteurs** sont les végétaux verts : herbes, arbres, algues. Ils fabriquent leur propre matière avec de l’eau, des sels minéraux, un gaz de l’air et la lumière du Soleil. Ils ne mangent aucun être vivant.',
              es: 'Los **productores** (*producteurs*) son los vegetales verdes: hierbas, árboles, algas. Fabrican su propia materia con agua, sales minerales, un gas del aire y la luz del Sol. No se comen a ningún ser vivo.',
            },
            {
              fr: 'Les **consommateurs** sont des animaux. Ils mangent d’autres êtres vivants : des végétaux, des animaux, ou les deux.',
              es: 'Los **consumidores** (*consommateurs*) son animales. Comen otros seres vivos: vegetales, animales, o los dos.',
            },
            {
              fr: 'Les **décomposeurs** se nourrissent des restes : feuilles mortes, bois tombé, excréments, animaux morts. Ce sont des champignons, des bactéries et de petits animaux du sol comme les vers de terre.',
              es: 'Los **descomponedores** (*décomposeurs*) se alimentan de los restos: hojas muertas, madera caída, excrementos, animales muertos. Son hongos, bacterias y pequeños animales del suelo como las lombrices.',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les consommateurs selon ce qu’ils mangent',
            es: 'Los consumidores según lo que comen',
          },
          headers: [
            { fr: 'Régime', es: 'Régimen' },
            { fr: 'Il mange', es: 'Come' },
            { fr: 'En Europe', es: 'En Europa' },
            { fr: 'Au Costa Rica', es: 'En Costa Rica' },
          ],
          rows: [
            [
              { fr: 'herbivore', es: 'herbívoro' },
              { fr: 'des végétaux', es: 'vegetales' },
              {
                fr: 'le lapin, la sauterelle',
                es: 'el conejo, el saltamontes',
              },
              {
                fr: 'le paresseux, l’iguane vert',
                es: 'el perezoso, la iguana verde',
              },
            ],
            [
              { fr: 'carnivore', es: 'carnívoro' },
              { fr: 'des animaux', es: 'animales' },
              { fr: 'la buse, la couleuvre', es: 'el gavilán, la culebra' },
              { fr: 'le jaguar, le crocodile', es: 'el jaguar, el cocodrilo' },
            ],
            [
              { fr: 'omnivore', es: 'omnívoro' },
              { fr: 'des végétaux et des animaux', es: 'vegetales y animales' },
              { fr: 'le sanglier, le merle', es: 'el jabalí, el mirlo' },
              { fr: 'le coati, le toucan', es: 'el pizote, el tucán' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une plante ne mange pas la terre',
            es: 'Una planta no se come la tierra',
          },
          body: {
            fr: 'Dans le sol, une plante prend de l’eau et un peu de sels minéraux. Sa matière, elle la fabrique surtout avec cette eau et un gaz de l’air, le dioxyde de carbone, grâce à la lumière. Elle produit sa nourriture au lieu de la trouver : d’où le mot producteur.',
            es: 'En el suelo, una planta toma agua y un poco de sales minerales. Su materia la fabrica sobre todo con esa agua y un gas del aire, el dióxido de carbono, gracias a la luz. Produce su alimento en lugar de encontrarlo: de ahí la palabra productor.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-producteur',
            kind: 'choice',
            prompt: {
              fr: 'Lequel est un producteur ?',
              es: '¿Cuál es un productor?',
            },
            options: [
              { id: 'herbe', text: { fr: 'L’herbe', es: 'La hierba' } },
              {
                id: 'champignon',
                text: { fr: 'Le champignon', es: 'El hongo' },
              },
              {
                id: 'sauterelle',
                text: { fr: 'La sauterelle', es: 'El saltamontes' },
              },
              {
                id: 'ver',
                text: { fr: 'Le ver de terre', es: 'La lombriz' },
              },
            ],
            answer: 'herbe',
            hint: {
              fr: 'Cherche le végétal vert : celui qui a besoin de lumière pour fabriquer sa matière.',
              es: 'Busca el vegetal verde: el que necesita luz para fabricar su materia.',
            },
            explanation: {
              fr: 'L’herbe est verte et fabrique sa matière avec la lumière. Le champignon ne le peut pas : il se nourrit de restes, comme le ver de terre. La sauterelle mange des feuilles : c’est un consommateur.',
              es: 'La hierba es verde y fabrica su materia con la luz. El hongo no puede hacerlo: se alimenta de restos, como la lombriz. El saltamontes come hojas: es un consumidor.',
            },
          },
        },
      ],
    },
    {
      id: 'chaine',
      title: {
        fr: 'Écrire une chaîne alimentaire',
        es: 'Escribir una cadena alimentaria',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **chaîne alimentaire** est une suite d’êtres vivants où chacun est mangé par le suivant. On l’écrit avec des flèches, et chaque flèche se lit « **est mangé par** ».',
            es: 'Una **cadena alimentaria** (*chaîne alimentaire*) es una serie de seres vivos en la que cada uno es comido por el siguiente. Se escribe con flechas, y cada flecha se lee «**es comido por**».',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La chaîne du bord du chemin',
            es: 'La cadena del borde del camino',
          },
          steps: [
            {
              text: {
                fr: 'On commence par un producteur : ici, l’herbe.',
                es: 'Se empieza por un productor: aquí, la hierba.',
              },
              visual: {
                kind: 'picture',
                glyph: '🌿',
                label: { fr: 'herbe', es: 'hierba' },
              },
            },
            {
              text: {
                fr: 'La sauterelle mange l’herbe. On écrit **herbe → sauterelle** et on lit « l’herbe est mangée par la sauterelle ».',
                es: 'El saltamontes se come la hierba. Se escribe **hierba → saltamontes** y se lee «la hierba es comida por el saltamontes».',
              },
              visual: {
                kind: 'picture',
                glyph: '🦗',
                label: { fr: 'sauterelle', es: 'saltamontes' },
              },
            },
            {
              text: {
                fr: 'La grenouille mange la sauterelle : **herbe → sauterelle → grenouille**.',
                es: 'La rana se come el saltamontes: **hierba → saltamontes → rana**.',
              },
              visual: {
                kind: 'picture',
                glyph: '🐸',
                label: { fr: 'grenouille', es: 'rana' },
              },
            },
            {
              text: {
                fr: 'Le serpent mange la grenouille, puis la buse mange le serpent : **herbe → sauterelle → grenouille → serpent → buse**.',
                es: 'La serpiente se come la rana y luego el gavilán se come la serpiente: **hierba → saltamontes → rana → serpiente → gavilán**.',
              },
              visual: {
                kind: 'picture',
                glyph: '🦅',
                label: { fr: 'buse', es: 'gavilán' },
              },
            },
            {
              text: {
                fr: 'Chaque être vivant de la chaîne est un **maillon**. La flèche suit le trajet de la nourriture : elle part de celui qui est mangé et pointe vers celui qui mange.',
                es: 'Cada ser vivo de la cadena es un **eslabón** (*maillon*). La flecha sigue el camino del alimento: sale del que es comido y apunta hacia el que come.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le sens de la flèche', es: 'El sentido de la flecha' },
          body: {
            fr: 'La flèche ne veut pas dire « mange ». Écrire grenouille → sauterelle, c’est dire que la grenouille est mangée par la sauterelle.\n\nPour vérifier une chaîne, lis-la à voix haute en disant « est mangé par » à chaque flèche.',
            es: 'La flecha no quiere decir «come». Escribir rana → saltamontes es decir que la rana es comida por el saltamontes.\n\nPara revisar una cadena, léela en voz alta diciendo «es comido por» en cada flecha.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Dans la mer', es: 'En el mar' },
          body: {
            fr: 'En mer, les producteurs sont des algues, souvent trop petites pour être vues sans microscope.\n\nalgues microscopiques → petits crustacés → sardine → thon → requin',
            es: 'En el mar, los productores son algas, muchas veces demasiado pequeñas para verlas sin microscopio.\n\nalgas microscópicas → pequeños crustáceos → sardina → atún → tiburón',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-chaine',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Forme une chaîne alimentaire : chacun est mangé par le suivant.',
              es: 'Forma una cadena alimentaria: cada uno es comido por el siguiente.',
            },
            items: [
              { id: 'graines', text: { fr: 'graines', es: 'semillas' } },
              { id: 'souris', text: { fr: 'souris', es: 'ratón' } },
              { id: 'serpent', text: { fr: 'serpent', es: 'serpiente' } },
              { id: 'buse', text: { fr: 'buse', es: 'gavilán' } },
            ],
            hint: {
              fr: 'Le premier maillon est toujours un végétal.',
              es: 'El primer eslabón es siempre un vegetal.',
            },
            explanation: {
              fr: 'Les graines sont mangées par la souris, la souris par le serpent, le serpent par la buse : graines → souris → serpent → buse.',
              es: 'Las semillas son comidas por el ratón, el ratón por la serpiente, la serpiente por el gavilán: semillas → ratón → serpiente → gavilán.',
            },
          },
        },
      ],
    },
    {
      id: 'reseau',
      title: {
        fr: 'De la chaîne au réseau',
        es: 'De la cadena a la red',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un animal mange rarement une seule chose. Le serpent mange des grenouilles et aussi des souris. La souris est mangée par le serpent et aussi par la buse. Les chaînes se croisent et forment une toile : un **réseau alimentaire**.\n\nLes êtres vivants d’un lieu et ce lieu lui-même, avec son sol, son eau, sa lumière et sa température, forment un **écosystème**. Une mare, une forêt, une plage ou un récif sont des écosystèmes.',
            es: 'Un animal rara vez come una sola cosa. La serpiente come ranas y también ratones. El ratón es comido por la serpiente y también por el gavilán. Las cadenas se cruzan y forman una telaraña: una **red alimentaria** (*réseau alimentaire*).\n\nLos seres vivos de un lugar y ese mismo lugar, con su suelo, su agua, su luz y su temperatura, forman un **ecosistema** (*écosystème*). Una charca, un bosque, una playa o un arrecife son ecosistemas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Qui mange quoi au bord du chemin',
            es: 'Quién come qué al borde del camino',
          },
          headers: [
            { fr: 'Être vivant', es: 'Ser vivo' },
            { fr: 'Ce qu’il mange', es: 'Lo que come' },
            { fr: 'Qui le mange', es: 'Quién se lo come' },
          ],
          rows: [
            [
              { fr: 'Herbe et graines', es: 'Hierba y semillas' },
              {
                fr: 'rien : ce sont des producteurs',
                es: 'nada: son productores',
              },
              {
                fr: 'la sauterelle, la souris',
                es: 'el saltamontes, el ratón',
              },
            ],
            [
              { fr: 'Sauterelle', es: 'Saltamontes' },
              { fr: 'de l’herbe', es: 'hierba' },
              { fr: 'la grenouille', es: 'la rana' },
            ],
            [
              { fr: 'Souris', es: 'Ratón' },
              { fr: 'des graines', es: 'semillas' },
              { fr: 'le serpent, la buse', es: 'la serpiente, el gavilán' },
            ],
            [
              { fr: 'Grenouille', es: 'Rana' },
              { fr: 'des sauterelles', es: 'saltamontes' },
              { fr: 'le serpent', es: 'la serpiente' },
            ],
            [
              { fr: 'Serpent', es: 'Serpiente' },
              { fr: 'des grenouilles, des souris', es: 'ranas, ratones' },
              { fr: 'la buse', es: 'el gavilán' },
            ],
            [
              { fr: 'Buse', es: 'Gavilán' },
              { fr: 'des serpents, des souris', es: 'serpientes, ratones' },
              {
                fr: 'aucun animal de ce réseau',
                es: 'ningún animal de esta red',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Relie les êtres vivants du réseau',
            es: 'Une los seres vivos de la red',
          },
          lab: { id: 'food-web' },
          caption: {
            fr: 'Chaque flèche part de celui qui est mangé et arrive à celui qui mange.',
            es: 'Cada flecha sale del que es comido y llega al que come.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reseau',
            kind: 'multi',
            prompt: {
              fr: 'D’après le tableau, quels animaux mangent des souris ?',
              es: 'Según la tabla, ¿qué animales comen ratones?',
            },
            options: [
              {
                id: 'sauterelle',
                text: { fr: 'La sauterelle', es: 'El saltamontes' },
              },
              {
                id: 'grenouille',
                text: { fr: 'La grenouille', es: 'La rana' },
              },
              { id: 'serpent', text: { fr: 'Le serpent', es: 'La serpiente' } },
              { id: 'buse', text: { fr: 'La buse', es: 'El gavilán' } },
            ],
            answers: ['serpent', 'buse'],
            hint: {
              fr: 'Lis la ligne « Souris », dernière colonne.',
              es: 'Lee la fila «Ratón», última columna.',
            },
            explanation: {
              fr: 'La souris est mangée par le serpent et par la buse. Deux chaînes passent donc par elle : c’est ce qui fait un réseau.',
              es: 'El ratón es comido por la serpiente y por el gavilán. Dos cadenas pasan entonces por él: eso es lo que forma una red.',
            },
          },
        },
      ],
    },
    {
      id: 'maillon',
      title: {
        fr: 'Prévoir ce qui arrive quand un maillon disparaît',
        es: 'Prever lo que pasa cuando un eslabón desaparece',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La mare du chemin a été asséchée et les grenouilles ont disparu. Avant de lire la suite, écris ta prévision : que deviennent les sauterelles ? Et les serpents ?',
            es: 'La charca del camino se secó y las ranas desaparecieron. Antes de seguir leyendo, escribe tu predicción: ¿qué pasa con los saltamontes? ¿Y con las serpientes?',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Suivre les flèches dans les deux sens',
            es: 'Seguir las flechas en los dos sentidos',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Que se passe-t-il dans le réseau quand les grenouilles disparaissent ?',
                es: '**La pregunta.** ¿Qué pasa en la red cuando las ranas desaparecen?',
              },
            },
            {
              text: {
                fr: '**En remontant la flèche.** Qui était mangé par la grenouille ? La sauterelle. Plus rien ne la mange ici : les sauterelles deviennent plus nombreuses.',
                es: '**Hacia atrás en la flecha.** ¿Quién era comido por la rana? El saltamontes. Ya nada se lo come aquí: los saltamontes se vuelven más numerosos.',
              },
            },
            {
              text: {
                fr: 'Des sauterelles plus nombreuses mangent plus d’herbe. Les plantes sont touchées, alors que la grenouille n’en mangeait jamais.',
                es: 'Más saltamontes comen más hierba. Las plantas resultan afectadas, aunque la rana nunca las comía.',
              },
            },
            {
              text: {
                fr: '**En suivant la flèche.** Qui mangeait la grenouille ? Le serpent. Il lui reste les souris : il en mange davantage, ou il devient plus rare.',
                es: '**Hacia adelante en la flecha.** ¿Quién se comía la rana? La serpiente. Le quedan los ratones: come más, o se vuelve más escasa.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Un maillon en moins change la vie de tous ceux qui lui sont reliés, de près ou de loin. Compare avec ce que tu avais écrit.',
                es: '**La conclusión.** Un eslabón menos cambia la vida de todos los que están unidos a él, de cerca o de lejos. Compara con lo que habías escrito.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Le crapaud doré de Monteverde',
            es: 'El sapo dorado de Monteverde',
          },
          body: {
            fr: 'Dans la forêt de nuages de Monteverde, au Costa Rica, vivait un petit crapaud dont les mâles étaient orange vif : le crapaud doré. Personne ne l’a revu depuis 1989 et on le considère comme disparu.\n\nLes scientifiques discutent encore des causes. Les deux pistes principales sont une maladie de la peau due à un champignon et plusieurs années plus sèches.',
            es: 'En el bosque nuboso de Monteverde, en Costa Rica, vivía un pequeño sapo cuyos machos eran de color naranja vivo: el sapo dorado. Nadie lo ha vuelto a ver desde 1989 y se le considera extinto.\n\nLos científicos todavía discuten las causas. Las dos pistas principales son una enfermedad de la piel causada por un hongo y varios años más secos.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Couper une forêt retire les producteurs. Beaucoup d’animaux perdent leur nourriture et leur abri.',
              es: 'Cortar un bosque quita los productores. Muchos animales pierden su alimento y su refugio.',
            },
            {
              fr: 'Les pesticides tuent des insectes. Les oiseaux et les grenouilles qui les mangeaient manquent alors de nourriture.',
              es: 'Los plaguicidas matan insectos. Las aves y las ranas que se los comían se quedan entonces sin alimento.',
            },
            {
              fr: 'Pêcher trop de poissons d’une espèce prive de nourriture ceux qui la mangeaient.',
              es: 'Pescar demasiados peces de una especie deja sin alimento a los que se la comían.',
            },
            {
              fr: 'Les humains protègent aussi des écosystèmes : une forêt replantée, une plage où les tortues pondent sans être dérangées, une haie gardée au bord d’un champ.',
              es: 'Los humanos también protegen ecosistemas: un bosque reforestado, una playa donde las tortugas ponen huevos sin que las molesten, una cerca viva conservada al borde de un campo.',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-maillon',
            kind: 'choice',
            prompt: {
              fr: 'Dans le réseau du chemin, les buses disparaissent. Que prévois-tu en premier ?',
              es: 'En la red del camino, los gavilanes desaparecen. ¿Qué prevés primero?',
            },
            options: [
              {
                id: 'plus',
                text: {
                  fr: 'Les serpents et les souris deviennent plus nombreux.',
                  es: 'Las serpientes y los ratones se vuelven más numerosos.',
                },
              },
              {
                id: 'rien',
                text: {
                  fr: 'Rien ne change : la buse est au bout de la chaîne.',
                  es: 'Nada cambia: el gavilán está al final de la cadena.',
                },
              },
              {
                id: 'tous',
                text: {
                  fr: 'Tous les autres animaux disparaissent aussi.',
                  es: 'Todos los demás animales desaparecen también.',
                },
              },
            ],
            answer: 'plus',
            hint: {
              fr: 'Remonte les flèches qui arrivent à la buse : qui mangeait-elle ?',
              es: 'Ve hacia atrás en las flechas que llegan al gavilán: ¿a quién se comía?',
            },
            explanation: {
              fr: 'La buse mangeait des serpents et des souris. Sans elle, ils sont moins mangés et deviennent plus nombreux. Les souris mangeront alors plus de graines : le dernier maillon compte autant que les autres.',
              es: 'El gavilán comía serpientes y ratones. Sin él, son menos comidos y se vuelven más numerosos. Los ratones comerán entonces más semillas: el último eslabón cuenta tanto como los demás.',
            },
          },
        },
      ],
    },
    {
      id: 'decomposeurs',
      title: {
        fr: 'Mener l’enquête : que devient une épluchure ?',
        es: 'Investigar: ¿qué pasa con una cáscara?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans une forêt, des feuilles tombent toute l’année. Le sol n’est pourtant pas enseveli sous des mètres de feuilles. Où passent-elles ? Cette expérience dure trois à quatre semaines.',
            es: 'En un bosque caen hojas todo el año. Sin embargo, el suelo no queda enterrado bajo metros de hojas. ¿Adónde van? Este experimento dura de tres a cuatro semanas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une épluchure et un morceau de plastique dans la terre',
            es: 'Una cáscara y un pedazo de plástico en la tierra',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Que deviennent une épluchure de banane et un morceau de sac en plastique enterrés dans la terre ?',
                es: '**La pregunta.** ¿Qué pasa con una cáscara de banano y un pedazo de bolsa de plástico enterrados en la tierra?',
              },
            },
            {
              text: {
                fr: '**Ta prévision.** Écris ce que tu penses pour chacun des deux, et pourquoi.',
                es: '**Tu predicción.** Escribe lo que piensas para cada uno de los dos, y por qué.',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Deux bocaux transparents, de la terre de jardin humide, un morceau d’épluchure et un morceau de plastique de la même taille.',
                es: '**El material.** Dos frascos transparentes, tierra de jardín húmeda, un pedazo de cáscara y un pedazo de plástico del mismo tamaño.',
              },
            },
            {
              text: {
                fr: '**L’expérience.** Remplis les deux bocaux de la même terre. Glisse l’épluchure contre la paroi du premier et le plastique contre la paroi du second. Couvre d’un tissu, garde la terre humide et pose les deux bocaux au même endroit, à l’ombre.',
                es: '**El experimento.** Llena los dos frascos con la misma tierra. Mete la cáscara contra la pared del primero y el plástico contra la pared del segundo. Cubre con una tela, mantén la tierra húmeda y pon los dos frascos en el mismo lugar, a la sombra.',
              },
            },
            {
              text: {
                fr: '**L’observation.** Tous les trois jours, regarde à travers le verre sans ouvrir. Note la date, la couleur et la taille de chaque morceau, puis dessine-le.',
                es: '**La observación.** Cada tres días, mira a través del vidrio sin abrir. Anota la fecha, el color y el tamaño de cada pedazo, y luego dibújalo.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** L’épluchure noircit, se couvre de fils blancs, puis rétrécit de semaine en semaine. Le plastique ne change pas. Les fils blancs sont des champignons : les décomposeurs de la terre se nourrissent des restes d’êtres vivants, pas du plastique.',
                es: '**La conclusión.** La cáscara se pone negra, se cubre de hilos blancos y luego se encoge semana tras semana. El plástico no cambia. Los hilos blancos son hongos: los descomponedores de la tierra se alimentan de restos de seres vivos, no de plástico.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La matière repart pour un tour',
            es: 'La materia vuelve a empezar',
          },
          body: {
            fr: 'Les décomposeurs transforment les restes en sels minéraux. Les plantes les reprennent par leurs racines et fabriquent de nouvelles feuilles. Un déchet en plastique, lui, reste très longtemps dans le sol ou dans la mer.',
            es: 'Los descomponedores transforman los restos en sales minerales. Las plantas las vuelven a tomar por las raíces y fabrican hojas nuevas. Un desecho de plástico, en cambio, se queda muchísimo tiempo en el suelo o en el mar.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Pour finir proprement', es: 'Para terminar bien' },
          body: {
            fr: 'N’ouvre pas le bocal pour sentir les moisissures. À la fin, vide la terre dehors avec un adulte, jette le plastique à la poubelle et lave-toi les mains.',
            es: 'No abras el frasco para oler el moho. Al final, vacía la tierra afuera con un adulto, bota el plástico en la basura y lávate las manos.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Les **producteurs** (végétaux verts) fabriquent leur matière. Les **consommateurs** (animaux) mangent d’autres êtres vivants. Les **décomposeurs** se nourrissent des restes.',
      es: 'Los **productores** (vegetales verdes) fabrican su materia. Los **consumidores** (animales) comen otros seres vivos. Los **descomponedores** se alimentan de los restos.',
    },
    {
      fr: 'Une chaîne alimentaire commence par un producteur, et sa flèche se lit « **est mangé par** ».',
      es: 'Una cadena alimentaria empieza por un productor, y su flecha se lee «**es comido por**».',
    },
    {
      fr: 'Les chaînes d’un même milieu se croisent et forment un **réseau alimentaire**.',
      es: 'Las cadenas de un mismo ambiente se cruzan y forman una **red alimentaria**.',
    },
    {
      fr: 'Quand un maillon disparaît, ceux qu’il mangeait deviennent plus nombreux et ceux qui le mangeaient manquent de nourriture.',
      es: 'Cuando un eslabón desaparece, los que él comía se vuelven más numerosos y los que se lo comían se quedan sin alimento.',
    },
    {
      fr: 'Les activités humaines peuvent casser des maillons d’un écosystème, ou les protéger.',
      es: 'Las actividades humanas pueden romper eslabones de un ecosistema, o protegerlos.',
    },
  ],
  terms: [
    {
      term: { fr: 'producteur', es: 'producteur (productor)' },
      definition: {
        fr: 'Un végétal vert : il fabrique sa propre matière avec de l’eau, des sels minéraux, un gaz de l’air et de la lumière.',
        es: 'Un vegetal verde: fabrica su propia materia con agua, sales minerales, un gas del aire y luz.',
      },
    },
    {
      term: { fr: 'consommateur', es: 'consommateur (consumidor)' },
      definition: {
        fr: 'Un animal : il se nourrit d’autres êtres vivants.',
        es: 'Un animal: se alimenta de otros seres vivos.',
      },
    },
    {
      term: { fr: 'décomposeur', es: 'décomposeur (descomponedor)' },
      definition: {
        fr: 'Un être vivant qui se nourrit des restes et les transforme en sels minéraux : champignon, bactérie, ver de terre.',
        es: 'Un ser vivo que se alimenta de los restos y los transforma en sales minerales: hongo, bacteria, lombriz.',
      },
    },
    {
      term: {
        fr: 'chaîne alimentaire',
        es: 'chaîne alimentaire (cadena alimentaria)',
      },
      definition: {
        fr: 'Une suite d’êtres vivants où chacun est mangé par le suivant.',
        es: 'Una serie de seres vivos en la que cada uno es comido por el siguiente.',
      },
    },
    {
      term: { fr: 'maillon', es: 'maillon (eslabón)' },
      definition: {
        fr: 'Un des êtres vivants d’une chaîne alimentaire.',
        es: 'Uno de los seres vivos de una cadena alimentaria.',
      },
    },
    {
      term: {
        fr: 'réseau alimentaire',
        es: 'réseau alimentaire (red alimentaria)',
      },
      definition: {
        fr: 'Plusieurs chaînes alimentaires d’un même milieu, qui se croisent.',
        es: 'Varias cadenas alimentarias de un mismo ambiente, que se cruzan.',
      },
    },
    {
      term: { fr: 'écosystème', es: 'écosystème (ecosistema)' },
      definition: {
        fr: 'Un lieu, avec son sol, son eau et sa lumière, et tous les êtres vivants qui y vivent.',
        es: 'Un lugar, con su suelo, su agua y su luz, y todos los seres vivos que viven en él.',
      },
    },
  ],
  practice: [
    {
      id: 'roles',
      kind: 'classify',
      prompt: {
        fr: 'Quel rôle joue chacun ?',
        es: '¿Qué papel tiene cada uno?',
      },
      categories: [
        { id: 'producteur', label: { fr: 'Producteur', es: 'Productor' } },
        { id: 'consommateur', label: { fr: 'Consommateur', es: 'Consumidor' } },
        {
          id: 'decomposeur',
          label: { fr: 'Décomposeur', es: 'Descomponedor' },
        },
      ],
      items: [
        {
          id: 'herbe',
          text: { fr: 'l’herbe', es: 'la hierba' },
          category: 'producteur',
        },
        {
          id: 'jaguar',
          text: { fr: 'le jaguar', es: 'el jaguar' },
          category: 'consommateur',
        },
        {
          id: 'champignon',
          text: { fr: 'un champignon', es: 'un hongo' },
          category: 'decomposeur',
        },
        {
          id: 'manguier',
          text: { fr: 'le manguier', es: 'el árbol de mango' },
          category: 'producteur',
        },
        {
          id: 'sauterelle',
          text: { fr: 'la sauterelle', es: 'el saltamontes' },
          category: 'consommateur',
        },
        {
          id: 'ver',
          text: { fr: 'le ver de terre', es: 'la lombriz' },
          category: 'decomposeur',
        },
        {
          id: 'algue',
          text: { fr: 'une algue', es: 'un alga' },
          category: 'producteur',
        },
        {
          id: 'toucan',
          text: { fr: 'le toucan', es: 'el tucán' },
          category: 'consommateur',
        },
      ],
      hint: {
        fr: 'Végétal vert qui fabrique sa matière, animal qui mange d’autres êtres vivants, ou être vivant qui se nourrit de restes ?',
        es: '¿Vegetal verde que fabrica su materia, animal que come otros seres vivos, o ser vivo que se alimenta de restos?',
      },
      explanation: {
        fr: 'L’herbe, le manguier et l’algue sont verts et fabriquent leur matière : producteurs. Le jaguar, la sauterelle et le toucan mangent d’autres êtres vivants : consommateurs. Le champignon et le ver de terre se nourrissent de restes : décomposeurs.',
        es: 'La hierba, el árbol de mango y el alga son verdes y fabrican su materia: productores. El jaguar, el saltamontes y el tucán comen otros seres vivos: consumidores. El hongo y la lombriz se alimentan de restos: descomponedores.',
      },
    },
    {
      id: 'sens-fleche',
      kind: 'choice',
      prompt: {
        fr: 'Que veut dire « herbe → lapin » ?',
        es: '¿Qué quiere decir «hierba → conejo»?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'L’herbe est mangée par le lapin.',
            es: 'La hierba es comida por el conejo.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'L’herbe mange le lapin.',
            es: 'La hierba se come al conejo.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le lapin vit dans l’herbe.',
            es: 'El conejo vive en la hierba.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Remplace la flèche par les trois mots appris.',
        es: 'Reemplaza la flecha por las tres palabras aprendidas.',
      },
      explanation: {
        fr: 'La flèche se lit « est mangé par » : l’herbe est mangée par le lapin. Elle part de celui qui est mangé.',
        es: 'La flecha se lee «es comido por»: la hierba es comida por el conejo. Sale del que es comido.',
      },
    },
    {
      id: 'premier-maillon',
      kind: 'truefalse',
      prompt: {
        fr: 'Une chaîne alimentaire peut commencer par un animal carnivore.',
        es: 'Una cadena alimentaria puede empezar por un animal carnívoro.',
      },
      answer: false,
      hint: {
        fr: 'Ce carnivore mange un animal, qui lui-même a mangé quelque chose. Remonte jusqu’au début.',
        es: 'Ese carnívoro se come a un animal, que a su vez comió algo. Ve hacia atrás hasta el principio.',
      },
      explanation: {
        fr: 'Faux. En remontant une chaîne, on arrive toujours à un végétal vert. Les producteurs sont les seuls à fabriquer leur matière sans manger un autre être vivant.',
        es: 'Falso. Al ir hacia atrás en una cadena, siempre se llega a un vegetal verde. Los productores son los únicos que fabrican su materia sin comerse a otro ser vivo.',
      },
    },
    {
      id: 'chaine-riviere',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Dans une rivière : forme la chaîne, du premier maillon au dernier.',
        es: 'En un río: forma la cadena, del primer eslabón al último.',
      },
      items: [
        { id: 'algues', text: { fr: 'algues', es: 'algas' } },
        { id: 'tetard', text: { fr: 'têtard', es: 'renacuajo' } },
        { id: 'poisson', text: { fr: 'poisson', es: 'pez' } },
        { id: 'heron', text: { fr: 'héron', es: 'garza' } },
      ],
      hint: {
        fr: 'Commence par le producteur, puis demande-toi qui le mange.',
        es: 'Empieza por el productor y luego pregúntate quién se lo come.',
      },
      explanation: {
        fr: 'Les algues sont mangées par le têtard, le têtard par le poisson, le poisson par le héron : algues → têtard → poisson → héron.',
        es: 'Las algas son comidas por el renacuajo, el renacuajo por el pez, el pez por la garza: algas → renacuajo → pez → garza.',
      },
    },
    {
      id: 'regimes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à ce qu’il veut dire.',
        es: 'Une cada palabra con lo que significa.',
      },
      pairs: [
        {
          id: 'herbivore',
          left: { fr: 'herbivore', es: 'herbívoro' },
          right: { fr: 'mange des végétaux', es: 'come vegetales' },
        },
        {
          id: 'carnivore',
          left: { fr: 'carnivore', es: 'carnívoro' },
          right: { fr: 'mange des animaux', es: 'come animales' },
        },
        {
          id: 'omnivore',
          left: { fr: 'omnivore', es: 'omnívoro' },
          right: {
            fr: 'mange des végétaux et des animaux',
            es: 'come vegetales y animales',
          },
        },
        {
          id: 'decomposeur',
          left: { fr: 'décomposeur', es: 'descomponedor' },
          right: { fr: 'se nourrit de restes', es: 'se alimenta de restos' },
        },
      ],
      hint: {
        fr: '« Herbi- » rappelle l’herbe, « carni- » la chair, « omni- » veut dire « tout ».',
        es: '«Herbi-» recuerda la hierba, «carni-» la carne, «omni-» quiere decir «todo».',
      },
      explanation: {
        fr: 'L’herbivore mange des végétaux, le carnivore des animaux, l’omnivore les deux. Le décomposeur se nourrit de ce qui reste des êtres vivants.',
        es: 'El herbívoro come vegetales, el carnívoro animales, el omnívoro los dos. El descomponedor se alimenta de lo que queda de los seres vivos.',
      },
    },
    {
      id: 'texte-roles',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bons mots.',
        es: 'Completa con las palabras correctas.',
      },
      text: {
        fr: 'Les végétaux verts sont des {1} : ils fabriquent leur matière grâce à la {2}. La plupart des animaux sont des {3}. Les champignons du sol sont des {4}.',
        es: 'Los vegetales verdes son {1}: fabrican su materia gracias a la {2}. La mayoría de los animales son {3}. Los hongos del suelo son {4}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'producteurs', es: 'productores' },
            { fr: 'consommateurs', es: 'consumidores' },
            { fr: 'décomposeurs', es: 'descomponedores' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'terre', es: 'tierra' },
            { fr: 'lumière', es: 'luz' },
            { fr: 'nuit', es: 'noche' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'producteurs', es: 'productores' },
            { fr: 'consommateurs', es: 'consumidores' },
            { fr: 'décomposeurs', es: 'descomponedores' },
          ],
          answer: 1,
        },
        {
          id: '4',
          options: [
            { fr: 'producteurs', es: 'productores' },
            { fr: 'consommateurs', es: 'consumidores' },
            { fr: 'décomposeurs', es: 'descomponedores' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Produire, c’est fabriquer. Consommer, c’est manger. Décomposer, c’est défaire en petits morceaux.',
        es: 'Producir es fabricar. Consumir es comer. Descomponer es deshacer en pedazos pequeños.',
      },
      explanation: {
        fr: 'Les végétaux verts sont des producteurs et ont besoin de lumière. La plupart des animaux sont des consommateurs. Les champignons du sol sont des décomposeurs.',
        es: 'Los vegetales verdes son productores y necesitan luz. La mayoría de los animales son consumidores. Los hongos del suelo son descomponedores.',
      },
    },
    {
      id: 'lire-mare',
      kind: 'multi',
      prompt: {
        fr: 'Voici le réseau d’une mare. Quels animaux mangent des végétaux ?',
        es: 'Esta es la red de una charca. ¿Qué animales comen vegetales?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Être vivant', es: 'Ser vivo' },
          { fr: 'Ce qu’il mange', es: 'Lo que come' },
        ],
        rows: [
          [
            { fr: 'Têtard', es: 'Renacuajo' },
            { fr: 'des algues', es: 'algas' },
          ],
          [
            { fr: 'Escargot d’eau', es: 'Caracol de agua' },
            { fr: 'des algues', es: 'algas' },
          ],
          [
            { fr: 'Larve de libellule', es: 'Larva de libélula' },
            { fr: 'des têtards', es: 'renacuajos' },
          ],
          [
            { fr: 'Poisson', es: 'Pez' },
            {
              fr: 'des têtards, des larves de libellule',
              es: 'renacuajos, larvas de libélula',
            },
          ],
          [
            { fr: 'Héron', es: 'Garza' },
            { fr: 'des poissons', es: 'peces' },
          ],
        ],
      },
      options: [
        { id: 'tetard', text: { fr: 'Le têtard', es: 'El renacuajo' } },
        {
          id: 'escargot',
          text: { fr: 'L’escargot d’eau', es: 'El caracol de agua' },
        },
        {
          id: 'larve',
          text: { fr: 'La larve de libellule', es: 'La larva de libélula' },
        },
        { id: 'poisson', text: { fr: 'Le poisson', es: 'El pez' } },
        { id: 'heron', text: { fr: 'Le héron', es: 'La garza' } },
      ],
      answers: ['tetard', 'escargot'],
      hint: {
        fr: 'Dans la mare, les végétaux sont les algues. Cherche-les dans la deuxième colonne.',
        es: 'En la charca, los vegetales son las algas. Búscalas en la segunda columna.',
      },
      explanation: {
        fr: 'Le têtard et l’escargot d’eau mangent des algues. La larve de libellule, le poisson et le héron mangent des animaux.',
        es: 'El renacuajo y el caracol de agua comen algas. La larva de libélula, el pez y la garza comen animales.',
      },
    },
    {
      id: 'compter-chaines',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans cette mare, combien de chaînes différentes partent des algues, passent par le têtard et arrivent au héron ?',
        es: 'En esta charca, ¿cuántas cadenas diferentes salen de las algas, pasan por el renacuajo y llegan a la garza?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Être vivant', es: 'Ser vivo' },
          { fr: 'Ce qu’il mange', es: 'Lo que come' },
        ],
        rows: [
          [
            { fr: 'Têtard', es: 'Renacuajo' },
            { fr: 'des algues', es: 'algas' },
          ],
          [
            { fr: 'Larve de libellule', es: 'Larva de libélula' },
            { fr: 'des têtards', es: 'renacuajos' },
          ],
          [
            { fr: 'Poisson', es: 'Pez' },
            {
              fr: 'des têtards, des larves de libellule',
              es: 'renacuajos, larvas de libélula',
            },
          ],
          [
            { fr: 'Héron', es: 'Garza' },
            { fr: 'des poissons', es: 'peces' },
          ],
        ],
      },
      answers: ['2'],
      hint: {
        fr: 'Écris chaque chemin avec des flèches. Le têtard peut être mangé par deux animaux.',
        es: 'Escribe cada camino con flechas. El renacuajo puede ser comido por dos animales.',
      },
      explanation: {
        fr: 'Il y a 2 chaînes. algues → têtard → poisson → héron, et algues → têtard → larve de libellule → poisson → héron.',
        es: 'Hay 2 cadenas. algas → renacuajo → pez → garza, y algas → renacuajo → larva de libélula → pez → garza.',
      },
    },
    {
      id: 'sans-serpents',
      kind: 'choice',
      prompt: {
        fr: 'herbe → sauterelle → grenouille → serpent → buse. Les serpents disparaissent. Que prévois-tu pour les grenouilles ?',
        es: 'hierba → saltamontes → rana → serpiente → gavilán. Las serpientes desaparecen. ¿Qué prevés para las ranas?',
      },
      options: [
        {
          id: 'plus',
          text: {
            fr: 'Elles deviennent plus nombreuses.',
            es: 'Se vuelven más numerosas.',
          },
        },
        {
          id: 'moins',
          text: {
            fr: 'Elles disparaissent aussi.',
            es: 'Desaparecen también.',
          },
        },
        {
          id: 'pareil',
          text: {
            fr: 'Rien ne change pour elles.',
            es: 'Nada cambia para ellas.',
          },
        },
      ],
      answer: 'plus',
      hint: {
        fr: 'Que faisait le serpent aux grenouilles ?',
        es: '¿Qué les hacía la serpiente a las ranas?',
      },
      explanation: {
        fr: 'Le serpent mangeait les grenouilles. Sans lui, elles sont moins mangées et deviennent plus nombreuses. Elles mangeront alors plus de sauterelles.',
        es: 'La serpiente se comía las ranas. Sin ella, son menos comidas y se vuelven más numerosas. Comerán entonces más saltamontes.',
      },
    },
    {
      id: 'champ-traite',
      kind: 'choice',
      prompt: {
        fr: 'Un produit répandu sur un champ tue presque toutes les sauterelles. Quelques semaines plus tard, on y compte moins de grenouilles. Quelle explication retiens-tu ?',
        es: 'Un producto esparcido sobre un campo mata casi todos los saltamontes. Unas semanas después se cuentan menos ranas. ¿Qué explicación eliges?',
      },
      options: [
        {
          id: 'faim',
          text: {
            fr: 'Les grenouilles n’ont plus assez de sauterelles à manger.',
            es: 'Las ranas ya no tienen suficientes saltamontes para comer.',
          },
        },
        {
          id: 'herbe',
          text: {
            fr: 'Les grenouilles mangeaient l’herbe, et il n’y en a plus.',
            es: 'Las ranas comían la hierba, y ya no hay.',
          },
        },
        {
          id: 'hasard',
          text: {
            fr: 'C’est un hasard : les deux animaux n’ont aucun lien.',
            es: 'Es una casualidad: los dos animales no tienen ninguna relación.',
          },
        },
      ],
      answer: 'faim',
      hint: {
        fr: 'Écris la chaîne qui relie la sauterelle et la grenouille.',
        es: 'Escribe la cadena que une al saltamontes y a la rana.',
      },
      explanation: {
        fr: 'herbe → sauterelle → grenouille. Sans sauterelles, les grenouilles manquent de nourriture : elles partent ou meurent. Le produit ne les visait pas, et il les touche quand même.',
        es: 'hierba → saltamontes → rana. Sin saltamontes, a las ranas les falta alimento: se van o mueren. El producto no iba dirigido a ellas, y aun así las afecta.',
      },
    },
    {
      id: 'poisson-lion',
      kind: 'choice',
      prompt: {
        fr: 'Le poisson-lion a été apporté par des humains dans la mer des Caraïbes. Il y mange beaucoup de petits poissons de récif, et presque aucun animal ne le mange. Que risque-t-il d’arriver ?',
        es: 'El pez león fue llevado por humanos al mar Caribe. Allí come muchos peces pequeños de arrecife, y casi ningún animal se lo come. ¿Qué puede pasar?',
      },
      options: [
        {
          id: 'rares',
          text: {
            fr: 'Les petits poissons deviennent rares, et ceux qui les mangeaient manquent de nourriture.',
            es: 'Los peces pequeños se vuelven escasos, y los que se los comían se quedan sin alimento.',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Rien : une espèce de plus ne change pas un réseau.',
            es: 'Nada: una especie más no cambia una red.',
          },
        },
        {
          id: 'equilibre',
          text: {
            fr: 'Les petits poissons deviennent plus nombreux pour compenser.',
            es: 'Los peces pequeños se vuelven más numerosos para compensar.',
          },
        },
      ],
      answer: 'rares',
      hint: {
        fr: 'Ajouter un maillon change aussi le réseau. Suis les flèches qui touchent les petits poissons.',
        es: 'Agregar un eslabón también cambia la red. Sigue las flechas que tocan a los peces pequeños.',
      },
      explanation: {
        fr: 'Le poisson-lion mange les petits poissons sans être mangé lui-même : il devient nombreux et eux deviennent rares. Les autres animaux qui s’en nourrissaient en trouvent moins.',
        es: 'El pez león se come los peces pequeños sin ser comido: se vuelve numeroso y ellos se vuelven escasos. Los otros animales que se alimentaban de ellos encuentran menos.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-producteur',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi dit-on qu’un végétal vert est un producteur ?',
        es: '¿Por qué se dice que un vegetal verde es un productor?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Il mange la terre où il pousse.',
            es: 'Se come la tierra donde crece.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Il fabrique sa propre matière avec de l’eau, un gaz de l’air et de la lumière.',
            es: 'Fabrica su propia materia con agua, un gas del aire y luz.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Aucun animal ne le mange.',
            es: 'Ningún animal se lo come.',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Un végétal vert fabrique sa matière : il la produit. Il ne mange pas la terre, où il prend seulement de l’eau et des sels minéraux, et beaucoup d’animaux le mangent.',
        es: 'Un vegetal verde fabrica su materia: la produce. No se come la tierra, de donde solo toma agua y sales minerales, y muchos animales se lo comen.',
      },
    },
    {
      id: 'quiz-fleche',
      kind: 'choice',
      prompt: {
        fr: 'Une chenille mange une feuille, puis un oiseau mange la chenille. Quelle chaîne est bien écrite ?',
        es: 'Una oruga se come una hoja y luego un pájaro se come la oruga. ¿Qué cadena está bien escrita?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'oiseau → chenille → feuille',
            es: 'pájaro → oruga → hoja',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'chenille → feuille → oiseau',
            es: 'oruga → hoja → pájaro',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'feuille → chenille → oiseau',
            es: 'hoja → oruga → pájaro',
          },
        },
      ],
      answer: 'c',
      explanation: {
        fr: 'La flèche se lit « est mangé par » : la feuille est mangée par la chenille, la chenille par l’oiseau. La chaîne part du végétal.',
        es: 'La flecha se lee «es comido por»: la hoja es comida por la oruga, la oruga por el pájaro. La cadena sale del vegetal.',
      },
    },
    {
      id: 'quiz-decomposeurs',
      kind: 'multi',
      prompt: {
        fr: 'Lesquels sont des décomposeurs ?',
        es: '¿Cuáles son descomponedores?',
      },
      options: [
        {
          id: 'champignon',
          text: {
            fr: 'Un champignon sur du bois mort',
            es: 'Un hongo sobre madera muerta',
          },
        },
        { id: 'herbe', text: { fr: 'L’herbe', es: 'La hierba' } },
        { id: 'ver', text: { fr: 'Le ver de terre', es: 'La lombriz' } },
        {
          id: 'bacteries',
          text: { fr: 'Les bactéries du sol', es: 'Las bacterias del suelo' },
        },
        { id: 'buse', text: { fr: 'La buse', es: 'El gavilán' } },
      ],
      answers: ['champignon', 'ver', 'bacteries'],
      explanation: {
        fr: 'Le champignon, le ver de terre et les bactéries du sol se nourrissent de restes. L’herbe est un producteur et la buse un consommateur.',
        es: 'El hongo, la lombriz y las bacterias del suelo se alimentan de restos. La hierba es un productor y el gavilán un consumidor.',
      },
    },
    {
      id: 'quiz-reseau',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’un réseau alimentaire ?',
        es: '¿Qué es una red alimentaria?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Plusieurs chaînes alimentaires d’un même milieu, qui se croisent.',
            es: 'Varias cadenas alimentarias de un mismo ambiente, que se cruzan.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Une chaîne alimentaire très longue.',
            es: 'Una cadena alimentaria muy larga.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'La liste des animaux d’un milieu, sans les plantes.',
            es: 'La lista de los animales de un ambiente, sin las plantas.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Un animal mange plusieurs choses et il est mangé par plusieurs autres. Les chaînes se croisent et forment un réseau, qui commence toujours par des producteurs.',
        es: 'Un animal come varias cosas y es comido por varios otros. Las cadenas se cruzan y forman una red, que empieza siempre por productores.',
      },
    },
    {
      id: 'quiz-lapins',
      kind: 'choice',
      prompt: {
        fr: 'herbe → lapin → renard. Une maladie tue presque tous les lapins. Que prévois-tu ?',
        es: 'hierba → conejo → zorro. Una enfermedad mata casi todos los conejos. ¿Qué prevés?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Les renards manquent de nourriture et l’herbe est moins broutée.',
            es: 'A los zorros les falta alimento y la hierba es menos comida.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Les renards se mettent à brouter l’herbe.',
            es: 'Los zorros empiezan a comer hierba.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Ni les renards ni l’herbe ne sont touchés.',
            es: 'Ni los zorros ni la hierba resultan afectados.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le renard mangeait les lapins : il a moins à manger. Les lapins mangeaient l’herbe : elle pousse davantage. Le maillon du milieu touche ses deux voisins.',
        es: 'El zorro se comía los conejos: tiene menos que comer. Los conejos comían la hierba: crece más. El eslabón del medio afecta a sus dos vecinos.',
      },
    },
    {
      id: 'quiz-chaine-mer',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'En mer : forme la chaîne, du premier maillon au dernier.',
        es: 'En el mar: forma la cadena, del primer eslabón al último.',
      },
      items: [
        {
          id: 'algues',
          text: { fr: 'algues microscopiques', es: 'algas microscópicas' },
        },
        {
          id: 'crustaces',
          text: { fr: 'petits crustacés', es: 'pequeños crustáceos' },
        },
        { id: 'sardine', text: { fr: 'sardine', es: 'sardina' } },
        { id: 'thon', text: { fr: 'thon', es: 'atún' } },
      ],
      explanation: {
        fr: 'Les algues sont les producteurs. Elles sont mangées par les petits crustacés, eux-mêmes mangés par la sardine, elle-même mangée par le thon.',
        es: 'Las algas son los productores. Son comidas por los pequeños crustáceos, estos por la sardina, y la sardina por el atún.',
      },
    },
    {
      id: 'quiz-foret',
      kind: 'truefalse',
      prompt: {
        fr: 'Quand on coupe une forêt, seuls les arbres sont touchés.',
        es: 'Cuando se corta un bosque, solo los árboles resultan afectados.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Les arbres sont des producteurs : ils nourrissent et abritent de nombreux animaux. Sans eux, tout le réseau alimentaire de la forêt est touché.',
        es: 'Falso. Los árboles son productores: alimentan y dan refugio a muchos animales. Sin ellos, toda la red alimentaria del bosque resulta afectada.',
      },
    },
  ],
  flashcards: [
    {
      id: 'producteur',
      front: {
        fr: 'Qu’est-ce qu’un producteur ?',
        es: '¿Qué es un productor?',
      },
      back: {
        fr: 'Un végétal vert. Il fabrique sa matière avec de l’eau, des sels minéraux, un gaz de l’air et de la lumière.',
        es: 'Un vegetal verde. Fabrica su materia con agua, sales minerales, un gas del aire y luz.',
      },
    },
    {
      id: 'consommateur',
      front: {
        fr: 'Qu’est-ce qu’un consommateur ?',
        es: '¿Qué es un consumidor?',
      },
      back: {
        fr: 'Un animal : il mange d’autres êtres vivants.',
        es: 'Un animal: come otros seres vivos.',
      },
    },
    {
      id: 'decomposeur',
      front: {
        fr: 'Que font les décomposeurs ?',
        es: '¿Qué hacen los descomponedores?',
      },
      back: {
        fr: 'Ils se nourrissent des restes et les transforment en sels minéraux pour les plantes.',
        es: 'Se alimentan de los restos y los transforman en sales minerales para las plantas.',
      },
    },
    {
      id: 'fleche',
      front: {
        fr: 'Comment lit-on la flèche d’une chaîne alimentaire ?',
        es: '¿Cómo se lee la flecha de una cadena alimentaria?',
      },
      back: { fr: '« est mangé par »', es: '«es comido por»' },
    },
    {
      id: 'premier-maillon',
      front: {
        fr: 'Par quoi commence toujours une chaîne alimentaire ?',
        es: '¿Por qué empieza siempre una cadena alimentaria?',
      },
      back: {
        fr: 'Par un producteur : un végétal vert.',
        es: 'Por un productor: un vegetal verde.',
      },
    },
    {
      id: 'reseau',
      front: {
        fr: 'Qu’est-ce qu’un réseau alimentaire ?',
        es: '¿Qué es una red alimentaria?',
      },
      back: {
        fr: 'Plusieurs chaînes d’un même milieu, qui se croisent.',
        es: 'Varias cadenas de un mismo ambiente, que se cruzan.',
      },
    },
    {
      id: 'maillon-disparu',
      front: {
        fr: 'Un maillon disparaît. Que deviennent ses voisins ?',
        es: 'Un eslabón desaparece. ¿Qué pasa con sus vecinos?',
      },
      back: {
        fr: 'Ceux qu’il mangeait deviennent plus nombreux. Ceux qui le mangeaient manquent de nourriture.',
        es: 'Los que él comía se vuelven más numerosos. Los que se lo comían se quedan sin alimento.',
      },
    },
  ],
}
