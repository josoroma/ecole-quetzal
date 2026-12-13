import { describe, expect, it } from 'vitest'

import { FOOD_WEBS, SPECIES } from '@/lib/labs/food-web/constants'
import type { FoodWebState } from '@/lib/labs/food-web/types'
import {
  allRelations,
  arrowKey,
  buildFoodWeb,
  initialFoodWeb,
  isMissionDone,
  longestChain,
  removalEffects,
  roleTargets,
  tapSpecies,
  tilePosition,
  webViewBox,
} from '@/lib/labs/food-web/utils'

const SPEC = { id: 'food-web' } as const

describe('food web data', () => {
  it('has nine relations per environment and arrows from eaten to eater', () => {
    expect(allRelations('mare')).toHaveLength(9)
    expect(allRelations('lisiere')).toHaveLength(9)
    expect(allRelations('mare')).toContainEqual(['perche', 'heron'])
  })

  it('keeps every tile inside the drawing', () => {
    for (const id of ['mare', 'lisiere'] as const) {
      const [, , width, height] = webViewBox(id).split(' ').map(Number)
      for (const species of [
        ...FOOD_WEBS[id].species,
        FOOD_WEBS[id].decomposer,
      ]) {
        const { x, y } = tilePosition(id, species)
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x + 72).toBeLessThanOrEqual(width)
        expect(y + 56).toBeLessThanOrEqual(height)
      }
    }
  })

  it('has well-formed species: every eaten one is in the same web', () => {
    for (const id of ['mare', 'lisiere'] as const) {
      const members = FOOD_WEBS[id].species
      for (const species of members) {
        for (const food of SPECIES[species].eats) {
          expect(members).toContain(food)
        }
      }
    }
  })
})

describe('drawing arrows', () => {
  const start = (): FoodWebState => initialFoodWeb('mare')

  it('accepts eaten then eater and refuses the reverse', () => {
    const picked = tapSpecies(start(), 'algues')
    const good = tapSpecies(picked, 'tetard')
    expect(good.arrows).toEqual([arrowKey('algues', 'tetard')])
    const early = tapSpecies(start(), 'tetard')
    expect(early.from).toBeNull()
    expect(early.miss?.kind).toBe('start')
  })

  it('names the reversed arrow in a free mission', () => {
    const free: FoodWebState = { ...start(), mission: 1 }
    const wrong = tapSpecies(tapSpecies(free, 'tetard'), 'algues')
    expect(wrong.miss?.kind).toBe('reversed')
    expect(wrong.arrows).toEqual([])
  })

  it('completes the first mission with the two arrows from the algae', () => {
    let state = tapSpecies(tapSpecies(start(), 'algues'), 'tetard')
    expect(isMissionDone(state)).toBe(false)
    state = tapSpecies(tapSpecies(state, 'algues'), 'limnee')
    expect(isMissionDone(state)).toBe(true)
  })

  it('measures the longest chain', () => {
    expect(
      longestChain([
        arrowKey('algues', 'tetard'),
        arrowKey('tetard', 'perche'),
        arrowKey('perche', 'heron'),
      ]),
    ).toBe(4)
  })
})

describe('removing a species', () => {
  it('starves the heron when the perch goes', () => {
    const effects = removalEffects('mare', 'perche')
    expect(effects.starved).toEqual(['heron'])
    expect(effects.freed).toEqual(
      expect.arrayContaining(['tetard', 'libellule']),
    )
  })

  it('cascades from the algae up to the heron', () => {
    const effects = removalEffects('mare', 'algues')
    expect(effects.starved).toEqual(
      expect.arrayContaining(['tetard', 'libellule', 'perche', 'heron']),
    )
    expect(effects.hungry).toContain('limnee')
  })

  it('leaves the boa and ocelot short of prey without the agouti', () => {
    const effects = removalEffects('lisiere', 'agouti')
    expect(effects.hungry).toEqual(expect.arrayContaining(['boa', 'ocelot']))
    expect(effects.starved).toEqual([])
    expect(effects.freed).toContain('figuier')
  })

  it('solves the starve challenge by removing the fig tree', () => {
    const state: FoodWebState = {
      ...initialFoodWeb('lisiere'),
      mission: 6,
    }
    expect(isMissionDone(state)).toBe(false)
    expect(isMissionDone(tapSpecies(state, 'figuier'))).toBe(true)
    expect(isMissionDone(tapSpecies(state, 'cecropia'))).toBe(false)
  })
})

describe('roles and the view', () => {
  it('finds the producers and the top animals', () => {
    expect(roleTargets('mare', 'producteur')).toEqual(['algues', 'lentilles'])
    expect(roleTargets('mare', 'sommet').sort()).toEqual(['canard', 'heron'])
    expect(roleTargets('lisiere', 'sommet').sort()).toEqual([
      'boa',
      'ocelot',
      'singe',
    ])
  })

  it('builds a view with bound handlers in both languages', () => {
    let next: FoodWebState | null = null
    const view = buildFoodWeb(
      SPEC,
      initialFoodWeb('lisiere'),
      'es',
      (value) => {
        next = value
      },
    )
    expect(view.environment.options.map((option) => option.label)).toContain(
      'Borde del bosque tropical',
    )
    view.nodes.find((node) => node.id === 'figuier')?.onTap?.()
    expect(next).not.toBeNull()
    expect(view.arrows).toHaveLength(0)
    expect(view.notes?.items).toHaveLength(6)
  })
})
