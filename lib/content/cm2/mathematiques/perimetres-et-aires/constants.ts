import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_PERIMETRES_ET_AIRES: Lesson = {
  slug: 'perimetres-et-aires',
  title: {
    fr: 'Mesurer le tour et la surface : périmètre et aire',
    es: 'Medir el contorno y la superficie: perímetro y área',
  },
  summary: {
    fr: 'Le périmètre mesure le tour d’une figure, l’aire mesure sa surface. Tu vas calculer l’un et l’autre, en cm et en cm², sans les confondre.',
    es: 'El perímetro mide el contorno de una figura y el área mide su superficie. Vas a calcular uno y otra, en cm y en cm², sin confundirlos.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais distinguer le périmètre et l’aire d’une figure.',
      es: 'Sé distinguir el perímetro y el área de una figura.',
    },
    {
      fr: 'Je sais calculer le périmètre d’un polygone en additionnant ses côtés.',
      es: 'Sé calcular el perímetro de un polígono sumando sus lados.',
    },
    {
      fr: 'Je sais trouver l’aire d’un carré ou d’un rectangle en comptant des carreaux, puis en multipliant.',
      es: 'Sé encontrar el área de un cuadrado o de un rectángulo contando cuadritos y luego multiplicando.',
    },
    {
      fr: 'Je sais utiliser les unités d’aire cm², dm² et m², et passer de l’une à l’autre.',
      es: 'Sé usar las unidades de área cm², dm² y m², y pasar de una a otra.',
    },
    {
      fr: 'Je sais que deux figures de même aire peuvent avoir des périmètres différents.',
      es: 'Sé que dos figuras con la misma área pueden tener perímetros diferentes.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'tour-ou-surface',
      title: {
        fr: 'Le tour ou la surface ?',
        es: '¿El contorno o la superficie?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Yasmine prépare un potager rectangulaire. Elle a besoin de deux mesures. Pour poser un grillage tout autour, elle mesure le **tour** du potager. Pour savoir combien de graines semer, elle mesure la **surface** de terre à l’intérieur.\n\nLa longueur du tour s’appelle le **périmètre**. La mesure de la surface s’appelle l’**aire**.',
            es: 'Yasmine prepara una huerta rectangular. Necesita dos medidas. Para poner una malla alrededor, mide el **contorno** de la huerta. Para saber cuántas semillas sembrar, mide la **superficie** de tierra que hay adentro.\n\nLa longitud del contorno se llama *périmètre* (**perímetro**). La medida de la superficie se llama *aire* (**área**).',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un potager de 5 m sur 3 m',
            es: 'Una huerta de 5 m por 3 m',
          },
          visual: {
            kind: 'rectangle',
            width: 5,
            height: 3,
            unit: 'm',
            grid: true,
          },
          caption: {
            fr: 'Le périmètre suit le bord : 5 + 3 + 5 + 3 = 16 m. L’aire compte les carrés à l’intérieur : 15 carrés de 1 m de côté.',
            es: 'El perímetro sigue el borde: 5 + 3 + 5 + 3 = 16 m. El área cuenta los cuadrados de adentro: 15 cuadrados de 1 m de lado.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Deux grandeurs, deux sortes d’unités',
            es: 'Dos magnitudes, dos tipos de unidades',
          },
          body: {
            fr: 'Le périmètre est une **longueur** : il se mesure en cm, en m, en km. L’aire est une **surface** : elle se mesure en carrés, avec des unités comme le cm² ou le m².',
            es: 'El perímetro es una **longitud**: se mide en cm, en m, en km. El área es una **superficie**: se mide en cuadrados, con unidades como el cm² o el m².',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-situations',
            kind: 'classify',
            prompt: {
              fr: 'Pour chaque travail, faut-il connaître un périmètre ou une aire ?',
              es: 'Para cada trabajo, ¿hay que conocer un perímetro o un área?',
            },
            categories: [
              {
                id: 'perimetre',
                label: { fr: 'Un périmètre', es: 'Un perímetro' },
              },
              { id: 'aire', label: { fr: 'Une aire', es: 'Un área' } },
            ],
            items: [
              {
                id: 'cloture',
                text: {
                  fr: 'poser une clôture autour d’un champ',
                  es: 'poner una cerca alrededor de un terreno',
                },
                category: 'perimetre',
              },
              {
                id: 'peinture',
                text: { fr: 'peindre un mur', es: 'pintar una pared' },
                category: 'aire',
              },
              {
                id: 'ruban',
                text: {
                  fr: 'coudre un ruban au bord d’une nappe',
                  es: 'coser una cinta en el borde de un mantel',
                },
                category: 'perimetre',
              },
              {
                id: 'carrelage',
                text: {
                  fr: 'poser du carrelage dans une cuisine',
                  es: 'poner cerámica en el piso de una cocina',
                },
                category: 'aire',
              },
              {
                id: 'cadre',
                text: {
                  fr: 'fabriquer le cadre d’une photo',
                  es: 'fabricar el marco de una foto',
                },
                category: 'perimetre',
              },
              {
                id: 'gazon',
                text: {
                  fr: 'semer du gazon sur un terrain',
                  es: 'sembrar césped en un terreno',
                },
                category: 'aire',
              },
            ],
            hint: {
              fr: 'Demande-toi si le travail suit le bord ou s’il recouvre tout l’intérieur.',
              es: 'Pregúntate si el trabajo sigue el borde o si cubre todo el interior.',
            },
            explanation: {
              fr: 'Une clôture, un ruban et un cadre suivent le bord : c’est le périmètre. La peinture, le carrelage et le gazon recouvrent l’intérieur : c’est l’aire.',
              es: 'Una cerca, una cinta y un marco siguen el borde: es el perímetro. La pintura, la cerámica y el césped cubren el interior: es el área.',
            },
          },
        },
      ],
    },
    {
      id: 'calculer-un-perimetre',
      title: { fr: 'Calculer un périmètre', es: 'Calcular un perímetro' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Imagine une fourmi qui fait le tour d’une figure en marchant sur le bord. Le périmètre est la longueur de sa promenade.\n\nPour un **polygone**, une figure fermée aux côtés droits, on additionne les longueurs de tous les côtés.',
            es: 'Imagina una hormiga que le da la vuelta a una figura caminando por el borde. El perímetro es la longitud de su paseo.\n\nPara un *polygone* (**polígono**), una figura cerrada de lados rectos, se suman las longitudes de todos los lados.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le périmètre d’un rectangle de 6 cm sur 4 cm',
            es: 'El perímetro de un rectángulo de 6 cm por 4 cm',
          },
          steps: [
            {
              text: {
                fr: 'Le rectangle a quatre côtés : deux longueurs de 6 cm et deux largeurs de 4 cm.',
                es: 'El rectángulo tiene cuatro lados: dos largos de 6 cm y dos anchos de 4 cm.',
              },
              visual: { kind: 'rectangle', width: 6, height: 4, unit: 'cm' },
            },
            {
              text: {
                fr: 'On additionne les quatre côtés : 6 + 4 + 6 + 4 = 20.',
                es: 'Se suman los cuatro lados: 6 + 4 + 6 + 4 = 20.',
              },
            },
            {
              text: {
                fr: 'Le périmètre mesure **20 cm**. On peut aussi additionner la longueur et la largeur, puis doubler : 2 × (6 + 4) = 20.',
                es: 'El perímetro mide **20 cm**. También se puede sumar el largo y el ancho y luego duplicar: 2 × (6 + 4) = 20.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Un raccourci pour le carré',
            es: 'Un atajo para el cuadrado',
          },
          body: {
            fr: 'Un carré a quatre côtés égaux : son périmètre vaut 4 fois son côté. Pour un carré de 7 cm de côté, 4 × 7 = 28 cm.',
            es: 'Un cuadrado tiene cuatro lados iguales: su perímetro vale 4 veces su lado. Para un cuadrado de 7 cm de lado, 4 × 7 = 28 cm.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Aucun côté oublié', es: 'Ningún lado olvidado' },
          body: {
            fr: 'Sur le dessin d’un rectangle, deux mesures seulement sont écrites, mais la figure a quatre côtés. Additionner 6 + 4 donne la moitié du tour. Vérifie aussi que tous les côtés sont dans la même unité.',
            es: 'En el dibujo de un rectángulo solo hay dos medidas escritas, pero la figura tiene cuatro lados. Sumar 6 + 4 da la mitad del contorno. Comprueba también que todos los lados estén en la misma unidad.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-perimetre-rectangle',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Quel est le périmètre d’un rectangle de 9 cm de long et 5 cm de large ?',
              es: '¿Cuál es el perímetro de un rectángulo de 9 cm de largo y 5 cm de ancho?',
            },
            answers: ['28'],
            suffix: 'cm',
            hint: {
              fr: 'Le rectangle a deux longueurs et deux largeurs.',
              es: 'El rectángulo tiene dos largos y dos anchos.',
            },
            explanation: {
              fr: '9 + 5 + 9 + 5 = 28 cm. Le nombre 14 serait la moitié du tour, et 45 serait l’aire.',
              es: '9 + 5 + 9 + 5 = 28 cm. El número 14 sería la mitad del contorno, y 45 sería el área.',
            },
          },
        },
      ],
    },
    {
      id: 'compter-les-carreaux',
      title: {
        fr: 'Trouver une aire en comptant des carreaux',
        es: 'Encontrar un área contando cuadritos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour mesurer une aire, on choisit un carré comme unité. On compte combien de ces carrés recouvrent la figure, sans laisser de trou et sans les superposer.\n\nUn carré de 1 cm de côté a une aire de **1 centimètre carré**. On écrit **1 cm²**.',
            es: 'Para medir un área, se elige un cuadrado como unidad. Se cuenta cuántos de esos cuadrados cubren la figura, sin dejar huecos y sin encimarlos.\n\nUn cuadrado de 1 cm de lado tiene un área de **1 centímetro cuadrado**. Se escribe **1 cm²**.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un rectangle de 6 cm sur 4 cm',
            es: 'Un rectángulo de 6 cm por 4 cm',
          },
          visual: { kind: 'grid', rows: 4, cols: 6, filled: 24 },
          caption: {
            fr: 'Chaque carreau mesure 1 cm de côté. Il y a 4 rangées de 6 carreaux : 4 × 6 = 24. L’aire du rectangle est 24 cm².',
            es: 'Cada cuadrito mide 1 cm de lado. Hay 4 filas de 6 cuadritos: 4 × 6 = 24. El área del rectángulo es 24 cm².',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Aire du rectangle et du carré',
            es: 'Área del rectángulo y del cuadrado',
          },
          body: {
            fr: 'Compter les carreaux un par un est long. Mesure la longueur et la largeur **dans la même unité**, puis multiplie-les : c’est le nombre de carreaux d’une rangée multiplié par le nombre de rangées.\n\nUn rectangle de 6 cm sur 4 cm a une aire de 6 × 4 = 24 cm². Un carré de 5 cm de côté a une aire de 5 × 5 = 25 cm².',
            es: 'Contar los cuadritos uno por uno toma mucho tiempo. Mide el largo y el ancho **en la misma unidad** y luego multiplícalos: es el número de cuadritos de una fila multiplicado por el número de filas.\n\nUn rectángulo de 6 cm por 4 cm tiene un área de 6 × 4 = 24 cm². Un cuadrado de 5 cm de lado tiene un área de 5 × 5 = 25 cm².',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis des rectangles et compte leurs carreaux',
            es: 'Construye rectángulos y cuenta sus cuadritos',
          },
          lab: { id: 'area-grid', mode: 'rectangle' },
          caption: {
            fr: 'Change la longueur et la largeur. Regarde comment l’aire et le périmètre changent chacun à leur façon.',
            es: 'Cambia el largo y el ancho. Mira cómo el área y el perímetro cambian cada uno a su manera.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Et en sixième ?', es: '¿Y en sixième?' },
          body: {
            fr: 'En 6e, tu écriras cette règle sous la forme d’une formule à connaître par cœur. En CM2, retiens d’où elle vient : des rangées de carreaux.',
            es: 'En *sixième* (el año que sigue al CM2), vas a escribir esta regla como una fórmula para saber de memoria. En CM2, recuerda de dónde viene: de las filas de cuadritos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-aire-rectangle',
            kind: 'choice',
            prompt: {
              fr: 'Un rectangle mesure 8 cm de long et 3 cm de large. Quelle est son aire ?',
              es: 'Un rectángulo mide 8 cm de largo y 3 cm de ancho. ¿Cuál es su área?',
            },
            options: [
              { id: 'a', text: '24 cm²' },
              { id: 'b', text: '22 cm²' },
              { id: 'c', text: '11 cm²' },
              { id: 'd', text: '24 cm' },
            ],
            answer: 'a',
            hint: {
              fr: 'Imagine 3 rangées de 8 carreaux de 1 cm de côté.',
              es: 'Imagina 3 filas de 8 cuadritos de 1 cm de lado.',
            },
            explanation: {
              fr: '3 rangées de 8 carreaux : 3 × 8 = 24 carreaux, donc 24 cm². Le nombre 22 est le périmètre, et une aire ne s’écrit pas en cm.',
              es: '3 filas de 8 cuadritos: 3 × 8 = 24 cuadritos, o sea 24 cm². El número 22 es el perímetro, y un área no se escribe en cm.',
            },
          },
        },
      ],
    },
    {
      id: 'unites-d-aire',
      title: {
        fr: 'Les unités d’aire : cm², dm², m²',
        es: 'Las unidades de área: cm², dm², m²',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le cm² convient pour une carte à jouer ou une page de cahier. Pour une chambre ou un terrain, on prend un carré plus grand : le **mètre carré** (m²), un carré de 1 m de côté.\n\nEntre les deux, le **décimètre carré** (dm²) est un carré de 1 dm de côté, c’est-à-dire 10 cm.',
            es: 'El cm² sirve para un naipe o una página de cuaderno. Para un cuarto o un terreno se toma un cuadrado más grande: el **metro cuadrado** (m²), un cuadrado de 1 m de lado.\n\nEntre los dos, el **decímetro cuadrado** (dm²) es un cuadrado de 1 dm de lado, es decir, 10 cm.',
          },
        },
        {
          kind: 'visual',
          title: { fr: '1 dm² = 100 cm²', es: '1 dm² = 100 cm²' },
          visual: { kind: 'grid', rows: 10, cols: 10, filled: 100 },
          caption: {
            fr: 'Un carré de 1 dm de côté contient 10 rangées de 10 carrés de 1 cm de côté : 10 × 10 = 100.',
            es: 'Un cuadrado de 1 dm de lado contiene 10 filas de 10 cuadrados de 1 cm de lado: 10 × 10 = 100.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'De la même façon, 1 m = 10 dm. Un carré de 1 m de côté contient donc 10 rangées de 10 dm² : **1 m² = 100 dm²**.\n\nComme chaque dm² contient 100 cm², 1 m² = 100 × 100 = 10 000 cm².',
            es: 'Del mismo modo, 1 m = 10 dm. Un cuadrado de 1 m de lado contiene entonces 10 filas de 10 dm²: **1 m² = 100 dm²**.\n\nComo cada dm² contiene 100 cm², 1 m² = 100 × 100 = 10 000 cm².',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: '1 m = 100 cm, mais 1 m² ne vaut pas 100 cm². Pour les longueurs, on passe d’une unité à la suivante en multipliant par 10. Pour les aires, on multiplie par 100, car le carré grandit dans deux directions.',
            es: '1 m = 100 cm, pero 1 m² no vale 100 cm². Para las longitudes, se pasa de una unidad a la siguiente multiplicando por 10. Para las áreas se multiplica por 100, porque el cuadrado crece en dos direcciones.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Convertis des aires', es: 'Convierte áreas' },
          lab: { id: 'unit-converter', quantity: 'aire' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-dm2-en-cm2',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Convertis 3 dm² en cm².',
              es: 'Convierte 3 dm² a cm².',
            },
            answers: ['300'],
            suffix: 'cm²',
            hint: {
              fr: 'Combien de cm² y a-t-il dans un seul dm² ?',
              es: '¿Cuántos cm² hay en un solo dm²?',
            },
            explanation: {
              fr: '1 dm² = 100 cm², donc 3 dm² = 3 × 100 = 300 cm².',
              es: '1 dm² = 100 cm², así que 3 dm² = 3 × 100 = 300 cm².',
            },
          },
        },
      ],
    },
    {
      id: 'figures-composees',
      title: {
        fr: 'Découper une figure en rectangles',
        es: 'Cortar una figura en rectángulos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le plan d’une maison a souvent la forme d’un L. Cette figure n’est ni un carré ni un rectangle, mais on peut la découper en deux morceaux que l’on sait mesurer. On calcule l’aire de chaque morceau, puis on additionne.',
            es: 'El plano de una casa muchas veces tiene forma de L. Esa figura no es ni un cuadrado ni un rectángulo, pero se puede cortar en dos pedazos que sí sabemos medir. Se calcula el área de cada pedazo y luego se suman.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'L’aire d’une figure en L',
            es: 'El área de una figura en L',
          },
          steps: [
            {
              text: {
                fr: 'Découpe le L en deux morceaux : un rectangle de 6 cm sur 2 cm et un carré de 3 cm de côté.',
                es: 'Corta la L en dos pedazos: un rectángulo de 6 cm por 2 cm y un cuadrado de 3 cm de lado.',
              },
            },
            {
              text: {
                fr: 'Aire du rectangle : 6 × 2 = 12 cm².',
                es: 'Área del rectángulo: 6 × 2 = 12 cm².',
              },
              visual: {
                kind: 'rectangle',
                width: 6,
                height: 2,
                unit: 'cm',
                grid: true,
              },
            },
            {
              text: {
                fr: 'Aire du carré : 3 × 3 = 9 cm².',
                es: 'Área del cuadrado: 3 × 3 = 9 cm².',
              },
              visual: {
                kind: 'rectangle',
                width: 3,
                height: 3,
                unit: 'cm',
                grid: true,
              },
            },
            {
              text: {
                fr: 'Aire du L : 12 + 9 = **21 cm²**.',
                es: 'Área de la L: 12 + 9 = **21 cm²**.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Mesure une figure composée',
            es: 'Mide una figura compuesta',
          },
          lab: { id: 'area-grid', mode: 'compose' },
          caption: {
            fr: 'Cherche les rectangles cachés dans la figure, puis additionne leurs aires.',
            es: 'Busca los rectángulos escondidos en la figura y luego suma sus áreas.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Plusieurs découpages, une seule aire',
            es: 'Varios cortes, una sola área',
          },
          body: {
            fr: 'Un L peut se découper de plusieurs façons. Tous les découpages donnent la même aire : choisis celui dont les calculs sont les plus courts.',
            es: 'Una L se puede cortar de varias maneras. Todos los cortes dan la misma área: elige el que tiene los cálculos más cortos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-figure-composee',
            kind: 'choice',
            prompt: {
              fr: 'Une figure est faite d’un rectangle de 5 cm sur 2 cm collé à un carré de 4 cm de côté. Quelle est son aire ?',
              es: 'Una figura está hecha de un rectángulo de 5 cm por 2 cm pegado a un cuadrado de 4 cm de lado. ¿Cuál es su área?',
            },
            options: [
              { id: 'a', text: '26 cm²' },
              { id: 'b', text: '160 cm²' },
              { id: 'c', text: '30 cm²' },
              { id: 'd', text: '18 cm²' },
            ],
            answer: 'a',
            hint: {
              fr: 'Calcule l’aire de chaque morceau avant de les réunir.',
              es: 'Calcula el área de cada pedazo antes de juntarlos.',
            },
            explanation: {
              fr: 'Rectangle : 5 × 2 = 10 cm². Carré : 4 × 4 = 16 cm². On additionne les deux aires : 10 + 16 = 26 cm².',
              es: 'Rectángulo: 5 × 2 = 10 cm². Cuadrado: 4 × 4 = 16 cm². Se suman las dos áreas: 10 + 16 = 26 cm².',
            },
          },
        },
      ],
    },
    {
      id: 'meme-aire',
      title: {
        fr: 'Même aire, périmètres différents',
        es: 'La misma área, perímetros diferentes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avec 12 carreaux de 1 cm de côté, Tomás construit trois rectangles. Ils ont tous la même aire, 12 cm², puisqu’ils utilisent les mêmes carreaux. Leur tour, lui, change beaucoup.',
            es: 'Con 12 cuadritos de 1 cm de lado, Tomás construye tres rectángulos. Todos tienen la misma área, 12 cm², porque usan los mismos cuadritos. Su contorno, en cambio, cambia mucho.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois rectangles de 12 carreaux',
            es: 'Tres rectángulos de 12 cuadritos',
          },
          headers: [
            { fr: 'Rectangle', es: 'Rectángulo' },
            { fr: 'Aire', es: 'Área' },
            { fr: 'Périmètre', es: 'Perímetro' },
          ],
          rows: [
            [{ fr: '12 cm sur 1 cm', es: '12 cm por 1 cm' }, '12 cm²', '26 cm'],
            [{ fr: '6 cm sur 2 cm', es: '6 cm por 2 cm' }, '12 cm²', '16 cm'],
            [{ fr: '4 cm sur 3 cm', es: '4 cm por 3 cm' }, '12 cm²', '14 cm'],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le rectangle le plus allongé',
            es: 'El rectángulo más alargado',
          },
          visual: {
            kind: 'rectangle',
            width: 12,
            height: 1,
            unit: 'cm',
            grid: true,
          },
          caption: {
            fr: 'Ses 12 carreaux sont alignés. Chaque carreau a au moins deux côtés sur le bord : le périmètre est grand, 26 cm.',
            es: 'Sus 12 cuadritos están en fila. Cada cuadrito tiene al menos dos lados en el borde: el perímetro es grande, 26 cm.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'L’aire et le périmètre ne vont pas ensemble',
            es: 'El área y el perímetro no van juntos',
          },
          body: {
            fr: 'Une figure allongée a un grand tour pour une petite surface. L’inverse existe aussi : un carré de 4 cm de côté et un rectangle de 6 cm sur 2 cm ont le même périmètre, 16 cm. Leurs aires sont pourtant 16 cm² et 12 cm².',
            es: 'Una figura alargada tiene un contorno grande para una superficie pequeña. También existe lo contrario: un cuadrado de 4 cm de lado y un rectángulo de 6 cm por 2 cm tienen el mismo perímetro, 16 cm. Sin embargo, sus áreas son 16 cm² y 12 cm².',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-meme-aire',
            kind: 'truefalse',
            prompt: {
              fr: 'Deux figures qui ont la même aire ont toujours le même périmètre.',
              es: 'Dos figuras que tienen la misma área siempre tienen el mismo perímetro.',
            },
            answer: false,
            hint: {
              fr: 'Pense aux trois rectangles de 12 carreaux.',
              es: 'Piensa en los tres rectángulos de 12 cuadritos.',
            },
            explanation: {
              fr: 'Faux : les rectangles de 12 cm sur 1 cm et de 4 cm sur 3 cm ont la même aire, 12 cm², mais des périmètres de 26 cm et 14 cm.',
              es: 'Falso: los rectángulos de 12 cm por 1 cm y de 4 cm por 3 cm tienen la misma área, 12 cm², pero perímetros de 26 cm y 14 cm.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le **périmètre** est la longueur du tour d’une figure ; l’**aire** est la mesure de sa surface.',
      es: 'El **perímetro** es la longitud del contorno de una figura; el **área** es la medida de su superficie.',
    },
    {
      fr: 'Pour le périmètre d’un polygone, on additionne tous ses côtés. Il se mesure en cm, en m, en km.',
      es: 'Para el perímetro de un polígono se suman todos sus lados. Se mide en cm, en m, en km.',
    },
    {
      fr: 'L’aire d’un rectangle s’obtient en multipliant sa longueur par sa largeur, dans la même unité. Elle se mesure en cm², dm², m².',
      es: 'El área de un rectángulo se obtiene multiplicando su largo por su ancho, en la misma unidad. Se mide en cm², dm², m².',
    },
    {
      fr: '**1 dm² = 100 cm²** et **1 m² = 100 dm²**.',
      es: '**1 dm² = 100 cm²** y **1 m² = 100 dm²**.',
    },
    {
      fr: 'Deux figures de même aire peuvent avoir des périmètres différents.',
      es: 'Dos figuras con la misma área pueden tener perímetros diferentes.',
    },
  ],
  terms: [
    {
      term: { fr: 'périmètre', es: 'périmètre (perímetro)' },
      definition: {
        fr: 'La longueur du tour d’une figure.',
        es: 'La longitud del contorno de una figura.',
      },
    },
    {
      term: { fr: 'aire', es: 'aire (área)' },
      definition: {
        fr: 'La mesure de la surface d’une figure, comptée en carrés.',
        es: 'La medida de la superficie de una figura, contada en cuadrados.',
      },
    },
    {
      term: { fr: 'polygone', es: 'polygone (polígono)' },
      definition: {
        fr: 'Une figure fermée dont tous les côtés sont droits : triangle, rectangle, carré.',
        es: 'Una figura cerrada con todos los lados rectos: triángulo, rectángulo, cuadrado.',
      },
    },
    {
      term: {
        fr: 'centimètre carré (cm²)',
        es: 'centimètre carré (centímetro cuadrado, cm²)',
      },
      definition: {
        fr: 'L’aire d’un carré de 1 cm de côté.',
        es: 'El área de un cuadrado de 1 cm de lado.',
      },
    },
    {
      term: {
        fr: 'mètre carré (m²)',
        es: 'mètre carré (metro cuadrado, m²)',
      },
      definition: {
        fr: 'L’aire d’un carré de 1 m de côté. Il contient 100 dm².',
        es: 'El área de un cuadrado de 1 m de lado. Contiene 100 dm².',
      },
    },
  ],
  practice: [
    {
      id: 'guirlande',
      kind: 'choice',
      prompt: {
        fr: 'Karim veut accrocher une guirlande tout autour de sa fenêtre. Que doit-il mesurer ?',
        es: 'Karim quiere colgar una guirnalda alrededor de toda su ventana. ¿Qué debe medir?',
      },
      options: [
        {
          id: 'perimetre',
          text: {
            fr: 'Le périmètre de la fenêtre',
            es: 'El perímetro de la ventana',
          },
        },
        {
          id: 'aire',
          text: { fr: 'L’aire de la fenêtre', es: 'El área de la ventana' },
        },
        {
          id: 'hauteur',
          text: {
            fr: 'Seulement la hauteur de la fenêtre',
            es: 'Solo la altura de la ventana',
          },
        },
      ],
      answer: 'perimetre',
      hint: {
        fr: 'La guirlande suit-elle le bord ou recouvre-t-elle la vitre ?',
        es: '¿La guirnalda sigue el borde o cubre el vidrio?',
      },
      explanation: {
        fr: 'La guirlande suit tout le bord de la fenêtre. Sa longueur est celle du tour : le périmètre.',
        es: 'La guirnalda sigue todo el borde de la ventana. Su longitud es la del contorno: el perímetro.',
      },
    },
    {
      id: 'longueur-ou-aire',
      kind: 'classify',
      prompt: {
        fr: 'Ces unités mesurent-elles un périmètre ou une aire ?',
        es: '¿Estas unidades miden un perímetro o un área?',
      },
      categories: [
        { id: 'perimetre', label: { fr: 'Un périmètre', es: 'Un perímetro' } },
        { id: 'aire', label: { fr: 'Une aire', es: 'Un área' } },
      ],
      items: [
        { id: 'cm', text: 'cm', category: 'perimetre' },
        { id: 'm2', text: 'm²', category: 'aire' },
        { id: 'km', text: 'km', category: 'perimetre' },
        { id: 'dm2', text: 'dm²', category: 'aire' },
        { id: 'mm', text: 'mm', category: 'perimetre' },
        { id: 'cm2', text: 'cm²', category: 'aire' },
      ],
      hint: {
        fr: 'Le petit 2 se lit « carré » : l’unité est un carré.',
        es: 'El 2 pequeño se lee «cuadrado»: la unidad es un cuadrado.',
      },
      explanation: {
        fr: 'Un périmètre est une longueur : cm, km, mm. Une aire se compte en carrés : cm², dm², m².',
        es: 'Un perímetro es una longitud: cm, km, mm. Un área se cuenta en cuadrados: cm², dm², m².',
      },
    },
    {
      id: 'perimetre-triangle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un triangle a des côtés de 5 cm, 7 cm et 9 cm. Quel est son périmètre ?',
        es: 'Un triángulo tiene lados de 5 cm, 7 cm y 9 cm. ¿Cuál es su perímetro?',
      },
      answers: ['21'],
      suffix: 'cm',
      hint: {
        fr: 'Fais le tour du triangle : additionne ses trois côtés.',
        es: 'Dale la vuelta al triángulo: suma sus tres lados.',
      },
      explanation: {
        fr: '5 + 7 + 9 = 21. Le périmètre mesure 21 cm.',
        es: '5 + 7 + 9 = 21. El perímetro mide 21 cm.',
      },
    },
    {
      id: 'compter-carreaux',
      kind: 'choice',
      prompt: {
        fr: 'Chaque carreau mesure 1 cm de côté. Quelle est l’aire du rectangle colorié ?',
        es: 'Cada cuadrito mide 1 cm de lado. ¿Cuál es el área del rectángulo coloreado?',
      },
      visual: { kind: 'grid', rows: 3, cols: 7, filled: 21 },
      options: [
        { id: 'a', text: '21 cm²' },
        { id: 'b', text: '20 cm²' },
        { id: 'c', text: '10 cm²' },
        { id: 'd', text: '21 cm' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compte les carreaux d’une rangée, puis le nombre de rangées.',
        es: 'Cuenta los cuadritos de una fila y luego el número de filas.',
      },
      explanation: {
        fr: 'Il y a 3 rangées de 7 carreaux : 3 × 7 = 21 carreaux, donc 21 cm². Le nombre 20 est le périmètre.',
        es: 'Hay 3 filas de 7 cuadritos: 3 × 7 = 21 cuadritos, o sea 21 cm². El número 20 es el perímetro.',
      },
    },
    {
      id: 'aire-carre',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quelle est l’aire d’un carré de 9 cm de côté ?',
        es: '¿Cuál es el área de un cuadrado de 9 cm de lado?',
      },
      answers: ['81'],
      suffix: 'cm²',
      hint: {
        fr: 'Imagine 9 rangées de 9 carreaux.',
        es: 'Imagina 9 filas de 9 cuadritos.',
      },
      explanation: {
        fr: '9 × 9 = 81. L’aire est 81 cm². Le nombre 36 serait le périmètre.',
        es: '9 × 9 = 81. El área es 81 cm². El número 36 sería el perímetro.',
      },
    },
    {
      id: 'vrai-faux-metre-carre',
      kind: 'truefalse',
      prompt: '1 m² = 100 cm²',
      answer: false,
      hint: {
        fr: 'Combien de rangées de carrés de 1 cm faut-il pour couvrir un carré de 1 m de côté ?',
        es: '¿Cuántas filas de cuadrados de 1 cm hacen falta para cubrir un cuadrado de 1 m de lado?',
      },
      explanation: {
        fr: 'Faux : un carré de 1 m de côté contient 100 rangées de 100 carrés de 1 cm. 100 × 100 = 10 000 cm².',
        es: 'Falso: un cuadrado de 1 m de lado contiene 100 filas de 100 cuadrados de 1 cm. 100 × 100 = 10 000 cm².',
      },
    },
    {
      id: 'conversions-aires',
      kind: 'cloze',
      prompt: {
        fr: 'Complète chaque conversion.',
        es: 'Completa cada conversión.',
      },
      text: '2 dm² = {1} cm²     5 m² = {2} dm²     400 cm² = {3} dm²',
      gaps: [
        { id: '1', options: ['20', '200', '2 000'], answer: 1 },
        { id: '2', options: ['500', '50', '5 000'], answer: 0 },
        { id: '3', options: ['40', '0,4', '4'], answer: 2 },
      ],
      hint: {
        fr: 'D’une unité d’aire à la suivante, on multiplie ou on divise par 100.',
        es: 'De una unidad de área a la siguiente se multiplica o se divide entre 100.',
      },
      explanation: {
        fr: '2 × 100 = 200 cm². 5 × 100 = 500 dm². 400 ÷ 100 = 4 dm².',
        es: '2 × 100 = 200 cm². 5 × 100 = 500 dm². 400 ÷ 100 = 4 dm².',
      },
    },
    {
      id: 'associer-aires',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque rectangle à son aire.',
        es: 'Une cada rectángulo con su área.',
      },
      pairs: [
        {
          id: 'a',
          left: { fr: '3 cm sur 5 cm', es: '3 cm por 5 cm' },
          right: '15 cm²',
        },
        {
          id: 'b',
          left: { fr: '4 cm sur 4 cm', es: '4 cm por 4 cm' },
          right: '16 cm²',
        },
        {
          id: 'c',
          left: { fr: '9 cm sur 2 cm', es: '9 cm por 2 cm' },
          right: '18 cm²',
        },
        {
          id: 'd',
          left: { fr: '10 cm sur 2 cm', es: '10 cm por 2 cm' },
          right: '20 cm²',
        },
      ],
      hint: {
        fr: 'Multiplie la longueur par la largeur de chaque rectangle.',
        es: 'Multiplica el largo por el ancho de cada rectángulo.',
      },
      explanation: {
        fr: '3 × 5 = 15, 4 × 4 = 16, 9 × 2 = 18 et 10 × 2 = 20.',
        es: '3 × 5 = 15, 4 × 4 = 16, 9 × 2 = 18 y 10 × 2 = 20.',
      },
    },
    {
      id: 'rectangles-trente-six',
      kind: 'multi',
      prompt: {
        fr: 'Quels rectangles ont une aire de 36 cm² ?',
        es: '¿Qué rectángulos tienen un área de 36 cm²?',
      },
      options: [
        { id: 'a', text: { fr: '6 cm sur 6 cm', es: '6 cm por 6 cm' } },
        { id: 'b', text: { fr: '9 cm sur 4 cm', es: '9 cm por 4 cm' } },
        { id: 'c', text: { fr: '10 cm sur 8 cm', es: '10 cm por 8 cm' } },
        { id: 'd', text: { fr: '12 cm sur 3 cm', es: '12 cm por 3 cm' } },
        { id: 'e', text: { fr: '9 cm sur 9 cm', es: '9 cm por 9 cm' } },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'On cherche une aire : multiplie les deux mesures. Méfie-toi des rectangles dont le tour mesure 36 cm.',
        es: 'Se busca un área: multiplica las dos medidas. Cuidado con los rectángulos cuyo contorno mide 36 cm.',
      },
      explanation: {
        fr: '6 × 6, 9 × 4 et 12 × 3 font 36. Les rectangles de 10 cm sur 8 cm et de 9 cm sur 9 cm ont un périmètre de 36 cm, mais des aires de 80 cm² et 81 cm².',
        es: '6 × 6, 9 × 4 y 12 × 3 dan 36. Los rectángulos de 10 cm por 8 cm y de 9 cm por 9 cm tienen un perímetro de 36 cm, pero áreas de 80 cm² y 81 cm².',
      },
    },
    {
      id: 'ranger-perimetres',
      kind: 'order',
      prompt: {
        fr: 'Ces quatre rectangles ont une aire de 24 cm². Range-les du plus petit périmètre au plus grand.',
        es: 'Estos cuatro rectángulos tienen un área de 24 cm². Ordénalos del perímetro más pequeño al más grande.',
      },
      items: [
        { id: 'a', text: { fr: '6 cm sur 4 cm', es: '6 cm por 4 cm' } },
        { id: 'b', text: { fr: '8 cm sur 3 cm', es: '8 cm por 3 cm' } },
        { id: 'c', text: { fr: '12 cm sur 2 cm', es: '12 cm por 2 cm' } },
        { id: 'd', text: { fr: '24 cm sur 1 cm', es: '24 cm por 1 cm' } },
      ],
      hint: {
        fr: 'Calcule chaque périmètre : additionne la longueur et la largeur, puis double.',
        es: 'Calcula cada perímetro: suma el largo y el ancho y luego duplica.',
      },
      explanation: {
        fr: 'Les périmètres sont 20 cm, 22 cm, 28 cm et 50 cm. Plus le rectangle est allongé, plus son tour est grand.',
        es: 'Los perímetros son 20 cm, 22 cm, 28 cm y 50 cm. Cuanto más alargado es el rectángulo, más grande es su contorno.',
      },
    },
    {
      id: 'probleme-carrelage',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le sol de la salle de bains de Chloé est un rectangle de 3 m sur 2 m. Elle le recouvre de carreaux carrés de 1 dm de côté. Combien de carreaux faut-il ?',
        es: 'El piso del baño de Chloé es un rectángulo de 3 m por 2 m. Lo cubre con baldosas cuadradas de 1 dm de lado. ¿Cuántas baldosas hacen falta?',
      },
      answers: ['600'],
      hint: {
        fr: 'Calcule l’aire du sol en m², puis convertis-la en dm².',
        es: 'Calcula el área del piso en m² y luego conviértela a dm².',
      },
      explanation: {
        fr: 'Aire du sol : 3 × 2 = 6 m². Comme 1 m² = 100 dm², 6 m² = 600 dm². Chaque carreau couvre 1 dm² : il en faut 600.',
        es: 'Área del piso: 3 × 2 = 6 m². Como 1 m² = 100 dm², 6 m² = 600 dm². Cada baldosa cubre 1 dm²: hacen falta 600.',
      },
    },
    {
      id: 'probleme-cloture',
      kind: 'choice',
      prompt: {
        fr: 'Un terrain de jeu rectangulaire mesure 25 m de long et 12 m de large. On l’entoure d’une clôture en laissant une ouverture de 2 m pour le portail. Quelle longueur de clôture faut-il ?',
        es: 'Un terreno de juego rectangular mide 25 m de largo y 12 m de ancho. Se rodea con una cerca dejando una abertura de 2 m para el portón. ¿Qué longitud de cerca hace falta?',
      },
      options: [
        { id: 'a', text: '72 m' },
        { id: 'b', text: '74 m' },
        { id: 'c', text: '298 m' },
        { id: 'd', text: '35 m' },
      ],
      answer: 'a',
      hint: {
        fr: 'Calcule d’abord le tour complet du terrain, puis enlève le portail.',
        es: 'Calcula primero el contorno completo del terreno y luego quita el portón.',
      },
      explanation: {
        fr: 'Périmètre : 25 + 12 + 25 + 12 = 74 m. On enlève l’ouverture : 74 − 2 = 72 m de clôture.',
        es: 'Perímetro: 25 + 12 + 25 + 12 = 74 m. Se quita la abertura: 74 − 2 = 72 m de cerca.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-definition',
      kind: 'choice',
      prompt: {
        fr: 'Que mesure l’aire d’une figure ?',
        es: '¿Qué mide el área de una figura?',
      },
      options: [
        { id: 'surface', text: { fr: 'Sa surface', es: 'Su superficie' } },
        {
          id: 'tour',
          text: {
            fr: 'La longueur de son tour',
            es: 'La longitud de su contorno',
          },
        },
        {
          id: 'cote',
          text: {
            fr: 'La longueur de son plus grand côté',
            es: 'La longitud de su lado más largo',
          },
        },
      ],
      answer: 'surface',
      explanation: {
        fr: 'L’aire mesure la surface, comptée en carrés. La longueur du tour est le périmètre.',
        es: 'El área mide la superficie, contada en cuadrados. La longitud del contorno es el perímetro.',
      },
    },
    {
      id: 'quiz-perimetre-carre',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quel est le périmètre d’un carré de 8 cm de côté ?',
        es: '¿Cuál es el perímetro de un cuadrado de 8 cm de lado?',
      },
      answers: ['32'],
      suffix: 'cm',
      explanation: {
        fr: 'Le carré a quatre côtés de 8 cm : 4 × 8 = 32 cm.',
        es: 'El cuadrado tiene cuatro lados de 8 cm: 4 × 8 = 32 cm.',
      },
    },
    {
      id: 'quiz-perimetre-rectangle',
      kind: 'choice',
      prompt: {
        fr: 'Un rectangle mesure 12 cm sur 7 cm. Quel est son périmètre ?',
        es: 'Un rectángulo mide 12 cm por 7 cm. ¿Cuál es su perímetro?',
      },
      options: [
        { id: 'a', text: '38 cm' },
        { id: 'b', text: '19 cm' },
        { id: 'c', text: '84 cm' },
        { id: 'd', text: '26 cm' },
      ],
      answer: 'a',
      explanation: {
        fr: '12 + 7 + 12 + 7 = 38 cm. Le nombre 19 est la moitié du tour et 84 est l’aire.',
        es: '12 + 7 + 12 + 7 = 38 cm. El número 19 es la mitad del contorno y 84 es el área.',
      },
    },
    {
      id: 'quiz-aire-rectangle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Quelle est l’aire d’un rectangle de 7 cm sur 6 cm ?',
        es: '¿Cuál es el área de un rectángulo de 7 cm por 6 cm?',
      },
      answers: ['42'],
      suffix: 'cm²',
      explanation: {
        fr: '6 rangées de 7 carreaux : 6 × 7 = 42 cm².',
        es: '6 filas de 7 cuadritos: 6 × 7 = 42 cm².',
      },
    },
    {
      id: 'quiz-unite',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle unité exprimer l’aire d’une cour d’école ?',
        es: '¿En qué unidad se expresa el área del patio de una escuela?',
      },
      options: [
        { id: 'm2', text: 'm²' },
        { id: 'm', text: 'm' },
        { id: 'cm2', text: 'cm²' },
        { id: 'km', text: 'km' },
      ],
      answer: 'm2',
      explanation: {
        fr: 'Une aire se mesure avec une unité au carré. Pour une cour, le m² donne un nombre facile à lire ; le cm² est bien trop petit.',
        es: 'Un área se mide con una unidad al cuadrado. Para un patio, el m² da un número cómodo de leer; el cm² es demasiado pequeño.',
      },
    },
    {
      id: 'quiz-conversion',
      kind: 'choice',
      prompt: '6 m² = ? dm²',
      options: [
        { id: 'a', text: '600 dm²' },
        { id: 'b', text: '60 dm²' },
        { id: 'c', text: '6 000 dm²' },
        { id: 'd', text: '0,06 dm²' },
      ],
      answer: 'a',
      explanation: {
        fr: '1 m² = 100 dm², donc 6 m² = 6 × 100 = 600 dm².',
        es: '1 m² = 100 dm², así que 6 m² = 6 × 100 = 600 dm².',
      },
    },
    {
      id: 'quiz-figure-composee',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une figure en L se découpe en un rectangle de 8 cm sur 2 cm et un carré de 3 cm de côté. Quelle est son aire ?',
        es: 'Una figura en L se corta en un rectángulo de 8 cm por 2 cm y un cuadrado de 3 cm de lado. ¿Cuál es su área?',
      },
      answers: ['25'],
      suffix: 'cm²',
      explanation: {
        fr: 'Rectangle : 8 × 2 = 16 cm². Carré : 3 × 3 = 9 cm². 16 + 9 = 25 cm².',
        es: 'Rectángulo: 8 × 2 = 16 cm². Cuadrado: 3 × 3 = 9 cm². 16 + 9 = 25 cm².',
      },
    },
    {
      id: 'quiz-meme-aire',
      kind: 'choice',
      prompt: {
        fr: 'Un carré de 4 cm de côté et un rectangle de 8 cm sur 2 cm ont la même aire, 16 cm². Lequel a le plus grand périmètre ?',
        es: 'Un cuadrado de 4 cm de lado y un rectángulo de 8 cm por 2 cm tienen la misma área, 16 cm². ¿Cuál tiene el perímetro más grande?',
      },
      options: [
        {
          id: 'rectangle',
          text: { fr: 'Le rectangle', es: 'El rectángulo' },
        },
        { id: 'carre', text: { fr: 'Le carré', es: 'El cuadrado' } },
        {
          id: 'egal',
          text: {
            fr: 'Ils ont le même périmètre.',
            es: 'Tienen el mismo perímetro.',
          },
        },
      ],
      answer: 'rectangle',
      explanation: {
        fr: 'Carré : 4 × 4 = 16 cm de tour. Rectangle : 8 + 2 + 8 + 2 = 20 cm. Le rectangle, plus allongé, a le plus grand périmètre.',
        es: 'Cuadrado: 4 × 4 = 16 cm de contorno. Rectángulo: 8 + 2 + 8 + 2 = 20 cm. El rectángulo, más alargado, tiene el perímetro más grande.',
      },
    },
  ],
  flashcards: [
    {
      id: 'perimetre',
      front: {
        fr: 'Qu’est-ce que le périmètre d’une figure ?',
        es: '¿Qué es el perímetro de una figura?',
      },
      back: {
        fr: 'La longueur de son tour.',
        es: 'La longitud de su contorno.',
      },
    },
    {
      id: 'aire',
      front: {
        fr: 'Qu’est-ce que l’aire d’une figure ?',
        es: '¿Qué es el área de una figura?',
      },
      back: {
        fr: 'La mesure de sa surface, comptée en carrés.',
        es: 'La medida de su superficie, contada en cuadrados.',
      },
    },
    {
      id: 'aire-rectangle',
      front: {
        fr: 'Comment trouver l’aire d’un rectangle ?',
        es: '¿Cómo se encuentra el área de un rectángulo?',
      },
      back: {
        fr: 'On multiplie sa longueur par sa largeur, mesurées dans la même unité.',
        es: 'Se multiplica su largo por su ancho, medidos en la misma unidad.',
      },
    },
    {
      id: 'centimetre-carre',
      front: {
        fr: 'Qu’est-ce qu’un cm² ?',
        es: '¿Qué es un cm²?',
      },
      back: {
        fr: 'L’aire d’un carré de 1 cm de côté.',
        es: 'El área de un cuadrado de 1 cm de lado.',
      },
    },
    {
      id: 'dm2-en-cm2',
      front: {
        fr: 'Combien de cm² y a-t-il dans 1 dm² ?',
        es: '¿Cuántos cm² hay en 1 dm²?',
      },
      back: '100 cm²',
    },
    {
      id: 'm2-en-dm2',
      front: {
        fr: 'Combien de dm² y a-t-il dans 1 m² ?',
        es: '¿Cuántos dm² hay en 1 m²?',
      },
      back: '100 dm²',
    },
    {
      id: 'carre-de-cinq',
      front: {
        fr: 'Périmètre et aire d’un carré de 5 cm de côté ?',
        es: '¿Perímetro y área de un cuadrado de 5 cm de lado?',
      },
      back: {
        fr: 'Périmètre : 20 cm. Aire : 25 cm².',
        es: 'Perímetro: 20 cm. Área: 25 cm².',
      },
    },
  ],
}
