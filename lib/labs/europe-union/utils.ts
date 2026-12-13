import { firstValue } from '@/lib/controls/utils'
import type { SliderValue } from '@/lib/controls/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  COUNTRIES,
  EUROPE_MISSIONS,
  EUROPE_TEXT,
  EUROPE_VIEWBOX,
  EURO_EVENTS,
  EVENTS,
  KEY_YEARS,
  MAX_YEAR,
  MIN_YEAR,
  TILE_ORIGIN,
  TILE_PITCH,
  TILE_SIZE,
} from '@/lib/labs/europe-union/constants'
import type {
  EuropeCountry,
  EuropeLayer,
  EuropeMission,
  EuropeState,
  EuropeView,
  TileStatus,
  TileView,
} from '@/lib/labs/europe-union/types'
import type { LabSpecOf } from '@/lib/labs/types'

export const initialEurope = (): EuropeState => ({
  mission: 0,
  year: MIN_YEAR,
  layer: 'membres',
  selected: null,
  moved: false,
})

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

export const clampYear = (year: number) =>
  Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.round(year)))

/** A country belongs to the Union from its entry year, until the year it left. */
export const isMember = (country: EuropeCountry, year: number) =>
  year >= country.entry && (country.exit === undefined || year < country.exit)

export const isFormer = (country: EuropeCountry, year: number) =>
  country.exit !== undefined && year >= country.exit

export const usesEuro = (country: EuropeCountry, year: number) =>
  isMember(country, year) && country.euro !== null && country.euro <= year

export const memberCount = (year: number) =>
  COUNTRIES.filter((country) => isMember(country, year)).length

export const euroCount = (year: number) =>
  COUNTRIES.filter((country) => usesEuro(country, year)).length

export const tileStatus = (
  country: EuropeCountry,
  year: number,
  layer: EuropeLayer,
): TileStatus => {
  if (isFormer(country, year)) return 'former'
  if (!isMember(country, year)) return 'future'
  if (layer === 'membres') return 'member'
  return usesEuro(country, year) ? 'euro' : 'other'
}

export const tilePosition = (country: EuropeCountry) => ({
  x: TILE_ORIGIN + country.col * TILE_PITCH,
  y: TILE_ORIGIN + country.row * TILE_PITCH,
})

/** The latest event of a list that is not after `year`. */
export const latestEvent = <Item extends { year: number }>(
  events: Item[],
  year: number,
) =>
  events.reduce<Item | undefined>(
    (found, event) => (event.year <= year ? event : found),
    undefined,
  )

/** The country's name and capital in `year`: West Germany and Bonn before 1990. */
export const namesIn = (country: EuropeCountry, year: number) =>
  country.before && year < country.before.until
    ? { name: country.before.name, capital: country.before.capital }
    : { name: country.name, capital: country.capital }

export const missionOf = (index: number): EuropeMission =>
  EUROPE_MISSIONS[index % EUROPE_MISSIONS.length]

const euroFact = (country: EuropeCountry, locale: Locale) => {
  if (country.euro !== null) {
    return fill(tx(EUROPE_TEXT.euroSince, locale), { year: country.euro })
  }
  return tx(
    country.exit === undefined ? EUROPE_TEXT.euroNo : EUROPE_TEXT.euroNever,
    locale,
  )
}

const statusFact = (country: EuropeCountry, year: number, locale: Locale) => {
  if (isFormer(country, year)) {
    return fill(tx(EUROPE_TEXT.statusFormer, locale), {
      entry: country.entry,
      exit: country.exit ?? '',
    })
  }
  return tx(
    isMember(country, year)
      ? EUROPE_TEXT.statusMember
      : EUROPE_TEXT.statusFuture,
    locale,
  )
}

/**
 * Everything the Europe lab draws for one state and one language,
 * with the handlers bound to `update`.
 */
