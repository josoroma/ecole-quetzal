import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ANIMALS,
  ATTRIBUTE_IDS,
  ATTRIBUTES,
  BOX_HEADER,
  BOX_LABEL_X,
  BOX_LABEL_Y,
  BOX_PAD,
  BOX_TONES,
  CLASSIFICATION_MISSIONS,
  CLASSIFICATION_TEXT,
  DIAGRAM_MARGIN,
  DIAGRAM_WIDTH,
  FLOW_GAP,
  LABEL_CHAR,
  LONG_NAME,
  NAME_FIT,
  TOKEN_HEIGHT,
  TOKEN_WIDTH,
} from '@/lib/labs/classification/constants'
import type {
  AnimalId,
  AttributeId,
  ClassificationMission,
  ClassificationState,
  ClassificationView,
  Diagram,
  PlacedBox,
  PlacedToken,
  Point,
  Scene,
  Size,
  Ticks,
  TokenStatus,
} from '@/lib/labs/classification/types'
import type { LabSpecOf } from '@/lib/labs/types'

export const hasAttribute = (animal: AnimalId, attribute: AttributeId) =>
  ANIMALS[animal].has.includes(attribute)

/** The animals of a list that really have an attribute. */
export const membersOf = (attribute: AttributeId, animals: AnimalId[]) =>
  animals.filter((animal) => hasAttribute(animal, attribute))

/**
 * The box an attribute sits in: the smallest other attribute whose animals
 * include all of its own. `null` for an outer box.
 */
export const attributeParent = (
  attribute: AttributeId,
  attributes: AttributeId[],
  animals: AnimalId[],
): AttributeId | null => {
  const own = membersOf(attribute, animals)
  const rank = attributes.indexOf(attribute)
  return attributes.reduce<AttributeId | null>((best, other, otherRank) => {
    if (other === attribute) return best
    const wider = membersOf(other, animals)
    const holdsAll = own.every((animal) => wider.includes(animal))
    const isWider =
      wider.length > own.length ||
      (wider.length === own.length && otherRank < rank)
    if (!holdsAll || !isWider) return best
    return best === null || wider.length < membersOf(best, animals).length
      ? other
      : best
  }, null)
}

/** How many boxes surround the box of an attribute. */
export const attributeDepth = (
  attribute: AttributeId,
  attributes: AttributeId[],
  animals: AnimalId[],
): number => {
  const parent = attributeParent(attribute, attributes, animals)
  return parent === null ? 0 : 1 + attributeDepth(parent, attributes, animals)
}

export const ticksOf = (ticks: Ticks, animal: AnimalId) => ticks[animal] ?? []

/** Ticks or unticks one attribute of one animal. */
export const toggleTick = (
  ticks: Ticks,
  animal: AnimalId,
  attribute: AttributeId,
): Ticks => {
  const current = ticksOf(ticks, animal)
  return {
    ...ticks,
    [animal]: current.includes(attribute)
      ? current.filter((item) => item !== attribute)
      : [...current, attribute],
  }
}

/** The ticks of an animal that are true, among the attributes on screen. */
export const rightTicks = (
  ticks: Ticks,
  animal: AnimalId,
  attributes: AttributeId[],
) =>
  attributes.filter(
    (attribute) =>
      ticksOf(ticks, animal).includes(attribute) &&
      hasAttribute(animal, attribute),
  )

export const wrongTicks = (
  ticks: Ticks,
  animal: AnimalId,
  attributes: AttributeId[],
) =>
  attributes.filter(
    (attribute) =>
      ticksOf(ticks, animal).includes(attribute) &&
      !hasAttribute(animal, attribute),
  )

export const missingTicks = (
  ticks: Ticks,
  animal: AnimalId,
  attributes: AttributeId[],
) =>
  attributes.filter(
    (attribute) =>
      hasAttribute(animal, attribute) &&
      !ticksOf(ticks, animal).includes(attribute),
  )

export const animalStatus = (
  ticks: Ticks,
  animal: AnimalId,
  attributes: AttributeId[],
): TokenStatus => {
  if (wrongTicks(ticks, animal, attributes).length > 0) return 'wrong'
  return missingTicks(ticks, animal, attributes).length === 0 ? 'done' : 'todo'
}

