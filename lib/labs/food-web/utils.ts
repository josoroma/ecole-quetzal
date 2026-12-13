import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ARROW_GAP,
  ARROW_HALF,
  ARROW_HEAD,
  ARROW_REACH,
  ARROW_SPREAD,
  DECOMPOSER_X,
  FOOD_WEBS,
  FOOD_WEB_TEXT,
  LONG_NAME,
  NAME_FIT,
  NODE_HEIGHT,
  NODE_WIDTH,
  SPECIES,
  STRIP_ARROW_FROM,
  STRIP_GAP,
  STRIP_HEIGHT,
  STRIP_LABEL_X,
  STRIP_LABEL_Y,
  STRIP_LEFT,
  STRIP_PAD,
  WEB_TOP,
  WEB_WIDTH,
  ENVIRONMENT_IDS,
} from '@/lib/labs/food-web/constants'
import type {
  ArrowShape,
  ArrowTone,
  ArrowView,
  Environment,
  EnvironmentId,
  FoodWebMission,
  FoodWebState,
  FoodWebView,
  KeyedShape,
  MissKind,
  NodeState,
  NodeView,
  Point,
  RemovalEffects,
  Role,
  SpeciesId,
} from '@/lib/labs/food-web/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)

export const initialFoodWeb = (
  environment: EnvironmentId = 'mare',
): FoodWebState => ({
  environment,
  mission: 0,
  arrows: [],
  from: null,
  miss: null,
  picks: [],
  wrongPick: null,
  removed: null,
})

export const arrowKey = (eaten: SpeciesId, eater: SpeciesId) =>
  `${eaten}>${eater}`

/** Every relation of an environment, as [eaten, eater]. */
export const allRelations = (environment: EnvironmentId) => {
  const web = FOOD_WEBS[environment]
  return web.species.flatMap((eater) =>
    SPECIES[eater].eats.map((eaten): [SpeciesId, SpeciesId] => [eaten, eater]),
  )
}

export const missionOf = (state: FoodWebState): FoodWebMission => {
  const { missions } = FOOD_WEBS[state.environment]
  return missions[state.mission % missions.length]
}

export const isLastMission = (state: FoodWebState) =>
  state.mission >= FOOD_WEBS[state.environment].missions.length - 1

const topRow = (web: Environment) =>
  Math.max(...web.species.map((id) => SPECIES[id].level))

/** The top-left corner of a species' tile. */
export const tilePosition = (
  environment: EnvironmentId,
  id: SpeciesId,
): Point => {
  const web = FOOD_WEBS[environment]
  const species = SPECIES[id]
  if (species.role === 'decomposeur') {
    return {
      x: DECOMPOSER_X - NODE_WIDTH / 2,
      y: stripTop(environment) + STRIP_PAD,
    }
  }
  return {
    x: species.x - NODE_WIDTH / 2,
    y: WEB_TOP + (topRow(web) - species.level) * web.pitch,
  }
}

export const stripTop = (environment: EnvironmentId) => {
  const web = FOOD_WEBS[environment]
  return WEB_TOP + topRow(web) * web.pitch + NODE_HEIGHT + STRIP_GAP
}

export const webViewBox = (environment: EnvironmentId) =>
  `0 0 ${WEB_WIDTH} ${stripTop(environment) + STRIP_HEIGHT + 4}`

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value))

const arrowBetween = (from: Point, to: Point, tip: Point): ArrowShape => {
  const length = Math.hypot(tip.x - from.x, tip.y - from.y) || 1
  const ux = (tip.x - from.x) / length
  const uy = (tip.y - from.y) / length
  const base = { x: tip.x - ux * ARROW_HEAD, y: tip.y - uy * ARROW_HEAD }
  const round = (value: number) => Math.round(value * 10) / 10
  const left = {
    x: base.x - uy * ARROW_HALF,
    y: base.y + ux * ARROW_HALF,
  }
  const right = {
    x: base.x + uy * ARROW_HALF,
    y: base.y - ux * ARROW_HALF,
  }
  return {
    d: `M${round(from.x)} ${round(from.y)} L${round(base.x)} ${round(base.y)}`,
    head: [tip, left, right]
      .map((point) => `${round(point.x)},${round(point.y)}`)
      .join(' '),
  }
}

