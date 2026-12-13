import type { SliderValue, StatItem } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  CUBE_ISO_X,
  CUBE_ISO_Y,
  CUBE_LIMITS,
  CUBE_ORIGIN_X,
  CUBE_ORIGIN_Y,
  CUBE_SIDES,
  CUBE_START,
  CUBE_VIEW_HEIGHT,
  CUBE_VIEW_WIDTH,
  LAYER_DROP,
  LAYER_FACE_STYLES,
  SPREAD_GAP,
  SPREAD_STEPS,
  VOLUME_CHALLENGES,
  VOLUME_CUBES_TEXT,
} from '@/lib/labs/volume-cubes/constants'
import type {
  CubeBlock,
  CubeLabelView,
  CubeLayerView,
  CubePoint,
  CubeSide,
  CubeTileView,
  VolumeChallenge,
  VolumeCubesState,
  VolumeCubesView,
} from '@/lib/labs/volume-cubes/types'
import { CUBE_UNIT } from '@/lib/visuals/constants'
import { cubeFaces, tidy } from '@/lib/visuals/utils'

type TextKey = keyof typeof VOLUME_CUBES_TEXT

const NBSP = '\u00a0'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

/** "36 cm³", "4 cm": a measure and its unit, kept on one line. */
export const withUnit = (value: number, unit: string, locale: Locale) =>
  `${formatNumber(value, locale)}${NBSP}${unit}`

/** "1 couche", "3 couches". */
export const countNoun = (count: number, one: string, many: string) =>
  `${count}${NBSP}${count >= 2 ? many : one}`

export const blockVolume = ({ length, width, height }: CubeBlock) =>
  length * width * height

export const cubesPerLayer = ({ length, width }: CubeBlock) => length * width

export const challengeAt = (mission: number) =>
  VOLUME_CHALLENGES[mission % VOLUME_CHALLENGES.length]

export const isChallengeMet = (
  challenge: VolumeChallenge,
  block: CubeBlock,
) => {
  const isVolume = blockVolume(block) === challenge.volume
  if (challenge.kind === 'layers')
    return isVolume && block.height === challenge.height
  if (challenge.kind === 'cube')
    return (
      isVolume && block.length === block.width && block.width === block.height
    )
  return isVolume
}

/** One cube more or less along a side, inside the limits of the drawing. */
export const resizeBlock = (
  state: VolumeCubesState,
  side: CubeSide,
  amount: number,
): VolumeCubesState => ({
  ...state,
  [side]: clamp(state[side] + amount, 1, CUBE_LIMITS[side]),
})

/**
 * A corner of the block on the drawing. x runs to the right and down, y to the
 * left and down, z straight up: the projection `cubeFaces` uses.
 */
export const isoPoint = (x: number, y: number, z: number): CubePoint => ({
  x: tidy((x - y) * CUBE_UNIT * CUBE_ISO_X),
  y: tidy((x + y) * CUBE_UNIT * CUBE_ISO_Y - z * CUBE_UNIT),
})

const isoPoints = (corners: [number, number, number][]) =>
  corners
    .map(([x, y, z]) => isoPoint(x, y, z))
    .map((point) => `${point.x},${point.y}`)
    .join(' ')

/** How far up a layer sits: its own cubes below it, plus the gaps opened by the slider. */
export const layerLift = (index: number, spread: number) =>
  index * (CUBE_UNIT + spread * SPREAD_GAP)

/** The squares of the floor the block stands on, one per cube of the largest base. */
export const cubeFloor = (): CubeTileView[] =>
  cubeFaces(CUBE_LIMITS.length, CUBE_LIMITS.width, 0).map((face) => ({
    key: face.key,
    points: face.points,
  }))

