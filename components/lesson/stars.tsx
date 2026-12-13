import { StarIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { STAR_SLOTS } from '@/lib/progress/constants'
import type { StarsProps } from '@/lib/content/types'
import { cn } from '@/lib/utils'

/** Up to three stars: started, passed, mastered. */
export const Stars = ({ count, label, className }: StarsProps) => (
  <span
    role='img'
    aria-label={label}
    className={cn('inline-flex items-center gap-0.5', className)}
  >
    {STAR_SLOTS.map((slot) => (
      <HugeiconsIcon
        key={slot}
        icon={StarIcon}
        strokeWidth={2}
        className={cn(
          'size-4',
          slot <= count
            ? 'fill-warn text-warn'
            : 'fill-transparent text-foreground/25',
        )}
      />
    ))}
  </span>
)
