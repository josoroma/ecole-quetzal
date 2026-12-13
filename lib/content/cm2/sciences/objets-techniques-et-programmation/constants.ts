import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_OBJETS_TECHNIQUES_ET_PROGRAMMATION: Lesson = {
  slug: 'objets-techniques-et-programmation',
  title: {
    fr: 'Comprendre un objet technique et programmer un robot',
    es: 'Entender un objeto técnico y programar un robot',
  },
  summary: {
    fr: 'Un vélo, un batteur à œufs, un robot : chaque objet répond à un besoin et fonctionne grâce à des pièces qui se transmettent le mouvement. Tu vas faire tourner des engrenages, soulever une charge avec un levier, puis écrire des programmes pour un robot.',
    es: 'Una bicicleta, un batidor de huevos, un robot: cada objeto responde a una necesidad y funciona gracias a piezas que se transmiten el movimiento. Vas a hacer girar engranajes, levantar una carga con una palanca y luego escribir programas para un robot.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais dire à quel besoin répond un objet technique et décrire comment il fonctionne.',
      es: 'Sé decir a qué necesidad responde un objeto técnico y describir cómo funciona.',
    },
    {
      fr: 'Je sais dire dans quel sens et à quelle vitesse tourne une roue dentée entraînée par une autre.',
      es: 'Sé decir en qué sentido y a qué velocidad gira una rueda dentada movida por otra.',
    },
    {
      fr: 'Je sais expliquer comment un levier aide à soulever une charge.',
      es: 'Sé explicar cómo una palanca ayuda a levantar una carga.',
    },
    {
      fr: 'Je sais écrire un algorithme : une suite d’instructions dans un ordre précis.',
      es: 'Sé escribir un algoritmo: una serie de instrucciones en un orden preciso.',
    },
    {
      fr: 'Je sais utiliser une boucle pour répéter des instructions.',
      es: 'Sé usar un bucle para repetir instrucciones.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'besoin-et-fonction',
      title: {
        fr: 'Dire à quoi sert un objet et comment il marche',
        es: 'Decir para qué sirve un objeto y cómo funciona',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un parapluie, un taille-crayon, un vélo : quelqu’un les a inventés et fabriqués pour répondre à un **besoin**. Se protéger de la pluie, tailler un crayon, se déplacer plus vite qu’à pied. Un objet fabriqué par l’être humain pour répondre à un besoin est un **objet technique**.\n\nPour décrire un objet technique, pose-toi deux questions. À quoi sert-il ? C’est sa **fonction d’usage**. Comment fonctionne-t-il ? Pour répondre, regarde ses pièces et ce que fait chacune.',
            es: 'Un paraguas, un sacapuntas, una bicicleta: alguien los inventó y los fabricó para responder a una **necesidad**. Protegerse de la lluvia, sacarle punta a un lápiz, desplazarse más rápido que a pie. Un objeto fabricado por el ser humano para responder a una necesidad es un **objeto técnico** (*objet technique*).\n\nPara describir un objeto técnico, hazte dos preguntas. ¿Para qué sirve? Es su **función de uso** (*fonction d’usage*). ¿Cómo funciona? Para responder, mira sus piezas y lo que hace cada una.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le vélo, pièce par pièce',
            es: 'La bicicleta, pieza por pieza',
          },
          headers: [
            { fr: 'Pièce', es: 'Pieza' },
            { fr: 'Ce qu’elle fait', es: 'Lo que hace' },
          ],
          rows: [
            [
              { fr: 'Pédales', es: 'Pedales' },
              {
                fr: 'Elles reçoivent la poussée des pieds.',
                es: 'Reciben el empuje de los pies.',
              },
            ],
            [
              { fr: 'Plateau, chaîne et pignon', es: 'Plato, cadena y piñón' },
              {
                fr: 'Ils transmettent le mouvement des pédales à la roue arrière.',
                es: 'Transmiten el movimiento de los pedales a la rueda trasera.',
              },
            ],
            [
              { fr: 'Freins', es: 'Frenos' },
              {
                fr: 'Ils ralentissent puis arrêtent les roues.',
                es: 'Hacen más lentas las ruedas y luego las detienen.',
              },
            ],
            [
              { fr: 'Guidon', es: 'Manubrio' },
              {
                fr: 'Il oriente la roue avant pour choisir la direction.',
                es: 'Orienta la rueda delantera para elegir la dirección.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Un même besoin, des objets qui changent',
            es: 'Una misma necesidad, objetos que cambian',
          },
          body: {
            fr: 'Pour s’éclairer la nuit, les humains ont utilisé le feu de bois, la lampe à huile et la bougie, puis l’ampoule électrique, et aujourd’hui la lampe à LED. Le besoin est resté le même. Les objets ont changé avec les matériaux et les sources d’énergie connus à chaque époque.',
            es: 'Para alumbrarse de noche, los seres humanos usaron el fuego de leña, la lámpara de aceite y la vela, luego el bombillo eléctrico y hoy la lámpara LED. La necesidad siguió siendo la misma. Los objetos cambiaron con los materiales y las fuentes de energía conocidos en cada época.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fonctionnement',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces phrases explique comment fonctionne un parapluie ?',
              es: '¿Cuál de estas frases explica cómo funciona un paraguas?',
            },
            options: [
              {
                id: 'tiges',
                text: {
                  fr: 'Quand on pousse la pièce qui glisse le long du manche, des tiges de métal s’écartent et tendent la toile.',
                  es: 'Cuando se empuja la pieza que se desliza por el mango, unas varillas de metal se abren y estiran la tela.',
                },
              },
              {
                id: 'protege',
                text: {
                  fr: 'Il protège de la pluie.',
                  es: 'Protege de la lluvia.',
                },
              },
              {
                id: 'couleur',
                text: {
                  fr: 'Il est rouge, avec un manche en bois.',
                  es: 'Es rojo, con mango de madera.',
                },
              },
            ],
            answer: 'tiges',
            hint: {
              fr: 'Cherche la phrase qui parle des pièces et de ce qu’elles font.',
              es: 'Busca la frase que habla de las piezas y de lo que hacen.',
            },
            explanation: {
              fr: '« Il protège de la pluie » dit à quoi sert le parapluie : c’est sa fonction d’usage. Son fonctionnement, ce sont ses pièces en mouvement : les tiges qui s’écartent et tendent la toile.',
              es: '«Protege de la lluvia» dice para qué sirve el paraguas: es su función de uso. Su funcionamiento son sus piezas en movimiento: las varillas que se abren y estiran la tela.',
            },
          },
        },
      ],
    },
    {
      id: 'engrenages',
      title: {
        fr: 'Transmettre un mouvement avec des roues dentées',
        es: 'Transmitir un movimiento con ruedas dentadas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un batteur à œufs à manivelle, tu tournes une grande roue. Ses dents poussent celles de deux petites roues, qui font tourner les fouets. Des roues dentées qui s’emboîtent forment un **engrenage**. L’engrenage **transmet** le mouvement d’une roue à l’autre.\n\nAvant de tester, fais une prédiction. Si la grande roue fait un tour, la petite fait-elle moins d’un tour, un tour ou plus d’un tour ? Dans quel sens tourne-t-elle ?',
            es: 'En un batidor de huevos de manivela, giras una rueda grande. Sus dientes empujan los de dos ruedas pequeñas, que hacen girar las varillas. Las ruedas dentadas que encajan entre sí forman un **engranaje** (*engrenage*). El engranaje **transmite** el movimiento de una rueda a otra.\n\nAntes de probar, haz una predicción. Si la rueda grande da una vuelta, ¿la pequeña da menos de una vuelta, una vuelta o más de una vuelta? ¿En qué sentido gira?',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Fais tourner les roues dentées',
            es: 'Haz girar las ruedas dentadas',
          },
          lab: { id: 'gears' },
          caption: {
            fr: 'Change le nombre de dents et le nombre de roues. Suis la dent marquée pour compter les tours de chaque roue.',
            es: 'Cambia el número de dientes y el número de ruedas. Sigue el diente marcado para contar las vueltas de cada rueda.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compter les tours : 24 dents contre 12',
            es: 'Contar las vueltas: 24 dientes contra 12',
          },
          steps: [
            {
              text: {
                fr: 'La roue A a 24 dents. Quand elle fait un tour complet, ses **24 dents** passent devant la roue B.',
                es: 'La rueda A tiene 24 dientes. Cuando da una vuelta completa, sus **24 dientes** pasan frente a la rueda B.',
              },
            },
            {
              text: {
                fr: 'Chaque dent de A pousse une dent de B. La roue B voit donc passer 24 de ses dents.',
                es: 'Cada diente de A empuja un diente de B. Por eso pasan 24 dientes de la rueda B.',
              },
            },
            {
              text: {
                fr: 'B n’a que 12 dents, et 24 = 2 × 12. La roue B fait donc **2 tours** pendant que A en fait 1.',
                es: 'B tiene solo 12 dientes, y 24 = 2 × 12. Entonces la rueda B da **2 vueltas** mientras A da 1.',
              },
            },
            {
              text: {
                fr: 'Le sens : A tourne dans le sens des aiguilles d’une montre, B tourne dans l’autre sens. Deux roues qui s’engrènent tournent toujours en **sens contraire**.',
                es: 'El sentido: A gira en el sentido de las manecillas del reloj y B gira en el otro sentido. Dos ruedas que engranan giran siempre en **sentido contrario**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La petite roue va le plus vite',
            es: 'La rueda pequeña va más rápido',
          },
          body: {
            fr: 'La petite roue a moins de dents. Elle doit faire plus de tours pour laisser passer autant de dents que la grande : c’est elle qui tourne le plus vite.\n\nAvec une troisième roue au milieu, le sens change deux fois. La dernière roue tourne alors dans le même sens que la première.',
            es: 'La rueda pequeña tiene menos dientes. Debe dar más vueltas para dejar pasar tantos dientes como la grande: es la que gira más rápido.\n\nCon una tercera rueda en el medio, el sentido cambia dos veces. La última rueda gira entonces en el mismo sentido que la primera.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Avec une chaîne', es: 'Con una cadena' },
          body: {
            fr: 'Sur un vélo, le plateau et le pignon ne se touchent pas. La chaîne les relie : ils tournent dans le **même sens**. Le pignon a souvent moins de dents que le plateau, alors la roue arrière fait plus d’un tour pour un tour de pédales.',
            es: 'En una bicicleta, el plato y el piñón no se tocan. La cadena los une: giran en el **mismo sentido**. El piñón suele tener menos dientes que el plato, así que la rueda trasera da más de una vuelta por cada vuelta de los pedales.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-plus-vite',
            kind: 'choice',
            prompt: {
              fr: 'Une roue de 12 dents s’engrène avec une roue de 36 dents. Laquelle tourne le plus vite ?',
              es: 'Una rueda de 12 dientes engrana con una rueda de 36 dientes. ¿Cuál gira más rápido?',
            },
            options: [
              {
                id: 'petite',
                text: {
                  fr: 'La roue de 12 dents',
                  es: 'La rueda de 12 dientes',
                },
              },
              {
                id: 'grande',
                text: {
                  fr: 'La roue de 36 dents',
                  es: 'La rueda de 36 dientes',
                },
              },
              {
                id: 'pareil',
                text: {
                  fr: 'Elles tournent à la même vitesse.',
                  es: 'Giran a la misma velocidad.',
                },
              },
            ],
            answer: 'petite',
            hint: {
              fr: 'Quand la grande roue fait un tour, combien de dents passent ?',
              es: 'Cuando la rueda grande da una vuelta, ¿cuántos dientes pasan?',
            },
            explanation: {
              fr: 'Pour un tour de la grande roue, 36 dents passent. La petite roue doit faire 3 tours pour en laisser passer autant, car 36 = 3 × 12 : elle tourne 3 fois plus vite.',
              es: 'Por cada vuelta de la rueda grande pasan 36 dientes. La rueda pequeña debe dar 3 vueltas para dejar pasar la misma cantidad, porque 36 = 3 × 12: gira 3 veces más rápido.',
            },
          },
        },
      ],
    },
    {
      id: 'levier',
      title: {
        fr: 'Soulever une charge avec un levier',
        es: 'Levantar una carga con una palanca',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur une balançoire à bascule, une planche repose sur un axe. Quand ton côté descend, l’autre côté monte. Cette planche est un **levier** : une barre rigide qui tourne autour d’un point fixe, le **point d’appui**.\n\nQuand le point d’appui est entre les deux bouts, un bout monte quand l’autre descend : le levier transmet le mouvement en changeant son sens. Il aide aussi à soulever une charge lourde. Une cuillère qui soulève le couvercle d’une boîte de peinture fonctionne ainsi : le bord de la boîte sert de point d’appui.',
            es: 'En un subibaja, una tabla descansa sobre un eje. Cuando tu lado baja, el otro lado sube. Esa tabla es una **palanca** (*levier*): una barra rígida que gira alrededor de un punto fijo, el **punto de apoyo** (*point d’appui*).\n\nCuando el punto de apoyo está entre los dos extremos, un extremo sube cuando el otro baja: la palanca transmite el movimiento y cambia su sentido. También ayuda a levantar una carga pesada. Una cuchara que levanta la tapa de una lata de pintura funciona así: el borde de la lata sirve de punto de apoyo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Expérience à la maison : la règle et le crayon',
            es: 'Experimento en casa: la regla y el lápiz',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Où placer le point d’appui pour soulever une charge avec le moins d’effort ?',
                es: '**La pregunta.** ¿Dónde poner el punto de apoyo para levantar una carga con el menor esfuerzo?',
              },
            },
            {
              text: {
                fr: '**Ta prédiction.** Près de la charge, au milieu ou près de ton doigt ? Écris ta réponse avant de tester.',
                es: '**Tu predicción.** ¿Cerca de la carga, en el medio o cerca de tu dedo? Escribe tu respuesta antes de probar.',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Une règle de 30 cm, un crayon rond et cinq pièces de monnaie empilées. Pose la règle sur le crayon, comme une balançoire, et les pièces à un bout.',
                es: '**El material.** Una regla de 30 cm, un lápiz redondo y cinco monedas apiladas. Pon la regla sobre el lápiz, como un subibaja, y las monedas en un extremo.',
              },
            },
            {
              text: {
                fr: '**Le test.** Place le crayon sous la règle tout près des pièces. Appuie avec un doigt sur l’autre bout jusqu’à soulever les pièces. Recommence avec le crayon au milieu, puis tout près de ton doigt.',
                es: '**La prueba.** Pon el lápiz debajo de la regla muy cerca de las monedas. Presiona con un dedo el otro extremo hasta levantar las monedas. Repite con el lápiz en el medio y luego muy cerca de tu dedo.',
              },
            },
            {
              text: {
                fr: '**L’observation.** Crayon près des pièces : tu appuies doucement, mais ton doigt descend loin. Crayon près de ton doigt : il faut appuyer beaucoup plus fort.',
                es: '**La observación.** Lápiz cerca de las monedas: presionas suavemente, pero tu dedo baja mucho. Lápiz cerca de tu dedo: hay que presionar mucho más fuerte.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Plus le point d’appui est près de la charge, moins tu forces. En échange, ton bout du levier doit parcourir une plus grande distance. Compare avec ta prédiction.',
                es: '**La conclusión.** Cuanto más cerca de la carga está el punto de apoyo, menos fuerza haces. A cambio, tu extremo de la palanca debe recorrer una distancia mayor. Compara con tu predicción.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sens-levier',
            kind: 'truefalse',
            prompt: {
              fr: 'Sur une balançoire à bascule, quand Nadia appuie vers le bas sur son bout, l’autre bout monte.',
              es: 'En un subibaja, cuando Nadia empuja hacia abajo su extremo, el otro extremo sube.',
            },
            answer: true,
            hint: {
              fr: 'Le point d’appui est entre les deux bouts de la planche.',
              es: 'El punto de apoyo está entre los dos extremos de la tabla.',
            },
            explanation: {
              fr: 'Vrai. La planche tourne autour de l’axe : un bout descend, l’autre monte. Le levier a transmis le mouvement en changeant son sens.',
              es: 'Verdadero. La tabla gira alrededor del eje: un extremo baja y el otro sube. La palanca transmitió el movimiento y cambió su sentido.',
            },
          },
        },
      ],
    },
    {
      id: 'algorithme',
      title: {
        fr: 'Écrire un algorithme pour guider un robot',
        es: 'Escribir un algoritmo para guiar un robot',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour expliquer à un ami le chemin de l’école, tu donnes des consignes dans l’ordre : sors, tourne à droite, marche jusqu’au pont. Si tu changes l’ordre, ton ami se perd.\n\nUne suite d’instructions rangées dans un ordre précis pour atteindre un but s’appelle un **algorithme**. Une recette de cuisine en est un. Écrit dans un langage qu’une machine comprend, l’algorithme devient un **programme**.',
            es: 'Para explicarle a un amigo el camino a la escuela, le das indicaciones en orden: sal, gira a la derecha, camina hasta el puente. Si cambias el orden, tu amigo se pierde.\n\nUna serie de instrucciones puestas en un orden preciso para lograr un objetivo se llama **algoritmo** (*algorithme*). Una receta de cocina es un algoritmo. Escrito en un lenguaje que una máquina entiende, el algoritmo se convierte en un **programa** (*programme*).',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le robot du laboratoire connaît trois instructions : **avancer** d’une case, **tourner à gauche** et **tourner à droite**. Tourner le fait pivoter sur place, sans changer de case. Il exécute les blocs un par un, dans l’ordre, et ne devine rien.',
            es: 'El robot del laboratorio conoce tres instrucciones: **avanzar** una casilla, **girar a la izquierda** y **girar a la derecha**. Girar lo hace dar vuelta en su lugar, sin cambiar de casilla. Ejecuta los bloques uno por uno, en orden, y no adivina nada.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Programmer un trajet pas à pas',
            es: 'Programar un recorrido paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Le robot regarde vers la droite de l’écran. L’étoile est 3 cases plus à droite, puis 2 cases plus haut. Suis le chemin avec ton doigt.',
                es: 'El robot mira hacia la derecha de la pantalla. La estrella está 3 casillas más a la derecha y luego 2 casillas más arriba. Sigue el camino con el dedo.',
              },
            },
            {
              text: {
                fr: 'Le robot regarde déjà vers la droite : **avancer, avancer, avancer**.',
                es: 'El robot ya mira hacia la derecha: **avanzar, avanzar, avanzar**.',
              },
            },
            {
              text: {
                fr: 'Il doit maintenant monter. Place-toi dans son dos : le haut de l’écran est à sa gauche. **Tourner à gauche**.',
                es: 'Ahora debe subir. Ponte detrás de él: la parte de arriba de la pantalla está a su izquierda. **Girar a la izquierda**.',
              },
            },
            {
              text: {
                fr: 'Il regarde vers le haut : **avancer, avancer**. Il est sur l’étoile.',
                es: 'Mira hacia arriba: **avanzar, avanzar**. Está sobre la estrella.',
              },
            },
            {
              text: {
                fr: 'Le programme complet a 6 blocs : avancer, avancer, avancer, tourner à gauche, avancer, avancer.',
                es: 'El programa completo tiene 6 bloques: avanzar, avanzar, avanzar, girar a la izquierda, avanzar, avanzar.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Sa gauche à lui', es: 'Su izquierda, la del robot' },
          body: {
            fr: 'Quand le robot regarde vers le bas de l’écran, sa gauche est du côté de ta droite. Imagine que tu es dans son dos, tourné du même côté que lui : sa gauche devient ta gauche.',
            es: 'Cuando el robot mira hacia abajo en la pantalla, su izquierda está del lado de tu derecha. Imagina que estás detrás de él, mirando hacia el mismo lado: su izquierda se vuelve tu izquierda.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Guide le robot jusqu’à l’étoile',
            es: 'Guía al robot hasta la estrella',
          },
          lab: { id: 'robot', level: 1 },
          caption: {
            fr: 'Touche les blocs pour écrire le programme, puis lance-le. Si le robot se cogne, fais-le avancer pas à pas pour trouver le bloc à corriger.',
            es: 'Toca los bloques para escribir el programa y luego ejecútalo. Si el robot choca, hazlo avanzar paso a paso para encontrar el bloque que hay que corregir.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Des chemins avec des virages',
            es: 'Caminos con curvas',
          },
          lab: { id: 'robot', level: 2 },
          caption: {
            fr: 'Les cartes demandent plus de virages. Compte les cases avant de programmer.',
            es: 'Los mapas piden más curvas. Cuenta las casillas antes de programar.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Des objets qui suivent un programme',
            es: 'Objetos que siguen un programa',
          },
          body: {
            fr: 'Une porte automatique a un **capteur** qui détecte une personne qui approche. Son programme décide alors d’ouvrir, et un moteur, l’**actionneur**, fait glisser la porte. Un feu tricolore et une machine à laver suivent eux aussi un programme.',
            es: 'Una puerta automática tiene un **sensor** (*capteur*) que detecta a una persona que se acerca. Su programa decide entonces abrir, y un motor, el **actuador** (*actionneur*), desliza la puerta. Un semáforo y una lavadora también siguen un programa.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-gauche-robot',
            kind: 'choice',
            prompt: {
              fr: 'Le robot regarde vers le bas de l’écran. Il tourne à gauche. Vers où regarde-t-il maintenant ?',
              es: 'El robot mira hacia abajo en la pantalla. Gira a la izquierda. ¿Hacia dónde mira ahora?',
            },
            options: [
              {
                id: 'droite-ecran',
                text: {
                  fr: 'Vers la droite de l’écran',
                  es: 'Hacia la derecha de la pantalla',
                },
              },
              {
                id: 'gauche-ecran',
                text: {
                  fr: 'Vers la gauche de l’écran',
                  es: 'Hacia la izquierda de la pantalla',
                },
              },
              {
                id: 'haut-ecran',
                text: {
                  fr: 'Vers le haut de l’écran',
                  es: 'Hacia arriba en la pantalla',
                },
              },
            ],
            answer: 'droite-ecran',
            hint: {
              fr: 'Lève-toi et tourne-toi dans le même sens que le robot, puis tourne à gauche.',
              es: 'Ponte de pie, mira hacia el mismo lado que el robot y luego gira a la izquierda.',
            },
            explanation: {
              fr: 'Tourné vers le bas de l’écran, le robot a sa gauche du côté droit de l’écran. Après « tourner à gauche », il regarde vers la droite de l’écran.',
              es: 'Mirando hacia abajo en la pantalla, el robot tiene su izquierda del lado derecho de la pantalla. Después de «girar a la izquierda», mira hacia la derecha de la pantalla.',
            },
          },
        },
      ],
    },
    {
      id: 'boucles',
      title: {
        fr: 'Répéter des instructions avec une boucle',
        es: 'Repetir instrucciones con un bucle',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour faire avancer le robot de 8 cases, tu peux écrire 8 fois « avancer ». C’est long, et on se trompe vite en comptant. Une **boucle** répète un groupe d’instructions autant de fois que tu le choisis : « Répéter 8 fois : avancer » fait le même trajet avec deux blocs.\n\nPour utiliser une boucle, cherche d’abord le **motif** qui revient dans le chemin. Compte ensuite combien de fois il revient.',
            es: 'Para que el robot avance 8 casillas, puedes escribir 8 veces «avanzar». Es largo, y al contar uno se equivoca rápido. Un **bucle** (*boucle*) repite un grupo de instrucciones tantas veces como elijas: «Repetir 8 veces: avanzar» hace el mismo recorrido con dos bloques.\n\nPara usar un bucle, busca primero el **patrón** que se repite en el camino. Luego cuenta cuántas veces aparece.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Faire le tour d’un carré avec une boucle',
            es: 'Dar la vuelta a un cuadrado con un bucle',
          },
          steps: [
            {
              text: {
                fr: 'Le robot doit faire le tour d’un carré de 2 cases de côté.',
                es: 'El robot debe dar la vuelta a un cuadrado de 2 casillas de lado.',
              },
            },
            {
              text: {
                fr: 'Un côté, c’est : **avancer, avancer, tourner à droite**.',
                es: 'Un lado es: **avanzar, avanzar, girar a la derecha**.',
              },
            },
            {
              text: {
                fr: 'Un carré a 4 côtés : ce motif revient **4 fois**.',
                es: 'Un cuadrado tiene 4 lados: este patrón se repite **4 veces**.',
              },
            },
            {
              text: {
                fr: 'Le programme : **Répéter 4 fois : avancer, avancer, tourner à droite**. Il a 4 blocs au lieu de 12.',
                es: 'El programa: **Repetir 4 veces: avanzar, avanzar, girar a la derecha**. Tiene 4 bloques en lugar de 12.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Programme avec le bloc « répéter »',
            es: 'Programa con el bloque «repetir»',
          },
          lab: { id: 'robot', level: 3 },
          caption: {
            fr: 'Le nombre de blocs est limité. Trouve le motif qui revient dans le chemin et mets-le dans la boucle.',
            es: 'El número de bloques es limitado. Encuentra el patrón que se repite en el camino y ponlo dentro del bucle.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Compter les cases d’une boucle',
            es: 'Contar las casillas de un bucle',
          },
          body: {
            fr: 'Dans « Répéter 3 fois : avancer, avancer », le robot avance de 3 × 2 = 6 cases. Multiplie le nombre de blocs « avancer » de la boucle par le nombre de répétitions.',
            es: 'En «Repetir 3 veces: avanzar, avanzar», el robot avanza 3 × 2 = 6 casillas. Multiplica el número de bloques «avanzar» del bucle por el número de repeticiones.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-carre',
            kind: 'choice',
            prompt: {
              fr: 'Quel programme fait faire au robot le tour d’un carré de 3 cases de côté ?',
              es: '¿Qué programa hace que el robot dé la vuelta a un cuadrado de 3 casillas de lado?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Répéter 4 fois : avancer, avancer, avancer, tourner à droite',
                  es: 'Repetir 4 veces: avanzar, avanzar, avanzar, girar a la derecha',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Répéter 3 fois : avancer, avancer, avancer, tourner à droite',
                  es: 'Repetir 3 veces: avanzar, avanzar, avanzar, girar a la derecha',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Répéter 4 fois : avancer, avancer, avancer',
                  es: 'Repetir 4 veces: avanzar, avanzar, avanzar',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Répéter 4 fois : tourner à droite',
                  es: 'Repetir 4 veces: girar a la derecha',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Combien de côtés a un carré ? Que fait le robot sur un côté ?',
              es: '¿Cuántos lados tiene un cuadrado? ¿Qué hace el robot en un lado?',
            },
            explanation: {
              fr: 'Un côté : trois fois « avancer », puis « tourner ». Un carré a 4 côtés, donc le motif revient 4 fois. Sans « tourner », le robot irait tout droit ; avec 3 répétitions, il lui manquerait un côté.',
              es: 'Un lado: tres veces «avanzar» y luego «girar». Un cuadrado tiene 4 lados, así que el patrón se repite 4 veces. Sin «girar», el robot iría en línea recta; con 3 repeticiones, le faltaría un lado.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un **objet technique** est fabriqué pour répondre à un besoin. Sa fonction d’usage dit à quoi il sert ; ses pièces disent comment il fonctionne.',
      es: 'Un **objeto técnico** se fabrica para responder a una necesidad. Su función de uso dice para qué sirve; sus piezas dicen cómo funciona.',
    },
    {
      fr: 'Deux roues dentées qui s’engrènent tournent en **sens contraire**. La roue qui a le moins de dents tourne le plus vite.',
      es: 'Dos ruedas dentadas que engranan giran en **sentido contrario**. La rueda que tiene menos dientes gira más rápido.',
    },
    {
      fr: 'Un **levier** tourne autour d’un point d’appui. Plus ce point est près de la charge, moins on force.',
      es: 'Una **palanca** gira alrededor de un punto de apoyo. Cuanto más cerca de la carga está ese punto, menos fuerza se hace.',
    },
    {
      fr: 'Un **algorithme** est une suite d’instructions dans un ordre précis. Un robot les exécute dans l’ordre, sans rien deviner.',
      es: 'Un **algoritmo** es una serie de instrucciones en un orden preciso. Un robot las ejecuta en orden, sin adivinar nada.',
    },
    {
      fr: 'Une **boucle** répète un groupe d’instructions un nombre de fois choisi.',
      es: 'Un **bucle** repite un grupo de instrucciones un número de veces elegido.',
    },
  ],
  terms: [
    {
      term: { fr: 'objet technique', es: 'objet technique (objeto técnico)' },
      definition: {
        fr: 'Un objet fabriqué par l’être humain pour répondre à un besoin.',
        es: 'Un objeto fabricado por el ser humano para responder a una necesidad.',
      },
    },
    {
      term: { fr: 'fonction d’usage', es: 'fonction d’usage (función de uso)' },
      definition: {
        fr: 'Ce à quoi sert un objet : tailler un crayon, protéger de la pluie.',
        es: 'Aquello para lo que sirve un objeto: sacarle punta a un lápiz, proteger de la lluvia.',
      },
    },
    {
      term: { fr: 'engrenage', es: 'engrenage (engranaje)' },
      definition: {
        fr: 'Des roues dentées qui s’emboîtent et se transmettent le mouvement.',
        es: 'Ruedas dentadas que encajan y se transmiten el movimiento.',
      },
    },
    {
      term: { fr: 'levier', es: 'levier (palanca)' },
      definition: {
        fr: 'Une barre rigide qui tourne autour d’un point d’appui.',
        es: 'Una barra rígida que gira alrededor de un punto de apoyo.',
      },
    },
    {
      term: { fr: 'point d’appui', es: 'point d’appui (punto de apoyo)' },
      definition: {
        fr: 'Le point fixe autour duquel tourne un levier.',
        es: 'El punto fijo alrededor del cual gira una palanca.',
      },
    },
    {
      term: { fr: 'algorithme', es: 'algorithme (algoritmo)' },
      definition: {
        fr: 'Une suite d’instructions, dans un ordre précis, pour atteindre un but.',
        es: 'Una serie de instrucciones, en un orden preciso, para lograr un objetivo.',
      },
    },
    {
      term: { fr: 'programme', es: 'programme (programa)' },
      definition: {
        fr: 'Un algorithme écrit dans un langage qu’une machine comprend.',
        es: 'Un algoritmo escrito en un lenguaje que una máquina entiende.',
      },
    },
    {
      term: { fr: 'boucle', es: 'boucle (bucle)' },
      definition: {
        fr: 'Une instruction qui fait répéter un groupe d’instructions plusieurs fois.',
        es: 'Una instrucción que hace repetir un grupo de instrucciones varias veces.',
      },
    },
  ],
  practice: [
    {
      id: 'p-besoin',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque objet technique au besoin auquel il répond.',
        es: 'Une cada objeto técnico con la necesidad a la que responde.',
      },
      pairs: [
        {
          id: 'parapluie',
          left: { fr: 'parapluie', es: 'paraguas' },
          right: {
            fr: 'se protéger de la pluie',
            es: 'protegerse de la lluvia',
          },
        },
        {
          id: 'taille-crayon',
          left: { fr: 'taille-crayon', es: 'sacapuntas' },
          right: {
            fr: 'tailler la pointe d’un crayon',
            es: 'sacarle punta a un lápiz',
          },
        },
        {
          id: 'lampe',
          left: { fr: 'lampe de poche', es: 'linterna' },
          right: {
            fr: 's’éclairer dans le noir',
            es: 'alumbrarse en la oscuridad',
          },
        },
        {
          id: 'brouette',
          left: { fr: 'brouette', es: 'carretilla' },
          right: {
            fr: 'transporter une charge lourde',
            es: 'transportar una carga pesada',
          },
        },
      ],
      hint: {
        fr: 'Pour chaque objet, demande-toi : à quoi sert-il ?',
        es: 'Para cada objeto, pregúntate: ¿para qué sirve?',
      },
      explanation: {
        fr: 'Le besoin dit à quoi sert l’objet : c’est sa fonction d’usage. Le parapluie protège, le taille-crayon taille, la lampe éclaire, la brouette transporte.',
        es: 'La necesidad dice para qué sirve el objeto: es su función de uso. El paraguas protege, el sacapuntas saca punta, la linterna alumbra y la carretilla transporta.',
      },
    },
    {
      id: 'p-objet-technique',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque chose : objet technique ou élément naturel ?',
        es: 'Clasifica cada cosa: ¿objeto técnico o elemento natural?',
      },
      categories: [
        {
          id: 'technique',
          label: {
            fr: 'Objet technique (fabriqué)',
            es: 'Objeto técnico (fabricado)',
          },
        },
        {
          id: 'naturel',
          label: { fr: 'Élément naturel', es: 'Elemento natural' },
        },
      ],
      items: [
        {
          id: 'chaise',
          text: { fr: 'une chaise', es: 'una silla' },
          category: 'technique',
        },
        {
          id: 'caillou',
          text: { fr: 'un caillou', es: 'una piedra' },
          category: 'naturel',
        },
        {
          id: 'ciseaux',
          text: { fr: 'des ciseaux', es: 'unas tijeras' },
          category: 'technique',
        },
        {
          id: 'feuille',
          text: { fr: 'une feuille d’arbre', es: 'una hoja de árbol' },
          category: 'naturel',
        },
        {
          id: 'coquillage',
          text: { fr: 'un coquillage', es: 'una concha de mar' },
          category: 'naturel',
        },
        {
          id: 'velo',
          text: { fr: 'un vélo', es: 'una bicicleta' },
          category: 'technique',
        },
        {
          id: 'bouteille',
          text: {
            fr: 'une bouteille en plastique',
            es: 'una botella de plástico',
          },
          category: 'technique',
        },
      ],
      hint: {
        fr: 'Quelqu’un l’a-t-il fabriqué pour répondre à un besoin ?',
        es: '¿Alguien lo fabricó para responder a una necesidad?',
      },
      explanation: {
        fr: 'La chaise, les ciseaux, le vélo et la bouteille ont été fabriqués par des humains : ce sont des objets techniques. Le caillou, la feuille et le coquillage existent dans la nature sans que personne les ait fabriqués.',
        es: 'La silla, las tijeras, la bicicleta y la botella fueron fabricadas por personas: son objetos técnicos. La piedra, la hoja y la concha existen en la naturaleza sin que nadie las haya fabricado.',
      },
    },
    {
      id: 'p-sens-engrenage',
      kind: 'choice',
      prompt: {
        fr: 'La roue A tourne dans le sens des aiguilles d’une montre. La roue B s’engrène avec elle. Comment tourne la roue B ?',
        es: 'La rueda A gira en el sentido de las manecillas del reloj. La rueda B engrana con ella. ¿Cómo gira la rueda B?',
      },
      options: [
        {
          id: 'contraire',
          text: {
            fr: 'En sens contraire des aiguilles d’une montre',
            es: 'En sentido contrario a las manecillas del reloj',
          },
        },
        {
          id: 'meme',
          text: {
            fr: 'Dans le sens des aiguilles d’une montre',
            es: 'En el sentido de las manecillas del reloj',
          },
        },
        {
          id: 'immobile',
          text: { fr: 'Elle ne tourne pas.', es: 'No gira.' },
        },
      ],
      answer: 'contraire',
      hint: {
        fr: 'Dans le laboratoire, regarde les flèches de deux roues qui se touchent.',
        es: 'En el laboratorio, mira las flechas de dos ruedas que se tocan.',
      },
      explanation: {
        fr: 'Deux roues qui s’engrènent tournent toujours en sens contraire. Si A tourne comme les aiguilles d’une montre, B tourne dans l’autre sens.',
        es: 'Dos ruedas que engranan giran siempre en sentido contrario. Si A gira como las manecillas del reloj, B gira en el otro sentido.',
      },
    },
    {
      id: 'p-tours',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'La roue A a 40 dents. Elle entraîne la roue B, qui a 10 dents. Quand A fait 1 tour, combien de tours fait B ?',
        es: 'La rueda A tiene 40 dientes. Mueve la rueda B, que tiene 10 dientes. Cuando A da 1 vuelta, ¿cuántas vueltas da B?',
      },
      answers: ['4'],
      suffix: { fr: 'tours', es: 'vueltas' },
      hint: {
        fr: 'Combien de dents de A passent en un tour ? Combien de fois 10 dents cela fait-il ?',
        es: '¿Cuántos dientes de A pasan en una vuelta? ¿Cuántas veces 10 dientes son?',
      },
      explanation: {
        fr: 'En un tour, les 40 dents de A passent. B a 10 dents et 40 = 4 × 10 : B fait 4 tours.',
        es: 'En una vuelta pasan los 40 dientes de A. B tiene 10 dientes y 40 = 4 × 10: B da 4 vueltas.',
      },
    },
    {
      id: 'p-trois-roues',
      kind: 'truefalse',
      prompt: {
        fr: 'Trois roues dentées sont en ligne : A entraîne B, qui entraîne C. La roue C tourne dans le même sens que la roue A.',
        es: 'Tres ruedas dentadas están en fila: A mueve a B, que mueve a C. La rueda C gira en el mismo sentido que la rueda A.',
      },
      answer: true,
      hint: {
        fr: 'Le sens change chaque fois que deux roues s’engrènent. Combien de fois change-t-il ici ?',
        es: 'El sentido cambia cada vez que dos ruedas engranan. ¿Cuántas veces cambia aquí?',
      },
      explanation: {
        fr: 'Vrai. A et B tournent en sens contraire, puis B et C aussi. Le sens a changé deux fois : C tourne comme A.',
        es: 'Verdadero. A y B giran en sentido contrario, y luego B y C también. El sentido cambió dos veces: C gira como A.',
      },
    },
    {
      id: 'p-levier',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les phrases sur le levier.',
        es: 'Completa las frases sobre la palanca.',
      },
      text: {
        fr: 'Un levier tourne autour de son {1}. Pour soulever une charge avec le moins d’effort, je place ce point {2} de la charge.',
        es: 'Una palanca gira alrededor de su {1}. Para levantar una carga con el menor esfuerzo, pongo ese punto {2} de la carga.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'point d’appui', es: 'punto de apoyo' },
            { fr: 'manche', es: 'mango' },
            { fr: 'poids', es: 'peso' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'près', es: 'cerca' },
            { fr: 'loin', es: 'lejos' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Repense à l’expérience de la règle et du crayon.',
        es: 'Recuerda el experimento de la regla y el lápiz.',
      },
      explanation: {
        fr: 'Le levier tourne autour du point d’appui. Plus ce point est près de la charge, moins on force ; en échange, on appuie sur une plus grande distance.',
        es: 'La palanca gira alrededor del punto de apoyo. Cuanto más cerca de la carga está ese punto, menos fuerza se hace; a cambio, se empuja a lo largo de una distancia mayor.',
      },
    },
    {
      id: 'p-ordre-algorithme',
      kind: 'order',
      prompt: {
        fr: 'Range les instructions de cet algorithme pour planter une graine.',
        es: 'Ordena las instrucciones de este algoritmo para sembrar una semilla.',
      },
      items: [
        {
          id: 'remplir',
          text: {
            fr: 'Remplir un pot de terre.',
            es: 'Llenar una maceta con tierra.',
          },
        },
        {
          id: 'trou',
          text: {
            fr: 'Faire un trou avec le doigt.',
            es: 'Hacer un hueco con el dedo.',
          },
        },
        {
          id: 'graine',
          text: {
            fr: 'Poser la graine dans le trou.',
            es: 'Poner la semilla en el hueco.',
          },
        },
        {
          id: 'recouvrir',
          text: {
            fr: 'Recouvrir la graine de terre.',
            es: 'Cubrir la semilla con tierra.',
          },
        },
        {
          id: 'arroser',
          text: { fr: 'Arroser doucement.', es: 'Regar con cuidado.' },
        },
      ],
      hint: {
        fr: 'Imagine-toi en train de le faire : de quoi as-tu besoin avant de creuser un trou ?',
        es: 'Imagina que lo estás haciendo: ¿qué necesitas antes de hacer un hueco?',
      },
      explanation: {
        fr: 'Sans terre, pas de trou ; sans trou, la graine reste dessus. On arrose à la fin, quand la graine est couverte, pour que l’eau ne l’emporte pas.',
        es: 'Sin tierra no hay hueco; sin hueco, la semilla queda encima. Se riega al final, cuando la semilla está cubierta, para que el agua no se la lleve.',
      },
    },
    {
      id: 'p-programme',
      kind: 'choice',
      prompt: {
        fr: 'Le robot regarde vers la droite de l’écran. L’étoile est 2 cases plus à droite, puis 1 case plus haut. Quel programme l’amène sur l’étoile ?',
        es: 'El robot mira hacia la derecha de la pantalla. La estrella está 2 casillas más a la derecha y luego 1 casilla más arriba. ¿Qué programa lo lleva a la estrella?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'avancer, avancer, tourner à gauche, avancer',
            es: 'avanzar, avanzar, girar a la izquierda, avanzar',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'avancer, avancer, tourner à droite, avancer',
            es: 'avanzar, avanzar, girar a la derecha, avanzar',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'tourner à gauche, avancer, avancer, avancer',
            es: 'girar a la izquierda, avanzar, avanzar, avanzar',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'avancer, tourner à gauche, avancer, avancer',
            es: 'avanzar, girar a la izquierda, avanzar, avanzar',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Suis le chemin avec ton doigt. Pour monter, place-toi dans le dos du robot : de quel côté est le haut de l’écran ?',
        es: 'Sigue el camino con el dedo. Para subir, ponte detrás del robot: ¿de qué lado está la parte de arriba de la pantalla?',
      },
      explanation: {
        fr: 'Deux pas vers la droite, puis le robot doit monter. Tourné vers la droite, il a le haut de l’écran à sa gauche : tourner à gauche, puis avancer une fois. « Tourner à droite » l’enverrait vers le bas.',
        es: 'Dos pasos a la derecha y luego el robot debe subir. Mirando a la derecha, tiene la parte de arriba de la pantalla a su izquierda: girar a la izquierda y avanzar una vez. «Girar a la derecha» lo mandaría hacia abajo.',
      },
    },
    {
      id: 'p-boucle-equivalente',
      kind: 'choice',
      prompt: {
        fr: 'Quel programme fait le même trajet que : avancer, avancer, tourner à droite, avancer, avancer, tourner à droite, avancer, avancer, tourner à droite ?',
        es: '¿Qué programa hace el mismo recorrido que: avanzar, avanzar, girar a la derecha, avanzar, avanzar, girar a la derecha, avanzar, avanzar, girar a la derecha?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Répéter 3 fois : avancer, avancer, tourner à droite',
            es: 'Repetir 3 veces: avanzar, avanzar, girar a la derecha',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Répéter 2 fois : avancer, avancer, tourner à droite',
            es: 'Repetir 2 veces: avanzar, avanzar, girar a la derecha',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Répéter 3 fois : avancer, tourner à droite',
            es: 'Repetir 3 veces: avanzar, girar a la derecha',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Répéter 9 fois : avancer',
            es: 'Repetir 9 veces: avanzar',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Cherche le groupe de blocs qui revient, puis compte combien de fois il revient.',
        es: 'Busca el grupo de bloques que se repite y luego cuenta cuántas veces aparece.',
      },
      explanation: {
        fr: 'Le motif « avancer, avancer, tourner à droite » revient 3 fois. La boucle le répète 3 fois : même trajet, moins de blocs. 9, c’est le nombre de blocs, pas le nombre de motifs.',
        es: 'El patrón «avanzar, avanzar, girar a la derecha» aparece 3 veces. El bucle lo repite 3 veces: mismo recorrido, menos bloques. 9 es el número de bloques, no el número de patrones.',
      },
    },
    {
      id: 'p-compter-cases',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le robot suit ce programme : « Répéter 3 fois : avancer, avancer, tourner à gauche ». De combien de cases avance-t-il en tout ?',
        es: 'El robot sigue este programa: «Repetir 3 veces: avanzar, avanzar, girar a la izquierda». ¿Cuántas casillas avanza en total?',
      },
      answers: ['6'],
      suffix: { fr: 'cases', es: 'casillas' },
      hint: {
        fr: 'Compte les « avancer » dans la boucle, puis regarde le nombre de répétitions.',
        es: 'Cuenta los «avanzar» dentro del bucle y luego mira el número de repeticiones.',
      },
      explanation: {
        fr: 'Chaque tour de boucle contient 2 « avancer ». 3 tours : 3 × 2 = 6 cases. « Tourner à gauche » ne fait pas changer de case.',
        es: 'Cada vuelta del bucle tiene 2 «avanzar». 3 vueltas: 3 × 2 = 6 casillas. «Girar a la izquierda» no hace cambiar de casilla.',
      },
    },
    {
      id: 'p-velo',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Sur le vélo de Kofi, le plateau des pédales a 48 dents et le pignon de la roue arrière en a 16. Kofi fait un tour de pédales. Combien de tours fait la roue arrière ?',
        es: 'En la bicicleta de Kofi, el plato de los pedales tiene 48 dientes y el piñón de la rueda trasera tiene 16. Kofi da una vuelta de pedales. ¿Cuántas vueltas da la rueda trasera?',
      },
      answers: ['3'],
      suffix: { fr: 'tours', es: 'vueltas' },
      hint: {
        fr: 'La chaîne fait passer autant de dents sur le plateau que sur le pignon. Combien de fois 16 y a-t-il dans 48 ?',
        es: 'La cadena hace pasar tantos dientes en el plato como en el piñón. ¿Cuántas veces cabe 16 en 48?',
      },
      explanation: {
        fr: 'Un tour de pédales fait passer 48 dents. Le pignon en a 16 et 48 = 3 × 16 : il fait 3 tours. La roue arrière tourne avec lui.',
        es: 'Una vuelta de pedales hace pasar 48 dientes. El piñón tiene 16 y 48 = 3 × 16: da 3 vueltas. La rueda trasera gira con él.',
      },
    },
    {
      id: 'p-boucle-douze',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Lucía veut faire avancer le robot de 12 cases en ligne droite. Elle écrit : « Répéter ? fois : avancer, avancer, avancer ». Quel nombre doit-elle mettre à la place du point d’interrogation ?',
        es: 'Lucía quiere que el robot avance 12 casillas en línea recta. Escribe: «Repetir ? veces: avanzar, avanzar, avanzar». ¿Qué número debe poner en lugar del signo de pregunta?',
      },
      answers: ['4'],
      hint: {
        fr: 'Chaque tour de boucle fait avancer le robot de 3 cases. Combien de fois 3 dans 12 ?',
        es: 'Cada vuelta del bucle hace avanzar al robot 3 casillas. ¿Cuántas veces cabe 3 en 12?',
      },
      explanation: {
        fr: '12 = 4 × 3. Avec 4 répétitions de trois « avancer », le robot avance de 12 cases.',
        es: '12 = 4 × 3. Con 4 repeticiones de tres «avanzar», el robot avanza 12 casillas.',
      },
    },
  ],
  quiz: [
    {
      id: 'q-usage-fonctionnement',
      kind: 'classify',
      prompt: {
        fr: 'Voici des phrases sur un taille-crayon. Range chacune.',
        es: 'Estas son frases sobre un sacapuntas. Clasifica cada una.',
      },
      categories: [
        {
          id: 'usage',
          label: { fr: 'À quoi il sert', es: 'Para qué sirve' },
        },
        {
          id: 'fonctionnement',
          label: { fr: 'Comment il fonctionne', es: 'Cómo funciona' },
        },
      ],
      items: [
        {
          id: 'pointe',
          text: {
            fr: 'Il sert à tailler la pointe d’un crayon.',
            es: 'Sirve para sacarle punta a un lápiz.',
          },
          category: 'usage',
        },
        {
          id: 'lame',
          text: {
            fr: 'Une lame fixée en biais coupe le bois quand on tourne le crayon.',
            es: 'Una cuchilla fija e inclinada corta la madera cuando se gira el lápiz.',
          },
          category: 'fonctionnement',
        },
        {
          id: 'cone',
          text: {
            fr: 'Un trou en forme de cône guide le crayon vers la lame.',
            es: 'Un agujero en forma de cono guía el lápiz hacia la cuchilla.',
          },
          category: 'fonctionnement',
        },
        {
          id: 'mine',
          text: {
            fr: 'On l’utilise quand la mine du crayon est usée.',
            es: 'Se usa cuando la mina del lápiz está gastada.',
          },
          category: 'usage',
        },
      ],
      explanation: {
        fr: 'Les phrases sur la pointe et sur la mine usée disent à quoi sert l’objet : sa fonction d’usage. Les phrases sur la lame et sur le trou décrivent ses pièces : son fonctionnement.',
        es: 'Las frases sobre la punta y sobre la mina gastada dicen para qué sirve el objeto: su función de uso. Las frases sobre la cuchilla y sobre el agujero describen sus piezas: su funcionamiento.',
      },
    },
    {
      id: 'q-engrenage-tours',
      kind: 'choice',
      prompt: {
        fr: 'La roue A a 15 dents et la roue B en a 45. Elles s’engrènent. A fait 3 tours. Combien de tours fait B ?',
        es: 'La rueda A tiene 15 dientes y la rueda B tiene 45. Engranan entre sí. A da 3 vueltas. ¿Cuántas vueltas da B?',
      },
      options: [
        { id: 'un', text: { fr: '1 tour', es: '1 vuelta' } },
        { id: 'trois', text: { fr: '3 tours', es: '3 vueltas' } },
        { id: 'neuf', text: { fr: '9 tours', es: '9 vueltas' } },
        { id: 'quarante-cinq', text: { fr: '45 tours', es: '45 vueltas' } },
      ],
      answer: 'un',
      explanation: {
        fr: 'En 3 tours, A fait passer 3 × 15 = 45 dents. B a 45 dents : elle fait 1 tour. La grande roue tourne moins vite que la petite.',
        es: 'En 3 vueltas, A hace pasar 3 × 15 = 45 dientes. B tiene 45 dientes: da 1 vuelta. La rueda grande gira más lento que la pequeña.',
      },
    },
    {
      id: 'q-chaine',
      kind: 'truefalse',
      prompt: {
        fr: 'Sur un vélo, le plateau et le pignon reliés par la chaîne tournent en sens contraire.',
        es: 'En una bicicleta, el plato y el piñón unidos por la cadena giran en sentido contrario.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le plateau et le pignon ne se touchent pas : la chaîne les entraîne dans le même sens. Seules deux roues dentées qui se touchent tournent en sens contraire.',
        es: 'Falso. El plato y el piñón no se tocan: la cadena los mueve en el mismo sentido. Solo dos ruedas dentadas que se tocan giran en sentido contrario.',
      },
    },
    {
      id: 'q-balancoire',
      kind: 'choice',
      prompt: {
        fr: 'Malik est plus lourd que sa petite sœur. Ils veulent rester en équilibre sur une balançoire à bascule. Où Malik doit-il s’asseoir ?',
        es: 'Malik pesa más que su hermana menor. Quieren quedar en equilibrio en un subibaja. ¿Dónde debe sentarse Malik?',
      },
      options: [
        {
          id: 'pres',
          text: {
            fr: 'Plus près de l’axe que sa sœur',
            es: 'Más cerca del eje que su hermana',
          },
        },
        {
          id: 'loin',
          text: {
            fr: 'Plus loin de l’axe que sa sœur',
            es: 'Más lejos del eje que su hermana',
          },
        },
        {
          id: 'pareil',
          text: {
            fr: 'À la même distance de l’axe qu’elle',
            es: 'A la misma distancia del eje que ella',
          },
        },
      ],
      answer: 'pres',
      explanation: {
        fr: 'Près du point d’appui, un poids lourd fait moins pencher le levier. En s’approchant de l’axe, Malik équilibre le poids plus léger de sa sœur, assise plus loin.',
        es: 'Cerca del punto de apoyo, un peso grande inclina menos la palanca. Al acercarse al eje, Malik equilibra el peso menor de su hermana, que está sentada más lejos.',
      },
    },
    {
      id: 'q-algorithme',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’un algorithme ?',
        es: '¿Qué es un algoritmo?',
      },
      options: [
        {
          id: 'suite',
          text: {
            fr: 'Une suite d’instructions, dans un ordre précis, pour atteindre un but',
            es: 'Una serie de instrucciones, en un orden preciso, para lograr un objetivo',
          },
        },
        {
          id: 'machine',
          text: {
            fr: 'Une machine qui obéit aux ordres',
            es: 'Una máquina que obedece órdenes',
          },
        },
        {
          id: 'desordre',
          text: {
            fr: 'Des instructions qu’on peut suivre dans n’importe quel ordre',
            es: 'Instrucciones que se pueden seguir en cualquier orden',
          },
        },
        {
          id: 'dessin',
          text: {
            fr: 'Le dessin d’un objet technique',
            es: 'El dibujo de un objeto técnico',
          },
        },
      ],
      answer: 'suite',
      explanation: {
        fr: 'Un algorithme est une suite d’instructions dont l’ordre compte. Le robot est la machine qui exécute le programme ; il n’est pas l’algorithme.',
        es: 'Un algoritmo es una serie de instrucciones cuyo orden importa. El robot es la máquina que ejecuta el programa; no es el algoritmo.',
      },
    },
    {
      id: 'q-robot-tourner',
      kind: 'choice',
      prompt: {
        fr: 'Le robot regarde vers le haut de l’écran. L’étoile est sur la case juste à côté de lui, à droite sur l’écran. Quel programme l’y amène ?',
        es: 'El robot mira hacia arriba en la pantalla. La estrella está en la casilla de al lado, a la derecha en la pantalla. ¿Qué programa lo lleva hasta allí?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'tourner à droite, avancer',
            es: 'girar a la derecha, avanzar',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'avancer, tourner à droite',
            es: 'avanzar, girar a la derecha',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'tourner à gauche, avancer',
            es: 'girar a la izquierda, avanzar',
          },
        },
        { id: 'd', text: { fr: 'avancer', es: 'avanzar' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'Tourné vers le haut, le robot a sa droite du côté droit de l’écran. Il tourne d’abord sur place, puis avance d’une case. Dans l’autre ordre, il monte d’une case et rate l’étoile.',
        es: 'Mirando hacia arriba, el robot tiene su derecha del lado derecho de la pantalla. Primero gira en su lugar y luego avanza una casilla. En el otro orden, sube una casilla y no llega a la estrella.',
      },
    },
    {
      id: 'q-boucle',
      kind: 'cloze',
      prompt: {
        fr: 'Écris ce programme avec une boucle : avancer, tourner à droite, avancer, tourner à droite, avancer, tourner à droite, avancer, tourner à droite.',
        es: 'Escribe este programa con un bucle: avanzar, girar a la derecha, avanzar, girar a la derecha, avanzar, girar a la derecha, avanzar, girar a la derecha.',
      },
      text: {
        fr: 'Répéter {1} fois : {2}',
        es: 'Repetir {1} veces: {2}',
      },
      gaps: [
        { id: '1', options: ['2', '4', '8'], answer: 1 },
        {
          id: '2',
          options: [
            {
              fr: 'avancer, tourner à droite',
              es: 'avanzar, girar a la derecha',
            },
            { fr: 'avancer', es: 'avanzar' },
            { fr: 'tourner à droite', es: 'girar a la derecha' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Le motif « avancer, tourner à droite » revient 4 fois. 8, c’est le nombre de blocs, pas le nombre de fois où le motif revient.',
        es: 'El patrón «avanzar, girar a la derecha» aparece 4 veces. 8 es el número de bloques, no el número de veces que aparece el patrón.',
      },
    },
    {
      id: 'q-transmission',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque objet à ce qui transmet son mouvement.',
        es: 'Une cada objeto con lo que transmite su movimiento.',
      },
      pairs: [
        {
          id: 'velo',
          left: { fr: 'vélo', es: 'bicicleta' },
          right: { fr: 'une chaîne', es: 'una cadena' },
        },
        {
          id: 'batteur',
          left: {
            fr: 'batteur à œufs à manivelle',
            es: 'batidor de huevos de manivela',
          },
          right: { fr: 'des roues dentées', es: 'ruedas dentadas' },
        },
        {
          id: 'balancoire',
          left: { fr: 'balançoire à bascule', es: 'subibaja' },
          right: { fr: 'un levier', es: 'una palanca' },
        },
      ],
      explanation: {
        fr: 'La chaîne du vélo relie le plateau au pignon. Dans le batteur, la grande roue dentée entraîne les petites. La planche de la balançoire est un levier qui tourne autour de son axe.',
        es: 'La cadena de la bicicleta une el plato con el piñón. En el batidor, la rueda dentada grande mueve las pequeñas. La tabla del subibaja es una palanca que gira alrededor de su eje.',
      },
    },
  ],
  flashcards: [
    {
      id: 'objet-technique',
      front: {
        fr: 'Qu’est-ce qu’un objet technique ?',
        es: '¿Qué es un objeto técnico?',
      },
      back: {
        fr: 'Un objet fabriqué par l’être humain pour répondre à un besoin.',
        es: 'Un objeto fabricado por el ser humano para responder a una necesidad.',
      },
    },
    {
      id: 'sens-engrenage',
      front: {
        fr: 'Deux roues dentées s’engrènent. Dans quel sens tournent-elles ?',
        es: 'Dos ruedas dentadas engranan. ¿En qué sentido giran?',
      },
      back: {
        fr: 'En sens contraire l’une de l’autre.',
        es: 'En sentido contrario una de la otra.',
      },
    },
    {
      id: 'vitesse-engrenage',
      front: {
        fr: 'Quelle roue dentée tourne le plus vite ?',
        es: '¿Qué rueda dentada gira más rápido?',
      },
      back: {
        fr: 'Celle qui a le moins de dents.',
        es: 'La que tiene menos dientes.',
      },
    },
    {
      id: 'levier',
      front: {
        fr: 'Où placer le point d’appui d’un levier pour forcer le moins ?',
        es: '¿Dónde poner el punto de apoyo de una palanca para hacer menos fuerza?',
      },
      back: {
        fr: 'Près de la charge à soulever.',
        es: 'Cerca de la carga que hay que levantar.',
      },
    },
    {
      id: 'algorithme',
      front: {
        fr: 'Qu’est-ce qu’un algorithme ?',
        es: '¿Qué es un algoritmo?',
      },
      back: {
        fr: 'Une suite d’instructions, dans un ordre précis, pour atteindre un but.',
        es: 'Una serie de instrucciones, en un orden preciso, para lograr un objetivo.',
      },
    },
    {
      id: 'boucle',
      front: {
        fr: 'À quoi sert une boucle dans un programme ?',
        es: '¿Para qué sirve un bucle en un programa?',
      },
      back: {
        fr: 'À répéter les mêmes instructions plusieurs fois.',
        es: 'Para repetir las mismas instrucciones varias veces.',
      },
    },
  ],
}
