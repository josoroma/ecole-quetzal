import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ANGLE_EXPLORER_TEXT,
  ANGLE_NAMES,
  ANGLE_SIZE,
  ANGLE_VERTEX,
  ARC_RADIUS,
  ARM_LENGTH,
  AWAY_ANGLES,
  BIG_STEP,
  ESTIMATE_TARGETS,
  ESTIMATE_TOLERANCE,
  ESTIMER_START,
  EXPLORER_START,
  EXPLORER_TARGETS,
  GRAB_RADIUS,
  GRIP_FROM,
  MAGNET_RANGE,
  MAGNETS,
  MEASURE_OFFSET,
  NEAR_RANGE,
  PROTRACTOR_LABEL_RADIUS,
  PROTRACTOR_OPTIONS,
  PROTRACTOR_RADIUS,
  RIGHT_MARK_SIZE,
  SMALL_STEP,
} from '@/lib/labs/angle-explorer/constants'
import type {
  AngleExplorerState,
  AngleExplorerView,
  AngleMission,
  AngleMode,
  AngleName,
  AngleStepper,
  AngleTarget,
  AngleTextKey,
  Point,
  ProtractorLabel,
  ProtractorTick,
  ProtractorView,
  ScreenBox,
  Size,
} from '@/lib/labs/angle-explorer/types'
import type { LabSpecOf } from '@/lib/labs/types'

const round = (value: number) => Math.round(value * 100) / 100

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/**
 * A pointer position on screen as a point of the viewBox. The drawing keeps
 * its proportions and is centred in its box, like the SVG default.
 */
export const toViewBoxPoint = (
  client: Point,
  box: ScreenBox,
  size: Size,
): Point => {
  const scale = Math.min(box.width / size.width, box.height / size.height) || 1
  return {
    x: (client.x - box.left - (box.width - size.width * scale) / 2) / scale,
    y: (client.y - box.top - (box.height - size.height * scale) / 2) / scale,
  }
}

export const clampAngle = (degrees: number) =>
  Math.min(180, Math.max(0, degrees))

/** The point of the moving arm at `radius` from the vertex, for an opening in degrees. */
export const armPoint = (degrees: number, radius: number): Point => {
  const radians = (clampAngle(degrees) * Math.PI) / 180
  return {
    x: round(ANGLE_VERTEX.x + radius * Math.cos(radians)),
    y: round(ANGLE_VERTEX.y - radius * Math.sin(radians)),
  }
}

/**
 * The opening, in whole degrees, of the arm that points at `point`. Below the
 * fixed arm there is no angle to show: the arm stops at 0° or 180°.
 */
export const angleFromPoint = (point: Point) => {
  const degrees =
    (Math.atan2(ANGLE_VERTEX.y - point.y, point.x - ANGLE_VERTEX.x) * 180) /
    Math.PI
  if (degrees >= 0) return Math.round(degrees)
  return point.x >= ANGLE_VERTEX.x ? 0 : 180
}

/** The nearest magnet when it is within reach, otherwise the angle itself. */
export const snapToMagnet = (degrees: number) =>
  MAGNETS.find((magnet) => Math.abs(magnet - degrees) <= MAGNET_RANGE) ??
  degrees

export const angleName = (degrees: number): AngleName => {
  if (degrees <= 0) return 'nul'
  if (degrees < 90) return 'aigu'
  if (degrees === 90) return 'droit'
  return degrees < 180 ? 'obtus' : 'plat'
}

export const meetsTarget = (target: AngleTarget, degrees: number) =>
  target.kind === 'name'
    ? angleName(degrees) === target.name
    : degrees === target.degrees

export const isGoodEstimate = (target: number, degrees: number) =>
  Math.abs(degrees - target) <= ESTIMATE_TOLERANCE

export const distanceToSegment = (point: Point, from: Point, to: Point) => {
  const along = { x: to.x - from.x, y: to.y - from.y }
  const lengthSquared = along.x * along.x + along.y * along.y
  const share =
    lengthSquared === 0
      ? 0
      : Math.min(
          1,
          Math.max(
            0,
            ((point.x - from.x) * along.x + (point.y - from.y) * along.y) /
              lengthSquared,
          ),
        )
  return Math.hypot(
    point.x - from.x - share * along.x,
    point.y - from.y - share * along.y,
  )
}

