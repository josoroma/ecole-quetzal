import { useEffect } from 'react'

import { withBasePath } from '@/lib/site/utils'

/**
 * Registers the service worker that keeps opened pages readable offline.
 * Production only: in development it would serve stale files.
 */
export const useOfflineCache = () => {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    if (!('serviceWorker' in navigator)) return
    navigator.serviceWorker.register(withBasePath('/sw.js')).catch(() => {})
  }, [])

  return null
}
