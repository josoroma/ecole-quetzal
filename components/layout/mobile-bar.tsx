'use client'

import { Menu01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Brand } from '@/components/layout/brand'
import { LanguageSwitch } from '@/components/layout/language-switch'
import { MainNav } from '@/components/layout/main-nav'
import { ProfileChip } from '@/components/layout/profile-chip'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useLocale } from '@/hooks/use-locale'
import { useMobileNav } from '@/hooks/use-mobile-nav'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

export const MobileBar = () => {
  const { isOpen, onOpenChange, onNavigate } = useMobileNav()
  const locale = useLocale()

  return (
    <div className='no-print sticky top-0 z-40 flex items-center justify-between gap-3 border-b bg-background/85 px-4 py-2.5 backdrop-blur lg:hidden'>
      <Brand locale={locale} />
      <div className='flex items-center gap-2'>
        <LanguageSwitch />
        <ThemeToggle />
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
          <SheetTrigger
            render={
              <Button
                variant='outline'
                size='icon-sm'
                aria-label={tx(UI.openMenu, locale)}
              />
            }
          >
            <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
          </SheetTrigger>
          <SheetContent side='left' className='w-80 max-w-[85vw]'>
            <SheetHeader className='pb-2'>
              <SheetTitle>{tx(UI.menuTitle, locale)}</SheetTitle>
              <SheetDescription>
                {tx(UI.menuDescription, locale)}
              </SheetDescription>
            </SheetHeader>
            <div className='px-4 pb-4'>
              <ProfileChip />
            </div>
            <div className='min-h-0 flex-1 overflow-y-auto px-3 pb-4'>
              <MainNav onNavigate={onNavigate} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
