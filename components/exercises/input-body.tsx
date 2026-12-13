import type { InputBodyProps } from '@/lib/exercises/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A field to type a number or a word, with its unit printed after it. */
export const InputBody = ({ view, label }: InputBodyProps) => (
  <label className='flex flex-wrap items-center gap-3'>
    <span className='sr-only'>{label}</span>
    <input
      type='text'
      inputMode={view.inputMode}
      autoComplete='off'
      autoCapitalize='off'
      autoCorrect='off'
      spellCheck={false}
      value={view.value}
      disabled={view.isDisabled}
      placeholder={label}
      onChange={view.onChange}
      onKeyDown={view.onKeyDown}
      className={cn(
        'h-12 w-full max-w-64 rounded-2xl px-4 text-lg ring-1 transition-all outline-none placeholder:text-base placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring',
        view.inputMode === 'decimal' && 'font-mono tabular-nums',
        ITEM_STYLES[view.state],
      )}
    />
    {view.suffix && (
      <span className='text-lg text-muted-foreground'>{view.suffix}</span>
    )}
  </label>
)
