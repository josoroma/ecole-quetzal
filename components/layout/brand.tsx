import Link from 'next/link'

import { Mascot } from '@/components/mascot/mascot'
import { COURSE_TITLE } from '@/lib/course/constants'
import type { LocaleOnlyProps } from '@/lib/course/types'
import { localizePath } from '@/lib/i18n/utils'

export const Brand = ({ locale }: LocaleOnlyProps) => (
  <Link href={localizePath('/', locale)} className='flex items-center gap-2'>
    <span className='flex size-10 shrink-0 items-end justify-center overflow-hidden rounded-2xl bg-sidebar-accent'>
      <Mascot className='w-8 translate-y-3' />
    </span>
    <span className='font-heading text-xl leading-none font-semibold tracking-tight'>
      {COURSE_TITLE}
    </span>
  </Link>
)
