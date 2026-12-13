import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  GRADUATION_WORDS,
  LINE_X0,
  LINE_X1,
  MAX_TICKS,
  MAX_ZOOM,
  NUMBER_LINE_TEXT,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  ZOOM_LABEL_EVERY,
} from '@/lib/labs/number-line/constants'
import type {
  LineUnits,
  NumberLineState,
  NumberLineView,
  TickView,
} from '@/lib/labs/number-line/types'
import type { LabSpecOf } from '@/lib/labs/types'

type Spec = LabSpecOf<'number-line'>
type Update = (change: (current: NumberLineState) => NumberLineState) => void

/** Decimal places a number is written with: 0.25 has 2. */
export const decimalsOf = (value: number) => {
  const text = String(Math.abs(value))
  const [mantissa, exponent] = text.split('e-')
  const own = (mantissa.split('.')[1] ?? '').length
  return own + (exponent ? Number(exponent) : 0)
}

/**
 * The line in whole numbers. The finest unit is a thousandth of the smallest
 * graduation written, so zooming three times still lands on integers and
 * 0,1 + 0,2 is exactly 0,3.
 */
export const unitsFor = (spec: Spec): LineUnits => {
  const places = Math.max(
    decimalsOf(spec.min),
    decimalsOf(spec.max),
    decimalsOf(spec.step),
    ...(spec.targets ?? []).map(decimalsOf),
  )
  const scale = 10 ** (places + MAX_ZOOM)
  const min = Math.round(spec.min * scale)
  const max = Math.round(spec.max * scale)
  const step = Math.round(spec.step * scale)
  return {
    scale,
    min,
    max,
    step,
    count: Math.max(1, Math.floor((max - min) / step)),
  }
}

export const toUnits = (units: LineUnits, value: number) =>
  Math.round(value * units.scale)

/** Size of one graduation at a zoom level. */
export const tickSize = (units: LineUnits, zoom: number) =>
  units.step / 10 ** zoom

/** Length of the visible window at a zoom level. */
export const windowLength = (units: LineUnits, zoom: number) =>
  zoom === 0 ? units.count * units.step : units.step / 10 ** (zoom - 1)

const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value))

/** Fewest decimal places that write a position exactly. */
export const decimalsOfUnits = (units: LineUnits, position: number) => {
  const places = Math.round(Math.log10(units.scale))
  for (let digits = 0; digits <= places; digits += 1) {
    if (position % 10 ** (places - digits) === 0) return digits
  }
  return places
}

export const formatUnits = (
  units: LineUnits,
  position: number,
  locale: Locale,
) =>
  formatNumber(position / units.scale, locale, decimalsOfUnits(units, position))

export const initialNumberLine = (spec: Spec): NumberLineState => {
  const units = unitsFor(spec)
  return {
    mission: 0,
    zoom: 0,
    lo: units.min,
    marker: units.min,
    placed: false,
  }
}

/** The marker put on the graduation nearest to a place along the window (0 to 1). */
export const placeMarker = (
  units: LineUnits,
  state: NumberLineState,
  ratio: number,
): NumberLineState => {
  const tick = tickSize(units, state.zoom)
  const count = windowLength(units, state.zoom) / tick
  const index = clamp(Math.round(ratio * count), 0, count)
  return { ...state, marker: state.lo + index * tick, placed: true }
}

/** The marker moved by whole graduations, kept inside the window. */
export const nudgeMarker = (
  units: LineUnits,
  state: NumberLineState,
  ticks: number,
): NumberLineState => {
  const tick = tickSize(units, state.zoom)
  const high = state.lo + windowLength(units, state.zoom)
  return {
    ...state,
    marker: clamp(state.marker + ticks * tick, state.lo, high),
    placed: true,
  }
}

