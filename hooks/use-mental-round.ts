import { useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useEffectEvent, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { useProfile } from '@/hooks/use-profile'
import {
  buildMentalRound,
  initialMentalRound,
  isKeyTaken,
  keyFromKeyboard,
  needsSaving,
  pressMentalKey,
  saveMentalStep,
  startMentalRound,
  stopMentalRound,
  tickMentalRound,
} from '@/lib/mental/round/utils'
import type { MentalSkill } from '@/lib/mental/schema'
import type {
  MentalKey,
  MentalMode,
  MentalRoundState,
} from '@/lib/mental/types'
import { mentalRecord } from '@/lib/mental/utils'
import { progressAtom } from '@/lib/progress/atoms'
import { readToday } from '@/lib/progress/utils'

/**
 * A round of mental calculation: one minute against a clock the pupil starts,
 * or ten questions with no clock. Shared by the lab and the page. Answers go
 * to the day's log, a finished round to the pupil's record for the skill.
 */
export const useMentalRound = (skill: MentalSkill, mode: MentalMode) => {
  const locale = useLocale()
  const { profile } = useProfile()
  const progress = useAtomValue(progressAtom)
  const setProgress = useSetAtom(progressAtom)
  const [state, setState] = useState(initialMentalRound)
  const record = mentalRecord(progress.mental, skill)
  const isRunning = state.phase === 'running'
  const isTimed = state.mode === 'chrono'

  const commit = (after: MentalRoundState) => {
    // A step worked out from a state that has since moved on is dropped.
    setState((current) => (current === state ? after : current))
    if (!needsSaving(state, after)) return
    const day = readToday()
    setProgress((current) => saveMentalStep(current, skill, state, after, day))
  }

  const onKey = (key: MentalKey) => commit(pressMentalKey(state, key))
  const onStart = () => commit(startMentalRound(state, skill, mode, record))
  const onStop = () => commit(stopMentalRound(state))

  const onTick = useEffectEvent(() => commit(tickMentalRound(state)))
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const key = keyFromKeyboard(event)
    if (key === null || isKeyTaken(event.target, key)) return
    event.preventDefault()
    onKey(key)
  })

  useEffect(() => {
    if (!isRunning) return
    const listen = (event: KeyboardEvent) => onKeyDown(event)
    const clock = isTimed ? window.setInterval(() => onTick(), 1000) : undefined
    window.addEventListener('keydown', listen)
    return () => {
      window.clearInterval(clock)
      window.removeEventListener('keydown', listen)
    }
  }, [isRunning, isTimed])

  return buildMentalRound(
    state,
    { skill, mode, record, tone: profile.avatar },
    locale,
    { onKey, onStart, onStop },
  )
}
