import { afterEach, describe, expect, it, vi } from 'vitest'

import { hasVoiceFor, pickVoice, splitSentences } from '@/lib/speech/utils'

describe('hasVoiceFor', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('needs a voice of the language, not just speech', () => {
    vi.stubGlobal('window', {
      speechSynthesis: {
        getVoices: () => [{ lang: 'es-MX', name: 'Paulina' }],
      },
    })
    expect(hasVoiceFor('es-MX')).toBe(true)
    expect(hasVoiceFor('fr-FR')).toBe(false)
  })

  it('is false where the browser cannot speak', () => {
    vi.stubGlobal('window', {})
    expect(hasVoiceFor('fr-FR')).toBe(false)
  })
})

describe('pickVoice', () => {
  const voices = [
    { lang: 'en-US', name: 'Samantha' },
    { lang: 'fr-CA', name: 'Amélie' },
    { lang: 'fr_FR', name: 'Thomas', localService: true },
    { lang: 'fr-FR', name: 'Online', localService: false },
  ]

  it('prefers the exact tag, and a local voice among those', () => {
    expect(pickVoice(voices, 'fr-FR')?.name).toBe('Thomas')
  })

  it('falls back to the same language, then to nothing', () => {
    expect(pickVoice(voices, 'en-GB')?.name).toBe('Samantha')
    expect(pickVoice(voices, 'es-MX')).toBeNull()
  })
})

describe('splitSentences', () => {
  it('keeps the punctuation with each sentence', () => {
    expect(splitSentences('Le vent se lève. Où vas-tu ? Viens !')).toEqual([
      'Le vent se lève.',
      'Où vas-tu ?',
      'Viens !',
    ])
  })

  it('keeps a last piece with no full stop', () => {
    expect(splitSentences('Un. Deux')).toEqual(['Un.', 'Deux'])
  })
})
