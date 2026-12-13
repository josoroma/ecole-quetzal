import { describe, expect, it } from 'vitest'

import {
  BULB_SPOTS,
  CIRCUIT_HEIGHT,
  CIRCUIT_WIDTH,
  GAP_SPOT,
  PAIR_MISSIONS,
  PLUG_SPOT,
  SIMPLE_MISSIONS,
  SWITCH_SPOT,
  TEST_OBJECTS,
} from '@/lib/labs/circuit/constants'
import type { CircuitState } from '@/lib/labs/circuit/types'
import {
  buildCircuit,
  bulbGlows,
  circuitAt,
  closedLoops,
  gapView,
  guessObject,
  initialCircuit,
  isLoopClosed,
  isPairGoalMet,
  isSimpleGoalMet,
  pairFlows,
  pairHint,
  simpleFlows,
  simpleHint,
  toggleBulb,
} from '@/lib/labs/circuit/utils'

const noUpdate = () => {}

describe('one bulb', () => {
  it('lights only when the loop is closed everywhere', () => {
    expect(isLoopClosed({ isClosed: true, isPlugged: true })).toBe(true)
    expect(isLoopClosed({ isClosed: false, isPlugged: true })).toBe(false)
    expect(isLoopClosed({ isClosed: true, isPlugged: false })).toBe(false)
    expect(simpleFlows(false, false)).toEqual([])
    expect(simpleFlows(true, false)).toHaveLength(1)
  })

  it('runs the current the other way when the battery is turned round', () => {
    expect(simpleFlows(true, true)).not.toEqual(simpleFlows(true, false))
  })

  it('starts every challenge unsolved and can solve each one', () => {
    SIMPLE_MISSIONS.forEach((mission, index) => {
      const start = circuitAt(index, [])
      expect(isSimpleGoalMet(mission.goal, start)).toBe(false)
    })
    expect(
      isSimpleGoalMet('lit', {
        isClosed: true,
        isPlugged: true,
        isFlipped: false,
      }),
    ).toBe(true)
    expect(
      isSimpleGoalMet('off-closed', {
        isClosed: true,
        isPlugged: false,
        isFlipped: false,
      }),
    ).toBe(true)
    expect(
      isSimpleGoalMet('flipped', {
        isClosed: true,
        isPlugged: true,
        isFlipped: true,
      }),
    ).toBe(true)
  })

  it('points at the place where the loop is open', () => {
    expect(simpleHint('lit', { isClosed: false, isPlugged: false })).toBe(
      'hintSwitch',
    )
    expect(simpleHint('lit', { isClosed: true, isPlugged: false })).toBe(
      'hintPlug',
    )
    expect(simpleHint('off-closed', { isClosed: false, isPlugged: true })).toBe(
      'hintReclose',
    )
  })

  it('closes the switch through the view-model', () => {
    let state: CircuitState = initialCircuit()
    const update = (change: (current: CircuitState) => CircuitState) => {
      state = change(state)
    }
    const before = buildCircuit(
      { id: 'circuit', mode: 'simple' },
      state,
      'fr',
      update,
    )
    expect(before.mission.isDone).toBe(false)
    expect(before.board.flows).toHaveLength(0)
    before.board.toggle?.onToggle()
    const after = buildCircuit(
      { id: 'circuit', mode: 'simple' },
      state,
      'fr',
      update,
    )
    expect(after.mission.isDone).toBe(true)
    expect(after.board.flows).toHaveLength(1)
    expect(after.board.bulbs[0].glow).toBe('full')
  })
})

describe('conductors and insulators', () => {
  it('classes metals and graphite as conductors', () => {
    const conductors = TEST_OBJECTS.filter((item) => item.isConductor).map(
      (item) => item.id,
    )
    expect(conductors).toEqual(['cle', 'piece', 'aluminium', 'mine'])
  })

  it('keeps the bulb dark until an object that conducts is in the gap', () => {
    const spec = { id: 'circuit', mode: 'conducteurs' } as const
    const waiting = buildCircuit(spec, circuitAt(0, []), 'fr', noUpdate)
    expect(waiting.board.bulbs[0].glow).toBe('off')
    const key = buildCircuit(
      spec,
      guessObject(circuitAt(0, []), 'isolant'),
      'fr',
      noUpdate,
    )
    expect(key.board.bulbs[0].glow).toBe('full')
    expect(key.mission.isDone).toBe(false)
    const ruler = buildCircuit(
      spec,
      guessObject(circuitAt(1, []), 'isolant'),
      'es',
      noUpdate,
    )
    expect(ruler.board.bulbs[0].glow).toBe('off')
    expect(ruler.mission.isDone).toBe(true)
  })

  it('remembers an object classed right, once', () => {
    const once = guessObject(circuitAt(6, []), 'conducteur')
    expect(once.found).toEqual(['mine'])
    expect(guessObject(once, 'conducteur').found).toEqual(['mine'])
    expect(guessObject(circuitAt(6, []), 'isolant').found).toEqual([])
  })

  it('grips each object with the two clips, inside the drawing', () => {
    TEST_OBJECTS.forEach((object) => {
      const placed = gapView(object, true)
      expect(placed.rightTip - placed.leftTip).toBe(object.halfWidth * 2)
      expect(placed.y).toBe(GAP_SPOT.y)
      const waiting = gapView(object, false)
      expect(waiting.rightTip).toBeGreaterThan(waiting.leftTip)
      expect(waiting.y).toBeLessThan(GAP_SPOT.y)
    })
  })
})

