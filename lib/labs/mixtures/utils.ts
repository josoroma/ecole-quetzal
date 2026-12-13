import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  MIXTURES,
  MIXTURES_TEXT,
  MIX_ADDITIONS,
  MIX_BASES,
  MIX_CONTENTS,
  MIX_HINTS,
  MIX_KIND_NAMES,
  MIX_METHODS,
  MIX_METHOD_NAMES,
  MIX_MISSIONS,
  MIX_NAMES,
  MIX_REASONS,
  MIX_REGIONS,
  MIX_TAGS,
  MIX_TONES,
  MIX_VIEW_HEIGHT,
  MIX_VIEW_WIDTH,
} from '@/lib/labs/mixtures/constants'
import type {
  MixAdded,
  MixBase,
  MixChipView,
  MixContentId,
  MixContentView,
  MixHint,
  MixMethod,
  MixMission,
  MixMissionStatus,
  MixRegion,
  Mixture,
  MixturesState,
  MixturesView,
} from '@/lib/labs/mixtures/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { hashString, seeded } from '@/lib/random/utils'

type Update = (change: (current: MixturesState) => MixturesState) => void

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const round = (value: number) => Math.round(value * 100) / 100

export const initialMixtures = (): MixturesState => ({
  mission: 0,
  base: 'water',
  added: null,
  method: null,
})

/** The mixture of a base and an addition, or nothing when only the base is in the glass. */
export const findMixture = (base: MixBase, added: MixAdded | null) =>
  MIXTURES.find((mixture) => mixture.base === base && mixture.added === added)

export const mixtureMass = ({ masses }: Mixture) => masses[0] + masses[1]

/** Turns the layers of a content into rectangles and grains inside a region. */
export const contentView = (
  id: MixContentId,
  region: MixRegion,
): MixContentView => {
  const parts = MIX_CONTENTS[id]
  const level = (share: number) => region.y + region.height * (1 - share)
  const view: MixContentView = { bands: [], grains: [] }
  parts.forEach((part, index) => {
    if (part.kind === 'band') {
      view.bands.push({
        key: `${id}-b${index}`,
        x: region.x,
        y: round(level(part.to)),
        width: region.width,
        height: round((part.to - part.from) * region.height),
        tone: MIX_TONES[part.tone],
      })
      return
    }
    const random = seeded(hashString(`${id}-${index}`))
    Array.from({ length: part.count }).forEach((_unused, grain) => {
      const share = part.from + random() * (part.to - part.from)
      const x =
        region.x + part.radius + random() * (region.width - 2 * part.radius)
      const y = Math.min(
        region.y + region.height - part.radius,
        Math.max(region.y + part.radius, level(share)),
      )
      view.grains.push({
        key: `${id}-g${index}-${grain}`,
        x: round(x),
        y: round(y),
        r: part.radius,
        tone: MIX_TONES[part.tone],
      })
    })
  })
  return view
}

/** What is in the glass before any separation. */
export const beforeContent = (state: MixturesState): MixContentId => {
  const mixture = findMixture(state.base, state.added)
  if (mixture) return mixture.before
  return state.base === 'water' ? 'water' : 'sand'
}

/** Whether the mixture and the method on screen meet the challenge, and what to look at if not. */
export const missionStatus = (
  mission: MixMission,
  mixture: Mixture | undefined,
  method: MixMethod | null,
): MixMissionStatus => {
  const open = (hint: MixHint | null): MixMissionStatus => ({
    isDone: false,
    hint,
  })
  if (!mixture) return open(null)
  if (mission.kind) {
    return mixture.kind === mission.kind
      ? { isDone: true, hint: null }
      : open(
          mission.kind === 'homogeneous'
            ? 'hintHomogeneous'
            : 'hintHeterogeneous',
        )
  }
  if (mixture.id !== mission.mixture) return open('hintOtherMixture')
  if (!mission.method) return { isDone: true, hint: null }
  if (method === null) return open('hintPickMethod')
  return method === mission.method
    ? { isDone: true, hint: null }
    : open('hintOtherMethod')
}

export const currentMission = (state: MixturesState) =>
  MIX_MISSIONS[state.mission % MIX_MISSIONS.length]

/** Picks the base: the addition and the method are put back when they no longer fit. */
export const pickBase = (
  state: MixturesState,
  base: MixBase,
): MixturesState => ({
  ...state,
  base,
  added:
    state.added !== null && MIX_ADDITIONS[base].includes(state.added)
      ? state.added
      : null,
  method: null,
})

export const pickAdded = (
  state: MixturesState,
  added: MixAdded,
): MixturesState => ({
  ...state,
  added: state.added === added ? null : added,
  method: null,
})

