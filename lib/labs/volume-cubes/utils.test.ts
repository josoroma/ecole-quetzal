import { describe, expect, it } from 'vitest'

import {
  CUBE_LIMITS,
  CUBE_ORIGIN_X,
  CUBE_ORIGIN_Y,
  CUBE_START,
  CUBE_VIEW_HEIGHT,
  CUBE_VIEW_WIDTH,
  SPREAD_STEPS,
  VOLUME_CHALLENGES,
} from '@/lib/labs/volume-cubes/constants'
import type {
  CubeBlock,
  VolumeCubesState,
  VolumeCubesView,
} from '@/lib/labs/volume-cubes/types'
import {
  blockVolume,
  buildVolumeCubes,
  cubeFloor,
  cubeLayers,
  cubesPerLayer,
  initialVolumeCubes,
  isChallengeMet,
  isoPoint,
  layerLift,
  nextVolumeMission,
  resizeBlock,
  volumeHint,
} from '@/lib/labs/volume-cubes/utils'
import { CUBE_UNIT } from '@/lib/visuals/constants'
import { cubeFaces } from '@/lib/visuals/utils'

/** Every block the steppers can make. */
const everyBlock = (): CubeBlock[] => {
  const blocks: CubeBlock[] = []
  for (let length = 1; length <= CUBE_LIMITS.length; length += 1)
    for (let width = 1; width <= CUBE_LIMITS.width; width += 1)
      for (let height = 1; height <= CUBE_LIMITS.height; height += 1)
        blocks.push({ length, width, height })
  return blocks
}

const withBlock = (block: CubeBlock, mission = 0, spread = 0) => ({
  ...initialVolumeCubes(),
  ...block,
  mission,
  spread,
})

/** Builds the view, lets the test use one handler, and returns the state it leaves. */
const act = (
  state: VolumeCubesState,
  apply: (view: VolumeCubesView) => void,
) => {
  let next = state
  apply(
    buildVolumeCubes({ id: 'volume-cubes' }, state, 'fr', (change) => {
      next = change(next)
    }),
  )
  return next
}

const numbersOf = (points: string) =>
  points.split(' ').map((pair) => pair.split(',').map(Number))

describe('volume-cubes: the counting', () => {
  it('counts the cubes of one layer, then the layers', () => {
    const block = { length: 4, width: 3, height: 3 }
    expect(cubesPerLayer(block)).toBe(12)
    expect(blockVolume(block)).toBe(36)
    const layers = cubeLayers(withBlock(block))
    expect(layers).toHaveLength(3)
    for (const layer of layers) {
      expect(layer.label.text).toBe('12')
      expect(
        layer.faces.filter((face) => face.key.startsWith('t-')),
      ).toHaveLength(12)
    }
  })

  it('offers challenges a block can meet, none of them met at the start', () => {
    VOLUME_CHALLENGES.forEach((challenge) => {
      expect(isChallengeMet(challenge, CUBE_START)).toBe(false)
      expect(
        everyBlock().some((block) => isChallengeMet(challenge, block)),
      ).toBe(true)
      if (challenge.kind === 'layers')
        expect(challenge.volume % challenge.height).toBe(0)
    })
    expect(
      isChallengeMet(
        { kind: 'cube', volume: 27 },
        {
          length: 3,
          width: 3,
          height: 3,
        },
      ),
    ).toBe(true)
    expect(
      isChallengeMet(
        { kind: 'layers', volume: 30, height: 3 },
        {
          length: 5,
          width: 3,
          height: 2,
        },
      ),
    ).toBe(false)
  })

  it('says what to look at: the layers, the cubes in a layer, the three sides', () => {
    const layers = { kind: 'layers', volume: 30, height: 3 } as const
    expect(
      volumeHint(layers, { length: 5, width: 3, height: 2 }, 'fr'),
    ).toContain('Il faut 3 couches')
    expect(
      volumeHint(layers, { length: 4, width: 2, height: 3 }, 'fr'),
    ).toContain('10 cubes dans chaque couche')
    expect(
      volumeHint(
        { kind: 'cube', volume: 27 },
        { length: 3, width: 3, height: 2 },
        'es',
      ),
    ).toContain('son iguales')
    expect(
      volumeHint(
        { kind: 'volume', volume: 24 },
        { length: 3, width: 2, height: 2 },
        'fr',
      ),
    ).toContain('il en manque 12')
    expect(
      volumeHint(
        { kind: 'volume', volume: 24 },
        { length: 4, width: 3, height: 2 },
        'fr',
      ),
    ).toBe('')
  })
})

