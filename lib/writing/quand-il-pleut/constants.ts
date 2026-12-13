import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_QUAND_IL_PLEUT: WritingSubject = {
  slug: 'quand-il-pleut',
  title: { fr: 'Quand il pleut', es: 'Cuando llueve' },
  level: 'cm2',
  genre: 'poeme',
  instruction: {
    fr: 'Écris un poème d’au moins huit vers sur la pluie. Commence au moins trois vers par « Quand il pleut ». Chaque vers montre ce que la pluie change autour de toi.',
    es: 'Escribe en francés un poema de al menos ocho versos sobre la lluvia. Empieza al menos tres versos con « Quand il pleut » (cuando llueve). Cada verso muestra lo que la lluvia cambia a tu alrededor.',
  },
  length: { min: 40, max: 100 },
  ideas: [
    {
      fr: 'Que deviennent les rues, les toits, les feuilles quand il pleut ?',
      es: '¿Qué pasa con las calles, los techos, las hojas cuando llueve?',
    },
    {
      fr: 'Quel bruit fait la pluie sur un toit de tôle, sur un parapluie, dans une flaque ?',
      es: '¿Qué ruido hace la lluvia sobre un techo de lata, sobre un paraguas, en un charco?',
    },
    {
      fr: 'Que font les gens, les animaux, et toi ?',
      es: '¿Qué hacen las personas, los animales y tú?',
    },
    {
      fr: 'À quoi ressemblent les gouttes ? Compare-les à autre chose.',
      es: '¿A qué se parecen las gotas? Compáralas con otra cosa.',
    },
    {
      fr: 'Comment ton poème finit-il : la pluie s’arrête, ou elle continue ?',
      es: '¿Cómo termina tu poema: la lluvia para o sigue?',
    },
  ],
  words: [
    {
      label: { fr: 'La pluie', es: 'La lluvia' },
      words: [
        { fr: 'une averse', es: 'un aguacero' },
        { fr: 'une goutte', es: 'una gota' },
        { fr: 'ruisseler', es: 'chorrear' },
        { fr: 'une gouttière', es: 'una canaleta' },
        { fr: 'le tonnerre', es: 'el trueno' },
        { fr: 'une éclaircie', es: 'un claro, cuando vuelve el sol' },
      ],
    },
    {
      label: { fr: 'Les sons', es: 'Los sonidos' },
      words: [
        { fr: 'tambouriner', es: 'tamborilear' },
        { fr: 'crépiter', es: 'crepitar' },
        { fr: 'clapoter', es: 'chapotear' },
        { fr: 'chuchoter', es: 'susurrar' },
        { fr: 'gronder', es: 'retumbar' },
      ],
    },
    {
      label: { fr: 'Pour comparer', es: 'Para comparar' },
      words: [
        { fr: 'comme', es: 'como' },
        { fr: 'on dirait', es: 'parece' },
        { fr: 'pareil à', es: 'igual a' },
        { fr: 'ressembler à', es: 'parecerse a' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'Le premier vers', es: 'El primer verso' },
      hint: {
        fr: 'Commence par « Quand il pleut » et une chose que l’on voit.',
        es: 'Empieza con « Quand il pleut » y algo que se ve.',
      },
    },
    {
      title: { fr: 'Les vers du milieu', es: 'Los versos del medio' },
      hint: {
        fr: 'Un vers pour un son, un vers pour une odeur ou un geste. Reviens à « Quand il pleut » de temps en temps.',
        es: 'Un verso para un sonido, otro para un olor o un gesto. Vuelve a « Quand il pleut » de vez en cuando.',
      },
    },
    {
      title: { fr: 'Une comparaison', es: 'Una comparación' },
      hint: {
        fr: 'Compare la pluie ou les gouttes à autre chose avec « comme » ou « on dirait ».',
        es: 'Compara la lluvia o las gotas con otra cosa usando « comme » u « on dirait ».',
      },
    },
    {
      title: { fr: 'Le dernier vers', es: 'El último verso' },
      hint: {
        fr: 'Un vers qui termine le poème ou qui surprend le lecteur.',
        es: 'Un verso que cierra el poema o que sorprende al lector.',
      },
    },
  ],
  criteria: [
    {
      id: 'vers',
      label: {
        fr: 'Le poème compte au moins huit vers, un par ligne.',
        es: 'El poema tiene al menos ocho versos, uno por línea.',
      },
    },
    {
      id: 'reprise',
      label: {
        fr: '« Quand il pleut » ouvre au moins trois vers.',
        es: '« Quand il pleut » abre al menos tres versos.',
      },
    },
    {
      id: 'sens',
      label: {
        fr: 'Les vers parlent d’au moins deux sens : la vue, l’ouïe, l’odorat, le toucher.',
        es: 'Los versos hablan de al menos dos sentidos: la vista, el oído, el olfato, el tacto.',
      },
    },
    {
      id: 'comparaison',
      label: {
        fr: 'Le poème contient au moins une comparaison avec « comme » ou « on dirait ».',
        es: 'El poema tiene al menos una comparación con « comme » u « on dirait ».',
      },
    },
    {
      id: 'fin',
      label: {
        fr: 'Le dernier vers termine le poème ou surprend le lecteur.',
        es: 'El último verso cierra el poema o sorprende al lector.',
      },
    },
    {
      id: 'rythme',
      label: {
        fr: 'Lu à voix haute, le poème a un rythme : on entend les reprises.',
        es: 'Leído en voz alta, el poema tiene ritmo: se oyen las repeticiones.',
      },
    },
  ],
  examples: [
    {
      fr: 'Quand il pleut, le toit de tôle joue du tambour toute la nuit.',
      es: 'Cuando llueve, el techo de lata toca el tambor toda la noche.',
    },
    {
      fr: 'Quand il pleut, les flaques servent de miroir aux nuages.',
      es: 'Cuando llueve, los charcos les sirven de espejo a las nubes.',
    },
  ],
}
