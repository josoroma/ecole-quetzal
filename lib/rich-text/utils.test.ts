import { describe, expect, it } from 'vitest'

import { parseInline, plainText, splitParagraphs } from '@/lib/rich-text/utils'

describe('splitParagraphs', () => {
  it('cuts on blank lines and drops empty pieces', () => {
    expect(splitParagraphs('Un.\n\nDeux.\n \n\nTrois.')).toEqual([
      'Un.',
      'Deux.',
      'Trois.',
    ])
  })
})

describe('parseInline', () => {
  it('reads bold and italic runs', () => {
    expect(parseInline('Le **numérateur** est *en haut*.')).toEqual([
      { text: 'Le ', style: 'plain' },
      { text: 'numérateur', style: 'strong' },
      { text: ' est ', style: 'plain' },
      { text: 'en haut', style: 'em' },
      { text: '.', style: 'plain' },
    ])
  })

  it('leaves a lone star alone, as in 3 * 4', () => {
    expect(parseInline('3 * 4 = 12')).toEqual([
      { text: '3 * 4 = 12', style: 'plain' },
    ])
  })

  it('strips marks for speech', () => {
    expect(plainText('Un **mot** *simple*.')).toBe('Un mot simple.')
  })
})
