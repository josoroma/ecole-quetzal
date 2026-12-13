import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  CHART_HEIGHT,
  CHART_HOP_DEPTH,
  CHART_HOP_Y,
  CHART_PAD,
  CONVERTER_CHALLENGES,
  FACTOR_CHAR_WIDTH,
  MAX_DECIMAL_DIGITS,
  MAX_INTEGER_DIGITS,
  QUANTITY_CHARTS,
  SLOT_WIDTH,
  UNIT_CONVERTER_TEXT,
} from '@/lib/labs/unit-converter/constants'
import type {
  ChartCell,
  ChartLayout,
  ConverterQuantity,
  Measure,
  UnitConverterState,
  UnitConverterView,
} from '@/lib/labs/unit-converter/types'

const NBSP = String.fromCharCode(160)

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** Keeps what a measure may hold: digits, one comma, a bounded length. */
export const sanitizeMeasure = (raw: string) => {
  const [head, ...rest] = raw
    .replace(/\./g, ',')
    .replace(/[^0-9,]/g, '')
    .split(',')
  const whole = head.replace(/^0+(?=\d)/, '').slice(0, MAX_INTEGER_DIGITS)
  if (rest.length === 0) return whole
  return `${whole},${rest.join('').slice(0, MAX_DECIMAL_DIGITS)}`
}

/** "3,5" → 3 and 5; ",5" → 0 and 5; nothing typed → null. */
export const parseMeasure = (text: string): Measure | null => {
  const [head = '', tail = ''] = text.split(',')
  if (head === '' && tail === '') return null
  return { whole: head === '' ? '0' : head, decimals: tail }
}

/** Drops the zeros that say nothing: 0750 → 750 and 2,50 → 2,5. */
export const trimMeasure = ({ whole, decimals }: Measure): Measure => ({
  whole: whole.replace(/^0+(?=\d)/, ''),
  decimals: decimals.replace(/0+$/, ''),
})

export const sameMeasure = (left: Measure, right: Measure) => {
  const first = trimMeasure(left)
  const second = trimMeasure(right)
  return first.whole === second.whole && first.decimals === second.decimals
}

/**
 * Moves the comma `shift` places to the right (to the left when negative).
 * Works on the digits themselves, so 3,5 km gives exactly 3 500 m.
 */
export const convertMeasure = (
  { whole, decimals }: Measure,
  shift: number,
): Measure => {
  const point = whole.length + shift
  const padded = `${'0'.repeat(Math.max(0, 1 - point))}${whole}${decimals}`
  const start = Math.max(point, 1)
  const digits = padded.padEnd(start, '0')
  return trimMeasure({
    whole: digits.slice(0, start),
    decimals: digits.slice(start),
  })
}

/** "3 500", "0,75": a space between thousands and a decimal comma. */
export const formatMeasure = ({ whole, decimals }: Measure) => {
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, NBSP)
  return decimals === '' ? grouped : `${grouped},${decimals}`
}

/** 1 followed by that many zeros: "1 000". */
export const powerOfTen = (zeros: number) =>
  formatMeasure({ whole: `1${'0'.repeat(zeros)}`, decimals: '' })

/** The places of a chart: its unit columns, plus room on both sides for long numbers. */
export const chartLayout = (quantity: ConverterQuantity): ChartLayout => {
  const { units, digits } = QUANTITY_CHARTS[quantity]
  const left = MAX_INTEGER_DIGITS - digits
  const slots = left + units.length * digits + MAX_DECIMAL_DIGITS
  const slotWidth = SLOT_WIDTH[digits]
  return {
    units,
    digits,
    left,
    slots,
    slotWidth,
    width: CHART_PAD * 2 + slots * slotWidth,
  }
}

/** The place that holds the units digit of a measure written in `unit`. */
export const unitSlot = (layout: ChartLayout, unit: string) =>
  layout.left +
  Math.max(0, layout.units.indexOf(unit)) * layout.digits +
  layout.digits -
  1

export const slotX = (layout: ChartLayout, slot: number) =>
  CHART_PAD + slot * layout.slotWidth

/** The comma sits on the line that closes the place of the units digit. */
export const commaX = (layout: ChartLayout, slot: number) =>
  slotX(layout, slot + 1)

/**
 * The digits in their places: the units digit in `source`, then zeros added
 * up to `target` when the comma lands outside the typed digits.
 */
