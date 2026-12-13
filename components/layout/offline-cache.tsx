'use client'

import { useOfflineCache } from '@/hooks/use-offline-cache'

/** Draws nothing: turns on the offline copy of the pages the pupil opens. */
export const OfflineCache = () => {
  const nothing = useOfflineCache()

  return nothing
}
