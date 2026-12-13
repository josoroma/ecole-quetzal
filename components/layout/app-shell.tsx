import { AppSidebar } from '@/components/layout/app-sidebar'
import { MobileBar } from '@/components/layout/mobile-bar'
import { SiteFooter } from '@/components/layout/site-footer'
import type { ShellProps } from '@/lib/course/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

export const AppShell = ({ locale, children }: ShellProps) => (
  <div className='mx-auto flex w-full max-w-[1680px]'>
    <a
      href='#contenu'
      className='sr-only rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50'
    >
      {tx(UI.skipToContent, locale)}
    </a>
    <AppSidebar locale={locale} />
    <div className='min-w-0 flex-1'>
      <MobileBar />
      <main id='contenu' className='px-5 sm:px-8 lg:px-12 xl:px-16'>
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  </div>
)