describe('two bulbs', () => {
  it('dims both bulbs in series and puts both out when one is unscrewed', () => {
    expect(bulbGlows('serie', [false, false])).toEqual(['dim', 'dim'])
    expect(bulbGlows('serie', [true, false])).toEqual(['off', 'off'])
    expect(closedLoops('serie', [true, false])).toBe(0)
    expect(pairFlows('serie', [false, true])).toEqual([])
  })

  it('keeps the other bulb fully lit in parallel', () => {
    expect(bulbGlows('derivation', [false, false])).toEqual(['full', 'full'])
    expect(bulbGlows('derivation', [true, false])).toEqual(['off', 'full'])
    expect(closedLoops('derivation', [true, false])).toBe(1)
    expect(pairFlows('derivation', [true, false])).toHaveLength(3)
    expect(pairFlows('derivation', [true, true])).toEqual([])
  })

  it('starts every challenge unsolved, with a way to solve it', () => {
    const boards = (['serie', 'derivation'] as const).flatMap((layout) =>
      [
        [false, false],
        [true, false],
        [false, true],
        [true, true],
      ].map((isOut) => ({ layout, isOut })),
    )
    PAIR_MISSIONS.forEach((mission) => {
      expect(isPairGoalMet(mission.goal, mission.start, [false, false])).toBe(
        false,
      )
      expect(
        boards.some((board) =>
          isPairGoalMet(mission.goal, board.layout, board.isOut),
        ),
      ).toBe(true)
    })
  })

  it('says why a single lit bulb is out of reach in series', () => {
    expect(pairHint({ lit: 1, out: 1 }, 'serie', [true, false])).toBe(
      'hintSerieDark',
    )
    expect(pairHint({ lit: 0, out: 1 }, 'derivation', [false, true])).toBe(
      'hintDerivationLit',
    )
    expect(pairHint({ lit: 1, out: 1 }, 'derivation', [true, true])).toBe(
      'hintBothOut',
    )
  })

  it('unscrews one bulb at a time', () => {
    const state = toggleBulb(circuitAt(0, []), 1)
    expect(state.isOut).toEqual([false, true])
    expect(toggleBulb(state, 1).isOut).toEqual([false, false])
  })
})

describe('geometry', () => {
  it('keeps every handle inside the drawing', () => {
    const points = [
      SWITCH_SPOT.hinge,
      SWITCH_SPOT.contact,
      SWITCH_SPOT.open,
      PLUG_SPOT.from,
      PLUG_SPOT.socket,
      PLUG_SPOT.plugged,
      PLUG_SPOT.loose,
      ...BULB_SPOTS.single,
      ...BULB_SPOTS.serie,
      ...BULB_SPOTS.derivation,
    ]
    points.forEach((point) => {
      expect(point.x).toBeGreaterThan(0)
      expect(point.x).toBeLessThan(CIRCUIT_WIDTH)
      expect(point.y).toBeGreaterThan(0)
      expect(point.y).toBeLessThan(CIRCUIT_HEIGHT)
    })
  })

  it('leaves room above each bulb for its halo, even unscrewed', () => {
    const spots = [
      ...BULB_SPOTS.single,
      ...BULB_SPOTS.serie,
      ...BULB_SPOTS.derivation,
    ]
    spots.forEach((spot) => expect(spot.y - 60).toBeGreaterThan(0))
  })

  it('gives the switch lever the same length open and closed', () => {
    const closed = SWITCH_SPOT.contact.x - SWITCH_SPOT.hinge.x
    const open = Math.hypot(
      SWITCH_SPOT.open.x - SWITCH_SPOT.hinge.x,
      SWITCH_SPOT.open.y - SWITCH_SPOT.hinge.y,
    )
    expect(Math.abs(open - closed)).toBeLessThan(1)
  })
})
