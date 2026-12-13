import { describe, expect, it } from 'vitest'

import {
  ANIMAL_IDS,
  ANIMALS,
  ATTRIBUTE_IDS,
  CLASSIFICATION_MISSIONS,
  DIAGRAM_WIDTH,
  TOKEN_HEIGHT,
  TOKEN_WIDTH,
} from '@/lib/labs/classification/constants'
import type {
  ClassificationState,
  Scene,
} from '@/lib/labs/classification/types'
import {
  animalStatus,
  attributeParent,
  boxLabels,
  buildClassification,
  flowLayout,
  fullTicks,
  homeOf,
  initialClassification,
  isMissionDone,
  layoutDiagram,
  membersOf,
  nextClassificationMission,
  reservedHeight,
  toggleTick,
} from '@/lib/labs/classification/utils'

const SPEC = { id: 'classification' } as const

const sceneOf = (index: number, ticks = {}): Scene => ({
  animals: CLASSIFICATION_MISSIONS[index].animals,
  attributes: CLASSIFICATION_MISSIONS[index].attributes,
  ticks,
  labels: boxLabels('fr'),
})

describe('the animals and what they have', () => {
  it('gives every animal eyes and a mouth, and only true groups', () => {
    expect(membersOf('yeux-bouche', ANIMAL_IDS)).toHaveLength(10)
    expect(membersOf('squelette', ANIMAL_IDS)).toEqual([
      'chat',
      'chauve-souris',
      'colibri',
      'grenouille',
      'lezard',
      'truite',
    ])
    expect(membersOf('poils', ANIMAL_IDS)).toEqual(['chat', 'chauve-souris'])
    expect(membersOf('plumes', ANIMAL_IDS)).toEqual(['colibri'])
    expect(membersOf('six-pattes', ANIMAL_IDS)).toEqual(['fourmi', 'papillon'])
    expect(membersOf('huit-pattes', ANIMAL_IDS)).toEqual(['araignee'])
  })

  it('has attributes that nest: two groups never overlap halfway', () => {
    for (const first of ATTRIBUTE_IDS)
      for (const second of ATTRIBUTE_IDS) {
        const left = membersOf(first, ANIMAL_IDS)
        const right = membersOf(second, ANIMAL_IDS)
        const shared = left.filter((animal) => right.includes(animal))
        const isNested =
          shared.length === 0 ||
          shared.length === left.length ||
          shared.length === right.length
        expect(isNested, `${first} / ${second}`).toBe(true)
      }
  })

  it('puts each box inside the smallest wider one', () => {
    expect(attributeParent('poils', ATTRIBUTE_IDS, ANIMAL_IDS)).toBe('membres')
    expect(attributeParent('membres', ATTRIBUTE_IDS, ANIMAL_IDS)).toBe(
      'squelette',
    )
    expect(attributeParent('six-pattes', ATTRIBUTE_IDS, ANIMAL_IDS)).toBe(
      'articule',
    )
    expect(attributeParent('squelette', ATTRIBUTE_IDS, ANIMAL_IDS)).toBe(
      'yeux-bouche',
    )
    expect(attributeParent('yeux-bouche', ATTRIBUTE_IDS, ANIMAL_IDS)).toBeNull()
  })

  it('keeps every drawing inside its box of 48 by 40', () => {
    for (const id of ANIMAL_IDS)
      for (const shape of ANIMALS[id].shapes) {
        const numbers =
          'd' in shape
            ? []
            : [
                shape.cx - shape.rx,
                shape.cx + shape.rx,
                shape.cy - shape.ry,
                shape.cy + shape.ry,
              ]
        const [left = 0, right = 0, top = 0, bottom = 0] = numbers
        expect(left, id).toBeGreaterThanOrEqual(0)
        expect(right, id).toBeLessThanOrEqual(48)
        expect(top, id).toBeGreaterThanOrEqual(0)
        expect(bottom, id).toBeLessThanOrEqual(40)
      }
  })
})

describe('ticks', () => {
  it('ticks, then unticks', () => {
    const once = toggleTick({}, 'chat', 'poils')
    expect(once.chat).toEqual(['poils'])
    expect(toggleTick(once, 'chat', 'poils').chat).toEqual([])
  })

  it('tells a wrong tick from a missing one', () => {
    const { attributes } = CLASSIFICATION_MISSIONS[0]
    expect(animalStatus({ truite: ['membres'] }, 'truite', attributes)).toBe(
      'wrong',
    )
    expect(animalStatus({ truite: [] }, 'truite', attributes)).toBe('todo')
    expect(animalStatus({ truite: ['squelette'] }, 'truite', attributes)).toBe(
      'done',
    )
  })

  it('ends a challenge when every true attribute is ticked and nothing else', () => {
    for (const mission of CLASSIFICATION_MISSIONS) {
      const ticks = fullTicks(mission)
      expect(isMissionDone(mission, ticks)).toBe(true)
      expect(isMissionDone(mission, {})).toBe(false)
      expect(
        isMissionDone(
          mission,
          toggleTick(ticks, mission.animals[0], 'coquille'),
        ),
      ).toBe(mission.attributes.includes('coquille') ? false : true)
    }
  })
})

