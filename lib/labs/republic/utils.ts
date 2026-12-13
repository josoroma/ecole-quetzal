import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  EDGES,
  INSTITUTION_MISSIONS,
  INSTITUTIONS,
  INSTITUTIONS_VIEWBOX,
  LABEL_LINE_HEIGHT,
  PARLIAMENT,
  REPUBLIC_TEXT,
  SYMBOL_MISSIONS,
  SYMBOLS,
  SYMBOLS_VIEWBOX,
} from '@/lib/labs/republic/constants'
import type {
  EdgeView,
  PartView,
  RepublicPart,
  RepublicState,
  RepublicView,
} from '@/lib/labs/republic/types'
import type { LabSpecOf } from '@/lib/labs/types'

export const initialRepublic = (): RepublicState => ({
  mission: 0,
  selected: null,
  seen: [],
})

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) => values[key] ?? '')

export const partsOf = (view: 'symboles' | 'institutions') =>
  view === 'symboles' ? SYMBOLS : INSTITUTIONS

export const missionsOf = (view: 'symboles' | 'institutions') =>
  view === 'symboles' ? SYMBOL_MISSIONS : INSTITUTION_MISSIONS

/** The label of a part cut into its lines. */
export const labelLines = (part: RepublicPart, locale: Locale) =>
  part.label[locale].split('|').map((line) => tx(line, locale))

/** The part a pupil is asked to find; the list repeats when it ends. */
export const targetOf = (
  view: 'symboles' | 'institutions',
  mission: number,
) => {
  const list = missionsOf(view)
  return list[mission % list.length]
}

/** Opening a part adds it to the seen list once. */
export const markSeen = (seen: string[], id: string) =>
  seen.includes(id) ? seen : [...seen, id]

/** Baseline of each label line so the block is centred in its box. */
export const labelRows = (part: RepublicPart, lines: string[]) =>
  lines.map((text, index) => ({
    text,
    y:
      part.y +
      part.height / 2 -
      ((lines.length - 1) * LABEL_LINE_HEIGHT) / 2 +
      index * LABEL_LINE_HEIGHT +
      4,
  }))

export const edgeViews = (locale: Locale): EdgeView[] =>
  EDGES.map((edge) => {
    const isSideways = edge.x1 === edge.x2
    return {
      id: edge.id,
      x1: edge.x1,
      y1: edge.y1,
      x2: edge.x2,
      y2: edge.y2,
      isDashed: edge.isDashed,
      label: tx(edge.label, locale),
      // A vertical arrow keeps its word to its right; a slanted one keeps it in the middle.
      labelX: (edge.x1 + edge.x2) / 2 + (isSideways ? 6 : 0),
      labelY: (edge.y1 + edge.y2) / 2 + 4,
      anchor: isSideways ? 'start' : 'middle',
    }
  })

/**
 * Everything the republic lab draws for one view, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildRepublic = (
  spec: LabSpecOf<'republic'>,
  state: RepublicState,
  locale: Locale,
  update: (change: (current: RepublicState) => RepublicState) => void,
): RepublicView => {
  const isSymbols = spec.view === 'symboles'
  const parts = partsOf(spec.view)
  const target = targetOf(spec.view, state.mission)
  const targetPart = parts.find((part) => part.id === target.id)
  const picked = parts.find((part) => part.id === state.selected)
  const isDone = state.selected === target.id
  const roleOf = (part: RepublicPart | undefined) =>
    part ? tx(part.role, locale) : ''
  const nameOf = (part: RepublicPart) =>
    labelLines(part, locale).join(' ').replace(/\s+/g, ' ')

  const missionText = () => {
    if (picked && !isDone) {
      return fill(
        tx(
          isSymbols
            ? REPUBLIC_TEXT.wrongSymbol
            : REPUBLIC_TEXT.wrongInstitution,
          locale,
        ),
        { name: `« ${nameOf(picked)} »`, role: roleOf(picked) },
      )
    }
    return `${tx(isSymbols ? REPUBLIC_TEXT.findSymbol : REPUBLIC_TEXT.findInstitution, locale)} ${tx(target.clue, locale)}`
  }

  const partViews: PartView[] = parts.map((part) => ({
    id: part.id,
    x: part.x,
    y: part.y,
    width: part.width,
    height: part.height,
    tone: part.tone,
    lines: labelLines(part, locale),
    labelX: part.x + part.width / 2,
    rows: labelRows(part, labelLines(part, locale)),
    ariaLabel: nameOf(part),
    state:
      state.selected !== part.id
        ? 'idle'
        : part.id === target.id
          ? 'right'
          : 'wrong',
    isSelected: state.selected === part.id,
    onPick: () =>
      update((current) => ({
        ...current,
        selected: part.id,
        seen: markSeen(current.seen, part.id),
      })),
  }))

  return {
    view: spec.view,
    viewBox: isSymbols ? SYMBOLS_VIEWBOX : INSTITUTIONS_VIEWBOX,
    parts: partViews,
    edges: isSymbols ? [] : edgeViews(locale),
    parliament: isSymbols
      ? null
      : { ...PARLIAMENT, label: tx(PARLIAMENT.label, locale) },
    panel: picked
      ? { title: nameOf(picked), detail: tx(picked.detail, locale) }
      : null,
    panelHint: tx(
      isSymbols ? REPUBLIC_TEXT.hintSymbol : REPUBLIC_TEXT.hintInstitution,
      locale,
    ),
    mission: {
      text: missionText(),
      doneText: fill(
        tx(
          isSymbols ? REPUBLIC_TEXT.doneSymbol : REPUBLIC_TEXT.doneInstitution,
          locale,
        ),
        { role: roleOf(targetPart) },
      ),
      isDone,
      nextLabel: tx(isDone ? REPUBLIC_TEXT.next : REPUBLIC_TEXT.skip, locale),
      onNext: () =>
        update((current) => ({
          ...current,
          mission: current.mission + 1,
          selected: null,
        })),
    },
    stats: [
      {
        id: 'seen',
        label: tx(
          isSymbols
            ? REPUBLIC_TEXT.statSymbols
            : REPUBLIC_TEXT.statInstitutions,
          locale,
        ),
        value: `${state.seen.filter((id) => parts.some((part) => part.id === id)).length} / ${parts.length}`,
        tone: 'accent',
      },
    ],
    reading: tx(
      isSymbols ? REPUBLIC_TEXT.readSymbol : REPUBLIC_TEXT.readInstitution,
      locale,
    ),
  }
}
