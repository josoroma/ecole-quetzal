import type { StatTone } from '@/lib/controls/types'

export const STAT_TONES: Record<StatTone, string> = {
  default: 'text-foreground',
  good: 'text-good',
  bad: 'text-bad',
  accent: 'text-signal',
}