/** True when a finger at `point` holds the outer part of the moving arm. */
export const isOnArm = (point: Point, degrees: number) =>
  distanceToSegment(
    point,
    armPoint(degrees, GRIP_FROM),
    armPoint(degrees, ARM_LENGTH),
  ) <= GRAB_RADIUS

/** The coloured slice between the two arms. */
export const sectorPath = (degrees: number) => {
  const end = armPoint(degrees, ARC_RADIUS)
  return `M${ANGLE_VERTEX.x} ${ANGLE_VERTEX.y}L${ANGLE_VERTEX.x + ARC_RADIUS} ${ANGLE_VERTEX.y}A${ARC_RADIUS} ${ARC_RADIUS} 0 0 0 ${end.x} ${end.y}Z`
}

/** The arc that marks the angle, from the fixed arm to the moving one. */
export const arcPath = (degrees: number) => {
  const end = armPoint(degrees, ARC_RADIUS)
  return `M${ANGLE_VERTEX.x + ARC_RADIUS} ${ANGLE_VERTEX.y}A${ARC_RADIUS} ${ARC_RADIUS} 0 0 0 ${end.x} ${end.y}`
}

export const rightMarkPath = () =>
  `M${ANGLE_VERTEX.x + RIGHT_MARK_SIZE} ${ANGLE_VERTEX.y}V${ANGLE_VERTEX.y - RIGHT_MARK_SIZE}H${ANGLE_VERTEX.x}`

/** A tick every 5°, longer every 10°. */
export const protractorTicks = (): ProtractorTick[] =>
  Array.from({ length: 37 }, (_unused, index) => {
    const degrees = index * 5
    const isMajor = degrees % 10 === 0
    const outer = armPoint(degrees, PROTRACTOR_RADIUS)
    const inner = armPoint(degrees, PROTRACTOR_RADIUS - (isMajor ? 12 : 6))
    return {
      key: `t${degrees}`,
      x1: outer.x,
      y1: outer.y,
      x2: inner.x,
      y2: inner.y,
      isMajor,
    }
  })

/** A number every 30°, outside the scale. */
export const protractorLabels = (): ProtractorLabel[] =>
  Array.from({ length: 7 }, (_unused, index) => {
    const degrees = index * 30
    const spot = armPoint(degrees, PROTRACTOR_LABEL_RADIUS)
    return { key: `l${degrees}`, x: spot.x, y: spot.y, text: `${degrees}` }
  })

export const protractorView = (): ProtractorView => ({
  outline: `M${ANGLE_VERTEX.x - PROTRACTOR_RADIUS} ${ANGLE_VERTEX.y}A${PROTRACTOR_RADIUS} ${PROTRACTOR_RADIUS} 0 0 1 ${ANGLE_VERTEX.x + PROTRACTOR_RADIUS} ${ANGLE_VERTEX.y}Z`,
  ticks: protractorTicks(),
  labels: protractorLabels(),
})

/** The arm keeps its place unless it already shows what the challenge asks. */
export const awayFrom = (target: AngleTarget, degrees: number) =>
  meetsTarget(target, degrees)
    ? (AWAY_ANGLES.find((angle) => !meetsTarget(target, angle)) ?? degrees)
    : degrees

export const initialAngleExplorer = (
  spec: LabSpecOf<'angle-explorer'>,
): AngleExplorerState => ({
  mission: 0,
  degrees: spec.mode === 'estimer' ? ESTIMER_START : EXPLORER_START,
  isGrabbed: false,
  hasProtractor: false,
  isRevealed: false,
})

/** Moving the arm hides a revealed measure again: the next check is a new try. */
export const turnTo = (
  state: AngleExplorerState,
  degrees: number,
): AngleExplorerState => {
  const next = clampAngle(Math.round(degrees))
  return next === state.degrees
    ? state
    : { ...state, degrees: next, isRevealed: false }
}

/** True once an estimate was checked and found close enough: the arm stays. */
export const isSettled = (mode: AngleMode, state: AngleExplorerState) =>
  mode === 'estimer' &&
  state.isRevealed &&
  isGoodEstimate(
    ESTIMATE_TARGETS[state.mission % ESTIMATE_TARGETS.length],
    state.degrees,
  )

