import type { Lesson } from '@/lib/content/schema'

export const CM2_ANGLAIS_MY_FAMILY: Lesson = {
  slug: 'my-family',
  title: {
    fr: "Présenter ta famille et décrire quelqu'un",
    es: 'Presentar a tu familia y describir a alguien',
  },
  summary: {
    fr: "Tu vas nommer les membres de ta famille et tes animaux, dire ce que chacun a, et faire le portrait d'une personne.",
    es: 'Vas a nombrar a los miembros de tu familia y a tus mascotas, decir lo que tiene cada uno y hacer el retrato de una persona.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais nommer les membres de la famille et quelques animaux de compagnie.',
      es: 'Sé nombrar a los miembros de la familia y algunas mascotas.',
    },
    {
      fr: "Je sais dire ce que quelqu'un a avec « have got » et « has got ».",
      es: 'Sé decir lo que alguien tiene con « have got » y « has got ».',
    },
    {
      fr: 'Je sais choisir entre « my », « your », « his » et « her ».',
      es: 'Sé elegir entre « my », « your », « his » y « her ».',
    },
    {
      fr: 'Je sais décrire une personne : sa taille, ses cheveux, ses yeux.',
      es: 'Sé describir a una persona: su estatura, su pelo, sus ojos.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'la-famille',
      title: {
        fr: 'Nommer les membres de ta famille',
        es: 'Nombrar a los miembros de tu familia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu montres une photo de famille à un ami. Pour chaque personne, tu dis **This is my…** et son lien avec toi : « This is my mother », « This is my brother ».\n\nÀ la maison, on dit plus souvent « Mum » et « Dad » que « mother » et « father ».',
            es: 'Le muestras una foto de familia a un amigo. Para cada persona dices **This is my…** y quién es para ti: « This is my mother », « This is my brother ».\n\nEn casa se dice más « Mum » y « Dad » que « mother » y « father ».',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'La famille', es: 'La familia' },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'family',
                translation: { fr: 'la famille', es: 'la familia' },
                picture: '👪',
              },
              {
                word: 'mother',
                translation: { fr: 'la mère', es: 'la madre' },
                picture: '👩',
              },
              {
                word: 'father',
                translation: { fr: 'le père', es: 'el padre' },
                picture: '👨',
              },
              {
                word: 'sister',
                translation: { fr: 'la sœur', es: 'la hermana' },
                picture: '👧',
              },
              {
                word: 'brother',
                translation: { fr: 'le frère', es: 'el hermano' },
                picture: '👦',
              },
              {
                word: 'grandmother',
                translation: { fr: 'la grand-mère', es: 'la abuela' },
                picture: '👵',
              },
              {
                word: 'grandfather',
                translation: { fr: 'le grand-père', es: 'el abuelo' },
                picture: '👴',
              },
              {
                word: 'aunt',
                translation: { fr: 'la tante', es: 'la tía' },
                picture: '👩‍🦰',
              },
              {
                word: 'uncle',
                translation: { fr: "l'oncle", es: 'el tío' },
                picture: '👨‍🦱',
              },
              {
                word: 'cousin',
                translation: {
                  fr: 'le cousin, la cousine',
                  es: 'el primo, la prima',
                },
                picture: '🧒',
              },
              {
                word: 'baby',
                translation: { fr: 'le bébé', es: 'el bebé' },
                picture: '👶',
              },
            ],
          },
          caption: {
            fr: 'Écoute chaque mot, puis présente la personne à voix haute : « This is my aunt ».',
            es: 'Escucha cada palabra y luego presenta a la persona en voz alta: « This is my aunt ».',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Parents » : seulement le père et la mère',
            es: '« Parents » no son los parientes',
          },
          body: {
            fr: 'En français, « mes parents » peut aussi désigner toute la famille élargie. En anglais, **parents** désigne seulement le père et la mère. Les oncles, les tantes et les cousins sont des « relatives ».',
            es: 'En inglés, **parents** son solo el padre y la madre. Los parientes, como los tíos y los primos, se llaman « relatives ».',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Mum, Mom ou Mam ?', es: '¿Mum, Mom o Mam?' },
          body: {
            fr: 'Au Royaume-Uni et en Australie, les enfants écrivent « Mum ». Aux États-Unis, ils écrivent « Mom ». En Irlande, beaucoup disent « Mam ».',
            es: 'En el Reino Unido y en Australia, los niños escriben « Mum ». En Estados Unidos escriben « Mom ». En Irlanda, muchos dicen « Mam ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grandmother',
            kind: 'choice',
            prompt: {
              fr: 'Qui est « my grandmother » ?',
              es: '¿Quién es « my grandmother »?',
            },
            options: [
              {
                id: 'grand-mere',
                text: {
                  fr: 'la mère de mon père ou de ma mère',
                  es: 'la madre de mi padre o de mi madre',
                },
              },
              {
                id: 'tante',
                text: {
                  fr: 'la sœur de ma mère',
                  es: 'la hermana de mi madre',
                },
              },
              { id: 'mere', text: { fr: 'ma mère', es: 'mi madre' } },
              {
                id: 'grande-soeur',
                text: { fr: 'ma grande sœur', es: 'mi hermana mayor' },
              },
            ],
            answer: 'grand-mere',
            hint: {
              fr: 'Le mot contient « mother ». « Grand » ajoute une génération.',
              es: 'La palabra contiene « mother ». « Grand » añade una generación.',
            },
            explanation: {
              fr: '« Grandmother » est la grand-mère. La sœur de la mère est « my aunt ».',
              es: '« Grandmother » es la abuela. La hermana de la madre es « my aunt ».',
            },
          },
        },
      ],
    },
    {
      id: 'have-got',
      title: {
        fr: 'Dire ce que tu as avec « have got »',
        es: 'Decir lo que tienes con « have got »',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour parler de tes frères, de tes sœurs ou de tes animaux, tu emploies **have got** : « I've got two sisters », « I've got a dog ».\n\nAvec « he » ou « she », « have » devient **has** : « She has got a cat ». À l'oral, on raccourcit : « I've got », « she's got ».",
            es: "Para hablar de tus hermanos o de tus mascotas usas **have got**: « I've got two sisters », « I've got a dog ».\n\nCon « he » o « she », « have » se convierte en **has**: « She has got a cat ». Al hablar se acorta: « I've got », « she's got ».",
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Seules les formes avec « he » et « she » changent.',
            es: 'Solo cambian las formas con « he » y « she ».',
          },
          headers: [
            { fr: 'Forme longue', es: 'Forma larga' },
            { fr: 'Forme courte', es: 'Forma corta' },
            { fr: 'Sens', es: 'Significado' },
          ],
          rows: [
            ['I have got', "I've got", { fr: "j'ai", es: 'yo tengo' }],
            ['You have got', "You've got", { fr: 'tu as', es: 'tú tienes' }],
            ['He has got', "He's got", { fr: 'il a', es: 'él tiene' }],
            ['She has got', "She's got", { fr: 'elle a', es: 'ella tiene' }],
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: "Pour dire non : **I haven't got** a brother.",
              es: "Para decir que no: **I haven't got** a brother.",
            },
            {
              fr: 'Pour poser la question : **Have you got** a pet?',
              es: 'Para hacer la pregunta: **Have you got** a pet?',
            },
            {
              fr: "Pour répondre en deux mots : **Yes, I have.** ou **No, I haven't.**",
              es: "Para responder en dos palabras: **Yes, I have.** o **No, I haven't.**",
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: "L'âge reste avec « be »",
            es: 'La edad sigue con « be »',
          },
          body: {
            fr: "Tu as un frère, un chien ou un vélo avec « have got ». L'âge, lui, se dit toujours avec be : « I'm ten ».\n\nAvec « he » ou « she », pense à **has** : « He has got a dog », jamais « He have got a dog ».",
            es: "Tienes un hermano, un perro o una bicicleta con « have got ». La edad se dice siempre con be: « I'm ten ».\n\nEn inglés el sujeto no se quita. « Tiene un gato » es « She has got a cat », nunca « Has got a cat ».",
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les animaux de compagnie',
            es: 'Las mascotas',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'dog',
                translation: { fr: 'un chien', es: 'un perro' },
                picture: '🐶',
              },
              {
                word: 'cat',
                translation: { fr: 'un chat', es: 'un gato' },
                picture: '🐱',
              },
              {
                word: 'rabbit',
                translation: { fr: 'un lapin', es: 'un conejo' },
                picture: '🐰',
              },
              {
                word: 'fish',
                translation: { fr: 'un poisson', es: 'un pez' },
                picture: '🐟',
              },
              {
                word: 'bird',
                translation: { fr: 'un oiseau', es: 'un pájaro' },
                picture: '🐦',
              },
              {
                word: 'hamster',
                translation: { fr: 'un hamster', es: 'un hámster' },
                picture: '🐹',
              },
              {
                word: 'parrot',
                translation: { fr: 'un perroquet', es: 'un loro' },
                picture: '🦜',
              },
              {
                word: 'mouse',
                translation: { fr: 'une souris', es: 'un ratón' },
                picture: '🐭',
              },
              {
                word: 'horse',
                translation: { fr: 'un cheval', es: 'un caballo' },
                picture: '🐴',
              },
            ],
          },
          caption: {
            fr: "Pour chaque carte, dis à voix haute si tu as cet animal : « I've got a cat » ou « I haven't got a cat ».",
            es: "Con cada tarjeta, di en voz alta si tienes ese animal: « I've got a cat » o « I haven't got a cat ».",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-have-has',
            kind: 'cloze',
            prompt: {
              fr: 'Complète avec la bonne forme.',
              es: 'Completa con la forma correcta.',
            },
            text: 'I {1} got a brother. He {2} got a parrot.',
            gaps: [
              { id: '1', options: ['have', 'has', 'am'], answer: 0 },
              { id: '2', options: ['has', 'have', 'is'], answer: 0 },
            ],
            hint: {
              fr: 'Regarde le sujet de chaque phrase : « I » ou « He » ?',
              es: 'Mira el sujeto de cada frase: ¿« I » o « He »?',
            },
            explanation: {
              fr: 'Avec « I », on dit « have got ». Avec « he », « have » devient « has ».',
              es: 'Con « I » se dice « have got ». Con « he », « have » se convierte en « has ».',
            },
          },
        },
      ],
    },
    {
      id: 'my-your-his-her',
      title: {
        fr: 'Choisir entre my, your, his et her',
        es: 'Elegir entre my, your, his y her',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Sur la photo, il y a aussi la famille de ton ami. Pour dire à qui est le chien, tu as quatre petits mots : **my**, **your**, **his** et **her**.\n\n« His » et « her » dépendent de la personne qui possède. Pour le chien de Tom, tu dis « his dog ». Pour le chien d'Aïcha, tu dis « her dog ».",
            es: 'En la foto también está la familia de tu amigo. Para decir de quién es el perro tienes cuatro palabras cortas: **my**, **your**, **his** y **her**.\n\n« His » y « her » dependen de la persona que posee. Para el perro de Tom dices « his dog ». Para el perro de Aïcha dices « her dog ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Cherche qui possède, puis choisis le mot.',
            es: 'Busca quién posee y luego elige la palabra.',
          },
          headers: [
            { fr: 'Qui possède ?', es: '¿Quién posee?' },
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [{ fr: 'moi (I)', es: 'yo (I)' }, 'my', 'my sister'],
            [{ fr: 'toi (you)', es: 'tú (you)' }, 'your', 'your brother'],
            [
              {
                fr: 'un garçon, un homme (he)',
                es: 'un niño, un hombre (he)',
              },
              'his',
              'his mother',
            ],
            [
              {
                fr: 'une fille, une femme (she)',
                es: 'una niña, una mujer (she)',
              },
              'her',
              'her father',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Son père, sa mère : regarde le possesseur',
            es: '« Su » tiene dos traducciones',
          },
          body: {
            fr: 'En français, « son » et « sa » s’accordent avec le nom qui suit : son père, sa mère. En anglais, tu regardes le possesseur. Le père de Lina se dit « her father », parce que Lina est une fille.\n\nLa mère de Tom se dit « his mother », parce que Tom est un garçon.',
            es: 'En español, « su » sirve para él y para ella: su padre, su madre. En inglés tienes que elegir. El padre de Lina es « her father », porque Lina es una niña.\n\nLa madre de Tom es « his mother », porque Tom es un niño.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Choisir entre his et her',
            es: 'Elegir entre his y her',
          },
          steps: [
            {
              text: {
                fr: 'Tu veux dire en anglais : « Emma a un frère. Son frère a dix ans. »',
                es: 'Quieres decir en inglés: « Emma tiene un hermano. Su hermano tiene diez años. »',
              },
            },
            {
              text: {
                fr: 'Cherche le possesseur : le frère est celui d’Emma, et Emma est une fille.',
                es: 'Busca quién posee: el hermano es de Emma, y Emma es una niña.',
              },
            },
            {
              text: {
                fr: 'Pour une fille, le mot est **her** : « Emma has got a brother. Her brother is ten. »',
                es: 'Para una niña, la palabra es **her**: « Emma has got a brother. Her brother is ten. »',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-his-her',
            kind: 'choice',
            prompt: {
              fr: 'Sam est un garçon. Comment dis-tu « sa sœur » en parlant de lui ?',
              es: 'Sam es un niño. ¿Cómo dices « su hermana » al hablar de él?',
            },
            options: [
              { id: 'his', text: 'his sister' },
              { id: 'her', text: 'her sister' },
              { id: 'your', text: 'your sister' },
              { id: 'he', text: 'he sister' },
            ],
            answer: 'his',
            hint: {
              fr: 'Ne regarde pas le mot « sister ». Regarde qui possède.',
              es: 'No mires la palabra « sister ». Mira quién posee.',
            },
            explanation: {
              fr: 'Le possesseur est Sam, un garçon : « his sister ». Le mot « sister » ne change rien au choix.',
              es: 'Quien posee es Sam, un niño: « his sister ». La palabra « sister » no cambia la elección.',
            },
          },
        },
      ],
    },
    {
      id: 'decrire',
      title: { fr: 'Décrire une personne', es: 'Describir a una persona' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour la taille de quelqu'un, tu emploies be : « She is tall » (elle est grande), « He is short » (il est petit).\n\nPour les cheveux et les yeux, tu emploies have got : « She has got long black hair », « He has got brown eyes ».",
            es: 'Para la estatura de alguien usas be: « She is tall » (ella es alta), « He is short » (él es bajo).\n\nPara el pelo y los ojos usas have got: « She has got long black hair », « He has got brown eyes ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: '« Short » sert pour la taille et pour les cheveux.',
            es: '« Short » sirve para la estatura y para el pelo.',
          },
          headers: [
            { fr: 'Anglais', es: 'Inglés' },
            { fr: 'Sens', es: 'Significado' },
          ],
          rows: [
            ['tall', { fr: 'grand, grande', es: 'alto, alta' }],
            ['short', { fr: 'petit, petite', es: 'bajo, baja' }],
            ['long hair', { fr: 'les cheveux longs', es: 'el pelo largo' }],
            ['short hair', { fr: 'les cheveux courts', es: 'el pelo corto' }],
            ['curly hair', { fr: 'les cheveux bouclés', es: 'el pelo rizado' }],
            ['blue eyes', { fr: 'les yeux bleus', es: 'los ojos azules' }],
            ['brown eyes', { fr: 'les yeux marron', es: 'los ojos cafés' }],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Les adjectifs avant le nom',
            es: 'Los adjetivos antes del sustantivo',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'She', tag: 'sujet' },
              { text: 'has got', tag: 'verbe' },
              { text: 'long black', tag: 'adjectif' },
              { text: 'hair.', tag: 'nom' },
            ],
          },
          caption: {
            fr: 'La longueur vient avant la couleur, et les deux adjectifs viennent avant le nom.',
            es: 'La longitud va antes del color, y los dos adjetivos van antes del sustantivo.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Hair » est au singulier',
            es: 'Los adjetivos van delante y sin -s',
          },
          body: {
            fr: 'En français, « les cheveux » est un pluriel. En anglais, **hair** est un singulier, sans -s : « Her hair is long », jamais « Her hairs are long ».\n\nLes adjectifs ne prennent pas de -s non plus : « blue eyes ».',
            es: 'En español dices « ojos azules ». En inglés, el adjetivo va delante y no lleva -s: « blue eyes », nunca « eyes blues ».\n\n**Hair** va en singular, como « el pelo »: « Her hair is long ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Priya et Tom regardent une photo',
            es: 'Priya y Tom miran una foto',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Priya',
                text: 'Look, this is my family.',
                translation: {
                  fr: "Regarde, c'est ma famille.",
                  es: 'Mira, esta es mi familia.',
                },
              },
              {
                speaker: 'Tom',
                text: 'Who is this?',
                translation: { fr: 'Qui est-ce ?', es: '¿Quién es?' },
              },
              {
                speaker: 'Priya',
                text: 'This is my brother. His name is Arjun.',
                translation: {
                  fr: "C'est mon frère. Il s'appelle Arjun.",
                  es: 'Es mi hermano. Se llama Arjun.',
                },
              },
              {
                speaker: 'Tom',
                text: 'He is tall. How old is he?',
                translation: {
                  fr: 'Il est grand. Quel âge a-t-il ?',
                  es: 'Es alto. ¿Cuántos años tiene?',
                },
              },
              {
                speaker: 'Priya',
                text: 'He is fifteen. Have you got a brother?',
                translation: {
                  fr: 'Il a quinze ans. As-tu un frère ?',
                  es: 'Tiene quince años. ¿Tienes un hermano?',
                },
              },
              {
                speaker: 'Tom',
                text: "No, I haven't. I've got a sister.",
                translation: {
                  fr: "Non. J'ai une sœur.",
                  es: 'No. Tengo una hermana.',
                },
              },
              {
                speaker: 'Priya',
                text: 'What is her name?',
                translation: {
                  fr: "Comment s'appelle-t-elle ?",
                  es: '¿Cómo se llama?',
                },
              },
              {
                speaker: 'Tom',
                text: 'Her name is Ruby. She has got short brown hair.',
                translation: {
                  fr: "Elle s'appelle Ruby. Elle a les cheveux bruns et courts.",
                  es: 'Se llama Ruby. Tiene el pelo castaño y corto.',
                },
              },
              {
                speaker: 'Priya',
                text: 'Have you got a pet?',
                translation: {
                  fr: 'As-tu un animal de compagnie ?',
                  es: '¿Tienes una mascota?',
                },
              },
              {
                speaker: 'Tom',
                text: "Yes, I have. I've got a white rabbit.",
                translation: {
                  fr: "Oui. J'ai un lapin blanc.",
                  es: 'Sí. Tengo un conejo blanco.',
                },
              },
            ],
          },
          caption: {
            fr: 'Écoute, puis rejoue le dialogue avec quelqu’un en parlant de ta vraie famille.',
            es: 'Escucha y luego repite el diálogo con alguien hablando de tu familia de verdad.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-yeux',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Remets les mots dans l’ordre pour dire « Elle a les yeux bleus ».',
              es: 'Ordena las palabras para decir « Ella tiene los ojos azules ».',
            },
            items: [
              { id: 'she', text: 'She' },
              { id: 'has', text: 'has' },
              { id: 'got', text: 'got' },
              { id: 'blue', text: 'blue' },
              { id: 'eyes', text: 'eyes.' },
            ],
            hint: {
              fr: 'La couleur se place avant le nom.',
              es: 'El color va antes del sustantivo.',
            },
            explanation: {
              fr: '« She has got blue eyes. » L’adjectif « blue » vient avant « eyes » et ne prend pas de -s.',
              es: '« She has got blue eyes. » El adjetivo « blue » va antes de « eyes » y no lleva -s.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-et-presenter',
      title: {
        fr: 'Lire un portrait et présenter ta famille',
        es: 'Leer un retrato y presentar a tu familia',
      },
      blocks: [
        {
          kind: 'reading',
          language: 'en',
          title: 'My family, by Chidi',
          paragraphs: [
            "Hello! My name is Chidi. I'm eleven and I live in Lagos, in Nigeria.",
            "I've got two sisters and a brother. My sisters are Ada and Ngozi. My brother is Emeka. He is six.",
            'My mother is tall. She has got short black hair and brown eyes. My father is tall too. His hair is grey.',
            'We have got a parrot. It is grey and red.',
          ],
          glossary: [
            { word: 'too', meaning: { fr: 'aussi', es: 'también' } },
            { word: 'we', meaning: { fr: 'nous', es: 'nosotros' } },
            {
              word: 'it',
              meaning: {
                fr: 'il ou elle, pour un animal ou un objet',
                es: 'él o ella, para un animal o un objeto',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lecture-chidi',
            kind: 'choice',
            prompt: {
              fr: 'Dans la famille de Chidi, qui a les cheveux gris ?',
              es: 'En la familia de Chidi, ¿quién tiene el pelo gris?',
            },
            options: [
              { id: 'pere', text: { fr: 'son père', es: 'su padre' } },
              { id: 'mere', text: { fr: 'sa mère', es: 'su madre' } },
              {
                id: 'frere',
                text: { fr: 'son frère Emeka', es: 'su hermano Emeka' },
              },
              {
                id: 'soeur',
                text: { fr: 'sa sœur Ada', es: 'su hermana Ada' },
              },
            ],
            answer: 'pere',
            hint: {
              fr: 'Cherche le mot « grey », puis regarde le petit mot devant « hair ».',
              es: 'Busca la palabra « grey » y luego mira la palabra corta delante de « hair ».',
            },
            explanation: {
              fr: '« His hair is grey » vient après « My father ». « His » renvoie à un homme : c’est le père.',
              es: '« His hair is grey » viene después de « My father ». « His » se refiere a un hombre: es el padre.',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'À toi : parle, puis écris',
            es: 'Tu turno: habla y luego escribe',
          },
          body: {
            fr: 'Prends une photo de ta famille ou dessine-la. Montre chaque personne à un adulte et présente-la à voix haute : « This is my… His name is… » ou « Her name is… ».\n\nDans ton cahier, décris une personne de ta famille en trois phrases : sa taille, ses cheveux, ses yeux.',
            es: 'Toma una foto de tu familia o dibújala. Muéstrale cada persona a un adulto y preséntala en voz alta: « This is my… His name is… » o « Her name is… ».\n\nEn tu cuaderno, describe a una persona de tu familia en tres frases: su estatura, su pelo, sus ojos.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: '**I have got** et **you have got**, mais **he has got** et **she has got**.',
      es: '**I have got** y **you have got**, pero **he has got** y **she has got**.',
    },
    {
      fr: "Ce que l'on possède se dit avec have got : « I've got a dog ». L'âge se dit avec be : « I'm ten ».",
      es: "Lo que uno tiene se dice con have got: « I've got a dog ». La edad se dice con be: « I'm ten ».",
    },
    {
      fr: '**His** quand le possesseur est un garçon ou un homme, **her** quand c’est une fille ou une femme.',
      es: '**His** cuando quien posee es un niño o un hombre, **her** cuando es una niña o una mujer.',
    },
    {
      fr: 'Les adjectifs se placent avant le nom et ne prennent pas de -s : **long black hair**, **blue eyes**.',
      es: 'Los adjetivos van antes del sustantivo y no llevan -s: **long black hair**, **blue eyes**.',
    },
    {
      fr: '« Hair » est un singulier : « Her hair is long ».',
      es: '« Hair » va en singular: « Her hair is long ».',
    },
  ],
  terms: [
    {
      term: 'have got',
      definition: {
        fr: "Avoir, posséder : « I've got a sister ».",
        es: "Tener: « I've got a sister ».",
      },
    },
    {
      term: 'has got',
      definition: {
        fr: 'La forme de « have got » avec « he » et « she ».',
        es: 'La forma de « have got » con « he » y « she ».',
      },
    },
    {
      term: { fr: 'adjectif possessif', es: 'adjetivo posesivo' },
      definition: {
        fr: 'Un petit mot qui dit à qui est une chose : my, your, his, her.',
        es: 'Una palabra corta que dice de quién es algo: my, your, his, her.',
      },
    },
    {
      term: 'parents',
      definition: {
        fr: "Le père et la mère, et personne d'autre.",
        es: 'El padre y la madre, y nadie más.',
      },
    },
    {
      term: 'a pet',
      definition: {
        fr: 'Un animal qui vit à la maison avec la famille.',
        es: 'Un animal que vive en casa con la familia: una mascota.',
      },
    },
    {
      term: 'tall / short',
      definition: {
        fr: "Grand ou petit, pour la taille d'une personne.",
        es: 'Alto o bajo, para la estatura de una persona.',
      },
    },
  ],
  practice: [
    {
      id: 'famille-sens',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot anglais à son sens.',
        es: 'Une cada palabra inglesa con su significado.',
      },
      pairs: [
        {
          id: 'mother',
          left: 'mother',
          right: { fr: 'la mère', es: 'la madre' },
        },
        {
          id: 'brother',
          left: 'brother',
          right: { fr: 'le frère', es: 'el hermano' },
        },
        {
          id: 'grandfather',
          left: 'grandfather',
          right: { fr: 'le grand-père', es: 'el abuelo' },
        },
        { id: 'aunt', left: 'aunt', right: { fr: 'la tante', es: 'la tía' } },
        {
          id: 'sister',
          left: 'sister',
          right: { fr: 'la sœur', es: 'la hermana' },
        },
      ],
      hint: {
        fr: '« Mother » et « brother » se ressemblent : regarde bien la première lettre.',
        es: '« Mother » y « brother » se parecen: fíjate bien en la primera letra.',
      },
      explanation: {
        fr: '« Mother » est la mère et « brother » le frère. « Grandfather » contient « father », le père.',
        es: '« Mother » es la madre y « brother » el hermano. « Grandfather » contiene « father », el padre.',
      },
    },
    {
      id: 'famille-ou-animal',
      kind: 'classify',
      prompt: {
        fr: 'Ce mot désigne-t-il une personne de la famille ou un animal ?',
        es: '¿Esta palabra nombra a una persona de la familia o a un animal?',
      },
      categories: [
        {
          id: 'famille',
          label: { fr: 'La famille', es: 'La familia' },
        },
        { id: 'animal', label: { fr: 'Un animal', es: 'Un animal' } },
      ],
      items: [
        { id: 'uncle', text: 'uncle', category: 'famille' },
        { id: 'rabbit', text: 'rabbit', category: 'animal' },
        { id: 'cousin', text: 'cousin', category: 'famille' },
        { id: 'parrot', text: 'parrot', category: 'animal' },
        { id: 'grandmother', text: 'grandmother', category: 'famille' },
        { id: 'mouse', text: 'mouse', category: 'animal' },
        { id: 'father', text: 'father', category: 'famille' },
        { id: 'horse', text: 'horse', category: 'animal' },
      ],
      hint: {
        fr: 'Dis chaque mot à voix haute et cherche son image dans les cartes.',
        es: 'Di cada palabra en voz alta y busca su imagen en las tarjetas.',
      },
      explanation: {
        fr: '« Uncle », « cousin », « grandmother » et « father » sont des personnes. « Rabbit », « parrot », « mouse » et « horse » sont des animaux.',
        es: '« Uncle », « cousin », « grandmother » y « father » son personas. « Rabbit », « parrot », « mouse » y « horse » son animales.',
      },
    },
    {
      id: 'has-ou-have',
      kind: 'choice',
      prompt: {
        fr: 'Complète : « My sister ___ got a hamster. »',
        es: 'Completa: « My sister ___ got a hamster. »',
      },
      options: [
        { id: 'has', text: 'has' },
        { id: 'have', text: 'have' },
        { id: 'is', text: 'is' },
        { id: 'am', text: 'am' },
      ],
      answer: 'has',
      hint: {
        fr: 'Par quel petit mot peux-tu remplacer « My sister » : he ou she ?',
        es: '¿Con qué palabra corta puedes reemplazar « My sister »: he o she?',
      },
      explanation: {
        fr: '« My sister », c’est « she ». Avec « she », on dit « has got ».',
        es: '« My sister » es « she ». Con « she » se dice « has got ».',
      },
    },
    {
      id: 'have-got-formes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec « have » ou « has ».',
        es: 'Completa con « have » o « has ».',
      },
      text: 'I {1} got two brothers. My brother Leo {2} got a dog. You {3} got a cat.',
      gaps: [
        { id: '1', options: ['have', 'has', 'am'], answer: 0 },
        { id: '2', options: ['has', 'have', 'is'], answer: 0 },
        { id: '3', options: ['have', 'has', 'are'], answer: 0 },
      ],
      hint: {
        fr: '« Has » ne va qu’avec he et she.',
        es: '« Has » solo va con he y she.',
      },
      explanation: {
        fr: '« I have got », « You have got ». « My brother Leo », c’est « he » : « has got ».',
        es: '« I have got », « You have got ». « My brother Leo » es « he »: « has got ».',
      },
    },
    {
      id: 'her-cat',
      kind: 'choice',
      prompt: {
        fr: 'Mia est une fille. Elle a un chat. Comment dis-tu « son chat » ?',
        es: 'Mia es una niña. Tiene un gato. ¿Cómo dices « su gato »?',
      },
      options: [
        { id: 'her', text: 'her cat' },
        { id: 'his', text: 'his cat' },
        { id: 'your', text: 'your cat' },
        { id: 'she', text: 'she cat' },
      ],
      answer: 'her',
      hint: {
        fr: 'Le possesseur est-il un garçon ou une fille ?',
        es: '¿Quien posee es un niño o una niña?',
      },
      explanation: {
        fr: 'Le chat est à Mia, une fille : « her cat ».',
        es: 'El gato es de Mia, una niña: « her cat ».',
      },
    },
    {
      id: 'possessifs',
      kind: 'cloze',
      prompt: {
        fr: 'Omar est un garçon, Leila est une fille. Complète.',
        es: 'Omar es un niño y Leila es una niña. Completa.',
      },
      text: 'This is Omar. {1} sister is Leila. This is Leila. {2} brother is Omar. And you, what is {3} name?',
      gaps: [
        { id: '1', options: ['His', 'Her', 'My'], answer: 0 },
        { id: '2', options: ['Her', 'His', 'Your'], answer: 0 },
        { id: '3', options: ['your', 'his', 'her'], answer: 0 },
      ],
      hint: {
        fr: 'Pour chaque trou, demande-toi qui possède : Omar, Leila ou la personne à qui tu parles.',
        es: 'En cada espacio pregúntate quién posee: Omar, Leila o la persona con quien hablas.',
      },
      explanation: {
        fr: 'La sœur d’Omar : « his sister ». Le frère de Leila : « her brother ». Pour la personne à qui tu parles : « your name ».',
        es: 'La hermana de Omar: « his sister ». El hermano de Leila: « her brother ». Para la persona con quien hablas: « your name ».',
      },
    },
    {
      id: 'ordre-description',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour dire « Il a les cheveux bruns et courts ».',
        es: 'Ordena las palabras para decir « Él tiene el pelo castaño y corto ».',
      },
      items: [
        { id: 'he', text: 'He' },
        { id: 'has', text: 'has' },
        { id: 'got', text: 'got' },
        { id: 'short', text: 'short' },
        { id: 'brown', text: 'brown' },
        { id: 'hair', text: 'hair.' },
      ],
      hint: {
        fr: 'Les deux adjectifs viennent avant le nom : la longueur d’abord, la couleur ensuite.',
        es: 'Los dos adjetivos van antes del sustantivo: primero la longitud y después el color.',
      },
      explanation: {
        fr: '« He has got short brown hair. » La longueur « short » vient avant la couleur « brown », puis le nom « hair ».',
        es: '« He has got short brown hair. » La longitud « short » va antes del color « brown », y luego el sustantivo « hair ».',
      },
    },
    {
      id: 'hair-singulier',
      kind: 'truefalse',
      prompt: {
        fr: '« Her hair is long » est une phrase correcte.',
        es: '« Her hair is long » es una frase correcta.',
      },
      answer: true,
      hint: {
        fr: 'Le mot « hair » est-il au singulier ou au pluriel en anglais ?',
        es: '¿La palabra « hair » va en singular o en plural en inglés?',
      },
      explanation: {
        fr: 'Vrai. « Hair » est un singulier : il s’écrit sans -s et le verbe est « is ».',
        es: 'Verdadero. « Hair » va en singular: se escribe sin -s y el verbo es « is ».',
      },
    },
    {
      id: 'phrases-justes',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases sont correctes ?',
        es: '¿Qué frases son correctas?',
      },
      options: [
        { id: 'a', text: 'She has got green eyes.' },
        { id: 'b', text: 'She has got eyes greens.' },
        { id: 'c', text: 'He is tall.' },
        { id: 'd', text: 'He have got a sister.' },
        { id: 'e', text: "I've got a rabbit." },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Vérifie la place de l’adjectif, puis la forme du verbe avec « he ».',
        es: 'Revisa el lugar del adjetivo y luego la forma del verbo con « he ».',
      },
      explanation: {
        fr: 'L’adjectif se place avant le nom, sans -s : « green eyes ». Avec « he », on dit « has got ».',
        es: 'El adjetivo va antes del sustantivo, sin -s: « green eyes ». Con « he » se dice « has got ».',
      },
    },
    {
      id: 'reponse-courte',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le mot qui manque : « Have you got a brother? Yes, I ___. »',
        es: 'Escribe la palabra que falta: « Have you got a brother? Yes, I ___. »',
      },
      answers: ['have'],
      hint: {
        fr: 'La réponse courte reprend le premier mot de la question.',
        es: 'La respuesta corta repite la primera palabra de la pregunta.',
      },
      explanation: {
        fr: 'La question commence par « Have » : la réponse courte est « Yes, I have ». On ne répète pas « got ».',
        es: 'La pregunta empieza con « Have »: la respuesta corta es « Yes, I have ». No se repite « got ».',
      },
    },
    {
      id: 'question-reponse-famille',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque question à sa réponse.',
        es: 'Une cada pregunta con su respuesta.',
      },
      pairs: [
        {
          id: 'pet',
          left: 'Have you got a pet?',
          right: "Yes, I have. I've got a fish.",
        },
        { id: 'who', left: 'Who is this?', right: 'This is my aunt.' },
        {
          id: 'name',
          left: 'What is his name?',
          right: 'His name is Ravi.',
        },
        { id: 'age', left: 'How old is she?', right: 'She is eight.' },
      ],
      hint: {
        fr: 'Regarde les petits mots « his » et « she » : ils se retrouvent dans la réponse.',
        es: 'Mira las palabras cortas « his » y « she »: vuelven a aparecer en la respuesta.',
      },
      explanation: {
        fr: '« Who is this? » demande qui est la personne. « How old is she? » demande son âge, avec be.',
        es: '« Who is this? » pregunta quién es la persona. « How old is she? » pregunta su edad, con be.',
      },
    },
    {
      id: 'probleme-portrait',
      kind: 'choice',
      prompt: {
        fr: 'Nour est une fille. Elle est grande, elle a les cheveux courts et les yeux marron. Quel portrait est le sien ?',
        es: 'Nour es una niña. Es alta, tiene el pelo corto y los ojos cafés. ¿Cuál es su retrato?',
      },
      options: [
        {
          id: 'juste',
          text: 'She is tall. She has got short hair and brown eyes.',
        },
        {
          id: 'short',
          text: 'She is short. She has got long hair and brown eyes.',
        },
        {
          id: 'he',
          text: 'He is tall. He has got short hair and brown eyes.',
        },
        {
          id: 'blue',
          text: 'She is tall. She has got short hair and blue eyes.',
        },
      ],
      answer: 'juste',
      hint: {
        fr: 'Vérifie quatre choses dans l’ordre : she ou he, la taille, les cheveux, les yeux.',
        es: 'Revisa cuatro cosas en orden: she o he, la estatura, el pelo, los ojos.',
      },
      explanation: {
        fr: 'Nour est une fille : « She ». Grande se dit « tall ». Ici, « short » décrit les cheveux, et « brown » les yeux.',
        es: 'Nour es una niña: « She ». Alta se dice « tall ». Aquí « short » describe el pelo y « brown » los ojos.',
      },
    },
    {
      id: 'probleme-famille-jamal',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Jamal dit : « I’ve got three sisters and two brothers. » Combien d’enfants y a-t-il dans sa famille, en comptant Jamal ?',
        es: 'Jamal dice: « I’ve got three sisters and two brothers. » ¿Cuántos niños hay en su familia, contando a Jamal?',
      },
      answers: ['6'],
      hint: {
        fr: 'Traduis les deux nombres, additionne-les, puis pense à celui qui parle.',
        es: 'Traduce los dos números, súmalos y luego piensa en quien habla.',
      },
      explanation: {
        fr: '« Three sisters » : 3 sœurs. « Two brothers » : 2 frères. Avec Jamal, 3 + 2 + 1 = 6 enfants.',
        es: '« Three sisters »: 3 hermanas. « Two brothers »: 2 hermanos. Con Jamal, 3 + 2 + 1 = 6 niños.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-famille',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot anglais à son sens.',
        es: 'Une cada palabra inglesa con su significado.',
      },
      pairs: [
        {
          id: 'father',
          left: 'father',
          right: { fr: 'le père', es: 'el padre' },
        },
        {
          id: 'grandmother',
          left: 'grandmother',
          right: { fr: 'la grand-mère', es: 'la abuela' },
        },
        { id: 'uncle', left: 'uncle', right: { fr: "l'oncle", es: 'el tío' } },
        {
          id: 'cousin',
          left: 'cousin',
          right: { fr: 'le cousin, la cousine', es: 'el primo, la prima' },
        },
        {
          id: 'parents',
          left: 'parents',
          right: { fr: 'le père et la mère', es: 'el padre y la madre' },
        },
      ],
      explanation: {
        fr: '« Uncle » est l’oncle et « cousin » sert pour un garçon comme pour une fille. « Parents » désigne seulement le père et la mère.',
        es: '« Uncle » es el tío y « cousin » sirve para un niño y para una niña. « Parents » son solo el padre y la madre.',
      },
    },
    {
      id: 'quiz-animal',
      kind: 'choice',
      prompt: {
        fr: 'Comment s’appelle cet animal en anglais ?',
        es: '¿Cómo se llama este animal en inglés?',
      },
      visual: { kind: 'picture', glyph: '🐰' },
      options: [
        { id: 'rabbit', text: 'a rabbit' },
        { id: 'mouse', text: 'a mouse' },
        { id: 'hamster', text: 'a hamster' },
        { id: 'bird', text: 'a bird' },
      ],
      answer: 'rabbit',
      explanation: {
        fr: 'Le lapin se dit « a rabbit ». « A mouse » est une souris.',
        es: 'El conejo se dice « a rabbit ». « A mouse » es un ratón.',
      },
    },
    {
      id: 'quiz-have-got',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne forme.',
        es: 'Completa con la forma correcta.',
      },
      text: 'My father {1} got a brother. I {2} got an uncle.',
      gaps: [
        { id: '1', options: ['has', 'have', 'is'], answer: 0 },
        { id: '2', options: ['have', 'has', 'am'], answer: 0 },
      ],
      explanation: {
        fr: '« My father », c’est « he » : « has got ». Avec « I », on dit « have got ».',
        es: '« My father » es « he »: « has got ». Con « I » se dice « have got ».',
      },
    },
    {
      id: 'quiz-his-her',
      kind: 'choice',
      prompt: {
        fr: 'Lucas est un garçon. Sa grand-mère s’appelle Rose. Quelle phrase est correcte ?',
        es: 'Lucas es un niño. Su abuela se llama Rose. ¿Qué frase es correcta?',
      },
      options: [
        { id: 'his', text: 'His grandmother is Rose.' },
        { id: 'her', text: 'Her grandmother is Rose.' },
        { id: 'he', text: 'He grandmother is Rose.' },
        { id: 'your', text: 'Your grandmother is Rose.' },
      ],
      answer: 'his',
      explanation: {
        fr: 'Le possesseur est Lucas, un garçon : « his grandmother ». Le mot « grandmother » ne change pas le choix.',
        es: 'Quien posee es Lucas, un niño: « his grandmother ». La palabra « grandmother » no cambia la elección.',
      },
    },
    {
      id: 'quiz-ordre',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour dire « Ma mère a les cheveux longs ».',
        es: 'Ordena las palabras para decir « Mi madre tiene el pelo largo ».',
      },
      items: [
        { id: 'my', text: 'My' },
        { id: 'mother', text: 'mother' },
        { id: 'has', text: 'has' },
        { id: 'got', text: 'got' },
        { id: 'long', text: 'long' },
        { id: 'hair', text: 'hair.' },
      ],
      explanation: {
        fr: '« My mother has got long hair. » L’adjectif « long » vient avant « hair ».',
        es: '« My mother has got long hair. » El adjetivo « long » va antes de « hair ».',
      },
    },
    {
      id: 'quiz-parents',
      kind: 'truefalse',
      prompt: {
        fr: '« My parents » désigne mon père, ma mère, mes oncles et mes tantes.',
        es: '« My parents » son mi padre, mi madre, mis tíos y mis tías.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. « My parents » désigne seulement le père et la mère. Le reste de la famille, ce sont les « relatives ».',
        es: 'Falso. « My parents » son solo el padre y la madre. El resto de la familia son los « relatives ».',
      },
    },
    {
      id: 'quiz-age-ou-avoir',
      kind: 'choice',
      prompt: {
        fr: 'Tu as dix ans et tu as un chien. Quelle paire de phrases est correcte ?',
        es: 'Tienes diez años y tienes un perro. ¿Qué par de frases es correcto?',
      },
      options: [
        { id: 'juste', text: "I'm ten. I've got a dog." },
        { id: 'have-age', text: "I've got ten years. I've got a dog." },
        { id: 'be-chien', text: "I'm ten. I'm got a dog." },
        { id: 'sans-got', text: 'I have ten. I got a dog.' },
      ],
      answer: 'juste',
      explanation: {
        fr: 'L’âge se dit avec be : « I’m ten ». Ce que l’on possède se dit avec have got : « I’ve got a dog ».',
        es: 'La edad se dice con be: « I’m ten ». Lo que uno tiene se dice con have got: « I’ve got a dog ».',
      },
    },
    {
      id: 'quiz-tall',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le mot anglais qui veut dire « grand » pour la taille d’une personne.',
        es: 'Escribe la palabra inglesa que significa « alto » para la estatura de una persona.',
      },
      answers: ['tall'],
      explanation: {
        fr: '« Tall » veut dire grand. Son contraire est « short ».',
        es: '« Tall » significa alto. Su contrario es « short ».',
      },
    },
  ],
  flashcards: [
    {
      id: 'elle-a-un-chat',
      front: {
        fr: 'Comment dis-tu « Elle a un chat » ?',
        es: '¿Cómo dices « Ella tiene un gato »?',
      },
      back: "She has got a cat. / She's got a cat.",
    },
    {
      id: 'his-her',
      front: {
        fr: 'Quelle est la différence entre « his » et « her » ?',
        es: '¿Cuál es la diferencia entre « his » y « her »?',
      },
      back: {
        fr: 'His : le possesseur est un garçon ou un homme. Her : une fille ou une femme.',
        es: 'His: quien posee es un niño o un hombre. Her: una niña o una mujer.',
      },
    },
    {
      id: 'grands-parents',
      front: {
        fr: 'Comment dis-tu « ma grand-mère » et « mon grand-père » ?',
        es: '¿Cómo dices « mi abuela » y « mi abuelo »?',
      },
      back: 'my grandmother, my grandfather',
    },
    {
      id: 'demander-animal',
      front: {
        fr: 'Comment demandes-tu à quelqu’un s’il a un animal ?',
        es: '¿Cómo le preguntas a alguien si tiene una mascota?',
      },
      back: 'Have you got a pet?',
    },
    {
      id: 'yeux-bleus',
      front: {
        fr: 'Comment dis-tu « des yeux bleus » ?',
        es: '¿Cómo dices « ojos azules »?',
      },
      back: {
        fr: 'blue eyes : l’adjectif avant le nom, sans -s',
        es: 'blue eyes: el adjetivo antes del sustantivo, sin -s',
      },
    },
    {
      id: 'tall-short',
      front: {
        fr: 'Que veulent dire « tall » et « short » ?',
        es: '¿Qué significan « tall » y « short »?',
      },
      back: {
        fr: 'Grand et petit, pour la taille.',
        es: 'Alto y bajo, para la estatura.',
      },
    },
    {
      id: 'parents',
      front: {
        fr: 'Que veut dire « my parents » ?',
        es: '¿Qué significa « my parents »?',
      },
      back: { fr: 'Mon père et ma mère.', es: 'Mi padre y mi madre.' },
    },
  ],
}
