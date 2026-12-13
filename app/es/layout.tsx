import type { Metadata } from 'next'
import {
  Atkinson_Hyperlegible_Next,
  Bricolage_Grotesque,
  Geist_Mono,
} from 'next/font/google'

import '@/app/globals.css'
import { AppShell } from '@/components/layout/app-shell'
import { Providers } from '@/components/layout/providers'
import { COURSE_DESCRIPTION, COURSE_TITLE } from '@/lib/course/constants'
import type { ChildrenProps } from '@/lib/course/types'
import { HTML_LANG } from '@/lib/i18n/constants'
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
const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: { default: COURSE_TITLE, template: `%s · ${COURSE_TITLE}` },
  description: COURSE_DESCRIPTION.es,
}

const SpanishLayout = ({ children }: ChildrenProps) => (
  <html
    lang={HTML_LANG.es}
    suppressHydrationWarning
    className={cn(
      'font-sans antialiased',
      fontSans.variable,
      fontDisplay.variable,
      fontMono.variable,
    )}
  >
    <body>
      <Providers>
        <AppShell locale='es'>{children}</AppShell>
      </Providers>
    </body>
  </html>
)

export default SpanishLayout