describe('the nested boxes', () => {
  it('wraps a flow into rows and stands the items on one line', () => {
    const flow = flowLayout(
      [
        { width: 60, height: 20 },
        { width: 60, height: 40 },
        { width: 60, height: 20 },
      ],
      130,
      10,
    )
    expect(flow.spots).toEqual([
      { x: 0, y: 20 },
      { x: 70, y: 0 },
      { x: 0, y: 50 },
    ])
    expect(flow.width).toBe(130)
    expect(flow.height).toBe(70)
  })

  it('leaves unticked animals outside every box', () => {
    const diagram = layoutDiagram(sceneOf(0))
    expect(diagram.boxes).toHaveLength(0)
    expect(diagram.tokens).toHaveLength(3)
  })

  it('moves an animal into the innermost box it was rightly ticked for', () => {
    const scene = sceneOf(0, { chat: ['squelette', 'poils', 'plumes'] })
    expect(homeOf('chat', scene)).toBe('poils')
    expect(homeOf('truite', scene)).toBeNull()
    expect(layoutDiagram(scene).boxes.map((box) => box.id)).toEqual([
      'squelette',
      'poils',
    ])
  })

  it('nests the finished boxes, with nothing outside the drawing', () => {
    for (const [index, mission] of CLASSIFICATION_MISSIONS.entries()) {
      const diagram = layoutDiagram(sceneOf(index, fullTicks(mission)))
      expect(diagram.tokens).toHaveLength(mission.animals.length)
      expect(diagram.height).toBeLessThanOrEqual(reservedHeight(mission, 'fr'))
      for (const box of diagram.boxes) {
        expect(box.x).toBeGreaterThanOrEqual(0)
        expect(box.x + box.width).toBeLessThanOrEqual(DIAGRAM_WIDTH)
        const parent = attributeParent(
          box.id,
          mission.attributes,
          mission.animals,
        )
        const outer = diagram.boxes.find((other) => other.id === parent)
        if (!outer) continue
        expect(box.x).toBeGreaterThan(outer.x)
        expect(box.y).toBeGreaterThan(outer.y)
        expect(box.x + box.width).toBeLessThan(outer.x + outer.width)
        expect(box.y + box.height).toBeLessThan(outer.y + outer.height)
      }
      for (const token of diagram.tokens) {
        const home = diagram.boxes.find(
          (box) =>
            box.id === homeOf(token.id, sceneOf(index, fullTicks(mission))),
        )
        expect(home).toBeDefined()
        if (!home) continue
        expect(token.x).toBeGreaterThan(home.x)
        expect(token.y).toBeGreaterThan(home.y)
        expect(token.x + TOKEN_WIDTH).toBeLessThan(home.x + home.width)
        expect(token.y + TOKEN_HEIGHT).toBeLessThan(home.y + home.height)
      }
    }
  })

  it('never lets two animals overlap', () => {
    const mission = CLASSIFICATION_MISSIONS[3]
    const { tokens } = layoutDiagram(sceneOf(3, fullTicks(mission)))
    for (const first of tokens)
      for (const second of tokens) {
        if (first.id === second.id) continue
        const apart =
          Math.abs(first.x - second.x) >= TOKEN_WIDTH ||
          Math.abs(first.y - second.y) >= TOKEN_HEIGHT
        expect(apart, `${first.id} / ${second.id}`).toBe(true)
      }
  })
})

describe('the view', () => {
  const build = (state: ClassificationState, locale: 'fr' | 'es' = 'fr') =>
    buildClassification(SPEC, state, locale, () => {})

  it('starts on the first animal with the challenge text', () => {
    const view = build(initialClassification())
    expect(view.mission.isDone).toBe(false)
    expect(view.mission.text).toContain('Touche un animal')
    expect(view.panel.title).toContain('Chat')
    expect(view.panel.chips).toHaveLength(4)
    expect(view.tokens.find((token) => token.isSelected)?.id).toBe('chat')
  })

  it('names the attribute to look at after a wrong tick', () => {
    const view = build({
      ...initialClassification(),
      selected: 'truite',
      hasMoved: true,
      ticks: { truite: ['membres'] },
    })
    expect(view.mission.text).toContain('Truite')
    expect(view.mission.text).toContain('quatre membres')
    expect(view.panel.chips.find((chip) => chip.id === 'membres')?.state).toBe(
      'wrong',
    )
    expect(view.boxes).toHaveLength(0)
  })

  it('counts what is left for the animal in hand', () => {
    const view = build({
      ...initialClassification(),
      hasMoved: true,
      ticks: { chat: ['squelette'] },
    })
    expect(view.mission.text).toContain('2 attributs')
    expect(view.mission.text).toContain('le chat')
  })

  it('finishes the first challenge and names the groups', () => {
    const view = build(
      {
        ...initialClassification(),
        hasMoved: true,
        ticks: fullTicks(CLASSIFICATION_MISSIONS[0]),
      },
      'es',
    )
    expect(view.mission.isDone).toBe(true)
    expect(view.groups.map((group) => group.id)).toEqual([
      'squelette',
      'membres',
      'poils',
      'plumes',
    ])
    expect(view.groups[2].text).toContain('mamíferos')
    expect(view.stats[0].value).toBe('3/3')
  })

  it('keeps the ticks from one collection to the next, then starts afresh', () => {
    const ticks = fullTicks(CLASSIFICATION_MISSIONS[0])
    const second = nextClassificationMission({
      ...initialClassification(),
      ticks,
    })
    expect(second.mission).toBe(1)
    expect(second.ticks).toEqual(ticks)
    expect(second.selected).toBe('chauve-souris')
    const first = nextClassificationMission({ ...second, mission: 3 })
    expect(first.mission).toBe(0)
    expect(first.ticks).toEqual({})
  })

  it('binds a tick to the selected animal', () => {
    let state = initialClassification()
    const view = buildClassification(SPEC, state, 'fr', (change) => {
      state = change(state)
    })
    view.panel.chips.find((chip) => chip.id === 'poils')?.onToggle()
    expect(state.ticks.chat).toEqual(['poils'])
    expect(state.hasMoved).toBe(true)
  })
})
