import { HugeiconsIcon } from '@hugeicons/react'

import { CALLOUT_STYLES } from '@/lib/lesson/constants'
import type { CalloutProps } from '@/lib/content/types'
import { cn } from '@/lib/utils'

export const Callout = ({ tone = 'idee', title, children }: CalloutProps) => (
  <aside
    className={cn(
      'max-w-[66ch] rounded-3xl border px-5 py-4 text-[1rem] leading-7',
      CALLOUT_STYLES[tone].box,
    )}
  >
    <p
      className={cn(
        'mb-1.5 flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase',
        CALLOUT_STYLES[tone].label,
      )}
    >
      <HugeiconsIcon
        icon={CALLOUT_STYLES[tone].icon}
        strokeWidth={2}
        className='size-4'
      />
      {title}
    </p>
    <div className='text-foreground/90 [&>*+*]:mt-3'>{children}</div>
  </aside>
)