export const zoomIn = (
  units: LineUnits,
  state: NumberLineState,
): NumberLineState => {
  if (state.zoom >= MAX_ZOOM) return state
  const length = tickSize(units, state.zoom)
  const high = state.lo + windowLength(units, state.zoom)
  const start =
    state.lo + Math.floor((state.marker - state.lo) / length) * length
  return {
    ...state,
    zoom: state.zoom + 1,
    lo: Math.min(start, high - length),
  }
}

export const zoomOut = (
  units: LineUnits,
  state: NumberLineState,
): NumberLineState => {
  if (state.zoom <= 0) return state
  const zoom = state.zoom - 1
  const length = windowLength(units, zoom)
  const tick = tickSize(units, zoom)
  const lo =
    zoom === 0
      ? units.min
      : Math.min(
          units.min + Math.floor((state.lo - units.min) / length) * length,
          units.min + units.count * units.step - length,
        )
  const marker = clamp(
    units.min + Math.round((state.marker - units.min) / tick) * tick,
    lo,
    lo + length,
  )
  return { ...state, zoom, lo, marker }
}

/** Accepted within half a graduation of the whole line. */
export const isCloseEnough = (
  units: LineUnits,
  marker: number,
  target: number,
) => 2 * Math.abs(marker - target) <= units.step

const lineX = (units: LineUnits, state: NumberLineState, position: number) =>
  LINE_X0 +
  ((LINE_X1 - LINE_X0) * (position - state.lo)) /
    windowLength(units, state.zoom)

export const buildTicks = (
  spec: Spec,
  units: LineUnits,
  state: NumberLineState,
  locale: Locale,
): TickView[] => {
  const tick = tickSize(units, state.zoom)
  const count = windowLength(units, state.zoom) / tick
  const every =
    state.zoom > 0
      ? ZOOM_LABEL_EVERY
      : (spec.labelEvery ?? (count <= 12 ? 1 : Math.ceil(count / 10)))
  const thin = Math.ceil(count / MAX_TICKS)
  const ticks: TickView[] = []
  for (let index = 0; index <= count; index += 1) {
    const isMajor = index % every === 0
    if (index % thin !== 0 && !isMajor) continue
    const position = state.lo + index * tick
    ticks.push({
      key: `${state.zoom}-${position}`,
      x: lineX(units, state, position),
      isMajor,
      label: isMajor ? formatUnits(units, position, locale) : null,
    })
  }
  return ticks
}

const readingFor = (
  units: LineUnits,
  state: NumberLineState,
  locale: Locale,
  isRight: boolean,
  target: number | null,
) => {
  const tick = tickSize(units, state.zoom)
  const values = {
    tick: formatUnits(units, tick, locale),
    value: formatUnits(units, state.marker, locale),
    min: formatUnits(units, units.min, locale),
  }
  const unitsOf = (count: number) =>
    GRADUATION_WORDS[locale][count === 1 ? 0 : 1]
  const fill = (key: keyof typeof NUMBER_LINE_TEXT, count = 0) =>
    tx(NUMBER_LINE_TEXT[key], locale)
      .replace('{tick}', values.tick)
      .replace('{value}', values.value)
      .replace('{min}', values.min)
      .replace('{count}', String(count))
      .replace('{unit}', unitsOf(count))
  const gap = (from: number, to: number) =>
    Math.max(1, Math.round(Math.abs(from - to) / tick))

  if (target !== null && state.placed) {
    if (isRight) {
      return fill('readRight', gap(state.marker, units.min))
    }
    return fill(
      state.marker < target ? 'readLeft' : 'readRightOf',
      gap(state.marker, target),
    )
  }
  if (state.zoom > 0) {
    return fill(target === null ? 'readZoom' : 'readZoomTarget')
  }
  if (target === null && state.placed) return fill('readFree')
  return fill('readStart')
}

/**
 * Everything the component draws, with the handlers bound to `update`.
 * Each handler reads the pointer from the event and never keeps it.
 */
