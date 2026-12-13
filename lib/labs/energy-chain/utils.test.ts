import { describe, expect, it } from 'vitest'

import {
  CHAIN_HEIGHT,
  CHAIN_WIDTH,
  ENERGY_ITEMS,
  ENERGY_SITUATIONS,
  ENERGY_SOURCES,
  FORM_IDS,
  LINK_IDS,
} from '@/lib/labs/energy-chain/constants'
import type { EnergyChainState } from '@/lib/labs/energy-chain/types'
import {
  buildEnergyChain,
  chainArrow,
  initialEnergyChain,
  isChainDone,
  linkOptions,
  linkState,
  lossArrow,
  pickItem,
  slotBox,
} from '@/lib/labs/energy-chain/utils'

const [torch, runner] = ENERGY_SITUATIONS

const solved = (mission: number): EnergyChainState => ({
  mission,
  active: 'useful',
  picks: { ...ENERGY_SITUATIONS[mission].answers },
})

describe('energy chain', () => {
  it('offers the right answer once among the choices of every link', () => {
    ENERGY_SITUATIONS.forEach((situation) => {
      LINK_IDS.forEach((link) => {
        const options = linkOptions(situation, link)
        expect(options.length).toBeGreaterThanOrEqual(3)
        expect(new Set(options).size).toBe(options.length)
        expect(
          options.filter((item) => item === situation.answers[link]),
        ).toHaveLength(1)
        options.forEach((item) => expect(ENERGY_ITEMS[item]).toBeDefined())
      })
      expect(linkOptions(situation, 'useful')).toHaveLength(FORM_IDS.length)
      expect(linkOptions(situation, 'source')).toEqual(
        linkOptions(situation, 'source'),
      )
    })
  })

  it('knows which sources come back by themselves', () => {
    expect(ENERGY_SOURCES.sun.isRenewable).toBe(true)
    expect(ENERGY_SOURCES.wind.isRenewable).toBe(true)
    expect(ENERGY_SOURCES.water.isRenewable).toBe(true)
    expect(ENERGY_SOURCES.coal.isRenewable).toBe(false)
    expect(ENERGY_SOURCES.battery.isRenewable).toBe(false)
  })

  it('moves to the next link after a right choice and stays after a wrong one', () => {
    const right = pickItem(initialEnergyChain(), torch, 'battery')
    expect(linkState(torch, right.picks, 'source')).toBe('right')
    expect(right.active).toBe('converter')
    const wrong = pickItem(right, torch, 'motor')
    expect(linkState(torch, wrong.picks, 'converter')).toBe('wrong')
    expect(wrong.active).toBe('converter')
    const fixed = pickItem(wrong, torch, 'bulb')
    expect(fixed.active).toBe('useful')
    const done = pickItem(fixed, torch, 'light')
    expect(isChainDone(torch, done.picks)).toBe(true)
  })

  it('comes back to a link left wrong once the others are right', () => {
    const start: EnergyChainState = {
      mission: 1,
      active: 'useful',
      picks: { source: 'sun', converter: 'muscles', useful: null },
    }
    const next = pickItem(start, runner, 'motion')
    expect(next.active).toBe('source')
    expect(isChainDone(runner, next.picks)).toBe(false)
  })

  it('says what to look at after a wrong choice', () => {
    const state = pickItem(initialEnergyChain(), torch, 'sun')
    const view = buildEnergyChain({ id: 'energy-chain' }, state, 'fr', () => {})
    expect(view.mission.isDone).toBe(false)
    expect(view.mission.text).toContain('Ouvre la lampe')
    expect(view.slots[0].state).toBe('wrong')
    expect(view.options.find((option) => option.id === 'sun')?.state).toBe(
      'wrong',
    )
    expect(view.badge).toBeNull()
  })

  it('tells whether the source is renewable as soon as it is found', () => {
    const battery = buildEnergyChain(
      { id: 'energy-chain' },
      pickItem(initialEnergyChain(), torch, 'battery'),
      'fr',
      () => {},
    )
    expect(battery.badge?.text).toBe('non renouvelable')
    const food = buildEnergyChain(
      { id: 'energy-chain' },
      pickItem({ ...initialEnergyChain(), mission: 1 }, runner, 'food'),
      'es',
      () => {},
    )
    expect(food.badge?.text).toBe('renovable')
    expect(food.reading).toContain('renovable')
  })

  it('shows the lost heat and tells the whole chain once it is complete', () => {
    ENERGY_SITUATIONS.forEach((situation, mission) => {
      const view = buildEnergyChain(
        { id: 'energy-chain' },
        solved(mission),
        'fr',
        () => {},
      )
      expect(view.mission.isDone).toBe(true)
      expect(view.loss).not.toBeNull()
      expect(view.options).toHaveLength(0)
      expect(view.arrows.every((arrow) => arrow.isFlowing)).toBe(true)
      expect(view.slots.every((slot) => slot.icon.length > 0)).toBe(true)
      expect(view.reading.length).toBeGreaterThan(situation.story.fr.length)
    })
  })

  it('keeps cards, arrows, badge and lost heat inside the drawing', () => {
    const boxes = LINK_IDS.map((_link, index) => slotBox(index))
    boxes.forEach((box, index) => {
      expect(box.x).toBeGreaterThanOrEqual(4)
      expect(box.x + box.width).toBeLessThanOrEqual(CHAIN_WIDTH - 4)
      expect(box.y + box.height).toBeLessThan(CHAIN_HEIGHT)
      if (index > 0)
        expect(box.x).toBeGreaterThan(
          boxes[index - 1].x + boxes[index - 1].width + 20,
        )
    })
    const head = chainArrow(0).head.split(' ').map(Number)
    expect(head[0]).toBeLessThan(boxes[1].x)
    expect(head[2]).toBeGreaterThan(boxes[0].x + boxes[0].width)
    const loss = lossArrow()
    expect(loss.y).toBeLessThan(CHAIN_HEIGHT - 2)
    expect(loss.x).toBeCloseTo(boxes[1].x + boxes[1].width / 2)
    const view = buildEnergyChain(
      { id: 'energy-chain' },
      solved(0),
      'fr',
      () => {},
    )
    expect(view.badge).not.toBeNull()
    expect((view.badge?.y ?? 0) + (view.badge?.height ?? 0)).toBeLessThan(
      CHAIN_HEIGHT,
    )
  })

  it('starts the next situation with an empty chain', () => {
    const states: EnergyChainState[] = [solved(0)]
    const view = buildEnergyChain(
      { id: 'energy-chain' },
      states[0],
      'fr',
      (change) => states.push(change(states[states.length - 1])),
    )
    view.mission.onNext()
    expect(states[1]).toEqual({ ...initialEnergyChain(), mission: 1 })
  })
})