export const chartCells = (
  measure: Measure | null,
  source: number,
  target: number,
  slots: number,
): ChartCell[] => {
  const first = measure ? source - measure.whole.length + 1 : 0
  const last = measure ? source + measure.decimals.length : -1
  const digits = measure ? `${measure.whole}${measure.decimals}` : ''
  return Array.from({ length: slots }, (_unused, slot): ChartCell => {
    if (!measure) return { digit: '', kind: 'empty' }
    if (slot >= first && slot <= last)
      return { digit: digits[slot - first], kind: 'typed' }
    const isAdded =
      (slot >= target && slot < first) || (slot > last && slot <= target)
    return isAdded
      ? { digit: '0', kind: 'added' }
      : { digit: '', kind: 'empty' }
  })
}

/** The number the chart shows when the comma closes the place `target`. */
export const chartResult = (cells: ChartCell[], target: number): Measure =>
  trimMeasure({
    whole:
      cells
        .slice(0, target + 1)
        .map((cell) => cell.digit)
        .join('') || '0',
    decimals: cells
      .slice(target + 1)
      .map((cell) => cell.digit)
      .join(''),
  })

/** One small jump per place, from where the comma was to where it lands. */
export const hopsPath = (from: number, to: number, hop: number) => {
  const count = Math.round(Math.abs(to - from) / hop)
  const step = to > from ? hop : -hop
  const jumps = Array.from(
    { length: count },
    () => ` q ${step / 2} ${CHART_HOP_DEPTH} ${step} 0`,
  )
  return `M ${from} ${CHART_HOP_Y}${jumps.join('')}`
}

/** The arrowhead that points up at the comma's new place. */
export const hopsArrow = (x: number) =>
  `${x},${CHART_HOP_Y - 3} ${x - 4.5},${CHART_HOP_Y + 5} ${x + 4.5},${CHART_HOP_Y + 5}`

/** Keeps a centred label of that width inside the chart. */
export const clampLabel = (centre: number, width: number, chart: number) =>
  Math.min(Math.max(centre, width / 2 + 4), chart - width / 2 - 4)

export const initialUnitConverter = (
  spec: LabSpecOf<'unit-converter'>,
): UnitConverterState => {
  const { base } = QUANTITY_CHARTS[spec.quantity]
  return { mission: 0, text: '', from: base, to: base }
}

/**
 * Everything the conversion chart draws, for one quantity, one state and one
 * language, with the handlers bound to `update`.
 */