/** The layers from the floor up, so each one is painted over the one below. */
export const cubeLayers = ({
  length,
  width,
  height,
  spread,
}: VolumeCubesState): CubeLayerView[] => {
  const faces = cubeFaces(length, width, 1)
  const side = isoPoint(length, 0, 0.5)
  const backing = isoPoints([
    [0, 0, 1],
    [length, 0, 1],
    [length, 0, 0],
    [length, width, 0],
    [0, width, 0],
    [0, width, 1],
  ])
  return Array.from({ length: height }, (_unused, index) => ({
    key: `layer-${index}`,
    y: -layerLift(index, spread),
    enterY: -layerLift(index, spread) - LAYER_DROP,
    backing,
    faces: faces.map((face) => ({
      key: face.key,
      points: face.points,
      tone: LAYER_FACE_STYLES[index % LAYER_FACE_STYLES.length][face.face],
    })),
    label: { x: side.x + 8, y: side.y + 4, text: String(length * width) },
  }))
}

/** The three sides, written along the two bottom edges at the front and up the left edge. */
export const cubeLabels = (
  { length, width, height, spread }: VolumeCubesState,
  locale: Locale,
): CubeLabelView[] => {
  const front = isoPoint(length / 2, width, 0)
  const side = isoPoint(length, width / 2, 0)
  const edge = isoPoint(0, width, 0)
  const stack = layerLift(height - 1, spread) + CUBE_UNIT
  return [
    {
      key: 'length',
      x: front.x - 6,
      y: front.y + 14,
      text: withUnit(length, 'cm', locale),
      anchor: 'end',
    },
    {
      key: 'width',
      x: side.x + 6,
      y: side.y + 14,
      text: withUnit(width, 'cm', locale),
      anchor: 'start',
    },
    {
      key: 'height',
      x: edge.x - 8,
      y: edge.y - stack / 2 + 4,
      text: withUnit(height, 'cm', locale),
      anchor: 'end',
    },
  ]
}

/** The challenge as a sentence: "Construis un pavé droit de volume 24 cm³." */
export const volumeAsk = (challenge: VolumeChallenge, locale: Locale) => {
  const text = (key: TextKey) => tx(VOLUME_CUBES_TEXT[key], locale)
  const volume = withUnit(challenge.volume, 'cm³', locale)
  if (challenge.kind === 'cube') return fill(text('askCube'), { volume })
  if (challenge.kind === 'volume') return fill(text('askVolume'), { volume })
  return fill(text('askLayers'), {
    volume,
    layers: countNoun(challenge.height, text('layerOne'), text('layerMany')),
  })
}

/** What to look at while the challenge is not met. Empty once it is. */
export const volumeHint = (
  challenge: VolumeChallenge,
  block: CubeBlock,
  locale: Locale,
) => {
  const text = (key: TextKey) => tx(VOLUME_CUBES_TEXT[key], locale)
  const cubes = (count: number) =>
    countNoun(count, text('cubeOne'), text('cubeMany'))
  const volume = blockVolume(block)

  if (isChallengeMet(challenge, block)) return ''
  if (challenge.kind === 'layers' && block.height !== challenge.height)
    return fill(text('layersOff'), {
      layers: countNoun(challenge.height, text('layerOne'), text('layerMany')),
      height: block.height,
    })
  if (challenge.kind === 'layers')
    return fill(text('layerOff'), {
      need: cubes(challenge.volume / challenge.height),
      perLayer: cubesPerLayer(block),
    })
  if (
    challenge.kind === 'cube' &&
    (block.length !== block.width || block.width !== block.height)
  )
    return fill(text('cubeOff'), {
      length: withUnit(block.length, 'cm', locale),
      width: withUnit(block.width, 'cm', locale),
      height: withUnit(block.height, 'cm', locale),
    })
  return fill(text(volume < challenge.volume ? 'volumeLow' : 'volumeHigh'), {
    cubes: cubes(volume),
    diff: Math.abs(challenge.volume - volume),
  })
}

/** The sentence that says why the challenge is met, with the pupil's own numbers. */
export const volumeDoneText = (
  challenge: VolumeChallenge,
  block: CubeBlock,
  locale: Locale,
) => {
  const text = (key: TextKey) => tx(VOLUME_CUBES_TEXT[key], locale)
  const values = {
    ...block,
    volume: withUnit(blockVolume(block), 'cm³', locale),
  }
  if (challenge.kind === 'cube')
    return fill(text('doneCube'), {
      ...values,
      side: withUnit(block.length, 'cm', locale),
    })
  return fill(text('doneVolume'), {
    ...values,
    layers: countNoun(block.height, text('layerOne'), text('layerMany')),
    cubes: countNoun(cubesPerLayer(block), text('cubeOne'), text('cubeMany')),
  })
}

