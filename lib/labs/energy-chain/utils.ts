import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BADGE_GAP,
  BADGE_HEIGHT,
  BADGE_TONES,
  CHAIN_HEIGHT,
  CHAIN_WIDTH,
  ENERGY_CHAIN_TEXT,
  ENERGY_ITEMS,
  ENERGY_SITUATIONS,
  ENERGY_SOURCES,
  FORM_IDS,
  ICON_SIZE,
  LINK_IDS,
  LOSS_LENGTH,
  SLOT_HEIGHT,
  SLOT_TONES,
  SLOT_WIDTH,
  SLOT_XS,
  SLOT_Y,
  TITLE_Y,
} from '@/lib/labs/energy-chain/constants'
import type {
  EnergyBox,
  EnergyChainState,
  EnergyChainView,
  EnergyItemId,
  EnergySituation,
  LinkId,
  LinkState,
} from '@/lib/labs/energy-chain/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { hashString, shuffle } from '@/lib/random/utils'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const QUESTIONS: Record<LinkId, 'askSource' | 'askConverter' | 'askUseful'> = {
  source: 'askSource',
  converter: 'askConverter',
  useful: 'askUseful',
}

/** The choices offered for one link, in an order that is the same at every visit. */
export const linkOptions = (
  situation: EnergySituation,
  link: LinkId,
): EnergyItemId[] =>
  shuffle<EnergyItemId>(
    link === 'source'
      ? situation.sources
      : link === 'converter'
        ? situation.converters
        : FORM_IDS,
    hashString(`${situation.id}:${link}`),
  )

export const linkState = (
  situation: EnergySituation,
  picks: EnergyChainState['picks'],
  link: LinkId,
): LinkState =>
  picks[link] === null
    ? 'empty'
    : picks[link] === situation.answers[link]
      ? 'right'
      : 'wrong'

export const isChainDone = (
  situation: EnergySituation,
  picks: EnergyChainState['picks'],
) => LINK_IDS.every((link) => linkState(situation, picks, link) === 'right')

/**
 * Puts a choice in the link being filled. A right choice moves on to the
 * first link still to find; a wrong one stays there for another try.
 */
export const pickItem = (
  state: EnergyChainState,
  situation: EnergySituation,
  item: EnergyItemId,
): EnergyChainState => {
  const picks = { ...state.picks, [state.active]: item }
  const isRight = linkState(situation, picks, state.active) === 'right'
  const open = LINK_IDS.find(
    (link) => linkState(situation, picks, link) !== 'right',
  )
  return { ...state, picks, active: isRight && open ? open : state.active }
}

/** The card of a link in the drawing. */
export const slotBox = (index: number): EnergyBox => ({
  x: SLOT_XS[index],
  y: SLOT_Y,
  width: SLOT_WIDTH,
  height: SLOT_HEIGHT,
})

/** The arrow from a card to the next one: its line and its head. */
export const chainArrow = (index: number) => {
  const from = SLOT_XS[index] + SLOT_WIDTH + 5
  const to = SLOT_XS[index + 1] - 5
  const y = SLOT_Y + SLOT_HEIGHT / 2
  return {
    d: `M${from} ${y}H${to - 8}`,
    head: `${to} ${y} ${to - 9} ${y - 6} ${to - 9} ${y + 6}`,
  }
}

/** The wavy arrow that leaves the converter downwards: heat nobody uses. */
export const lossArrow = () => {
  const x = SLOT_XS[1] + SLOT_WIDTH / 2
  const top = SLOT_Y + SLOT_HEIGHT + 6
  const wave = LOSS_LENGTH / 3
  const tip = top + LOSS_LENGTH + 10
  return {
    d: `M${x} ${top}q7 ${wave / 2} 0 ${wave}t0 ${wave}t0 ${wave}`,
    head: `${x} ${tip} ${x - 6} ${tip - 10} ${x + 6} ${tip - 10}`,
    x,
    y: tip + 14,
  }
}

export const initialEnergyChain = (): EnergyChainState => ({
  mission: 0,
  active: 'source',
  picks: { source: null, converter: null, useful: null },
})

