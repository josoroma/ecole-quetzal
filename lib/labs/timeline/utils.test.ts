import { describe, expect, it } from 'vitest'

import {
  CHIP_GAP,
  CHIP_HEIGHT,
  LINE_PAD,
  LINE_WIDTH,
  PLACE_ROUNDS,
  ZOOMS,
} from '@/lib/labs/timeline/constants'
import type { TimelineState } from '@/lib/labs/timeline/types'
import {
  assignRows,
  bandLanes,
  buildTimeline,
  centuryBounds,
  centuryName,
  centuryOf,
  currentPick,
  formatSpan,
  formatYear,
  initialTimeline,
  layoutChips,
  maxZoom,
  niceStep,
  placeAt,
  placeSlots,
  questFor,
  questKinds,
  slotOfYear,
  tickYears,
  toRoman,
  trayOrder,
  wrapLabel,
  xOfYear,
  yearWindow,
  yearsBetween,
  zoomBy,
} from '@/lib/labs/timeline/utils'
import type { LabSpecOf } from '@/lib/labs/types'

/** No-break spaces read as plain ones, so expectations stay legible. */
const plain = (text: string) => text.split(String.fromCharCode(160)).join(' ')

const LONG: LabSpecOf<'timeline'> = {
  id: 'timeline',
  mode: 'explorer',
  start: -3500,
  end: 2026,
  events: [
    { year: -3300, end: 476, label: { fr: 'Antiquité', es: 'Antigüedad' } },
    { year: -52, label: { fr: 'Siège d’Alésia', es: 'Sitio de Alesia' } },
    { year: 476, end: 1492, label: { fr: 'Moyen Âge', es: 'Edad Media' } },
    { year: 800, label: 'Charlemagne' },
    { year: 1492, end: 1789, label: 'Temps modernes' },
    { year: 1789, label: { fr: 'Prise de la Bastille', es: 'La Bastilla' } },
    { year: 1789, end: 2026, label: 'Époque contemporaine' },
    { year: 1914, end: 1918, label: 'Première Guerre mondiale' },
    { year: 1939, end: 1945, label: 'Seconde Guerre mondiale' },
    { year: 1944, label: 'Droit de vote des femmes' },
    { year: 1957, label: 'Traité de Rome' },
    { year: 1958, label: 'Ve République' },
  ],
}

const SHORT: LabSpecOf<'timeline'> = {
  id: 'timeline',
  mode: 'placer',
  start: 1780,
  end: 1820,
  events: [
    { year: 1789, label: 'Prise de la Bastille' },
    { year: 1792, label: 'Première République' },
    { year: 1804, label: 'Napoléon empereur' },
    { year: 1815, label: 'Waterloo' },
  ],
}

const idle = () => {}

describe('years and centuries', () => {
  it('writes years before our era in both languages', () => {
    expect(plain(formatYear(-500, 'fr'))).toBe('500 av. J.-C.')
    expect(plain(formatYear(-500, 'es'))).toBe('500 a. C.')
    expect(formatYear(1789, 'fr')).toBe('1789')
    expect(plain(formatSpan({ year: -753, end: -509, label: 'x' }, 'fr'))).toBe(
      '753 – 509 av. J.-C.',
    )
    expect(plain(formatSpan({ year: -27, end: 476, label: 'x' }, 'es'))).toBe(
      '27 a. C. – 476',
    )
  })

  it('finds the century of a year, on both sides of the era', () => {
    expect(centuryOf(1789)).toBe(18)
    expect(centuryOf(1800)).toBe(18)
    expect(centuryOf(1801)).toBe(19)
    expect(centuryOf(-52)).toBe(-1)
    expect(centuryOf(-500)).toBe(-5)
    expect(centuryBounds(18)).toEqual([1701, 1800])
    expect(centuryBounds(-5)).toEqual([-500, -401])
    expect(toRoman(18)).toBe('XVIII')
    expect(toRoman(34)).toBe('XXXIV')
    expect(centuryName(18, 'fr')).toBe('XVIIIe siècle')
    expect(centuryName(1, 'fr')).toBe('Ier siècle')
    expect(plain(centuryName(-5, 'es'))).toBe('siglo V a. C.')
  })

  it('counts years across the era without a year zero', () => {
    expect(yearsBetween(1789, 1815)).toBe(26)
    expect(yearsBetween(-27, 476)).toBe(502)
    expect(yearsBetween(-753, -509)).toBe(244)
  })
})

