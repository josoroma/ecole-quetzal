import type { ItemState } from '@/lib/exercises/types'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ROBOT_CELL,
  ROBOT_CONTROL_ICONS,
  ROBOT_ICONS,
  ROBOT_KINDS,
  ROBOT_MAPS,
  ROBOT_MARKS,
  ROBOT_MAX_BODY,
  ROBOT_MAX_LEVEL,
  ROBOT_MAX_REPEAT,
  ROBOT_MIN_LEVEL,
  ROBOT_MIN_REPEAT,
  ROBOT_MOVES,
  ROBOT_PAD,
  ROBOT_READINGS,
  ROBOT_REPEAT_FROM,
  ROBOT_START_REPEAT,
  ROBOT_TEXT,
  ROBOT_TONES,
} from '@/lib/labs/robot/constants'
import type {
  RobotBlock,
  RobotBlockKind,
  RobotLine,
  RobotMap,
  RobotMapSource,
  RobotOutcome,
  RobotPose,
  RobotState,
  RobotStep,
  RobotUpdate,
  RobotView,
} from '@/lib/labs/robot/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const round = (value: number) => Math.round(value * 100) / 100

/** A level the lab has maps for, whatever number a lesson asks. */
export const robotLevel = (level: number) =>
  Math.min(ROBOT_MAX_LEVEL, Math.max(ROBOT_MIN_LEVEL, Math.round(level)))

export const levelMaps = (level: number): RobotMapSource[] =>
  ROBOT_MAPS[robotLevel(level)]

export const mapSource = (level: number, index: number) => {
  const maps = levelMaps(level)
  return maps[index % maps.length]
}

/** Reads the rows of a map: where the robot starts, the star and the walls. */
export const parseMap = (rows: string[]): RobotMap => {
  const cells = rows.flatMap((row, y) =>
    [...row].map((mark, x) => ({ mark, x, y })),
  )
  const start = cells.find((cell) => ROBOT_MARKS.includes(cell.mark))
  const target = cells.find((cell) => cell.mark === '*')
  return {
    cols: rows[0].length,
    rows: rows.length,
    start: { x: start?.x ?? 0, y: start?.y ?? 0 },
    turns: Math.max(0, ROBOT_MARKS.indexOf(start?.mark ?? '^')),
    target: { x: target?.x ?? 0, y: target?.y ?? 0 },
    walls: cells
      .filter((cell) => cell.mark === '#')
      .map(({ x, y }) => ({ x, y })),
  }
}

/** The side the robot faces after so many quarter turns: 0 up, 1 right, 2 down, 3 left. */
export const headingOf = (turns: number) => ((turns % 4) + 4) % 4

/** Whether the robot can stand on a cell: inside the grid and not a wall. */
export const isFree = (map: RobotMap, x: number, y: number) =>
  x >= 0 &&
  y >= 0 &&
  x < map.cols &&
  y < map.rows &&
  !map.walls.some((wall) => wall.x === x && wall.y === y)

/** Every block of the program counts, and so does each block inside a loop. */
export const blockCount = (program: RobotBlock[]) =>
  program.reduce(
    (total, block) =>
      total + 1 + (block.kind === 'repeat' ? block.body.length : 0),
    0,
  )

/** The program as the plain list of commands the robot will receive. */
export const flattenProgram = (program: RobotBlock[]): RobotLine[] =>
  program.flatMap((block, index): RobotLine[] =>
    block.kind === 'repeat'
      ? Array.from({ length: block.count }, () =>
          block.body.map((command, inner) => ({
            command,
            block: index,
            inner,
          })),
        ).flat()
      : [{ command: block.kind, block: index, inner: null }],
  )

/** The robot after one command: turned on the spot, moved one cell, or stopped by a wall. */
export const nextStep = (
  map: RobotMap,
  from: RobotPose,
  line: RobotLine,
): RobotStep => {
  const trace = { block: line.block, inner: line.inner }
  if (line.command !== 'forward') {
    const turns = from.turns + (line.command === 'right' ? 1 : -1)
    return {
      x: from.x,
      y: from.y,
      turns,
      heading: headingOf(turns),
      status: 'moving',
      ...trace,
    }
  }
  const heading = headingOf(from.turns)
  const [moveX, moveY] = ROBOT_MOVES[heading]
  const x = from.x + moveX
  const y = from.y + moveY
  if (!isFree(map, x, y))
    return {
      x: from.x,
      y: from.y,
      turns: from.turns,
      heading,
      status: 'blocked',
      ...trace,
    }
  return {
    x,
    y,
    turns: from.turns,
    heading,
    status: x === map.target.x && y === map.target.y ? 'arrived' : 'moving',
    ...trace,
  }
}

