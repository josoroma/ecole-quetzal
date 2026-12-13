import { pickedValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  MENTAL_MATH_FREE_TARGET,
  MENTAL_MATH_TARGETS,
  MENTAL_MATH_TEXT,
} from '@/lib/labs/mental-math/constants'
import type { MentalMathView } from '@/lib/labs/mental-math/types'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  MENTAL_FREE_COUNT,
  MENTAL_MODES,
  MENTAL_SKILL_INFO,
  MENTAL_TEXT,
} from '@/lib/mental/constants'
import type { MentalMode, MentalRoundView } from '@/lib/mental/types'
import { fillText } from '@/lib/mental/utils'

/** The next challenge: the first target above the record, then the record plus one. */
export const missionTarget = (best: number) =>
  MENTAL_MATH_TARGETS.find((target) => target > best) ?? best + 1

/** What the button of the challenge strip does: start, stop or play again. */
const missionButton = (round: MentalRoundView, locale: Locale) => {
  if (round.phase === 'running')
    return { nextLabel: tx(MENTAL_TEXT.stop, locale), onNext: round.onStop }
  return {
    nextLabel: tx(
      round.phase === 'done' ? MENTAL_TEXT.replay : MENTAL_MATH_TEXT.start,
      locale,
    ),
    onNext: round.onStart,
  }
}

/**
 * The mental-maths lab around a round: the challenge to reach, the choice of
 * the clock, the figures and the tip of the skill.
 */
export const buildMentalMath = (
  spec: LabSpecOf<'mental-math'>,
  round: MentalRoundView,
  locale: Locale,
  setMode: (mode: MentalMode) => void,
): MentalMathView => {
  const text = (key: keyof typeof MENTAL_MATH_TEXT) =>
    tx(MENTAL_MATH_TEXT[key], locale)
  const isTimed = round.mode === 'chrono'
  const isOver = round.phase === 'done'
  const target = isTimed
    ? missionTarget(round.bestBefore)
    : MENTAL_MATH_FREE_TARGET
  const values = {
    target,
    right: round.right,
    total: MENTAL_FREE_COUNT,
    next: missionTarget(Math.max(round.bestBefore, round.right)),
  }
  const isMissed = isOver && round.right < target

  return {
    round,
    mission: {
      text: fillText(
        isTimed
          ? text(isMissed ? 'missionMissed' : 'mission')
          : text(isMissed ? 'missionFreeMissed' : 'missionFree'),
        values,
      ),
      doneText: fillText(
        text(isTimed ? 'missionDone' : 'missionFreeDone'),
        values,
      ),
      isDone: isOver && !isMissed,
      ...missionButton(round, locale),
    },
    modes: {
      label: tx(MENTAL_TEXT.modeLabel, locale),
      options: [
        { value: 'chrono', label: tx(MENTAL_TEXT.modeChrono, locale) },
        { value: 'libre', label: tx(MENTAL_TEXT.modeLibre, locale) },
      ],
      value: round.mode,
      onChange: (next: string[]) => {
        const mode = pickedValue(next, round.mode, MENTAL_MODES)
        if (mode === round.mode) return
        round.onStop()
        setMode(mode)
      },
    },
    stats: [
      {
        id: 'right',
        label: text('right'),
        value: formatNumber(round.right, locale),
        tone: 'good',
      },
      {
        id: 'missed',
        label: text('missed'),
        value: formatNumber(round.answered - round.right, locale),
      },
      {
        id: 'best',
        label: text('best'),
        value: formatNumber(round.record.best, locale),
        tone: 'accent',
      },
      {
        id: 'rounds',
        label: text('rounds'),
        value: formatNumber(round.record.rounds, locale),
      },
    ],
    reading: tx(MENTAL_SKILL_INFO[spec.skill].tip, locale),
  }
}
