import { describe, expect, it } from 'vitest'

import { EXPERIMENTS, THEME_ORDER } from '@/lib/experiments/constants'
import { EXPERIMENTS_TEXT } from '@/lib/experiments/flow/constants'
import { ExperimentSchema } from '@/lib/experiments/schema'
import {
  experimentFacts,
  experimentGroups,
  experimentLabPath,
  experimentParams,
  findExperiment,
} from '@/lib/experiments/utils'
import type { L10n } from '@/lib/i18n/types'
import { LabSpecSchema } from '@/lib/labs/schema'

/** Every `{ fr, es }` pair inside a value, with where it was found. */
const pairsIn = (value: unknown, where: string): [string, L10n][] => {
  if (Array.isArray(value))
    return value.flatMap((item, index) => pairsIn(item, `${where}[${index}]`))
  if (value === null || typeof value !== 'object') return []
  const record = value as Record<string, unknown>
  if (typeof record.fr === 'string' && typeof record.es === 'string')
    return [[where, { fr: record.fr, es: record.es }]]
  return Object.entries(record).flatMap(([key, item]) =>
    pairsIn(item, `${where}.${key}`),
  )
}

const ALL_PAIRS = [
  ...pairsIn(EXPERIMENTS, 'EXPERIMENTS'),
  ...pairsIn(EXPERIMENTS_TEXT, 'EXPERIMENTS_TEXT'),
]

const LAB_IDS = LabSpecSchema.options.map((option) => option.shape.id.value)

describe('experiment data', () => {
  it('has at least ten experiments that match the schema', () => {
    expect(EXPERIMENTS.length).toBeGreaterThanOrEqual(10)
    for (const experiment of EXPERIMENTS)
      expect(
        ExperimentSchema.safeParse(experiment).error,
        experiment.slug,
      ).toBeUndefined()
  })

  it('uses each slug once', () => {
    const slugs = EXPERIMENTS.map((experiment) => experiment.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('covers every theme and both levels', () => {
    for (const theme of THEME_ORDER)
      expect(
        EXPERIMENTS.some((item) => item.theme === theme),
        theme,
      ).toBe(true)
    expect(EXPERIMENTS.some((item) => item.level === 'cm2')).toBe(true)
    expect(EXPERIMENTS.some((item) => item.level === '6e')).toBe(true)
  })

  it('names only labs that the app defines', () => {
    for (const experiment of EXPERIMENTS)
      if (experiment.lab)
        expect(LAB_IDS, experiment.slug).toContain(experiment.lab.id)
  })

  it('offers something to replace each item of an experiment marked optional', () => {
    for (const experiment of EXPERIMENTS.filter((item) => item.optional))
      expect(
        experiment.material.some((item) => item.alternative),
        experiment.slug,
      ).toBe(true)
  })

  it('has a label in each scene and a drawing for both phases', () => {
    for (const { slug, scene } of EXPERIMENTS) {
      const kinds = scene.parts.map((part) => part.kind)
      expect(kinds, slug).toContain('label')
      for (const phase of ['avant', 'apres'])
        expect(
          scene.parts.filter((part) => (part.phase ?? phase) === phase).length,
          `${slug} ${phase}`,
        ).toBeGreaterThanOrEqual(3)
    }
  })

  it('writes both editions and keeps their numbers the same', () => {
    for (const [where, pair] of ALL_PAIRS) {
      expect(pair.fr.trim(), where).not.toBe('')
      expect(pair.es.trim(), where).not.toBe('')
      const digits = (text: string) => (text.match(/\d+/g) ?? []).join(' ')
      expect(digits(pair.es), where).toBe(digits(pair.fr))
    }
  })

  it('types French punctuation with a space before and Spanish without', () => {
    for (const [where, pair] of ALL_PAIRS) {
      expect(pair.fr, where).not.toMatch(/[^\s]([;:?!])/)
      expect(pair.es, where).not.toMatch(/\s[;:?!]/)
      const opened = (pair.es.match(/¿/g) ?? []).length
      expect(opened, where).toBe((pair.es.match(/\?/g) ?? []).length)
    }
  })

  it('keeps exclamation marks and the informal "vous" out of the pupil text', () => {
    for (const [where, pair] of pairsIn(EXPERIMENTS, 'EXPERIMENTS')) {
      expect(pair.fr, where).not.toMatch(/!/)
      expect(pair.fr, where).not.toMatch(/\bvous\b/i)
      expect(pair.es, where).not.toMatch(/\busted\b/i)
    }
  })
})

describe('findExperiment and experimentParams', () => {
  it('finds an experiment by slug and gives one route per experiment', () => {
    expect(findExperiment('eau-boueuse')?.theme).toBe('matiere')
    expect(findExperiment('nope')).toBeNull()
    expect(experimentParams()).toHaveLength(EXPERIMENTS.length)
    expect(experimentParams()[0]).toEqual({ experience: EXPERIMENTS[0].slug })
  })
})

describe('experimentGroups', () => {
  it('keeps the programme order of themes and drops empty ones', () => {
    const groups = experimentGroups(EXPERIMENTS)
    expect(groups.map((group) => group.theme)).toEqual(THEME_ORDER)
    const only = experimentGroups(
      EXPERIMENTS.filter((item) => item.theme === 'vivant'),
    )
    expect(only.map((group) => group.theme)).toEqual(['vivant'])
    expect(only[0].anchor).toBe('theme-vivant')
  })
})

describe('experimentLabPath', () => {
  const withLab = EXPERIMENTS.find((item) => item.lab)
  const withoutLab = EXPERIMENTS.find((item) => !item.lab)

  it('links to the lab page when the lab is built, to the list otherwise', () => {
    if (!withLab?.lab || !withoutLab) throw new Error('fixtures')
    expect(experimentLabPath(withLab, [{ slug: withLab.lab.id }])).toBe(
      `/laboratoire/${withLab.lab.id}`,
    )
    expect(experimentLabPath(withLab, [])).toBe('/laboratoire')
    expect(experimentLabPath(withoutLab, [])).toBeNull()
  })
})

describe('experimentFacts', () => {
  it('lists the level, the time with its wait, and the adult rule', () => {
    const experiment = findExperiment('graines-qui-germent')
    if (!experiment) throw new Error('fixture')
    const facts = experimentFacts(experiment, 'fr')
    expect(facts.map((fact) => fact.key)).toEqual(['level', 'minutes', 'adult'])
    expect(facts[0].text).toBe('CM2')
    expect(facts[1].text).toContain('7 jours')
    expect(facts[2].text).toBe('Adulte pas obligatoire')
  })

  it('adds a chip when something has to be found', () => {
    const optional = EXPERIMENTS.find((item) => item.optional)
    if (!optional) throw new Error('fixture')
    expect(
      experimentFacts(optional, 'es').some((fact) => fact.key === 'optional'),
    ).toBe(true)
  })
})