/** The arrow from the tile at `a` to the tile at `b` (top-left corners). */
export const arrowShape = (a: Point, b: Point): ArrowShape => {
  const offset = clamp((b.x - a.x) * ARROW_SPREAD, ARROW_REACH)
  const ax = a.x + NODE_WIDTH / 2
  const bx = b.x + NODE_WIDTH / 2
  if (b.y < a.y) {
    return arrowBetween(
      { x: ax + offset, y: a.y - ARROW_GAP },
      { x: bx, y: b.y },
      { x: bx - offset, y: b.y + NODE_HEIGHT + ARROW_GAP },
    )
  }
  if (b.y > a.y) {
    return arrowBetween(
      { x: ax + offset, y: a.y + NODE_HEIGHT + ARROW_GAP },
      { x: bx, y: b.y },
      { x: bx - offset, y: b.y - ARROW_GAP },
    )
  }
  const side = b.x > a.x ? 1 : -1
  const y = a.y + NODE_HEIGHT / 2
  return arrowBetween(
    { x: ax + side * (NODE_WIDTH / 2 + ARROW_GAP), y },
    { x: bx, y },
    { x: bx - side * (NODE_WIDTH / 2 + ARROW_GAP), y },
  )
}

/** Who suffers when `removed` disappears, following the arrows upwards. */
export const removalEffects = (
  environment: EnvironmentId,
  removed: SpeciesId | null,
): RemovalEffects => {
  if (removed === null) return { starved: [], hungry: [], freed: [] }
  const { species } = FOOD_WEBS[environment]
  const lost = new Set<SpeciesId>([removed])
  const starved: SpeciesId[] = []
  let changed = true
  while (changed) {
    changed = false
    for (const id of species) {
      const { eats } = SPECIES[id]
      if (
        !lost.has(id) &&
        eats.length > 0 &&
        eats.every((food) => lost.has(food))
      ) {
        lost.add(id)
        starved.push(id)
        changed = true
      }
    }
  }
  const alive = species.filter((id) => !lost.has(id))
  const hungry = alive.filter((id) =>
    SPECIES[id].eats.some((food) => lost.has(food)),
  )
  const freed = alive.filter(
    (id) =>
      !hungry.includes(id) &&
      species.some(
        (eater) => lost.has(eater) && SPECIES[eater].eats.includes(id),
      ),
  )
  return { starved, hungry, freed }
}

/** The answers of a "touch every…" challenge. */
export const roleTargets = (
  environment: EnvironmentId,
  pick: Role | 'sommet',
): SpeciesId[] => {
  const web = FOOD_WEBS[environment]
  if (pick === 'decomposeur') return [web.decomposer]
  if (pick === 'sommet') {
    return web.species.filter(
      (id) =>
        SPECIES[id].role === 'consommateur' &&
        !web.species.some((eater) => SPECIES[eater].eats.includes(id)),
    )
  }
  return web.species.filter((id) => SPECIES[id].role === pick)
}

/** The number of species in the longest chain of the drawn arrows. */
export const longestChain = (arrows: string[]) => {
  const pairs = arrows.map((key) => key.split('>'))
  const depth = (id: string, seen: string[]): number =>
    1 +
    Math.max(
      0,
      ...pairs
        .filter(([eaten]) => eaten === id && !seen.includes(id))
        .map(([, eater]) => depth(eater, [...seen, id])),
    )
  const starts = [...new Set(pairs.map(([eaten]) => eaten))]
  return Math.max(0, ...starts.map((id) => depth(id, [])))
}

const expectedArrows = (state: FoodWebState, mission: FoodWebMission) => {
  const relations = allRelations(state.environment)
  if (mission.kind !== 'arrows') return relations.length
  return mission.from
    ? relations.filter(([eaten]) => eaten === mission.from).length
    : relations.length
}

