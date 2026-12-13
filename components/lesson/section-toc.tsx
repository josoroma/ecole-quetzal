'use client'

import { useLocale } from '@/hooks/use-locale'
import { useSectionToc } from '@/hooks/use-section-toc'
import type { SectionTocProps } from '@/lib/content/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** "In this lesson" rail for wide screens. */
export const SectionToc = ({ sections }: SectionTocProps) => {
  const { links } = useSectionToc(sections)
  const locale = useLocale()

  return (
    <aside className='no-print sticky top-0 hidden h-svh w-52 shrink-0 overflow-y-auto py-16 xl:block'>
      <p className='mb-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
        {tx(UI.onThisPage, locale)}
      </p>
      <ul className='flex flex-col gap-1 border-l text-sm'>
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              aria-current={link.isActive ? 'location' : undefined}
              className={cn(
                '-ml-px block border-l border-transparent py-1 pl-3 text-muted-foreground transition-colors hover:text-foreground',
                link.isActive && 'border-signal font-medium text-foreground',
              )}
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
