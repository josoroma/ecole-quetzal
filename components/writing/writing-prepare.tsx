import { HelpCircleIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { WritingExamples } from '@/components/writing/writing-examples'
import { WritingPanel } from '@/components/writing/writing-panel'
import { WritingPlan } from '@/components/writing/writing-plan'
import { WritingSource } from '@/components/writing/writing-source'
import { WritingWords } from '@/components/writing/writing-words'
import { tx } from '@/lib/i18n/utils'
import type { WritingPrepareProps } from '@/lib/writing/types'
import { WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** First moment: the source text if any, ideas, words, plan, tone. */
export const WritingPrepare = ({ subject, locale }: WritingPrepareProps) => (
  <div className='flex flex-col gap-5'>
    {subject.source && (
      <WritingSource source={subject.source} locale={locale} />
    )}
    <WritingPanel
      kind={tx(WRITING_TEXT.prepareKind, locale)}
      title={tx(WRITING_TEXT.ideasTitle, locale)}
      hint={tx(WRITING_TEXT.ideasHint, locale)}
    >
      <ul className='flex flex-col gap-2'>
        {subject.ideas.map((idea) => (
          <li
            key={tx(idea, 'fr')}
            className='flex gap-2.5 text-[1.02rem] leading-7'
          >
            <HugeiconsIcon
              icon={HelpCircleIcon}
              strokeWidth={2}
              className='mt-1.5 size-4 shrink-0 text-francais'
            />
            {tx(idea, locale)}
          </li>
        ))}
      </ul>
    </WritingPanel>
    <WritingPanel
      kind={tx(WRITING_TEXT.prepareKind, locale)}
      title={tx(WRITING_TEXT.wordsTitle, locale)}
      hint={tx(WRITING_TEXT.wordsHint, locale)}
    >
      <WritingWords groups={subject.words} locale={locale} />
    </WritingPanel>
    <WritingPanel
      kind={tx(WRITING_TEXT.prepareKind, locale)}
      title={tx(WRITING_TEXT.planTitle, locale)}
      hint={tx(WRITING_TEXT.planHint, locale)}
    >
      <WritingPlan plan={subject.plan} locale={locale} />
    </WritingPanel>
    <WritingPanel
      kind={tx(WRITING_TEXT.prepareKind, locale)}
      title={tx(WRITING_TEXT.examplesTitle, locale)}
      hint={tx(WRITING_TEXT.examplesHint, locale)}
    >
      <WritingExamples examples={subject.examples} locale={locale} />
    </WritingPanel>
  </div>
)
