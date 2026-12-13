import { describe, expect, it } from 'vitest'

import {
  ANGLE_SIZE,
  ANGLE_VERTEX,
  ARM_LENGTH,
  ESTIMATE_TARGETS,
  EXPLORER_TARGETS,
  KNOB_DISTANCE,
} from '@/lib/labs/angle-explorer/constants'
import type { AngleExplorerState } from '@/lib/labs/angle-explorer/types'
import {
  angleFromPoint,
  angleName,
  arcPath,
  armPoint,
  awayFrom,
  buildAngleExplorer,
  distanceToSegment,
  initialAngleExplorer,
  isOnArm,
  meetsTarget,
  nextAngleMission,
  protractorLabels,
  protractorTicks,
  sectorPath,
  snapToMagnet,
  toViewBoxPoint,
} from '@/lib/labs/angle-explorer/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const EXPLORER: LabSpecOf<'angle-explorer'> = {
  id: 'angle-explorer',
  mode: 'explorer',
}
const ESTIMER: LabSpecOf<'angle-explorer'> = {
  id: 'angle-explorer',
  mode: 'estimer',
}

/** A lab without React: the state lives here and the view is rebuilt on demand. */
const play = (spec: LabSpecOf<'angle-explorer'>) => {
  let state = initialAngleExplorer(spec)
  const update = (
    change: (current: AngleExplorerState) => AngleExplorerState,
  ) => {
    state = change(state)
  }
  return {
    view: (locale: 'fr' | 'es' = 'fr') =>
      buildAngleExplorer(spec, state, locale, update),
    state: () => state,
    set: (patch: Partial<AngleExplorerState>) => {
      state = { ...state, ...patch }
    },
  }
}

const isInside = (x: number, y: number) =>
  x >= 0 && x <= ANGLE_SIZE.width && y >= 0 && y <= ANGLE_SIZE.height