/**
 * The interpreter: runs a program on a map and returns the robot after each
 * command. The run stops at the first wall hit and as soon as the star is
 * reached, so the last step tells how it ended.
 */
export const runProgram = (map: RobotMap, program: RobotBlock[]): RobotStep[] =>
  flattenProgram(program).reduce<RobotStep[]>((steps, line) => {
    const last = steps[steps.length - 1]
    if (last && last.status !== 'moving') return steps
    const from = last ?? { ...map.start, turns: map.turns }
    return [...steps, nextStep(map, from, line)]
  }, [])

/** Where the robot is after `frame` steps of a run. */
export const poseAt = (
  map: RobotMap,
  steps: RobotStep[],
  frame: number,
): RobotPose =>
  frame > 0 && steps.length > 0
    ? steps[Math.min(frame, steps.length) - 1]
    : { ...map.start, turns: map.turns }

export const runOutcome = (steps: RobotStep[], frame: number): RobotOutcome => {
  if (frame <= 0 || steps.length === 0) return 'idle'
  const last = steps[Math.min(frame, steps.length) - 1]
  if (last.status === 'arrived') return 'arrived'
  if (last.status === 'blocked') return 'blocked'
  return frame >= steps.length ? 'short' : 'running'
}

export const initialRobot = (): RobotState => ({
  map: 0,
  program: [],
  open: null,
  frame: 0,
  isPlaying: false,
})

/** Puts the robot back on its start cell. */
export const resetRun = (state: RobotState): RobotState => ({
  ...state,
  frame: 0,
  isPlaying: false,
})

/**
 * Adds a block: inside the open loop while it has room, otherwise at the end
 * of the program. A new loop opens to receive the next blocks.
 */
export const addBlock = (
  state: RobotState,
  kind: RobotBlockKind,
  max: number,
): RobotState => {
  if (blockCount(state.program) >= max) return state
  const loop = state.open === null ? undefined : state.program[state.open]
  if (
    kind !== 'repeat' &&
    loop?.kind === 'repeat' &&
    loop.body.length < ROBOT_MAX_BODY
  ) {
    const body = [...loop.body, kind]
    return {
      ...resetRun(state),
      program: state.program.map((block, index) =>
        index === state.open ? { ...loop, body } : block,
      ),
      open: body.length < ROBOT_MAX_BODY ? state.open : null,
    }
  }
  const block: RobotBlock =
    kind === 'repeat' ? { kind, count: ROBOT_START_REPEAT, body: [] } : { kind }
  return {
    ...resetRun(state),
    program: [...state.program, block],
    open: kind === 'repeat' ? state.program.length : null,
  }
}

export const removeBlock = (state: RobotState, index: number): RobotState => ({
  ...resetRun(state),
  program: state.program.filter((_block, position) => position !== index),
  open:
    state.open === null || state.open === index
      ? null
      : state.open > index
        ? state.open - 1
        : state.open,
})

/** Takes one command out of a loop. */
export const removeLine = (
  state: RobotState,
  index: number,
  inner: number,
): RobotState => ({
  ...resetRun(state),
  program: state.program.map((block, position) =>
    position === index && block.kind === 'repeat'
      ? {
          ...block,
          body: block.body.filter((_command, line) => line !== inner),
        }
      : block,
  ),
})

export const changeCount = (
  state: RobotState,
  index: number,
  change: number,
): RobotState => ({
  ...resetRun(state),
  program: state.program.map((block, position) =>
    position === index && block.kind === 'repeat'
      ? {
          ...block,
          count: Math.min(
            ROBOT_MAX_REPEAT,
            Math.max(ROBOT_MIN_REPEAT, block.count + change),
          ),
        }
      : block,
  ),
})

/** Opens a loop for the next blocks, or closes it if it was open. */
export const toggleLoop = (state: RobotState, index: number): RobotState => ({
  ...state,
  open: state.open === index ? null : index,
})

export const clearProgram = (state: RobotState): RobotState => ({
  ...resetRun(state),
  program: [],
  open: null,
})

const stepsOf = (level: number, state: RobotState) =>
  runProgram(parseMap(mapSource(level, state.map).rows), state.program)

/** Plays one more step of the run; the run stops playing after its last step. */
export const stepRobot = (level: number, state: RobotState): RobotState => {
  const total = stepsOf(level, state).length
  if (state.frame >= total) return { ...state, isPlaying: false }
  return {
    ...state,
    frame: state.frame + 1,
    isPlaying: state.isPlaying && state.frame + 1 < total,
  }
}