export const isMissionDone = (mission: ClassificationMission, ticks: Ticks) =>
  mission.animals.every(
    (animal) => animalStatus(ticks, animal, mission.attributes) === 'done',
  )

/** Every true tick of a collection: what the finished diagram is built from. */
export const fullTicks = (mission: ClassificationMission): Ticks =>
  Object.fromEntries(
    mission.animals.map((animal) => [
      animal,
      mission.attributes.filter((attribute) => hasAttribute(animal, attribute)),
    ]),
  )

/** The attributes that have a box: at least one animal is rightly ticked for them. */
export const shownAttributes = (scene: Scene) =>
  scene.attributes.filter((attribute) =>
    scene.animals.some((animal) =>
      rightTicks(scene.ticks, animal, scene.attributes).includes(attribute),
    ),
  )

/** The nearest surrounding box that is drawn, or `null` for the outside. */
export const shownParent = (
  attribute: AttributeId,
  scene: Scene,
  shown: AttributeId[],
): AttributeId | null => {
  const parent = attributeParent(attribute, scene.attributes, scene.animals)
  if (parent === null || shown.includes(parent)) return parent
  return shownParent(parent, scene, shown)
}

/** The innermost box an animal was rightly ticked for, or `null` while it waits outside. */
export const homeOf = (animal: AnimalId, scene: Scene): AttributeId | null =>
  rightTicks(scene.ticks, animal, scene.attributes).reduce<AttributeId | null>(
    (best, attribute) =>
      best === null ||
      attributeDepth(attribute, scene.attributes, scene.animals) >
        attributeDepth(best, scene.attributes, scene.animals)
        ? attribute
        : best,
    null,
  )

/**
 * Places items left to right and wraps them into rows no wider than
 * `maxWidth`. Items of a row stand on the same bottom line.
 */
export const flowLayout = (sizes: Size[], maxWidth: number, gap: number) => {
  const rows: { items: number[]; width: number; height: number }[] = []
  sizes.forEach((size, index) => {
    const row = rows[rows.length - 1]
    if (row && row.width + gap + size.width <= maxWidth) {
      row.items.push(index)
      row.width += gap + size.width
      row.height = Math.max(row.height, size.height)
      return
    }
    rows.push({ items: [index], width: size.width, height: size.height })
  })
  const spots: Point[] = sizes.map(() => ({ x: 0, y: 0 }))
  let top = 0
  rows.forEach((row) => {
    let left = 0
    row.items.forEach((index) => {
      spots[index] = { x: left, y: top + row.height - sizes[index].height }
      left += sizes[index].width + gap
    })
    top += row.height + gap
  })
  return {
    spots,
    width: Math.max(0, ...rows.map((row) => row.width)),
    height: Math.max(0, top - gap),
  }
}

const moved = <Item extends Point>(items: Item[], by: Point): Item[] =>
  items.map((item) => ({ ...item, x: item.x + by.x, y: item.y + by.y }))

/** What sits directly inside `owner` (or outside every box for `null`), laid out. */
const layoutInside = (
  owner: AttributeId | null,
  scene: Scene,
  shown: AttributeId[],
  maxWidth: number,
): Diagram => {
  const inner = shown
    .filter((attribute) => shownParent(attribute, scene, shown) === owner)
    .map((attribute) => layoutBox(attribute, scene, shown, maxWidth))
  const loose = scene.animals.filter(
    (animal) => homeOf(animal, scene) === owner,
  )
  const flow = flowLayout(
    [
      ...inner.map(({ width, height }) => ({ width, height })),
      ...loose.map(() => ({ width: TOKEN_WIDTH, height: TOKEN_HEIGHT })),
    ],
    maxWidth,
    FLOW_GAP,
  )
  return {
    width: flow.width,
    height: flow.height,
    boxes: inner.flatMap((block, index) =>
      moved(block.boxes, flow.spots[index]),
    ),
    tokens: [
      ...inner.flatMap((block, index) =>
        moved(block.tokens, flow.spots[index]),
      ),
      ...loose.map((id, index): PlacedToken => ({
        id,
        ...flow.spots[inner.length + index],
      })),
    ],
  }
}

