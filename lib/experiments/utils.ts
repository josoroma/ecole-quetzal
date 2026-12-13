import { LEVELS } from '@/lib/course/constants'
import { EXPERIMENTS, THEME_ORDER, THEMES } from '@/lib/experiments/constants'
import { EXPERIMENTS_TEXT } from '@/lib/experiments/flow/constants'
import type { Experiment } from '@/lib/experiments/schema'
import type { FactChip, ThemeGroup } from '@/lib/experiments/types'
import { formatMinutes } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'

export const findExperiment = (slug: string) =>
  EXPERIMENTS.find((experiment) => experiment.slug === slug) ?? null

/** Route params of every experiment page. */
export const experimentParams = () =>
  EXPERIMENTS.map((experiment) => ({ experience: experiment.slug }))

/** The experiments under their theme, themes in programme order. */
export const experimentGroups = (experiments: Experiment[]): ThemeGroup[] =>
  THEME_ORDER.map((theme) => ({
    theme,
    anchor: `theme-${theme}`,
    title: THEMES[theme].title,
    experiments: experiments.filter((experiment) => experiment.theme === theme),
  })).filter((group) => group.experiments.length > 0)

/**
 * The page of the related lab. The first card of a lab in the laboratory
 * takes the lab's id as its address; a lab not built yet sends to the list.
 */
export const experimentLabPath = (
  experiment: Experiment,
  entries: { slug: string }[],
) => {
  if (!experiment.lab) return null
  const { id } = experiment.lab
  return entries.some((entry) => entry.slug === id)
    ? `/laboratoire/${id}`
    : '/laboratoire'
}

export const experimentEyebrow = (experiment: Experiment, locale: Locale) =>
  `${tx(THEMES[experiment.theme].title, locale)} · ${LEVELS[experiment.level].label}`

/** The short facts shown on a card and under the title of a page. */
export const experimentFacts = (
  experiment: Experiment,
  locale: Locale,
): FactChip[] => {
  const chips: FactChip[] = [
    { key: 'level', text: LEVELS[experiment.level].label, isStrong: true },
    {
      key: 'minutes',
      text: experiment.wait
        ? `${formatMinutes(experiment.minutes)}, ${tx(experiment.wait, locale)}`
        : formatMinutes(experiment.minutes),
      isStrong: false,
    },
    {
      key: 'adult',
      text: tx(
        experiment.adult ? EXPERIMENTS_TEXT.adultYes : EXPERIMENTS_TEXT.adultNo,
        locale,
      ),
      isStrong: experiment.adult,
    },
  ]
  if (experiment.optional)
    chips.push({
      key: 'optional',
      text: tx(EXPERIMENTS_TEXT.optional, locale),
      isStrong: false,
    })
  return chips
}
