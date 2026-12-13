import { useAtomValue, useSetAtom } from 'jotai'
import { useRef, useState } from 'react'

import { useDictationVoice } from '@/hooks/use-dictation-voice'
import { useLocale } from '@/hooks/use-locale'
import { useSpeech } from '@/hooks/use-speech'
import {
  DICTATION_CHECKS,
  DICTATION_KEYS,
  DICTATION_MESSAGES,
  DICTATION_PHASES,
  DICTATION_STEPS,
} from '@/lib/dictations/constants'
import type {
  DictationEditorView,
  DictationPhase,
  DictationRunnerProps,
  DictationSession,
} from '@/lib/dictations/types'
import {
  alignDictation,
  buildDiffItems,
  countOps,
  gradeOps,
  insertAt,
  isRetypeRight,
  markBand,
  missedWords,
  retypeTargets,
  spokenTwice,
  wholeText,
} from '@/lib/dictations/utils'
import { formatGrade } from '@/lib/format/utils'
import { tx } from '@/lib/i18n/utils'
import { progressAtom } from '@/lib/progress/atoms'
import { addAttempt, readToday, recordAnswer } from '@/lib/progress/utils'

/** One dictation from the words to learn to the saved mark. */
export const useDictation = ({
  dictation,
}: DictationRunnerProps): DictationSession => {
  const locale = useLocale()
  const speech = useSpeech('fr')
  const hasVoice = useDictationVoice()
  const progress = useAtomValue(progressAtom)
  const setProgress = useSetAtom(progressAtom)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const [phase, setPhase] = useState<DictationPhase>('prepare')
  const [text, setText] = useState('')
  const [step, setStep] = useState(0)
  const [adult, setAdult] = useState<boolean | null>(null)
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  const [typed, setTyped] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState({
    mark: 0,
    correct: 0,
    total: 0,
    earlier: [] as string[],
  })

  const { groups } = dictation
  const ops =
    phase === 'correct' || phase === 'done'
      ? alignDictation(groups, text, dictation.variants)
      : []
  const counts = countOps(ops)
  const targets = retypeTargets(ops)

  const goTo = (next: DictationPhase) => {
    speech.onStop()
    setPhase(next)
  }

  const onInsert = (char: string) => {
    const field = textareaRef.current
    const start = field?.selectionStart ?? text.length
    const end = field?.selectionEnd ?? text.length
    const next = insertAt(text, start, end, char)
    setText(next.text)
    requestAnimationFrame(() => {
      field?.focus()
      field?.setSelectionRange(next.caret, next.caret)
    })
  }

  const editor: DictationEditorView = {
    text,
    textareaRef,
    keys: DICTATION_KEYS.map((char) => ({
      char,
      onInsert: () => onInsert(char),
    })),
    onChange: (event) => setText(event.target.value),
  }

  const onFinishCorrection = () => {
    const grade = gradeOps(alignDictation(groups, text, dictation.variants))
    const day = readToday()
    setSaved({
      ...grade,
      earlier: (progress.dictations[dictation.slug] ?? []).map((attempt) =>
        formatGrade(attempt.score, locale),
      ),
    })
    setProgress((current) => ({
      ...recordAnswer(current, grade.mark >= 10, day),
      dictations: addAttempt(current.dictations, dictation.slug, {
        day,
        score: grade.mark,
      }),
    }))
    goTo('done')
  }

  const onRestart = () => {
    setText('')
    setStep(0)
    setChecks({})
    setTyped({})
    goTo('prepare')
  }

  const onMoveGroup = (next: number) => {
    speech.onStop()
    setStep(next)
  }

  const phaseIndex = DICTATION_PHASES.indexOf(phase)
  const isAdult = adult ?? (!speech.isSupported || !hasVoice)

  return {
    locale,
    title: dictation.title,
    phase,
    steps: DICTATION_STEPS.map((entry, index) => ({
      id: entry.id,
      label: tx(entry.label, locale),
      isCurrent: index === phaseIndex,
      isDone: index < phaseIndex,
    })),
    prepare: {
      words: dictation.words,
      names: dictation.names,
      ruleTitle: dictation.rule.title,
      ruleText: dictation.rule.text,
      onStart: () => goTo('write'),
    },
    write: {
      editor,
      isAdult,
      hasVoice: speech.isSupported && hasVoice,
      isSlow: speech.isSlow,
      isWholeSpeaking: speech.speaking === 'whole',
      isGroupSpeaking: speech.speaking === `group-${step}`,
      groupNumber: step + 1,
      groupTotal: groups.length,
      isFirstGroup: step === 0,
      isLastGroup: step === groups.length - 1,
      adultGroups: groups,
      onToggleAdult: () => setAdult(!isAdult),
      onToggleSlow: speech.onToggleSlow,
      onListenWhole: () => speech.onSpeak('whole', wholeText(groups)),
      onListenGroup: () =>
        speech.onSpeak(`group-${step}`, spokenTwice(groups[step])),
      onPrevious: () => onMoveGroup(Math.max(0, step - 1)),
      onNext: () => onMoveGroup(Math.min(groups.length - 1, step + 1)),
      onFinish: () => goTo('reread'),
    },
    reread: {
      editor,
      checks: DICTATION_CHECKS.map((check) => ({
        id: check.id,
        label: check.label,
        isChecked: checks[check.id] === true,
        onToggle: () =>
          setChecks((current) => ({
            ...current,
            [check.id]: current[check.id] !== true,
          })),
      })),
      canContinue: DICTATION_CHECKS.every((check) => checks[check.id] === true),
      isWholeSpeaking: speech.speaking === 'whole',
      canSpeak: speech.isSupported && hasVoice,
      onListenWhole: () => speech.onSpeak('whole', wholeText(groups)),
      onBack: () => goTo('write'),
      onContinue: () => goTo('correct'),
    },
    correct: {
      items: buildDiffItems(ops),
      ...counts,
      missed: missedWords(ops, dictation.words),
      retypes: targets.map((word) => ({
        word,
        value: typed[word] ?? '',
        isRight: isRetypeRight(word, typed[word] ?? ''),
        onChange: (event) =>
          setTyped((current) => ({ ...current, [word]: event.target.value })),
      })),
      onFinish: onFinishCorrection,
    },
    result: {
      mark: formatGrade(saved.mark, locale),
      correct: saved.correct,
      total: saved.total,
      message: DICTATION_MESSAGES[markBand(saved.mark)],
      earlier: saved.earlier,
      onRestart,
    },
  }
}
