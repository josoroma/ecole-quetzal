'use client'

import { Button } from '@/components/ui/button'
import { WritingEditor } from '@/components/writing/writing-editor'
import { WritingMoments } from '@/components/writing/writing-moments'
import { WritingPrepare } from '@/components/writing/writing-prepare'
import { WritingReread } from '@/components/writing/writing-reread'
import { WritingReview } from '@/components/writing/writing-review'
import { WritingSheet } from '@/components/writing/writing-sheet'
import { useWritingWorkshop } from '@/hooks/use-writing-workshop'
import { tx } from '@/lib/i18n/utils'
import type { WritingWorkshopProps } from '@/lib/writing/types'
import { WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** The four moments of one subject, and the printed sheet. */
export const WritingWorkshop = ({ subject }: WritingWorkshopProps) => {
  const workshop = useWritingWorkshop(subject)

  return (
    <>
      <div className='flex flex-col gap-5 print:hidden'>
        <WritingMoments
          label={tx(WRITING_TEXT.momentsNav, workshop.locale)}
          moments={workshop.moments}
          topRef={workshop.topRef}
        />
        {workshop.moment === 'preparer' && (
          <WritingPrepare subject={subject} locale={workshop.locale} />
        )}
        {workshop.moment === 'ecrire' && (
          <WritingEditor
            subject={subject}
            locale={workshop.locale}
            text={workshop.text}
            wordsLabel={workshop.wordsLabel}
            lengthLabel={workshop.lengthLabel}
            saveLabel={workshop.saveLabel}
            onChange={workshop.onChange}
            onBlur={workshop.onBlur}
          />
        )}
        {workshop.moment === 'relire' && (
          <WritingReread
            locale={workshop.locale}
            text={workshop.text}
            hasText={workshop.hasText}
            checklist={workshop.checklist}
            checkSummary={workshop.checkSummary}
            remarks={workshop.remarks}
            remarksNote={workshop.remarksNote}
          />
        )}
        {workshop.moment === 'adulte' && (
          <WritingReview
            locale={workshop.locale}
            text={workshop.text}
            hasText={workshop.hasText}
            steps={workshop.adultSteps}
            grid={workshop.grid}
            gridSummary={workshop.gridSummary}
            strength={workshop.strength}
            priority={workshop.priority}
            onPrint={workshop.onPrint}
          />
        )}
        {workshop.next && (
          <Button
            size='lg'
            className='self-start'
            onClick={workshop.next.onNext}
          >
            {workshop.next.label}
          </Button>
        )}
      </div>
      <WritingSheet
        subject={subject}
        locale={workshop.locale}
        text={workshop.text}
        grid={workshop.grid}
        strength={workshop.strength}
        priority={workshop.priority}
        sheet={workshop.sheet}
      />
    </>
  )
}
