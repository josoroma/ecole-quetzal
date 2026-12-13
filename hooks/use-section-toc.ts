import { useEffect, useState } from 'react'

import { SECTION_OBSERVER_MARGIN } from '@/lib/course/constants'
import type { SectionLink } from '@/lib/content/types'
import { buildSectionLinks } from '@/lib/content/utils'

/** Section links for the current lesson, with the one on screen marked. */
export const useSectionToc = (sections: SectionLink[]) => {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActiveId(entry.target.id)
      },
      { rootMargin: SECTION_OBSERVER_MARGIN },
    )
    document
      .querySelectorAll<HTMLElement>('[data-section]')
      .forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return { links: buildSectionLinks(sections, activeId) }
}
