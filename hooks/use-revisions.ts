import { useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { useToday } from '@/hooks/use-today'
import { INITIAL_SESSION } from '@/lib/revisions/constants'
import type {
  RevisionCard,
  RevisionDeckView,
  RevisionSession,
} from '@/lib/revisions/types'
import { afterAnswer, buildRevisions, recordCard } from '@/lib/revisions/utils'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'
import { readToday } from '@/lib/progress/utils'

/** The revision session of the active pupil: the card that is up and how to answer it. */
export const useRevisions = (cards: RevisionCard[]): RevisionDeckView => {
  const locale = useLocale()
  const profile = useAtomValue(profileAtom)
  const progress = useAtomValue(progressAtom)
  const setProgress = useSetAtom(progressAtom)
  const today = useToday()
  const [session, setSession] = useState<RevisionSession>(INITIAL_SESSION)
  const cardRef = useRef<HTMLButtonElement>(null)
  const view = buildRevisions(
    cards,
    progress,
    profile,
    today,
    session,
    locale,
    setSession,
  )

  // After an answer the next card is a new element: keep the keyboard on it.
  useEffect(() => {
    if (session.seen > 0) cardRef.current?.focus()
  }, [session.seen])

  const answer = (isKnown: boolean) => {
    if (!view.card || !session.isFlipped) return
    const key = view.card.key
    const day = readToday()
    setProgress((current) => recordCard(current, key, isKnown, day))
    setSession((current) => afterAnswer(current, isKnown))
  }

  return {
    ...view,
    cardRef,
    onKnown: () => answer(true),
    onNotYet: () => answer(false),
    onKeyDown: (event) => {
      if (event.key === 'ArrowRight') answer(true)
      if (event.key === 'ArrowLeft') answer(false)
    },
  }
}
