import { describe, expect, it } from 'vitest'

import {
  MIXTURES,
  MIX_ADDITIONS,
  MIX_CONTENTS,
  MIX_METHODS,
  MIX_MISSIONS,
  MIX_REGIONS,
} from '@/lib/labs/mixtures/constants'
import type { MixContentId, MixRegion } from '@/lib/labs/mixtures/types'
import {
  buildMixtures,
  contentView,
  findMixture,
  initialMixtures,
  mixtureMass,
  missionStatus,
  pickAdded,
  pickBase,
  pickMethod,
} from '@/lib/labs/mixtures/utils'

const spec = { id: 'mixtures' } as const
const view = (state = initialMixtures()) =>
  buildMixtures(spec, state, 'fr', () => undefined)

const mixture = (id: string) => {
  const found = MIXTURES.find((item) => item.id === id)
  if (!found) throw new Error(id)
  return found
}

describe('the mixtures', () => {
  it('has a result for every method', () => {
    MIXTURES.forEach((item) =>
      expect(Object.keys(item.results).sort()).toEqual([...MIX_METHODS].sort()),
    )
  })

  it('is reachable from each base through its additions', () => {
    ;(['water', 'sand'] as const).forEach((base) =>
      MIX_ADDITIONS[base].forEach((added) =>
        expect(findMixture(base, added)).toBeDefined(),
      ),
    )
    expect(MIXTURES).toHaveLength(7)
  })

  it('adds the masses', () => {
    expect(mixtureMass(mixture('water-salt'))).toBe(110)
  })

  it('makes dissolved things homogeneous and the others heterogeneous', () => {
    ;['water-salt', 'water-sugar', 'water-syrup'].forEach((id) =>
      expect(mixture(id).kind).toBe('homogeneous'),
    )
    ;['water-sand', 'water-oil', 'sand-iron', 'sand-gravel'].forEach((id) =>
      expect(mixture(id).kind).toBe('heterogeneous'),
    )
  })
})

describe('the science', () => {
  it('gives the salt back when the water evaporates', () => {
    const { evaporation } = mixture('water-salt').results
    expect(evaporation.works).toBe(true)
    expect(evaporation.upper).toBe('crystals')
  })

  it('lets dissolved salt through the filter and keeps the sand back', () => {
    const salt = mixture('water-salt').results.filtration
    expect(salt.works).toBe(false)
    expect(salt.lower).toBe('water')
    const sand = mixture('water-sand').results.filtration
    expect(sand).toMatchObject({ works: true, upper: 'heapSand' })
  })

  it('floats the oil and lets decantation separate it', () => {
    expect(mixture('water-oil').before).toBe('oilLayers')
    expect(mixture('water-oil').results.decantation.works).toBe(true)
    expect(mixture('water-oil').results.filtration.works).toBe(false)
  })

  it('separates iron with a magnet, and only iron', () => {
    expect(mixture('sand-iron').results.magnet.upper).toBe('heapIron')
    MIXTURES.filter((item) => item.id !== 'sand-iron').forEach((item) =>
      expect(item.results.magnet.works).toBe(false),
    )
  })

  it('sieves gravel from sand', () => {
    expect(mixture('sand-gravel').results.sieving.works).toBe(true)
  })
})

describe('the drawing', () => {
  const inside = (id: MixContentId, region: MixRegion) => {
    const content = contentView(id, region)
    content.bands.forEach((band) => {
      expect(band.y).toBeGreaterThanOrEqual(region.y - 0.01)
      expect(band.y + band.height).toBeLessThanOrEqual(
        region.y + region.height + 0.01,
      )
    })
    content.grains.forEach((grain) => {
      expect(grain.x - grain.r).toBeGreaterThanOrEqual(region.x - 0.01)
      expect(grain.x + grain.r).toBeLessThanOrEqual(
        region.x + region.width + 0.01,
      )
      expect(grain.y - grain.r).toBeGreaterThanOrEqual(region.y - 0.01)
      expect(grain.y + grain.r).toBeLessThanOrEqual(
        region.y + region.height + 0.01,
      )
    })
  }

  it('keeps every content inside every container', () => {
    ;(Object.keys(MIX_CONTENTS) as MixContentId[]).forEach((id) =>
      Object.values(MIX_REGIONS).forEach((region) => inside(id, region)),
    )
  })

  it('draws the same grains each time', () => {
    expect(contentView('sandIron', MIX_REGIONS.before)).toEqual(
      contentView('sandIron', MIX_REGIONS.before),
    )
  })
})

describe('choices', () => {
  it('forgets an addition that does not fit the new base', () => {
    const state = pickAdded(initialMixtures(), 'salt')
    expect(pickBase(state, 'sand').added).toBeNull()
  })

  it('only picks a method once a mixture exists', () => {
    expect(pickMethod(initialMixtures(), 'filtration').method).toBeNull()
    const state = pickAdded(initialMixtures(), 'salt')
    expect(pickMethod(state, 'evaporation').method).toBe('evaporation')
  })

  it('shows the result and the reading for a chosen method', () => {
    const state = pickMethod(pickAdded(initialMixtures(), 'oil'), 'filtration')
    const built = view(state)
    expect(built.after?.verdictMark).toBe('✗')
    expect(built.stats.find((stat) => stat.id === 'mass')?.value).toContain(
      '130',
    )
    expect(built.methods.find((chip) => chip.id === 'filtration')?.state).toBe(
      'wrong',
    )
  })
})

describe('the challenges', () => {
  it('is done for the right mixture and method', () => {
    const salt = mixture('water-salt')
    const [, , evaporate, , , trap] = MIX_MISSIONS
    expect(missionStatus(evaporate, salt, null).hint).toBe('hintPickMethod')
    expect(missionStatus(evaporate, salt, 'filtration').hint).toBe(
      'hintOtherMethod',
    )
    expect(missionStatus(evaporate, salt, 'evaporation').isDone).toBe(true)
    expect(missionStatus(trap, salt, 'filtration').isDone).toBe(true)
    expect(missionStatus(evaporate, mixture('water-oil'), null).hint).toBe(
      'hintOtherMixture',
    )
  })

  it('checks the kind of mixture', () => {
    const [hetero, homo] = MIX_MISSIONS
    expect(missionStatus(hetero, mixture('water-salt'), null).hint).toBe(
      'hintHeterogeneous',
    )
    expect(missionStatus(homo, mixture('water-salt'), null).isDone).toBe(true)
    expect(missionStatus(homo, undefined, null).hint).toBeNull()
  })
})
