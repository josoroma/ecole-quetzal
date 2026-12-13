import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const HISTOIRE_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'timeline',
      mode: 'explorer',
      start: -800,
      end: -300,
      events: [
        {
          year: -800,
          end: -701,
          label: {
            fr: 'Poèmes d’Homère',
            es: 'Poemas de Homero',
          },
          detail: {
            fr: 'L’Iliade et l’Odyssée sont composées au VIIIe siècle avant J.-C.',
            es: 'La Ilíada y la Odisea se componen en el siglo VIII a. C.',
          },
        },
        {
          year: -776,
          label: {
            fr: 'Premiers concours d’Olympie',
            es: 'Primeras competencias de Olimpia',
          },
          detail: {
            fr: '776 avant J.-C. : c’est la date que donnait la tradition grecque.',
            es: '776 a. C.: es la fecha que daba la tradición griega.',
          },
        },
        {
          year: -600,
          label: {
            fr: 'Fondation de Massalia',
            es: 'Fundación de Massalia',
          },
          detail: {
            fr: 'Vers 600 avant J.-C., des Grecs venus de la cité de Phocée fondent Marseille.',
            es: 'Hacia 600 a. C., unos griegos llegados de la ciudad de Focea fundan Marsella.',
          },
        },
        {
          year: -508,
          label: {
            fr: 'Réformes de Clisthène à Athènes',
            es: 'Reformas de Clístenes en Atenas',
          },
          detail: {
            fr: 'Vers 508 avant J.-C. : la démocratie se met en place.',
            es: 'Hacia 508 a. C.: la democracia empieza a organizarse.',
          },
        },
        {
          year: -490,
          label: {
            fr: 'Bataille de Marathon',
            es: 'Batalla de Maratón',
          },
          detail: {
            fr: '490 avant J.-C. : les Athéniens repoussent une armée perse.',
            es: '490 a. C.: los atenienses rechazan a un ejército persa.',
          },
        },
        {
          year: -447,
          end: -432,
          label: {
            fr: 'Construction du Parthénon',
            es: 'Construcción del Partenón',
          },
          detail: {
            fr: 'De 447 à 432 avant J.-C., au temps de Périclès, sur l’Acropole d’Athènes.',
            es: 'De 447 a 432 a. C., en tiempos de Pericles, en la Acrópolis de Atenas.',
          },
        },
        {
          year: -338,
          label: {
            fr: 'Bataille de Chéronée',
            es: 'Batalla de Queronea',
          },
          detail: {
            fr: '338 avant J.-C. : Philippe II de Macédoine bat les cités grecques.',
            es: '338 a. C.: Filipo II de Macedonia vence a las ciudades griegas.',
          },
        },
        {
          year: -336,
          end: -323,
          label: {
            fr: 'Règne d’Alexandre le Grand',
            es: 'Reinado de Alejandro Magno',
          },
          detail: {
            fr: 'De 336 à 323 avant J.-C. : il conquiert l’Empire perse.',
            es: 'De 336 a 323 a. C.: conquista el Imperio persa.',
          },
        },
      ],
    },
    title: {
      fr: 'Cinq siècles de monde grec',
      es: 'Cinco siglos de mundo griego',
    },
    summary: {
      fr: 'Explore une frise chronologique, puis replace chaque événement à sa date.',
      es: 'Explora una línea del tiempo y luego coloca cada acontecimiento en su fecha.',
    },
    subject: 'histoire-geo',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'timeline',
      mode: 'placer',
      start: -520,
      end: -300,
      events: [
        {
          year: -508,
          label: {
            fr: 'Réformes de Clisthène',
            es: 'Reformas de Clístenes',
          },
        },
        {
          year: -490,
          label: {
            fr: 'Bataille de Marathon',
            es: 'Batalla de Maratón',
          },
        },
        {
          year: -447,
          end: -432,
          label: {
            fr: 'Construction du Parthénon',
            es: 'Construcción del Partenón',
          },
        },
        {
          year: -338,
          label: {
            fr: 'Bataille de Chéronée',
            es: 'Batalla de Queronea',
          },
        },
        {
          year: -336,
          end: -323,
          label: {
            fr: 'Règne d’Alexandre le Grand',
            es: 'Reinado de Alejandro Magno',
          },
        },
      ],
    },
    title: {
      fr: 'Place les repères d’Athènes à Alexandre',
      es: 'Coloca las referencias de Atenas a Alejandro',
    },
    summary: {
      fr: 'Explore une frise chronologique, puis replace chaque événement à sa date.',
      es: 'Explora una línea del tiempo y luego coloca cada acontecimiento en su fecha.',
    },
    subject: 'histoire-geo',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'timeline',
      mode: 'explorer',
      start: -400000,
      end: 0,
      events: [
        {
          year: -400000,
          end: -10000,
          label: {
            fr: 'Paléolithique',
            es: 'Paleolítico',
          },
          detail: {
            fr: 'Le temps des chasseurs-cueilleurs. Il a commencé bien avant le bord gauche de cette frise, il y a environ 3 millions d’années.',
            es: 'El tiempo de los cazadores-recolectores. Empezó mucho antes del borde izquierdo de esta línea, hace unos 3 millones de años.',
          },
        },
        {
          year: -400000,
          label: {
            fr: 'Maîtrise du feu',
            es: 'Dominio del fuego',
          },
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
    title: {
      fr: 'La Préhistoire sur une frise',
      es: 'La Prehistoria en una línea de tiempo',
    },
    summary: {
      fr: 'Explore une frise chronologique, puis replace chaque événement à sa date.',
      es: 'Explora una línea del tiempo y luego coloca cada acontecimiento en su fecha.',
    },
    subject: 'histoire-geo',
    levels: ['6e'],
  },
  {
    spec: { id: 'republic', view: 'symboles' },
    title: {
      fr: 'Les symboles de la République',
      es: 'Los símbolos de la República',
    },
    summary: {
      fr: 'Touche le drapeau, Marianne, la devise, la Marseillaise, le 14 juillet et le coq.',
      es: 'Toca la bandera, Marianne, el lema, la Marsellesa, el 14 de julio y el gallo.',
    },
    subject: 'histoire-geo',
    levels: ['cm2'],
  },
  {
    spec: { id: 'republic', view: 'institutions' },
    title: {
      fr: 'Qui élit qui dans la République',
      es: 'Quién elige a quién en la República',
    },
    summary: {
      fr: 'Suis les flèches des citoyens vers le président, les députés, les sénateurs et le maire.',
      es: 'Sigue las flechas de los ciudadanos hacia el presidente, los diputados, los senadores y el alcalde.',
    },
    subject: 'histoire-geo',
    levels: ['cm2'],
  },
  {
    spec: { id: 'europe-union' },
    title: {
      fr: 'L’Union européenne de 1957 à aujourd’hui',
      es: 'La Unión Europea de 1957 a hoy',
    },
    summary: {
      fr: 'Fais glisser les années et regarde les pays entrer dans l’Union, puis adopter l’euro.',
      es: 'Desliza los años y mira cómo los países entran en la Unión y luego adoptan el euro.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
]