export const isMissionDone = (state: FoodWebState) => {
  const mission = missionOf(state)
  if (mission.kind === 'arrows') {
    const count = mission.from
      ? state.arrows.filter((key) => key.startsWith(`${mission.from}>`)).length
      : state.arrows.length
    return count >= expectedArrows(state, mission)
  }
  if (mission.kind === 'roles') {
    return roleTargets(state.environment, mission.pick).every((id) =>
      state.picks.includes(id),
    )
  }
  if (mission.kind === 'remove') return state.removed === mission.target
  const { removed } = state
  return (
    removed !== null &&
    SPECIES[removed].role === 'producteur' &&
    removalEffects(state.environment, removed).starved.includes(mission.victim)
  )
}

const missKind = (from: SpeciesId, to: SpeciesId): MissKind => {
  if (SPECIES[from].eats.includes(to)) return 'reversed'
  if (SPECIES[to].role !== 'consommateur') return 'producer'
  return 'none'
}

/** Touching a tile: the next state, following the rules of the current challenge. */
export const tapSpecies = (
  state: FoodWebState,
  id: SpeciesId,
): FoodWebState => {
  const mission = missionOf(state)
  if (mission.kind === 'arrows') {
    if (state.from === null) {
      if (mission.from && mission.from !== id) {
        return { ...state, miss: { from: id, to: id, kind: 'start' } }
      }
      return { ...state, from: id, miss: null }
    }
    if (state.from === id) return { ...state, from: null, miss: null }
    const key = arrowKey(state.from, id)
    if (!SPECIES[id].eats.includes(state.from)) {
      return {
        ...state,
        from: null,
        miss: { from: state.from, to: id, kind: missKind(state.from, id) },
      }
    }
    if (state.arrows.includes(key)) {
      return {
        ...state,
        from: null,
        miss: { from: state.from, to: id, kind: 'already' },
      }
    }
    return { ...state, arrows: [...state.arrows, key], from: null, miss: null }
  }
  if (mission.kind === 'roles') {
    if (state.picks.includes(id)) return state
    if (roleTargets(state.environment, mission.pick).includes(id)) {
      return { ...state, picks: [...state.picks, id], wrongPick: null }
    }
    return { ...state, wrongPick: id }
  }
  return { ...state, removed: state.removed === id ? null : id }
}

