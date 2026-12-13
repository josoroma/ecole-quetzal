import { useSyncExternalStore } from 'react'

import { hasFrenchVoice, noFrenchVoice } from '@/lib/dictations/utils'
import { subscribeVoices } from '@/lib/speech/utils'

/** Whether the device can read French aloud. Voices may load late. */
export const useDictationVoice = () =>
  useSyncExternalStore(subscribeVoices, hasFrenchVoice, noFrenchVoice)