/** The counting idea in words: cubes in one layer, then layers. */
export const volumeReading = (state: VolumeCubesState, locale: Locale) => {
  const text = (key: TextKey) => tx(VOLUME_CUBES_TEXT[key], locale)
  const cubes = (count: number) =>
    countNoun(count, text('cubeOne'), text('cubeMany'))
  const counted = fill(text('read'), {
    length: state.length,
    width: state.width,
    height: state.height,
    perLayer: cubesPerLayer(state),
    cubes: cubes(cubesPerLayer(state)),
    layers: countNoun(state.height, text('layerOne'), text('layerMany')),
    total: cubes(blockVolume(state)),
    volume: withUnit(blockVolume(state), 'cm³', locale),
  })
  return state.spread === 0 && state.height > 1
    ? `${counted} ${text('readSpread')}`
    : counted
}

export const initialVolumeCubes = (): VolumeCubesState => ({
  ...CUBE_START,
  mission: 0,
  spread: 0,
})

/** The next challenge starts from the same small block, so none is met by leftovers. */
export const nextVolumeMission = (
  state: VolumeCubesState,
): VolumeCubesState => ({
  ...state,
  ...CUBE_START,
  mission: state.mission + 1,
})

/**
 * Everything the volume lab draws, for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildVolumeCubes = (
  _spec: LabSpecOf<'volume-cubes'>,
  state: VolumeCubesState,
  locale: Locale,
  update: (change: (current: VolumeCubesState) => VolumeCubesState) => void,
): VolumeCubesView => {
  const text = (key: TextKey) => tx(VOLUME_CUBES_TEXT[key], locale)
  const challenge = challengeAt(state.mission)
  const isDone = isChallengeMet(challenge, state)
  const perLayer = cubesPerLayer(state)
  const stats: StatItem[] = [
    {
      id: 'layer',
      label: text('perLayer'),
      value: String(perLayer),
      hint: `${state.length} × ${state.width}`,
    },
    { id: 'layers', label: text('layers'), value: String(state.height) },
    {
      id: 'volume',
      label: text('volumeRule'),
      value: withUnit(blockVolume(state), 'cm³', locale),
      hint: `${state.length} × ${state.width} × ${state.height}`,
      tone: 'accent',
    },
  ]

  return {
    viewBox: `0 0 ${CUBE_VIEW_WIDTH} ${CUBE_VIEW_HEIGHT}`,
    origin: `translate(${CUBE_ORIGIN_X} ${CUBE_ORIGIN_Y})`,
    caption: fill(text('caption'), state),
    floor: cubeFloor(),
    layers: cubeLayers(state),
    labels: cubeLabels(state, locale),
    steppers: CUBE_SIDES.map((side) => ({
      id: side,
      label: text(side),
      display: withUnit(state[side], 'cm', locale),
      canDecrease: state[side] > 1,
      canIncrease: state[side] < CUBE_LIMITS[side],
      onDecrease: () => update((current) => resizeBlock(current, side, -1)),
      onIncrease: () => update((current) => resizeBlock(current, side, 1)),
    })),
    slider: {
      label: text('spread'),
      display: countNoun(state.height, text('layerOne'), text('layerMany')),
      value: state.spread,
      min: 0,
      max: SPREAD_STEPS,
      step: 1,
      onChange: (value: SliderValue) => {
        const spread = clamp(firstValue(value), 0, SPREAD_STEPS)
        update((current) => ({ ...current, spread }))
      },
    },
    mission: {
      text: volumeAsk(challenge, locale),
      doneText: volumeDoneText(challenge, state, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextVolumeMission),
    },
    hint: volumeHint(challenge, state, locale),
    stats,
    reading: volumeReading(state, locale),
  }
}
