import Link from 'next/link'

import { Mascot } from '@/components/mascot/mascot'
import { Button, buttonVariants } from '@/components/ui/button'
import type { RevisionNoticeProps } from '@/lib/revisions/types'
import { cn } from '@/lib/utils'

/** What the page says when no card is up: nothing started, nothing due, a session done. */
export const RevisionNotice = ({ notice }: RevisionNoticeProps) => (
  <div className='flex flex-col items-start gap-4 rounded-4xl bg-card p-6 ring-1 ring-foreground/10 sm:flex-row sm:items-center'>
    <Mascot mood={notice.mood} tone={notice.tone} className='w-20 shrink-0' />
    <div className='flex min-w-0 flex-col items-start gap-3'>
      <h2 className='font-heading text-xl font-semibold tracking-tight text-balance'>
        {notice.title}
      </h2>
      <p className='max-w-[58ch] leading-7 text-foreground/90'>{notice.body}</p>
      {notice.action && (
        <Button
          size='lg'
          className='h-12 px-5 text-base'
          onClick={notice.action.onPick}
        >
          {notice.action.label}
        </Button>
      )}
      {notice.link && (
        <Link
          href={notice.link.href}
          className={cn(
            buttonVariants({ variant: 'outline', size: 'lg' }),
            'h-12 px-5 text-base',
          )}
        >
          {notice.link.label}
        </Link>
      )}
    </div>
  </div>
)