export const buildEurope = (
  _spec: LabSpecOf<'europe-union'>,
  state: EuropeState,
  locale: Locale,
  update: (change: (current: EuropeState) => EuropeState) => void,
): EuropeView => {
  const text = (key: keyof typeof EUROPE_TEXT) => tx(EUROPE_TEXT[key], locale)
  const mission = missionOf(state.mission)
  const picked = COUNTRIES.find((country) => country.id === state.selected)
  const nameOf = (country: EuropeCountry) =>
    tx(namesIn(country, state.year).name, locale)
  const capitalOf = (country: EuropeCountry) =>
    tx(namesIn(country, state.year).capital, locale)
  const members = memberCount(state.year)
  const setYear = (year: number) =>
    update((current) => ({ ...current, year: clampYear(year), moved: true }))

  const tiles: TileView[] = COUNTRIES.map((country) => {
    const status = tileStatus(country, state.year, state.layer)
    return {
      id: country.id,
      code: country.code,
      ...tilePosition(country),
      size: TILE_SIZE,
      status,
      isNew: country.entry === state.year,
      isSelected: state.selected === country.id,
      state:
        mission.kind !== 'find' || state.selected !== country.id
          ? 'idle'
          : mission.id === country.id
            ? 'right'
            : 'wrong',
      ariaLabel: `${nameOf(country)}, ${statusFact(country, state.year, locale)}`,
      onPick: () => update((current) => ({ ...current, selected: country.id })),
    }
  })

  const base = {
    nextLabel: text('skip'),
    onNext: () =>
      update((current) => ({
        ...current,
        mission: current.mission + 1,
        selected: null,
        moved: false,
      })),
  }

  const missionView = (): EuropeView['mission'] => {
    if (mission.kind === 'count') {
      const isDone = state.moved && members === mission.target
      const numbers = {
        target: mission.target,
        year: state.year,
        count: members,
      }
      const wrongKey =
        members < mission.target ? 'countWrongLess' : 'countWrongMore'
      return {
        ...base,
        text: fill(
          state.moved && !isDone ? text(wrongKey) : text('count'),
          numbers,
        ),
        doneText: fill(text('countDone'), numbers),
        isDone,
        nextLabel: isDone ? text('next') : base.nextLabel,
      }
    }
    const target = COUNTRIES.find((country) => country.id === mission.id)
    const isDone = state.selected === mission.id
    const names = (country: EuropeCountry | undefined) => ({
      name: country ? nameOf(country) : '',
      capital: country ? capitalOf(country) : '',
      entry: country?.entry ?? '',
      year: state.year,
    })
    return {
      ...base,
      text:
        picked && !isDone
          ? fill(text('findWrong'), names(picked))
          : `${text('find')} ${tx(mission.clue, locale)}`,
      doneText: fill(text('findDone'), names(target)),
      isDone,
      nextLabel: isDone ? text('next') : base.nextLabel,
    }
  }

  const events = state.layer === 'euro' ? EURO_EVENTS : EVENTS

  return {
    viewBox: EUROPE_VIEWBOX,
    tiles,
    slider: {
      label: text('year'),
      display: String(state.year),
      value: state.year,
      min: MIN_YEAR,
      max: MAX_YEAR,
      step: 1,
      onChange: (value: SliderValue) => setYear(firstValue(value)),
    },
    jumps: KEY_YEARS.map((year) => ({
      year,
      isActive: year === state.year,
      onPick: () => setYear(year),
    })),
    layer: {
      label: text('layerLabel'),
      options: [
        { value: 'membres', label: text('members') },
        { value: 'euro', label: text('euro') },
      ],
      value: state.layer,
      onChange: (next) =>
        update((current) => ({
          ...current,
          layer: next[next.length - 1] === 'euro' ? 'euro' : 'membres',
        })),
    },
    panel: picked
      ? {
          title: `${nameOf(picked)} (${picked.code})`,
          facts: [
            { label: text('capital'), value: capitalOf(picked) },
            {
              label: text('entry'),
              value:
                picked.exit === undefined
                  ? String(picked.entry)
                  : `${picked.entry}–${picked.exit}`,
            },
            { label: text('euroFact'), value: euroFact(picked, locale) },
            {
              label: fill(text('statusFact'), { year: state.year }),
              value: statusFact(picked, state.year, locale),
            },
          ],
        }
      : null,
    panelHint: text('hint'),
    mission: missionView(),
    stats: [
      {
        id: 'members',
        label: text('statMembers'),
        value: formatNumber(members, locale),
        tone: 'accent',
      },
      {
        id: 'euro',
        label: text('statEuro'),
        value: formatNumber(euroCount(state.year), locale),
      },
      {
        id: 'new',
        label: text('statNew'),
        value: formatNumber(
          COUNTRIES.filter((country) => country.entry === state.year).length,
          locale,
        ),
      },
    ],
    legend: text('codeNote'),
    reading: tx(
      latestEvent(events, state.year)?.text ?? EVENTS[0].text,
      locale,
    ),
  }
}
