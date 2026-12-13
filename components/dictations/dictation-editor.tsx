import { Button } from '@/components/ui/button'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationEditorProps } from '@/lib/dictations/types'
import { tx } from '@/lib/i18n/utils'

/** The big text area, with buttons for the letters a phone keyboard hides. */
export const DictationEditor = ({
  text,
  textareaRef,
  keys,
  onChange,
  locale,
}: DictationEditorProps) => (
  <div className='flex flex-col gap-3'>
    <label className='flex flex-col gap-2'>
      <span className='font-mono text-xs tracking-widest text-muted-foreground uppercase'>
        {tx(DICTATION_TEXT.textLabel, locale)}
      </span>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={onChange}
        lang='fr'
        spellCheck={false}
        autoCorrect='off'
        autoCapitalize='off'
        placeholder={tx(DICTATION_TEXT.placeholder, locale)}
        className='min-h-72 w-full resize-y rounded-2xl border border-input bg-card p-4 text-lg leading-8 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'
      />
    </label>
    <div
      role='group'
      aria-label={tx(DICTATION_TEXT.keysLabel, locale)}
      className='flex flex-wrap gap-2'
    >
      {keys.map((key) => (
        <Button
          key={key.char}
          variant='outline'
          className='h-11 min-w-11 px-3 text-lg'
          onClick={key.onInsert}
        >
          {key.char}
        </Button>
      ))}
    </div>
  </div>
)