describe('angle geometry', () => {
  it('turns a pointer position into viewBox coordinates', () => {
    const box = { left: 20, top: 100, width: 180, height: 118 }
    expect(toViewBoxPoint({ x: 20, y: 100 }, box, ANGLE_SIZE)).toEqual({
      x: 0,
      y: 0,
    })
    expect(toViewBoxPoint({ x: 110, y: 159 }, box, ANGLE_SIZE)).toEqual({
      x: 180,
      y: 118,
    })
    // A box taller than the drawing: the drawing is centred, 100 px lower.
    const tall = { left: 0, top: 0, width: 360, height: 436 }
    expect(toViewBoxPoint({ x: 90, y: 150 }, tall, ANGLE_SIZE)).toEqual({
      x: 90,
      y: 50,
    })
  })

  it('reads the angle of the arm that points at a finger', () => {
    const { x, y } = ANGLE_VERTEX
    expect(angleFromPoint({ x: x + 80, y })).toBe(0)
    expect(angleFromPoint({ x, y: y - 80 })).toBe(90)
    expect(angleFromPoint({ x: x - 80, y })).toBe(180)
    expect(angleFromPoint({ x: x + 50, y: y - 50 })).toBe(45)
    expect(angleFromPoint({ x: x - 50, y: y - 50 })).toBe(135)
    // Below the fixed arm the moving arm stops on the nearest side.
    expect(angleFromPoint({ x: x + 60, y: y + 30 })).toBe(0)
    expect(angleFromPoint({ x: x - 60, y: y + 30 })).toBe(180)
  })

  it('puts the arm back where a finger at that angle would be', () => {
    for (const degrees of [0, 17, 45, 90, 121, 180])
      expect(angleFromPoint(armPoint(degrees, ARM_LENGTH))).toBe(degrees)
  })

  it('sticks to the landmarks only when close', () => {
    expect(snapToMagnet(88)).toBe(90)
    expect(snapToMagnet(92)).toBe(90)
    expect(snapToMagnet(87)).toBe(87)
    expect(snapToMagnet(1)).toBe(0)
    expect(snapToMagnet(179)).toBe(180)
  })

  it('names the five kinds of angle', () => {
    expect(angleName(0)).toBe('nul')
    expect(angleName(1)).toBe('aigu')
    expect(angleName(89)).toBe('aigu')
    expect(angleName(90)).toBe('droit')
    expect(angleName(91)).toBe('obtus')
    expect(angleName(179)).toBe('obtus')
    expect(angleName(180)).toBe('plat')
  })

  it('keeps the arm, its grip and the protractor inside the viewBox', () => {
    for (let degrees = 0; degrees <= 180; degrees += 1) {
      const tip = armPoint(degrees, ARM_LENGTH)
      const knob = armPoint(degrees, KNOB_DISTANCE)
      expect(isInside(tip.x, tip.y)).toBe(true)
      expect(isInside(knob.x, knob.y)).toBe(true)
      expect(sectorPath(degrees)).not.toContain('NaN')
      expect(arcPath(degrees)).not.toContain('NaN')
    }
    const ticks = protractorTicks()
    expect(ticks).toHaveLength(37)
    for (const tick of ticks) {
      expect(isInside(tick.x1, tick.y1)).toBe(true)
      expect(isInside(tick.x2, tick.y2)).toBe(true)
    }
    const labels = protractorLabels()
    expect(labels.map((label) => label.text)).toEqual([
      '0',
      '30',
      '60',
      '90',
      '120',
      '150',
      '180',
    ])
    // Half a label is about 10 wide and 6 high.
    for (const label of labels) {
      expect(isInside(label.x - 10, label.y - 6)).toBe(true)
      expect(isInside(label.x + 10, label.y + 6)).toBe(true)
    }
  })

  it('measures how far a finger is from the arm', () => {
    expect(
      distanceToSegment({ x: 5, y: 3 }, { x: 0, y: 0 }, { x: 10, y: 0 }),
    ).toBe(3)
    expect(
      distanceToSegment({ x: 14, y: 3 }, { x: 0, y: 0 }, { x: 10, y: 0 }),
    ).toBe(5)
    expect(isOnArm(armPoint(40, KNOB_DISTANCE), 40)).toBe(true)
    expect(isOnArm(armPoint(120, KNOB_DISTANCE), 40)).toBe(false)
    expect(isOnArm(ANGLE_VERTEX, 40)).toBe(false)
  })
})

