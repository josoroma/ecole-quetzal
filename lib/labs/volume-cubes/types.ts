import type {
  SliderFieldProps,
  StatItem,
  StepperFieldProps,
} from '@/lib/controls/types'

export type CubeSide = 'length' | 'width' | 'height'

/** The three sides of the block, counted in cubes of 1 cm. */
export type CubeBlock = Record<CubeSide, number>

export type VolumeChallenge =
  | { kind: 'volume'; volume: number }
  /** A volume to reach with a given number of layers. */
  | { kind: 'layers'; volume: number; height: number }
  /** The three sides must be equal. */
  | { kind: 'cube'; volume: number }

export type VolumeCubesState = CubeBlock & {
  /** Which challenge of the list is on screen. */
  mission: number
  /** How far apart the layers are lifted, in steps of the slider. */
  spread: number
}

export type CubeFaceName = 'top' | 'left' | 'right'

export type CubePoint = { x: number; y: number }

export type CubeTileView = {
  key: string
  points: string
}

export type CubeFaceView = CubeTileView & {
  tone: string
}

/** One layer of cubes, drawn as a slab that can be lifted. */
export type CubeLayerView = {
  key: string
  /** How far the layer is moved up from the floor, in drawing units (zero or negative). */
  y: number
  /** Where a new layer comes down from. */
  enterY: number
  /** The outline of the slab, filled so the layers below do not show through. */
  backing: string
  faces: CubeFaceView[]
  /** The number of cubes in the layer, written beside it. */
  label: CubePoint & { text: string }
}

export type CubeLabelView = CubePoint & {
  key: string
  text: string
  anchor: 'start' | 'end'
}

export type CubeStepperView = StepperFieldProps & { id: CubeSide }

export type VolumeCubesView = {
  viewBox: string
  /** Moves the drawing so the back corner of the floor sits at a fixed place. */
  origin: string
  /** What the drawing shows, for assistive tech. */
  caption: string
  floor: CubeTileView[]
  layers: CubeLayerView[]
  labels: CubeLabelView[]
  steppers: CubeStepperView[]
  slider: SliderFieldProps
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  /** What to look at while the challenge is not met. */
  hint: string
  stats: StatItem[]
  reading: string
}
