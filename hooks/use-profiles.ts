import { useAtom } from 'jotai'
import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { PANEL_IDLE } from '@/lib/dashboard/constants'
import type { ProfilePanel } from '@/lib/dashboard/types'
import { buildProfiles } from '@/lib/dashboard/utils'
import { vaultAtom } from '@/lib/progress/atoms'

/** The pupils of this device and what the list can do to them. */
export const useProfiles = () => {
  const locale = useLocale()
  const [vault, setVault] = useAtom(vaultAtom)
  const [panel, setPanel] = useState<ProfilePanel>(PANEL_IDLE)

  return {
    locale,
    profiles: buildProfiles(vault, panel, locale, setVault, setPanel),
  }
}
