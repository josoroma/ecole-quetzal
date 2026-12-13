import { Brand } from '@/components/layout/brand'
import { LanguageSwitch } from '@/components/layout/language-switch'
import { MainNav } from '@/components/layout/main-nav'
import { ProfileChip } from '@/components/layout/profile-chip'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import type { LocaleOnlyProps } from '@/lib/course/types'

export const AppSidebar = ({ locale }: LocaleOnlyProps) => (
  <aside className='no-print sticky top-0 hidden h-svh w-72 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex'>
    <div className='flex items-center justify-between gap-3 px-5 pt-5 pb-4'>
      <Brand locale={locale} />
      <div className='flex items-center gap-2'>
        <LanguageSwitch />
        <ThemeToggle />
      </div>
    </div>
    <div className='px-4 pb-4'>
      <ProfileChip />
    </div>
    <div className='min-h-0 flex-1 overflow-y-auto px-2 pb-6'>
      <MainNav />
    </div>
  </aside>
)
