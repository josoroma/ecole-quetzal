import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_QUELQU_UN_QUE_J_ADMIRE: WritingSubject = {
  slug: 'quelqu-un-que-j-admire',
  title: { fr: 'Quelqu’un que j’admire', es: 'Alguien a quien admiro' },
  level: 'cm2',
  genre: 'portrait',
  instruction: {
    fr: 'Fais le portrait d’une personne que tu admires. Le lecteur doit pouvoir l’imaginer et comprendre pourquoi tu l’admires.',
    es: 'Haz el retrato de una persona a la que admiras. El lector debe poder imaginarla y entender por qué la admiras.',
  },
  length: { min: 100, max: 150 },
  ideas: [
    {
      fr: 'Qui est cette personne pour toi ?',
      es: '¿Quién es esa persona para ti?',
    },
    {
      fr: 'Que voit-on d’abord quand on la regarde ?',
      es: '¿Qué se ve primero cuando uno la mira?',
    },
    {
      fr: 'Quel geste ou quelle habitude la rend unique ?',
      es: '¿Qué gesto o qué costumbre la hace única?',
    },
    {
      fr: 'Que sait-elle faire que tu aimerais savoir faire ?',
      es: '¿Qué sabe hacer que a ti te gustaría saber hacer?',
    },
    {
      fr: 'Quel jour as-tu compris que tu l’admirais ?',
      es: '¿Qué día entendiste que la admirabas?',
    },
  ],
  words: [
    {
      label: { fr: 'Le physique', es: 'El aspecto físico' },
      words: [
        { fr: 'la silhouette', es: 'la figura' },
        { fr: 'le regard', es: 'la mirada' },
        { fr: 'la démarche', es: 'la manera de caminar' },
        { fr: 'une voix grave', es: 'una voz grave' },
        { fr: 'des cheveux frisés', es: 'pelo rizado' },
        { fr: 'des mains larges', es: 'manos anchas' },
      ],
    },
    {
      label: { fr: 'Le caractère', es: 'El carácter' },
      words: [
        { fr: 'patient, patiente', es: 'paciente' },
        { fr: 'généreux, généreuse', es: 'generoso, generosa' },
        { fr: 'têtu, têtue', es: 'terco, terca' },
        { fr: 'discret, discrète', es: 'discreto, discreta' },
        { fr: 'courageux, courageuse', es: 'valiente' },
        { fr: 'drôle', es: 'gracioso, graciosa' },
      ],
    },
    {
      label: {
        fr: 'Des verbes pour remplacer « est » et « a »',
        es: 'Verbos para reemplazar «est» y «a»',
      },
      words: [
        { fr: 'porter', es: 'llevar puesto' },
        { fr: 'sembler', es: 'parecer' },
        { fr: 'ressembler à', es: 'parecerse a' },
        { fr: 'sourire', es: 'sonreír' },
        { fr: 'froncer les sourcils', es: 'fruncir el ceño' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'Présenter la personne', es: 'Presentar a la persona' },
      hint: {
        fr: 'Dis qui elle est pour toi et depuis quand tu la connais.',
        es: 'Di quién es para ti y desde cuándo la conoces.',
      },
    },
    {
      title: { fr: 'Son physique', es: 'Su aspecto' },
      hint: {
        fr: 'Choisis trois détails, du plus visible au plus petit.',
        es: 'Elige tres detalles, del más visible al más pequeño.',
      },
    },
    {
      title: { fr: 'Son caractère', es: 'Su carácter' },
      hint: {
        fr: 'Donne une qualité et montre-la par un geste ou une habitude.',
        es: 'Da una cualidad y muéstrala con un gesto o una costumbre.',
      },
    },
    {
      title: { fr: 'Pourquoi tu l’admires', es: 'Por qué la admiras' },
      hint: {
        fr: 'Raconte un moment précis en deux ou trois phrases.',
        es: 'Cuenta un momento preciso en dos o tres oraciones.',
      },
    },
  ],
  criteria: [
    {
      id: 'presentation',
      label: {
        fr: 'On sait qui est la personne dès les premières phrases.',
        es: 'Se sabe quién es la persona desde las primeras oraciones.',
      },
    },
    {
      id: 'physique',
      label: {
        fr: 'Le portrait donne au moins trois détails physiques.',
        es: 'El retrato da al menos tres detalles físicos.',
      },
    },
    {
      id: 'caractere',
      label: {
        fr: 'Une qualité est montrée par un geste ou une habitude.',
        es: 'Una cualidad se muestra con un gesto o una costumbre.',
      },
    },
    {
      id: 'raison',
      label: {
        fr: 'On comprend pourquoi cette personne est admirée.',
        es: 'Se entiende por qué esa persona es admirada.',
      },
    },
    {
      id: 'verbes',
      label: {
        fr: 'Les verbes « être » et « avoir » ne reviennent pas à chaque phrase.',
        es: 'Los verbos «être» y «avoir» no se repiten en cada oración.',
      },
    },
    {
      id: 'accords',
      label: {
        fr: 'Les adjectifs sont accordés avec la personne décrite.',
        es: 'Los adjetivos concuerdan con la persona descrita.',
      },
    },
  ],
  examples: [
    {
      fr: 'Ses mains sont larges et abîmées, mais elles réparent tout sans bruit.',
      es: 'Sus manos son anchas y están gastadas, pero lo arreglan todo sin ruido.',
    },
    {
      fr: 'Quand elle rit, elle ferme les yeux et tout le monde rit avec elle.',
      es: 'Cuando se ríe, cierra los ojos y todos ríen con ella.',
    },
  ],
}
