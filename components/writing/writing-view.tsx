import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { PageHero } from '@/components/lesson/page-hero'
import { WritingWorkshop } from '@/components/writing/writing-workshop'
import { LEVELS } from '@/lib/course/constants'
import { localizePath, tx } from '@/lib/i18n/utils'
import type { WritingViewProps } from '@/lib/writing/types'
import { lengthLabel } from '@/lib/writing/utils'
import { WRITING_GENRES, WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** One subject: its instruction, then the workshop. */
export const WritingView = ({ subject, locale }: WritingViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <div className='print:hidden'>
      <Link
        href={localizePath('/redactions', locale)}
        className='mt-6 inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground'
      >
        <HugeiconsIcon
          icon={ArrowLeft01Icon}
          strokeWidth={2}
          className='size-4'
        />
        {tx(WRITING_TEXT.back, locale)}
      </Link>
      <PageHero
        eyebrow={`${LEVELS[subject.level].label} · ${tx(WRITING_GENRES[subject.genre], locale)}`}
        title={tx(subject.title, locale)}
        summary={tx(subject.instruction, locale)}
      >
        <p className='mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground'>
          <span>
            <span className='font-semibold text-foreground'>
              {tx(WRITING_TEXT.lengthLabel, locale)}
            </span>{' '}
            {lengthLabel(subject.length, locale)}
          </span>
          <span>{tx(WRITING_TEXT.inFrench, locale)}</span>
        </p>
      </PageHero>
    </div>
    <WritingWorkshop subject={subject} />
  </div>
)
