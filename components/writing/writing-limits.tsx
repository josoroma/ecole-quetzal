import { Cancel01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { tx } from '@/lib/i18n/utils'
import type { WritingLimitsProps } from '@/lib/writing/types'
import {
  WRITING_DOES,
  WRITING_DOES_NOT,
  WRITING_TEXT,
} from '@/lib/writing/workshop/constants'

/** What the workshop does and does not do, said plainly. */
export const WritingLimits = ({ locale }: WritingLimitsProps) => (
  <section className='mt-12 rounded-3xl bg-muted/50 px-5 py-5 sm:px-6'>
    <h2 className='font-heading text-xl font-semibold text-balance'>
      {tx(WRITING_TEXT.limitsTitle, locale)}
    </h2>
    <div className='mt-4 grid gap-6 sm:grid-cols-2'>
      <div>
        <h3 className='text-sm font-semibold text-good'>
          {tx(WRITING_TEXT.doesTitle, locale)}
        </h3>
        <ul className='mt-2 flex flex-col gap-2'>
          {WRITING_DOES.map((item) => (
            <li key={item.fr} className='flex gap-2 text-[0.95rem] leading-6'>
              <HugeiconsIcon
                icon={Tick02Icon}
                strokeWidth={2}
                className='mt-1 size-4 shrink-0 text-good'
              />
              {tx(item, locale)}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className='text-sm font-semibold text-bad'>
          {tx(WRITING_TEXT.doesNotTitle, locale)}
        </h3>
        <ul className='mt-2 flex flex-col gap-2'>
          {WRITING_DOES_NOT.map((item) => (
            <li key={item.fr} className='flex gap-2 text-[0.95rem] leading-6'>
              <HugeiconsIcon
                icon={Cancel01Icon}
                strokeWidth={2}
                className='mt-1 size-4 shrink-0 text-bad'
              />
              {tx(item, locale)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
