import { usePathname } from 'next/navigation'

import { useLocale } from '@/hooks/use-locale'
import { UI } from '@/lib/i18n/constants'
import { buildNav } from '@/lib/course/utils'
import { tx } from '@/lib/i18n/utils'

/** The sidebar sections, with the entry for the current route marked. */
export const useMainNav = () => {
  const pathname = usePathname()
  const locale = useLocale()

  return {
    sections: buildNav(pathname, locale),
    label: tx(UI.mainNav, locale),
  }
}
