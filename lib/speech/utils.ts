/**
 * The best installed voice for a language tag: an exact match first
 * ('fr-FR'), then any voice of the same language ('fr-CA'), else none.
 */
export const pickVoice = <
  Voice extends { lang: string; localService?: boolean },
>(
  voices: Voice[],
  lang: string,
) => {
  const wanted = lang.toLowerCase().replace('_', '-')
  const base = wanted.split('-')[0]
  const tagOf = (voice: Voice) => voice.lang.toLowerCase().replace('_', '-')
  const exact = voices.filter((voice) => tagOf(voice) === wanted)
  const close = voices.filter((voice) => tagOf(voice).split('-')[0] === base)
  const pool = exact.length > 0 ? exact : close
  return pool.find((voice) => voice.localService) ?? pool[0] ?? null
}

/** Cuts a text into sentences so a dictation can be read one piece at a time. */
export const splitSentences = (text: string) =>
  (text.match(/[^.!?…]+[.!?…]+(?:\s*[»”"])?|[^.!?…]+$/g) ?? [])
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence !== '')

/** True in browsers that can read text aloud. Never call during render. */
export const canSpeak = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window

export const cannotSpeak = () => false

/**
 * True when the device has a voice for this language tag. Without one the
 * browser falls back to another language's voice, which would read French with
 * a Spanish accent: better to ask an adult. Never call during render on the server.
 */
export const hasVoiceFor = (lang: string) =>
  canSpeak() && pickVoice(window.speechSynthesis.getVoices(), lang) !== null

/** Voices of some browsers arrive after the page: tell React when they do. */
export const subscribeVoices = (notify: () => void) => {
  if (!canSpeak()) return () => undefined
  window.speechSynthesis.addEventListener('voiceschanged', notify)
  return () =>
    window.speechSynthesis.removeEventListener('voiceschanged', notify)
}
