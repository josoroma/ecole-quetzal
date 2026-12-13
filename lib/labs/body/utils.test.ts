import { describe, expect, it } from 'vitest'

import {
  BODY_HEIGHT,
  BODY_MATCH_ORDER,
  BODY_ORGANS,
  BODY_PULSE_MAX,
  BODY_PULSE_SECONDS,
  BODY_ROUTES,
  BODY_TOUR,
  BODY_WIDTH,
} from '@/lib/labs/body/constants'
import type { BodyState, BodySystem } from '@/lib/labs/body/types'
import {
  advanceTour,
  buildBody,
  confirmPulse,
  initialBody,
  initialPulse,
  insetFor,
  insetView,
  insideDrawing,
  jumpTour,
  labelChoices,
  labelOrder,
  labelTarget,
  labelView,
  markerView,
  matchTarget,
  nextPulse,
  organById,
  pickLabelChip,
  pickLabelOrgan,
  pickMatchOrgan,
  routeSlice,
  setPulseCount,
  startPulse,
  switchActivity,
  tickPulse,
  trailPath,
  wrapLabel,
} from '@/lib/labs/body/utils'

const SYSTEMS: BodySystem[] = ['digestion', 'respiration', 'circulation']

describe('data', () => {
  it('has tour stops, match ids and focus ids that exist', () => {
    SYSTEMS.forEach((system) => {
      const ids = BODY_ORGANS[system].map((organ) => organ.id)
      BODY_TOUR[system].forEach((step) => {
        expect(step.stop).toBeLessThan(BODY_ROUTES[system].length)
        step.focus.forEach((id) => expect(ids).toContain(id))
      })
      BODY_MATCH_ORDER[system].forEach((id) => expect(ids).toContain(id))
      expect(new Set(BODY_MATCH_ORDER[system]).size).toBe(ids.length)
    })
  })

  it('keeps the road and the pins inside the drawing', () => {
    SYSTEMS.forEach((system) => {
      BODY_ROUTES[system].forEach((point) =>
        expect(insideDrawing(point)).toBe(true),
      )
      BODY_ORGANS[system].forEach((organ) =>
        expect(insideDrawing(organ.pin)).toBe(true),
      )
    })
  })
})

describe('labels', () => {
  it('wraps long names and keeps every label inside the drawing', () => {
    expect(wrapLabel('intestin grêle', 11)).toEqual(['intestin', 'grêle'])
    SYSTEMS.forEach((system) =>
      BODY_ORGANS[system].forEach((organ) =>
        (['fr', 'es'] as const).forEach((locale) => {
          const view = labelView(organ, organ.label[locale], 'plain')
          view.lines.forEach((line) => {
            expect(line.y).toBeGreaterThan(8)
            expect(line.y).toBeLessThan(BODY_HEIGHT)
            const width = line.text.length * 7.2
            const left = view.anchor === 'start' ? view.x : view.x - width
            expect(left).toBeGreaterThanOrEqual(0)
            expect(left + width).toBeLessThanOrEqual(BODY_WIDTH)
          })
        }),
      ),
    )
  })
})

describe('marker', () => {
  it('walks forward and back along the road', () => {
    const forward = routeSlice('digestion', 0, 3)
    expect(routeSlice('digestion', 3, 0)).toEqual([...forward].reverse())
    const marker = markerView('digestion', 0, 0, 1, 2, 'fill-sun')
    expect(marker.times[0]).toBe(0)
    expect(marker.times[marker.times.length - 1]).toBe(1)
    expect(marker.xs).toHaveLength(marker.ys.length)
    expect(marker.duration).toBeGreaterThanOrEqual(0.45)
  })

  it('still gives two keyframes when the marker does not move', () => {
    expect(markerView('circulation', 0, 0, 0, 0, 'x').xs).toHaveLength(2)
    expect(trailPath('digestion', 0)).toBeNull()
    expect(trailPath('digestion', 2)).toMatch(/^M /)
  })

  it('builds magnifiers that fit in the drawing', () => {
    const spec = insetFor('respiration', 4)
    expect(spec).not.toBeNull()
    expect(insetFor('respiration', 3)).toBeNull()
    expect(insetFor('circulation', 4)).toBeNull()
    const inset = insetView(spec!, (value) => value.fr)
    expect(inset.center.x - inset.radius).toBeGreaterThanOrEqual(0)
    expect(inset.center.x + inset.radius).toBeLessThanOrEqual(BODY_WIDTH)
    expect(inset.center.y + inset.radius).toBeLessThanOrEqual(BODY_HEIGHT)
    expect(inset.dots.length).toBeGreaterThan(0)
  })
})

describe('tour', () => {
  it('moves one step at a time and remembers where it came from', () => {
    const total = BODY_TOUR.digestion.length
    const next = advanceTour(initialBody(), total)
    expect(next).toMatchObject({ step: 1, from: 0 })
    let state: BodyState = initialBody()
    for (let index = 0; index < total + 3; index += 1) {
      state = advanceTour(state, total)
    }
    expect(state.step).toBe(total - 1)
  })

  it('jumps to the first step that shows an organ', () => {
    const state = jumpTour(initialBody(), 'digestion', 'estomac')
    expect(state.step).toBe(2)
  })
})

