'use client'

import { DictationCorrect } from '@/components/dictations/dictation-correct'
import { DictationPrepare } from '@/components/dictations/dictation-prepare'
import { DictationReread } from '@/components/dictations/dictation-reread'
import { DictationResult } from '@/components/dictations/dictation-result'
import { DictationSteps } from '@/components/dictations/dictation-steps'
import { DictationWrite } from '@/components/dictations/dictation-write'
import { useDictation } from '@/hooks/use-dictation'
import type { DictationRunnerProps } from '@/lib/dictations/types'

/** One dictation from the words to learn to the saved mark. */
export const DictationRunner = ({ dictation }: DictationRunnerProps) => {
  const session = useDictation({ dictation })

  return (
    <div className='flex flex-col gap-8'>
      <DictationSteps steps={session.steps} />
      {session.phase === 'prepare' && (
        <DictationPrepare view={session.prepare} locale={session.locale} />
      )}
      {session.phase === 'write' && (
        <DictationWrite view={session.write} locale={session.locale} />
      )}
      {session.phase === 'reread' && (
        <DictationReread view={session.reread} locale={session.locale} />
      )}
      {session.phase === 'correct' && (
        <DictationCorrect view={session.correct} locale={session.locale} />
      )}
      {session.phase === 'done' && (
        <DictationResult view={session.result} locale={session.locale} />
      )}
    </div>
  )
}
