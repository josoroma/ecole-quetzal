import { useAtom, useAtomValue } from 'jotai'
import type { ChangeEvent } from 'react'
import { useEffect, useRef, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'
import { readToday } from '@/lib/progress/utils'
import type { WritingSubject } from '@/lib/writing/schema'
import type { WritingMoment } from '@/lib/writing/types'
import {
  buildWorkshop,
  saveText,
  setLevel,
  toggleCheck,
} from '@/lib/writing/utils'
import { SAVE_DELAY_MS } from '@/lib/writing/workshop/constants'

/**
 * The workshop of one subject. The text on screen is kept apart while the
 * pupil types and written to the draft after a short pause, on leaving the
 * text area and on leaving the page.
 */
export const useWritingWorkshop = (subject: WritingSubject) => {
  const locale = useLocale()
  const [progress, setProgress] = useAtom(progressAtom)
  const profile = useAtomValue(profileAtom)
  const [moment, setMoment] = useState<WritingMoment>('preparer')
  const [pending, setPending] = useState<string | null>(null)
  const [moves, setMoves] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const unsaved = useRef<string | null>(null)
  const topRef = useRef<HTMLDivElement | null>(null)
  const slug = subject.slug

  const draft = progress.writings[slug]
  const text = pending ?? draft?.text ?? ''

  const flush = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
    const value = unsaved.current
    if (value === null) return
    unsaved.current = null
    setProgress((current) => saveText(current, slug, value, readToday()))
    setPending((current) => (current === value ? null : current))
  }

  const flushRef = useRef(flush)
  useEffect(() => {
    flushRef.current = flush
  })

  useEffect(() => {
    const onHide = () => flushRef.current()
    window.addEventListener('pagehide', onHide)
    return () => {
      window.removeEventListener('pagehide', onHide)
      flushRef.current()
    }
  }, [])

  const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const value = event.target.value
    unsaved.current = value
    setPending(value)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => flushRef.current(), SAVE_DELAY_MS)
  }

  // The pending text needs no flush here: its timer still runs.
  const onMoment = (next: WritingMoment) => {
    setMoment(next)
    setMoves((current) => current + 1)
  }

  // A new moment starts at the tabs, not where the last one was scrolled to.
  useEffect(() => {
    if (moves > 0) topRef.current?.scrollIntoView({ block: 'start' })
  }, [moves])

  const view = buildWorkshop(
    subject,
    {
      moment,
      text,
      draft,
      isSaved: pending === null,
      pupil: profile.name,
    },
    locale,
    {
      onMoment,
      onCheck: (id) =>
        setProgress((current) => toggleCheck(current, slug, id, readToday())),
      onLevel: (id, level) =>
        setProgress((current) =>
          setLevel(current, slug, id, level, readToday()),
        ),
    },
  )

  return {
    ...view,
    text,
    topRef,
    onChange,
    onBlur: flush,
    onPrint: () => window.print(),
  }
}
