import type { IconSvgElement } from '@hugeicons/react'
import type { ReactNode } from 'react'

import type { L10n, Locale } from '@/lib/i18n/types'

export type LevelId = 'cm2' | '6e'

export type SubjectId =
  | 'mathematiques'
  | 'francais'
  | 'histoire-geo'
  | 'sciences'
  | 'anglais'
  | 'methodologie'

export type Level = {
  id: LevelId
  /** "CM2", "6e". */
  label: string
  title: L10n
  age: L10n
  summary: L10n
}

export type Subject = {
  id: SubjectId
  title: L10n
  short: L10n
  summary: L10n
  icon: IconSvgElement
}

/** Tailwind classes for one subject's colour. Literal strings so Tailwind finds them. */
export type SubjectStyle = {
  text: string
  bg: string
  soft: string
  border: string
  fill: string
  stroke: string
  ring: string
}

export type NavItem = {
  id: string
  path: string
  title: L10n
  icon: IconSvgElement
  subject?: SubjectId
}

export type NavGroup = {
  id: string
  title: L10n
  items: NavItem[]
}

export type NavLink = NavItem & {
  href: string
  label: string
  isActive: boolean
}

export type NavSection = {
  id: string
  label: string
  links: NavLink[]
}

export type ChildrenProps = {
  children: ReactNode
}

export type ShellProps = ChildrenProps & {
  locale: Locale
}

export type LocaleOnlyProps = {
  locale: Locale
}

export type NavProps = {
  onNavigate?: () => void
}

export type ClassNameProps = {
  className?: string
}