export const buildNumberLine = (
  spec: Spec,
  state: NumberLineState,
  locale: Locale,
  update: Update,
): NumberLineView => {
  const units = unitsFor(spec)
  const targets = spec.targets ?? []
  const target =
    targets.length > 0
      ? toUnits(units, targets[state.mission % targets.length])
      : null
  const isRight =
    target !== null &&
    state.placed &&
    isCloseEnough(units, state.marker, target)
  const isDone = target === null ? state.zoom > 0 && state.placed : isRight
  const tick = tickSize(units, state.zoom)

  const placeFromEvent = (event: {
    clientX: number
    currentTarget: SVGSVGElement
  }) => {
    const box = event.currentTarget.getBoundingClientRect()
    if (box.width === 0) return
    const x = ((event.clientX - box.left) / box.width) * VIEW_WIDTH
    const ratio = (x - LINE_X0) / (LINE_X1 - LINE_X0)
    update((current) => placeMarker(units, current, ratio))
  }

  const restart = () =>
    update((current) => ({
      ...initialNumberLine(spec),
      mission: current.mission + 1,
    }))

  return {
    viewBox: `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`,
    ticks: buildTicks(spec, units, state, locale),
    markerX: lineX(units, state, state.marker),
    markerLabel: formatUnits(units, state.marker, locale),
    isRight,
    zoom: state.zoom,
    onPointerDown: (event) => {
      event.currentTarget.setPointerCapture(event.pointerId)
      placeFromEvent(event)
    },
    onPointerMove: (event) => {
      if (event.buttons === 0) return
      placeFromEvent(event)
    },
    onKeyDown: (event) => {
      const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 }
      const move = moves[event.key]
      if (move === undefined) return
      event.preventDefault()
      update((current) => nudgeMarker(units, current, move))
    },
    zoomStepper: {
      label: tx(NUMBER_LINE_TEXT.zoom, locale),
      display: `×${10 ** state.zoom}`,
      canDecrease: state.zoom > 0,
      canIncrease: state.zoom < MAX_ZOOM,
      onDecrease: () => update((current) => zoomOut(units, current)),
      onIncrease: () => update((current) => zoomIn(units, current)),
    },
    markerStepper: {
      label: tx(NUMBER_LINE_TEXT.marker, locale),
      display: formatUnits(units, state.marker, locale),
      canDecrease: state.marker > state.lo,
      canIncrease: state.marker < state.lo + windowLength(units, state.zoom),
      onDecrease: () => update((current) => nudgeMarker(units, current, -1)),
      onIncrease: () => update((current) => nudgeMarker(units, current, 1)),
    },
    mission: {
      text:
        target === null
          ? tx(NUMBER_LINE_TEXT.explore, locale)
          : tx(NUMBER_LINE_TEXT.place, locale).replace(
              '{target}',
              formatUnits(units, target, locale),
            ),
      doneText:
        target === null
          ? tx(NUMBER_LINE_TEXT.exploreDone, locale)
          : tx(NUMBER_LINE_TEXT.placeDone, locale).replace(
              '{target}',
              formatUnits(units, target, locale),
            ),
      isDone,
      nextLabel: tx(
        target === null ? NUMBER_LINE_TEXT.restart : NUMBER_LINE_TEXT.next,
        locale,
      ),
      onNext: restart,
    },
    stats: [
      {
        id: 'value',
        label: tx(NUMBER_LINE_TEXT.statValue, locale),
        value: formatUnits(units, state.marker, locale),
        tone: isRight ? 'good' : 'accent',
      },
      {
        id: 'tick',
        label: tx(NUMBER_LINE_TEXT.statTick, locale),
        value: formatUnits(units, tick, locale),
      },
      {
        id: 'zoom',
        label: tx(NUMBER_LINE_TEXT.statZoom, locale),
        value: `×${10 ** state.zoom}`,
      },
    ],
    reading: readingFor(units, state, locale, isRight, target),
  }
}
