import { useEffect, useState, useSyncExternalStore } from 'react'

import { SPEECH_LANG } from '@/lib/i18n/constants'
import {
  canSpeak,
  cannotSpeak,
  hasVoiceFor,
  pickVoice,
  subscribeVoices,
} from '@/lib/speech/utils'

/**
 * Reads text aloud with the voices installed on the device. `speaking` is the
 * id of what is being read, so each button knows whether it is the one playing.
 * `isSupported` is false when no voice of the language is installed.
 */
export const useSpeech = (language: 'fr' | 'es' | 'en') => {
  const isSupported = useSyncExternalStore(
    subscribeVoices,
    () => hasVoiceFor(SPEECH_LANG[language]),
    cannotSpeak,
  )
  const [speaking, setSpeaking] = useState<string | null>(null)
  const [isSlow, setSlow] = useState(false)

  useEffect(
    () => () => {
      if (canSpeak()) window.speechSynthesis.cancel()
    },
    [],
  )

  const onStop = () => {
    if (canSpeak()) window.speechSynthesis.cancel()
    setSpeaking(null)
  }

  const onSpeak = (id: string, text: string) => {
    if (!canSpeak()) return
    window.speechSynthesis.cancel()
    if (speaking === id) {
      setSpeaking(null)
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    const voice = pickVoice(
      window.speechSynthesis.getVoices(),
      SPEECH_LANG[language],
    )
    utterance.lang = SPEECH_LANG[language]
    if (voice) utterance.voice = voice
    utterance.rate = isSlow ? 0.7 : 0.95
    utterance.onend = () => setSpeaking(null)
    utterance.onerror = () => setSpeaking(null)
    setSpeaking(id)
    window.speechSynthesis.speak(utterance)
  }

  return {
    isSupported,
    speaking,
    isSlow,
    onSpeak,
    onStop,
    onToggleSlow: () => setSlow((current) => !current),
  }
}