export const pickMethod = (
  state: MixturesState,
  method: MixMethod,
): MixturesState =>
  findMixture(state.base, state.added)
    ? { ...state, method: state.method === method ? null : method }
    : state

export const nextMixtureMission = (state: MixturesState): MixturesState => ({
  ...initialMixtures(),
  mission: state.mission + 1,
})

/**
 * Everything the mixtures lab draws, for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildMixtures = (
  _spec: LabSpecOf<'mixtures'>,
  state: MixturesState,
  locale: Locale,
  update: Update,
): MixturesView => {
  const text = (key: keyof typeof MIXTURES_TEXT) =>
    tx(MIXTURES_TEXT[key], locale)
  const mixture = findMixture(state.base, state.added)
  const method = mixture ? state.method : null
  const result = mixture && method ? mixture.results[method] : null
  const mission = currentMission(state)
  const status = missionStatus(mission, mixture, method)

  const chip = (
    id: string,
    label: string,
    chipState: ItemState,
    onPick: () => void,
    isDisabled = false,
  ): MixChipView => ({ id, label, state: chipState, isDisabled, onPick })

  const bases = MIX_BASES.map((base) =>
    chip(
      base,
      tx(MIX_NAMES[base], locale),
      state.base === base ? 'checked' : 'idle',
      () => update((current) => pickBase(current, base)),
    ),
  )
  const additions = MIX_ADDITIONS[state.base].map((added) =>
    chip(
      added,
      tx(MIX_NAMES[added], locale),
      state.added === added ? 'checked' : 'idle',
      () => update((current) => pickAdded(current, added)),
    ),
  )
  const methods = MIX_METHODS.map((id) =>
    chip(
      id,
      tx(MIX_METHOD_NAMES[id], locale),
      method !== id || !result ? 'idle' : result.works ? 'right' : 'wrong',
      () => update((current) => pickMethod(current, id)),
      mixture === undefined,
    ),
  )

  const tags = method ? MIX_TAGS[method] : null
  const after =
    mixture && method && result && tags
      ? {
          key: `${mixture.id}-${method}`,
          method,
          label: tx(MIX_METHOD_NAMES[method], locale),
          upper: contentView(result.upper, MIX_REGIONS.upper),
          lower: contentView(result.lower, MIX_REGIONS.lower),
          upperTag: tx(tags.upper, locale),
          lowerTag: tx(tags.lower, locale),
          hasVapour: method === 'evaporation' && result.works,
          hasDrip:
            method === 'filtration' &&
            (result.lower === 'water' || result.lower === 'syrupWater'),
          verdictTone: result.works ? 'text-good' : 'text-bad',
          verdictMark: result.works ? '✓' : '✗',
        }
      : null

  const stats: StatItem[] = [
    {
      id: 'kind',
      label: text('statKind'),
      value: mixture
        ? tx(MIX_KIND_NAMES[mixture.kind], locale)
        : text('noKind'),
      hint: mixture
        ? text(
            mixture.kind === 'homogeneous'
              ? 'homogeneousHint'
              : 'heterogeneousHint',
          )
        : undefined,
      tone: 'accent',
    },
    {
      id: 'mass',
      label: text('statMass'),
      value: mixture ? `${formatNumber(mixtureMass(mixture), locale)} g` : '–',
      hint: mixture
        ? fill(text('massHint'), { a: mixture.masses[0], b: mixture.masses[1] })
        : undefined,
    },
    {
      id: 'result',
      label: text('statResult'),
      value: result
        ? text(result.works ? 'success' : 'failure')
        : text('noResult'),
      tone: result ? (result.works ? 'good' : 'bad') : 'default',
    },
  ]

  const reading = result
    ? tx(MIX_REASONS[result.reason], locale)
    : mixture
      ? text(
          mixture.kind === 'homogeneous'
            ? 'readHomogeneous'
            : 'readHeterogeneous',
        )
      : text('readStart')

  return {
    viewBox: `0 0 ${MIX_VIEW_WIDTH} ${MIX_VIEW_HEIGHT}`,
    caption: mixture
      ? tx(mixture.look, locale)
      : fill(text('describeBase'), {
          base: tx(MIX_NAMES[state.base], locale).toLowerCase(),
        }),
    beforeKey: `${state.base}-${state.added ?? 'none'}`,
    before: contentView(beforeContent(state), MIX_REGIONS.before),
    after,
    labels: {
      base: text('base'),
      added: text('added'),
      method: text('method'),
      before: text('before'),
    },
    bases,
    additions,
    methods,
    mission: {
      text: status.hint
        ? tx(MIX_HINTS[status.hint], locale)
        : tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone: status.isDone,
      nextLabel: text(status.isDone ? 'next' : 'skip'),
      onNext: () => update(nextMixtureMission),
    },
    stats,
    reading,
  }
}