describe('the scale', () => {
  it('picks round steps for decades and for millennia', () => {
    expect(niceStep(40, 6)).toBe(10)
    expect(niceStep(5526, 6)).toBe(1000)
    expect(tickYears({ from: -3500, to: 2026 }, 1000)).toEqual([
      -3000, -2000, -1000, 0, 1000, 2000,
    ])
    expect(tickYears({ from: 1780, to: 1820 }, 10)).toEqual([
      1780, 1790, 1800, 1810, 1820,
    ])
  })

  it('keeps the window inside the line at every zoom', () => {
    for (const [zoom, factor] of ZOOMS.entries())
      for (const center of [null, -9000, 0, 1789, 9000]) {
        const window = yearWindow(LONG.start, LONG.end, zoom, center)
        expect(window.from).toBeGreaterThanOrEqual(LONG.start)
        expect(window.to).toBeLessThanOrEqual(LONG.end)
        expect(window.to - window.from).toBeCloseTo(5526 / factor)
      }
    expect(maxZoom(1780, 1820)).toBe(2)
    expect(maxZoom(2000, 2015)).toBe(0)
  })

  it('maps the two ends of the window to the two ends of the axis', () => {
    const window = { from: -3500, to: 2026 }
    expect(xOfYear(-3500, window)).toBe(LINE_PAD)
    expect(xOfYear(2026, window)).toBe(LINE_WIDTH - LINE_PAD)
  })
})

describe('labels', () => {
  it('wraps a label on two lines at most', () => {
    expect(wrapLabel('Waterloo', 14)).toEqual(['Waterloo'])
    expect(wrapLabel('Première Guerre mondiale', 16)).toEqual([
      'Première Guerre',
      'mondiale',
    ])
    expect(wrapLabel('Prise de la Bastille', 14)).toEqual([
      'Prise de la',
      'Bastille',
    ])
    expect(wrapLabel('Un deux trois quatre cinq six sept', 10)).toEqual([
      'Un deux',
      'trois qua…',
    ])
  })

  it('staggers overlapping spans in rows', () => {
    const spans = [
      { left: 0, right: 50 },
      { left: 40, right: 90 },
      { left: 60, right: 100 },
      { left: 95, right: 120 },
    ]
    expect(assignRows(spans, 4)).toEqual([0, 1, 0, 1])
    expect(assignRows([], 4)).toEqual([])
  })

  it('never lets two labels of a row overlap, at any zoom, in both languages', () => {
    for (const spec of [LONG, SHORT])
      for (const locale of ['fr', 'es'] as const)
        for (const zoom of ZOOMS.keys())
          for (const center of [null, spec.start, 1789, spec.end]) {
            const window = yearWindow(spec.start, spec.end, zoom, center)
            const chips = layoutChips(spec.events, window, locale)
            for (const chip of chips) {
              expect(chip.left).toBeGreaterThanOrEqual(0)
              expect(chip.left + chip.width).toBeLessThanOrEqual(LINE_WIDTH)
              expect(chip.anchor).toBeGreaterThanOrEqual(chip.left)
              expect(chip.anchor).toBeLessThanOrEqual(chip.left + chip.width)
              for (const other of chips)
                if (other !== chip && other.row === chip.row)
                  expect(
                    chip.left + chip.width + CHIP_GAP <= other.left ||
                      other.left + other.width + CHIP_GAP <= chip.left,
                  ).toBe(true)
            }
          }
  })

  it('gives periods that overlap in time different lanes', () => {
    const lanes = bandLanes(LONG.events)
    expect(lanes.get(0)).toBe(0)
    expect(lanes.get(2)).toBe(0)
    expect(lanes.get(4)).toBe(0)
    expect(lanes.get(6)).toBe(0)
    expect(lanes.get(7)).toBe(1)
    expect(lanes.get(8)).toBe(1)
    expect(lanes.has(1)).toBe(false)
  })
})

