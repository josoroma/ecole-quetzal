import { useLocale } from '@/hooks/use-locale'
import { useSpeech } from '@/hooks/use-speech'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** A text of the lesson that can be read aloud, whole and at two speeds. */
export const useReading = (language: 'fr' | 'en', paragraphs: string[]) => {
  const locale = useLocale()
  const speech = useSpeech(language)

  return {
    isSupported: speech.isSupported,
    isSpeaking: speech.speaking === 'text',
    isSlow: speech.isSlow,
    listenLabel: tx(UI.listen, locale),
    stopLabel: tx(UI.stop, locale),
    slowerLabel: tx(UI.slower, locale),
    noVoiceLabel: tx(UI.noVoice, locale),
    glossaryLabel: tx(UI.glossary, locale),
    onListen: () => speech.onSpeak('text', paragraphs.join(' ')),
    onToggleSlow: speech.onToggleSlow,
  }
}
