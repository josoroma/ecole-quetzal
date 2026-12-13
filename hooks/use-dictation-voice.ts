import { useSyncExternalStore } from 'react'

import {
  hasFrenchVoice,
  noFrenchVoice,
  subscribeVoices,
} from '@/lib/dictations/utils'

/** Whether the device can read French aloud. Voices may load late. */
export const useDictationVoice = () =>
  useSyncExternalStore(subscribeVoices, hasFrenchVoice, noFrenchVoice)
