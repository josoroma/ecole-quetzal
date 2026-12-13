import { NOTICE_STYLES } from '@/lib/dashboard/constants'
import type { NoticeBoxProps } from '@/lib/dashboard/types'
import { cn } from '@/lib/utils'

export const NoticeBox = ({ notice }: NoticeBoxProps) => (
  <p
    role='status'
    className={cn(
      'rounded-3xl border px-5 py-3 text-[0.95rem] leading-6',
      NOTICE_STYLES[notice.tone],
    )}
  >
    {notice.text}
  </p>
)