/** Starts playing: from where the run stands, or from the start if it is over. */
export const playRun = (level: number, state: RobotState): RobotState => {
  const total = stepsOf(level, state).length
  if (total === 0) return state
  return {
    ...state,
    frame: state.frame >= total ? 0 : state.frame,
    isPlaying: true,
  }
}

/** The middle of a column or a row in the drawing. */
export const cellCentre = (index: number) =>
  ROBOT_PAD + index * ROBOT_CELL + ROBOT_CELL / 2

export const gridSize = (map: RobotMap) => ({
  width: map.cols * ROBOT_CELL + 2 * ROBOT_PAD,
  height: map.rows * ROBOT_CELL + 2 * ROBOT_PAD,
})

/** A five-pointed star as polygon points, one tip up. */
export const starPoints = (
  x: number,
  y: number,
  outer: number,
  inner: number,
) =>
  Array.from({ length: 10 }, (_unused, index) => {
    const radius = index % 2 === 0 ? outer : inner
    const angle = (index * Math.PI) / 5 - Math.PI / 2
    return `${round(x + radius * Math.cos(angle))},${round(y + radius * Math.sin(angle))}`
  }).join(' ')

/** The cells the robot has stood on so far, as the points of a line. */
export const trailPoints = (map: RobotMap, steps: RobotStep[], frame: number) =>
  [map.start, ...steps.slice(0, frame)]
    .map((cell) => `${cellCentre(cell.x)},${cellCentre(cell.y)}`)
    .join(' ')

/** A small cross on the side of the cell the robot could not leave. */
export const bumpMark = (pose: RobotPose) => {
  const [moveX, moveY] = ROBOT_MOVES[headingOf(pose.turns)]
  const x = cellCentre(pose.x) + (moveX * ROBOT_CELL) / 2
  const y = cellCentre(pose.y) + (moveY * ROBOT_CELL) / 2
  return `M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`
}