/** Follows the finger; in explorer mode the arm sticks to 0°, 90° and 180°. */
export const dragTo = (
  mode: AngleMode,
  state: AngleExplorerState,
  point: Point,
): AngleExplorerState => {
  if (!state.isGrabbed || isSettled(mode, state)) return state
  const degrees = angleFromPoint(point)
  return turnTo(state, mode === 'explorer' ? snapToMagnet(degrees) : degrees)
}

export const nextAngleMission = (
  mode: AngleMode,
  state: AngleExplorerState,
): AngleExplorerState => {
  const mission = state.mission + 1
  return {
    ...state,
    mission,
    isGrabbed: false,
    isRevealed: false,
    degrees:
      mode === 'estimer'
        ? ESTIMER_START
        : awayFrom(
            EXPLORER_TARGETS[mission % EXPLORER_TARGETS.length],
            state.degrees,
          ),
  }
}

const explorerMission = (
  state: AngleExplorerState,
  locale: Locale,
  text: (key: AngleTextKey) => string,
): AngleMission => {
  const target = EXPLORER_TARGETS[state.mission % EXPLORER_TARGETS.length]
  const isDone = meetsTarget(target, state.degrees)
  const made = {
    made: state.degrees,
    name: tx(ANGLE_NAMES[angleName(state.degrees)].name, locale),
  }
  if (target.kind === 'name')
    return {
      text: tx(ANGLE_NAMES[target.name].ask, locale),
      doneText: fill(text('nameDone'), made),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
    }
  const gap = Math.abs(state.degrees - target.degrees)
  return {
    text: fill(text(gap > 0 && gap <= NEAR_RANGE ? 'near' : 'askMeasure'), {
      degrees: target.degrees,
      gap,
    }),
    doneText: fill(text('measureDone'), made),
    isDone,
    nextLabel: text(isDone ? 'next' : 'skip'),
  }
}

const estimateAsk = (target: number): AngleTextKey => {
  if (target === 90) return 'estimateRight'
  return target === 180 ? 'estimateFlat' : 'estimate'
}

const estimateMission = (
  state: AngleExplorerState,
  locale: Locale,
  text: (key: AngleTextKey) => string,
): AngleMission => {
  const target = ESTIMATE_TARGETS[state.mission % ESTIMATE_TARGETS.length]
  const gap = Math.abs(state.degrees - target)
  const isDone = state.isRevealed && isGoodEstimate(target, state.degrees)
  const values = {
    degrees: target,
    made: state.degrees,
    gap,
    name: tx(ANGLE_NAMES[angleName(target)].name, locale),
  }
  const advice: AngleTextKey =
    state.degrees < target ? 'estimateSmall' : 'estimateBig'
  return {
    text: fill(text(state.isRevealed ? advice : estimateAsk(target)), values),
    doneText: fill(text(gap === 0 ? 'estimateExact' : 'estimateDone'), values),
    isDone,
    nextLabel: text(isDone ? 'next' : 'skip'),
  }
}

const explorerStats = (
  state: AngleExplorerState,
  locale: Locale,
  text: (key: AngleTextKey) => string,
): StatItem[] => {
  const gap = Math.abs(90 - state.degrees)
  return [
    {
      id: 'measure',
      label: text('measure'),
      value: `${state.degrees}°`,
      tone: 'accent',
    },
    {
      id: 'name',
      label: text('name'),
      value: tx(ANGLE_NAMES[angleName(state.degrees)].name, locale),
    },
    {
      id: 'right',
      label: text('versusRight'),
      value:
        gap === 0
          ? text('same')
          : fill(text(state.degrees < 90 ? 'less' : 'more'), { gap }),
    },
  ]
}

const estimateStats = (
  state: AngleExplorerState,
  text: (key: AngleTextKey) => string,
): StatItem[] => {
  const target = ESTIMATE_TARGETS[state.mission % ESTIMATE_TARGETS.length]
  const isGood = isGoodEstimate(target, state.degrees)
  return [
    {
      id: 'target',
      label: text('target'),
      value: `${target}°`,
      tone: 'accent',
    },
    {
      id: 'made',
      label: text('made'),
      value: state.isRevealed ? `${state.degrees}°` : '?',
    },
    {
      id: 'gap',
      label: text('gap'),
      value: state.isRevealed ? `${Math.abs(state.degrees - target)}°` : '?',
      hint: fill(text('tolerance'), { tolerance: ESTIMATE_TOLERANCE }),
      tone: !state.isRevealed ? 'default' : isGood ? 'good' : 'bad',
    },
  ]
}

