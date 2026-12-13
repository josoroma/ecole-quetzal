import type { Metadata } from 'next'
import {
  Atkinson_Hyperlegible_Next,
  Bricolage_Grotesque,
} from 'next/font/google'
import Link from 'next/link'

import '@/app/globals.css'
import { Providers } from '@/components/layout/providers'
import { Mascot } from '@/components/mascot/mascot'
import { buttonVariants } from '@/components/ui/button'
import { COURSE_TITLE } from '@/lib/course/constants'
import { HTML_LANG, UI } from '@/lib/i18n/constants'
import { cn } from '@/lib/utils'

const fontSans = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  variable: '--font-sans',
  adjustFontFallback: false,
})
const fontDisplay = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: `Page introuvable · Página no encontrada · ${COURSE_TITLE}`,
}

// Each edition has its own root layout, so an unmatched URL in either one
// lands here (GitHub Pages serves it as 404.html). It speaks both languages.
const GlobalNotFound = () => (
  <html
    lang={HTML_LANG.fr}
    suppressHydrationWarning
    className={cn(
      'font-sans antialiased',
      fontSans.variable,
      fontDisplay.variable,
    )}
  >
    <body>
      <Providers>
        <main className='mx-auto flex max-w-5xl flex-col gap-10 px-5 py-20 sm:px-8'>
          <Mascot mood='oups' className='w-24' />
          <div className='grid gap-12 md:grid-cols-2'>
            <div className='flex flex-col gap-4'>
              <h1 className='font-heading text-4xl font-semibold tracking-tight'>
                {UI.notFoundTitle.fr}
              </h1>
              <p className='text-lg leading-8 text-muted-foreground'>
                {UI.notFoundBody.fr}
              </p>
              <Link
                href='/'
                className={buttonVariants({
                  size: 'lg',
                  className: 'self-start',
                })}
              >
                {UI.backHome.fr}
              </Link>
            </div>
            <div lang={HTML_LANG.es} className='flex flex-col gap-4'>
              <h2 className='font-heading text-4xl font-semibold tracking-tight'>
                {UI.notFoundTitle.es}
              </h2>
              <p className='text-lg leading-8 text-muted-foreground'>
                {UI.notFoundBody.es}
              </p>
              <Link
                href='/es'
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'self-start',
                })}
              >
                {UI.backHome.es}
              </Link>
            </div>
          </div>
        </main>
      </Providers>
    </body>
  </html>
)

export default GlobalNotFound