describe('explorer mode', () => {
  it('starts every challenge of the list undone', () => {
    let state = initialAngleExplorer(EXPLORER)
    for (let step = 0; step < EXPLORER_TARGETS.length * 2; step += 1) {
      const target = EXPLORER_TARGETS[state.mission % EXPLORER_TARGETS.length]
      expect(meetsTarget(target, state.degrees)).toBe(false)
      // The pupil meets the target, then asks for the next one.
      const degrees =
        target.kind === 'measure'
          ? target.degrees
          : { nul: 0, aigu: 40, droit: 90, obtus: 140, plat: 180 }[target.name]
      state = nextAngleMission('explorer', { ...state, degrees })
    }
  })

  it('moves the arm away when it already shows the next challenge', () => {
    expect(awayFrom({ kind: 'name', name: 'obtus' }, 120)).toBe(50)
    expect(awayFrom({ kind: 'name', name: 'aigu' }, 50)).toBe(130)
    expect(awayFrom({ kind: 'measure', degrees: 50 }, 50)).toBe(130)
    expect(awayFrom({ kind: 'name', name: 'aigu' }, 120)).toBe(120)
  })

  it('follows the finger once the arm is held', () => {
    const lab = play(EXPLORER)
    const { x, y } = ANGLE_VERTEX
    // A touch far from the arm does not start a drag.
    expect(lab.view().drag.onGrab({ x: x + 100, y: y - 5 })).toBe(false)
    lab.view().drag.onMove({ x: x + 50, y: y - 50 })
    expect(lab.state().degrees).toBe(130)

    expect(lab.view().drag.onGrab(armPoint(130, KNOB_DISTANCE))).toBe(true)
    expect(lab.state().isGrabbed).toBe(true)
    lab.view().drag.onMove({ x: x + 50, y: y - 50 })
    expect(lab.state().degrees).toBe(45)
    expect(lab.view().mission.isDone).toBe(true)
    expect(lab.view().mission.doneText).toContain('45°')
    // Close to a right angle, the arm sticks to 90°.
    lab.view().drag.onMove(armPoint(89, ARM_LENGTH))
    expect(lab.state().degrees).toBe(90)
    expect(lab.view().rightMark).not.toBeNull()
    lab.view().drag.onRelease()
    expect(lab.state().isGrabbed).toBe(false)
  })

  it('stops the buttons at 0° and 180° and lets them leave 90°', () => {
    const lab = play(EXPLORER)
    lab.set({ degrees: 175 })
    lab.view().steppers[1].onIncrease()
    expect(lab.state().degrees).toBe(180)
    expect(lab.view().steppers[0].canIncrease).toBe(false)
    lab.set({ degrees: 90 })
    lab.view().steppers[0].onIncrease()
    expect(lab.state().degrees).toBe(91)
    lab.set({ degrees: 4 })
    lab.view().steppers[1].onDecrease()
    expect(lab.state().degrees).toBe(0)
    expect(lab.view().steppers[0].canDecrease).toBe(false)
  })

  it('suggests the buttons when a measure is a few degrees away', () => {
    const lab = play(EXPLORER)
    lab.set({ mission: 4, degrees: 57 })
    expect(lab.view().mission.text).toContain('3°')
    lab.set({ degrees: 60 })
    expect(lab.view().mission.isDone).toBe(true)
    expect(lab.view('es').mission.doneText).toContain('agudo')
  })

  it('shows the protractor on request', () => {
    const lab = play(EXPLORER)
    expect(lab.view().protractor).toBeNull()
    lab.view().protractorChoice?.onChange(['on'])
    expect(lab.view().protractor?.ticks).toHaveLength(37)
    // Pressing the chosen option again keeps it.
    lab.view().protractorChoice?.onChange([])
    expect(lab.state().hasProtractor).toBe(true)
  })
})

describe('estimate mode', () => {
  it('hides the measure until the pupil checks', () => {
    const lab = play(ESTIMER)
    expect(ESTIMATE_TARGETS[0]).toBe(90)
    lab.set({ degrees: 90 })
    const hidden = lab.view()
    expect(hidden.measure.text).toBe('?')
    expect(hidden.rightMark).toBeNull()
    expect(hidden.protractor).toBeNull()
    expect(hidden.mission.isDone).toBe(false)
    expect(hidden.stats.map((stat) => stat.value)).toEqual(['90°', '?', '?'])
  })

  it('accepts an estimate up to 3° away and locks the arm', () => {
    const lab = play(ESTIMER)
    lab.set({ degrees: 87 })
    lab.view().check?.onCheck()
    const view = lab.view()
    expect(view.mission.isDone).toBe(true)
    expect(view.measure.text).toBe('87°')
    expect(view.protractor).not.toBeNull()
    expect(view.isLocked).toBe(true)
    expect(view.steppers[0].canIncrease).toBe(false)
    expect(view.drag.onGrab(armPoint(87, KNOB_DISTANCE))).toBe(false)
    view.mission.onNext()
    expect(lab.state()).toMatchObject({ mission: 1, isRevealed: false })
    expect(lab.view().measure.text).toBe('?')
  })

  it('says which way to turn after a miss, then hides the measure again', () => {
    const lab = play(ESTIMER)
    lab.set({ degrees: 70 })
    lab.view().check?.onCheck()
    const missed = lab.view()
    expect(missed.mission.isDone).toBe(false)
    expect(missed.mission.text).toContain('20°')
    expect(missed.mission.text).toContain('ouvre')
    expect(missed.check?.isDisabled).toBe(true)
    lab.set({ degrees: 94 })
    expect(lab.view().mission.text).toContain('referme')
    lab.view().steppers[0].onDecrease()
    expect(lab.state()).toMatchObject({ degrees: 93, isRevealed: false })
    expect(lab.view().measure.text).toBe('?')
    lab.view().check?.onCheck()
    expect(lab.view().mission.isDone).toBe(true)
  })
})