/**
 * Everything the angle lab draws, for one mode, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildAngleExplorer = (
  spec: LabSpecOf<'angle-explorer'>,
  state: AngleExplorerState,
  locale: Locale,
  update: (change: (current: AngleExplorerState) => AngleExplorerState) => void,
): AngleExplorerView => {
  const text = (key: AngleTextKey) => tx(ANGLE_EXPLORER_TEXT[key], locale)
  const isEstimate = spec.mode === 'estimer'
  const isLocked = isSettled(spec.mode, state)
  const isMeasureShown = !isEstimate || state.isRevealed
  const measureText = isMeasureShown ? `${state.degrees}°` : '?'
  const mission = isEstimate
    ? estimateMission(state, locale, text)
    : explorerMission(state, locale, text)

  const stepper = (
    id: string,
    key: AngleTextKey,
    step: number,
  ): AngleStepper => ({
    id,
    label: text(key),
    display: measureText,
    canDecrease: !isLocked && state.degrees > 0,
    canIncrease: !isLocked && state.degrees < 180,
    onDecrease: () =>
      update((current) => turnTo(current, current.degrees - step)),
    onIncrease: () =>
      update((current) => turnTo(current, current.degrees + step)),
  })

  const name = angleName(state.degrees)
  const explorerReading = `${tx(ANGLE_NAMES[name].reading, locale)} ${text(
    state.hasProtractor ? 'readProtractor' : 'readHow',
  )}`

  return {
    viewBox: `0 0 ${ANGLE_SIZE.width} ${ANGLE_SIZE.height}`,
    size: ANGLE_SIZE,
    vertex: ANGLE_VERTEX,
    fixedTip: armPoint(0, ARM_LENGTH),
    degrees: state.degrees,
    isGrabbed: state.isGrabbed,
    isLocked,
    rightMark: isMeasureShown && name === 'droit' ? rightMarkPath() : null,
    measure: {
      x: ANGLE_VERTEX.x,
      y: ANGLE_VERTEX.y + MEASURE_OFFSET,
      text: measureText,
    },
    knobLabel: text('knob'),
    protractor: (isEstimate ? state.isRevealed : state.hasProtractor)
      ? protractorView()
      : null,
    drag: {
      onGrab: (point) => {
        if (isLocked || !isOnArm(point, state.degrees)) return false
        update((current) => ({ ...current, isGrabbed: true }))
        return true
      },
      onMove: (point) => update((current) => dragTo(spec.mode, current, point)),
      onRelease: () =>
        update((current) =>
          current.isGrabbed ? { ...current, isGrabbed: false } : current,
        ),
    },
    steppers: [
      stepper('small', isEstimate ? 'smallBlind' : 'smallStep', SMALL_STEP),
      stepper('big', isEstimate ? 'bigBlind' : 'bigStep', BIG_STEP),
    ],
    protractorChoice: isEstimate
      ? null
      : {
          label: text('protractor'),
          options: [
            { value: 'off', label: text('protractorOff') },
            { value: 'on', label: text('protractorOn') },
          ],
          value: state.hasProtractor ? 'on' : 'off',
          onChange: (next) =>
            update((current) => ({
              ...current,
              hasProtractor:
                pickedValue(
                  next,
                  current.hasProtractor ? 'on' : 'off',
                  PROTRACTOR_OPTIONS,
                ) === 'on',
            })),
        },
    check: isEstimate
      ? {
          label: text('check'),
          isDisabled: state.isRevealed,
          onCheck: () =>
            update((current) => ({
              ...current,
              isGrabbed: false,
              isRevealed: true,
            })),
        }
      : null,
    mission: {
      ...mission,
      onNext: () => update((current) => nextAngleMission(spec.mode, current)),
    },
    stats: isEstimate
      ? estimateStats(state, text)
      : explorerStats(state, locale, text),
    reading: isEstimate
      ? text(state.isRevealed ? 'readRevealed' : 'readEstimate')
      : explorerReading,
  }
}
