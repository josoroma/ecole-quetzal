'use client'

import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import { useLocale } from '@/hooks/use-locale'
import { useThemeToggle } from '@/hooks/use-theme-toggle'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

export const ThemeToggle = () => {
  const { onToggle } = useThemeToggle()
  const locale = useLocale()

  return (
    <Button
      variant='outline'
      size='icon-sm'
      aria-label={tx(UI.switchTheme, locale)}
      onClick={onToggle}
    >
      <HugeiconsIcon
        icon={Sun03Icon}
        strokeWidth={2}
        className='hidden dark:block'
      />
      <HugeiconsIcon
        icon={Moon02Icon}
        strokeWidth={2}
        className='dark:hidden'
      />
    </Button>
  )
}