describe('label challenge', () => {
  it('asks every organ once, in an order that depends on the round', () => {
    const first = labelOrder('digestion', 0)
    expect([...first].sort()).toEqual(
      BODY_ORGANS.digestion.map((organ) => organ.id).sort(),
    )
    expect(labelOrder('digestion', 0)).toEqual(first)
  })

  it('counts a right touch and flags a wrong one', () => {
    const start = initialBody()
    const target = labelTarget('digestion', start)
    expect(target).not.toBeNull()
    const wrongId = labelOrder('digestion', 0)[1]
    expect(pickLabelOrgan(start, 'digestion', wrongId).wrong).toBe(wrongId)
    expect(pickLabelOrgan(start, 'digestion', target!.id)).toMatchObject({
      placed: 1,
      wrong: null,
    })
  })

  it('accepts the shared name of the two arteries', () => {
    const state: BodyState = { ...initialBody(), round: 1 }
    const target = labelTarget('circulation', state)!
    expect(pickLabelChip(state, 'circulation', target.label.fr).placed).toBe(1)
    expect(pickLabelChip(state, 'circulation', 'rectum').wrong).toBe('rectum')
    const names = labelChoices('circulation', 1).map((organ) => organ.label.fr)
    expect(new Set(names).size).toBe(names.length)
  })

  it('finishes after the last organ', () => {
    let state: BodyState = initialBody()
    BODY_ORGANS.respiration.forEach(() => {
      const target = labelTarget('respiration', state)!
      state = pickLabelOrgan(state, 'respiration', target.id)
    })
    expect(labelTarget('respiration', state)).toBeNull()
  })
})

describe('match challenge', () => {
  it('solves on the right organ only', () => {
    const target = matchTarget('respiration', 0)!
    const state = initialBody()
    expect(pickMatchOrgan(state, 'respiration', 'nez').isSolved).toBe(false)
    expect(pickMatchOrgan(state, 'respiration', target.id).isSolved).toBe(true)
    expect(organById('respiration', target.id)).toBeDefined()
  })
})

describe('pulse', () => {
  it('counts fifteen seconds down, then asks for the count', () => {
    let pulse = startPulse(initialPulse())
    for (let second = 0; second < BODY_PULSE_SECONDS - 1; second += 1) {
      pulse = tickPulse(pulse)
    }
    expect(pulse.phase).toBe('counting')
    pulse = tickPulse(pulse)
    expect(pulse).toMatchObject({ phase: 'entering', secondsLeft: 0 })
    expect(tickPulse(pulse)).toBe(pulse)
  })

  it('multiplies by four and keeps the count in range', () => {
    expect(setPulseCount(initialPulse(), 500).count).toBe(BODY_PULSE_MAX)
    const done = confirmPulse(setPulseCount(initialPulse(), 18))
    expect(done).toMatchObject({ phase: 'done', rest: 72 })
    const effort = nextPulse(done)
    expect(effort).toMatchObject({ measure: 'effort', phase: 'ready' })
    expect(confirmPulse(setPulseCount(effort, 30)).effort).toBe(120)
    expect(nextPulse(confirmPulse(effort)).rest).toBeNull()
  })
})

describe('buildBody', () => {
  it('builds a view for every system and activity in both languages', () => {
    SYSTEMS.forEach((system) =>
      (['fr', 'es'] as const).forEach((locale) =>
        (['tour', 'label', 'match', 'pulse'] as const).forEach((activity) => {
          const state = switchActivity(initialBody(), activity)
          const view = buildBody(
            { id: 'body', system },
            state,
            locale,
            () => {},
          )
          expect(view.figure.organs).toHaveLength(BODY_ORGANS[system].length)
          expect(view.mission.text).not.toMatch(/\{/)
          expect(view.activities.options.length).toBeGreaterThanOrEqual(3)
        }),
      ),
    )
  })

  it('shows the pulse only for the heart', () => {
    const state = switchActivity(initialBody(), 'pulse')
    const view = buildBody(
      { id: 'body', system: 'digestion' },
      state,
      'fr',
      () => {},
    )
    expect(view.pulse).toBeNull()
    const heart = buildBody(
      { id: 'body', system: 'circulation' },
      state,
      'fr',
      () => {},
    )
    expect(heart.pulse?.phase).toBe('ready')
    expect(heart.figure.spot).not.toBeNull()
  })

  it('offers name chips in the second label round only', () => {
    const find = buildBody(
      { id: 'body', system: 'digestion' },
      switchActivity(initialBody(), 'label'),
      'fr',
      () => {},
    )
    expect(find.chips).toHaveLength(0)
    const round: BodyState = {
      ...switchActivity(initialBody(), 'label'),
      round: 1,
    }
    const name = buildBody(
      { id: 'body', system: 'digestion' },
      round,
      'fr',
      () => {},
    )
    expect(name.chips).toHaveLength(BODY_ORGANS.digestion.length)
  })
})