export const buildUnitConverter = (
  spec: LabSpecOf<'unit-converter'>,
  state: UnitConverterState,
  locale: Locale,
  update: (change: (current: UnitConverterState) => UnitConverterState) => void,
): UnitConverterView => {
  const text = (key: keyof typeof UNIT_CONVERTER_TEXT) =>
    tx(UNIT_CONVERTER_TEXT[key], locale)
  const layout = chartLayout(spec.quantity)
  const { units, base } = QUANTITY_CHARTS[spec.quantity]
  const challenges = CONVERTER_CHALLENGES[spec.quantity]
  const challenge = challenges[state.mission % challenges.length]

  const measure = parseMeasure(state.text)
  const source = unitSlot(layout, state.from)
  const target = unitSlot(layout, state.to)
  const shift = target - source
  const count = Math.abs(shift)
  const result = measure ? convertMeasure(measure, shift) : null
  const cells = chartCells(measure, source, target, layout.slots)
  const ranks = text(count === 1 ? 'rankOne' : 'rankMany')
  const operation = `${shift < 0 ? '÷' : '×'}${NBSP}${powerOfTen(count)}`

  const wanted = parseMeasure(challenge.value) ?? { whole: '0', decimals: '' }
  const wantedShift =
    unitSlot(layout, challenge.to) - unitSlot(layout, challenge.from)
  const hasValue = measure !== null && sameMeasure(measure, wanted)
  const hasFrom = state.from === challenge.from
  const hasTo = state.to === challenge.to
  const isDone = hasValue && hasFrom && hasTo
  const names = {
    value: formatMeasure(wanted),
    from: challenge.from,
    to: challenge.to,
    result: formatMeasure(convertMeasure(wanted, wantedShift)),
    factor: powerOfTen(Math.abs(wantedShift)),
  }
  const hint =
    measure === null
      ? ''
      : !hasValue
        ? fill(text('hintValue'), names)
        : !hasFrom
          ? fill(text('hintFrom'), names)
          : !hasTo
            ? fill(text('hintTo'), names)
            : ''
  const story = challenge.story ? tx(challenge.story, locale) : ''

  const moved = {
    from: state.from,
    to: state.to,
    count,
    ranks,
    factor: powerOfTen(count),
    thousand: powerOfTen(3),
  }
  const explanation =
    measure === null
      ? text('readEmpty')
      : shift === 0
        ? fill(text('readSame'), moved)
        : fill(text(shift > 0 ? 'readSmaller' : 'readBigger'), moved)
  const note = cells.some((cell) => cell.kind === 'added')
    ? text('readZeros')
    : spec.quantity === 'aire'
      ? text('noteArea')
      : spec.quantity === 'masse'
        ? fill(text('noteMass'), moved)
        : ''

  const stats: StatItem[] = [
    {
      id: 'start',
      label: text('start'),
      value: measure ? `${formatMeasure(measure)}${NBSP}${state.from}` : '—',
    },
    {
      id: 'result',
      label: text('result'),
      value: result ? `${formatMeasure(result)}${NBSP}${state.to}` : '—',
      tone: 'accent',
    },
    {
      id: 'operation',
      label: text('operation'),
      value: measure ? operation : '—',
    },
    {
      id: 'shift',
      label: text('shift'),
      value: `${count}${NBSP}${ranks}`,
      hint: text(shift > 0 ? 'right' : shift < 0 ? 'left' : 'still'),
    },
  ]

  const slots = cells.map((cell, slot) => ({
    ...cell,
    key: `s${slot}`,
    x: slotX(layout, slot),
    centre: slotX(layout, slot) + layout.slotWidth / 2,
    width: layout.slotWidth,
    isOverflow:
      slot < layout.left || slot >= layout.left + units.length * layout.digits,
  }))
  const middle = (commaX(layout, source) + commaX(layout, target)) / 2
  const hasMoved = measure !== null && shift !== 0

  return {
    chart: {
      viewBox: `0 0 ${layout.width} ${CHART_HEIGHT}`,
      slots,
      digits: slots.filter((slot) => slot.kind !== 'empty'),
      columns: units.map((unit, index) => ({
        key: unit,
        unit,
        x: slotX(layout, layout.left + index * layout.digits),
        centre:
          slotX(layout, layout.left + index * layout.digits) +
          (layout.digits * layout.slotWidth) / 2,
        width: layout.digits * layout.slotWidth,
        state:
          unit === state.to
            ? 'target'
            : unit === state.from
              ? 'source'
              : 'idle',
        label: fill(text('column'), { unit }),
        onPick: () => update((current) => ({ ...current, to: unit })),
      })),
      comma: result
        ? { x: commaX(layout, target), isWritten: result.decimals !== '' }
        : null,
      ghostX: hasMoved ? commaX(layout, source) : null,
      hops: hasMoved
        ? {
            path: hopsPath(
              commaX(layout, source),
              commaX(layout, target),
              layout.slotWidth,
            ),
            arrow: hopsArrow(commaX(layout, target)),
          }
        : null,
      factor: hasMoved
        ? {
            x: clampLabel(
              middle,
              operation.length * FACTOR_CHAR_WIDTH,
              layout.width,
            ),
            text: operation,
          }
        : null,
    },
    input: {
      label: text('measure'),
      placeholder: text('placeholder'),
      value: state.text,
      onChange: (event) => {
        const typed = sanitizeMeasure(event.target.value)
        update((current) => ({ ...current, text: typed }))
      },
    },
    from: {
      label: text('from'),
      options: units.map((unit) => ({ value: unit, label: unit })),
      value: state.from,
      onChange: (next) =>
        update((current) => ({
          ...current,
          from: pickedValue(next, current.from, units),
        })),
    },
    to: {
      label: text('to'),
      options: units.map((unit) => ({ value: unit, label: unit })),
      value: state.to,
      onChange: (next) =>
        update((current) => ({
          ...current,
          to: pickedValue(next, current.to, units),
        })),
    },
    mission: {
      text: [story, fill(text('convert'), names), hint]
        .filter((part) => part !== '')
        .join(' '),
      doneText: `${fill(text('done'), names)} ${fill(
        text(wantedShift > 0 ? 'doneSmaller' : 'doneBigger'),
        names,
      )}`,
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () =>
        update((current) => ({
          mission: current.mission + 1,
          text: '',
          from: base,
          to: base,
        })),
    },
    stats,
    reading: note === '' ? explanation : `${explanation} ${note}`,
  }
}
