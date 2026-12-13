import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_HISTOIRE_GEO_PALEOLITHIQUE_NEOLITHIQUE: Lesson = {
  slug: 'paleolithique-neolithique',
  title: {
    fr: 'Du Paléolithique au Néolithique : suivre les premiers humains',
    es: 'Del Paleolítico al Neolítico: seguir a los primeros humanos',
  },
  summary: {
    fr: 'Pendant presque toute leur histoire, les humains ont vécu de chasse et de cueillette. Tu vas voir comment on le sait, puis comment certains sont devenus agriculteurs et éleveurs.',
    es: 'Durante casi toda su historia, los humanos vivieron de la caza y la recolección. Vas a ver cómo se sabe y cómo algunos se volvieron agricultores y ganaderos.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais placer sur une frise le Paléolithique, le Néolithique et quelques repères : le feu, Homo sapiens, les débuts de l’agriculture.',
      es: 'Sé situar en una línea de tiempo el Paleolítico, el Neolítico y algunas referencias: el fuego, Homo sapiens, los inicios de la agricultura.',
    },
    {
      fr: 'Je sais expliquer que plusieurs espèces humaines ont existé et que la nôtre vient d’Afrique.',
      es: 'Sé explicar que existieron varias especies humanas y que la nuestra viene de África.',
    },
    {
      fr: 'Je sais décrire la vie et l’art des chasseurs-cueilleurs du Paléolithique.',
      es: 'Sé describir la vida y el arte de los cazadores-recolectores del Paleolítico.',
    },
    {
      fr: 'Je sais expliquer ce qui change au Néolithique : l’agriculture, l’élevage, les villages.',
      es: 'Sé explicar qué cambia en el Neolítico: la agricultura, la ganadería, las aldeas.',
    },
    {
      fr: 'Je sais dire comment les archéologues connaissent une époque sans écriture.',
      es: 'Sé decir cómo conocen los arqueólogos una época sin escritura.',
    },
  ],
  programme: ['histoire-geo-2026'],
  sections: [
    {
      id: 'temps-tres-long',
      title: {
        fr: 'Compter un temps très long',
        es: 'Contar un tiempo muy largo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ta grand-mère te raconte son enfance : c’était il y a cinquante ou soixante ans. Les pyramides d’Égypte ont environ 4 500 ans. La **Préhistoire** remonte beaucoup plus loin. Elle commence avec les premiers outils taillés, il y a environ 3 millions d’années.\n\nLa Préhistoire est la période d’avant l’écriture. Personne n’a laissé de texte pour raconter sa vie. Elle se termine quand l’écriture apparaît, il y a un peu plus de 5 000 ans.',
            es: 'Tu abuela te cuenta su infancia: fue hace cincuenta o sesenta años. Las pirámides de Egipto tienen unos 4 500 años. La **Prehistoria** (*Préhistoire*) empieza mucho antes, con las primeras herramientas talladas, hace unos 3 millones de años.\n\nLa Prehistoria es el periodo anterior a la escritura. Nadie dejó un texto para contar su vida. Termina cuando aparece la escritura, hace un poco más de 5 000 años.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Comment le sait-on sans textes ?',
            es: '¿Cómo se sabe sin textos?',
          },
          body: {
            fr: 'Les **archéologues** fouillent le sol couche après couche. Ils y trouvent des **vestiges** : des os, des outils, des graines, des restes de foyers. En général, plus une couche est profonde, plus elle est ancienne.\n\nDes laboratoires mesurent ensuite l’âge de ces vestiges. Pour un os ou un charbon de bois de moins de 50 000 ans, ils utilisent le **carbone 14**. Ces mesures donnent un ordre de grandeur et non une année précise : c’est pourquoi on dit « environ ».',
            es: 'Los **arqueólogos** (*archéologues*) excavan el suelo capa por capa. Encuentran **vestigios**: huesos, herramientas, semillas, restos de fogatas. En general, cuanto más profunda es una capa, más antigua es.\n\nLuego, los laboratorios miden la edad de esos vestigios. Para un hueso o un carbón de menos de 50 000 años usan el **carbono 14**. Esas medidas dan un orden de magnitud y no un año exacto: por eso se dice «unos» o «alrededor de».',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Deux façons d’écrire une date',
            es: 'Dos maneras de escribir una fecha',
          },
          body: {
            fr: 'Notre calendrier compte les années à partir de la naissance de Jésus, telle qu’on la situait autrefois. « Avant J.-C. » veut dire avant cette année de départ. On dit aussi « avant notre ère ».\n\n« Il y a 12 000 ans » compte en arrière depuis aujourd’hui. Entre les deux façons, l’écart est d’environ 2 000 ans : il y a 12 000 ans, c’était vers **10 000 avant J.-C.** Sur une frise, on écrit souvent −10 000.',
            es: 'Nuestro calendario cuenta los años desde el nacimiento de Jesús, tal como se situaba antiguamente. *Avant J.-C.* quiere decir «antes de Cristo» (a. C.), antes de ese año de partida. También se dice «antes de nuestra era».\n\n«Hace 12 000 años» cuenta hacia atrás desde hoy. Entre las dos maneras hay unos 2 000 años de diferencia: hace 12 000 años era hacia **10 000 a. C.** En una línea de tiempo se escribe a menudo −10 000.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Un livre de 300 pages pour 3 millions d’années',
            es: 'Un libro de 300 páginas para 3 millones de años',
          },
          steps: [
            {
              text: {
                fr: 'Imagine un livre de 300 pages qui raconte 3 millions d’années. Chaque page raconte **10 000 ans**, car 3 000 000 ÷ 300 = 10 000.',
                es: 'Imagina un libro de 300 páginas que cuenta 3 millones de años. Cada página cuenta **10 000 años**, porque 3 000 000 ÷ 300 = 10 000.',
              },
            },
            {
              text: {
                fr: 'Des humains maîtrisent le feu il y a environ 400 000 ans. 400 000 ÷ 10 000 = 40 : il reste alors **40 pages** à lire.',
                es: 'Unos humanos dominan el fuego hace unos 400 000 años. 400 000 ÷ 10 000 = 40: en ese momento quedan **40 páginas** por leer.',
              },
            },
            {
              text: {
                fr: 'Notre espèce, *Homo sapiens*, apparaît il y a environ 300 000 ans : il reste **30 pages**.',
                es: 'Nuestra especie, *Homo sapiens*, aparece hace unos 300 000 años: quedan **30 páginas**.',
              },
            },
            {
              text: {
                fr: 'L’agriculture commence il y a environ 12 000 ans : il reste à peine plus d’**une page**.',
                es: 'La agricultura empieza hace unos 12 000 años: queda apenas un poco más de **una página**.',
              },
            },
            {
              text: {
                fr: 'L’écriture apparaît il y a un peu plus de 5 000 ans, vers le milieu de la **dernière page**. Presque tout le livre raconte la Préhistoire.',
                es: 'La escritura aparece hace un poco más de 5 000 años, hacia la mitad de la **última página**. Casi todo el libro cuenta la Prehistoria.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'La Préhistoire sur une frise',
            es: 'La Prehistoria en una línea de tiempo',
          },
          lab: {
            id: 'timeline',
            mode: 'explorer',
            start: -400000,
            end: 0,
            events: [
              {
                year: -400000,
                end: -10000,
                label: { fr: 'Paléolithique', es: 'Paleolítico' },
                detail: {
                  fr: 'Le temps des chasseurs-cueilleurs. Il a commencé bien avant le bord gauche de cette frise, il y a environ 3 millions d’années.',
                  es: 'El tiempo de los cazadores-recolectores. Empezó mucho antes del borde izquierdo de esta línea, hace unos 3 millones de años.',
                },
              },
              {
                year: -400000,
                label: { fr: 'Maîtrise du feu', es: 'Dominio del fuego' },
                detail: {
                  fr: 'Il y a environ 400 000 ans. Les archéologues retrouvent des foyers entretenus par des humains.',
                  es: 'Hace unos 400 000 años. Los arqueólogos encuentran fogatas mantenidas por humanos.',
                },
              },
              {
                year: -300000,
                label: {
                  fr: 'Premiers Homo sapiens',
                  es: 'Primeros Homo sapiens',
                },
                detail: {
                  fr: 'Il y a environ 300 000 ans, en Afrique. C’est notre espèce.',
                  es: 'Hace unos 300 000 años, en África. Es nuestra especie.',
                },
              },
              {
                year: -40000,
                label: {
                  fr: 'Fin des Néandertaliens',
                  es: 'Fin de los neandertales',
                },
                detail: {
                  fr: 'Il y a environ 40 000 ans. Aujourd’hui, Homo sapiens est la seule espèce humaine.',
                  es: 'Hace unos 40 000 años. Hoy, Homo sapiens es la única especie humana.',
                },
              },
              {
                year: -34000,
                label: {
                  fr: 'Peintures de la grotte Chauvet',
                  es: 'Pinturas de la cueva de Chauvet',
                },
                detail: {
                  fr: 'Il y a environ 36 000 ans, dans le sud de la France actuelle : lions, rhinocéros, chevaux.',
                  es: 'Hace unos 36 000 años, en el sur de la Francia actual: leones, rinocerontes, caballos.',
                },
              },
              {
                year: -18000,
                label: {
                  fr: 'Peintures de la grotte de Lascaux',
                  es: 'Pinturas de la cueva de Lascaux',
                },
                detail: {
                  fr: 'Il y a environ 20 000 ans, dans le sud-ouest de la France actuelle : chevaux, aurochs, cerfs.',
                  es: 'Hace unos 20 000 años, en el suroeste de la Francia actual: caballos, uros, ciervos.',
                },
              },
              {
                year: -10000,
                label: {
                  fr: 'Débuts du Néolithique au Proche-Orient',
                  es: 'Inicios del Neolítico en el Cercano Oriente',
                },
                detail: {
                  fr: 'Vers 10 000-9000 avant J.-C. : des groupes commencent à cultiver et à élever.',
                  es: 'Hacia 10 000-9000 a. C.: algunos grupos empiezan a cultivar y a criar animales.',
                },
              },
              {
                year: -3300,
                label: {
                  fr: 'Premières écritures',
                  es: 'Primeras escrituras',
                },
                detail: {
                  fr: 'Vers 3300 avant J.-C., en Mésopotamie. La Préhistoire s’arrête là dans cette région. Ailleurs, l’écriture arrive plus tard.',
                  es: 'Hacia 3300 a. C., en Mesopotamia. Ahí termina la Prehistoria en esa región. En otros lugares, la escritura llega más tarde.',
                },
              },
            ],
          },
          caption: {
            fr: 'Regarde le bord droit : le Néolithique et l’écriture tiennent dans un tout petit espace.',
            es: 'Mira el borde derecho: el Neolítico y la escritura caben en un espacio muy pequeño.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-conversion',
            kind: 'choice',
            prompt: {
              fr: 'Un village a été construit il y a environ 8 000 ans. C’était vers quelle date ?',
              es: 'Una aldea se construyó hace unos 8 000 años. ¿Hacia qué fecha fue?',
            },
            options: [
              {
                id: 'a',
                text: { fr: 'Vers 6000 avant J.-C.', es: 'Hacia 6000 a. C.' },
              },
              {
                id: 'b',
                text: { fr: 'Vers 8000 avant J.-C.', es: 'Hacia 8000 a. C.' },
              },
              {
                id: 'c',
                text: {
                  fr: 'Vers 10 000 avant J.-C.',
                  es: 'Hacia 10 000 a. C.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Notre calendrier a déjà compté environ 2 000 ans depuis son année de départ.',
              es: 'Nuestro calendario ya contó unos 2 000 años desde su año de partida.',
            },
            explanation: {
              fr: 'Sur les 8 000 ans, environ 2 000 se sont écoulés après J.-C. Il en reste 6 000 avant : vers 6000 avant J.-C.',
              es: 'De los 8 000 años, unos 2 000 pasaron después de Cristo. Quedan 6 000 antes: hacia 6000 a. C.',
            },
          },
        },
      ],
    },
    {
      id: 'plusieurs-especes',
      title: {
        fr: 'Plusieurs espèces humaines, une origine africaine',
        es: 'Varias especies humanas, un origen africano',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Aujourd’hui, tous les humains de la Terre appartiennent à la même **espèce**, *Homo sapiens*. Une espèce est un groupe d’êtres vivants qui se ressemblent beaucoup. Pendant la Préhistoire, plusieurs espèces humaines ont existé, parfois en même temps.\n\nLes plus anciens fossiles humains ont été trouvés en **Afrique**. De là, des groupes ont marché vers l’Asie et l’Europe, génération après génération. *Homo sapiens* apparaît lui aussi en Afrique, il y a environ 300 000 ans.',
            es: 'Hoy, todos los humanos de la Tierra pertenecen a la misma **especie**, *Homo sapiens*. Una especie es un grupo de seres vivos que se parecen mucho. Durante la Prehistoria existieron varias especies humanas, a veces al mismo tiempo.\n\nLos fósiles humanos más antiguos se encontraron en **África**. Desde allí, algunos grupos caminaron hacia Asia y Europa, generación tras generación. *Homo sapiens* también aparece en África, hace unos 300 000 años.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Les Néandertaliens, d’autres humains',
            es: 'Los neandertales, otros humanos',
          },
          body: {
            fr: 'Les **Néandertaliens** vivaient en Europe et dans une partie de l’Asie. Ils taillaient des outils, maîtrisaient le feu et enterraient certains de leurs morts. Ils ont rencontré des *Homo sapiens* et ont parfois eu des enfants avec eux : les chercheurs le lisent dans l’ADN conservé dans des os.\n\nIls disparaissent il y a environ 40 000 ans. Personne ne sait exactement pourquoi.',
            es: 'Los **neandertales** (*Néandertaliens*) vivían en Europa y en una parte de Asia. Tallaban herramientas, dominaban el fuego y enterraban a algunos de sus muertos. Se encontraron con *Homo sapiens* y a veces tuvieron hijos con ellos: los investigadores lo leen en el ADN conservado en algunos huesos.\n\nDesaparecen hace unos 40 000 años. Nadie sabe exactamente por qué.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Afrique** : *Homo sapiens* y apparaît il y a environ 300 000 ans.',
              es: '**África**: *Homo sapiens* aparece allí hace unos 300 000 años.',
            },
            {
              fr: '**Asie** : des groupes sortis d’Afrique s’y répandent peu à peu.',
              es: '**Asia**: grupos salidos de África se extienden allí poco a poco.',
            },
            {
              fr: '**Australie** : des groupes y arrivent par la mer il y a au moins 50 000 ans.',
              es: '**Australia**: algunos grupos llegan por mar hace al menos 50 000 años.',
            },
            {
              fr: '**Europe** : *Homo sapiens* y est présent il y a au moins 45 000 ans.',
              es: '**Europa**: *Homo sapiens* está presente allí hace al menos 45 000 años.',
            },
            {
              fr: '**Amérique** : c’est le dernier continent peuplé, il y a au moins 15 000 ans. Les chercheurs discutent encore de la date.',
              es: '**América**: es el último continente poblado, hace al menos 15 000 años. Los investigadores todavía discuten la fecha.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le chemin d’Homo sapiens sur la carte',
            es: 'El camino de Homo sapiens en el mapa',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Pars de l’Afrique, puis touche l’Asie, l’Océanie, l’Europe et enfin l’Amérique.',
            es: 'Sal de África y luego toca Asia, Oceanía, Europa y por último América.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Jusqu’en Amérique centrale',
            es: 'Hasta América Central',
          },
          body: {
            fr: 'Les premiers habitants de l’Amérique sont des *Homo sapiens* venus d’Asie par le grand nord, à une époque où la mer était plus basse. Leurs descendants ont peuplé tout le continent, de l’Alaska à la Terre de Feu, en passant par l’Amérique centrale.',
            es: 'Los primeros habitantes de América son *Homo sapiens* que llegaron de Asia por el extremo norte, en una época en que el mar estaba más bajo. Sus descendientes poblaron todo el continente, desde Alaska hasta Tierra del Fuego, pasando por América Central.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-origine',
            kind: 'choice',
            prompt: {
              fr: 'Sur quel continent apparaît Homo sapiens ?',
              es: '¿En qué continente aparece Homo sapiens?',
            },
            options: [
              { id: 'afrique', text: { fr: 'En Afrique', es: 'En África' } },
              { id: 'europe', text: { fr: 'En Europe', es: 'En Europa' } },
              { id: 'asie', text: { fr: 'En Asie', es: 'En Asia' } },
              {
                id: 'amerique',
                text: { fr: 'En Amérique', es: 'En América' },
              },
            ],
            answer: 'afrique',
            hint: {
              fr: 'C’est aussi là qu’ont été trouvés les plus anciens fossiles humains.',
              es: 'También allí se encontraron los fósiles humanos más antiguos.',
            },
            explanation: {
              fr: 'Homo sapiens apparaît en Afrique il y a environ 300 000 ans. Il gagne ensuite les autres continents ; l’Amérique est le dernier.',
              es: 'Homo sapiens aparece en África hace unos 300 000 años. Después llega a los demás continentes; América es el último.',
            },
          },
        },
      ],
    },
    {
      id: 'chasseurs-cueilleurs',
      title: {
        fr: 'Vivre de chasse, de pêche et de cueillette',
        es: 'Vivir de la caza, la pesca y la recolección',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au **Paléolithique**, personne ne cultive de champ et personne n’élève de troupeau. Les humains sont des **chasseurs-cueilleurs** : ils chassent, pêchent et ramassent des fruits, des racines, des coquillages. Le mot Paléolithique vient du grec et veut dire « pierre ancienne ».\n\nQuand le gibier s’éloigne ou que la saison change, le groupe démonte le camp et repart. Ces humains sont **nomades** : ils n’habitent pas toute l’année au même endroit. Ils s’abritent sous des tentes de peaux, dans des huttes ou à l’entrée des grottes.',
            es: 'En el **Paleolítico** (*Paléolithique*), nadie cultiva un campo ni cría un rebaño. Los humanos son **cazadores-recolectores** (*chasseurs-cueilleurs*): cazan, pescan y recogen frutos, raíces, conchas. La palabra Paleolítico viene del griego y quiere decir «piedra antigua».\n\nCuando los animales se alejan o cambia la estación, el grupo desarma el campamento y se va. Estos humanos son **nómadas** (*nomades*): no viven todo el año en el mismo lugar. Se refugian en tiendas hechas con pieles, en chozas o en la entrada de las cuevas.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Des outils en **pierre taillée** : on frappe un bloc de silex pour en détacher des éclats tranchants.',
              es: 'Herramientas de **piedra tallada**: se golpea un bloque de sílex para sacarle lascas cortantes.',
            },
            {
              fr: 'Des outils en os et en bois de renne : harpons, pointes de lance, aiguilles à coudre.',
              es: 'Herramientas de hueso y de asta de reno: arpones, puntas de lanza, agujas de coser.',
            },
            {
              fr: 'Le **feu**, maîtrisé il y a environ 400 000 ans : il chauffe, éclaire, cuit la viande et éloigne les animaux.',
              es: 'El **fuego**, dominado hace unos 400 000 años: calienta, alumbra, cocina la carne y aleja a los animales.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Vers la fin du Paléolithique, des *Homo sapiens* peignent et gravent des animaux sur les parois de grottes profondes. Ils prennent du charbon de bois pour le noir et de l’ocre, une terre colorée, pour le rouge et le jaune. Ils s’éclairent avec des lampes à graisse.\n\nPourquoi ces peintures ? Personne ne le sait avec certitude. Les chercheurs proposent plusieurs explications, sans preuve décisive.',
            es: 'Hacia el final del Paleolítico, algunos *Homo sapiens* pintan y graban animales en las paredes de cuevas profundas. Usan carbón vegetal para el negro y ocre, una tierra de color, para el rojo y el amarillo. Se alumbran con lámparas de grasa.\n\n¿Por qué esas pinturas? Nadie lo sabe con certeza. Los investigadores proponen varias explicaciones, sin una prueba decisiva.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux grottes ornées du Paléolithique, en France',
            es: 'Dos cuevas pintadas del Paleolítico, en Francia',
          },
          headers: [
            { fr: 'Grotte', es: 'Cueva' },
            { fr: 'Région', es: 'Región' },
            { fr: 'Âge des peintures', es: 'Edad de las pinturas' },
            { fr: 'Animaux représentés', es: 'Animales representados' },
            { fr: 'Découverte', es: 'Descubrimiento' },
          ],
          rows: [
            [
              'Chauvet',
              { fr: 'Ardèche (sud)', es: 'Ardèche (sur)' },
              { fr: 'environ 36 000 ans', es: 'unos 36 000 años' },
              {
                fr: 'lions, rhinocéros, mammouths, ours, chevaux',
                es: 'leones, rinocerontes, mamuts, osos, caballos',
              },
              '1994',
            ],
            [
              'Lascaux',
              { fr: 'Dordogne (sud-ouest)', es: 'Dordoña (suroeste)' },
              { fr: 'environ 20 000 ans', es: 'unos 20 000 años' },
              {
                fr: 'chevaux, aurochs, cerfs, bisons',
                es: 'caballos, uros, ciervos, bisontes',
              },
              '1940',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Deux idées fausses', es: 'Dos ideas falsas' },
          body: {
            fr: 'Les humains du Paléolithique n’habitaient pas au fond des grottes : il y fait noir et humide. Ils campaient à l’entrée, sous des abris rocheux ou en plein air.\n\nIls n’ont jamais croisé de grands dinosaures. Ceux-ci ont disparu il y a environ 66 millions d’années, très longtemps avant les premiers humains.',
            es: 'Los humanos del Paleolítico no vivían en el fondo de las cuevas: allí está oscuro y húmedo. Acampaban en la entrada, bajo abrigos rocosos o al aire libre.\n\nNunca se cruzaron con grandes dinosaurios. Estos desaparecieron hace unos 66 millones de años, muchísimo antes de los primeros humanos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-paleolithique',
            kind: 'multi',
            prompt: {
              fr: 'Coche ce que savaient faire les humains du Paléolithique.',
              es: 'Marca lo que sabían hacer los humanos del Paleolítico.',
            },
            options: [
              {
                id: 'tailler',
                text: { fr: 'Tailler la pierre', es: 'Tallar la piedra' },
              },
              {
                id: 'feu',
                text: { fr: 'Faire du feu', es: 'Hacer fuego' },
              },
              {
                id: 'peindre',
                text: {
                  fr: 'Peindre des animaux sur les parois',
                  es: 'Pintar animales en las paredes',
                },
              },
              {
                id: 'ble',
                text: { fr: 'Cultiver le blé', es: 'Cultivar trigo' },
              },
              {
                id: 'moutons',
                text: { fr: 'Élever des moutons', es: 'Criar ovejas' },
              },
            ],
            answers: ['tailler', 'feu', 'peindre'],
            hint: {
              fr: 'Au Paléolithique, la nourriture vient de la chasse, de la pêche et de la cueillette.',
              es: 'En el Paleolítico, la comida viene de la caza, la pesca y la recolección.',
            },
            explanation: {
              fr: 'Ils taillent la pierre, maîtrisent le feu et peignent dans les grottes. Cultiver et élever commencent plus tard, au Néolithique.',
              es: 'Tallan la piedra, dominan el fuego y pintan en las cuevas. Cultivar y criar animales empieza más tarde, en el Neolítico.',
            },
          },
        },
      ],
    },
    {
      id: 'neolithique',
      title: {
        fr: 'Cultiver, élever, s’installer',
        es: 'Cultivar, criar animales, establecerse',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Il y a environ 12 000 ans, le climat de la Terre se réchauffe. Au **Proche-Orient**, une région d’Asie située à l’est de la mer Méditerranée, des groupes commencent à semer les graines qu’ils récoltaient. Puis ils gardent près d’eux des animaux qu’ils chassaient.\n\nPeu à peu, les plantes et les animaux changent : les humains choisissent les épis les plus gros, les bêtes les plus calmes. C’est la **domestication**. Elle prend des milliers d’années. Avec elle commence le **Néolithique**, mot qui veut dire « pierre nouvelle ».',
            es: 'Hace unos 12 000 años, el clima de la Tierra se vuelve más cálido. En el **Cercano Oriente** (*Proche-Orient*), una región de Asia situada al este del mar Mediterráneo, algunos grupos empiezan a sembrar las semillas que recogían. Después mantienen cerca de ellos a animales que antes cazaban.\n\nPoco a poco, las plantas y los animales cambian: los humanos eligen las espigas más grandes, los animales más mansos. Es la **domesticación**. Toma miles de años. Con ella empieza el **Neolítico** (*Néolithique*), palabra que quiere decir «piedra nueva».',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'L’**agriculture** : on cultive le blé, l’orge, les lentilles.',
              es: 'La **agricultura**: se cultivan trigo, cebada, lentejas.',
            },
            {
              fr: 'L’**élevage** : on élève des chèvres, des moutons, puis des bœufs et des porcs.',
              es: 'La **ganadería** (*élevage*): se crían cabras, ovejas y luego vacas y cerdos.',
            },
            {
              fr: 'Le **village** : pour surveiller les champs et garder les récoltes, on construit des maisons solides. Ceux qui restent toute l’année au même endroit sont **sédentaires**.',
              es: 'La **aldea**: para vigilar los campos y guardar las cosechas, se construyen casas sólidas. Quienes se quedan todo el año en el mismo lugar son **sedentarios** (*sédentaires*).',
            },
            {
              fr: 'De nouveaux objets : des haches en **pierre polie** pour abattre les arbres, des poteries pour conserver et cuire, des tissus.',
              es: 'Objetos nuevos: hachas de **piedra pulida** para cortar árboles, vasijas de cerámica para guardar y cocinar, telas.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un champ nourrit plus de monde qu’une forêt de même taille. La population augmente et les villages grossissent. Le chien, lui, vivait déjà avec les chasseurs-cueilleurs du Paléolithique.',
            es: 'Un campo cultivado alimenta a más gente que un bosque del mismo tamaño. La población aumenta y las aldeas crecen. El perro, en cambio, ya vivía con los cazadores-recolectores del Paleolítico.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce qui change entre les deux périodes',
            es: 'Lo que cambia entre los dos periodos',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Paléolithique', es: 'Paleolítico' },
            { fr: 'Néolithique', es: 'Neolítico' },
          ],
          rows: [
            [
              { fr: 'Comment se nourrir ?', es: '¿Cómo alimentarse?' },
              {
                fr: 'chasse, pêche, cueillette',
                es: 'caza, pesca, recolección',
              },
              {
                fr: 'agriculture et élevage ; la chasse continue',
                es: 'agricultura y ganadería; la caza continúa',
              },
            ],
            [
              { fr: 'Où habiter ?', es: '¿Dónde vivir?' },
              {
                fr: 'camps déplacés au fil des saisons',
                es: 'campamentos que se mueven con las estaciones',
              },
              {
                fr: 'villages habités toute l’année',
                es: 'aldeas habitadas todo el año',
              },
            ],
            [
              { fr: 'Quels objets ?', es: '¿Qué objetos?' },
              {
                fr: 'pierre taillée, os, bois',
                es: 'piedra tallada, hueso, madera',
              },
              {
                fr: 'pierre polie, poterie, tissus',
                es: 'piedra pulida, cerámica, telas',
              },
            ],
            [
              { fr: 'Sens du mot', es: 'Sentido de la palabra' },
              { fr: '« pierre ancienne »', es: '«piedra antigua»' },
              { fr: '« pierre nouvelle »', es: '«piedra nueva»' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une « révolution » très lente',
            es: 'Una «revolución» muy lenta',
          },
          body: {
            fr: 'On parle de « révolution néolithique » parce que la vie change beaucoup. Mais ce changement prend des milliers d’années et n’arrive pas partout en même temps. Au Proche-Orient, quelques groupes vivaient même en village avant de cultiver. Des peuples de chasseurs-cueilleurs existent encore aujourd’hui.',
            es: 'Se habla de «revolución neolítica» porque la vida cambia mucho. Pero ese cambio toma miles de años y no llega a todas partes al mismo tiempo. En el Cercano Oriente, algunos grupos incluso vivían en aldeas antes de cultivar. Todavía hoy existen pueblos de cazadores-recolectores.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-neolithique',
            kind: 'cloze',
            prompt: {
              fr: 'Complète la phrase.',
              es: 'Completa la oración.',
            },
            text: {
              fr: 'Au Néolithique, beaucoup d’humains deviennent {1} : ils vivent dans des {2} et pratiquent {3}.',
              es: 'En el Neolítico, muchos humanos se vuelven {1}: viven en {2} y practican {3}.',
            },
            gaps: [
              {
                id: '1',
                options: [
                  { fr: 'sédentaires', es: 'sedentarios' },
                  { fr: 'nomades', es: 'nómadas' },
                ],
                answer: 0,
              },
              {
                id: '2',
                options: [
                  { fr: 'grottes', es: 'cuevas' },
                  { fr: 'villages', es: 'aldeas' },
                  { fr: 'tentes', es: 'tiendas' },
                ],
                answer: 1,
              },
              {
                id: '3',
                options: [
                  { fr: 'la cueillette', es: 'la recolección' },
                  { fr: 'l’agriculture', es: 'la agricultura' },
                ],
                answer: 1,
              },
            ],
            hint: {
              fr: 'Pense à ce qu’il faut faire quand on a semé un champ : rester à côté.',
              es: 'Piensa en lo que hay que hacer cuando se sembró un campo: quedarse cerca.',
            },
            explanation: {
              fr: 'Celui qui cultive reste près de son champ : il devient sédentaire et habite un village.',
              es: 'Quien cultiva se queda cerca de su campo: se vuelve sedentario y vive en una aldea.',
            },
          },
        },
      ],
    },
    {
      id: 'neolithique-ailleurs',
      title: {
        fr: 'Des agriculteurs sur plusieurs continents',
        es: 'Agricultores en varios continentes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'L’agriculture née au Proche-Orient avance lentement vers l’ouest, avec des familles qui cherchent de nouvelles terres. Elle atteint le territoire de la France actuelle vers 6000 avant J.-C.\n\nD’autres peuples, qui ne connaissaient pas ceux du Proche-Orient, ont eux aussi inventé l’agriculture : en Chine avec le riz et le millet, en Amérique avec le maïs.',
            es: 'La agricultura nacida en el Cercano Oriente avanza lentamente hacia el oeste, con familias que buscan tierras nuevas. Llega al territorio de la Francia actual hacia 6000 a. C.\n\nOtros pueblos, que no conocían a los del Cercano Oriente, también inventaron la agricultura: en China con el arroz y el mijo, en América con el maíz.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Le maïs, né en Mésoamérique',
            es: 'El maíz, nacido en Mesoamérica',
          },
          body: {
            fr: 'Le maïs que tu connais n’existait pas à l’état sauvage. Il y a environ 9 000 ans, dans le sud du Mexique actuel, des groupes ont commencé à cultiver une herbe sauvage, le **téosinte**. En choisissant les meilleurs épis pendant des générations, ils ont obtenu le maïs.\n\nAvec le haricot et la courge, il a nourri les villages de **Mésoamérique**, la région qui s’étend du Mexique à une partie de l’Amérique centrale.',
            es: 'El maíz que conoces no existía en estado silvestre. Hace unos 9 000 años, en el sur del México actual, algunos grupos empezaron a cultivar una hierba silvestre, el **teosinte**. Eligiendo las mejores mazorcas durante generaciones, obtuvieron el maíz.\n\nJunto con el frijol y la calabaza, alimentó a las aldeas de **Mesoamérica**, la región que va de México a una parte de América Central.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Les villageois du Néolithique construisent aussi les premiers grands monuments. En Europe de l’Ouest, ils dressent d’énormes pierres, les **mégalithes**. Un menhir est une pierre dressée ; un dolmen est une tombe faite de grandes dalles.\n\nÀ Carnac, en Bretagne, des milliers de menhirs sont alignés depuis plus de 5 000 ans. Déplacer de tels blocs demandait le travail de tout un groupe, bien organisé.',
            es: 'Los aldeanos del Neolítico también construyen los primeros grandes monumentos. En Europa occidental levantan piedras enormes, los **megalitos** (*mégalithes*). Un menhir es una piedra puesta de pie; un dolmen es una tumba hecha con grandes losas.\n\nEn Carnac, en Bretaña, miles de menhires están alineados desde hace más de 5 000 años. Mover esos bloques exigía el trabajo de todo un grupo, bien organizado.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place les repères du Néolithique',
            es: 'Coloca las referencias del Neolítico',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: -12000,
            end: 0,
            events: [
              {
                year: -10000,
                label: {
                  fr: 'Débuts de l’agriculture au Proche-Orient',
                  es: 'Inicios de la agricultura en el Cercano Oriente',
                },
                detail: {
                  fr: 'Vers 10 000-9000 avant J.-C. : blé, orge, chèvres, moutons.',
                  es: 'Hacia 10 000-9000 a. C.: trigo, cebada, cabras, ovejas.',
                },
              },
              {
                year: -7000,
                label: {
                  fr: 'Le maïs est domestiqué en Mésoamérique',
                  es: 'Se domestica el maíz en Mesoamérica',
                },
                detail: {
                  fr: 'Il y a environ 9 000 ans, dans le sud du Mexique actuel.',
                  es: 'Hace unos 9 000 años, en el sur del México actual.',
                },
              },
              {
                year: -6000,
                label: {
                  fr: 'L’agriculture arrive en France actuelle',
                  es: 'La agricultura llega a la Francia actual',
                },
                detail: {
                  fr: 'Vers 6000 avant J.-C., par le sud.',
                  es: 'Hacia 6000 a. C., por el sur.',
                },
              },
              {
                year: -4500,
                label: {
                  fr: 'Menhirs de Carnac',
                  es: 'Menhires de Carnac',
                },
                detail: {
                  fr: 'En Bretagne. Les plus anciens sont dressés vers 4500 avant J.-C.',
                  es: 'En Bretaña. Los más antiguos se levantan hacia 4500 a. C.',
                },
              },
              {
                year: -3500,
                label: {
                  fr: 'Premières roues connues',
                  es: 'Primeras ruedas conocidas',
                },
                detail: {
                  fr: 'Au IVe millénaire avant J.-C., c’est-à-dire entre 4000 et 3000 avant J.-C.',
                  es: 'En el IV milenio a. C., es decir, entre 4000 y 3000 a. C.',
                },
              },
              {
                year: -3300,
                label: {
                  fr: 'Premières écritures en Mésopotamie',
                  es: 'Primeras escrituras en Mesopotamia',
                },
                detail: {
                  fr: 'Vers 3300 avant J.-C. : dans cette région, la Préhistoire se termine.',
                  es: 'Hacia 3300 a. C.: en esa región termina la Prehistoria.',
                },
              },
            ],
          },
          caption: {
            fr: 'Les années avant J.-C. sont négatives : −10 000 est plus ancien que −6000.',
            es: 'Los años antes de Cristo son negativos: −10 000 es más antiguo que −6000.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-mais',
            kind: 'choice',
            prompt: {
              fr: 'Quelle plante a été domestiquée en Mésoamérique ?',
              es: '¿Qué planta se domesticó en Mesoamérica?',
            },
            options: [
              { id: 'mais', text: { fr: 'Le maïs', es: 'El maíz' } },
              { id: 'ble', text: { fr: 'Le blé', es: 'El trigo' } },
              { id: 'riz', text: { fr: 'Le riz', es: 'El arroz' } },
              { id: 'orge', text: { fr: 'L’orge', es: 'La cebada' } },
            ],
            answer: 'mais',
            hint: {
              fr: 'Elle vient d’une herbe sauvage appelée téosinte.',
              es: 'Viene de una hierba silvestre llamada teosinte.',
            },
            explanation: {
              fr: 'Le maïs vient de Mésoamérique. Le blé et l’orge viennent du Proche-Orient, le riz de Chine.',
              es: 'El maíz viene de Mesoamérica. El trigo y la cebada vienen del Cercano Oriente; el arroz, de China.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La **Préhistoire** est la période d’avant l’écriture. On la connaît par les vestiges que trouvent les archéologues.',
      es: 'La **Prehistoria** es el periodo anterior a la escritura. Se conoce por los vestigios que encuentran los arqueólogos.',
    },
    {
      fr: 'Plusieurs espèces humaines ont existé. La nôtre, *Homo sapiens*, apparaît en **Afrique** il y a environ 300 000 ans, puis peuple toute la Terre.',
      es: 'Existieron varias especies humanas. La nuestra, *Homo sapiens*, aparece en **África** hace unos 300 000 años y luego puebla toda la Tierra.',
    },
    {
      fr: 'Au **Paléolithique**, les humains sont des chasseurs-cueilleurs **nomades**. Ils taillent la pierre, maîtrisent le feu et peignent dans des grottes comme Chauvet et Lascaux.',
      es: 'En el **Paleolítico**, los humanos son cazadores-recolectores **nómadas**. Tallan la piedra, dominan el fuego y pintan en cuevas como Chauvet y Lascaux.',
    },
    {
      fr: 'Au **Néolithique**, à partir d’environ 10 000 avant J.-C. au Proche-Orient, ils cultivent, élèvent des animaux et vivent dans des villages : ils sont **sédentaires**.',
      es: 'En el **Neolítico**, desde alrededor de 10 000 a. C. en el Cercano Oriente, cultivan, crían animales y viven en aldeas: son **sedentarios**.',
    },
    {
      fr: 'L’agriculture a été inventée dans plusieurs régions du monde, par exemple en Mésoamérique avec le maïs.',
      es: 'La agricultura se inventó en varias regiones del mundo, por ejemplo en Mesoamérica con el maíz.',
    },
  ],
  terms: [
    {
      term: { fr: 'Préhistoire', es: 'Préhistoire (Prehistoria)' },
      definition: {
        fr: 'La très longue période d’avant l’écriture.',
        es: 'El larguísimo periodo anterior a la escritura.',
      },
    },
    {
      term: { fr: 'archéologue', es: 'archéologue (arqueólogo)' },
      definition: {
        fr: 'Personne qui fouille le sol pour retrouver les traces laissées par les humains d’autrefois.',
        es: 'Persona que excava el suelo para encontrar las huellas que dejaron los humanos de otros tiempos.',
      },
    },
    {
      term: { fr: 'Paléolithique', es: 'Paléolithique (Paleolítico)' },
      definition: {
        fr: 'La période de la pierre taillée, celle des chasseurs-cueilleurs.',
        es: 'El periodo de la piedra tallada, el de los cazadores-recolectores.',
      },
    },
    {
      term: { fr: 'Néolithique', es: 'Néolithique (Neolítico)' },
      definition: {
        fr: 'La période où des humains deviennent agriculteurs et éleveurs.',
        es: 'El periodo en que algunos humanos se vuelven agricultores y ganaderos.',
      },
    },
    {
      term: { fr: 'nomade', es: 'nomade (nómada)' },
      definition: {
        fr: 'Qui se déplace et n’habite pas toute l’année au même endroit.',
        es: 'Que se desplaza y no vive todo el año en el mismo lugar.',
      },
    },
    {
      term: { fr: 'sédentaire', es: 'sédentaire (sedentario)' },
      definition: {
        fr: 'Qui habite toute l’année au même endroit.',
        es: 'Que vive todo el año en el mismo lugar.',
      },
    },
    {
      term: { fr: 'domestication', es: 'domestication (domesticación)' },
      definition: {
        fr: 'Le fait de transformer peu à peu une plante ou un animal sauvage pour vivre avec lui et s’en nourrir.',
        es: 'Transformar poco a poco una planta o un animal silvestre para vivir con él y alimentarse de él.',
      },
    },
    {
      term: { fr: 'mégalithe', es: 'mégalithe (megalito)' },
      definition: {
        fr: 'Monument fait d’une ou de plusieurs très grosses pierres, comme un menhir ou un dolmen.',
        es: 'Monumento hecho con una o varias piedras muy grandes, como un menhir o un dolmen.',
      },
    },
  ],
  practice: [
    {
      id: 'fin-prehistoire',
      kind: 'choice',
      prompt: {
        fr: 'La Préhistoire se termine quand apparaît…',
        es: 'La Prehistoria termina cuando aparece…',
      },
      options: [
        { id: 'ecriture', text: { fr: 'l’écriture', es: 'la escritura' } },
        {
          id: 'agriculture',
          text: { fr: 'l’agriculture', es: 'la agricultura' },
        },
        { id: 'feu', text: { fr: 'le feu', es: 'el fuego' } },
        { id: 'roue', text: { fr: 'la roue', es: 'la rueda' } },
      ],
      answer: 'ecriture',
      hint: {
        fr: 'Que manque-t-il aux historiens pour toute cette période ?',
        es: '¿Qué les falta a los historiadores para todo ese periodo?',
      },
      explanation: {
        fr: 'La Préhistoire est la période sans textes. Elle s’arrête avec l’écriture. L’agriculture apparaît avant, pendant la Préhistoire.',
        es: 'La Prehistoria es el periodo sin textos. Termina con la escritura. La agricultura aparece antes, durante la Prehistoria.',
      },
    },
    {
      id: 'mots-et-sens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à son sens.',
        es: 'Une cada palabra con su sentido.',
      },
      pairs: [
        {
          id: 'paleo',
          left: { fr: 'Paléolithique', es: 'Paléolithique (Paleolítico)' },
          right: { fr: '« pierre ancienne »', es: '«piedra antigua»' },
        },
        {
          id: 'neo',
          left: { fr: 'Néolithique', es: 'Néolithique (Neolítico)' },
          right: { fr: '« pierre nouvelle »', es: '«piedra nueva»' },
        },
        {
          id: 'nomade',
          left: { fr: 'nomade', es: 'nomade (nómada)' },
          right: {
            fr: 'change de lieu au fil des saisons',
            es: 'cambia de lugar con las estaciones',
          },
        },
        {
          id: 'sedentaire',
          left: { fr: 'sédentaire', es: 'sédentaire (sedentario)' },
          right: {
            fr: 'habite toute l’année au même endroit',
            es: 'vive todo el año en el mismo lugar',
          },
        },
      ],
      hint: {
        fr: 'En grec, « paléo » veut dire ancien et « néo » veut dire nouveau.',
        es: 'En griego, «paleo» quiere decir antiguo y «neo» quiere decir nuevo.',
      },
      explanation: {
        fr: 'Paléolithique : pierre ancienne. Néolithique : pierre nouvelle. Le nomade se déplace, le sédentaire reste.',
        es: 'Paleolítico: piedra antigua. Neolítico: piedra nueva. El nómada se desplaza; el sedentario se queda.',
      },
    },
    {
      id: 'classer-vestiges',
      kind: 'classify',
      prompt: {
        fr: 'Un archéologue a trouvé ces vestiges. De quelle période vient chacun ?',
        es: 'Un arqueólogo encontró estos vestigios. ¿De qué periodo viene cada uno?',
      },
      categories: [
        { id: 'paleo', label: { fr: 'Paléolithique', es: 'Paleolítico' } },
        { id: 'neo', label: { fr: 'Néolithique', es: 'Neolítico' } },
      ],
      items: [
        {
          id: 'eclat',
          text: {
            fr: 'Un éclat de silex taillé près d’un foyer de campement',
            es: 'Una lasca de sílex tallado junto a la fogata de un campamento',
          },
          category: 'paleo',
        },
        {
          id: 'hache',
          text: {
            fr: 'Une hache en pierre polie',
            es: 'Un hacha de piedra pulida',
          },
          category: 'neo',
        },
        {
          id: 'poterie',
          text: {
            fr: 'Un pot en terre cuite rempli de grains de blé',
            es: 'Una vasija de barro cocido llena de granos de trigo',
          },
          category: 'neo',
        },
        {
          id: 'chauvet',
          text: {
            fr: 'Les lions peints de la grotte Chauvet',
            es: 'Los leones pintados de la cueva de Chauvet',
          },
          category: 'paleo',
        },
        {
          id: 'enclos',
          text: {
            fr: 'Les traces d’un enclos à moutons',
            es: 'Las huellas de un corral de ovejas',
          },
          category: 'neo',
        },
        {
          id: 'harpon',
          text: {
            fr: 'Un harpon en bois de renne',
            es: 'Un arpón de asta de reno',
          },
          category: 'paleo',
        },
      ],
      hint: {
        fr: 'Demande-toi si l’objet sert à chasser et pêcher, ou à cultiver, élever et conserver.',
        es: 'Pregúntate si el objeto sirve para cazar y pescar, o para cultivar, criar y guardar.',
      },
      explanation: {
        fr: 'Pierre taillée, harpon et peintures de Chauvet : Paléolithique. Pierre polie, poterie, blé cultivé et moutons : Néolithique.',
        es: 'Piedra tallada, arpón y pinturas de Chauvet: Paleolítico. Piedra pulida, cerámica, trigo cultivado y ovejas: Neolítico.',
      },
    },
    {
      id: 'vrai-faux-grottes',
      kind: 'truefalse',
      prompt: {
        fr: 'Les humains du Paléolithique habitaient au fond des grottes peintes.',
        es: 'Los humanos del Paleolítico vivían en el fondo de las cuevas pintadas.',
      },
      answer: false,
      hint: {
        fr: 'Pense à la lumière et à l’humidité au fond d’une grotte.',
        es: 'Piensa en la luz y la humedad en el fondo de una cueva.',
      },
      explanation: {
        fr: 'Faux. Ils campaient à l’entrée des grottes, sous des abris rocheux ou en plein air. Le fond des grottes servait à peindre et à graver.',
        es: 'Falso. Acampaban en la entrada de las cuevas, bajo abrigos rocosos o al aire libre. El fondo de las cuevas servía para pintar y grabar.',
      },
    },
    {
      id: 'ordre-reperes',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range ces repères du plus ancien au plus récent.',
        es: 'Ordena estas referencias de la más antigua a la más reciente.',
      },
      items: [
        {
          id: 'feu',
          text: { fr: 'Maîtrise du feu', es: 'Dominio del fuego' },
        },
        {
          id: 'sapiens',
          text: { fr: 'Premiers Homo sapiens', es: 'Primeros Homo sapiens' },
        },
        {
          id: 'chauvet',
          text: {
            fr: 'Peintures de la grotte Chauvet',
            es: 'Pinturas de la cueva de Chauvet',
          },
        },
        {
          id: 'lascaux',
          text: {
            fr: 'Peintures de la grotte de Lascaux',
            es: 'Pinturas de la cueva de Lascaux',
          },
        },
        {
          id: 'agriculture',
          text: {
            fr: 'Débuts de l’agriculture au Proche-Orient',
            es: 'Inicios de la agricultura en el Cercano Oriente',
          },
        },
        {
          id: 'ecriture',
          text: { fr: 'Premières écritures', es: 'Primeras escrituras' },
        },
      ],
      hint: {
        fr: 'Retrouve l’âge de chaque repère : 400 000, 300 000, 36 000, 20 000, 12 000 et 5 000 ans environ.',
        es: 'Recuerda la edad de cada referencia: unos 400 000, 300 000, 36 000, 20 000, 12 000 y 5 000 años.',
      },
      explanation: {
        fr: 'Feu (environ 400 000 ans), Homo sapiens (300 000), Chauvet (36 000), Lascaux (20 000), agriculture (12 000), écriture (un peu plus de 5 000).',
        es: 'Fuego (unos 400 000 años), Homo sapiens (300 000), Chauvet (36 000), Lascaux (20 000), agricultura (12 000), escritura (un poco más de 5 000).',
      },
    },
    {
      id: 'date-lascaux',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Les peintures de Lascaux ont environ 20 000 ans. Vers quelle année avant J.-C. ont-elles été faites ? Écris le nombre sans signe.',
        es: 'Las pinturas de Lascaux tienen unos 20 000 años. ¿Hacia qué año antes de Cristo se hicieron? Escribe el número sin signo.',
      },
      answers: ['18000'],
      suffix: { fr: 'avant J.-C.', es: 'a. C.' },
      hint: {
        fr: 'Environ 2 000 de ces années se sont écoulées après J.-C.',
        es: 'Unos 2 000 de esos años pasaron después de Cristo.',
      },
      explanation: {
        fr: '20 000 − 2 000 = 18 000. Les peintures datent d’environ 18 000 avant J.-C.',
        es: '20 000 − 2 000 = 18 000. Las pinturas son de alrededor de 18 000 a. C.',
      },
    },
    {
      id: 'objets-neolithique',
      kind: 'multi',
      prompt: {
        fr: 'Quels objets apparaissent au Néolithique ?',
        es: '¿Qué objetos aparecen en el Neolítico?',
      },
      options: [
        {
          id: 'hache',
          text: {
            fr: 'La hache en pierre polie',
            es: 'El hacha de piedra pulida',
          },
        },
        {
          id: 'poterie',
          text: { fr: 'La poterie', es: 'La cerámica' },
        },
        {
          id: 'silex',
          text: {
            fr: 'L’éclat de silex taillé',
            es: 'La lasca de sílex tallado',
          },
        },
        {
          id: 'harpon',
          text: { fr: 'Le harpon en os', es: 'El arpón de hueso' },
        },
      ],
      answers: ['hache', 'poterie'],
      hint: {
        fr: 'Cherche ce qui sert à défricher une forêt et à conserver une récolte.',
        es: 'Busca lo que sirve para despejar un bosque y para guardar una cosecha.',
      },
      explanation: {
        fr: 'La hache polie abat les arbres pour ouvrir des champs ; la poterie conserve les grains. Le silex taillé et le harpon existaient déjà au Paléolithique.',
        es: 'El hacha pulida corta árboles para abrir campos; la cerámica guarda los granos. El sílex tallado y el arpón ya existían en el Paleolítico.',
      },
    },
    {
      id: 'phrase-sapiens',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bons mots.',
        es: 'Completa con las palabras correctas.',
      },
      text: {
        fr: 'Homo sapiens apparaît en {1} il y a environ {2} ans. Le dernier continent qu’il atteint est l’{3}.',
        es: 'Homo sapiens aparece en {1} hace unos {2} años. El último continente al que llega es {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'Europe', es: 'Europa' },
            { fr: 'Afrique', es: 'África' },
            { fr: 'Asie', es: 'Asia' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: ['30 000', '300 000', '3 000 000'],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'Amérique', es: 'América' },
            { fr: 'Europe', es: 'Europa' },
            { fr: 'Asie', es: 'Asia' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Dans le livre de 300 pages, notre espèce arrive quand il reste 30 pages.',
        es: 'En el libro de 300 páginas, nuestra especie llega cuando quedan 30 páginas.',
      },
      explanation: {
        fr: 'Homo sapiens apparaît en Afrique il y a environ 300 000 ans. Il arrive en Amérique en dernier, il y a au moins 15 000 ans.',
        es: 'Homo sapiens aparece en África hace unos 300 000 años. Llega a América al final, hace al menos 15 000 años.',
      },
    },
    {
      id: 'methode-datation',
      kind: 'choice',
      prompt: {
        fr: 'Dans un ancien foyer, une archéologue trouve un charbon de bois. Comment connaître son âge ?',
        es: 'En una fogata antigua, una arqueóloga encuentra un carbón. ¿Cómo se puede conocer su edad?',
      },
      options: [
        {
          id: 'c14',
          text: {
            fr: 'Un laboratoire le date au carbone 14.',
            es: 'Un laboratorio lo fecha con carbono 14.',
          },
        },
        {
          id: 'texte',
          text: {
            fr: 'Elle lit le texte laissé par les habitants.',
            es: 'Lee el texto que dejaron los habitantes.',
          },
        },
        {
          id: 'taille',
          text: {
            fr: 'Elle mesure la taille du charbon.',
            es: 'Mide el tamaño del carbón.',
          },
        },
      ],
      answer: 'c14',
      hint: {
        fr: 'Pendant la Préhistoire, personne n’écrit.',
        es: 'Durante la Prehistoria, nadie escribe.',
      },
      explanation: {
        fr: 'Il n’y a pas de texte à lire pendant la Préhistoire. Le carbone 14 mesure l’âge des restes d’êtres vivants de moins de 50 000 ans environ.',
        es: 'No hay textos que leer durante la Prehistoria. El carbono 14 mide la edad de restos de seres vivos de menos de unos 50 000 años.',
      },
    },
    {
      id: 'livre-neandertal',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans le livre où chaque page raconte 10 000 ans, les Néandertaliens disparaissent il y a environ 40 000 ans. Combien de pages reste-t-il à lire à ce moment-là ?',
        es: 'En el libro donde cada página cuenta 10 000 años, los neandertales desaparecen hace unos 40 000 años. ¿Cuántas páginas quedan por leer en ese momento?',
      },
      answers: ['4'],
      suffix: { fr: 'pages', es: 'páginas' },
      hint: {
        fr: 'Divise le nombre d’années par ce que raconte une page.',
        es: 'Divide el número de años entre lo que cuenta una página.',
      },
      explanation: {
        fr: '40 000 ÷ 10 000 = 4. Il reste 4 pages sur 300.',
        es: '40 000 ÷ 10 000 = 4. Quedan 4 páginas de 300.',
      },
    },
    {
      id: 'probleme-fouille',
      kind: 'choice',
      prompt: {
        fr: 'Maïa visite un chantier de fouilles. Dans une couche de terre, on a trouvé des grains de blé cultivé, des morceaux de poterie et les traces de maisons. Que peut-elle conclure ?',
        es: 'Maia visita una excavación. En una capa de tierra se encontraron granos de trigo cultivado, pedazos de cerámica y huellas de casas. ¿Qué puede concluir?',
      },
      options: [
        {
          id: 'village',
          text: {
            fr: 'C’était un village d’agriculteurs sédentaires du Néolithique.',
            es: 'Era una aldea de agricultores sedentarios del Neolítico.',
          },
        },
        {
          id: 'camp',
          text: {
            fr: 'C’était un campement de chasseurs-cueilleurs nomades.',
            es: 'Era un campamento de cazadores-recolectores nómadas.',
          },
        },
        {
          id: 'grotte',
          text: {
            fr: 'C’était une grotte ornée du Paléolithique.',
            es: 'Era una cueva pintada del Paleolítico.',
          },
        },
      ],
      answer: 'village',
      hint: {
        fr: 'Regarde chaque indice : que mangeaient ces gens, et se déplaçaient-ils ?',
        es: 'Mira cada pista: ¿qué comía esa gente? ¿Se desplazaba?',
      },
      explanation: {
        fr: 'Le blé cultivé montre l’agriculture, la poterie sert à conserver, les maisons montrent qu’on restait sur place : un village du Néolithique.',
        es: 'El trigo cultivado muestra la agricultura, la cerámica sirve para guardar y las casas muestran que la gente se quedaba: una aldea del Neolítico.',
      },
    },
    {
      id: 'probleme-village',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un panneau de musée indique : « Village fondé vers 5000 avant J.-C. » Il y a environ combien d’années ?',
        es: 'Un cartel de museo dice: «Aldea fundada hacia 5000 a. C.». ¿Hace unos cuántos años?',
      },
      answers: ['7000'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Ajoute aux années d’avant J.-C. celles qui ont passé depuis.',
        es: 'Suma a los años antes de Cristo los que han pasado desde entonces.',
      },
      explanation: {
        fr: '5 000 ans avant J.-C., plus environ 2 000 ans depuis : 5 000 + 2 000 = 7 000 ans environ.',
        es: '5 000 años antes de Cristo, más unos 2 000 años desde entonces: 5 000 + 2 000 = unos 7 000 años.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-ordre',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range du plus ancien au plus récent.',
        es: 'Ordena de lo más antiguo a lo más reciente.',
      },
      items: [
        {
          id: 'outils',
          text: {
            fr: 'Premiers outils taillés',
            es: 'Primeras herramientas talladas',
          },
        },
        {
          id: 'feu',
          text: { fr: 'Maîtrise du feu', es: 'Dominio del fuego' },
        },
        {
          id: 'sapiens',
          text: { fr: 'Premiers Homo sapiens', es: 'Primeros Homo sapiens' },
        },
        {
          id: 'neolithique',
          text: { fr: 'Débuts du Néolithique', es: 'Inicios del Neolítico' },
        },
      ],
      explanation: {
        fr: 'Outils taillés : environ 3 millions d’années. Feu : 400 000 ans. Homo sapiens : 300 000 ans. Néolithique : environ 12 000 ans.',
        es: 'Herramientas talladas: unos 3 millones de años. Fuego: 400 000 años. Homo sapiens: 300 000 años. Neolítico: unos 12 000 años.',
      },
    },
    {
      id: 'quiz-date',
      kind: 'choice',
      prompt: {
        fr: 'Il y a 11 000 ans, c’était vers…',
        es: 'Hace 11 000 años era hacia…',
      },
      options: [
        {
          id: 'a',
          text: { fr: '9000 avant J.-C.', es: '9000 a. C.' },
        },
        {
          id: 'b',
          text: { fr: '11 000 avant J.-C.', es: '11 000 a. C.' },
        },
        {
          id: 'c',
          text: { fr: '13 000 avant J.-C.', es: '13 000 a. C.' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Environ 2 000 de ces 11 000 ans se sont écoulés après J.-C. Il en reste 9 000 avant.',
        es: 'Unos 2 000 de esos 11 000 años pasaron después de Cristo. Quedan 9 000 antes.',
      },
    },
    {
      id: 'quiz-origine',
      kind: 'truefalse',
      prompt: {
        fr: 'Homo sapiens est apparu en Europe, puis il a gagné l’Afrique.',
        es: 'Homo sapiens apareció en Europa y luego llegó a África.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Homo sapiens apparaît en Afrique il y a environ 300 000 ans. Il n’arrive en Europe que bien plus tard, il y a au moins 45 000 ans.',
        es: 'Falso. Homo sapiens aparece en África hace unos 300 000 años. Llega a Europa mucho más tarde, hace al menos 45 000 años.',
      },
    },
    {
      id: 'quiz-neandertal',
      kind: 'choice',
      prompt: {
        fr: 'Qui étaient les Néandertaliens ?',
        es: '¿Quiénes eran los neandertales?',
      },
      options: [
        {
          id: 'espece',
          text: {
            fr: 'Une autre espèce humaine, qui vivait en Europe et dans une partie de l’Asie',
            es: 'Otra especie humana, que vivía en Europa y en una parte de Asia',
          },
        },
        {
          id: 'agriculteurs',
          text: {
            fr: 'Les premiers agriculteurs du Proche-Orient',
            es: 'Los primeros agricultores del Cercano Oriente',
          },
        },
        {
          id: 'premiers',
          text: {
            fr: 'Les tout premiers Homo sapiens d’Afrique',
            es: 'Los primeros Homo sapiens de África',
          },
        },
      ],
      answer: 'espece',
      explanation: {
        fr: 'Les Néandertaliens sont une espèce humaine différente de la nôtre. Ils disparaissent il y a environ 40 000 ans, bien avant l’agriculture.',
        es: 'Los neandertales son una especie humana distinta de la nuestra. Desaparecen hace unos 40 000 años, mucho antes de la agricultura.',
      },
    },
    {
      id: 'quiz-vie-paleolithique',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases décrivent la vie au Paléolithique ?',
        es: '¿Qué oraciones describen la vida en el Paleolítico?',
      },
      options: [
        {
          id: 'deplacer',
          text: {
            fr: 'Le groupe change de camp au fil des saisons.',
            es: 'El grupo cambia de campamento con las estaciones.',
          },
        },
        {
          id: 'chasser',
          text: {
            fr: 'On chasse, on pêche, on cueille.',
            es: 'Se caza, se pesca, se recolecta.',
          },
        },
        {
          id: 'recolter',
          text: {
            fr: 'On récolte le blé qu’on a semé.',
            es: 'Se cosecha el trigo que se sembró.',
          },
        },
        {
          id: 'silex',
          text: {
            fr: 'On taille le silex.',
            es: 'Se talla el sílex.',
          },
        },
        {
          id: 'troupeau',
          text: {
            fr: 'On garde un troupeau de chèvres.',
            es: 'Se cuida un rebaño de cabras.',
          },
        },
      ],
      answers: ['deplacer', 'chasser', 'silex'],
      explanation: {
        fr: 'Au Paléolithique, on est nomade, on vit de chasse, de pêche et de cueillette, et on taille la pierre. Semer et garder un troupeau, c’est le Néolithique.',
        es: 'En el Paleolítico se es nómada, se vive de la caza, la pesca y la recolección, y se talla la piedra. Sembrar y cuidar un rebaño es del Neolítico.',
      },
    },
    {
      id: 'quiz-domestication',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase.',
        es: 'Completa la oración.',
      },
      text: {
        fr: 'La {1} transforme peu à peu des plantes et des animaux sauvages. Les agriculteurs vivent en village : ils sont {2}.',
        es: 'La {1} transforma poco a poco plantas y animales silvestres. Los agricultores viven en aldeas: son {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'cueillette', es: 'recolección' },
            { fr: 'domestication', es: 'domesticación' },
            { fr: 'migration', es: 'migración' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'nomades', es: 'nómadas' },
            { fr: 'sédentaires', es: 'sedentarios' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Domestiquer, c’est transformer une espèce sauvage en la cultivant ou en l’élevant. Celui qui cultive reste sur place : il est sédentaire.',
        es: 'Domesticar es transformar una especie silvestre al cultivarla o criarla. Quien cultiva se queda en su lugar: es sedentario.',
      },
    },
    {
      id: 'quiz-sources',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi connaît-on la Préhistoire par l’archéologie et non par des textes ?',
        es: '¿Por qué conocemos la Prehistoria por la arqueología y no por textos?',
      },
      options: [
        {
          id: 'pas-ecriture',
          text: {
            fr: 'Parce que l’écriture n’existait pas encore.',
            es: 'Porque la escritura todavía no existía.',
          },
        },
        {
          id: 'perdus',
          text: {
            fr: 'Parce que tous les textes ont été perdus.',
            es: 'Porque todos los textos se perdieron.',
          },
        },
        {
          id: 'illisibles',
          text: {
            fr: 'Parce que personne ne sait lire ces textes.',
            es: 'Porque nadie sabe leer esos textos.',
          },
        },
      ],
      answer: 'pas-ecriture',
      explanation: {
        fr: 'La Préhistoire est la période d’avant l’écriture. Il reste seulement des vestiges : os, outils, peintures, traces d’habitat.',
        es: 'La Prehistoria es el periodo anterior a la escritura. Solo quedan vestigios: huesos, herramientas, pinturas, huellas de viviendas.',
      },
    },
    {
      id: 'quiz-plantes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque région à une plante qui y a été domestiquée.',
        es: 'Une cada región con una planta que se domesticó allí.',
      },
      pairs: [
        {
          id: 'proche-orient',
          left: { fr: 'Proche-Orient', es: 'Cercano Oriente' },
          right: { fr: 'le blé', es: 'el trigo' },
        },
        {
          id: 'mesoamerique',
          left: { fr: 'Mésoamérique', es: 'Mesoamérica' },
          right: { fr: 'le maïs', es: 'el maíz' },
        },
        {
          id: 'chine',
          left: { fr: 'Chine', es: 'China' },
          right: { fr: 'le riz', es: 'el arroz' },
        },
      ],
      explanation: {
        fr: 'Le blé vient du Proche-Orient, le maïs de Mésoamérique, le riz de Chine. L’agriculture a été inventée plusieurs fois.',
        es: 'El trigo viene del Cercano Oriente, el maíz de Mesoamérica y el arroz de China. La agricultura se inventó varias veces.',
      },
    },
  ],
  flashcards: [
    {
      id: 'prehistoire',
      front: {
        fr: 'Qu’est-ce que la Préhistoire ?',
        es: '¿Qué es la Prehistoria?',
      },
      back: {
        fr: 'La période d’avant l’écriture.',
        es: 'El periodo anterior a la escritura.',
      },
    },
    {
      id: 'sapiens',
      front: {
        fr: 'Où et quand apparaît Homo sapiens ?',
        es: '¿Dónde y cuándo aparece Homo sapiens?',
      },
      back: {
        fr: 'En Afrique, il y a environ 300 000 ans.',
        es: 'En África, hace unos 300 000 años.',
      },
    },
    {
      id: 'nomade',
      front: {
        fr: 'Que veut dire « nomade » ?',
        es: '¿Qué quiere decir «nomade» (nómada)?',
      },
      back: {
        fr: 'Qui se déplace et n’habite pas toute l’année au même endroit.',
        es: 'Que se desplaza y no vive todo el año en el mismo lugar.',
      },
    },
    {
      id: 'grottes',
      front: {
        fr: 'Cite deux grottes ornées du Paléolithique et leur âge.',
        es: 'Nombra dos cuevas pintadas del Paleolítico y su edad.',
      },
      back: {
        fr: 'Chauvet, environ 36 000 ans, et Lascaux, environ 20 000 ans.',
        es: 'Chauvet, unos 36 000 años, y Lascaux, unos 20 000 años.',
      },
    },
    {
      id: 'debut-neolithique',
      front: {
        fr: 'Où et quand commence le Néolithique ?',
        es: '¿Dónde y cuándo empieza el Neolítico?',
      },
      back: {
        fr: 'Au Proche-Orient, vers 10 000 avant J.-C.',
        es: 'En el Cercano Oriente, hacia 10 000 a. C.',
      },
    },
    {
      id: 'changements',
      front: {
        fr: 'Quels sont les trois grands changements du Néolithique ?',
        es: '¿Cuáles son los tres grandes cambios del Neolítico?',
      },
      back: {
        fr: 'L’agriculture, l’élevage et la vie en village.',
        es: 'La agricultura, la ganadería y la vida en aldeas.',
      },
    },
    {
      id: 'conversion',
      front: {
        fr: 'Il y a 12 000 ans, c’est vers quelle date avant J.-C. ?',
        es: 'Hace 12 000 años, ¿hacia qué fecha antes de Cristo es?',
      },
      back: {
        fr: 'Vers 10 000 avant J.-C.',
        es: 'Hacia 10 000 a. C.',
      },
    },
    {
      id: 'mais',
      front: {
        fr: 'Quelle plante a été domestiquée en Mésoamérique ?',
        es: '¿Qué planta se domesticó en Mesoamérica?',
      },
      back: {
        fr: 'Le maïs, il y a environ 9 000 ans.',
        es: 'El maíz, hace unos 9 000 años.',
      },
    },
  ],
}
