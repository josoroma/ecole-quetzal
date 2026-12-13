import { describe, expect, it } from 'vitest'

import { ROBOT_MAPS, ROBOT_CELL, ROBOT_PAD } from '@/lib/labs/robot/constants'
import type { RobotBlock } from '@/lib/labs/robot/types'
import {
  addBlock,
  blockCount,
  buildRobot,
  changeCount,
  flattenProgram,
  gridSize,
  initialRobot,
  parseMap,
  playRun,
  removeBlock,
  robotLevel,
  runOutcome,
  runProgram,
  stepRobot,
} from '@/lib/labs/robot/utils'

const forward: RobotBlock = { kind: 'forward' }

describe('parseMap', () => {
  it('finds the robot, its side, the star and the walls', () => {
    const map = parseMap(['.#.', '>.*'])
    expect(map.cols).toBe(3)
    expect(map.rows).toBe(2)
    expect(map.start).toEqual({ x: 0, y: 1 })
    expect(map.turns).toBe(1)
    expect(map.target).toEqual({ x: 2, y: 1 })
    expect(map.walls).toEqual([{ x: 1, y: 0 }])
  })
})

describe('runProgram', () => {
  const map = parseMap(['>.*'])

  it('moves one cell per forward block and stops on the star', () => {
    const steps = runProgram(map, [forward, forward, forward])
    expect(steps).toHaveLength(2)
    expect(steps[1].status).toBe('arrived')
  })

  it('turns on the spot without moving', () => {
    const [step] = runProgram(map, [{ kind: 'left' }])
    expect(step).toMatchObject({ x: 0, y: 0, heading: 0, status: 'moving' })
  })

  it('stops at a wall and at the edge', () => {
    const steps = runProgram(parseMap(['>#*']), [forward, forward])
    expect(steps).toHaveLength(1)
    expect(steps[0].status).toBe('blocked')
    expect(runProgram(parseMap(['<.*']), [forward])[0].status).toBe('blocked')
  })

  it('expands a loop into its commands', () => {
    const program: RobotBlock[] = [
      { kind: 'repeat', count: 3, body: ['forward', 'left'] },
    ]
    expect(flattenProgram(program)).toHaveLength(6)
    expect(blockCount(program)).toBe(3)
  })

  it('returns nothing for an empty program', () => {
    expect(runProgram(map, [])).toEqual([])
    expect(runOutcome([], 0)).toBe('idle')
  })

  it('tells a program that ends short of the star', () => {
    const steps = runProgram(map, [forward])
    expect(runOutcome(steps, 1)).toBe('short')
  })
})

describe('maps and reference solutions', () => {
  const levels = [1, 2, 3, 4]

  it('has at least three maps per level', () => {
    levels.forEach((level) =>
      expect(ROBOT_MAPS[level].length).toBeGreaterThanOrEqual(3),
    )
  })

  levels.forEach((level) =>
    ROBOT_MAPS[level].forEach((source) =>
      it(`level ${level}, map ${source.id}: the solution reaches the star within the limit`, () => {
        const map = parseMap(source.rows)
        const steps = runProgram(map, source.solution)
        expect(steps[steps.length - 1].status).toBe('arrived')
        expect(blockCount(source.solution)).toBeLessThanOrEqual(
          source.maxBlocks,
        )
        expect(source.rows.every((row) => row.length === map.cols)).toBe(true)
      }),
    ),
  )

  it('needs a loop from level 3: the long way does not fit the limit', () => {
    ;[3, 4].forEach((level) =>
      ROBOT_MAPS[level].forEach((source) => {
        const flat = flattenProgram(source.solution).length
        expect(flat).toBeGreaterThan(source.maxBlocks)
        expect(source.solution.some((block) => block.kind === 'repeat')).toBe(
          true,
        )
      }),
    )
  })
})

describe('editing the program', () => {
  it('adds blocks until the limit', () => {
    let state = initialRobot()
    for (let index = 0; index < 5; index += 1)
      state = addBlock(state, 'forward', 3)
    expect(state.program).toHaveLength(3)
  })

  it('puts blocks into an open loop, then closes it when full', () => {
    let state = addBlock(initialRobot(), 'repeat', 9)
    expect(state.open).toBe(0)
    state = addBlock(state, 'forward', 9)
    state = addBlock(state, 'left', 9)
    expect(state.program[0]).toMatchObject({ body: ['forward', 'left'] })
    state = addBlock(addBlock(state, 'right', 9), 'forward', 9)
    expect(state.open).toBeNull()
    expect(state.program).toHaveLength(1)
    state = addBlock(state, 'forward', 9)
    expect(state.program).toHaveLength(2)
  })

  it('keeps the loop count in range and removes blocks', () => {
    let state = addBlock(initialRobot(), 'repeat', 9)
    state = changeCount(state, 0, -5)
    expect(state.program[0]).toMatchObject({ count: 2 })
    state = changeCount(state, 0, 50)
    expect(state.program[0]).toMatchObject({ count: 9 })
    expect(removeBlock(state, 0).program).toEqual([])
  })
})

describe('playing a run', () => {
  const level = 1
  const state = {
    ...initialRobot(),
    program: [forward, forward, forward],
  }

  it('plays step by step and stops after the last one', () => {
    const playing = playRun(level, state)
    expect(playing.isPlaying).toBe(true)
    const one = stepRobot(level, playing)
    expect(one.frame).toBe(1)
    const end = stepRobot(level, stepRobot(level, one))
    expect(end.frame).toBe(3)
    expect(end.isPlaying).toBe(false)
  })
})

describe('geometry and view', () => {
  it('keeps the grid inside its viewBox', () => {
    const map = parseMap(ROBOT_MAPS[2][0].rows)
    const size = gridSize(map)
    expect(size.width).toBe(map.cols * ROBOT_CELL + 2 * ROBOT_PAD)
  })

  it('clamps the level and offers the loop only from level 3', () => {
    expect(robotLevel(9)).toBe(4)
    const kinds = (level: number) =>
      buildRobot(
        { id: 'robot', level },
        initialRobot(),
        'fr',
        () => undefined,
      ).program.palette.map((item) => item.kind)
    expect(kinds(2)).not.toContain('repeat')
    expect(kinds(3)).toContain('repeat')
  })

  it('marks the mission done when the robot arrives', () => {
    const solution = ROBOT_MAPS[1][0].solution
    const view = buildRobot(
      { id: 'robot', level: 1 },
      { ...initialRobot(), program: solution, frame: 99 },
      'es',
      () => undefined,
    )
    expect(view.mission.isDone).toBe(true)
  })
})
