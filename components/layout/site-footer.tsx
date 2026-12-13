import {
  COURSE_REVIEWED,
  COURSE_TITLE,
  REPOSITORY_URL,
} from '@/lib/course/constants'
import type { LocaleOnlyProps } from '@/lib/course/types'
import { formatDate } from '@/lib/format/utils'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

export const SiteFooter = ({ locale }: LocaleOnlyProps) => (
  <footer className='no-print mt-24 border-t px-5 py-10 text-sm text-muted-foreground sm:px-8 lg:px-12 xl:px-16'>
    <div className='flex max-w-[68ch] flex-col gap-3'>
      <p>
        {COURSE_TITLE} {tx(UI.footerNote, locale)}
      </p>
      <p>{tx(UI.footerPrivacy, locale)}</p>
      <p>
        {tx(UI.footerReviewed, locale)} {formatDate(COURSE_REVIEWED, locale)}.{' '}
        <a
          href={REPOSITORY_URL}
          target='_blank'
          rel='noreferrer'
          className='underline underline-offset-4'
        >
          GitHub
        </a>
      </p>
    </div>
  </footer>
)