const joinNames = (names: string[], locale: Locale) => {
  const word = locale === 'fr' ? 'et' : 'y'
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} ${word} ${names[names.length - 1]}`
}

export const buildFoodWeb = (
  spec: LabSpecOf<'food-web'>,
  state: FoodWebState,
  locale: Locale,
  update: (next: FoodWebState) => void,
): FoodWebView => {
  void spec
  const web = FOOD_WEBS[state.environment]
  const mission = missionOf(state)
  const isDone = isMissionDone(state)
  const effects = removalEffects(state.environment, state.removed)
  const text = (key: keyof typeof FOOD_WEB_TEXT) =>
    tx(FOOD_WEB_TEXT[key], locale)
  const the = (id: SpeciesId) => tx(SPECIES[id].the, locale)
  const name = (id: SpeciesId) => tx(SPECIES[id].name, locale)
  const note = (id: SpeciesId) => tx(SPECIES[id].note, locale)
  const isRemoving = mission.kind === 'remove' || mission.kind === 'starve'

  const nodeState = (id: SpeciesId): NodeState => {
    if (mission.kind === 'arrows')
      return state.from === id ? 'selected' : 'idle'
    if (mission.kind === 'roles') {
      if (state.picks.includes(id)) return 'right'
      return state.wrongPick === id ? 'wrong' : 'idle'
    }
    if (state.removed === id) return 'removed'
    if (effects.starved.includes(id)) return 'starved'
    if (effects.hungry.includes(id)) return 'hungry'
    return effects.freed.includes(id) ? 'freed' : 'idle'
  }
  const stateWord: Partial<Record<NodeState, string>> = {
    selected: text('selected'),
    right: text('found'),
    wrong: text('toFix'),
    removed: text('removed'),
    starved: text('starved'),
    hungry: text('hungry'),
    freed: text('freed'),
  }
  const canTap = (id: SpeciesId) => {
    if (mission.kind === 'arrows') return SPECIES[id].role !== 'decomposeur'
    if (mission.kind === 'roles') return true
    return SPECIES[id].role !== 'decomposeur'
  }

  const nodes: NodeView[] = [...web.species, web.decomposer].map((id) => {
    const position = tilePosition(state.environment, id)
    const current = nodeState(id)
    const label = name(id)
    const word = stateWord[current]
    const shapes: KeyedShape[] = SPECIES[id].shapes.map((shape, index) => ({
      ...shape,
      key: `${id}-${index}`,
    }))
    return {
      id,
      ...position,
      name: label,
      textLength: label.length > LONG_NAME ? NAME_FIT : undefined,
      ariaLabel: word ? `${label}, ${word}` : label,
      shapes,
      state: current,
      isGone: current === 'removed' || current === 'starved',
      onTap: canTap(id) ? () => update(tapSpecies(state, id)) : undefined,
    }
  })

  const arrowView = (
    eaten: SpeciesId,
    eater: SpeciesId,
    tone: ArrowTone,
  ): ArrowView => ({
    key: `${arrowKey(eaten, eater)}-${tone}`,
    tone,
    ...arrowShape(
      tilePosition(state.environment, eaten),
      tilePosition(state.environment, eater),
    ),
  })
  const gone = (id: SpeciesId) =>
    id === state.removed || effects.starved.includes(id)

  let arrows: ArrowView[]
  if (mission.kind === 'arrows') {
    arrows = state.arrows.map((key) => {
      const [eaten, eater] = key.split('>') as [SpeciesId, SpeciesId]
      return arrowView(eaten, eater, 'drawn')
    })
    if (state.miss && state.miss.kind !== 'start') {
      arrows.push(arrowView(state.miss.from, state.miss.to, 'wrong'))
    }
  } else {
    arrows = allRelations(state.environment).map(([eaten, eater]) =>
      arrowView(
        eaten,
        eater,
        isRemoving && (gone(eaten) || gone(eater)) ? 'faded' : 'given',
      ),
    )
  }

  const stripY = stripTop(state.environment)
  const decomposerPoint = tilePosition(state.environment, web.decomposer)
  const stripMiddle = stripY + STRIP_HEIGHT / 2
  const stripArrow = arrowShape(
    { x: STRIP_ARROW_FROM - NODE_WIDTH / 2, y: stripMiddle - NODE_HEIGHT / 2 },
    { x: decomposerPoint.x, y: stripMiddle - NODE_HEIGHT / 2 },
  )

  const missingCount = expectedArrows(state, mission) - state.arrows.length
  const missMessage = (): string => {
    const miss = state.miss
    if (!miss) return ''
    const values = {
      the: the(miss.from),
      eaten: the(miss.from),
      eater: the(miss.to),
      note: note(miss.to),
    }
    const keys: Record<MissKind, keyof typeof FOOD_WEB_TEXT> = {
      reversed: 'reversed',
      producer: 'toProducer',
      none: 'noLink',
      already: 'already',
      start: 'startWith',
    }
    if (miss.kind === 'reversed') {
      return fill(text(keys.reversed), {
        eaten: the(miss.to),
        eater: the(miss.from),
      })
    }
    if (miss.kind === 'start' && mission.kind === 'arrows' && mission.from) {
      return fill(text('startWith'), { the: the(mission.from) })
    }
    return fill(text(keys[miss.kind]), values)
  }

  const effectLines = () => {
    const list = (ids: SpeciesId[]) =>
      joinNames(
        ids.map((id) => name(id)),
        locale,
      )
    const lines = [
      effects.starved.length > 0
        ? fill(text('starvedList'), { list: list(effects.starved) })
        : '',
      effects.hungry.length > 0
        ? fill(text('hungryList'), { list: list(effects.hungry) })
        : '',
      effects.freed.length > 0
        ? fill(text('freedList'), { list: list(effects.freed) })
        : '',
    ].filter(Boolean)
    return lines.length > 0 ? lines.join(' ') : text('noEffect')
  }

  const reading = (): string => {
    if (mission.kind === 'arrows') {
      if (state.miss) return missMessage()
      if (state.from) return fill(text('prompt'), { the: the(state.from) })
      if (state.arrows.length > 0 && !isDone) {
        return fill(text(missingCount === 1 ? 'leftOne' : 'leftMany'), {
          count: formatNumber(missingCount, locale),
        })
      }
      return text('readArrows')
    }
    if (mission.kind === 'roles') {
      const wrong = state.wrongPick
      if (wrong) {
        if (mission.pick === 'producteur') {
          return fill(text('notProducer'), { note: note(wrong) })
        }
        if (mission.pick === 'decomposeur') {
          return fill(text('notDecomposer'), { note: note(wrong) })
        }
        return SPECIES[wrong].role === 'consommateur'
          ? fill(text('isEaten'), { the: the(wrong) })
          : text('notAnimal')
      }
      if (state.picks.length > 0 && !isDone) return text('roleMore')
      return text('readRoles')
    }
    const { removed } = state
    if (removed === null) return text('readRemove')
    if (mission.kind === 'remove' && removed !== mission.target) {
      return fill(text('putBack'), { the: the(mission.target) })
    }
    if (mission.kind === 'starve' && !isDone) {
      return SPECIES[removed].role !== 'producteur'
        ? text('notAProducer')
        : fill(text('stillFed'), {
            The: capital(the(mission.victim)),
            the: the(mission.victim),
          })
    }
    return effectLines()
  }

  const stats = (): FoodWebView['stats'] => {
    const count = (value: number) => formatNumber(value, locale)
    if (mission.kind === 'arrows') {
      const chain = longestChain(state.arrows)
      return [
        {
          id: 'arrows',
          label: text('statArrows'),
          value: `${count(state.arrows.length)}/${count(expectedArrows(state, mission))}`,
        },
        {
          id: 'chain',
          label: text('statChain'),
          value: `${count(chain)} ${text('links')}`,
        },
      ]
    }
    if (mission.kind === 'roles') {
      return [
        {
          id: 'found',
          label: text('statFound'),
          value: `${count(state.picks.length)}/${count(roleTargets(state.environment, mission.pick).length)}`,
          tone: isDone ? 'good' : 'default',
        },
      ]
    }
    return [
      {
        id: 'starved',
        label: text('statStarved'),
        value: count(effects.starved.length),
        tone: effects.starved.length > 0 ? 'bad' : 'default',
      },
      {
        id: 'hungry',
        label: text('statHungry'),
        value: count(effects.hungry.length),
      },
      {
        id: 'freed',
        label: text('statFreed'),
        value: count(effects.freed.length),
      },
    ]
  }

  const goTo = (mission: number) =>
    update({ ...initialFoodWeb(state.environment), mission })

  return {
    viewBox: webViewBox(state.environment),
    environment: {
      label: text('environment'),
      options: ENVIRONMENT_IDS.map((id) => ({
        value: id,
        label: tx(FOOD_WEBS[id].name, locale),
      })),
      value: state.environment,
      onChange: (next) => {
        const chosen = ENVIRONMENT_IDS.find(
          (id) => id === next[next.length - 1],
        )
        if (chosen && chosen !== state.environment) {
          update(initialFoodWeb(chosen))
        }
      },
    },
    nodes,
    arrows,
    strip: {
      ...{ x: STRIP_LEFT, y: stripY },
      width: WEB_WIDTH - STRIP_LEFT * 2,
      height: STRIP_HEIGHT,
      label: text('remains'),
      labelX: STRIP_LEFT + STRIP_LABEL_X,
      labelY: stripY + STRIP_LABEL_Y,
      arrow: stripArrow,
    },
    legend: text('legend'),
    notes:
      mission.kind === 'arrows'
        ? {
            title: text('notesTitle'),
            items: web.species
              .filter((id) => SPECIES[id].eats.length > 0)
              .map((id) => ({
                id,
                text: note(id),
                isDone: SPECIES[id].eats.every((food) =>
                  state.arrows.includes(arrowKey(food, id)),
                ),
              })),
          }
        : null,
    mission: {
      text: tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: isDone
        ? isLastMission(state)
          ? text('restart')
          : text('next')
        : isLastMission(state)
          ? text('restart')
          : text('skip'),
      onNext: () => goTo(isLastMission(state) ? 0 : state.mission + 1),
    },
    stats: stats(),
    reading: reading(),
  }
}