describe('the explorer', () => {
  it('asks only the questions the events allow', () => {
    expect(questKinds(SHORT.events)).toEqual([
      'oldest',
      'latest',
      'after',
      'before',
      'century',
    ])
    expect(questKinds(LONG.events)).toContain('longest')
  })

  it('knows the answers of each question', () => {
    expect(questFor(LONG.events, 0)).toMatchObject({
      kind: 'oldest',
      answers: [0],
    })
    expect(questFor(LONG.events, 1)).toMatchObject({
      kind: 'latest',
      answers: [11],
    })
    expect(questFor(LONG.events, 5)).toMatchObject({
      kind: 'longest',
      answers: [0],
    })
    for (const mission of [2, 8, 14, 20]) {
      const quest = questFor(LONG.events, mission)
      const subject = LONG.events[quest.subject ?? 0]
      const later = LONG.events
        .map((event) => event.year)
        .filter((year) => year > subject.year)
      expect(quest.kind).toBe('after')
      for (const answer of quest.answers)
        expect(LONG.events[answer].year).toBe(Math.min(...later))
    }
    for (const mission of [4, 10, 16]) {
      const quest = questFor(LONG.events, mission)
      expect(quest.kind).toBe('century')
      expect(quest.answers.length).toBeGreaterThan(0)
      expect(questFor(LONG.events, mission)).toEqual(quest)
    }
  })

  it('draws every label, dot and band inside the viewBox', () => {
    for (const zoom of ZOOMS.keys()) {
      const view = buildTimeline(
        LONG,
        { ...initialTimeline(), zoom, center: 1900 },
        'fr',
        idle,
      )
      const [, , width, height] = view.viewBox.split(' ').map(Number)
      expect(width).toBe(LINE_WIDTH)
      expect(view.items.length).toBeGreaterThan(0)
      for (const item of view.items) {
        expect(item.chipY).toBeGreaterThanOrEqual(0)
        expect(item.chipY + CHIP_HEIGHT).toBeLessThanOrEqual(item.leaderBottom)
        expect(item.leaderBottom).toBeLessThan(height)
        if (item.band) {
          expect(item.band.x).toBeGreaterThanOrEqual(LINE_PAD)
          expect(item.band.x + item.band.width).toBeLessThanOrEqual(
            LINE_WIDTH - LINE_PAD + 3,
          )
        }
      }
      for (const tick of view.ticks) {
        expect(tick.x).toBeGreaterThanOrEqual(LINE_PAD)
        expect(tick.x).toBeLessThanOrEqual(LINE_WIDTH - LINE_PAD)
      }
      expect(view.map?.windowX).toBeGreaterThanOrEqual(LINE_PAD)
      expect(
        (view.map?.windowX ?? 0) + (view.map?.windowWidth ?? 0),
      ).toBeLessThanOrEqual(LINE_WIDTH - LINE_PAD + 0.001)
    }
  })

  it('ends the challenge on the right event and gives a direction otherwise', () => {
    const wrong = buildTimeline(
      LONG,
      { ...initialTimeline(), picked: 5 },
      'fr',
      idle,
    )
    expect(wrong.mission.isDone).toBe(false)
    expect(wrong.mission.text).toContain('vers la gauche')
    expect(wrong.panel?.title).toBe('Prise de la Bastille')
    const right = buildTimeline(
      LONG,
      { ...initialTimeline(), picked: 0 },
      'es',
      idle,
    )
    expect(right.mission.isDone).toBe(true)
    expect(right.mission.doneText).toContain('Antigüedad')
    expect(plain(right.stats[1].value)).toBe('3 775 años')
  })

  it('zooms in on the chosen event and never past the last level', () => {
    const state = { ...initialTimeline(), picked: 7 }
    const zoomed = zoomBy(LONG, state, 1)
    expect(zoomed.zoom).toBe(1)
    expect(zoomed.center).toBe(1916)
    const deep = { ...state, zoom: ZOOMS.length - 1 }
    expect(zoomBy(LONG, deep, 1).zoom).toBe(ZOOMS.length - 1)
    expect(zoomBy(LONG, state, -1).zoom).toBe(0)
  })
})

