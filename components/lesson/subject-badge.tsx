import { HugeiconsIcon } from '@hugeicons/react'

import { SUBJECTS, SUBJECT_STYLES } from '@/lib/course/constants'
import type { SubjectBadgeProps } from '@/lib/content/types'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** The subject's name with its icon, in its colour. */
export const SubjectBadge = ({
  subject,
  locale,
  className,
}: SubjectBadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
      SUBJECT_STYLES[subject].soft,
      SUBJECT_STYLES[subject].text,
      className,
    )}
  >
    <HugeiconsIcon
      icon={SUBJECTS[subject].icon}
      strokeWidth={2}
      className='size-3.5'
    />
    {tx(SUBJECTS[subject].short, locale)}
  </span>
)
