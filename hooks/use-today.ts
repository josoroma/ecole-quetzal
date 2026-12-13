import { useSyncExternalStore } from 'react'

import { readToday } from '@/lib/progress/utils'
import { readNothing, subscribeNever } from '@/lib/site/utils'

/**
 * Today's local date as YYYY-MM-DD, or '' while the page is still the
 * server-rendered HTML. Rendering must not read the clock, so anything that
 * depends on the date waits for this.
 */
export const useToday = () =>
  useSyncExternalStore(subscribeNever, readToday, readNothing)