/**
 * Everything the robot lab draws, for one level, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildRobot = (
  spec: LabSpecOf<'robot'>,
  state: RobotState,
  locale: Locale,
  update: RobotUpdate,
): RobotView => {
  const text = (key: keyof typeof ROBOT_TEXT) => tx(ROBOT_TEXT[key], locale)
  const level = robotLevel(spec.level)
  const maps = levelMaps(level)
  const source = mapSource(level, state.map)
  const map = parseMap(source.rows)
  const steps = runProgram(map, state.program)
  const frame = Math.min(state.frame, steps.length)
  const last = frame > 0 ? steps[frame - 1] : undefined
  const outcome = runOutcome(steps, frame)
  const pose = poseAt(map, steps, frame)
  const size = gridSize(map)
  const used = blockCount(state.program)
  const isFull = used >= source.maxBlocks
  const isEmpty = state.program.length === 0
  const openLoop = state.open === null ? undefined : state.program[state.open]
  const hasOpenLoop =
    openLoop?.kind === 'repeat' && openLoop.body.length < ROBOT_MAX_BODY
  const ended: ItemState =
    outcome === 'blocked'
      ? 'wrong'
      : outcome === 'arrived'
        ? 'right'
        : 'checked'
  const kinds = ROBOT_KINDS.filter(
    (kind) => kind !== 'repeat' || level >= ROBOT_REPEAT_FROM,
  )

  return {
    level,
    isPlaying: state.isPlaying,
    grid: {
      viewBox: `0 0 ${size.width} ${size.height}`,
      label: fill(text('drawing'), {
        cols: map.cols,
        rows: map.rows,
        x: pose.x + 1,
        y: pose.y + 1,
        starX: map.target.x + 1,
        starY: map.target.y + 1,
      }),
      cells: Array.from({ length: map.cols * map.rows }, (_unused, index) => {
        const x = index % map.cols
        const y = Math.floor(index / map.cols)
        return {
          key: `${x}-${y}`,
          x: ROBOT_PAD + x * ROBOT_CELL,
          y: ROBOT_PAD + y * ROBOT_CELL,
          size: ROBOT_CELL,
          isWall: !isFree(map, x, y),
        }
      }),
      start: { x: cellCentre(map.start.x), y: cellCentre(map.start.y) },
      star: starPoints(
        cellCentre(map.target.x),
        cellCentre(map.target.y),
        15,
        6.5,
      ),
      trail: trailPoints(map, steps, frame),
      robot: {
        key: `${level}-${source.id}`,
        x: cellCentre(pose.x),
        y: cellCentre(pose.y),
        rotate: pose.turns * 90,
        tone: ROBOT_TONES[outcome],
      },
      bump: outcome === 'blocked' ? bumpMark(pose) : null,
    },
    controls: [
      {
        id: 'play',
        label: text('play'),
        icon: ROBOT_CONTROL_ICONS.play,
        variant: 'default',
        isDisabled: isEmpty || state.isPlaying,
        onClick: () => update((current) => playRun(level, current)),
      },
      {
        id: 'step',
        label: text('step'),
        icon: ROBOT_CONTROL_ICONS.step,
        variant: 'outline',
        isDisabled: isEmpty || frame >= steps.length,
        onClick: () =>
          update((current) =>
            stepRobot(level, { ...current, isPlaying: false }),
          ),
      },
      {
        id: 'reset',
        label: text('reset'),
        icon: ROBOT_CONTROL_ICONS.reset,
        variant: 'ghost',
        isDisabled: frame === 0 && !state.isPlaying,
        onClick: () => update(resetRun),
      },
    ],
    program: {
      title: text('program'),
      count: `${used}/${source.maxBlocks}`,
      blocks: state.program.map((block, index) => {
        const isCurrent = last?.block === index
        const name = text(block.kind)
        return {
          key: `block-${index}`,
          number: index + 1,
          icon: ROBOT_ICONS[block.kind],
          label: name,
          state: isCurrent ? ended : 'idle',
          removeLabel: fill(text('remove'), { block: index + 1, name }),
          onRemove: () => update((current) => removeBlock(current, index)),
          loop:
            block.kind === 'repeat'
              ? {
                  count: String(block.count),
                  timesLabel: text('times'),
                  canDecrease: block.count > ROBOT_MIN_REPEAT,
                  canIncrease: block.count < ROBOT_MAX_REPEAT,
                  decreaseLabel: text('fewer'),
                  increaseLabel: text('more'),
                  onDecrease: () =>
                    update((current) => changeCount(current, index, -1)),
                  onIncrease: () =>
                    update((current) => changeCount(current, index, 1)),
                  lines: block.body.map((command, inner) => ({
                    key: `line-${inner}`,
                    icon: ROBOT_ICONS[command],
                    state: isCurrent && last?.inner === inner ? ended : 'idle',
                    removeLabel: fill(text('removeLine'), {
                      name: text(command),
                    }),
                    onRemove: () =>
                      update((current) => removeLine(current, index, inner)),
                  })),
                  emptyText: text('loopEmpty'),
                  isOpen: state.open === index,
                  toggle:
                    block.body.length < ROBOT_MAX_BODY
                      ? {
                          label: text(
                            state.open === index ? 'closeLoop' : 'openLoop',
                          ),
                          onClick: () =>
                            update((current) => toggleLoop(current, index)),
                        }
                      : null,
                }
              : null,
        }
      }),
      emptyText: text('empty'),
      paletteLabel: isFull
        ? text('paletteFull')
        : hasOpenLoop && state.open !== null
          ? fill(text('paletteLoop'), { block: state.open + 1 })
          : text('paletteEnd'),
      palette: kinds.map((kind) => ({
        kind,
        icon: ROBOT_ICONS[kind],
        label: text(kind),
        isDisabled: isFull,
        onAdd: () =>
          update((current) => addBlock(current, kind, source.maxBlocks)),
      })),
      clear: {
        id: 'clear',
        label: text('clear'),
        icon: ROBOT_CONTROL_ICONS.clear,
        variant: 'ghost',
        isDisabled: isEmpty,
        onClick: () => update(clearProgram),
      },
    },
    mission: {
      text:
        outcome === 'blocked' && last
          ? fill(text('blocked'), { block: last.block + 1 })
          : outcome === 'short'
            ? text('short')
            : fill(text(level >= ROBOT_REPEAT_FROM ? 'goalLoop' : 'goal'), {
                max: source.maxBlocks,
              }),
      doneText: fill(text('done'), { blocks: used }),
      isDone: outcome === 'arrived',
      nextLabel: text(outcome === 'arrived' ? 'next' : 'skip'),
      onNext: () =>
        update((current) => ({ ...initialRobot(), map: current.map + 1 })),
    },
    stats: [
      { id: 'level', label: text('level'), value: String(level) },
      {
        id: 'map',
        label: text('map'),
        value: `${(state.map % maps.length) + 1}/${maps.length}`,
      },
      {
        id: 'blocks',
        label: text('blocks'),
        value: `${used}/${source.maxBlocks}`,
        tone: isFull ? 'accent' : 'default',
      },
      {
        id: 'steps',
        label: text('steps'),
        value: `${frame}/${steps.length}`,
        tone:
          outcome === 'arrived'
            ? 'good'
            : outcome === 'blocked'
              ? 'bad'
              : 'default',
      },
    ],
    reading: text(ROBOT_READINGS[level - 1]),
  }
}
