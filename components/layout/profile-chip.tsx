'use client'

import { Fire03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { Mascot } from '@/components/mascot/mascot'
import { useLocale } from '@/hooks/use-locale'
import { useProfile } from '@/hooks/use-profile'
import { LEVELS } from '@/lib/course/constants'
import { localizePath } from '@/lib/i18n/utils'

/** Who is working, their class and their run of days. Opens the progress page. */
export const ProfileChip = () => {
  const { profile, streak } = useProfile()
  const locale = useLocale()

  return (
    <Link
      href={localizePath('/progres', locale)}
      className='flex items-center gap-3 rounded-3xl bg-sidebar-accent/70 px-3 py-2.5 transition-colors hover:bg-sidebar-accent'
    >
      <span className='flex size-10 shrink-0 items-end justify-center overflow-hidden rounded-full bg-background'>
        <Mascot tone={profile.avatar} className='w-8 translate-y-3' />
      </span>
      <span className='min-w-0 flex-1'>
        <span className='block truncate text-sm font-semibold'>
          {profile.name}
        </span>
        <span className='block text-xs text-muted-foreground'>
          {LEVELS[profile.level].label}
        </span>
      </span>
      <span className='flex items-center gap-1 font-mono text-sm tabular-nums'>
        <HugeiconsIcon
          icon={Fire03Icon}
          strokeWidth={2}
          className='size-4 text-fire'
        />
        {streak}
      </span>
    </Link>
  )
}