describe('the placing game', () => {
  it('cuts the line into parts that cover it with no gap', () => {
    for (const round of PLACE_ROUNDS)
      for (const spec of [LONG, SHORT]) {
        const slots = placeSlots(spec.start, spec.end, round.maxSlots)
        expect(slots[0].from).toBe(spec.start)
        expect(slots[slots.length - 1].to).toBe(spec.end)
        expect(slots.length).toBeLessThanOrEqual(round.maxSlots + 1)
        for (const [index, slot] of slots.entries()) {
          expect(slot.to).toBeGreaterThan(slot.from)
          if (index > 0) expect(slot.from).toBe(slots[index - 1].to)
        }
      }
    expect(placeSlots(1780, 1820, 5)).toEqual([
      { from: 1780, to: 1790 },
      { from: 1790, to: 1800 },
      { from: 1800, to: 1810 },
      { from: 1810, to: 1820 },
    ])
    expect(placeSlots(-100, 2000, 5)).toEqual([
      { from: -100, to: 500 },
      { from: 500, to: 1000 },
      { from: 1000, to: 1500 },
      { from: 1500, to: 2000 },
    ])
  })

  it('puts a year in its part; a graduation belongs to the part on its right', () => {
    const slots = placeSlots(1780, 1820, 5)
    expect(slotOfYear(slots, 1789)).toBe(0)
    expect(slotOfYear(slots, 1790)).toBe(1)
    expect(slotOfYear(slots, 1820)).toBe(3)
  })

  it('shuffles the tray out of date order, the same way every time', () => {
    const order = trayOrder(SHORT.events, 0)
    expect([...order].sort()).toEqual([0, 1, 2, 3])
    expect(order).not.toEqual([0, 1, 2, 3])
    expect(trayOrder(SHORT.events, 0)).toEqual(order)
  })

  it('places an event only in the right part', () => {
    const order = trayOrder(SHORT.events, 0)
    const start = initialTimeline()
    const first = currentPick(start, order)
    expect(first).toBe(order[0])
    const slots = placeSlots(SHORT.start, SHORT.end, PLACE_ROUNDS[0].maxSlots)
    const target = slotOfYear(slots, SHORT.events[order[0]].year)
    const missed = placeAt(SHORT, start, (target + 1) % slots.length)
    expect(missed.placed).toEqual([])
    expect(missed.missed).toBe((target + 1) % slots.length)
    const placed = placeAt(SHORT, missed, target)
    expect(placed.placed).toEqual([order[0]])
    expect(placed.missed).toBeNull()
  })

  it('is done when every event is on the line', () => {
    const play = (state: TimelineState): TimelineState => {
      const current = currentPick(state, trayOrder(SHORT.events, 0))
      if (current === null) return state
      const slots = placeSlots(SHORT.start, SHORT.end, PLACE_ROUNDS[0].maxSlots)
      return play(
        placeAt(SHORT, state, slotOfYear(slots, SHORT.events[current].year)),
      )
    }
    const before = buildTimeline(SHORT, initialTimeline(), 'fr', idle)
    expect(before.mission.isDone).toBe(false)
    expect(before.tray).toHaveLength(4)
    expect(before.items).toHaveLength(0)
    expect(before.slots).toHaveLength(4)
    const after = buildTimeline(SHORT, play(initialTimeline()), 'fr', idle)
    expect(after.mission.isDone).toBe(true)
    expect(after.tray).toHaveLength(0)
    expect(after.items).toHaveLength(4)
  })

  it('says which way to look after a miss', () => {
    const order = trayOrder(SHORT.events, 0)
    const event = SHORT.events[order[0]]
    const slots = placeSlots(SHORT.start, SHORT.end, PLACE_ROUNDS[0].maxSlots)
    const target = slotOfYear(slots, event.year)
    const missed = target === 0 ? 1 : target - 1
    const view = buildTimeline(
      SHORT,
      { ...initialTimeline(), missed },
      'fr',
      idle,
    )
    expect(view.mission.text).toContain(
      missed > target ? 'vers la gauche' : 'vers la droite',
    )
  })
})
