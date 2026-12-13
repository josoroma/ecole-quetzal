import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_CIRCUITS_ELECTRIQUES: Lesson = {
  slug: 'circuits-electriques',
  title: {
    fr: 'Construire un circuit qui allume une ampoule',
    es: 'Construir un circuito que enciende un bombillo',
  },
  summary: {
    fr: 'Une pile, une ampoule, un fil : encore faut-il les brancher en boucle. Tu vas construire un circuit, tester des matières et apprendre les règles de sécurité.',
    es: 'Una pila, un bombillo, un cable: todavía falta conectarlos en circuito cerrado. Vas a construir un circuito, probar materiales y aprender las reglas de seguridad.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais nommer les éléments d’un circuit simple et dire à quoi sert chacun.',
      es: 'Sé nombrar los elementos de un circuito simple y decir para qué sirve cada uno.',
    },
    {
      fr: 'Je sais expliquer pourquoi l’ampoule ne brille que si la boucle est fermée.',
      es: 'Sé explicar por qué el bombillo solo brilla si el circuito está cerrado.',
    },
    {
      fr: 'Je sais distinguer un conducteur d’un isolant.',
      es: 'Sé distinguir un conductor de un aislante.',
    },
    {
      fr: 'Je sais dire ce qui change quand deux ampoules sont dans la même boucle.',
      es: 'Sé decir qué cambia cuando dos bombillos están en el mismo circuito.',
    },
    {
      fr: 'Je sais énoncer les règles de sécurité électrique.',
      es: 'Sé enunciar las reglas de seguridad eléctrica.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'boucle-fermee',
      title: {
        fr: 'Fermer la boucle pour allumer l’ampoule',
        es: 'Cerrar el circuito para encender el bombillo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ouvre une lampe de poche avec un adulte. Tu y trouves des piles, une ampoule, un interrupteur et des lames de métal qui les relient.\n\nLa **pile** a deux **bornes**, marquées + et −. L’ampoule a deux bornes elle aussi : le plot, tout en dessous, et le culot, la partie en métal sur le côté. L’ampoule brille quand un chemin continu part d’une borne de la pile, traverse l’ampoule et revient à l’autre borne. Ce chemin en boucle est un **circuit électrique**.',
            es: 'Abre una linterna con un adulto. Adentro hay pilas, un bombillo, un interruptor y unas láminas de metal que los conectan.\n\nLa *pile* (**pila**) tiene dos *bornes* (**terminales**), marcados + y −. El bombillo también tiene dos terminales: el contacto de abajo y la rosca de metal del costado. El bombillo brilla cuando un camino continuo sale de un terminal de la pila, atraviesa el bombillo y vuelve al otro terminal. Ese camino cerrado es un *circuit électrique* (**circuito eléctrico**).',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Quand la boucle est complète, le circuit est **fermé** : le courant passe et l’ampoule brille. S’il y a une coupure quelque part, le circuit est **ouvert** : rien ne passe. L’**interrupteur** ouvre ou ferme la boucle sans rien débrancher.',
            es: 'Cuando el camino está completo, el circuito está *fermé* (**cerrado**): la corriente pasa y el bombillo brilla. Si hay un corte en algún punto, el circuito está *ouvert* (**abierto**): no pasa nada. El *interrupteur* (**interruptor**) abre o cierra el circuito sin desconectar nada.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les éléments d’un circuit simple',
            es: 'Los elementos de un circuito simple',
          },
          headers: [
            { fr: 'Élément', es: 'Elemento' },
            { fr: 'Rôle', es: 'Función' },
          ],
          rows: [
            [
              { fr: 'Pile', es: 'Pila' },
              {
                fr: 'Elle fournit l’énergie électrique.',
                es: 'Entrega la energía eléctrica.',
              },
            ],
            [
              { fr: 'Fils', es: 'Cables' },
              {
                fr: 'Ils relient les éléments et laissent passer le courant.',
                es: 'Conectan los elementos y dejan pasar la corriente.',
              },
            ],
            [
              { fr: 'Ampoule', es: 'Bombillo' },
              {
                fr: 'Elle brille quand le courant la traverse.',
                es: 'Brilla cuando la corriente lo atraviesa.',
              },
            ],
            [
              { fr: 'Interrupteur', es: 'Interruptor' },
              {
                fr: 'Il ouvre ou ferme la boucle.',
                es: 'Abre o cierra el circuito.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Fermé veut dire allumé',
            es: 'Cerrado quiere decir encendido',
          },
          body: {
            fr: 'Une porte fermée ne laisse passer personne. Un circuit **fermé**, lui, laisse passer le courant : l’ampoule est allumée.\n\nAutre erreur fréquente : relier une seule borne de la pile à l’ampoule. Sans chemin de retour vers l’autre borne, l’ampoule reste éteinte.',
            es: 'Una puerta cerrada no deja pasar a nadie. Un circuito **cerrado**, en cambio, deja pasar la corriente: el bombillo está encendido.\n\nOtro error frecuente: conectar un solo terminal de la pila al bombillo. Sin camino de regreso al otro terminal, el bombillo sigue apagado.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Ferme le circuit', es: 'Cierra el circuito' },
          lab: { id: 'circuit', mode: 'simple' },
          caption: {
            fr: 'Relie la pile, l’interrupteur et l’ampoule jusqu’à ce que la boucle soit complète.',
            es: 'Conecta la pila, el interruptor y el bombillo hasta que el circuito esté completo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-un-fil',
            kind: 'choice',
            prompt: {
              fr: 'Liam relie la borne + de la pile au plot de l’ampoule avec un fil. Rien d’autre n’est branché. Que fait l’ampoule ?',
              es: 'Liam conecta el terminal + de la pila al contacto de abajo del bombillo con un cable. No hay nada más conectado. ¿Qué hace el bombillo?',
            },
            options: [
              {
                id: 'eteinte',
                text: {
                  fr: 'Elle reste éteinte.',
                  es: 'Sigue apagado.',
                },
              },
              {
                id: 'brille',
                text: {
                  fr: 'Elle brille normalement.',
                  es: 'Brilla normalmente.',
                },
              },
              {
                id: 'faible',
                text: {
                  fr: 'Elle brille faiblement.',
                  es: 'Brilla débilmente.',
                },
              },
            ],
            answer: 'eteinte',
            hint: {
              fr: 'Suis le chemin avec ton doigt : revient-il à la pile ?',
              es: 'Sigue el camino con el dedo: ¿vuelve a la pila?',
            },
            explanation: {
              fr: 'Le chemin part de la borne + et s’arrête à l’ampoule. Il manque le retour du culot vers la borne − : la boucle est ouverte.',
              es: 'El camino sale del terminal + y se detiene en el bombillo. Falta el regreso de la rosca al terminal −: el circuito está abierto.',
            },
          },
        },
      ],
    },
    {
      id: 'premiere-boucle',
      title: {
        fr: 'Allumer une ampoule avec une pile',
        es: 'Encender un bombillo con una pila',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Où faut-il toucher la pile et l’ampoule pour que l’ampoule brille ? Dessine d’abord ton idée, puis teste-la avec un adulte. Cette expérience se fait avec une pile de lampe de poche, jamais avec une prise de courant.',
            es: '¿Dónde hay que tocar la pila y el bombillo para que el bombillo brille? Primero dibuja tu idea y luego pruébala con un adulto. Este experimento se hace con una pila de linterna, nunca con un tomacorriente.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Expérience à la maison : ma première boucle',
            es: 'Experimento en casa: mi primer circuito',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Comment relier la pile et l’ampoule pour qu’elle brille ? Dessine ton montage : c’est ton **hypothèse**.',
                es: '**La pregunta.** ¿Cómo conectar la pila y el bombillo para que brille? Dibuja tu montaje: es tu **hipótesis**.',
              },
            },
            {
              text: {
                fr: '**Le matériel.** La pile et la petite ampoule à filament d’une même lampe de poche, une bande de papier d’aluminium pliée en trois, du ruban adhésif.',
                es: '**El material.** La pila y el bombillo pequeño de filamento de una misma linterna, una tira de papel aluminio doblada en tres y cinta adhesiva.',
              },
            },
            {
              text: {
                fr: '**La sécurité.** Ne relie jamais les deux bornes de la pile avec la bande seule, sans ampoule. C’est un **court-circuit** : la pile et la bande chauffent.',
                es: '**La seguridad.** Nunca conectes los dos terminales de la pila con la tira sola, sin bombillo. Es un **cortocircuito** (*court-circuit*): la pila y la tira se calientan.',
              },
            },
            {
              text: {
                fr: '**Premier essai.** Pose le plot de l’ampoule sur la borne + de la pile, sans rien d’autre. L’ampoule reste éteinte.',
                es: '**Primer intento.** Apoya el contacto de abajo del bombillo en el terminal + de la pila, sin nada más. El bombillo sigue apagado.',
              },
            },
            {
              text: {
                fr: '**Deuxième essai.** Garde le plot sur la borne +. Colle un bout de la bande sur la borne −. Fais toucher l’autre bout au culot de l’ampoule.',
                es: '**Segundo intento.** Deja el contacto de abajo en el terminal +. Pega un extremo de la tira en el terminal −. Haz que el otro extremo toque la rosca del bombillo.',
              },
            },
            {
              text: {
                fr: '**L’observation.** L’ampoule brille. Écarte la bande du culot : elle s’éteint. Tu viens de fabriquer un interrupteur.',
                es: '**La observación.** El bombillo brilla. Separa la tira de la rosca: se apaga. Acabas de fabricar un interruptor.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** L’ampoule brille seulement quand la boucle est fermée : borne +, plot, filament, culot, bande, borne −. Compare avec ton dessin.',
                es: '**La conclusión.** El bombillo brilla solo cuando el circuito está cerrado: terminal +, contacto de abajo, filamento, rosca, tira, terminal −. Compara con tu dibujo.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-role-bande',
            kind: 'choice',
            prompt: {
              fr: 'Dans cette expérience, à quoi sert la bande d’aluminium ?',
              es: 'En este experimento, ¿para qué sirve la tira de aluminio?',
            },
            options: [
              {
                id: 'ferme',
                text: {
                  fr: 'Elle ferme la boucle entre le culot et la borne −.',
                  es: 'Cierra el circuito entre la rosca y el terminal −.',
                },
              },
              {
                id: 'energie',
                text: {
                  fr: 'Elle fournit de l’énergie à l’ampoule.',
                  es: 'Le entrega energía al bombillo.',
                },
              },
              {
                id: 'protege',
                text: {
                  fr: 'Elle protège la pile de la chaleur.',
                  es: 'Protege la pila del calor.',
                },
              },
              {
                id: 'decor',
                text: {
                  fr: 'Elle ne sert à rien : le plot suffit.',
                  es: 'No sirve para nada: basta con el contacto de abajo.',
                },
              },
            ],
            answer: 'ferme',
            hint: {
              fr: 'Rappelle-toi le premier essai, sans la bande.',
              es: 'Recuerda el primer intento, sin la tira.',
            },
            explanation: {
              fr: 'La pile fournit l’énergie. La bande, elle, est un conducteur : elle offre au courant le chemin de retour qui manquait.',
              es: 'La pila entrega la energía. La tira, en cambio, es un conductor: le ofrece a la corriente el camino de regreso que faltaba.',
            },
          },
        },
      ],
    },
    {
      id: 'conducteurs-isolants',
      title: {
        fr: 'Trier les conducteurs et les isolants',
        es: 'Separar los conductores y los aislantes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans ton montage, écarte la bande du culot et glisse un objet dans l’ouverture : une clé, une gomme, une pièce. Si l’ampoule brille, la matière de l’objet laisse passer le courant : c’est un **conducteur**. Si elle reste éteinte, c’est un **isolant**.',
            es: 'En tu montaje, separa la tira de la rosca y mete un objeto en el espacio: una llave, un borrador, una moneda. Si el bombillo brilla, el material del objeto deja pasar la corriente: es un *conducteur* (**conductor**). Si sigue apagado, es un *isolant* (**aislante**).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Résultats du test avec une pile',
            es: 'Resultados de la prueba con una pila',
          },
          headers: [
            { fr: 'Matière', es: 'Material' },
            { fr: 'Objet testé', es: 'Objeto probado' },
            { fr: 'Résultat', es: 'Resultado' },
          ],
          rows: [
            [
              { fr: 'Fer, acier', es: 'Hierro, acero' },
              { fr: 'Clé, clou, cuillère', es: 'Llave, clavo, cuchara' },
              { fr: 'Conducteur', es: 'Conductor' },
            ],
            [
              { fr: 'Cuivre', es: 'Cobre' },
              {
                fr: 'Intérieur d’un fil électrique',
                es: 'Interior de un cable eléctrico',
              },
              { fr: 'Conducteur', es: 'Conductor' },
            ],
            [
              { fr: 'Aluminium', es: 'Aluminio' },
              { fr: 'Papier d’aluminium', es: 'Papel aluminio' },
              { fr: 'Conducteur', es: 'Conductor' },
            ],
            [
              { fr: 'Graphite', es: 'Grafito' },
              { fr: 'Mine de crayon', es: 'Mina de lápiz' },
              { fr: 'Conducteur', es: 'Conductor' },
            ],
            [
              { fr: 'Plastique', es: 'Plástico' },
              { fr: 'Règle, stylo', es: 'Regla, lapicero' },
              { fr: 'Isolant', es: 'Aislante' },
            ],
            [
              { fr: 'Bois sec, papier', es: 'Madera seca, papel' },
              {
                fr: 'Bois du crayon, feuille',
                es: 'Madera del lápiz, hoja',
              },
              { fr: 'Isolant', es: 'Aislante' },
            ],
            [
              { fr: 'Verre', es: 'Vidrio' },
              { fr: 'Bille, verre à boire', es: 'Canica, vaso' },
              { fr: 'Isolant', es: 'Aislante' },
            ],
            [
              { fr: 'Caoutchouc', es: 'Hule' },
              { fr: 'Gomme, élastique', es: 'Borrador, liga' },
              { fr: 'Isolant', es: 'Aislante' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un fil électrique réunit les deux. Au centre, du cuivre conduit le courant. Autour, une gaine en plastique empêche tes doigts de toucher le cuivre.',
            es: 'Un cable eléctrico reúne los dos. En el centro, el cobre conduce la corriente. Alrededor, un forro de plástico impide que tus dedos toquen el cobre.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Teste des objets', es: 'Prueba objetos' },
          lab: { id: 'circuit', mode: 'conducteurs' },
          caption: {
            fr: 'Place chaque objet dans la boucle et regarde si l’ampoule brille.',
            es: 'Coloca cada objeto en el circuito y mira si el bombillo brilla.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'L’eau et ton corps conduisent le courant',
            es: 'El agua y tu cuerpo conducen la corriente',
          },
          body: {
            fr: 'Les métaux sont conducteurs, mais ils ne sont pas les seuls. L’eau du robinet, l’eau salée et le corps humain laissent aussi passer le courant.\n\nAvec une petite pile, ce courant est trop faible pour allumer l’ampoule ou te faire mal. Avec le courant d’une prise, il peut tuer.',
            es: 'Los metales son conductores, pero no son los únicos. El agua de la llave, el agua salada y el cuerpo humano también dejan pasar la corriente.\n\nCon una pila pequeña, esa corriente es demasiado débil para encender el bombillo o hacerte daño. Con la corriente de un tomacorriente, puede matar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-objets-conducteurs',
            kind: 'multi',
            prompt: {
              fr: 'Quels objets, glissés dans la boucle, laissent l’ampoule allumée ?',
              es: '¿Qué objetos, puestos en el circuito, dejan el bombillo encendido?',
            },
            options: [
              {
                id: 'cle',
                text: { fr: 'une clé en métal', es: 'una llave de metal' },
              },
              {
                id: 'regle',
                text: {
                  fr: 'une règle en plastique',
                  es: 'una regla de plástico',
                },
              },
              {
                id: 'cuillere',
                text: {
                  fr: 'une cuillère en acier',
                  es: 'una cuchara de acero',
                },
              },
              {
                id: 'elastique',
                text: { fr: 'un élastique', es: 'una liga de hule' },
              },
              {
                id: 'alu',
                text: {
                  fr: 'du papier d’aluminium',
                  es: 'papel aluminio',
                },
              },
            ],
            answers: ['cle', 'cuillere', 'alu'],
            hint: {
              fr: 'Cherche les objets en métal.',
              es: 'Busca los objetos de metal.',
            },
            explanation: {
              fr: 'La clé, la cuillère et le papier d’aluminium sont en métal : ils conduisent le courant. Le plastique et le caoutchouc sont des isolants.',
              es: 'La llave, la cuchara y el papel aluminio son de metal: conducen la corriente. El plástico y el hule son aislantes.',
            },
          },
        },
      ],
    },
    {
      id: 'deux-ampoules',
      title: {
        fr: 'Brancher deux ampoules dans la même boucle',
        es: 'Conectar dos bombillos en el mismo circuito',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ajoute une deuxième ampoule dans la boucle, à la suite de la première. Le courant traverse l’une, puis l’autre. Les ampoules sont branchées **en série**.\n\nDeux choses changent. Les ampoules brillent moins fort qu’une ampoule seule : le courant doit traverser deux ampoules au lieu d’une, alors il en passe moins. Et si tu en dévisses une, la boucle est ouverte : l’autre s’éteint aussi.',
            es: 'Agrega un segundo bombillo en el circuito, a continuación del primero. La corriente atraviesa uno y luego el otro. Los bombillos están conectados *en série* (**en serie**).\n\nCambian dos cosas. Los bombillos brillan menos que uno solo: la corriente tiene que atravesar dos bombillos en vez de uno, así que pasa menos corriente. Y si desenroscas uno, el circuito queda abierto: el otro también se apaga.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Une ampoule ou deux dans la même boucle',
            es: 'Un bombillo o dos en el mismo circuito',
          },
          headers: [
            { fr: 'Montage', es: 'Montaje' },
            { fr: 'Éclat', es: 'Brillo' },
            {
              fr: 'Si on dévisse une ampoule',
              es: 'Si se desenrosca un bombillo',
            },
          ],
          rows: [
            [
              { fr: 'Une ampoule', es: 'Un bombillo' },
              { fr: 'Normal', es: 'Normal' },
              {
                fr: 'Il n’y a plus de lumière.',
                es: 'Ya no hay luz.',
              },
            ],
            [
              { fr: 'Deux ampoules en série', es: 'Dos bombillos en serie' },
              { fr: 'Plus faible', es: 'Más débil' },
              {
                fr: 'L’autre s’éteint aussi.',
                es: 'El otro también se apaga.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Et les lampes de la maison ?',
            es: '¿Y las lámparas de la casa?',
          },
          body: {
            fr: 'Chez toi, quand une lampe grille, les autres restent allumées. Chacune a sa propre boucle, reliée à la même source : c’est un montage **en dérivation**. Tu l’étudieras au collège. Dans le laboratoire ci-dessous, regarde seulement ce qui arrive quand on dévisse une ampoule.',
            es: 'En tu casa, cuando una lámpara se quema, las otras siguen encendidas. Cada una tiene su propio circuito, conectado a la misma fuente: es un montaje *en dérivation* (**en paralelo**). Lo estudiarás en el *collège* (los cuatro primeros años de secundaria). En el laboratorio de abajo, mira solo lo que pasa cuando se desenrosca un bombillo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Compare deux montages',
            es: 'Compara dos montajes',
          },
          lab: { id: 'circuit', mode: 'serie-derivation' },
          caption: {
            fr: 'Dévisse une ampoule dans chaque montage et observe l’autre.',
            es: 'Desenrosca un bombillo en cada montaje y observa el otro.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-serie-devisser',
            kind: 'choice',
            prompt: {
              fr: 'Deux ampoules sont branchées en série. Tu dévisses la première. Que fait la seconde ?',
              es: 'Dos bombillos están conectados en serie. Desenroscas el primero. ¿Qué hace el segundo?',
            },
            options: [
              {
                id: 'eteint',
                text: { fr: 'Elle s’éteint.', es: 'Se apaga.' },
              },
              {
                id: 'plus-fort',
                text: {
                  fr: 'Elle brille plus fort.',
                  es: 'Brilla más fuerte.',
                },
              },
              {
                id: 'pareil',
                text: {
                  fr: 'Elle brille comme avant.',
                  es: 'Brilla como antes.',
                },
              },
            ],
            answer: 'eteint',
            hint: {
              fr: 'Il n’y a qu’une seule boucle. Que devient-elle sans la première ampoule ?',
              es: 'Hay un solo circuito. ¿Qué le pasa sin el primer bombillo?',
            },
            explanation: {
              fr: 'En série, les deux ampoules sont sur le même chemin. Dévisser l’une ouvre la boucle : le courant ne passe plus nulle part.',
              es: 'En serie, los dos bombillos están en el mismo camino. Desenroscar uno abre el circuito: la corriente ya no pasa por ninguna parte.',
            },
          },
        },
      ],
    },
    {
      id: 'securite',
      title: {
        fr: 'Respecter les règles de sécurité',
        es: 'Respetar las reglas de seguridad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur une pile de lampe de poche, tu lis 1,5 V ou 4,5 V : ce sont des volts. Tu peux la manipuler sans danger. Sur une prise de courant, c’est de 100 V à 240 V selon les pays : des dizaines de fois plus. Ce courant traverse le corps, brûle et peut arrêter le cœur.\n\nLes expériences se font donc avec des piles, jamais avec le **secteur**, c’est-à-dire le courant des prises.',
            es: 'En una pila de linterna lees 1,5 V o 4,5 V: son voltios. Puedes manipularla sin peligro. En un tomacorriente son de 100 V a 240 V según el país: decenas de veces más. Esa corriente atraviesa el cuerpo, quema y puede detener el corazón.\n\nPor eso los experimentos se hacen con pilas, nunca con el *secteur* (la **red eléctrica**, es decir, la corriente de los tomacorrientes).',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Ne fais jamais d’expérience avec une prise de courant. Utilise seulement des piles.',
              es: 'Nunca hagas un experimento con un tomacorriente. Usa solo pilas.',
            },
            {
              fr: 'N’enfonce jamais un objet ni un doigt dans une prise.',
              es: 'Nunca metas un objeto ni un dedo en un tomacorriente.',
            },
            {
              fr: 'Ne touche jamais un appareil branché avec les mains mouillées, et garde-le loin de l’eau.',
              es: 'Nunca toques un aparato conectado con las manos mojadas, y mantenlo lejos del agua.',
            },
            {
              fr: 'Ne touche pas un fil dénudé ou abîmé. Préviens un adulte.',
              es: 'No toques un cable pelado o dañado. Avisa a un adulto.',
            },
            {
              fr: 'Débranche un appareil en tenant la fiche, sans tirer sur le fil.',
              es: 'Desconecta un aparato sujetando el enchufe, sin tirar del cable.',
            },
            {
              fr: 'Après un orage, ne t’approche jamais d’un câble tombé à terre.',
              es: 'Después de una tormenta, nunca te acerques a un cable caído en el suelo.',
            },
            {
              fr: 'Ne relie jamais directement les deux bornes d’une pile : elle chauffe.',
              es: 'Nunca conectes directamente los dos terminales de una pila: se calienta.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Si quelqu’un reçoit une décharge',
            es: 'Si alguien recibe una descarga',
          },
          body: {
            fr: 'Ne touche pas la personne : le courant passerait aussi dans ton corps. Appelle tout de suite un adulte. Il coupera le courant et appellera les secours.',
            es: 'No toques a la persona: la corriente pasaría también por tu cuerpo. Llama enseguida a un adulto. Él cortará la corriente y llamará a emergencias.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fourchette',
            kind: 'choice',
            prompt: {
              fr: 'Ton petit frère veut savoir si une fourchette conduit le courant. Il s’approche d’une prise. Que lui dis-tu ?',
              es: 'Tu hermanito quiere saber si un tenedor conduce la corriente. Se acerca a un tomacorriente. ¿Qué le dices?',
            },
            options: [
              {
                id: 'pile',
                text: {
                  fr: 'Arrête. On teste avec une pile et une ampoule, jamais avec une prise.',
                  es: 'Detente. Se prueba con una pila y un bombillo, nunca con un tomacorriente.',
                },
              },
              {
                id: 'gants',
                text: {
                  fr: 'Mets d’abord des gants de cuisine.',
                  es: 'Ponte primero unos guantes de cocina.',
                },
              },
              {
                id: 'vite',
                text: {
                  fr: 'Fais-le très vite, pour ne pas avoir le temps de te brûler.',
                  es: 'Hazlo muy rápido, para no tener tiempo de quemarte.',
                },
              },
              {
                id: 'bois',
                text: {
                  fr: 'Tiens la fourchette par le milieu.',
                  es: 'Agarra el tenedor por el medio.',
                },
              },
            ],
            answer: 'pile',
            hint: {
              fr: 'Compare les volts d’une pile et ceux d’une prise.',
              es: 'Compara los voltios de una pila con los de un tomacorriente.',
            },
            explanation: {
              fr: 'Une fourchette est en métal : elle conduirait le courant du secteur jusqu’à la main. Aucune précaution ne rend ce geste sûr. On teste avec une pile.',
              es: 'Un tenedor es de metal: llevaría la corriente de la red hasta la mano. Ninguna precaución hace seguro ese gesto. Se prueba con una pila.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'L’ampoule brille quand le circuit est **fermé** : une boucle complète va d’une borne de la pile à l’autre en passant par l’ampoule.',
      es: 'El bombillo brilla cuando el circuito está **cerrado**: un camino completo va de un terminal de la pila al otro pasando por el bombillo.',
    },
    {
      fr: 'L’**interrupteur** ouvre ou ferme la boucle. Circuit ouvert : le courant ne passe pas.',
      es: 'El **interruptor** abre o cierra el circuito. Circuito abierto: la corriente no pasa.',
    },
    {
      fr: 'Les métaux et le graphite sont des **conducteurs**. Le plastique, le verre, le bois sec et le caoutchouc sont des **isolants**.',
      es: 'Los metales y el grafito son **conductores**. El plástico, el vidrio, la madera seca y el hule son **aislantes**.',
    },
    {
      fr: 'Deux ampoules en série brillent moins fort. Si l’une est dévissée, l’autre s’éteint.',
      es: 'Dos bombillos en serie brillan menos. Si se desenrosca uno, el otro se apaga.',
    },
    {
      fr: 'On expérimente avec des piles, **jamais avec une prise** : l’eau et le corps humain conduisent le courant.',
      es: 'Se experimenta con pilas, **nunca con un tomacorriente**: el agua y el cuerpo humano conducen la corriente.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'circuit électrique',
        es: 'circuit électrique (circuito eléctrico)',
      },
      definition: {
        fr: 'Une boucle faite d’une pile, de fils et d’appareils, où le courant peut circuler.',
        es: 'Un camino cerrado hecho de una pila, cables y aparatos, por donde puede circular la corriente.',
      },
    },
    {
      term: { fr: 'borne', es: 'borne (terminal)' },
      definition: {
        fr: 'L’endroit d’une pile ou d’une ampoule où l’on branche un fil. Une pile a une borne + et une borne −.',
        es: 'El punto de una pila o de un bombillo donde se conecta un cable. Una pila tiene un terminal + y un terminal −.',
      },
    },
    {
      term: { fr: 'interrupteur', es: 'interrupteur (interruptor)' },
      definition: {
        fr: 'L’élément qui ouvre ou ferme le circuit.',
        es: 'El elemento que abre o cierra el circuito.',
      },
    },
    {
      term: { fr: 'circuit fermé', es: 'circuit fermé (circuito cerrado)' },
      definition: {
        fr: 'Un circuit dont la boucle est complète : le courant passe.',
        es: 'Un circuito cuyo camino está completo: la corriente pasa.',
      },
    },
    {
      term: { fr: 'circuit ouvert', es: 'circuit ouvert (circuito abierto)' },
      definition: {
        fr: 'Un circuit coupé quelque part : le courant ne passe pas.',
        es: 'Un circuito cortado en algún punto: la corriente no pasa.',
      },
    },
    {
      term: { fr: 'conducteur', es: 'conducteur (conductor)' },
      definition: {
        fr: 'Une matière qui laisse passer le courant, comme le cuivre ou le fer.',
        es: 'Un material que deja pasar la corriente, como el cobre o el hierro.',
      },
    },
    {
      term: { fr: 'isolant', es: 'isolant (aislante)' },
      definition: {
        fr: 'Une matière qui ne laisse pas passer le courant, comme le plastique ou le verre.',
        es: 'Un material que no deja pasar la corriente, como el plástico o el vidrio.',
      },
    },
    {
      term: { fr: 'court-circuit', es: 'court-circuit (cortocircuito)' },
      definition: {
        fr: 'Un fil qui relie directement les deux bornes d’une pile, sans appareil. La pile chauffe et s’use très vite.',
        es: 'Un cable que conecta directamente los dos terminales de una pila, sin ningún aparato. La pila se calienta y se gasta muy rápido.',
      },
    },
  ],
  practice: [
    {
      id: 'relier-elements',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque élément du circuit à son rôle.',
        es: 'Une cada elemento del circuito con su función.',
      },
      pairs: [
        {
          id: 'pile',
          left: { fr: 'la pile', es: 'la pila' },
          right: {
            fr: 'fournit l’énergie électrique',
            es: 'entrega la energía eléctrica',
          },
        },
        {
          id: 'ampoule',
          left: { fr: 'l’ampoule', es: 'el bombillo' },
          right: {
            fr: 'brille quand le courant la traverse',
            es: 'brilla cuando la corriente lo atraviesa',
          },
        },
        {
          id: 'fil',
          left: { fr: 'le fil', es: 'el cable' },
          right: {
            fr: 'relie deux éléments',
            es: 'conecta dos elementos',
          },
        },
        {
          id: 'interrupteur',
          left: { fr: 'l’interrupteur', es: 'el interruptor' },
          right: {
            fr: 'ouvre ou ferme la boucle',
            es: 'abre o cierra el circuito',
          },
        },
      ],
      hint: {
        fr: 'Pense à ce qui manquerait si tu retirais chaque élément.',
        es: 'Piensa en lo que faltaría si quitaras cada elemento.',
      },
      explanation: {
        fr: 'La pile est la source d’énergie, les fils font le chemin, l’ampoule éclaire et l’interrupteur commande le passage du courant.',
        es: 'La pila es la fuente de energía, los cables forman el camino, el bombillo alumbra y el interruptor controla el paso de la corriente.',
      },
    },
    {
      id: 'ferme-ou-ouvert',
      kind: 'choice',
      prompt: {
        fr: 'L’ampoule brille. Comment est le circuit ?',
        es: 'El bombillo brilla. ¿Cómo está el circuito?',
      },
      options: [
        { id: 'ferme', text: { fr: 'Fermé', es: 'Cerrado' } },
        { id: 'ouvert', text: { fr: 'Ouvert', es: 'Abierto' } },
        { id: 'coupe', text: { fr: 'Coupé', es: 'Cortado' } },
      ],
      answer: 'ferme',
      hint: {
        fr: 'Le courant passe seulement si la boucle est complète.',
        es: 'La corriente pasa solo si el camino está completo.',
      },
      explanation: {
        fr: 'Un circuit fermé forme une boucle complète : le courant passe et l’ampoule brille. Ouvert ou coupé, il est interrompu.',
        es: 'Un circuito cerrado forma un camino completo: la corriente pasa y el bombillo brilla. Abierto o cortado, está interrumpido.',
      },
    },
    {
      id: 'une-seule-borne',
      kind: 'truefalse',
      prompt: {
        fr: 'Il suffit de relier une seule borne de la pile à l’ampoule pour qu’elle brille.',
        es: 'Basta con conectar un solo terminal de la pila al bombillo para que brille.',
      },
      answer: false,
      hint: {
        fr: 'Rappelle-toi le premier essai de l’expérience.',
        es: 'Recuerda el primer intento del experimento.',
      },
      explanation: {
        fr: 'Faux. Il faut une boucle : le courant doit pouvoir sortir de l’ampoule et revenir à l’autre borne de la pile.',
        es: 'Falso. Hace falta un camino cerrado: la corriente tiene que poder salir del bombillo y volver al otro terminal de la pila.',
      },
    },
    {
      id: 'classer-matieres',
      kind: 'classify',
      prompt: {
        fr: 'Conducteur ou isolant ?',
        es: '¿Conductor o aislante?',
      },
      categories: [
        { id: 'conducteur', label: { fr: 'Conducteur', es: 'Conductor' } },
        { id: 'isolant', label: { fr: 'Isolant', es: 'Aislante' } },
      ],
      items: [
        {
          id: 'clou',
          text: { fr: 'un clou en fer', es: 'un clavo de hierro' },
          category: 'conducteur',
        },
        {
          id: 'gomme',
          text: { fr: 'une gomme', es: 'un borrador' },
          category: 'isolant',
        },
        {
          id: 'cuivre',
          text: { fr: 'un fil de cuivre', es: 'un alambre de cobre' },
          category: 'conducteur',
        },
        {
          id: 'paille',
          text: {
            fr: 'une paille en plastique',
            es: 'una pajilla de plástico',
          },
          category: 'isolant',
        },
        {
          id: 'mine',
          text: { fr: 'une mine de crayon', es: 'una mina de lápiz' },
          category: 'conducteur',
        },
        {
          id: 'verre',
          text: { fr: 'une bille en verre', es: 'una canica de vidrio' },
          category: 'isolant',
        },
        {
          id: 'piece',
          text: { fr: 'une pièce de monnaie', es: 'una moneda' },
          category: 'conducteur',
        },
        {
          id: 'ficelle',
          text: { fr: 'une ficelle sèche', es: 'un cordel seco' },
          category: 'isolant',
        },
      ],
      hint: {
        fr: 'Les métaux conduisent. Une matière qui n’est pas un métal conduit aussi : celle de la mine de crayon.',
        es: 'Los metales conducen. Un material que no es un metal también conduce: el de la mina de lápiz.',
      },
      explanation: {
        fr: 'Le fer, le cuivre, le métal des pièces et le graphite de la mine conduisent le courant. Le caoutchouc, le plastique, le verre et la ficelle sèche l’arrêtent.',
        es: 'El hierro, el cobre, el metal de las monedas y el grafito de la mina conducen la corriente. El hule, el plástico, el vidrio y el cordel seco la detienen.',
      },
    },
    {
      id: 'fil-electrique',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la description d’un fil électrique.',
        es: 'Completa la descripción de un cable eléctrico.',
      },
      text: {
        fr: 'Au centre du fil, il y a du {1}, qui est un {2}. Autour, la gaine est en {3}, qui est un isolant.',
        es: 'En el centro del cable hay {1}, que es un {2}. Alrededor, el forro es de {3}, que es un aislante.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'cuivre', es: 'cobre' },
            { fr: 'plastique', es: 'plástico' },
            { fr: 'bois', es: 'madera' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'isolant', es: 'aislante' },
            { fr: 'conducteur', es: 'conductor' },
            { fr: 'interrupteur', es: 'interruptor' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'cuivre', es: 'cobre' },
            { fr: 'fer', es: 'hierro' },
            { fr: 'plastique', es: 'plástico' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'L’intérieur doit laisser passer le courant. L’extérieur doit protéger tes doigts.',
        es: 'El interior tiene que dejar pasar la corriente. El exterior tiene que proteger tus dedos.',
      },
      explanation: {
        fr: 'Le cuivre, un métal, conduit le courant. La gaine en plastique l’isole : on peut tenir le fil sans toucher le cuivre.',
        es: 'El cobre, un metal, conduce la corriente. El forro de plástico lo aísla: se puede sostener el cable sin tocar el cobre.',
      },
    },
    {
      id: 'ordre-test',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes pour tester si un objet est conducteur.',
        es: 'Ordena las etapas para probar si un objeto es conductor.',
      },
      items: [
        {
          id: 'construire',
          text: {
            fr: 'Construire un circuit et vérifier que l’ampoule brille.',
            es: 'Construir un circuito y comprobar que el bombillo brilla.',
          },
        },
        {
          id: 'ouvrir',
          text: {
            fr: 'Ouvrir la boucle à un endroit.',
            es: 'Abrir el circuito en un punto.',
          },
        },
        {
          id: 'placer',
          text: {
            fr: 'Placer l’objet dans l’ouverture.',
            es: 'Colocar el objeto en la abertura.',
          },
        },
        {
          id: 'observer',
          text: {
            fr: 'Observer l’ampoule.',
            es: 'Observar el bombillo.',
          },
        },
        {
          id: 'conclure',
          text: {
            fr: 'Conclure : conducteur si elle brille, isolant sinon.',
            es: 'Concluir: conductor si brilla, aislante si no.',
          },
        },
      ],
      hint: {
        fr: 'Il faut d’abord être sûr que le circuit fonctionne sans l’objet.',
        es: 'Primero hay que estar seguro de que el circuito funciona sin el objeto.',
      },
      explanation: {
        fr: 'On vérifie d’abord le circuit. Sinon, une ampoule éteinte pourrait venir d’une pile usée, et pas de l’objet testé.',
        es: 'Primero se comprueba el circuito. Si no, un bombillo apagado podría deberse a una pila gastada y no al objeto probado.',
      },
    },
    {
      id: 'actions-dangereuses',
      kind: 'multi',
      prompt: {
        fr: 'Quelles actions sont dangereuses ?',
        es: '¿Qué acciones son peligrosas?',
      },
      options: [
        {
          id: 'prise',
          text: {
            fr: 'Enfoncer un objet en métal dans une prise',
            es: 'Meter un objeto de metal en un tomacorriente',
          },
        },
        {
          id: 'pile',
          text: {
            fr: 'Allumer une ampoule avec une pile de lampe de poche',
            es: 'Encender un bombillo con una pila de linterna',
          },
        },
        {
          id: 'baignoire',
          text: {
            fr: 'Utiliser un appareil branché au bord d’une baignoire pleine',
            es: 'Usar un aparato conectado al borde de una tina llena',
          },
        },
        {
          id: 'denude',
          text: {
            fr: 'Toucher le fil dénudé d’un appareil branché',
            es: 'Tocar el cable pelado de un aparato conectado',
          },
        },
        {
          id: 'test',
          text: {
            fr: 'Tester une clé avec une pile et une ampoule',
            es: 'Probar una llave con una pila y un bombillo',
          },
        },
      ],
      answers: ['prise', 'baignoire', 'denude'],
      hint: {
        fr: 'Sépare ce qui se fait avec une pile de ce qui touche au courant des prises.',
        es: 'Separa lo que se hace con una pila de lo que tiene que ver con la corriente de los tomacorrientes.',
      },
      explanation: {
        fr: 'Tout ce qui met le corps en contact avec le courant du secteur est dangereux, surtout près de l’eau. Les montages avec une pile de lampe de poche sont sans danger.',
        es: 'Todo lo que pone el cuerpo en contacto con la corriente de la red es peligroso, sobre todo cerca del agua. Los montajes con una pila de linterna no son peligrosos.',
      },
    },
    {
      id: 'eclat-serie',
      kind: 'choice',
      prompt: {
        fr: 'Avec la même pile, comment brillent deux ampoules en série par rapport à une ampoule seule ?',
        es: 'Con la misma pila, ¿cómo brillan dos bombillos en serie comparados con un bombillo solo?',
      },
      options: [
        { id: 'moins', text: { fr: 'Moins fort', es: 'Menos' } },
        { id: 'plus', text: { fr: 'Plus fort', es: 'Más' } },
        { id: 'pareil', text: { fr: 'Pareil', es: 'Igual' } },
      ],
      answer: 'moins',
      hint: {
        fr: 'La pile n’a pas changé, mais il y a deux ampoules à alimenter sur le même chemin.',
        es: 'La pila no cambió, pero hay dos bombillos que alimentar en el mismo camino.',
      },
      explanation: {
        fr: 'Le courant doit traverser deux ampoules au lieu d’une : il en passe moins dans la boucle, et chacune brille moins fort.',
        es: 'La corriente tiene que atravesar dos bombillos en vez de uno: pasa menos corriente por el circuito y cada uno brilla menos.',
      },
    },
    {
      id: 'guirlande',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une guirlande compte 10 ampoules branchées en série, dans une seule boucle. Une ampoule grille. Combien d’ampoules restent allumées ?',
        es: 'Una guirnalda tiene 10 bombillos conectados en serie, en un solo circuito. Un bombillo se quema. ¿Cuántos bombillos quedan encendidos?',
      },
      answers: ['0'],
      hint: {
        fr: 'Une ampoule grillée coupe le chemin, comme une ampoule dévissée.',
        es: 'Un bombillo quemado corta el camino, igual que un bombillo desenroscado.',
      },
      explanation: {
        fr: 'Aucune : 0. L’ampoule grillée ouvre la seule boucle, le courant ne passe plus dans les neuf autres.',
        es: 'Ninguno: 0. El bombillo quemado abre el único circuito y la corriente ya no pasa por los otros nueve.',
      },
    },
    {
      id: 'probleme-panne',
      kind: 'multi',
      prompt: {
        fr: 'Nour a monté un circuit avec une pile, deux fils et une ampoule. L’ampoule reste éteinte. Que doit-elle vérifier ?',
        es: 'Nour armó un circuito con una pila, dos cables y un bombillo. El bombillo sigue apagado. ¿Qué tiene que revisar?',
      },
      options: [
        {
          id: 'contacts',
          text: {
            fr: 'Que chaque fil touche bien une borne',
            es: 'Que cada cable toque bien un terminal',
          },
        },
        {
          id: 'pile',
          text: {
            fr: 'Que la pile n’est pas usée',
            es: 'Que la pila no esté gastada',
          },
        },
        {
          id: 'ampoule',
          text: {
            fr: 'Que l’ampoule n’est pas grillée',
            es: 'Que el bombillo no esté quemado',
          },
        },
        {
          id: 'couleur',
          text: {
            fr: 'Que les deux fils ont la même couleur',
            es: 'Que los dos cables sean del mismo color',
          },
        },
        {
          id: 'sombre',
          text: {
            fr: 'Que la pièce est assez sombre',
            es: 'Que la habitación esté bastante oscura',
          },
        },
      ],
      answers: ['contacts', 'pile', 'ampoule'],
      hint: {
        fr: 'Cherche tout ce qui peut ouvrir la boucle ou priver le circuit d’énergie.',
        es: 'Busca todo lo que puede abrir el circuito o dejarlo sin energía.',
      },
      explanation: {
        fr: 'Un mauvais contact ou une ampoule grillée ouvrent la boucle. Une pile usée ne fournit plus d’énergie. La couleur des fils ne change rien.',
        es: 'Un mal contacto o un bombillo quemado abren el circuito. Una pila gastada ya no entrega energía. El color de los cables no cambia nada.',
      },
    },
    {
      id: 'probleme-tournevis',
      kind: 'choice',
      prompt: {
        fr: 'Le manche du tournevis d’une électricienne est recouvert de plastique épais. Pourquoi ?',
        es: 'El mango del destornillador de una electricista está cubierto de plástico grueso. ¿Por qué?',
      },
      options: [
        {
          id: 'isolant',
          text: {
            fr: 'Le plastique est un isolant : il protège la main du courant.',
            es: 'El plástico es un aislante: protege la mano de la corriente.',
          },
        },
        {
          id: 'conducteur',
          text: {
            fr: 'Le plastique conduit mieux le courant que le métal.',
            es: 'El plástico conduce la corriente mejor que el metal.',
          },
        },
        {
          id: 'leger',
          text: {
            fr: 'Le plastique rend l’outil plus léger.',
            es: 'El plástico hace que la herramienta sea más liviana.',
          },
        },
        {
          id: 'joli',
          text: {
            fr: 'Le plastique permet de choisir la couleur.',
            es: 'El plástico permite elegir el color.',
          },
        },
      ],
      answer: 'isolant',
      hint: {
        fr: 'La tige est en métal. Que se passerait-il si le manche l’était aussi ?',
        es: 'La varilla es de metal. ¿Qué pasaría si el mango también lo fuera?',
      },
      explanation: {
        fr: 'La tige en acier est conductrice. Le manche isolant empêche le courant d’atteindre la main. Cela ne dispense jamais de couper le courant avant de travailler.',
        es: 'La varilla de acero es conductora. El mango aislante impide que la corriente llegue a la mano. Eso nunca reemplaza cortar la corriente antes de trabajar.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-interrupteur',
      kind: 'choice',
      prompt: {
        fr: 'À quoi sert un interrupteur dans un circuit ?',
        es: '¿Para qué sirve un interruptor en un circuito?',
      },
      options: [
        {
          id: 'ouvre-ferme',
          text: {
            fr: 'À ouvrir ou fermer la boucle.',
            es: 'Para abrir o cerrar el circuito.',
          },
        },
        {
          id: 'energie',
          text: {
            fr: 'À fournir l’énergie électrique.',
            es: 'Para entregar la energía eléctrica.',
          },
        },
        {
          id: 'lumiere',
          text: {
            fr: 'À produire de la lumière.',
            es: 'Para producir luz.',
          },
        },
        {
          id: 'isoler',
          text: {
            fr: 'À recharger la pile.',
            es: 'Para recargar la pila.',
          },
        },
      ],
      answer: 'ouvre-ferme',
      explanation: {
        fr: 'L’interrupteur commande le passage du courant : fermé, la boucle est complète ; ouvert, elle est coupée. L’énergie vient de la pile.',
        es: 'El interruptor controla el paso de la corriente: cerrado, el camino está completo; abierto, está cortado. La energía viene de la pila.',
      },
    },
    {
      id: 'quiz-circuit-ouvert',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans un circuit ouvert, l’ampoule brille.',
        es: 'En un circuito abierto, el bombillo brilla.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Un circuit ouvert est coupé : le courant ne passe pas. L’ampoule brille quand le circuit est fermé.',
        es: 'Falso. Un circuito abierto está cortado: la corriente no pasa. El bombillo brilla cuando el circuito está cerrado.',
      },
    },
    {
      id: 'quiz-montage',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel montage l’ampoule brille-t-elle ?',
        es: '¿En qué montaje brilla el bombillo?',
      },
      options: [
        {
          id: 'boucle',
          text: {
            fr: 'Un fil va de la borne + au plot, un autre du culot à la borne −.',
            es: 'Un cable va del terminal + al contacto de abajo y otro de la rosca al terminal −.',
          },
        },
        {
          id: 'un-fil',
          text: {
            fr: 'Un seul fil va de la borne + au plot.',
            es: 'Un solo cable va del terminal + al contacto de abajo.',
          },
        },
        {
          id: 'meme-borne',
          text: {
            fr: 'Deux fils vont de la borne + à l’ampoule.',
            es: 'Dos cables van del terminal + al bombillo.',
          },
        },
        {
          id: 'sans-pile',
          text: {
            fr: 'Deux fils relient le plot et le culot, sans pile.',
            es: 'Dos cables conectan el contacto de abajo y la rosca, sin pila.',
          },
        },
      ],
      answer: 'boucle',
      explanation: {
        fr: 'Il faut une boucle complète qui passe par les deux bornes de la pile et les deux bornes de l’ampoule. Les trois autres montages n’ont pas de chemin de retour ou pas de pile.',
        es: 'Hace falta un camino completo que pase por los dos terminales de la pila y los dos del bombillo. A los otros tres montajes les falta el camino de regreso o la pila.',
      },
    },
    {
      id: 'quiz-conducteurs',
      kind: 'multi',
      prompt: {
        fr: 'Quels objets sont faits d’une matière conductrice ?',
        es: '¿Qué objetos están hechos de un material conductor?',
      },
      options: [
        {
          id: 'fourchette',
          text: {
            fr: 'une fourchette en acier',
            es: 'un tenedor de acero',
          },
        },
        {
          id: 'bouchon',
          text: { fr: 'un bouchon en liège', es: 'un corcho' },
        },
        {
          id: 'alu',
          text: {
            fr: 'une feuille d’aluminium',
            es: 'una hoja de aluminio',
          },
        },
        {
          id: 'verre',
          text: { fr: 'un verre à boire', es: 'un vaso de vidrio' },
        },
        {
          id: 'cuivre',
          text: { fr: 'un fil de cuivre', es: 'un alambre de cobre' },
        },
      ],
      answers: ['fourchette', 'alu', 'cuivre'],
      explanation: {
        fr: 'L’acier, l’aluminium et le cuivre sont des métaux : ils conduisent le courant. Le liège et le verre sont des isolants.',
        es: 'El acero, el aluminio y el cobre son metales: conducen la corriente. El corcho y el vidrio son aislantes.',
      },
    },
    {
      id: 'quiz-gaine',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi les fils électriques sont-ils entourés de plastique ?',
        es: '¿Por qué los cables eléctricos están rodeados de plástico?',
      },
      options: [
        {
          id: 'isoler',
          text: {
            fr: 'Le plastique est un isolant : il empêche de toucher le métal.',
            es: 'El plástico es un aislante: impide tocar el metal.',
          },
        },
        {
          id: 'conduire',
          text: {
            fr: 'Le plastique aide le courant à passer.',
            es: 'El plástico ayuda a que pase la corriente.',
          },
        },
        {
          id: 'chauffer',
          text: {
            fr: 'Le plastique garde le fil au chaud.',
            es: 'El plástico mantiene caliente el cable.',
          },
        },
        {
          id: 'rouiller',
          text: {
            fr: 'Le plastique fournit de l’énergie au fil.',
            es: 'El plástico le entrega energía al cable.',
          },
        },
      ],
      answer: 'isoler',
      explanation: {
        fr: 'Le courant passe dans le cuivre. La gaine isolante évite que le courant atteigne la main ou un autre fil.',
        es: 'La corriente pasa por el cobre. El forro aislante evita que la corriente llegue a la mano o a otro cable.',
      },
    },
    {
      id: 'quiz-serie',
      kind: 'choice',
      prompt: {
        fr: 'Deux ampoules sont dans la même boucle. L’une grille. Que fait l’autre ?',
        es: 'Dos bombillos están en el mismo circuito. Uno se quema. ¿Qué hace el otro?',
      },
      options: [
        { id: 'eteint', text: { fr: 'Elle s’éteint.', es: 'Se apaga.' } },
        {
          id: 'plus-fort',
          text: {
            fr: 'Elle brille plus fort.',
            es: 'Brilla más fuerte.',
          },
        },
        {
          id: 'pareil',
          text: {
            fr: 'Elle continue comme avant.',
            es: 'Sigue como antes.',
          },
        },
      ],
      answer: 'eteint',
      explanation: {
        fr: 'L’ampoule grillée ouvre la boucle unique. Le courant ne passe plus : l’autre ampoule s’éteint.',
        es: 'El bombillo quemado abre el único circuito. La corriente ya no pasa: el otro bombillo se apaga.',
      },
    },
    {
      id: 'quiz-danger',
      kind: 'classify',
      prompt: {
        fr: 'Sans danger ou dangereux ?',
        es: '¿Sin peligro o peligroso?',
      },
      categories: [
        { id: 'sur', label: { fr: 'Sans danger', es: 'Sin peligro' } },
        { id: 'danger', label: { fr: 'Dangereux', es: 'Peligroso' } },
      ],
      items: [
        {
          id: 'pile',
          text: {
            fr: 'Faire briller une ampoule avec une pile de 1,5 V',
            es: 'Hacer brillar un bombillo con una pila de 1,5 V',
          },
          category: 'sur',
        },
        {
          id: 'prise',
          text: {
            fr: 'Glisser un trombone dans une prise',
            es: 'Meter un clip en un tomacorriente',
          },
          category: 'danger',
        },
        {
          id: 'mouille',
          text: {
            fr: 'Brancher un appareil avec les mains mouillées',
            es: 'Conectar un aparato con las manos mojadas',
          },
          category: 'danger',
        },
        {
          id: 'cable',
          text: {
            fr: 'Ramasser un câble tombé après un orage',
            es: 'Recoger un cable caído después de una tormenta',
          },
          category: 'danger',
        },
        {
          id: 'test',
          text: {
            fr: 'Tester une gomme dans un circuit à pile',
            es: 'Probar un borrador en un circuito con pila',
          },
          category: 'sur',
        },
        {
          id: 'fiche',
          text: {
            fr: 'Débrancher en tenant la fiche, les mains sèches',
            es: 'Desconectar sujetando el enchufe, con las manos secas',
          },
          category: 'sur',
        },
      ],
      explanation: {
        fr: 'Une pile de lampe de poche ne présente pas de danger. Le courant du secteur, lui, peut tuer : ni objet dans la prise, ni eau, ni câble tombé.',
        es: 'Una pila de linterna no es peligrosa. La corriente de la red, en cambio, puede matar: ni objetos en el tomacorriente, ni agua, ni cables caídos.',
      },
    },
    {
      id: 'quiz-vocabulaire',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bons mots.',
        es: 'Completa con las palabras correctas.',
      },
      text: {
        fr: 'Le courant ne passe que si la boucle est {1}. Une matière qui laisse passer le courant est un {2}. Une matière qui l’arrête est un {3}.',
        es: 'La corriente solo pasa si el circuito está {1}. Un material que deja pasar la corriente es un {2}. Un material que la detiene es un {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'ouverte', es: 'abierto' },
            { fr: 'fermée', es: 'cerrado' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'conducteur', es: 'conductor' },
            { fr: 'isolant', es: 'aislante' },
            { fr: 'interrupteur', es: 'interruptor' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'conducteur', es: 'conductor' },
            { fr: 'isolant', es: 'aislante' },
            { fr: 'court-circuit', es: 'cortocircuito' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Boucle fermée : le courant passe. Le conducteur le laisse passer, l’isolant l’arrête.',
        es: 'Circuito cerrado: la corriente pasa. El conductor la deja pasar y el aislante la detiene.',
      },
    },
  ],
  flashcards: [
    {
      id: 'circuit-ferme',
      front: {
        fr: 'Quand une ampoule brille-t-elle dans un circuit ?',
        es: '¿Cuándo brilla un bombillo en un circuito?',
      },
      back: {
        fr: 'Quand le circuit est fermé : la boucle est complète, d’une borne de la pile à l’autre.',
        es: 'Cuando el circuito está cerrado: el camino está completo, de un terminal de la pila al otro.',
      },
    },
    {
      id: 'interrupteur',
      front: {
        fr: 'À quoi sert un interrupteur ?',
        es: '¿Para qué sirve un interruptor?',
      },
      back: {
        fr: 'À ouvrir ou fermer le circuit.',
        es: 'Para abrir o cerrar el circuito.',
      },
    },
    {
      id: 'conducteur',
      front: {
        fr: 'Qu’est-ce qu’un conducteur ? Donne deux exemples.',
        es: '¿Qué es un conductor? Da dos ejemplos.',
      },
      back: {
        fr: 'Une matière qui laisse passer le courant : le cuivre, le fer.',
        es: 'Un material que deja pasar la corriente: el cobre, el hierro.',
      },
    },
    {
      id: 'isolant',
      front: {
        fr: 'Qu’est-ce qu’un isolant ? Donne deux exemples.',
        es: '¿Qué es un aislante? Da dos ejemplos.',
      },
      back: {
        fr: 'Une matière qui ne laisse pas passer le courant : le plastique, le verre.',
        es: 'Un material que no deja pasar la corriente: el plástico, el vidrio.',
      },
    },
    {
      id: 'serie',
      front: {
        fr: 'Deux ampoules sont en série. On en dévisse une. Que se passe-t-il ?',
        es: 'Dos bombillos están en serie. Se desenrosca uno. ¿Qué pasa?',
      },
      back: {
        fr: 'L’autre s’éteint : la boucle est ouverte.',
        es: 'El otro se apaga: el circuito queda abierto.',
      },
    },
    {
      id: 'securite',
      front: {
        fr: 'Avec quoi fait-on les expériences d’électricité ?',
        es: '¿Con qué se hacen los experimentos de electricidad?',
      },
      back: {
        fr: 'Avec des piles de lampe de poche. Jamais avec une prise de courant.',
        es: 'Con pilas de linterna. Nunca con un tomacorriente.',
      },
    },
    {
      id: 'court-circuit',
      front: {
        fr: 'Qu’est-ce qu’un court-circuit ?',
        es: '¿Qué es un cortocircuito?',
      },
      back: {
        fr: 'Un fil qui relie directement les deux bornes de la pile, sans appareil. La pile chauffe.',
        es: 'Un cable que conecta directamente los dos terminales de la pila, sin ningún aparato. La pila se calienta.',
      },
    },
  ],
}