/** One box with its label, the boxes it holds and its own animals. */
const layoutBox = (
  attribute: AttributeId,
  scene: Scene,
  shown: AttributeId[],
  maxWidth: number,
): Diagram => {
  const content = layoutInside(attribute, scene, shown, maxWidth - 2 * BOX_PAD)
  const labelWidth = scene.labels[attribute].length * LABEL_CHAR + BOX_LABEL_X
  const width = Math.max(content.width, labelWidth) + 2 * BOX_PAD
  const height = BOX_HEADER + content.height + BOX_PAD
  const frame: PlacedBox = { id: attribute, x: 0, y: 0, width, height }
  const origin = { x: BOX_PAD, y: BOX_HEADER }
  return {
    width,
    height,
    boxes: [frame, ...moved(content.boxes, origin)],
    tokens: moved(content.tokens, origin),
  }
}

/** The nested boxes of a collection, for the ticks made so far. */
export const layoutDiagram = (scene: Scene): Diagram => {
  const inside = layoutInside(
    null,
    scene,
    shownAttributes(scene),
    DIAGRAM_WIDTH - 2 * DIAGRAM_MARGIN,
  )
  const origin = {
    x: (DIAGRAM_WIDTH - inside.width) / 2,
    y: DIAGRAM_MARGIN,
  }
  return {
    width: inside.width + 2 * DIAGRAM_MARGIN,
    height: inside.height + 2 * DIAGRAM_MARGIN,
    boxes: moved(inside.boxes, origin),
    tokens: moved(inside.tokens, origin),
  }
}

export const boxLabels = (locale: Locale) =>
  Object.fromEntries(
    ATTRIBUTE_IDS.map((id) => [id, tx(ATTRIBUTES[id].short, locale)]),
  ) as Record<AttributeId, string>

/**
 * The height kept for the drawing during a challenge: the finished diagram
 * plus one row of waiting animals, so the buttons below do not jump.
 */
export const reservedHeight = (
  mission: ClassificationMission,
  locale: Locale,
) =>
  layoutDiagram({
    animals: mission.animals,
    attributes: mission.attributes,
    ticks: fullTicks(mission),
    labels: boxLabels(locale),
  }).height +
  TOKEN_HEIGHT +
  FLOW_GAP

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

export const missionAt = (index: number) =>
  CLASSIFICATION_MISSIONS[index % CLASSIFICATION_MISSIONS.length]

export const initialClassification = (): ClassificationState => ({
  mission: 0,
  selected: CLASSIFICATION_MISSIONS[0].animals[0],
  ticks: {},
  hasMoved: false,
})

/**
 * The next collection. Ticks are kept, since what an animal has does not
 * change; they are cleared when the list starts again.
 */
export const nextClassificationMission = (
  state: ClassificationState,
): ClassificationState => {
  const index = (state.mission + 1) % CLASSIFICATION_MISSIONS.length
  const mission = CLASSIFICATION_MISSIONS[index]
  const ticks = index === 0 ? {} : state.ticks
  const open = mission.animals.find(
    (animal) => animalStatus(ticks, animal, mission.attributes) !== 'done',
  )
  return {
    mission: index,
    ticks,
    selected: open ?? mission.animals[0],
    hasMoved: false,
  }
}

/**
 * Everything the classification lab draws for one state and one language,
 * with the handlers bound to `update`.
 */
