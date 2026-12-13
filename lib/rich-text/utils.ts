import type { RichRun } from '@/lib/rich-text/types'

const MARK = /(\*\*[^*]+\*\*|\*[^*]+\*)/g

/** Paragraphs are separated by a blank line. */
export const splitParagraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== '')

/** Reads **gras** and *italique* into styled runs. Everything else is plain. */
export const parseInline = (text: string): RichRun[] =>
  text
    .split(MARK)
    .filter((piece) => piece !== '')
    .map((piece): RichRun => {
      if (piece.startsWith('**') && piece.endsWith('**') && piece.length > 4)
        return { text: piece.slice(2, -2), style: 'strong' }
      if (piece.startsWith('*') && piece.endsWith('*') && piece.length > 2)
        return { text: piece.slice(1, -1), style: 'em' }
      return { text: piece, style: 'plain' }
    })

/** The text with its marks removed, for aria labels and speech. */
export const plainText = (text: string) =>
  parseInline(text)
    .map((run) => run.text)
    .join('')
