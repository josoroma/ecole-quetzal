'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { useMainNav } from '@/hooks/use-main-nav'
import type { NavProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

export const MainNav = ({ onNavigate }: NavProps) => {
  const { sections, label } = useMainNav()

  return (
    <nav aria-label={label} className='flex flex-col gap-5'>
      {sections.map((section) => (
        <div key={section.id}>
          <p className='mb-1.5 px-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
            {section.label}
          </p>
          <ul className='flex flex-col gap-0.5'>
            {section.links.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={link.isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2.5 rounded-2xl px-3 py-2 text-[0.95rem] text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    link.isActive &&
                      'bg-sidebar-accent font-semibold text-sidebar-accent-foreground',
                  )}
                >
                  <HugeiconsIcon
                    icon={link.icon}
                    strokeWidth={2}
                    className={cn(
                      'size-4.5 shrink-0 text-muted-foreground',
                      link.isActive && 'text-sidebar-primary',
                    )}
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
