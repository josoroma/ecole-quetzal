import type { GrammarTag } from '@/lib/grammar/schema'
import type { L10n } from '@/lib/i18n/types'

/** Name, short label and colour of every word class and function. */
export const GRAMMAR_TAGS: Record<
  GrammarTag,
  { label: L10n; short: string; text: string; bg: string; line: string }
> = {
  nom: {
    label: { fr: 'nom', es: 'sustantivo' },
    short: 'N',
    text: 'text-maths',
    bg: 'bg-maths/12',
    line: 'bg-maths',
  },
  determinant: {
    label: { fr: 'déterminant', es: 'determinante' },
    short: 'D',
    text: 'text-methodo',
    bg: 'bg-methodo/12',
    line: 'bg-methodo',
  },
  adjectif: {
    label: { fr: 'adjectif', es: 'adjetivo' },
    short: 'Adj',
    text: 'text-sciences',
    bg: 'bg-sciences/12',
    line: 'bg-sciences',
  },
  verbe: {
    label: { fr: 'verbe', es: 'verbo' },
    short: 'V',
    text: 'text-francais',
    bg: 'bg-francais/12',
    line: 'bg-francais',
  },
  pronom: {
    label: { fr: 'pronom', es: 'pronombre' },
    short: 'Pro',
    text: 'text-anglais',
    bg: 'bg-anglais/12',
    line: 'bg-anglais',
  },
  adverbe: {
    label: { fr: 'adverbe', es: 'adverbio' },
    short: 'Adv',
    text: 'text-histoire',
    bg: 'bg-histoire/12',
    line: 'bg-histoire',
  },
  preposition: {
    label: { fr: 'préposition', es: 'preposición' },
    short: 'Prép',
    text: 'text-stone',
    bg: 'bg-stone/15',
    line: 'bg-stone',
  },
  conjonction: {
    label: { fr: 'conjonction', es: 'conjunción' },
    short: 'Conj',
    text: 'text-fire',
    bg: 'bg-fire/12',
    line: 'bg-fire',
  },
  sujet: {
    label: { fr: 'sujet', es: 'sujeto' },
    short: 'S',
    text: 'text-maths',
    bg: 'bg-maths/12',
    line: 'bg-maths',
  },
  cod: {
    label: { fr: 'COD', es: 'COD (objeto directo)' },
    short: 'COD',
    text: 'text-sciences',
    bg: 'bg-sciences/12',
    line: 'bg-sciences',
  },
  coi: {
    label: { fr: 'COI', es: 'COI (objeto indirecto)' },
    short: 'COI',
    text: 'text-methodo',
    bg: 'bg-methodo/12',
    line: 'bg-methodo',
  },
  attribut: {
    label: { fr: 'attribut du sujet', es: 'atributo del sujeto' },
    short: 'Att',
    text: 'text-anglais',
    bg: 'bg-anglais/12',
    line: 'bg-anglais',
  },
  cc: {
    label: {
      fr: 'complément circonstanciel',
      es: 'complemento circunstancial',
    },
    short: 'CC',
    text: 'text-histoire',
    bg: 'bg-histoire/12',
    line: 'bg-histoire',
  },
  'cc-lieu': {
    label: { fr: 'CC de lieu', es: 'CC de lugar' },
    short: 'CCL',
    text: 'text-histoire',
    bg: 'bg-histoire/12',
    line: 'bg-histoire',
  },
  'cc-temps': {
    label: { fr: 'CC de temps', es: 'CC de tiempo' },
    short: 'CCT',
    text: 'text-fire',
    bg: 'bg-fire/12',
    line: 'bg-fire',
  },
  'cc-maniere': {
    label: { fr: 'CC de manière', es: 'CC de modo' },
    short: 'CCM',
    text: 'text-stone',
    bg: 'bg-stone/15',
    line: 'bg-stone',
  },
  'complement-du-nom': {
    label: { fr: 'complément du nom', es: 'complemento del nombre' },
    short: 'CdN',
    text: 'text-methodo',
    bg: 'bg-methodo/12',
    line: 'bg-methodo',
  },
  gn: {
    label: { fr: 'groupe nominal', es: 'grupo nominal' },
    short: 'GN',
    text: 'text-maths',
    bg: 'bg-maths/12',
    line: 'bg-maths',
  },
}
