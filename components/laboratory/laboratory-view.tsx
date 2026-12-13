import { LabShelf } from '@/components/laboratory/lab-shelf'
import { Callout } from '@/components/lesson/callout'
import { PageHero } from '@/components/lesson/page-hero'
import { SUBJECT_IDS } from '@/lib/course/constants'
import { tx } from '@/lib/i18n/utils'
import { LABORATORY_TEXT } from '@/lib/laboratory/constants'
import type { LaboratoryViewProps } from '@/lib/laboratory/types'
import { entriesOfSubject, labEntries } from '@/lib/laboratory/utils'

/** Every lab of the course, shelf by shelf. */
export const LaboratoryView = ({ locale }: LaboratoryViewProps) => {
  const entries = labEntries()

  return (
    <div className='mx-auto max-w-5xl pb-16'>
      <PageHero
        eyebrow={tx(LABORATORY_TEXT.eyebrow, locale)}
        title={tx(LABORATORY_TEXT.title, locale)}
        summary={tx(LABORATORY_TEXT.summary, locale)}
      />
      <Callout tone='astuce' title={tx(LABORATORY_TEXT.eyebrow, locale)}>
        <p>{tx(LABORATORY_TEXT.tip, locale)}</p>
      </Callout>
      <div className='mt-10 flex flex-col gap-12'>
        {SUBJECT_IDS.map((subject) => (
          <LabShelf
            key={subject}
            subject={subject}
            entries={entriesOfSubject(entries, subject)}
            locale={locale}
          />
        ))}
      </div>
      {entries.length === 0 && (
        <p className='text-muted-foreground'>
          {tx(LABORATORY_TEXT.empty, locale)}
        </p>
      )}
    </div>
  )
}