const nextMission = (state: EnergyChainState): EnergyChainState => ({
  ...initialEnergyChain(),
  mission: state.mission + 1,
})

/**
 * Everything the energy chain draws, for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildEnergyChain = (
  _spec: LabSpecOf<'energy-chain'>,
  state: EnergyChainState,
  locale: Locale,
  update: (change: (current: EnergyChainState) => EnergyChainState) => void,
): EnergyChainView => {
  const text = (key: keyof typeof ENERGY_CHAIN_TEXT) =>
    tx(ENERGY_CHAIN_TEXT[key], locale)
  const situation = ENERGY_SITUATIONS[state.mission % ENERGY_SITUATIONS.length]
  const states = LINK_IDS.map((link) => linkState(situation, state.picks, link))
  const isDone = isChainDone(situation, state.picks)
  const source = ENERGY_SOURCES[situation.answers.source]
  const isSourceFound = states[0] === 'right'
  const activeState = linkState(situation, state.picks, state.active)
  const loss = lossArrow()
  const first = slotBox(0)
  const badgeY = first.y + first.height + BADGE_GAP

  return {
    viewBox: `0 0 ${CHAIN_WIDTH} ${CHAIN_HEIGHT}`,
    title: {
      x: CHAIN_WIDTH / 2,
      y: TITLE_Y,
      text: tx(situation.title, locale),
    },
    slots: LINK_IDS.map((link, index) => {
      const box = slotBox(index)
      const pick = state.picks[link]
      const label = pick ? tx(ENERGY_ITEMS[pick].short, locale) : ''
      return {
        ...box,
        id: link,
        title: text(link),
        state: states[index],
        isActive: !isDone && state.active === link,
        tone: SLOT_TONES[states[index]],
        ring: {
          x: box.x - 4,
          y: box.y - 4,
          width: box.width + 8,
          height: box.height + 8,
        },
        centre: box.x + box.width / 2,
        item: pick ?? 'empty',
        label,
        icon: pick ? ENERGY_ITEMS[pick].icon : [],
        iconTransform: `translate(${box.x + (box.width - ICON_SIZE) / 2} ${box.y + 25})`,
        ariaLabel: `${text(link)}, ${label || text('empty')}`,
        onSelect: () => update((current) => ({ ...current, active: link })),
      }
    }),
    arrows: [0, 1].map((index) => ({
      key: `arrow-${index}`,
      ...chainArrow(index),
      isFlowing: states[index] === 'right' && states[index + 1] === 'right',
    })),
    badge: isSourceFound
      ? {
          x: first.x,
          y: badgeY,
          width: first.width,
          height: BADGE_HEIGHT,
          centre: first.x + first.width / 2,
          text: text(source.isRenewable ? 'renewable' : 'spent'),
          tone: source.isRenewable ? BADGE_TONES.renewable : BADGE_TONES.spent,
        }
      : null,
    loss: isDone ? { ...loss, label: text('loss') } : null,
    question: isDone ? '' : text(QUESTIONS[state.active]),
    options: isDone
      ? []
      : linkOptions(situation, state.active).map((item) => ({
          id: item,
          label: tx(ENERGY_ITEMS[item].label, locale),
          state:
            state.picks[state.active] !== item
              ? 'idle'
              : item === situation.answers[state.active]
                ? 'right'
                : 'wrong',
          onPick: () => update((current) => pickItem(current, situation, item)),
        })),
    mission: {
      text:
        activeState === 'wrong'
          ? tx(situation.hints[state.active], locale)
          : tx(situation.goal, locale),
      doneText: fill(text('done'), {
        source: tx(ENERGY_ITEMS[situation.answers.source].label, locale),
        converter: tx(ENERGY_ITEMS[situation.answers.converter].label, locale),
        useful: tx(ENERGY_ITEMS[situation.answers.useful].label, locale),
      }),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    reading: isDone
      ? [situation.story, source.why, situation.loss]
          .map((part) => tx(part, locale))
          .join(' ')
      : isSourceFound
        ? tx(source.why, locale)
        : text('read'),
  }
}
