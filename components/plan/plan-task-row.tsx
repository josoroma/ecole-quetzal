import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { PLAN_BOX_CLASS, PLAN_CHECK_STYLES } from '@/lib/plan/constants'
import type { PlanTaskRowProps } from '@/lib/plan/types'
import { cn } from '@/lib/utils'

/** One task: a box, its title and a link to open it. */
export const PlanTaskRow = ({ task }: PlanTaskRowProps) => (
  <li className='flex items-center gap-1 py-1'>
    <button
      type='button'
      role='checkbox'
      aria-checked={task.isDone}
      aria-label={task.checkLabel}
      disabled={!task.onToggle}
      onClick={task.onToggle}
      className={PLAN_BOX_CLASS}
    >
      <span
        className={cn(
          'flex size-7 items-center justify-center rounded-full ring-2',
          PLAN_CHECK_STYLES[task.isDone ? 'done' : 'todo'],
        )}
      >
        {task.isDone && (
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={3} className='size-4' />
        )}
      </span>
    </button>
    <div className='min-w-0 flex-1 py-1'>
      <p
        className={cn(
          'leading-6 font-medium',
          task.isDone && 'text-muted-foreground line-through',
        )}
      >
        {task.title}
        {task.counter !== '' && (
          <span className='ml-2 font-mono text-xs text-muted-foreground'>
            {task.counter}
          </span>
        )}
      </p>
      <p className='text-sm leading-5 text-muted-foreground'>
        <span className={cn('font-medium', task.tagClass)}>{task.tag}</span>
        {' · '}
        {task.minutes}
        {' · '}
        {task.note}
      </p>
    </div>
    {task.href !== null && (
      <Link
        href={task.href}
        aria-label={task.openLabel}
        className='flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm font-medium text-signal hover:bg-signal/10'
      >
        →
      </Link>
    )}
  </li>
)
