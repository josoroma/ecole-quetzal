import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_LA_VIE_DES_PLANTES: Lesson = {
  slug: 'la-vie-des-plantes',
  title: {
    fr: 'La vie des plantes : de la graine à la graine',
    es: 'La vida de las plantas: de la semilla a la semilla',
  },
  summary: {
    fr: 'Un haricot sec ne change pas pendant des mois, puis une racine en sort en quelques jours. Tu vas chercher ce qui le réveille, ce qui fait grandir la plante, et comment une fleur devient un fruit.',
    es: 'Un frijol seco no cambia durante meses, y luego le sale una raíz en pocos días. Vas a buscar qué lo despierta, qué hace crecer la planta y cómo una flor se convierte en fruto.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais dire ce dont une graine a besoin pour germer et ce dont une plante verte a besoin pour grandir.',
      es: 'Sé decir lo que necesita una semilla para germinar y lo que necesita una planta verde para crecer.',
    },
    {
      fr: 'Je sais décrire le cycle de vie d’une plante à fleurs, de la graine à la graine.',
      es: 'Sé describir el ciclo de vida de una planta con flores, de la semilla a la semilla.',
    },
    {
      fr: 'Je sais expliquer comment une fleur devient un fruit qui contient des graines.',
      es: 'Sé explicar cómo una flor se convierte en un fruto que contiene semillas.',
    },
    {
      fr: 'Je sais préparer une expérience juste : une seule chose change, et il y a un témoin.',
      es: 'Sé preparar un experimento justo: solo cambia una cosa, y hay un testigo.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'graine',
      title: {
        fr: 'Regarder dans une graine',
        es: 'Mirar dentro de una semilla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un haricot sec peut rester des mois dans un bocal sans changer. Est-il vivant ? Pour le savoir, il faut regarder dedans.\n\nFais tremper un haricot dans l’eau pendant une nuit. Le lendemain, il a gonflé et sa peau s’enlève toute seule. Sépare doucement ses deux moitiés.',
            es: 'Un frijol seco puede quedarse meses en un frasco sin cambiar. ¿Está vivo? Para saberlo, hay que mirar adentro.\n\nPon un frijol en remojo durante una noche. Al día siguiente está hinchado y la piel se le quita sola. Separa con cuidado sus dos mitades.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Ce qu’on trouve dans un haricot',
            es: 'Lo que se encuentra en un frijol',
          },
          steps: [
            {
              text: {
                fr: '**La peau** protège la graine. Les scientifiques l’appellent le tégument.',
                es: '**La piel** protege la semilla. Los científicos la llaman tegumento.',
              },
            },
            {
              text: {
                fr: '**Les deux moitiés** sont des réserves de nourriture. On les appelle les cotylédons.',
                es: '**Las dos mitades** son reservas de alimento. Se llaman cotiledones.',
              },
            },
            {
              text: {
                fr: 'Entre les deux, une toute petite plante est déjà là : le **germe**. À la loupe, on voit une future racine et deux feuilles minuscules, pliées.',
                es: 'Entre las dos ya hay una planta muy pequeña: el **germen**. Con una lupa se ve una futura raíz y dos hojas diminutas, dobladas.',
              },
              visual: {
                kind: 'picture',
                glyph: '🫘',
                label: { fr: 'haricots secs', es: 'frijoles secos' },
              },
            },
            {
              text: {
                fr: 'Une graine est donc une plante en attente, avec ses provisions.',
                es: 'Una semilla es entonces una planta en espera, con sus provisiones.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une graine sèche est vivante',
            es: 'Una semilla seca está viva',
          },
          body: {
            fr: 'Une graine sèche respire très peu et ne grandit pas : elle attend. Certaines attendent ainsi plusieurs années.\n\nUne graine cuite, elle, est morte. Un haricot bouilli ne germera jamais, même bien arrosé.',
            es: 'Una semilla seca respira muy poco y no crece: espera. Algunas esperan así varios años.\n\nUna semilla cocida, en cambio, está muerta. Un frijol hervido nunca va a germinar, aunque se riegue bien.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-reserves',
            kind: 'choice',
            prompt: {
              fr: 'À quoi servent les deux grosses moitiés du haricot ?',
              es: '¿Para qué sirven las dos mitades grandes del frijol?',
            },
            options: [
              {
                id: 'reserves',
                text: {
                  fr: 'Ce sont des réserves de nourriture pour la jeune plante.',
                  es: 'Son reservas de alimento para la planta joven.',
                },
              },
              {
                id: 'pluie',
                text: {
                  fr: 'Elles protègent la graine de la pluie.',
                  es: 'Protegen la semilla de la lluvia.',
                },
              },
              {
                id: 'graines',
                text: {
                  fr: 'Elles deviendront deux nouvelles graines.',
                  es: 'Se convertirán en dos semillas nuevas.',
                },
              },
            ],
            answer: 'reserves',
            hint: {
              fr: 'Le germe est minuscule et n’a pas encore de feuilles vertes. De quoi va-t-il vivre ?',
              es: 'El germen es diminuto y todavía no tiene hojas verdes. ¿De qué va a vivir?',
            },
            explanation: {
              fr: 'Les deux moitiés sont des réserves. Le germe s’en nourrit pendant les premiers jours, avant d’avoir des feuilles vertes. La protection, c’est le rôle de la peau.',
              es: 'Las dos mitades son reservas. El germen se alimenta de ellas durante los primeros días, antes de tener hojas verdes. La protección es la función de la piel.',
            },
          },
        },
      ],
    },
    {
      id: 'germer',
      title: {
        fr: 'Chercher ce qui fait germer une graine',
        es: 'Buscar lo que hace germinar una semilla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand la graine se réveille, la racine sort la première. Puis une tige se dresse et les premières feuilles s’ouvrent. C’est la **germination**.\n\nQu’est-ce qui la déclenche ? L’eau, la lumière, la terre, la chaleur ? Pour le savoir, on teste une seule idée à la fois.',
            es: 'Cuando la semilla se despierta, la raíz sale primero. Luego un tallo se levanta y las primeras hojas se abren. Es la **germinación** (*germination*).\n\n¿Qué la pone en marcha? ¿El agua, la luz, la tierra, el calor? Para saberlo, se prueba una sola idea a la vez.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Une expérience juste', es: 'Un experimento justo' },
          body: {
            fr: 'On prépare deux pots pareils en tout, sauf pour **une seule chose** : celle qu’on veut tester. Le pot où rien ne manque s’appelle le **témoin**. Si les résultats sont différents, on sait d’où vient la différence.',
            es: 'Se preparan dos recipientes iguales en todo, menos en **una sola cosa**: la que se quiere probar. El recipiente al que no le falta nada se llama **testigo** (*témoin*). Si los resultados son diferentes, se sabe de dónde viene la diferencia.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Ton expérience : des haricots sur du coton',
            es: 'Tu experimento: frijoles sobre algodón',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Une graine a-t-elle besoin d’eau pour germer ?',
                es: '**La pregunta.** ¿Una semilla necesita agua para germinar?',
              },
            },
            {
              text: {
                fr: '**Ta prévision.** Écris : « Je pense que…, parce que… ».',
                es: '**Tu predicción.** Escribe: «Creo que…, porque…».',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Deux pots de yaourt vides, du coton, huit haricots secs, de l’eau.',
                es: '**El material.** Dos vasitos de yogur vacíos, algodón, ocho frijoles secos, agua.',
              },
            },
            {
              text: {
                fr: '**Le montage.** Mets du coton et quatre haricots dans chaque pot. Pot A, le témoin : mouille le coton et garde-le humide. Pot B : laisse le coton sec. Pose les deux pots au même endroit.',
                es: '**El montaje.** Pon algodón y cuatro frijoles en cada vasito. Vasito A, el testigo: moja el algodón y mantenlo húmedo. Vasito B: deja el algodón seco. Pon los dos vasitos en el mismo lugar.',
              },
            },
            {
              text: {
                fr: '**L’observation.** Chaque jour à la même heure, note ce que tu vois. La graine a-t-elle gonflé ? Une racine est-elle sortie ? Mesure-la en millimètres.',
                es: '**La observación.** Cada día a la misma hora, anota lo que ves. ¿La semilla se hinchó? ¿Le salió una raíz? Mídela en milímetros.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Au bout d’une semaine, compare A et B, puis relis ta prévision.',
                es: '**La conclusión.** Al cabo de una semana, compara A y B, y vuelve a leer tu predicción.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Pourquoi quatre haricots par pot',
            es: 'Por qué cuatro frijoles por vasito',
          },
          body: {
            fr: 'Une graine peut être abîmée sans que cela se voie. Avec quatre graines, un accident ne fausse pas le résultat. Garde le coton humide sans le noyer : la graine a aussi besoin d’air.',
            es: 'Una semilla puede estar dañada sin que se note. Con cuatro semillas, un accidente no cambia el resultado. Mantén el algodón húmedo sin inundarlo: la semilla también necesita aire.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'On continue avec deux pots de plus',
            es: 'Se continúa con dos vasitos más',
          },
          headers: [
            { fr: 'Pot', es: 'Vasito' },
            { fr: 'Eau', es: 'Agua' },
            { fr: 'Lumière', es: 'Luz' },
            { fr: 'Température', es: 'Temperatura' },
            { fr: 'Résultat', es: 'Resultado' },
          ],
          rows: [
            [
              { fr: 'A (témoin)', es: 'A (testigo)' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'douce', es: 'templada' },
              { fr: 'germe', es: 'germina' },
            ],
            [
              'B',
              { fr: 'non', es: 'no' },
              { fr: 'oui', es: 'sí' },
              { fr: 'douce', es: 'templada' },
              { fr: 'ne germe pas', es: 'no germina' },
            ],
            [
              { fr: 'C (placard)', es: 'C (armario)' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
              { fr: 'douce', es: 'templada' },
              { fr: 'germe', es: 'germina' },
            ],
            [
              { fr: 'D (réfrigérateur)', es: 'D (refrigerador)' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
              { fr: 'froide', es: 'fría' },
              { fr: 'ne germe pas', es: 'no germina' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Entre A et B, seule l’eau change : sans eau, la graine ne germe pas. Entre A et C, seule la lumière change : la graine germe quand même.\n\nPour D, regarde bien. Le réfrigérateur est froid, mais il est aussi sombre. On le compare donc à C, sombre lui aussi : seule la température change. Au froid, le haricot ne germe pas. Chaque espèce a ses températures : certaines graines germent au frais, d’autres seulement au chaud.',
            es: 'Entre A y B solo cambia el agua: sin agua, la semilla no germina. Entre A y C solo cambia la luz: la semilla germina igual.\n\nPara D, mira bien. El refrigerador es frío, pero también es oscuro. Se compara entonces con C, que también está a oscuras: solo cambia la temperatura. En el frío, el frijol no germina. Cada especie tiene sus temperaturas: algunas semillas germinan con el fresco y otras solo con el calor.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ni terre ni lumière pour germer',
            es: 'Ni tierra ni luz para germinar',
          },
          body: {
            fr: 'Tes haricots germent sur du coton, et même dans un placard. Pour germer, le haricot n’a besoin ni de terre ni de lumière : il vit sur ses réserves. Il lui faut de l’**eau**, de l’**air** et une **température douce**.',
            es: 'Tus frijoles germinan sobre algodón, y hasta dentro de un armario. Para germinar, el frijol no necesita ni tierra ni luz: vive de sus reservas. Le hacen falta **agua**, **aire** y una **temperatura templada**.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-experience',
            kind: 'choice',
            prompt: {
              fr: 'Tu veux savoir si la lumière est nécessaire pour germer. Quels pots compares-tu ?',
              es: 'Quieres saber si la luz es necesaria para germinar. ¿Qué vasitos comparas?',
            },
            options: [
              {
                id: 'juste',
                text: {
                  fr: 'Deux pots arrosés, posés côte à côte, l’un découvert et l’autre sous une boîte.',
                  es: 'Dos vasitos regados, puestos uno al lado del otro, uno descubierto y el otro bajo una caja.',
                },
              },
              {
                id: 'deux',
                text: {
                  fr: 'Un pot arrosé à la lumière et un pot sec dans un placard.',
                  es: 'Un vasito regado a la luz y un vasito seco en un armario.',
                },
              },
              {
                id: 'frigo',
                text: {
                  fr: 'Un pot arrosé à la lumière et un pot arrosé au réfrigérateur.',
                  es: 'Un vasito regado a la luz y un vasito regado en el refrigerador.',
                },
              },
            ],
            answer: 'juste',
            hint: {
              fr: 'Entre les deux pots, combien de choses doivent changer ?',
              es: 'Entre los dos vasitos, ¿cuántas cosas deben cambiar?',
            },
            explanation: {
              fr: 'Sous la boîte, seule la lumière manque : l’expérience est juste. Dans les deux autres propositions, deux choses changent en même temps, la lumière et l’eau, ou la lumière et la température.',
              es: 'Bajo la caja solo falta la luz: el experimento es justo. En las otras dos propuestas cambian dos cosas al mismo tiempo, la luz y el agua, o la luz y la temperatura.',
            },
          },
        },
      ],
    },
    {
      id: 'grandir',
      title: {
        fr: 'Chercher ce qui fait grandir une plante verte',
        es: 'Buscar lo que hace crecer una planta verde',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au bout de quelques jours, les réserves de la graine sont épuisées. La jeune plante doit fabriquer elle-même sa matière, et ses besoins changent.\n\nLaisse un pot de haricots germés dans un placard et un autre près d’une fenêtre, arrosés de la même façon. Dans le placard, la plante s’allonge vite, reste jaune pâle et molle, puis meurt. Près de la fenêtre, elle est verte et solide.',
            es: 'Al cabo de unos días, las reservas de la semilla se acaban. La planta joven tiene que fabricar ella misma su materia, y sus necesidades cambian.\n\nDeja un vasito de frijoles germinados en un armario y otro cerca de una ventana, regados de la misma manera. En el armario, la planta se alarga rápido, se queda amarilla pálida y blanda, y luego muere. Cerca de la ventana está verde y firme.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'De la **lumière**.',
              es: '**Luz**.',
            },
            {
              fr: 'De l’**eau**.',
              es: '**Agua**.',
            },
            {
              fr: 'Des **sels minéraux**, que la plante prend dans le sol avec l’eau.',
              es: '**Sales minerales** (*sels minéraux*), que la planta toma del suelo con el agua.',
            },
            {
              fr: 'De l’**air**, où elle prend un gaz : le dioxyde de carbone.',
              es: '**Aire**, de donde toma un gas: el dióxido de carbono.',
            },
            {
              fr: 'Une **température** qui lui convient.',
              es: 'Una **temperatura** que le convenga.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Pousser vite dans le noir n’est pas bon signe',
            es: 'Crecer rápido a oscuras no es buena señal',
          },
          body: {
            fr: 'Dans le placard, la tige est plus longue que près de la fenêtre. La plante cherche la lumière en dépensant ses dernières réserves. Sans lumière, elle ne peut pas fabriquer sa matière.\n\nLa terre ne nourrit pas la plante comme un repas. Elle lui donne de l’eau, des sels minéraux et un appui pour ses racines.',
            es: 'En el armario, el tallo es más largo que cerca de la ventana. La planta busca la luz gastando sus últimas reservas. Sin luz, no puede fabricar su materia.\n\nLa tierra no alimenta a la planta como una comida. Le da agua, sales minerales y un apoyo para sus raíces.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Fais pousser une plante',
            es: 'Haz crecer una planta',
          },
          lab: { id: 'plant-growth' },
          caption: {
            fr: 'Avant chaque essai, dis ce que tu prévois. Ensuite, compare avec ce que tu observes.',
            es: 'Antes de cada prueba, di lo que prevés. Después, compara con lo que observas.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Au collège', es: 'En secundaria' },
          body: {
            fr: 'Au collège, tu apprendras le nom de cette fabrication de matière à la lumière : la photosynthèse.',
            es: 'En el *collège* (los cuatro primeros años de secundaria) vas a aprender el nombre de esa fabricación de materia con la luz: la fotosíntesis.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grandir',
            kind: 'multi',
            prompt: {
              fr: 'De quoi une plante verte a-t-elle besoin pour grandir ?',
              es: '¿Qué necesita una planta verde para crecer?',
            },
            options: [
              { id: 'lumiere', text: { fr: 'De lumière', es: 'Luz' } },
              { id: 'eau', text: { fr: 'D’eau', es: 'Agua' } },
              { id: 'noir', text: { fr: 'D’obscurité', es: 'Oscuridad' } },
              {
                id: 'sels',
                text: { fr: 'De sels minéraux', es: 'Sales minerales' },
              },
              {
                id: 'sucre',
                text: {
                  fr: 'De sucre dans l’eau d’arrosage',
                  es: 'Azúcar en el agua de riego',
                },
              },
            ],
            answers: ['lumiere', 'eau', 'sels'],
            hint: {
              fr: 'Pense à la plante de la fenêtre et à celle du placard.',
              es: 'Piensa en la planta de la ventana y en la del armario.',
            },
            explanation: {
              fr: 'Une plante verte a besoin de lumière, d’eau et de sels minéraux, ainsi que d’air. Elle fabrique elle-même sa matière : personne ne doit lui donner de sucre.',
              es: 'Una planta verde necesita luz, agua y sales minerales, además de aire. Fabrica ella misma su materia: nadie tiene que darle azúcar.',
            },
          },
        },
      ],
    },
    {
      id: 'fleur-fruit',
      title: {
        fr: 'Suivre la fleur jusqu’au fruit',
        es: 'Seguir la flor hasta el fruto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une plante adulte fait des fleurs. La fleur est l’organe qui lui sert à se reproduire.\n\nAu centre, le **pistil** contient de minuscules **ovules**. Autour, les **étamines** fabriquent une poudre : le **pollen**. Les pétales colorés et le nectar sucré attirent des animaux.',
            es: 'Una planta adulta hace flores. La flor es el órgano que le sirve para reproducirse.\n\nEn el centro, el **pistilo** (*pistil*) contiene **óvulos** diminutos. Alrededor, los **estambres** (*étamines*) fabrican un polvo: el **polen**. Los pétalos de colores y el néctar dulce atraen animales.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Comment une fleur devient un fruit',
            es: 'Cómo una flor se convierte en fruto',
          },
          steps: [
            {
              text: {
                fr: 'Un animal vient boire le nectar : une abeille, un papillon, un colibri, une chauve-souris. Du pollen se colle sur lui.',
                es: 'Un animal viene a beber el néctar: una abeja, una mariposa, un colibrí, un murciélago. El polen se le pega.',
              },
              visual: {
                kind: 'picture',
                glyph: '🌺',
                label: { fr: 'fleur', es: 'flor' },
              },
            },
            {
              text: {
                fr: 'Il dépose ce pollen sur le pistil d’une autre fleur de la même espèce : c’est la **pollinisation**. Chez le maïs et d’autres plantes, le vent porte le pollen.',
                es: 'Deja ese polen sobre el pistilo de otra flor de la misma especie: es la **polinización** (*pollinisation*). En el maíz y otras plantas, el viento lleva el polen.',
              },
              visual: {
                kind: 'picture',
                glyph: '🐝',
                label: { fr: 'abeille', es: 'abeja' },
              },
            },
            {
              text: {
                fr: 'Le pollen rejoint les ovules. Les pétales fanent et tombent.',
                es: 'El polen llega hasta los óvulos. Los pétalos se marchitan y caen.',
              },
            },
            {
              text: {
                fr: 'Le pistil grossit et devient le **fruit**. Les ovules deviennent les **graines**.',
                es: 'El pistilo engorda y se convierte en el **fruto**. Los óvulos se convierten en las **semillas**.',
              },
              visual: {
                kind: 'picture',
                glyph: '🍊',
                label: { fr: 'fruit', es: 'fruto' },
              },
            },
            {
              text: {
                fr: 'Le fruit protège les graines et les aide à voyager : mangé par un animal, emporté par le vent ou par l’eau.',
                es: 'El fruto protege las semillas y las ayuda a viajar: comido por un animal, llevado por el viento o por el agua.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Fruit ne veut pas dire sucré',
            es: 'Fruto no quiere decir dulce',
          },
          body: {
            fr: 'En sciences, un fruit est ce que devient la fleur, et il contient des graines. La tomate, l’avocat, le concombre, la courge et la gousse de haricot sont des fruits.\n\n« Légume » est un mot de cuisine. La carotte est une racine, la laitue des feuilles.',
            es: 'En ciencias, un fruto (*fruit*) es en lo que se convierte la flor, y contiene semillas. El tomate, el aguacate, el pepino, la calabaza y la vaina de frijol son frutos.\n\n«Verdura» es una palabra de cocina. La zanahoria es una raíz, la lechuga son hojas.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Le caféier', es: 'El cafeto' },
          body: {
            fr: 'Le caféier se couvre de petites fleurs blanches. Chaque fleur peut donner un fruit rouge, la cerise de café. Dedans, il y a le plus souvent deux graines : ce sont les grains de café.',
            es: 'El cafeto se cubre de pequeñas flores blancas. Cada flor puede dar un fruto rojo, la cereza de café. Adentro hay casi siempre dos semillas: son los granos de café.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pistil',
            kind: 'choice',
            prompt: {
              fr: 'Quelle partie de la fleur devient le fruit ?',
              es: '¿Qué parte de la flor se convierte en el fruto?',
            },
            options: [
              { id: 'pistil', text: { fr: 'Le pistil', es: 'El pistilo' } },
              { id: 'petales', text: { fr: 'Les pétales', es: 'Los pétalos' } },
              {
                id: 'etamines',
                text: { fr: 'Les étamines', es: 'Los estambres' },
              },
            ],
            answer: 'pistil',
            hint: {
              fr: 'Cherche la partie qui contient les ovules, les futures graines.',
              es: 'Busca la parte que contiene los óvulos, las futuras semillas.',
            },
            explanation: {
              fr: 'Le pistil contient les ovules. Il grossit et devient le fruit, avec les graines dedans. Les pétales et les étamines fanent et tombent.',
              es: 'El pistilo contiene los óvulos. Engorda y se convierte en el fruto, con las semillas adentro. Los pétalos y los estambres se marchitan y caen.',
            },
          },
        },
      ],
    },
    {
      id: 'cycle',
      title: {
        fr: 'Un cycle qui recommence',
        es: 'Un ciclo que vuelve a empezar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La graine tombe au sol, germe, et tout recommence. C’est le **cycle de vie** de la plante : graine, jeune plante, plante adulte, fleur, fruit, graine.\n\nLe haricot boucle son cycle en quelques mois, puis la plante meurt. Un arbre vit des dizaines d’années. Il refait des fleurs et des fruits de nombreuses fois.',
            es: 'La semilla cae al suelo, germina, y todo vuelve a empezar. Es el **ciclo de vida** (*cycle de vie*) de la planta: semilla, planta joven, planta adulta, flor, fruto, semilla.\n\nEl frijol completa su ciclo en unos meses y luego la planta muere. Un árbol vive decenas de años. Vuelve a dar flores y frutos muchas veces.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux arbres, deux calendriers',
            es: 'Dos árboles, dos calendarios',
          },
          headers: [
            { fr: 'Arbre', es: 'Árbol' },
            { fr: 'Où', es: 'Dónde' },
            { fr: 'Il perd ses feuilles', es: 'Pierde las hojas' },
            { fr: 'Il fleurit', es: 'Florece' },
          ],
          rows: [
            [
              { fr: 'Le pommier', es: 'El manzano' },
              { fr: 'en Europe', es: 'en Europa' },
              {
                fr: 'en automne, avant le froid',
                es: 'en otoño, antes del frío',
              },
              { fr: 'au printemps', es: 'en primavera' },
            ],
            [
              { fr: 'Le cortez amarillo', es: 'El cortez amarillo' },
              {
                fr: 'dans le nord-ouest du Costa Rica',
                es: 'en el noroeste de Costa Rica',
              },
              {
                fr: 'pendant la saison sèche',
                es: 'durante la estación seca',
              },
              {
                fr: 'en pleine saison sèche, tout en jaune',
                es: 'en plena estación seca, todo de amarillo',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Chaque plante suit ses saisons',
            es: 'Cada planta sigue sus estaciones',
          },
          body: {
            fr: 'Le pommier se met au repos quand il fait froid. Le cortez amarillo se met au repos quand l’eau manque. Chacun règle son cycle sur les saisons de l’endroit où il pousse.',
            es: 'El manzano entra en reposo cuando hace frío. El cortez amarillo entra en reposo cuando falta el agua. Cada uno ajusta su ciclo a las estaciones del lugar donde crece.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cycle',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Range les étapes du cycle de vie, en partant de la graine.',
              es: 'Ordena las etapas del ciclo de vida, empezando por la semilla.',
            },
            items: [
              { id: 'graine', text: { fr: 'graine', es: 'semilla' } },
              {
                id: 'jeune',
                text: { fr: 'jeune plante', es: 'planta joven' },
              },
              {
                id: 'adulte',
                text: { fr: 'plante adulte', es: 'planta adulta' },
              },
              { id: 'fleur', text: { fr: 'fleur', es: 'flor' } },
              { id: 'fruit', text: { fr: 'fruit', es: 'fruto' } },
            ],
            hint: {
              fr: 'La fleur vient avant le fruit : c’est elle qui le devient.',
              es: 'La flor va antes que el fruto: es ella la que se convierte en él.',
            },
            explanation: {
              fr: 'La graine germe et donne une jeune plante, qui devient adulte et fleurit. La fleur devient un fruit, qui contient de nouvelles graines.',
              es: 'La semilla germina y da una planta joven, que se vuelve adulta y florece. La flor se convierte en un fruto, que contiene semillas nuevas.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une graine contient une petite plante et des réserves. Elle est **vivante**, en attente.',
      es: 'Una semilla contiene una planta pequeña y reservas. Está **viva**, en espera.',
    },
    {
      fr: 'Pour **germer**, une graine comme le haricot a besoin d’eau, d’air et d’une température douce. Elle n’a besoin ni de terre ni de lumière.',
      es: 'Para **germinar**, una semilla como el frijol necesita agua, aire y una temperatura templada. No necesita ni tierra ni luz.',
    },
    {
      fr: 'Pour **grandir**, une plante verte a besoin de lumière, d’eau, de sels minéraux et d’un gaz de l’air.',
      es: 'Para **crecer**, una planta verde necesita luz, agua, sales minerales y un gas del aire.',
    },
    {
      fr: 'Après la pollinisation, le pistil de la fleur devient le **fruit** et les ovules deviennent les **graines**.',
      es: 'Después de la polinización, el pistilo de la flor se convierte en el **fruto** y los óvulos se convierten en las **semillas**.',
    },
    {
      fr: 'Dans une expérience juste, **une seule chose change** entre le pot testé et le **témoin**.',
      es: 'En un experimento justo, **solo cambia una cosa** entre el recipiente de prueba y el **testigo**.',
    },
  ],
  terms: [
    {
      term: { fr: 'germination', es: 'germination (germinación)' },
      definition: {
        fr: 'Le moment où la graine se réveille : la racine sort, puis la tige et les premières feuilles.',
        es: 'El momento en que la semilla se despierta: sale la raíz, luego el tallo y las primeras hojas.',
      },
    },
    {
      term: { fr: 'témoin', es: 'témoin (testigo)' },
      definition: {
        fr: 'Dans une expérience, le pot où rien ne manque. Il sert à comparer.',
        es: 'En un experimento, el recipiente al que no le falta nada. Sirve para comparar.',
      },
    },
    {
      term: { fr: 'sels minéraux', es: 'sels minéraux (sales minerales)' },
      definition: {
        fr: 'Des éléments du sol, dissous dans l’eau, que la plante prend par ses racines.',
        es: 'Elementos del suelo, disueltos en el agua, que la planta toma por las raíces.',
      },
    },
    {
      term: { fr: 'pollen', es: 'pollen (polen)' },
      definition: {
        fr: 'La poudre fabriquée par les étamines d’une fleur.',
        es: 'El polvo que fabrican los estambres de una flor.',
      },
    },
    {
      term: { fr: 'pistil', es: 'pistil (pistilo)' },
      definition: {
        fr: 'Le centre de la fleur. Il contient les ovules et devient le fruit.',
        es: 'El centro de la flor. Contiene los óvulos y se convierte en el fruto.',
      },
    },
    {
      term: { fr: 'pollinisation', es: 'pollinisation (polinización)' },
      definition: {
        fr: 'Le transport du pollen jusqu’au pistil d’une fleur, par un animal ou par le vent.',
        es: 'El transporte del polen hasta el pistilo de una flor, por un animal o por el viento.',
      },
    },
    {
      term: { fr: 'fruit', es: 'fruit (fruto)' },
      definition: {
        fr: 'Ce que devient la fleur après la pollinisation. Il contient les graines.',
        es: 'En lo que se convierte la flor después de la polinización. Contiene las semillas.',
      },
    },
    {
      term: { fr: 'cycle de vie', es: 'cycle de vie (ciclo de vida)' },
      definition: {
        fr: 'La suite des étapes de la vie d’une plante, de la graine à la graine.',
        es: 'La serie de etapas de la vida de una planta, de la semilla a la semilla.',
      },
    },
  ],
  practice: [
    {
      id: 'parties-graine',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque partie du haricot à ce qu’elle fait.',
        es: 'Une cada parte del frijol con lo que hace.',
      },
      pairs: [
        {
          id: 'peau',
          left: { fr: 'la peau', es: 'la piel' },
          right: { fr: 'protège la graine', es: 'protege la semilla' },
        },
        {
          id: 'moities',
          left: { fr: 'les deux moitiés', es: 'las dos mitades' },
          right: {
            fr: 'nourrissent la jeune plante',
            es: 'alimentan a la planta joven',
          },
        },
        {
          id: 'germe',
          left: { fr: 'le germe', es: 'el germen' },
          right: { fr: 'devient la plante', es: 'se convierte en la planta' },
        },
      ],
      hint: {
        fr: 'Rappelle-toi le haricot trempé : ce qui s’enlève, ce qui est gros, ce qui est minuscule.',
        es: 'Recuerda el frijol remojado: lo que se quita, lo que es grande, lo que es diminuto.',
      },
      explanation: {
        fr: 'La peau protège, les deux moitiés sont les réserves, et le germe est la petite plante qui va grandir.',
        es: 'La piel protege, las dos mitades son las reservas, y el germen es la planta pequeña que va a crecer.',
      },
    },
    {
      id: 'haricot-bouilli',
      kind: 'truefalse',
      prompt: {
        fr: 'Un haricot bouilli peut encore germer si on l’arrose bien.',
        es: 'Un frijol hervido todavía puede germinar si se riega bien.',
      },
      answer: false,
      hint: {
        fr: 'Qu’arrive-t-il à un être vivant qu’on fait bouillir ?',
        es: '¿Qué le pasa a un ser vivo cuando se hierve?',
      },
      explanation: {
        fr: 'Faux. La cuisson tue le germe. Une graine sèche est vivante et attend ; une graine cuite est morte.',
        es: 'Falso. La cocción mata el germen. Una semilla seca está viva y espera; una semilla cocida está muerta.',
      },
    },
    {
      id: 'besoins-germer',
      kind: 'classify',
      prompt: {
        fr: 'Pour faire germer un haricot, qu’est-ce qui est nécessaire ?',
        es: 'Para hacer germinar un frijol, ¿qué es necesario?',
      },
      categories: [
        { id: 'oui', label: { fr: 'Nécessaire', es: 'Necesario' } },
        { id: 'non', label: { fr: 'Pas nécessaire', es: 'No necesario' } },
      ],
      items: [
        { id: 'eau', text: { fr: 'de l’eau', es: 'agua' }, category: 'oui' },
        {
          id: 'lumiere',
          text: { fr: 'de la lumière', es: 'luz' },
          category: 'non',
        },
        {
          id: 'temperature',
          text: { fr: 'une température douce', es: 'una temperatura templada' },
          category: 'oui',
        },
        {
          id: 'terre',
          text: { fr: 'de la terre', es: 'tierra' },
          category: 'non',
        },
        { id: 'air', text: { fr: 'de l’air', es: 'aire' }, category: 'oui' },
        {
          id: 'engrais',
          text: { fr: 'de l’engrais', es: 'abono' },
          category: 'non',
        },
      ],
      hint: {
        fr: 'Rappelle-toi où les haricots ont germé : sur du coton, et même dans un placard.',
        es: 'Recuerda dónde germinaron los frijoles: sobre algodón, y hasta dentro de un armario.',
      },
      explanation: {
        fr: 'Il faut de l’eau, de l’air et une température douce. La graine germe sans lumière, sans terre et sans engrais : elle vit sur ses réserves.',
        es: 'Hacen falta agua, aire y una temperatura templada. La semilla germina sin luz, sin tierra y sin abono: vive de sus reservas.',
      },
    },
    {
      id: 'ordre-germination',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes de la germination.',
        es: 'Ordena las etapas de la germinación.',
      },
      items: [
        {
          id: 'gonfle',
          text: {
            fr: 'La graine se gorge d’eau et gonfle.',
            es: 'La semilla se llena de agua y se hincha.',
          },
        },
        {
          id: 'racine',
          text: { fr: 'La racine sort.', es: 'Sale la raíz.' },
        },
        {
          id: 'tige',
          text: { fr: 'La tige se dresse.', es: 'El tallo se levanta.' },
        },
        {
          id: 'feuilles',
          text: {
            fr: 'Les premières feuilles s’ouvrent et verdissent.',
            es: 'Las primeras hojas se abren y se ponen verdes.',
          },
        },
      ],
      hint: {
        fr: 'La plante cherche d’abord l’eau, ensuite la lumière.',
        es: 'La planta busca primero el agua y después la luz.',
      },
      explanation: {
        fr: 'La graine gonfle, la racine sort la première, puis la tige se dresse et les feuilles s’ouvrent.',
        es: 'La semilla se hincha, la raíz sale primero, luego el tallo se levanta y las hojas se abren.',
      },
    },
    {
      id: 'role-temoin',
      kind: 'choice',
      prompt: {
        fr: 'Dans une expérience, à quoi sert le pot témoin ?',
        es: 'En un experimento, ¿para qué sirve el recipiente testigo?',
      },
      options: [
        {
          id: 'comparer',
          text: {
            fr: 'À comparer : rien ne lui manque, il montre ce qui se passe d’habitude.',
            es: 'Para comparar: no le falta nada y muestra lo que pasa normalmente.',
          },
        },
        {
          id: 'secours',
          text: {
            fr: 'À remplacer un pot qui se casse.',
            es: 'Para reemplazar un recipiente que se rompe.',
          },
        },
        {
          id: 'beau',
          text: {
            fr: 'À obtenir les plus belles plantes.',
            es: 'Para obtener las plantas más bonitas.',
          },
        },
      ],
      answer: 'comparer',
      hint: {
        fr: 'Sans lui, à quoi comparerais-tu le pot sans eau ?',
        es: 'Sin él, ¿con qué compararías el recipiente sin agua?',
      },
      explanation: {
        fr: 'Le témoin reçoit tout. En le comparant au pot testé, on voit l’effet de la seule chose qui change.',
        es: 'El testigo recibe todo. Al compararlo con el recipiente de prueba, se ve el efecto de la única cosa que cambia.',
      },
    },
    {
      id: 'texte-fleur',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bons mots.',
        es: 'Completa con las palabras correctas.',
      },
      text: {
        fr: 'Les étamines fabriquent le {1}. Une abeille le dépose sur le {2} d’une autre fleur. Il devient alors le {3}, qui contient les {4}.',
        es: 'Los estambres fabrican el {1}. Una abeja lo deja sobre el {2} de otra flor. Este se convierte entonces en el {3}, que contiene las {4}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'pollen', es: 'polen' },
            { fr: 'nectar', es: 'néctar' },
            { fr: 'fruit', es: 'fruto' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'pétale', es: 'pétalo' },
            { fr: 'pistil', es: 'pistilo' },
            { fr: 'sol', es: 'suelo' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'pétale', es: 'pétalo' },
            { fr: 'pollen', es: 'polen' },
            { fr: 'fruit', es: 'fruto' },
          ],
          answer: 2,
        },
        {
          id: '4',
          options: [
            { fr: 'graines', es: 'semillas' },
            { fr: 'feuilles', es: 'hojas' },
            { fr: 'racines', es: 'raíces' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Suis le trajet de la poudre : d’où elle part, où elle arrive, ce qui se transforme.',
        es: 'Sigue el camino del polvo: de dónde sale, adónde llega, lo que se transforma.',
      },
      explanation: {
        fr: 'Les étamines fabriquent le pollen. Déposé sur le pistil, il permet au pistil de devenir un fruit, qui contient les graines.',
        es: 'Los estambres fabrican el polen. Al quedar sobre el pistilo, permite que el pistilo se convierta en un fruto, que contiene las semillas.',
      },
    },
    {
      id: 'fruits-science',
      kind: 'multi',
      prompt: {
        fr: 'Lesquels sont des fruits pour un scientifique ?',
        es: '¿Cuáles son frutos para un científico?',
      },
      options: [
        { id: 'tomate', text: { fr: 'La tomate', es: 'El tomate' } },
        { id: 'carotte', text: { fr: 'La carotte', es: 'La zanahoria' } },
        { id: 'avocat', text: { fr: 'L’avocat', es: 'El aguacate' } },
        { id: 'laitue', text: { fr: 'La laitue', es: 'La lechuga' } },
        {
          id: 'gousse',
          text: { fr: 'La gousse de haricot', es: 'La vaina de frijol' },
        },
      ],
      answers: ['tomate', 'avocat', 'gousse'],
      hint: {
        fr: 'Un fruit vient d’une fleur et contient des graines. Cherche les graines.',
        es: 'Un fruto viene de una flor y contiene semillas. Busca las semillas.',
      },
      explanation: {
        fr: 'La tomate a des pépins, l’avocat un gros noyau, la gousse ses haricots : ce sont des fruits. La carotte est une racine et la laitue des feuilles.',
        es: 'El tomate tiene semillitas, el aguacate una semilla grande, la vaina sus frijoles: son frutos. La zanahoria es una raíz y la lechuga son hojas.',
      },
    },
    {
      id: 'mesure-racine',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Lundi, la racine d’un haricot mesure 4 mm. Elle s’allonge de 3 mm par jour. Combien mesure-t-elle vendredi ?',
        es: 'El lunes, la raíz de un frijol mide 4 mm. Se alarga 3 mm por día. ¿Cuánto mide el viernes?',
      },
      answers: ['16'],
      suffix: 'mm',
      hint: {
        fr: 'Compte les jours qui passent entre lundi et vendredi.',
        es: 'Cuenta los días que pasan entre el lunes y el viernes.',
      },
      explanation: {
        fr: 'De lundi à vendredi, 4 jours passent. 4 × 3 = 12 mm de plus, et 4 + 12 = 16 mm.',
        es: 'Del lunes al viernes pasan 4 días. 4 × 3 = 12 mm más, y 4 + 12 = 16 mm.',
      },
    },
    {
      id: 'placard-tomas',
      kind: 'choice',
      prompt: {
        fr: 'Tomás a oublié un pot de haricots germés dans un placard pendant dix jours. Il l’a bien arrosé. Les tiges sont très longues, jaunes et molles. Que leur manque-t-il ?',
        es: 'Tomás olvidó un vasito de frijoles germinados en un armario durante diez días. Lo regó bien. Los tallos están muy largos, amarillos y blandos. ¿Qué les falta?',
      },
      options: [
        { id: 'lumiere', text: { fr: 'De la lumière', es: 'Luz' } },
        { id: 'eau', text: { fr: 'De l’eau', es: 'Agua' } },
        {
          id: 'rien',
          text: {
            fr: 'Rien : une longue tige montre une plante en bonne santé.',
            es: 'Nada: un tallo largo muestra una planta sana.',
          },
        },
      ],
      answer: 'lumiere',
      hint: {
        fr: 'Qu’est-ce qu’un placard fermé retire à une plante ?',
        es: '¿Qué le quita un armario cerrado a una planta?',
      },
      explanation: {
        fr: 'Dans le noir, la plante s’allonge pour chercher la lumière et reste jaune. Une fois ses réserves finies, elle ne peut plus fabriquer sa matière.',
        es: 'A oscuras, la planta se alarga para buscar la luz y se queda amarilla. Cuando se le acaban las reservas, ya no puede fabricar su materia.',
      },
    },
    {
      id: 'engrais-ines',
      kind: 'choice',
      prompt: {
        fr: 'Inès veut savoir si l’engrais aide ses plants de tomate. Elle en met dans le pot A, posé au soleil, et n’en met pas dans le pot B, posé à l’ombre. Le pot A pousse mieux. Que peut-elle conclure ?',
        es: 'Inès quiere saber si el abono ayuda a sus plantas de tomate. Le pone abono a la maceta A, colocada al sol, y no le pone a la maceta B, colocada a la sombra. La maceta A crece mejor. ¿Qué puede concluir?',
      },
      options: [
        {
          id: 'rien',
          text: {
            fr: 'Rien de sûr : deux choses changent, l’engrais et la lumière.',
            es: 'Nada seguro: cambian dos cosas, el abono y la luz.',
          },
        },
        {
          id: 'engrais',
          text: {
            fr: 'L’engrais fait mieux pousser les tomates.',
            es: 'El abono hace crecer mejor los tomates.',
          },
        },
        {
          id: 'ombre',
          text: {
            fr: 'L’ombre empêche l’engrais d’agir.',
            es: 'La sombra impide que el abono actúe.',
          },
        },
      ],
      answer: 'rien',
      hint: {
        fr: 'Compte ce qui diffère entre le pot A et le pot B.',
        es: 'Cuenta lo que es diferente entre la maceta A y la maceta B.',
      },
      explanation: {
        fr: 'Le pot A a reçu de l’engrais et du soleil. On ne sait pas lequel des deux explique la différence. Pour une expérience juste, les deux pots doivent être au même endroit.',
        es: 'La maceta A recibió abono y sol. No se sabe cuál de los dos explica la diferencia. Para un experimento justo, las dos macetas deben estar en el mismo lugar.',
      },
    },
    {
      id: 'filet-pommier',
      kind: 'choice',
      prompt: {
        fr: 'Au printemps, on enferme une branche de pommier en fleurs dans un filet très fin : les insectes ne passent plus. En automne, cette branche porte très peu de pommes. Pourquoi ?',
        es: 'En primavera se encierra una rama de manzano en flor dentro de una malla muy fina: los insectos ya no pasan. En otoño, esa rama tiene muy pocas manzanas. ¿Por qué?',
      },
      options: [
        {
          id: 'pollen',
          text: {
            fr: 'Les fleurs n’ont presque pas reçu de pollen : sans pollinisation, pas de fruit.',
            es: 'Las flores casi no recibieron polen: sin polinización, no hay fruto.',
          },
        },
        {
          id: 'manger',
          text: {
            fr: 'Les insectes apportent d’habitude de la nourriture aux fleurs.',
            es: 'Los insectos normalmente les llevan alimento a las flores.',
          },
        },
        {
          id: 'hasard',
          text: {
            fr: 'C’est un hasard : les insectes ne servent à rien pour les pommes.',
            es: 'Es una casualidad: los insectos no sirven para nada con las manzanas.',
          },
        },
      ],
      answer: 'pollen',
      hint: {
        fr: 'Que transportent les insectes d’une fleur à l’autre ?',
        es: '¿Qué transportan los insectos de una flor a otra?',
      },
      explanation: {
        fr: 'Les insectes portent le pollen d’une fleur au pistil d’une autre. Sans eux, peu de fleurs sont pollinisées, et peu de pistils deviennent des pommes.',
        es: 'Los insectos llevan el polen de una flor al pistilo de otra. Sin ellos, pocas flores son polinizadas, y pocos pistilos se convierten en manzanas.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-germer',
      kind: 'multi',
      prompt: {
        fr: 'De quoi un haricot a-t-il besoin pour germer ?',
        es: '¿Qué necesita un frijol para germinar?',
      },
      options: [
        { id: 'eau', text: { fr: 'D’eau', es: 'Agua' } },
        { id: 'lumiere', text: { fr: 'De lumière', es: 'Luz' } },
        {
          id: 'temperature',
          text: {
            fr: 'D’une température douce',
            es: 'Una temperatura templada',
          },
        },
        { id: 'terre', text: { fr: 'De terre', es: 'Tierra' } },
      ],
      answers: ['eau', 'temperature'],
      explanation: {
        fr: 'Le haricot germe sur du coton humide, même dans le noir, s’il ne fait pas froid. La lumière et la terre ne sont pas nécessaires pour germer.',
        es: 'El frijol germina sobre algodón húmedo, incluso a oscuras, si no hace frío. La luz y la tierra no son necesarias para germinar.',
      },
    },
    {
      id: 'quiz-reserves',
      kind: 'choice',
      prompt: {
        fr: 'De quoi vit la jeune plante pendant les premiers jours de la germination ?',
        es: '¿De qué vive la planta joven durante los primeros días de la germinación?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Des réserves de la graine',
            es: 'De las reservas de la semilla',
          },
        },
        {
          id: 'b',
          text: { fr: 'De la terre', es: 'De la tierra' },
        },
        {
          id: 'c',
          text: { fr: 'De la lumière', es: 'De la luz' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'La graine contient des réserves dans ses deux moitiés. C’est pour cela qu’elle peut germer sans terre et sans lumière.',
        es: 'La semilla contiene reservas en sus dos mitades. Por eso puede germinar sin tierra y sin luz.',
      },
    },
    {
      id: 'quiz-noir',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi une plante verte finit-elle par mourir dans le noir, même bien arrosée ?',
        es: '¿Por qué una planta verde termina muriendo a oscuras, aunque se riegue bien?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Elle a trop froid.', es: 'Tiene demasiado frío.' },
        },
        {
          id: 'b',
          text: {
            fr: 'Sans lumière, elle ne peut pas fabriquer sa matière.',
            es: 'Sin luz, no puede fabricar su materia.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Elle ne voit plus où pousser.',
            es: 'Ya no ve hacia dónde crecer.',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Une plante verte fabrique sa matière grâce à la lumière. Dans le noir, elle dépense ses réserves, puis elle meurt.',
        es: 'Una planta verde fabrica su materia gracias a la luz. A oscuras gasta sus reservas y luego muere.',
      },
    },
    {
      id: 'quiz-fleur-fruit',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes, de la fleur aux nouvelles graines.',
        es: 'Ordena las etapas, de la flor a las semillas nuevas.',
      },
      items: [
        {
          id: 'pollen',
          text: {
            fr: 'Un insecte dépose du pollen sur le pistil.',
            es: 'Un insecto deja polen sobre el pistilo.',
          },
        },
        {
          id: 'petales',
          text: {
            fr: 'Les pétales fanent et tombent.',
            es: 'Los pétalos se marchitan y caen.',
          },
        },
        {
          id: 'fruit',
          text: {
            fr: 'Le pistil grossit et devient un fruit.',
            es: 'El pistilo engorda y se convierte en un fruto.',
          },
        },
        {
          id: 'graines',
          text: {
            fr: 'Le fruit mûr laisse partir ses graines.',
            es: 'El fruto maduro deja salir sus semillas.',
          },
        },
      ],
      explanation: {
        fr: 'La pollinisation vient d’abord. Les pétales tombent, le pistil devient un fruit, puis le fruit mûr libère les graines.',
        es: 'Primero viene la polinización. Los pétalos caen, el pistilo se convierte en un fruto y luego el fruto maduro libera las semillas.',
      },
    },
    {
      id: 'quiz-fruit',
      kind: 'choice',
      prompt: {
        fr: 'Pour un scientifique, qu’est-ce qu’un fruit ?',
        es: 'Para un científico, ¿qué es un fruto?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Une partie sucrée de la plante',
            es: 'Una parte dulce de la planta',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Ce que devient la fleur, avec les graines dedans',
            es: 'En lo que se convierte la flor, con las semillas adentro',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Ce qu’on mange au dessert',
            es: 'Lo que se come de postre',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Un fruit vient d’une fleur et contient des graines. La tomate et le concombre sont des fruits, sans être sucrés.',
        es: 'Un fruto viene de una flor y contiene semillas. El tomate y el pepino son frutos, sin ser dulces.',
      },
    },
    {
      id: 'quiz-experience',
      kind: 'choice',
      prompt: {
        fr: 'Tu veux savoir si l’eau salée gêne la germination. Que compares-tu ?',
        es: 'Quieres saber si el agua salada dificulta la germinación. ¿Qué comparas?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Un pot à l’eau salée au soleil et un pot à l’eau douce dans un placard.',
            es: 'Un vasito con agua salada al sol y un vasito con agua dulce en un armario.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Un seul pot, arrosé à l’eau salée.',
            es: 'Un solo vasito, regado con agua salada.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Deux pots pareils, côte à côte, l’un à l’eau douce, l’autre à l’eau salée.',
            es: 'Dos vasitos iguales, uno al lado del otro, uno con agua dulce y el otro con agua salada.',
          },
        },
      ],
      answer: 'c',
      explanation: {
        fr: 'Une seule chose doit changer : le sel. Le pot à l’eau douce est le témoin. Avec un seul pot, on n’a rien à quoi comparer.',
        es: 'Solo debe cambiar una cosa: la sal. El vasito con agua dulce es el testigo. Con un solo vasito no hay con qué comparar.',
      },
    },
    {
      id: 'quiz-cycle',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le cycle de vie d’une plante à fleurs.',
        es: 'Completa el ciclo de vida de una planta con flores.',
      },
      text: {
        fr: 'graine → {1} → plante adulte → {2} → {3} → graine',
        es: 'semilla → {1} → planta adulta → {2} → {3} → semilla',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'jeune plante', es: 'planta joven' },
            { fr: 'fleur', es: 'flor' },
            { fr: 'fruit', es: 'fruto' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'fruit', es: 'fruto' },
            { fr: 'fleur', es: 'flor' },
            { fr: 'racine', es: 'raíz' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'fleur', es: 'flor' },
            { fr: 'feuille', es: 'hoja' },
            { fr: 'fruit', es: 'fruto' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'La graine donne une jeune plante, qui devient adulte, fleurit, puis donne des fruits. Les fruits contiennent les nouvelles graines.',
        es: 'La semilla da una planta joven, que se vuelve adulta, florece y luego da frutos. Los frutos contienen las semillas nuevas.',
      },
    },
    {
      id: 'quiz-pollen',
      kind: 'truefalse',
      prompt: {
        fr: 'Le pollen peut être transporté par le vent ou par des animaux.',
        es: 'El polen puede ser transportado por el viento o por animales.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Les abeilles, les papillons, les colibris ou les chauves-souris transportent le pollen de nombreuses fleurs. Le vent transporte celui du maïs.',
        es: 'Verdadero. Las abejas, las mariposas, los colibríes o los murciélagos transportan el polen de muchas flores. El viento transporta el del maíz.',
      },
    },
  ],
  flashcards: [
    {
      id: 'graine',
      front: {
        fr: 'Que contient une graine ?',
        es: '¿Qué contiene una semilla?',
      },
      back: {
        fr: 'Une petite plante, le germe, et des réserves de nourriture.',
        es: 'Una planta pequeña, el germen, y reservas de alimento.',
      },
    },
    {
      id: 'germer',
      front: {
        fr: 'De quoi une graine de haricot a-t-elle besoin pour germer ?',
        es: '¿Qué necesita una semilla de frijol para germinar?',
      },
      back: {
        fr: 'D’eau, d’air et d’une température douce. Ni terre ni lumière.',
        es: 'Agua, aire y una temperatura templada. Ni tierra ni luz.',
      },
    },
    {
      id: 'grandir',
      front: {
        fr: 'De quoi une plante verte a-t-elle besoin pour grandir ?',
        es: '¿Qué necesita una planta verde para crecer?',
      },
      back: {
        fr: 'De lumière, d’eau, de sels minéraux et d’un gaz de l’air.',
        es: 'Luz, agua, sales minerales y un gas del aire.',
      },
    },
    {
      id: 'temoin',
      front: {
        fr: 'Qu’est-ce qu’une expérience juste ?',
        es: '¿Qué es un experimento justo?',
      },
      back: {
        fr: 'Une seule chose change entre le pot testé et le témoin.',
        es: 'Solo cambia una cosa entre el recipiente de prueba y el testigo.',
      },
    },
    {
      id: 'pollinisation',
      front: {
        fr: 'Qu’est-ce que la pollinisation ?',
        es: '¿Qué es la polinización?',
      },
      back: {
        fr: 'Le transport du pollen jusqu’au pistil d’une fleur, par un animal ou par le vent.',
        es: 'El transporte del polen hasta el pistilo de una flor, por un animal o por el viento.',
      },
    },
    {
      id: 'fruit',
      front: {
        fr: 'Que devient le pistil après la pollinisation ?',
        es: '¿En qué se convierte el pistilo después de la polinización?',
      },
      back: {
        fr: 'Le fruit. Les ovules deviennent les graines.',
        es: 'En el fruto. Los óvulos se convierten en las semillas.',
      },
    },
    {
      id: 'cycle',
      front: {
        fr: 'Quelles sont les étapes du cycle de vie d’une plante à fleurs ?',
        es: '¿Cuáles son las etapas del ciclo de vida de una planta con flores?',
      },
      back: {
        fr: 'Graine, jeune plante, plante adulte, fleur, fruit, graine.',
        es: 'Semilla, planta joven, planta adulta, flor, fruto, semilla.',
      },
    },
  ],
}
