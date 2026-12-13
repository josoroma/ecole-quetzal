import type { LabGalleryItem } from '@/lib/labs/types'
import { MENTAL_SKILL_INFO } from '@/lib/mental/constants'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_MENTAL_GALLERY: LabGalleryItem[] = [
  {
    spec: { id: 'mental-math', skill: 'tables' },
    title: {
      fr: 'Calcul mental : les tables',
      es: 'Cálculo mental: las tablas',
    },
    summary: MENTAL_SKILL_INFO.tables.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'complements' },
    title: {
      fr: 'Calcul mental : les compléments',
      es: 'Cálculo mental: los complementos',
    },
    summary: MENTAL_SKILL_INFO.complements.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'doubles-moities' },
    title: {
      fr: 'Calcul mental : doubles et moitiés',
      es: 'Cálculo mental: dobles y mitades',
    },
    summary: MENTAL_SKILL_INFO['doubles-moities'].summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'fois-10-100-1000' },
    title: {
      fr: 'Calcul mental : fois 10, 100, 1 000',
      es: 'Cálculo mental: por 10, 100, 1 000',
    },
    summary: MENTAL_SKILL_INFO['fois-10-100-1000'].summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'additions' },
    title: {
      fr: 'Calcul mental : les additions',
      es: 'Cálculo mental: las sumas',
    },
    summary: MENTAL_SKILL_INFO.additions.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'soustractions' },
    title: {
      fr: 'Calcul mental : les soustractions',
      es: 'Cálculo mental: las restas',
    },
    summary: MENTAL_SKILL_INFO.soustractions.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'decimaux' },
    title: {
      fr: 'Calcul mental : les nombres décimaux',
      es: 'Cálculo mental: los números decimales',
    },
    summary: MENTAL_SKILL_INFO.decimaux.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'fractions' },
    title: {
      fr: 'Calcul mental : fractions d’une quantité',
      es: 'Cálculo mental: fracciones de una cantidad',
    },
    summary: MENTAL_SKILL_INFO.fractions.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'mental-math', skill: 'pourcentages' },
    title: {
      fr: 'Calcul mental : les pourcentages',
      es: 'Cálculo mental: los porcentajes',
    },
    summary: MENTAL_SKILL_INFO.pourcentages.summary,
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
]
