import type { Experiment } from '@/lib/experiments/schema'

export const COEUR_QUI_BAT: Experiment = {
  slug: 'coeur-qui-bat',
  title: {
    fr: 'Mon cœur pendant l’effort',
    es: 'Mi corazón durante el ejercicio',
  },
  theme: 'vivant',
  level: 'cm2',
  minutes: 15,
  optional: false,
  adult: false,
  question: {
    fr: 'Mon cœur bat-il plus vite quand je cours ? Combien de temps lui faut-il pour ralentir ?',
    es: '¿Mi corazón late más rápido cuando corro? ¿Cuánto tarda en volver a latir despacio?',
  },
  material: [
    {
      item: {
        fr: 'une montre ou un téléphone avec un chronomètre',
        es: 'un reloj o un celular con cronómetro',
      },
      alternative: {
        fr: 'une horloge avec une aiguille des secondes',
        es: 'un reloj de pared con segundero',
      },
    },
    {
      item: { fr: 'une feuille et un crayon', es: 'una hoja y un lápiz' },
    },
    {
      item: {
        fr: 'un peu de place pour sauter sur place',
        es: 'un poco de espacio para saltar en el lugar',
      },
    },
  ],
  safety: {
    fr: 'Si tu as de l’asthme ou un problème au cœur, demande d’abord à un adulte. Arrête-toi si la tête te tourne.',
    es: 'Si tienes asma o un problema del corazón, pregúntale primero a un adulto. Detente si te mareas.',
  },
  steps: [
    {
      fr: 'Assieds-toi au calme pendant 2 minutes.',
      es: 'Siéntate tranquilo durante 2 minutos.',
    },
    {
      fr: 'Pose l’index et le majeur à l’intérieur du poignet, du côté du pouce. N’utilise pas ton pouce. Cherche les petits coups : c’est ton pouls.',
      es: 'Pon el índice y el dedo medio en la parte interna de la muñeca, del lado del pulgar. No uses tu pulgar. Busca los golpecitos: es tu pulso.',
    },
    {
      fr: 'Compte les coups pendant 30 secondes. Multiplie par 2 : tu obtiens les battements par minute.',
      es: 'Cuenta los golpecitos durante 30 segundos. Multiplica por 2: obtienes los latidos por minuto.',
    },
    {
      fr: 'Saute sur place ou cours pendant 1 minute.',
      es: 'Salta en el lugar o corre durante 1 minuto.',
    },
    {
      fr: 'Compte tout de suite, de la même façon.',
      es: 'Cuenta enseguida, de la misma manera.',
    },
    {
      fr: 'Repose-toi assis pendant 2 minutes, puis compte une dernière fois.',
      es: 'Descansa sentado durante 2 minutos y cuenta por última vez.',
    },
  ],
  predict: {
    fr: 'Combien de battements par minute penses-tu avoir au repos ? Et juste après l’effort ? Ton cœur reviendra-t-il vite à son rythme de repos ?',
    es: '¿Cuántos latidos por minuto crees que tienes en reposo? ¿Y justo después del ejercicio? ¿Tu corazón volverá rápido a su ritmo de reposo?',
  },
  observe: {
    fr: 'Note les trois mesures en battements par minute, puis compare-les.',
    es: 'Anota las tres medidas en latidos por minuto y luego compáralas.',
  },
  table: {
    columns: [
      { fr: 'Moment', es: 'Momento' },
      { fr: 'Coups en 30 secondes', es: 'Golpecitos en 30 segundos' },
      { fr: 'Battements par minute', es: 'Latidos por minuto' },
    ],
    rows: [
      { fr: 'Au repos', es: 'En reposo' },
      { fr: 'Juste après l’effort', es: 'Justo después del ejercicio' },
      {
        fr: 'Après 2 minutes de repos',
        es: 'Después de 2 minutos de descanso',
      },
    ],
  },
  explanation: {
    fr: 'Ton cœur est un muscle qui pompe le sang dans tout ton corps. À chaque battement, il pousse le sang dans les **artères**. Ce coup se sent au poignet et au cou : c’est le **pouls**.\n\nLe sang apporte aux muscles le **dioxygène** de l’air et les nutriments des aliments. Quand tu cours, tes muscles travaillent plus et en consomment davantage. Le cœur bat plus vite pour leur en apporter plus.\n\nAu repos, les muscles en demandent moins, et le cœur ralentit peu à peu. À partir de 10 ans, le pouls au repos est le plus souvent entre 60 et 100 battements par minute, comme chez un adulte.',
    es: 'Tu corazón es un músculo que bombea la sangre por todo tu cuerpo. En cada latido, empuja la sangre dentro de las **arterias**. Ese golpe se siente en la muñeca y en el cuello: es el **pulso**.\n\nLa sangre lleva a los músculos el **oxígeno** del aire y los nutrientes de los alimentos. Cuando corres, tus músculos trabajan más y consumen más. El corazón late más rápido para llevarles más.\n\nEn reposo, los músculos piden menos y el corazón se calma poco a poco. Desde los 10 años, el pulso en reposo suele estar entre 60 y 100 latidos por minuto, como en un adulto.',
  },
  misconception: {
    fr: '« Le cœur est tout à gauche de la poitrine. » Il est presque au milieu, derrière l’os plat de la poitrine. Sa pointe est tournée vers la gauche : c’est pour cela qu’on le sent mieux de ce côté.',
    es: '«El corazón está del todo a la izquierda del pecho». Está casi en el centro, detrás del hueso plano del pecho. Su punta mira hacia la izquierda: por eso se siente mejor de ese lado.',
  },
  further: {
    fr: 'Mesure le pouls d’un adulte de ta famille, au repos. Est-il plus lent ou plus rapide que le tien ?',
    es: 'Mide el pulso de un adulto de tu familia, en reposo. ¿Es más lento o más rápido que el tuyo?',
  },
  lab: {
    id: 'body',
    name: { fr: 'Le corps humain', es: 'El cuerpo humano' },
  },
  scene: {
    ground: 'aucun',
    before: {
      fr: 'Un cœur au repos et une montre qui compte 30 secondes.',
      es: 'Un corazón en reposo y un reloj que cuenta 30 segundos.',
    },
    after: {
      fr: 'Après l’effort, le cœur bat plus vite et le sang circule plus vite dans le corps.',
      es: 'Después del ejercicio, el corazón late más rápido y la sangre circula más rápido por el cuerpo.',
    },
    parts: [
      { kind: 'heart', x: 100, y: 96, scale: 1.6, phase: 'avant' },
      { kind: 'heart', x: 100, y: 96, scale: 1.6, beat: true, phase: 'apres' },
      { kind: 'ring', x: 100, y: 96, r: 52, flow: true, phase: 'apres' },
      { kind: 'clock', x: 230, y: 92, scale: 1.6 },
      {
        kind: 'label',
        x: 230,
        y: 140,
        text: '30 s',
      },
      {
        kind: 'label',
        x: 100,
        y: 172,
        text: { fr: 'au repos', es: 'en reposo' },
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 100,
        y: 172,
        text: { fr: 'après l’effort', es: 'después del ejercicio' },
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 160,
        y: 48,
        text: { fr: 'sang', es: 'sangre' },
        anchor: 'start',
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