export const buildClassification = (
  spec: LabSpecOf<'classification'>,
  state: ClassificationState,
  locale: Locale,
  update: (
    change: (current: ClassificationState) => ClassificationState,
  ) => void,
): ClassificationView => {
  const text = (key: keyof typeof CLASSIFICATION_TEXT) =>
    tx(CLASSIFICATION_TEXT[key], locale)
  const mission = missionAt(state.mission)
  const { animals, attributes } = mission
  const selected = animals.includes(state.selected)
    ? state.selected
    : animals[0]
  const scene: Scene = {
    animals,
    attributes,
    ticks: state.ticks,
    labels: boxLabels(locale),
  }
  const diagram = layoutDiagram(scene)
  const height = Math.max(diagram.height, reservedHeight(mission, locale))
  const isDone = isMissionDone(mission, state.ticks)
  const isLast =
    state.mission % CLASSIFICATION_MISSIONS.length ===
    CLASSIFICATION_MISSIONS.length - 1
  const nameOf = (animal: AnimalId) => tx(ANIMALS[animal].name, locale)
  const names = (animal: AnimalId) => ({
    name: capitalize(nameOf(animal)),
    the: tx(ANIMALS[animal].the, locale),
  })

  const flawed = [selected, ...animals].find(
    (animal) => wrongTicks(state.ticks, animal, attributes).length > 0,
  )
  const missing = missingTicks(state.ticks, selected, attributes).length
  const guidance = () => {
    if (flawed) {
      const [attribute] = wrongTicks(state.ticks, flawed, attributes)
      return fill(text('wrong'), {
        ...names(flawed),
        label: tx(ATTRIBUTES[attribute].label, locale),
        hint: tx(ATTRIBUTES[attribute].hint, locale),
      })
    }
    if (!state.hasMoved) return tx(mission.text, locale)
    if (missing === 0) return fill(text('animalDone'), names(selected))
    return fill(text(missing === 1 ? 'missingOne' : 'missingMany'), {
      ...names(selected),
      count: missing,
    })
  }

  const complete = shownAttributes(scene).filter((attribute) =>
    membersOf(attribute, animals).every((animal) =>
      ticksOf(state.ticks, animal).includes(attribute),
    ),
  )
  const classed = animals.filter(
    (animal) => animalStatus(state.ticks, animal, attributes) === 'done',
  )
  const statusText: Record<TokenStatus, string> = {
    todo: text('todo'),
    wrong: text('toFix'),
    done: text('done'),
  }
  const stats: StatItem[] = [
    {
      id: 'animals',
      label: text('statAnimals'),
      value: `${classed.length}/${animals.length}`,
      tone: isDone ? 'good' : 'accent',
    },
    {
      id: 'boxes',
      label: text('statBoxes'),
      value: `${complete.length}/${
        attributes.filter(
          (attribute) => membersOf(attribute, animals).length > 0,
        ).length
      }`,
    },
  ]

  return {
    viewBox: `0 0 ${DIAGRAM_WIDTH} ${height}`,
    boxes: diagram.boxes.map((box) => ({
      ...box,
      label: scene.labels[box.id],
      labelX: box.x + BOX_LABEL_X,
      labelY: box.y + BOX_LABEL_Y,
      tone: BOX_TONES[
        attributeDepth(box.id, attributes, animals) % BOX_TONES.length
      ],
    })),
    tokens: diagram.tokens.map((token) => {
      const status = animalStatus(state.ticks, token.id, attributes)
      const name = nameOf(token.id)
      return {
        ...token,
        name,
        textLength: name.length > LONG_NAME ? NAME_FIT : undefined,
        ariaLabel: `${name}, ${statusText[status]}`,
        shapes: ANIMALS[token.id].shapes.map((shape, index) => ({
          ...shape,
          key: `${spec.id}-${token.id}-${index}`,
        })),
        status,
        isSelected: token.id === selected,
        onSelect: () =>
          update((current) => ({ ...current, selected: token.id })),
      }
    }),
    panel: {
      title: fill(text('pick'), names(selected)),
      chips: attributes.map((attribute) => {
        const isTicked = ticksOf(state.ticks, selected).includes(attribute)
        const chipState: ItemState = !isTicked
          ? 'idle'
          : hasAttribute(selected, attribute)
            ? 'right'
            : 'wrong'
        return {
          id: attribute,
          label: tx(ATTRIBUTES[attribute].label, locale),
          state: chipState,
          isTicked,
          onToggle: () =>
            update((current) => ({
              ...current,
              selected,
              hasMoved: true,
              ticks: toggleTick(current.ticks, selected, attribute),
            })),
        }
      }),
    },
    groups: complete.map((attribute) => ({
      id: attribute,
      text: fill(text('group'), {
        label: tx(ATTRIBUTES[attribute].label, locale),
        group: tx(ATTRIBUTES[attribute].group, locale),
      }),
    })),
    groupsTitle: text('groupsTitle'),
    mission: {
      text: guidance(),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: text(isDone ? (isLast ? 'restart' : 'next') : 'skip'),
      onNext: () => update(nextClassificationMission),
    },
    stats,
    reading: text('reading'),
  }
}
