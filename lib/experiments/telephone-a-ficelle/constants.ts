import type { Experiment } from '@/lib/experiments/schema'

export const TELEPHONE_A_FICELLE: Experiment = {
  slug: 'telephone-a-ficelle',
  title: {
    fr: 'Un téléphone avec deux gobelets et une ficelle',
    es: 'Un teléfono con dos vasos y un cordón',
  },
  theme: 'objets',
  level: '6e',
  minutes: 25,
  optional: false,
  adult: false,
  question: {
    fr: 'Le son peut-il voyager le long d’une ficelle ?',
    es: '¿Puede viajar el sonido a lo largo de un cordón?',
  },
  material: [
    {
      item: {
        fr: '2 gobelets en carton ou en plastique',
        es: '2 vasos de cartón o de plástico',
      },
      alternative: {
        fr: '2 pots de yaourt, ou 2 boîtes de conserve sans bord coupant',
        es: '2 vasitos de yogur, o 2 latas sin bordes cortantes',
      },
    },
    {
      item: {
        fr: '5 à 10 mètres de ficelle fine',
        es: 'de 5 a 10 metros de cordón delgado',
      },
      alternative: {
        fr: 'du fil de pêche ou du gros fil à coudre',
        es: 'hilo de pescar o hilo grueso de coser',
      },
    },
    {
      item: { fr: '2 trombones', es: '2 clips' },
      alternative: {
        fr: '2 petits bouts de bâton',
        es: '2 pedacitos de palito',
      },
    },
    {
      item: {
        fr: 'un clou ou un crayon bien taillé, pour percer',
        es: 'un clavo o un lápiz con buena punta, para perforar',
      },
    },
    {
      item: {
        fr: 'une autre personne pour parler avec toi',
        es: 'otra persona para hablar contigo',
      },
    },
  ],
  safety: {
    fr: 'Un adulte perce les gobelets. Parle sans crier : l’oreille de l’autre est collée au gobelet.',
    es: 'Un adulto perfora los vasos. Habla sin gritar: la oreja de la otra persona está pegada al vaso.',
  },
  steps: [
    {
      fr: 'Demande à un adulte de percer un petit trou au centre du fond de chaque gobelet.',
      es: 'Pídele a un adulto que haga un agujerito en el centro del fondo de cada vaso.',
    },
    {
      fr: 'Passe un bout de la ficelle dans un trou, de l’extérieur vers l’intérieur. Attache-le au trombone.',
      es: 'Pasa una punta del cordón por un agujero, de afuera hacia adentro. Átala al clip.',
    },
    {
      fr: 'Fais pareil avec l’autre bout et l’autre gobelet.',
      es: 'Haz lo mismo con la otra punta y el otro vaso.',
    },
    {
      fr: 'Éloigne-toi de l’autre personne jusqu’à ce que la ficelle soit bien tendue. Elle ne doit toucher aucun objet.',
      es: 'Aléjate de la otra persona hasta que el cordón quede bien tenso. No debe tocar ningún objeto.',
    },
    {
      fr: 'L’un parle doucement dans son gobelet. L’autre pose le sien contre son oreille.',
      es: 'Uno habla bajito en su vaso. El otro pone el suyo contra la oreja.',
    },
    {
      fr: 'Recommence avec la ficelle détendue, puis en pinçant la ficelle au milieu.',
      es: 'Repite con el cordón flojo y luego pellizcando el cordón en el medio.',
    },
  ],
  predict: {
    fr: 'Entendras-tu mieux la voix avec la ficelle tendue ou détendue ? Que se passera-t-il si quelqu’un pince la ficelle ?',
    es: '¿Oirás mejor la voz con el cordón tenso o flojo? ¿Qué pasará si alguien pellizca el cordón?',
  },
  observe: {
    fr: 'Pour chaque essai, note si tu entends la voix bien, un peu ou pas du tout.',
    es: 'En cada prueba, anota si oyes la voz bien, un poco o nada.',
  },
  table: {
    columns: [
      { fr: 'Ficelle', es: 'Cordón' },
      { fr: 'J’entends la voix ?', es: '¿Oigo la voz?' },
    ],
    rows: [
      { fr: 'Tendue', es: 'Tenso' },
      { fr: 'Détendue', es: 'Flojo' },
      { fr: 'Pincée au milieu', es: 'Pellizcado en el medio' },
    ],
  },
  explanation: {
    fr: 'Un son est une **vibration** : quelque chose tremble très vite, d’avant en arrière. Quand tu parles, ta voix fait vibrer l’air, puis le fond du gobelet.\n\nLe fond du gobelet tire et relâche la ficelle. Si elle est tendue, la vibration court le long de la ficelle jusqu’à l’autre gobelet. Son fond vibre à son tour et fait vibrer l’air près de l’oreille.\n\nUne ficelle détendue ou pincée arrête la vibration, et le son ne passe plus. Le son voyage dans l’air, mais aussi dans un solide comme la ficelle.',
    es: 'Un sonido es una **vibración**: algo tiembla muy rápido, hacia adelante y hacia atrás. Cuando hablas, tu voz hace vibrar el aire y luego el fondo del vaso.\n\nEl fondo del vaso tira del cordón y lo suelta. Si está tenso, la vibración corre a lo largo del cordón hasta el otro vaso. Su fondo vibra a su vez y hace vibrar el aire cerca de la oreja.\n\nUn cordón flojo o pellizcado detiene la vibración, y el sonido ya no pasa. El sonido viaja por el aire, pero también por un sólido como el cordón.',
  },
  misconception: {
    fr: '« La voix passe à l’intérieur de la ficelle, comme l’eau dans un tuyau. » Rien ne circule dans la ficelle. La ficelle elle-même vibre, d’un gobelet à l’autre.',
    es: '«La voz pasa por dentro del cordón, como el agua por un tubo». Nada circula por dentro del cordón. El mismo cordón vibra, de un vaso al otro.',
  },
  further: {
    fr: 'Essaie une ficelle plus longue, puis du fil de pêche. Avec trois gobelets et deux ficelles nouées au milieu, peut-on se parler à trois ?',
    es: 'Prueba un cordón más largo y luego hilo de pescar. Con tres vasos y dos cordones atados en el medio, ¿pueden hablar tres personas?',
  },
  scene: {
    ground: 'aucun',
    before: {
      fr: 'Deux gobelets reliés par le fond avec une ficelle bien tendue.',
      es: 'Dos vasos unidos por el fondo con un cordón bien tenso.',
    },
    after: {
      fr: 'La voix fait vibrer le fond du premier gobelet. La vibration court le long de la ficelle jusqu’au second gobelet, près de l’oreille.',
      es: 'La voz hace vibrar el fondo del primer vaso. La vibración corre a lo largo del cordón hasta el segundo vaso, cerca de la oreja.',
    },
    parts: [
      { kind: 'cup', x: 60, y: 100, flip: true },
      { kind: 'cup', x: 260, y: 100 },
      {
        kind: 'arrow',
        x: 60,
        y: 100,
        dx: 200,
        dy: 0,
        head: false,
        phase: 'avant',
      },
      {
        kind: 'arrow',
        x: 60,
        y: 100,
        dx: 200,
        dy: 0,
        head: false,
        flow: true,
        tone: 'accent',
        phase: 'apres',
      },
      { kind: 'waves', x: 4, y: 100, phase: 'apres' },
      { kind: 'waves', x: 292, y: 100, phase: 'apres' },
      {
        kind: 'label',
        x: 160,
        y: 90,
        text: { fr: 'ficelle tendue', es: 'cordón tenso' },
      },
      {
        kind: 'label',
        x: 45,
        y: 136,
        text: { fr: 'gobelet', es: 'vaso' },
      },
      {
        kind: 'label',
        x: 18,
        y: 70,
        text: { fr: 'voix', es: 'voz' },
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 296,
        y: 70,
        text: { fr: 'oreille', es: 'oreja' },
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 160,
        y: 122,
        text: { fr: 'vibration', es: 'vibración' },
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
