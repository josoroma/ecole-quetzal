/** A run of text with one style. */
export type RichRun = {
  text: string
  style: 'plain' | 'strong' | 'em'
}

export type RichTextProps = {
  /** Already in the reader's language. Blank lines separate paragraphs. */
  text: string
  className?: string
}

export type RichInlineProps = {
  text: string
}