describe('volume-cubes: the controls', () => {
  it('keeps each side between one cube and its limit', () => {
    const start = initialVolumeCubes()
    expect(resizeBlock(start, 'height', -1).height).toBe(1)
    expect(resizeBlock(start, 'length', 1).length).toBe(start.length + 1)
    expect(resizeBlock(withBlock(CUBE_LIMITS), 'width', 1).width).toBe(
      CUBE_LIMITS.width,
    )
    const view = buildVolumeCubes(
      { id: 'volume-cubes' },
      withBlock({ ...CUBE_LIMITS, height: 1 }),
      'fr',
      () => {},
    )
    expect(view.steppers.map((stepper) => stepper.canIncrease)).toEqual([
      false,
      false,
      true,
    ])
    expect(view.steppers.map((stepper) => stepper.canDecrease)).toEqual([
      true,
      true,
      false,
    ])
  })

  it('binds the steppers, the slider and the next challenge to the state', () => {
    const start = initialVolumeCubes()
    const taller = act(start, (view) => view.steppers[2].onIncrease())
    expect(taller.height).toBe(start.height + 1)
    const spread = act(taller, (view) => view.slider.onChange([5]))
    expect(spread.spread).toBe(5)
    expect(act(spread, (view) => view.slider.onChange(99)).spread).toBe(
      SPREAD_STEPS,
    )
    const next = act(spread, (view) => view.mission.onNext())
    expect(next).toEqual({ ...CUBE_START, mission: 1, spread: 5 })
    expect(nextVolumeMission(next).mission).toBe(2)
  })

  it('reports a met challenge with the count that proves it', () => {
    const view = buildVolumeCubes(
      { id: 'volume-cubes' },
      withBlock({ length: 4, width: 3, height: 2 }, 1),
      'fr',
      () => {},
    )
    expect(view.mission.text).toContain('24 cm³')
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.doneText).toContain(
      '2 couches de 12 cubes, cela fait 4 × 3 × 2 = 24 cm³',
    )
    expect(view.stats.map((stat) => stat.value)).toEqual(['12', '2', '24 cm³'])
    expect(view.reading).toContain('2 × 12 = 24 cubes')
  })

  it('leaves no gap in a sentence, in French or in Spanish', () => {
    for (const locale of ['fr', 'es'] as const)
      VOLUME_CHALLENGES.forEach((_challenge, mission) => {
        for (const block of everyBlock()) {
          const view = buildVolumeCubes(
            { id: 'volume-cubes' },
            withBlock(block, mission),
            locale,
            () => {},
          )
          const sentences = [
            view.caption,
            view.mission.text,
            view.mission.doneText,
            view.hint,
            view.reading,
            view.slider.display,
            ...view.stats.map((stat) => `${stat.label} ${stat.value}`),
          ]
          for (const sentence of sentences)
            expect(sentence).not.toMatch(/[{}]|undefined|NaN/)
          expect(view.mission.isDone || view.hint.length > 10).toBe(true)
        }
      })
  })
})

describe('volume-cubes: the drawing', () => {
  it('uses the same projection as the static cubes drawing', () => {
    const [top] = cubeFaces(1, 1, 1)
    const corners = [
      isoPoint(0, 0, 1),
      isoPoint(1, 0, 1),
      isoPoint(1, 1, 1),
      isoPoint(0, 1, 1),
    ]
    expect(top.points).toBe(
      corners.map((corner) => `${corner.x},${corner.y}`).join(' '),
    )
    expect(cubeFloor()).toHaveLength(CUBE_LIMITS.length * CUBE_LIMITS.width)
  })

  it('lifts each layer by its own height plus the gap of the slider', () => {
    expect(layerLift(0, SPREAD_STEPS)).toBe(0)
    expect(layerLift(2, 0)).toBe(2 * CUBE_UNIT)
    expect(layerLift(2, 3) - layerLift(1, 3)).toBeGreaterThan(CUBE_UNIT)
    const layers = cubeLayers(
      withBlock({ length: 2, width: 2, height: 3 }, 0, 4),
    )
    expect(layers.map((layer) => layer.y)).toEqual([
      -layerLift(0, 4),
      -layerLift(1, 4),
      -layerLift(2, 4),
    ])
    for (const layer of layers) expect(layer.enterY).toBeLessThan(layer.y)
  })

  it('keeps every block inside the viewBox, stacked or lifted apart', () => {
    for (const block of everyBlock())
      for (const spread of [0, SPREAD_STEPS]) {
        const view = buildVolumeCubes(
          { id: 'volume-cubes' },
          withBlock(block, 0, spread),
          'fr',
          () => {},
        )
        const inside = (x: number, y: number) => {
          expect(CUBE_ORIGIN_X + x).toBeGreaterThanOrEqual(0)
          expect(CUBE_ORIGIN_X + x).toBeLessThanOrEqual(CUBE_VIEW_WIDTH)
          expect(CUBE_ORIGIN_Y + y).toBeGreaterThanOrEqual(0)
          expect(CUBE_ORIGIN_Y + y).toBeLessThanOrEqual(CUBE_VIEW_HEIGHT)
        }
        for (const tile of view.floor)
          for (const [x, y] of numbersOf(tile.points)) inside(x, y)
        for (const layer of view.layers) {
          for (const [x, y] of numbersOf(layer.backing)) inside(x, layer.y + y)
          for (const face of layer.faces)
            for (const [x, y] of numbersOf(face.points)) inside(x, layer.y + y)
          // A character of the 11px mono face is about 6.7 units wide.
          inside(
            layer.label.x + layer.label.text.length * 6.7,
            layer.label.y + layer.y,
          )
          inside(layer.label.x, layer.label.y + layer.y - 9)
        }
        for (const label of view.labels) {
          // A character of the 12px mono face is about 7.3 units wide.
          const reach = label.text.length * 7.3
          inside(
            label.anchor === 'end' ? label.x - reach : label.x + reach,
            label.y + 3,
          )
          inside(label.x, label.y - 10)
        }
      }
  })
})
