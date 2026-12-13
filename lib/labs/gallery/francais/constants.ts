import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const FRANCAIS_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'tagger',
      mode: 'fonctions',
      tags: ['cc-temps', 'cc-lieu', 'cc-maniere'],
      sentences: [
        {
          tokens: [
            {
              text: 'Hier,',
              tag: 'cc-temps',
            },
            {
              text: 'les pêcheurs',
            },
            {
              text: 'ont tiré',
            },
            {
              text: 'leurs filets',
            },
            {
              text: 'avec précaution.',
              tag: 'cc-maniere',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Dans la cour,',
              tag: 'cc-lieu',
            },
            {
              text: 'les élèves',
            },
            {
              text: 'jouent',
            },
            {
              text: 'bruyamment.',
              tag: 'cc-maniere',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Un orage',
            },
            {
              text: 'a éclaté',
            },
            {
              text: 'pendant la nuit',
              tag: 'cc-temps',
            },
            {
              text: 'au-dessus de la vallée.',
              tag: 'cc-lieu',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Chaque samedi,',
              tag: 'cc-temps',
            },
            {
              text: 'Malik',
            },
            {
              text: 'nage',
            },
            {
              text: 'à la piscine',
              tag: 'cc-lieu',
            },
            {
              text: 'avec plaisir.',
              tag: 'cc-maniere',
            },
          ],
        },
      ],
    },
    title: {
      fr: 'Temps, lieu ou manière ?',
      es: '¿Tiempo, lugar o modo?',
    },
    summary: {
      fr: 'Choisis une étiquette et touche les mots qui la portent, puis vérifie.',
      es: 'Elige una etiqueta y toca las palabras que la llevan; luego comprueba.',
    },
    subject: 'francais',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'tagger',
      mode: 'classes',
      tags: ['verbe', 'conjonction'],
      sentences: [
        {
          tokens: [
            {
              text: 'Le tonnerre',
            },
            {
              text: 'gronde',
              tag: 'verbe',
            },
            {
              text: 'et',
              tag: 'conjonction',
            },
            {
              text: 'le chien',
            },
            {
              text: 'se cache',
              tag: 'verbe',
            },
            {
              text: 'sous le lit.',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Nous',
            },
            {
              text: 'partirons',
              tag: 'verbe',
            },
            {
              text: 'quand',
              tag: 'conjonction',
            },
            {
              text: 'le soleil',
            },
            {
              text: 'se lèvera.',
              tag: 'verbe',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Amadou',
            },
            {
              text: 'pense',
              tag: 'verbe',
            },
            {
              text: 'que',
              tag: 'conjonction',
            },
            {
              text: 'son équipe',
            },
            {
              text: 'gagnera',
              tag: 'verbe',
            },
            {
              text: 'le tournoi.',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Je',
            },
            {
              text: 'cherchais',
              tag: 'verbe',
            },
            {
              text: 'mon parapluie,',
            },
            {
              text: 'mais',
              tag: 'conjonction',
            },
            {
              text: 'il',
            },
            {
              text: 'pleuvait',
              tag: 'verbe',
            },
            {
              text: 'déjà.',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Elle',
            },
            {
              text: 'reste',
              tag: 'verbe',
            },
            {
              text: 'à la maison',
            },
            {
              text: 'parce que',
              tag: 'conjonction',
            },
            {
              text: 'son frère',
            },
            {
              text: 'est',
              tag: 'verbe',
            },
            {
              text: 'malade.',
            },
          ],
        },
        {
          tokens: [
            {
              text: 'Si',
              tag: 'conjonction',
            },
            {
              text: 'tu',
            },
            {
              text: 'arroses',
              tag: 'verbe',
            },
            {
              text: 'ces graines,',
            },
            {
              text: 'elles',
            },
            {
              text: 'germeront',
              tag: 'verbe',
            },
            {
              text: 'vite.',
            },
          ],
        },
      ],
    },
    title: {
      fr: 'Repère les verbes et les conjonctions',
      es: 'Localiza los verbos y las conjunciones',
    },
    summary: {
      fr: 'Choisis une étiquette et touche les mots qui la portent, puis vérifie.',
      es: 'Elige una etiqueta y toca las palabras que la llevan; luego comprueba.',
    },
    subject: 'francais',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'word-builder',
      prefixes: ['re', 'dé', 'sur', 'pré', 'in', 'mal'],
      suffixes: [],
      bases: [
        {
          base: 'monter',
          words: [
            {
              prefix: '',
              suffix: '',
              word: 'monter',
              meaning: {
                fr: 'aller vers le haut ; assembler les pièces d’un objet',
                es: 'subir; armar las piezas de un objeto',
              },
            },
            {
              prefix: 're',
              suffix: '',
              word: 'remonter',
              meaning: {
                fr: 'monter de nouveau',
                es: 'volver a subir; volver a armar',
              },
            },
            {
              prefix: 'dé',
              suffix: '',
              word: 'démonter',
              meaning: {
                fr: 'séparer les pièces d’un objet : le contraire de monter',
                es: 'desarmar un objeto: lo contrario de armar',
              },
            },
            {
              prefix: 'sur',
              suffix: '',
              word: 'surmonter',
              meaning: {
                fr: 'passer par-dessus un obstacle, venir à bout d’une difficulté',
                es: 'pasar por encima de un obstáculo, superar una dificultad',
              },
            },
          ],
        },
        {
          base: 'voir',
          words: [
            {
              prefix: '',
              suffix: '',
              word: 'voir',
              meaning: {
                fr: 'percevoir avec les yeux',
                es: 'ver',
              },
            },
            {
              prefix: 're',
              suffix: '',
              word: 'revoir',
              meaning: {
                fr: 'voir de nouveau',
                es: 'volver a ver',
              },
            },
            {
              prefix: 'pré',
              suffix: '',
              word: 'prévoir',
              meaning: {
                fr: 'penser à l’avance à ce qui va arriver',
                es: 'pensar con anticipación en lo que va a pasar',
              },
            },
          ],
        },
        {
          base: 'placer',
          words: [
            {
              prefix: '',
              suffix: '',
              word: 'placer',
              meaning: {
                fr: 'mettre à une place',
                es: 'poner en un lugar',
              },
            },
            {
              prefix: 're',
              suffix: '',
              word: 'replacer',
              meaning: {
                fr: 'remettre à sa place',
                es: 'volver a poner en su lugar',
              },
            },
            {
              prefix: 'dé',
              suffix: '',
              word: 'déplacer',
              meaning: {
                fr: 'changer de place',
                es: 'cambiar de lugar',
              },
            },
          ],
        },
        {
          base: 'juste',
          words: [
            {
              prefix: '',
              suffix: '',
              word: 'juste',
              meaning: {
                fr: 'qui donne à chacun ce qui lui revient',
                es: 'que da a cada uno lo que le corresponde',
              },
            },
            {
              prefix: 'in',
              suffix: '',
              word: 'injuste',
              meaning: {
                fr: 'qui n’est pas juste',
                es: 'que no es justo',
              },
            },
          ],
        },
        {
          base: 'adroit',
          words: [
            {
              prefix: '',
              suffix: '',
              word: 'adroit',
              meaning: {
                fr: 'habile de ses mains',
                es: 'hábil con las manos',
              },
            },
            {
              prefix: 'mal',
              suffix: '',
              word: 'maladroit',
              meaning: {
                fr: 'qui n’est pas adroit : il fait tomber, il renverse',
                es: 'que no es hábil: deja caer, derrama',
              },
            },
          ],
        },
      ],
    },
    title: {
      fr: 'Essaie des préfixes',
      es: 'Prueba prefijos',
    },
    summary: {
      fr: 'Assemble un préfixe, un radical et un suffixe pour fabriquer des mots de la même famille.',
      es: 'Une un prefijo, una raíz y un sufijo para formar palabras de la misma familia.',
    },
    subject: 'francais',
    levels: ['cm2'],
  },
  {
    spec: {
      id: 'agreement',
      phrases: [
        {
          ms: ['un', 'joueur', 'blessé'],
          fs: ['une', 'joueuse', 'blessée'],
          mp: ['des', 'joueurs', 'blessés'],
          fp: ['des', 'joueuses', 'blessées'],
        },
        {
          ms: ['le', 'cousin', 'surpris'],
          fs: ['la', 'cousine', 'surprise'],
          mp: ['les', 'cousins', 'surpris'],
          fp: ['les', 'cousines', 'surprises'],
        },
        {
          ms: ['ce', 'chat', 'endormi'],
          fs: ['cette', 'chatte', 'endormie'],
          mp: ['ces', 'chats', 'endormis'],
          fp: ['ces', 'chattes', 'endormies'],
        },
        {
          ms: ['un', 'élève', 'assis'],
          fs: ['une', 'élève', 'assise'],
          mp: ['des', 'élèves', 'assis'],
          fp: ['des', 'élèves', 'assises'],
        },
      ],
    },
    title: {
      fr: 'Accorde le participe passé comme un adjectif',
      es: 'Concuerda el participio pasado como un adjetivo',
    },
    summary: {
      fr: 'Change le genre et le nombre du groupe nominal et regarde quelles terminaisons changent.',
      es: 'Cambia el género y el número del grupo nominal y mira qué terminaciones cambian.',
    },
    subject: 'francais',
    levels: ['cm2'],
  },
]
